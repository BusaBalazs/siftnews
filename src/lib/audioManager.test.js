import { test } from "node:test";
import assert from "node:assert/strict";
import { acquireAudio, claimPlayback, ownsPlayback, releaseAudio, setVolume, stopPlayback } from "./audioManager.js";

class FakeAudio extends EventTarget {
  constructor() {
    super();
    this.paused = true;
    this.currentTime = 0;
    this.loadCount = 0;
  }

  load() {
    this.loadCount += 1;
  }

  play() {
    this.paused = false;
  }

  pause() {
    this.paused = true;
    this.dispatchEvent(new Event("pause"));
  }

  removeAttribute(name) {
    if (name === "src") this.src = "";
  }
}

test("card and modal share metadata and playback across unmounts", () => {
  const originalAudio = globalThis.Audio;
  globalThis.Audio = FakeAudio;
  try {
    const card = acquireAudio("shared.mp3");
    const modal = acquireAudio("shared.mp3");
    assert.equal(card, modal);
    assert.equal(card.preload, "metadata");
    assert.equal(card.loadCount, 1);
    claimPlayback(card);
    card.play();
    card.currentTime = 23;

    releaseAudio("shared.mp3", modal);
    releaseAudio("shared.mp3", card);
    assert.equal(card.paused, false);
    const reopened = acquireAudio("shared.mp3");
    assert.equal(reopened, card);
    assert.equal(reopened.currentTime, 23);
    setVolume(0.35);
    assert.equal(reopened.volume, 0.35);

    releaseAudio("shared.mp3", reopened);
    stopPlayback();
    assert.equal(card.paused, true);
    const fresh = acquireAudio("shared.mp3");
    assert.notEqual(fresh, card);
    releaseAudio("shared.mp3", fresh);
  } finally {
    stopPlayback();
    globalThis.Audio = originalAudio;
  }
});

test("starting another article pauses the previous one", () => {
  const originalAudio = globalThis.Audio;
  globalThis.Audio = FakeAudio;
  try {
    const first = acquireAudio("first.mp3");
    const second = acquireAudio("second.mp3");
    claimPlayback(first);
    first.play();
    releaseAudio("first.mp3", first);
    claimPlayback(second);
    second.play();
    assert.equal(first.paused, true);
    assert.equal(second.paused, false);
    releaseAudio("second.mp3", second);
    stopPlayback();
  } finally {
    stopPlayback();
    globalThis.Audio = originalAudio;
  }
});

test("playback ownership follows the player that last claimed shared audio", () => {
  const originalAudio = globalThis.Audio;
  globalThis.Audio = FakeAudio;
  try {
    const audio = acquireAudio("owner.mp3");
    const sequence = {};
    const card = {};
    claimPlayback(audio, "article", sequence);
    assert.equal(ownsPlayback(audio, sequence), true);
    claimPlayback(audio, "article", card);
    assert.equal(ownsPlayback(audio, sequence), false);
    assert.equal(ownsPlayback(audio, card), true);
    releaseAudio("owner.mp3", audio);
    stopPlayback();
  } finally {
    stopPlayback();
    globalThis.Audio = originalAudio;
  }
});
