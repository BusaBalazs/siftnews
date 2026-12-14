import { useSyncExternalStore } from "react";

const STORAGE_KEY = "siftnews-read-ids";

function loadReadIds() {
  if (typeof window === "undefined") return new Set();
  try {
    const ids = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(ids)) throw new Error("Invalid read article data");
    return new Set(ids);
  } catch (error) {
    console.error("[readArticles] Could not load read articles:", error);
    return new Set();
  }
}

let readIds = loadReadIds();
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useReadArticles() {
  return useSyncExternalStore(subscribe, getReadArticles, getReadArticles);
}

export function getReadArticles() {
  return readIds;
}

export function isArticleRead(id) {
  return readIds.has(id);
}

export function markArticleRead(id) {
  if (readIds.has(id)) return;
  readIds = new Set(readIds).add(id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...readIds]));
  } catch (error) {
    console.error("[readArticles] Could not save read articles:", error);
  }
  listeners.forEach((listener) => listener());
}
