import { test } from "node:test";
import assert from "node:assert/strict";
import { Timestamp } from "firebase/firestore";
import { deriveSources, feedTabForCategory, filterFeedArticles, getFeaturedArticles, groupArticlesByAge, paginateArticlesByAge, relativeTime } from "./helpers.js";

test("feed filters combine category and reading status without changing article order", () => {
  const articles = [
    { id: "one", category: "Politics" },
    { id: "two", category: "Science" },
    { id: "three", category: "Politics" },
  ];
  const readIds = new Set(["one"]);
  const ids = (category, tab) => filterFeedArticles(articles, category, tab, readIds).map((article) => article.id);
  assert.deepEqual(ids("all", "unread"), ["two", "three"]);
  assert.deepEqual(ids("all", "read"), ["one"]);
  assert.deepEqual(ids("all", "all"), ["one", "two", "three"]);
  assert.deepEqual(ids("Politics", "unread"), ["three"]);
  assert.deepEqual(ids("Science", "read"), []);
  readIds.add("three");
  assert.deepEqual(ids("Politics", "unread"), []);
  assert.deepEqual(ids("Politics", "read"), ["one", "three"]);
});

test("category selection falls back to all news only when the selected tab has no matching articles", () => {
  const articles = [
    { id: "read", category: "Politics", publishedAt: "2020-01-01" },
    { id: "unread", category: "Science" },
  ];
  const readIds = new Set(["read"]);
  assert.equal(feedTabForCategory(articles, "Politics", "read", readIds), "read");
  assert.equal(feedTabForCategory(articles, "Politics", "unread", readIds), "all");
  assert.equal(feedTabForCategory(articles, "Science", "read", readIds), "all");
  assert.equal(feedTabForCategory(articles, "Science", "all", readIds), "all");
  assert.equal(feedTabForCategory(articles, "all", "read", new Set()), "read");
  assert.equal(feedTabForCategory(articles, "Science", "sources", readIds), "sources");
});

test("source filtering uses available site names and combines with category regardless of read status", () => {
  const articles = [
    { id: "bbc-read", category: "Politics", siteName: " BBC ", publishedAt: "2026-12-07T10:00:00Z" },
    { id: "index", category: "Politics", siteName: "Index", publishedAt: "2026-12-07T10:00:00Z" },
    { id: "bbc-old", category: "Politics", siteName: "BBC", publishedAt: "2026-11-27T12:00:00Z" },
    { id: "bbc-science", category: "Science", siteName: "BBC" },
    { id: "unknown", category: "Politics" },
    { id: "blank", category: "Politics", siteName: "  " },
  ];
  const readIds = new Set(["bbc-read"]);
  const ids = (category, tab, source) =>
    filterFeedArticles(articles, category, tab, readIds, source).map((article) => article.id);
  assert.deepEqual(deriveSources(articles), ["BBC", "Index"]);
  assert.deepEqual(ids("Politics", "sources", "BBC"), ["bbc-read", "bbc-old"]);
  assert.deepEqual(ids("Science", "sources", "Index"), []);
  assert.deepEqual(ids("Politics", "sources", ""), ["bbc-read", "index", "bbc-old", "unknown", "blank"]);
  assert.deepEqual(ids("Politics", "read", "Index"), ["bbc-read"]);

  const filtered = filterFeedArticles(articles, "Politics", "sources", readIds, "BBC");
  const first = paginateArticlesByAge(filtered, 3, false, Date.parse("2026-12-07T12:00:00Z"));
  assert.deepEqual(first.articles.map((article) => article.id), ["bbc-read"]);
  assert.equal(first.nextDays, 12);
  assert.deepEqual(
    paginateArticlesByAge(filtered, first.nextDays, first.nextIncludesUndated, Date.parse("2026-12-07T12:00:00Z"))
      .articles.map((article) => article.id),
    ["bbc-read", "bbc-old"],
  );
});

test("feed pagination finds older matches without unrelated articles creating extra pages", () => {
  const now = Date.parse("2026-12-07T12:00:00Z");
  const articles = [
    { id: "read-recent", category: "Politics", publishedAt: "2026-12-07T10:00:00Z" },
    { id: "unread-old", category: "Politics", publishedAt: "2026-11-27T12:00:00Z" },
    { id: "unread-other", category: "Science", publishedAt: "2026-11-01T12:00:00Z" },
  ];
  const filtered = filterFeedArticles(articles, "Politics", "unread", new Set(["read-recent"]));
  const first = paginateArticlesByAge(filtered, 3, false, now);
  assert.deepEqual(first.articles, []);
  assert.equal(first.nextDays, 12);
  const next = paginateArticlesByAge(filtered, first.nextDays, first.nextIncludesUndated, now);
  assert.deepEqual(next.articles.map((article) => article.id), ["unread-old"]);
  assert.equal(next.hasMore, false);

  const withUndated = paginateArticlesByAge([
    ...filtered,
    { id: "undated", category: "Politics", publishedAt: null },
  ], 3, true, now);
  assert.equal(withUndated.nextIncludesUndated, true);
  assert.deepEqual(
    paginateArticlesByAge([...filtered, { id: "undated", publishedAt: null }], withUndated.nextDays, withUndated.nextIncludesUndated, now)
      .articles.map((article) => article.id),
    ["unread-old", "undated"],
  );
});

test("source pagination automatically finds the first non-empty window", () => {
  const now = Date.parse("2026-12-07T12:00:00Z");
  const articles = [
    { id: "other-recent", siteName: "Index", category: "Politics", publishedAt: "2026-12-07T10:00:00Z" },
    { id: "bbc-old", siteName: "BBC", category: "Politics", publishedAt: "2026-11-27T12:00:00Z" },
    { id: "bbc-older", siteName: "BBC", category: "Politics", publishedAt: "2026-11-20T12:00:00Z" },
    { id: "bbc-other-category", siteName: "BBC", category: "Science", publishedAt: "2026-12-07T10:00:00Z" },
    { id: "bbc-undated", siteName: "BBC", category: "Politics", publishedAt: null },
  ];
  const filtered = filterFeedArticles(articles, "Politics", "sources", new Set(), "BBC");
  const first = paginateArticlesByAge(filtered, 3, false, now, true);
  assert.deepEqual(first.articles.map((article) => article.id), ["bbc-old"]);
  assert.equal(first.hasMore, true);
  assert.equal(first.nextDays, 18);
  const second = paginateArticlesByAge(filtered, first.nextDays, first.nextIncludesUndated, now, true);
  assert.deepEqual(second.articles.map((article) => article.id), ["bbc-old", "bbc-older"]);
  const last = paginateArticlesByAge(filtered, second.nextDays, second.nextIncludesUndated, now, true);
  assert.deepEqual(last.articles.map((article) => article.id), ["bbc-old", "bbc-older", "bbc-undated"]);
  assert.equal(last.hasMore, false);

  const undatedOnly = paginateArticlesByAge([articles[4]], 3, false, now, true);
  assert.deepEqual(undatedOnly.articles.map((article) => article.id), ["bbc-undated"]);
  assert.equal(undatedOnly.hasMore, false);
  assert.deepEqual(paginateArticlesByAge([], 3, false, now, true).articles, []);
  assert.deepEqual(paginateArticlesByAge(filtered, 3, false, now).articles, []);
  const recent = paginateArticlesByAge([articles[0], articles[1]], 3, false, now, true);
  assert.deepEqual(recent.articles.map((article) => article.id), ["other-recent"]);
  assert.equal(recent.hasMore, true);
});

test("relative time accepts Firestore timestamps and formatted dates without changing ISO dates", () => {
  const originalNow = Date.now;
  Date.now = () => Date.parse("2026-11-16T22:31:44Z");
  try {
    const iso = "2026-11-16T21:31:44Z";
    assert.equal(relativeTime(iso, "hu"), "1 órája");
    assert.equal(relativeTime(Timestamp.fromDate(new Date(iso)), "hu"), "1 órája");
    assert.equal(relativeTime("November 16, 2026 at 10:31:44\u202fPM UTC+1", "hu"), "1 órája");
    assert.equal(relativeTime("November 16, 2026 at 5:01:44 PM UTC-04:30", "en"), "1h ago");
    assert.equal(relativeTime("November 17, 2026 at 12:31:44 AM UTC+2", "en"), "1m ago");
    assert.equal(relativeTime("February 30, 2026 at 10:31:44 PM UTC+1", "en"), null);
    assert.equal(relativeTime("invalid date", "en"), null);
  } finally {
    Date.now = originalNow;
  }
});

test("recent articles sort correctly across supported date formats", () => {
  const articles = [
    { id: "older", publishedAt: "2026-11-16T20:00:00Z" },
    { id: "newest", publishedAt: Timestamp.fromDate(new Date("2026-11-16T22:00:00Z")) },
    { id: "middle", publishedAt: "November 16, 2026 at 10:31:44\u202fPM UTC+1" },
  ];
  assert.deepEqual(groupArticlesByAge(articles).flatMap((group) => group.articles.map((article) => article.id)), ["newest", "middle", "older"]);
});

test("featured articles are ranked by score, not likes, without changing the feed order", () => {
  const articles = [
    { id: "low", score: 20, likes: 100 },
    { id: "high", score: 90, likes: 0 },
    { id: "middle", score: 60 },
  ];
  assert.deepEqual(getFeaturedArticles(articles, 2).map((article) => article.id), ["high", "middle"]);
  assert.deepEqual(articles.map((article) => article.id), ["low", "high", "middle"]);
  assert.deepEqual(getFeaturedArticles([]), []);
});

test("featured articles prefer newer publication dates when scores match", () => {
  const articles = [
    { id: "undated", score: 80, publishedAt: null },
    { id: "old", score: 80, publishedAt: "2026-11-16T20:00:00Z" },
    { id: "invalid", score: 80, publishedAt: "invalid" },
    { id: "formatted", score: 80, publishedAt: "November 16, 2026 at 10:31:44 PM UTC+1" },
    { id: "newest", score: 80, publishedAt: Timestamp.fromDate(new Date("2026-11-16T22:00:00Z")) },
    { id: "same-time", score: 80, publishedAt: "2026-11-16T22:00:00Z" },
    { id: "highest-score", score: 90, publishedAt: "2020-01-01T00:00:00Z" },
    { id: "lowest-score", score: 70, publishedAt: "2026-12-01T00:00:00Z" },
  ];
  assert.deepEqual(
    getFeaturedArticles(articles).map((article) => article.id),
    ["highest-score", "newest", "same-time", "formatted", "old", "undated"],
  );
  assert.deepEqual(
    getFeaturedArticles(articles, 8).map((article) => article.id),
    ["highest-score", "newest", "same-time", "formatted", "old", "undated", "invalid", "lowest-score"],
  );
  assert.equal(articles[0].id, "undated");
});

test("feed groups articles by age in days, newest first, without mutating the input", () => {
  const originalNow = Date.now;
  Date.now = () => Date.parse("2026-11-16T22:30:00Z");
  try {
    const articles = [
      { id: "twoDays", publishedAt: "2026-11-14T20:00:00Z" },
      { id: "recent", publishedAt: Timestamp.fromDate(new Date("2026-11-16T22:00:00Z")) },
      { id: "unknown", publishedAt: "invalid date" },
      { id: "oneDay", publishedAt: "2026-11-15T21:00:00Z" },
      { id: "earlier", publishedAt: "2026-11-16T12:00:00Z" },
    ];
    const groups = groupArticlesByAge(articles);
    assert.deepEqual(
      groups.map((g) => [g.days, g.articles.map((a) => a.id)]),
      [[0, ["recent", "earlier"]], [1, ["oneDay"]], [2, ["twoDays", "unknown"]]],
    );
    assert.deepEqual(articles.map((a) => a.id), ["twoDays", "recent", "unknown", "oneDay", "earlier"]);
  } finally {
    Date.now = originalNow;
  }
});

test("three-day windows include boundary dates once and retain older and undated articles", () => {
  const now = Date.parse("2026-12-07T12:00:00Z");
  const day = 24 * 60 * 60 * 1000;
  const articles = [
    { id: "recent", publishedAt: new Date(now - 3 * day + 1000).toISOString() },
    { id: "boundary", publishedAt: Timestamp.fromDate(new Date(now - 3 * day)) },
    { id: "fiveDays", publishedAt: new Date(now - 5 * day).toISOString() },
    { id: "sixDays", publishedAt: new Date(now - 6 * day).toISOString() },
    { id: "gap", publishedAt: new Date(now - 15 * day).toISOString() },
    { id: "undated", publishedAt: "invalid date" },
  ];
  const first = paginateArticlesByAge(articles, 3, false, now);
  assert.deepEqual(first.articles.map((a) => a.id), ["recent"]);
  assert.equal(first.hasMore, true);

  const second = paginateArticlesByAge(articles, first.nextDays, first.nextIncludesUndated, now);
  assert.deepEqual(second.articles.map((a) => a.id), ["recent", "boundary", "fiveDays"]);
  const third = paginateArticlesByAge(articles, second.nextDays, second.nextIncludesUndated, now);
  assert.deepEqual(third.articles.map((a) => a.id), ["recent", "boundary", "fiveDays", "sixDays"]);
  assert.equal(third.nextDays, 18);

  const fourth = paginateArticlesByAge(articles, third.nextDays, third.nextIncludesUndated, now);
  assert.deepEqual(fourth.articles.map((a) => a.id), ["recent", "boundary", "fiveDays", "sixDays", "gap"]);
  const last = paginateArticlesByAge(articles, fourth.nextDays, fourth.nextIncludesUndated, now);
  assert.deepEqual(last.articles.map((a) => a.id), ["recent", "boundary", "fiveDays", "sixDays", "gap", "undated"]);
  assert.equal(last.hasMore, false);
  assert.deepEqual(articles.map((a) => a.id), ["recent", "boundary", "fiveDays", "sixDays", "gap", "undated"]);
});

test("pagination handles no recent articles, no older articles and undated-only feeds", () => {
  const now = Date.parse("2026-12-07T12:00:00Z");
  const older = [{ id: "older", publishedAt: "2026-11-27T12:00:00Z" }];
  const first = paginateArticlesByAge(older, 3, false, now);
  assert.deepEqual(first.articles, []);
  assert.equal(first.hasMore, true);
  assert.equal(first.nextDays, 12);
  assert.equal(paginateArticlesByAge(older, first.nextDays, false, now).hasMore, false);

  const undated = [{ id: "unknown", publishedAt: null }];
  const undatedFirst = paginateArticlesByAge(undated, 3, false, now);
  assert.equal(undatedFirst.hasMore, true);
  const undatedLast = paginateArticlesByAge(undated, 3, undatedFirst.nextIncludesUndated, now);
  assert.deepEqual(undatedLast.articles, undated);
  assert.equal(undatedLast.hasMore, false);
  assert.equal(paginateArticlesByAge([], 3, false, now).hasMore, false);
});