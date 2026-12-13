import { useSyncExternalStore } from "react";
import { createListeningTracker } from "./listeningTracker.js";
import { isArticleRead, markArticleRead } from "./readArticles.js";

/**
 * Tiny shared store for the article audio players:
 *  - only one article plays at a time (starting one pauses the previous),
 *  - players for the same audio share playback and metadata,
 *  - volume / mute are shared and remembered between visits.
 */

const STORAGE_KEY = "siftnews-audio";
const DEFAULT_VOLUME = 0.8;

function load() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
    const volume = typeof raw.volume === "number" ? Math.min(1, Math.max(0, raw.volume)) : DEFAULT_VOLUME;
    return { volume, muted: Boolean(raw.muted) };
  } catch {
    return { volume: DEFAULT_VOLUME, muted: false };
  }
}

let state = typeof window === "undefined" ? { volume: DEFAULT_VOLUME, muted: false } : load();
let current = null;
const audioEntries = new Map();
const playbackOwners = new WeakMap();
const listeningTimes = new Map();
const listeners = new Set();

function commit(next) {
  state = next;
  audioEntries.forEach(({ audio }) => {
    audio.volume = state.volume;
    audio.muted = state.muted;
  });
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — volume just won't be remembered */
  }
  listeners.forEach((cb) => cb());
}

function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getSnapshot = () => state;

export function useAudioSettings() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function setVolume(volume) {
  const v = Math.min(1, Math.max(0, volume));
  commit({ volume: v, muted: v === 0 });
}

export function toggleMute() {
  if (state.muted && state.volume === 0) commit({ volume: DEFAULT_VOLUME, muted: false });
  else commit({ ...state, muted: !state.muted });
}

function disposeIfUnused(entry) {
  if (entry.users > 0 || current === entry.audio) return;
  audioEntries.delete(entry.src);
  entry.tracker.destroy();
  entry.audio.removeEventListener("pause", entry.onStop);
  entry.audio.removeEventListener("ended", entry.onStop);
  entry.audio.removeEventListener("error", entry.onStop);
  entry.audio.removeAttribute("src");
  entry.audio.load();
}

export function acquireAudio(src) {
  let entry = audioEntries.get(src);
  if (!entry) {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = state.volume;
    audio.muted = state.muted;
    entry = { src, audio, users: 0 };
    entry.tracker = createListeningTracker(audio, (articleId, seconds) => {
      if (isArticleRead(articleId)) {
        listeningTimes.delete(articleId);
        return;
      }
      if (seconds <= 0) return;
      const total = (listeningTimes.get(articleId) ?? 0) + seconds;
      if (total >= 4) {
        listeningTimes.delete(articleId);
        markArticleRead(articleId);
      } else {
        listeningTimes.set(articleId, total);
      }
    });
    entry.onStop = () => {
      if (current === audio) current = null;
      disposeIfUnused(entry);
    };
    audio.addEventListener("pause", entry.onStop);
    audio.addEventListener("ended", entry.onStop);
    audio.addEventListener("error", entry.onStop);
    audioEntries.set(src, entry);
    audio.src = src;
    audio.load();
  }
  entry.users += 1;
  return entry.audio;
}

export function releaseAudio(src, audio) {
  const entry = audioEntries.get(src);
  if (!entry || entry.audio !== audio) return;
  entry.users -= 1;
  disposeIfUnused(entry);
}

// Call right before play(): pauses whichever other article was playing.
export function claimPlayback(el, articleId, owner) {
  if (current && current !== el) current.pause();
  current = el;
  playbackOwners.set(el, owner);
  for (const entry of audioEntries.values()) {
    if (entry.audio === el) {
      entry.tracker.setArticleId(articleId);
      break;
    }
  }
}

export function ownsPlayback(el, owner) {
  return playbackOwners.get(el) === owner;
}

export function releasePlayback(el) {
  if (current === el) current = null;
  for (const entry of audioEntries.values()) {
    if (entry.audio === el) {
      disposeIfUnused(entry);
      break;
    }
  }
}

export function stopPlayback() {
  if (current) current.pause();
}
