import { test } from "node:test";
import assert from "node:assert/strict";
import { Timestamp } from "firebase/firestore";
import { getPopularArticles, groupArticlesByAge, relativeTime } from "./helpers.js";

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