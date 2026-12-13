import { getAudioUrl, groupArticlesByAge } from "./helpers.js";

export function sequenceArticles(articles, lang, readIds = new Set()) {
  return groupArticlesByAge(articles)
    .flatMap((group) => group.articles)
    .filter((article) => article.id != null && !readIds.has(article.id) && getAudioUrl(article, lang));
}

export function saveSequenceProgress(lang, progress) {
  try {
    window.localStorage.setItem(`siftnews-sequence-${lang}`, JSON.stringify(progress));
  } catch (error) {
    console.error("[newsSequence] Could not save playback progress:", error);
  }
}

export function resetSequenceProgress(articles, lang, readIds) {
  const progress = { currentId: sequenceArticles(articles, lang, readIds)[0]?.id ?? null };
  saveSequenceProgress(lang, progress);
  return progress;
}

export function restoreSequence(articles, saved, previousArticles = articles) {
  const ids = new Set(articles.map((article) => article.id));
  const previousIndex = previousArticles.findIndex((article) => article.id === saved?.currentId);
  const next = previousIndex < 0
    ? undefined
    : previousArticles.slice(previousIndex + 1).find((article) => ids.has(article.id));
  return {
    currentId: ids.has(saved?.currentId) ? saved.currentId : next?.id ?? articles[0]?.id,
  };
}
