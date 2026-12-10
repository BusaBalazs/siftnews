import { CATEGORY_LABELS } from "../i18n/strings.js";

function parsePublishedAt(value) {
  if (value && typeof value.toDate === "function") return value.toDate();

  if (typeof value === "string") {
    const match = value.match(
      /^(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4}) at (\d{1,2}):(\d{2}):(\d{2})\s+(AM|PM) UTC([+-])(\d{1,2})(?::(\d{2}))?$/i
    );
    if (match) {
      const [, monthName, dayText, yearText, hourText, minuteText, secondText, period, sign, offsetHourText, offsetMinuteText = "0"] = match;
      const month = ["january", "february", "march", "april", "may", "june",
        "july", "august", "september", "october", "november", "december"].indexOf(monthName.toLowerCase());
      const day = Number(dayText);
      const year = Number(yearText);
      const hour = Number(hourText);
      const minute = Number(minuteText);
      const second = Number(secondText);
      const offsetHours = Number(offsetHourText);
      const offsetMinutes = Number(offsetMinuteText);
      const date = new Date(0);
      date.setUTCFullYear(year, month, day);
      date.setUTCHours((hour % 12) + (period.toUpperCase() === "PM" ? 12 : 0), minute, second, 0);
      if (hour < 1 || hour > 12 || minute > 59 || second > 59 || offsetHours > 23 ||
          offsetMinutes > 59 || date.getUTCMonth() !== month || date.getUTCDate() !== day) {
        return new Date(NaN);
      }
      const offset = (offsetHours * 60 + offsetMinutes) * (sign === "+" ? 1 : -1);
      return new Date(date.getTime() - offset * 60000);
    }
  }

  return new Date(value);
}

export function relativeTime(iso, lang) {
  if (!iso) return null;
  const publishedAt = parsePublishedAt(iso);
  if (!Number.isFinite(publishedAt.getTime())) return null;

  const diffMs = Date.now() - publishedAt.getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);

  if (lang === "hu") {
    if (days > 0) return `${days} napja`;
    if (hrs > 0) return `${hrs} órája`;
    return `${mins} perce`;
  }
  if (days > 0) return `${days}d ago`;
  if (hrs > 0) return `${hrs}h ago`;
  return `${mins}m ago`;
}

export function scoreColor(score) {
  if (score >= 80) return "#22C55E";
  if (score >= 60) return "#F2A93B";
  return "#EF4444";
}

// Translated label for a category if known, otherwise the raw DB value —
// so a category present in Firestore but missing from CATEGORY_LABELS
// still renders instead of disappearing.
export function categoryLabel(category, lang) {
  return CATEGORY_LABELS[category]?.[lang] ?? category;
}

// Unique category values found across the given articles, sorted
// alphabetically. This is the actual source of truth for which category
// links appear in the nav/filter — driven entirely by the data.
export function deriveCategories(articles) {
  return [...new Set(articles.map((a) => a.category).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );
}

// Articles grouped by category, each group sorted by score descending.
// Categories themselves are not part of the return order here — read the
// keys and sort with deriveCategories() (or Object.keys(...).sort()) for
// a stable alphabetical section order.
export function groupByCategory(articles) {
  const map = {};
  for (const a of articles) {
    if (!a.category) continue;
    if (!map[a.category]) map[a.category] = [];
    map[a.category].push(a);
  }
  Object.values(map).forEach((list) => list.sort((a, b) => b.score - a.score));
  return map;
}

export function filterFeedArticles(articles, category, tab, readIds) {
  return articles.filter((article) =>
    (category === "all" || article.category === category) &&
    (tab === "all" || readIds.has(article.id) === (tab === "read"))
  );
}

export function feedTabForCategory(articles, category, tab, readIds) {
  if (category !== "all" && tab !== "all" &&
      filterFeedArticles(articles, category, tab, readIds).length === 0) {
    return "all";
  }
  return tab;
}

// Whole days since publication, matching the bucketing used by relativeTime().
function ageInDays(article, now = Date.now()) {
  if (article.publishedAt == null || article.publishedAt === "") return null;
  const time = parsePublishedAt(article.publishedAt).getTime();
  if (!Number.isFinite(time)) return null;
  const mins = Math.max(1, Math.floor((now - time) / 60000));
  return Math.floor(mins / 60 / 24);
}

// Show three-day windows, skipping empty windows; undated articles come last.
export function paginateArticlesByAge(articles, visibleDays, includeUndated, now) {
  const visible = [];
  const undated = [];
  let nextAge = null;
  for (const article of articles) {
    const age = ageInDays(article, now);
    if (age === null) undated.push(article);
    else if (age < visibleDays) visible.push(article);
    else if (nextAge === null || age < nextAge) nextAge = age;
  }
  return {
    articles: includeUndated ? [...visible, ...undated] : visible,
    hasMore: nextAge !== null || (!includeUndated && undated.length > 0),
    nextDays: nextAge === null ? visibleDays : (Math.floor(nextAge / 3) + 1) * 3,
    nextIncludesUndated: includeUndated || nextAge === null,
  };
}

// Newest-first articles split into groups by age in days (0 = less than a day
// old). Articles with an unknown date are appended to the oldest group.
export function groupArticlesByAge(articles) {
  const dated = [];
  const undated = [];
  articles.forEach((article) => {
    const days = ageInDays(article);
    if (days === null) undated.push(article);
    else dated.push({ article, days, time: parsePublishedAt(article.publishedAt).getTime() });
  });
  dated.sort((a, b) => b.time - a.time);

  const groups = [];
  dated.forEach(({ article, days }) => {
    const last = groups[groups.length - 1];
    if (last && last.days === days) last.articles.push(article);
    else groups.push({ days, articles: [article] });
  });
  if (undated.length) {
    if (groups.length === 0) groups.push({ days: 0, articles: [] });
    groups[groups.length - 1].articles.push(...undated);
  }
  return groups;
}
export function getFeaturedArticles(articles, count = 6) {
  const publicationTime = (article) => {
    if (article.publishedAt == null || article.publishedAt === "") return -Infinity;
    const time = parsePublishedAt(article.publishedAt).getTime();
    return Number.isFinite(time) ? time : -Infinity;
  };
  return [...articles].sort((a, b) => {
    const scoreDifference = b.score - a.score;
    if (scoreDifference !== 0) return scoreDifference;
    const aTime = publicationTime(a);
    const bTime = publicationTime(b);
    return aTime === bTime ? 0 : bTime - aTime;
  }).slice(0, count);
}

// MP3 link for the article in the given UI language, or null when there is
// no usable audio (missing, or not generated yet / failed).
// Firestore shape: audio: { hu: { status, url, voice, generatedAt }, en: { ... } }
export function getAudioUrl(article, lang) {
  const audio = article?.audio?.[lang];
  if (!audio || audio.status !== "ready" || !audio.url) return null;
  return audio.url;
}
