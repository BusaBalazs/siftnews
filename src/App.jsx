import React, { useCallback, useMemo, useState, useEffect, useRef } from "react";
import { ArrowUp, BookOpenCheck, LayoutGrid, Newspaper } from "lucide-react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import ArticleCard from "./components/ArticleCard";
import NewsSequencePlayer from "./components/NewsSequencePlayer";
import PopularRail from "./components/PopularRail";
import PopularModal from "./components/PopularModal";
import ArticleModal from "./components/ArticleModal";
import LoadingState from "./components/LoadingState";
import EmptyState from "./components/EmptyState";
import LegalPage from "./components/LegalPage";
import { STRINGS } from "./i18n/strings";
import { useArticles } from "./hooks/useArticles";
import { feedTabForCategory, filterFeedArticles, getFeaturedArticles, groupArticlesByAge, paginateArticlesByAge } from "./lib/helpers";
import { stopPlayback } from "./lib/audioManager";
import { markArticleRead, useReadArticles } from "./lib/readArticles";
import { resetSequenceProgress } from "./lib/newsSequence";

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
  const [feedTab, setFeedTab] = useState("unread");
  const [activeId, setActiveId] = useState(() => window.history.state?.siftNewsArticleId ?? null);
  const [scrollPct, setScrollPct] = useState(0);
  const [themeTouched, setThemeTouched] = useState(false);
  const [popularOpen, setPopularOpen] = useState(false);
  const [legalPage, setLegalPage] = useState(getLegalPage);
  const [paginationNow] = useState(() => Date.now());
  const [articleWindow, setArticleWindow] = useState({ days: 3, includeUndated: false });
  const [heroPassed, setHeroPassed] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 700);
  const [showMobileScrollTop, setShowMobileScrollTop] = useState(false);
  const [headerDocked, setHeaderDocked] = useState(false);
  const [headerEntering, setHeaderEntering] = useState(false);
  const [headerShown, setHeaderShown] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const heroRef = useRef(null);
  const headerRef = useRef(null);
  const inlineTabsRef = useRef(null);
  const sideTabsRef = useRef(null);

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

  const { articles, categories, loading, error, empty } =
    useArticles();
  const t = STRINGS[lang];
  const active = articles.find((article) => article.id === activeId);
  const readIds = useReadArticles();
  const [feedReadIds, setFeedReadIds] = useState(readIds);
  const previousFeedReadIds = useRef(feedReadIds);
  const pendingReadAnimationCount = useRef(0);
  const [readAnimation, setReadAnimation] = useState({ sequence: 0, count: 0 });
  const pagination = useMemo(
    () => paginateArticlesByAge(articles, articleWindow.days, articleWindow.includeUndated, paginationNow),
    [articles, articleWindow, paginationNow],
  );

  useEffect(() => {
    if (!active) return;
    markArticleRead(active.id);
  }, [active]);

  useEffect(() => {
    let added = 0;
    for (const id of feedReadIds) {
      if (!previousFeedReadIds.current.has(id)) added += 1;
    }
    previousFeedReadIds.current = feedReadIds;
    if (added) pendingReadAnimationCount.current += added;
  }, [feedReadIds]);

  useEffect(() => {
    if (active || pendingReadAnimationCount.current === 0) return undefined;
    const timer = setTimeout(() => {
      const count = pendingReadAnimationCount.current;
      pendingReadAnimationCount.current = 0;
      setReadAnimation((animation) => ({ sequence: animation.sequence + 1, count }));
    }, 1);
    return () => clearTimeout(timer);
  }, [active, feedReadIds]);

  const changeFeedTab = (nextTab) => {
    if (nextTab === feedTab) return;
    resetSequenceProgress(articles, lang, readIds);
    setFeedReadIds(readIds);
    setFeedTab(nextTab);
  };

  useEffect(() => {
    if (feedTab !== "unread") resetSequenceProgress(articles, lang, readIds);
  }, [articles, feedTab, lang, readIds]);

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

  // The hero always shows the newest six articles, independent of category.
  const hero = useMemo(
    () =>
      groupArticlesByAge(articles)
        .flatMap((group) => group.articles)
        .slice(0, 6),
    [articles],
  );

  const feedPagination = useMemo(
    () => paginateArticlesByAge(
      filterFeedArticles(articles, category, feedTab, feedReadIds),
      articleWindow.days,
      articleWindow.includeUndated,
      paginationNow,
    ),
    [articles, category, feedTab, feedReadIds, articleWindow, paginationNow],
  );
  const feedGroups = useMemo(() => groupArticlesByAge(feedPagination.articles), [feedPagination.articles]);

  const popular = useMemo(() => getFeaturedArticles(pagination.articles, 6), [pagination.articles]);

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
    const heroExited = !!heroRef.current && heroRef.current.getBoundingClientRect().bottom <= 0;
    setIsMobile(window.innerWidth <= 700);
    setHeroPassed(window.innerWidth >= 1024 && heroExited);
    setShowMobileScrollTop(window.innerWidth < 1024 && heroExited);
  }, []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onScroll, legalPage, loading, error, empty, hero.length]);

  useEffect(() => {
    if (heroPassed) {
      setHeaderHeight(headerRef.current?.offsetHeight ?? 0);
      setHeaderDocked(true);
      setHeaderEntering(true);
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          setHeaderEntering(false);
          setHeaderShown(true);
        });
      });
      return () => cancelAnimationFrame(frame);
    }
    setHeaderEntering(false);
    setHeaderShown(false);
    const timer = setTimeout(() => setHeaderDocked(false), 350);
    return () => clearTimeout(timer);
  }, [heroPassed]);

  useEffect(() => {
    if (headerRef.current) headerRef.current.inert = headerDocked && !headerShown;
  }, [headerDocked, headerShown]);

  useEffect(() => {
    const from = heroPassed ? inlineTabsRef.current : sideTabsRef.current;
    const to = heroPassed ? sideTabsRef.current : inlineTabsRef.current;
    if (!from?.contains(document.activeElement)) return;
    const tab = document.activeElement.dataset.feedTab;
    to?.querySelector(`[data-feed-tab="${tab}"]`)?.focus({ preventScroll: true });
  }, [heroPassed]);

  const renderFeedTabs = (side = false) => {
    const hidden = side ? !heroPassed && !isMobile : heroPassed || isMobile;
    return (
      <div
        ref={side ? sideTabsRef : inlineTabsRef}
        className={side ? `feed-tabs feed-tabs-side${heroPassed ? " is-shown" : ""}` : `feed-tabs feed-tabs-inline${heroPassed ? " is-hidden" : ""}`}
        role="group"
        aria-label={t.feedFilters}
        aria-hidden={hidden}
      >
        {[
          ["unread", t.trending, Newspaper],
          ["read", t.readTab, BookOpenCheck],
          ["all", t.allNews, LayoutGrid],
        ].map(([tab, label, Icon]) => (
          <button
            key={tab}
            data-feed-tab={tab}
            className={[
              feedTab === tab ? "is-active" : "",
              tab === "read" && readAnimation.sequence
                ? `feed-tab-pulse-${readAnimation.sequence % 2}`
                : "",
            ].filter(Boolean).join(" ")}
            aria-label={label}
            aria-pressed={feedTab === tab}
            tabIndex={hidden ? -1 : undefined}
            title={side ? label : undefined}
            onClick={() => changeFeedTab(tab)}
          >
            {side ? <Icon size={20} aria-hidden="true" /> : label}
            {side && <span className="feed-tab-caption" aria-hidden="true">{label}</span>}
            {tab === "read" && readAnimation.sequence > 0 && (
              <span key={readAnimation.sequence} className="feed-tab-increment" aria-hidden="true">
                +{readAnimation.count}
              </span>
            )}
          </button>
        ))}
      </div>
    );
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

      {showMobileScrollTop && (
        <button
          className="mobile-scroll-top"
          type="button"
          aria-label={t.scrollToTop}
          title={t.scrollToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}

      <div style={headerDocked ? { height: headerHeight } : undefined}>
        <Header
          headerRef={headerRef}
          docked={headerDocked}
          entering={headerEntering}
          shown={headerShown}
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
            const nextTab = feedTabForCategory(articles, c, feedTab, feedReadIds);
            changeFeedTab(nextTab);
            showHome();
          }}
        />
      </div>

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
                {hero.length > 0 && (
                  <div ref={heroRef}>
                    <HeroCarousel
                      items={hero}
                      lang={lang}
                      t={t}
                      onOpen={openArticle}
                    />
                  </div>
                )}
                <div className="feed-heading feed-tabs-heading">
                  {renderFeedTabs()}
                  {renderFeedTabs(true)}
                  <button
                    className="popular-mobile-button"
                    onClick={() => setPopularOpen(true)}
                  >
                    {t.popularButton} →
                  </button>
                </div>
                <div className="feed-content">
                  {feedTab === "unread" && <NewsSequencePlayer
                    key={lang}
                    articles={articles}
                    lang={lang}
                    readIds={readIds}
                    feedReadIds={feedReadIds}
                    articleOpen={Boolean(active)}
                    dock={heroPassed || showMobileScrollTop}
                    headerHeight={headerHeight}
                  />}
                  {feedGroups.length === 0 && (
                    <EmptyState title={t.noPeriodTitle} subtitle={t.noPeriodSubtitle} />
                  )}
                  {feedGroups.map((group) => {
                    const heading = group.days === 0
                      ? { unread: t.trending, read: t.readTab, all: t.allNews }[feedTab]
                      : t.daysAgo(group.days);
                    return (
                      <React.Fragment key={group.days}>
                        {group.days !== 0 && (
                          <div className="feed-heading section-heading">
                            <h2>{heading}</h2>
                            <div />
                          </div>
                        )}
                        <section className="article-grid" aria-label={heading}>
                          {group.articles.map((a) => (
                            <ArticleCard
                              key={a.id ?? a.url + a.publishedAt}
                              a={a}
                              lang={lang}
                              onOpen={openArticle}
                              read={readIds.has(a.id)}
                            />
                          ))}
                        </section>
                      </React.Fragment>
                    );
                  })}
                  {feedPagination.hasMore && (
                    <div className="load-more">
                      <button
                        onClick={() => setArticleWindow({
                          days: feedPagination.nextDays,
                          includeUndated: feedPagination.nextIncludesUndated,
                        })}
                      >
                        {t.moreNews}
                      </button>
                    </div>
                  )}
                </div>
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
