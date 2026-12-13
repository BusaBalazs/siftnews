import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../lib/firebase";
import { deriveCategories } from "../lib/helpers";

/**
 * Subscribes to articles in the Firestore `stories` collection, ordered by
 * relevance `score` descending — matching the document schema described
 * in the project brief (url, image, siteName, author, publishedAt, score,
 * category, subCategory, tags, hu, en, social).
 *
 * No mock/dummy data — if the collection is empty or unreachable, the
 * caller is told via `empty` / `error` so it can render the right state.
 */
export function useArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    const q = query(collection(db, "stories"), orderBy("score", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        if (cancelled) return;
        setArticles(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => {
        if (cancelled) return;
        console.error("[useArticles] Firestore subscription failed:", err);
        setError(err);
        setArticles([]);
        setLoading(false);
      },
    );
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  // Category links are never hardcoded — they're the unique `category`
  // values actually present in the loaded articles.
  const categories = useMemo(() => deriveCategories(articles), [articles]);
  const empty = !loading && !error && articles.length === 0;

  return { articles, categories, loading, error, empty };
}
