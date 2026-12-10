import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Sun, Moon } from "lucide-react";
import FxTicker from "./FxTicker";
import { categoryLabel } from "../lib/helpers";
import { STRINGS } from "../i18n/strings";

export default function Header({ lang, setLang, theme, setTheme, categories, category, setCategory, headerRef, docked, entering, shown }) {
  const t = STRINGS[lang];
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const mobileCategoriesRef = useRef(null);
  const mobileCategoriesButtonRef = useRef(null);
  const date = new Intl.DateTimeFormat(lang === "hu" ? "hu-HU" : "en-US", {
    year: "numeric", month: "long", day: "numeric",
  }).format(new Date());

  useEffect(() => {
    if (!mobileCategoriesOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!mobileCategoriesRef.current?.contains(event.target)) {
        setMobileCategoriesOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMobileCategoriesOpen(false);
        mobileCategoriesButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileCategoriesOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header${docked ? " site-header-docked" : ""}${entering ? " is-entering" : ""}${shown ? " is-shown" : ""}`}
    >
      <div className="utility-bar">
        <time>{date}</time>
        <FxTicker lang={lang} />
        <div className="header-controls">
          <div className="language-switch" aria-label="Language">
            {["hu", "en"].map((language) => (
              <button key={language} onClick={() => setLang(language)} aria-pressed={lang === language}>
                {language.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="theme-toggle" onClick={() => setTheme((th) => th === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t.themeLight : t.themeDark} title={theme === "dark" ? t.themeLight : t.themeDark}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
      <div className="brand-row">
        <a href="#/" className="brand" aria-label="SiftNews">SIFT<span>NEWS</span></a>
        <nav className="category-nav" aria-label={t.categories}>
          {["all", ...categories].map((c) => (
            <button key={c} className={category === c ? "is-active" : ""} onClick={() => setCategory(c)} aria-pressed={category === c}>
              <span>{c === "all" ? t.all : categoryLabel(c, lang)}</span>
            </button>
          ))}
        </nav>
        <div className="mobile-category-dropdown" ref={mobileCategoriesRef}>
          <button
            ref={mobileCategoriesButtonRef}
            className="mobile-category-toggle"
            type="button"
            aria-expanded={mobileCategoriesOpen}
            aria-controls="mobile-category-options"
            onClick={() => setMobileCategoriesOpen((open) => !open)}
          >
            <span>{t.categories}</span>
            <ChevronDown size={18} aria-hidden="true" />
          </button>
          <nav
            id="mobile-category-options"
            className={`mobile-category-options${mobileCategoriesOpen ? " is-open" : ""}`}
            aria-label={t.categories}
            aria-hidden={!mobileCategoriesOpen}
          >
            <div className="mobile-category-options-inner">
              {["all", ...categories].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={category === c ? "is-active" : ""}
                  onClick={() => {
                    setCategory(c);
                    setMobileCategoriesOpen(false);
                    mobileCategoriesButtonRef.current?.focus({ preventScroll: true });
                  }}
                  aria-pressed={category === c}
                  tabIndex={mobileCategoriesOpen ? 0 : -1}
                >
                  {c === "all" ? t.all : categoryLabel(c, lang)}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
