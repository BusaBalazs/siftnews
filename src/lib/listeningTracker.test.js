import { test } from "node:test";
import assert from "node:assert/strict";
import { createListeningTracker } from "./listeningTracker.js";

test("counts actual playback across pauses, not seeking or buffering", () => {
  const audio = new EventTarget();
  audio.currentTime = 0;
  audio.paused = true;
  audio.readyState = 4;
  audio.seeking = false;
  let time = 0;
  let listened = 0;
  const tracker = createListeningTracker(audio, (id, seconds) => {
    assert.equal(id, "story");
    listened += seconds;
  }, () => time);
  tracker.setArticleId("story");

  audio.paused = false;
  audio.dispatchEvent(new Event("playing"));
  time = 1900;
  audio.currentTime = 1.9;
  audio.dispatchEvent(new Event("timeupdate"));
  assert.equal(listened, 1.9);

  audio.paused = true;
  audio.dispatchEvent(new Event("pause"));
  time = 11900;
  audio.currentTime = 30;
  audio.seeking = true;
  audio.dispatchEvent(new Event("seeking"));
  audio.seeking = false;
  audio.dispatchEvent(new Event("seeked"));
  assert.equal(listened, 1.9);

  audio.paused = false;
  audio.dispatchEvent(new Event("playing"));
  time = 13900;
  audio.currentTime = 32;
  audio.dispatchEvent(new Event("waiting"));
  assert.equal(listened, 3.9);

  time = 18900;
  audio.dispatchEvent(new Event("playing"));
  time = 19100;
  audio.currentTime = 32.2;
  audio.dispatchEvent(new Event("timeupdate"));
  assert.ok(listened >= 4);
  assert.ok(listened < 4.11);
  tracker.destroy();
});

test("skips forward jumps and does not count more than elapsed time", () => {
  const audio = new EventTarget();
  audio.currentTime = 0;
  audio.paused = false;
  audio.readyState = 4;
  audio.seeking = false;
  let time = 0;
  let listened = 0;
  const tracker = createListeningTracker(audio, (_, seconds) => { listened += seconds; }, () => time);
  tracker.setArticleId("story");
  audio.dispatchEvent(new Event("playing"));
  time = 1000;
  audio.currentTime = 30;
  audio.dispatchEvent(new Event("timeupdate"));
  assert.equal(listened, 1);
  tracker.destroy();
});
