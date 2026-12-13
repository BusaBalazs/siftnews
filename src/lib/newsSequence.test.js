import { test } from "node:test";
import assert from "node:assert/strict";
import { resetSequenceProgress, restoreSequence, sequenceArticles } from "./newsSequence.js";

const story = (id, publishedAt, audio) => ({
  id, publishedAt, audio: { hu: audio },
});
const ready = { status: "ready", url: "audio.mp3" };

test("queue is newest first and excludes read articles and unavailable audio", () => {
  const articles = [
    story("older", "2026-01-01", ready),
    story("missing", "2026-01-03", null),
    story("newer", "2026-01-02", ready),
    story("pending", "2026-01-04", { status: "pending", url: "audio.mp3" }),
    story("undated", null, ready),
  ];
  assert.deepEqual(sequenceArticles(articles, "hu").map((a) => a.id), ["newer", "older", "undated"]);
  assert.deepEqual(sequenceArticles(articles, "hu", new Set(["newer", "undated"])).map((a) => a.id), ["older"]);
  assert.deepEqual(sequenceArticles(articles, "en"), []);
});

test("restoring progress resumes at the current or next unread article", () => {
  const all = [{ id: "new" }, { id: "middle" }, { id: "old" }];
  const unread = [all[0], all[2]];
  assert.deepEqual(
    restoreSequence(unread, { currentId: "old", completed: ["new"] }, all),
    { currentId: "old" },
  );
  assert.deepEqual(
    restoreSequence(unread, { currentId: "middle" }, all),
    { currentId: "old" },
  );
  assert.deepEqual(restoreSequence([all[0]], { currentId: "old" }, all), { currentId: "new" });
  assert.deepEqual(restoreSequence(unread, { currentId: "removed" }, all), { currentId: "new" });
  assert.deepEqual(restoreSequence([], { currentId: "middle" }, all), { currentId: undefined });
});

test("resetting progress stores the newest playable unread article, or clears an empty queue", () => {
  const previousWindow = globalThis.window;
  const storage = new Map([["siftnews-sequence-hu", JSON.stringify({ currentId: "old" })]]);
  globalThis.window = { localStorage: { setItem: (key, value) => storage.set(key, value) } };
  try {
    const articles = [
      story("old", "2026-01-01", ready),
      story("newest", "2026-01-04", ready),
      story("no-audio", "2026-01-03", null),
      story("unread", "2026-01-02", ready),
    ];
    assert.deepEqual(resetSequenceProgress(articles, "hu", new Set(["newest"])), { currentId: "unread" });
    assert.deepEqual(JSON.parse(storage.get("siftnews-sequence-hu")), { currentId: "unread" });
    assert.deepEqual(resetSequenceProgress(articles, "en", new Set()), { currentId: null });
    assert.deepEqual(JSON.parse(storage.get("siftnews-sequence-en")), { currentId: null });
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});
