import React, { useCallback, useMemo, useState, useEffect } from "react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import ArticleCard from "./components/ArticleCard";
import PopularRail from "./components/PopularRail";
import PopularModal from "./components/PopularModal";
import ArticleModal from "./components/ArticleModal";
import LoadingState from "./components/LoadingState";
import EmptyState from "./components/EmptyState";
import LegalPage from "./components/LegalPage";
import { STRINGS } from "./i18n/strings";
import { useArticles } from "./hooks/useArticles";
import { getPopularArticles, groupArticlesByAge, paginateArticlesByAge } from "./lib/helpers";
import { getLikedIds, toggleLike } from "./lib/likes";
import { stopPlayback } from "./lib/audioManager";
import { markArticleRead, useReadArticles } from "./lib/readArticles";

// Default theme follows the OS/browser color-scheme preference; the
// header toggle still lets the user override it for the session.
function getPreferredTheme() {
  if (typeof window === "undefined" || !window.matchMedia) return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

const LEGAL_ROUTES = { "/privacy": "privacy", "/terms": "terms", "/imprint": "imprint" };

function getLegalPage() {
  return LEGAL_ROUTES[window.location.hash.replace(/^#/, "")] ?? null;
}

export default function App() {
  const [theme, setTheme] = useState(getPreferredTheme);
  const [lang, setLang] = useState("hu");
  const [category, setCategory] = useState("all");
  const [activeId, setActiveId] = useState(() => window.history.state?.siftNewsArticleId ?? null);
  const [scrollPct, setScrollPct] = useState(0);
  const [themeTouched, setThemeTouched] = useState(false);
  const [likedIds, setLikedIds] = useState(() => getLikedIds());
  const [popularOpen, setPopularOpen] = useState(false);
  const [legalPage, setLegalPage] = useState(getLegalPage);
  const [paginationNow] = useState(() => Date.now());
  const [articleWindow, setArticleWindow] = useState({ days: 3, includeUndated: false });

  useEffect(() => {
    const onHash = () => setLegalPage(getLegalPage());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onPopState = (event) => setActiveId(event.state?.siftNewsArticleId ?? null);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const showHome = () => {
    if (window.location.hash) window.location.hash = "#/";
  };

  const { articles, categories, loading, error, empty, bumpLikes } =
    useArticles();
  const t = STRINGS[lang];
  const active = articles.find((article) => article.id === activeId);
  const readIds = useReadArticles();
  const pagination = useMemo(
    () => paginateArticlesByAge(articles, articleWindow.days, articleWindow.includeUndated, paginationNow),
    [articles, articleWindow, paginationNow],
  );

  useEffect(() => {
    if (active) markArticleRead(active.id);
  }, [active]);

  const openArticle = (article) => {
    window.history.pushState(
      { ...window.history.state, siftNewsArticleId: article.id },
      "",
    );
    setActiveId(article.id);
  };

  const closeArticle = () => {
    if (window.history.state?.siftNewsArticleId === activeId) {
      window.history.back();
    } else {
      setActiveId(null);
    }
  };

  // The hero always shows the newest three articles, independent of category.
  const hero = useMemo(
    () =>
      groupArticlesByAge(pagination.articles)
        .flatMap((group) => group.articles)
        .slice(0, 3),
    [pagination.articles],
  );

  const feedGroups = useMemo(
    () =>
      groupArticlesByAge(
        category === "all"
          ? pagination.articles
          : pagination.articles.filter((a) => a.category === category),
      ),
    [pagination.articles, category],
  );

  const popular = useMemo(() => getPopularArticles(pagination.articles, 6), [pagination.articles]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Keep following the OS preference live, unless the user has manually
  // toggled the theme switch during this session.
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (!themeTouched) setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [themeTouched]);

  const handleSetTheme = (updater) => {
    setThemeTouched(true);
    setTheme(updater);
  };

  const onScroll = useCallback(() => {
    const doc = document.documentElement;
    const pct =
      (window.scrollY / (doc.scrollHeight - doc.clientHeight || 1)) * 100;
    setScrollPct(Math.min(100, Math.max(0, pct)));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const handleToggleLike = (article) => {
    const nowLiked = toggleLike(article.id);
    setLikedIds(getLikedIds());
    bumpLikes(article.id, nowLiked ? 1 : -1);
  };

  return (
    <div id="top" className="site-shell">
      <div
        className="fixed top-0 left-0 right-0 z-50"
        style={{ height: 2, background: "var(--dial-track)" }}
      >
        <div
          style={{
            height: "100%",
            width: `${scrollPct}%`,
            background: "var(--accent)",
            transition: "width 0.1s linear",
          }}
        />
      </div>

      <Header
        lang={lang}
        setLang={(nextLang) => {
          if (nextLang !== lang) stopPlayback();
          setLang(nextLang);
        }}
        theme={theme}
        setTheme={handleSetTheme}
        categories={categories}
        category={category}
        setCategory={(c) => {
          setCategory(c);
          showHome();
        }}
      />

      <main className="page-width main-content">
        {legalPage && <LegalPage page={legalPage} lang={lang} t={t} />}

        {!legalPage && loading && <LoadingState label={t.loading} />}

        {!legalPage && !loading && error && (
          <EmptyState title={t.errorTitle} subtitle={t.errorSubtitle} />
        )}

        {!legalPage && !loading && !error && empty && (
          <EmptyState
            title={t.noArticlesTitle}
            subtitle={t.noArticlesSubtitle}
          />
        )}

        {!legalPage && !loading && !error && !empty && (
          <>
            <div className="news-layout">
              <div className="news-main">
                <HeroCarousel
                  items={hero}
                  lang={lang}
                  t={t}
                  onOpen={openArticle}
                  readIds={readIds}
                />
                {feedGroups.length === 0 && (
                  <EmptyState title={t.noPeriodTitle} subtitle={t.noPeriodSubtitle} />
                )}
                {feedGroups.map((group, i) => {
                  const heading =
                    group.days === 0 ? t.trending : t.daysAgo(group.days);
                  return (
                    <React.Fragment key={group.days}>
                      <div className="feed-heading section-heading">
                        <h2>{heading}</h2>
                        <div />
                        {i === 0 && (
                          <button
                            className="popular-mobile-button"
                            onClick={() => setPopularOpen(true)}
                          >
                            {t.popularButton} →
                          </button>
                        )}
                      </div>
                      <section className="article-grid" aria-label={heading}>
                        {group.articles.map((a) => (
                          <ArticleCard
                            key={a.id ?? a.url + a.publishedAt}
                            a={a}
                            lang={lang}
                            onOpen={openArticle}
                            liked={likedIds.has(a.id)}
                            read={readIds.has(a.id)}
                            onToggleLike={handleToggleLike}
                          />
                        ))}
                      </section>
                    </React.Fragment>
                  );
                })}
                {pagination.hasMore && (
                  <div className="load-more">
                    <button
                      onClick={() => setArticleWindow({
                        days: pagination.nextDays,
                        includeUndated: pagination.nextIncludesUndated,
                      })}
                    >
                      {t.moreNews}
                    </button>
                  </div>
                )}
              </div>

              <PopularRail
                articles={popular}
                lang={lang}
                t={t}
                onOpen={openArticle}
              />
            </div>
          </>
        )}
      </main>
      <footer className="site-footer">
        <a href="#/" className="footer-brand">
          SIFT<span>NEWS</span>
        </a>
        <span className="footer-copy">
          © {new Date().getFullYear()} {t.copyright}
        </span>
        <nav className="footer-links">
          <a href="#/privacy">{t.privacy}</a>
          <a href="#/terms">{t.terms}</a>
          <a href="#top">{t.contact}</a>
          <a href="#/imprint">{t.imprint}</a>
        </nav>
      </footer>

      {active && (
        <ArticleModal
          a={active}
          lang={lang}
          t={t}
          onClose={closeArticle}
          liked={likedIds.has(active.id)}
          onToggleLike={handleToggleLike}
        />
      )}

      {popularOpen && (
        <PopularModal
          articles={popular}
          lang={lang}
          t={t}
          onOpen={openArticle}
          onClose={() => setPopularOpen(false)}
        />
      )}
    </div>
  );
}
