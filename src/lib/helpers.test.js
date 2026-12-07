import { test } from "node:test";
import assert from "node:assert/strict";
import { Timestamp } from "firebase/firestore";
import { getPopularArticles, groupArticlesByAge, paginateArticlesByAge, relativeTime } from "./helpers.js";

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
  assert.deepEqual(getPopularArticles(articles).map((article) => article.id), ["newest", "middle", "older"]);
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