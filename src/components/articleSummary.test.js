import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { STRINGS } from "../i18n/strings.js";

test("cards, hero and modal support old and new article summaries in both languages", async () => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
  });
  try {
    const [{ default: ArticleCard }, { default: HeroCarousel }, { default: ArticleModal }] =
      await Promise.all([
        server.ssrLoadModule("/src/components/ArticleCard.jsx"),
        server.ssrLoadModule("/src/components/HeroCarousel.jsx"),
        server.ssrLoadModule("/src/components/ArticleModal.jsx"),
      ]);
    const oldArticle = {
      category: "Science", tags: [], score: 80,
      hu: { title: "Cím", excerpt: "Régi kivonat", what_happened: "Régi esemény" },
      en: { title: "Title", excerpt: "Old excerpt", what_happened: "Old event" },
    };
    const newArticle = {
      ...oldArticle,
      hu: { title: "Cím", what_happened: "Új esemény" },
      en: { title: "Title", what_happened: "New event" },
    };
    for (const [article, summaries, events, legacy] of [
      [oldArticle, { hu: "Régi kivonat", en: "Old excerpt" }, { hu: "Régi esemény", en: "Old event" }, true],
      [newArticle, { hu: "Új esemény", en: "New event" }, { hu: "Új esemény", en: "New event" }, false],
    ]) {
      for (const lang of ["hu", "en"]) {
        const t = STRINGS[lang];
        const card = renderToStaticMarkup(React.createElement(ArticleCard, { a: article, lang }));
        const hero = renderToStaticMarkup(React.createElement(HeroCarousel, { items: [article], lang, t }));
        const modal = renderToStaticMarkup(React.createElement(ArticleModal, { a: article, lang, t }));
        assert.ok(card.includes(summaries[lang]));
        assert.ok(hero.includes(summaries[lang]));
        assert.equal(modal.includes(t.summary), legacy);
        assert.equal(modal.split(events[lang]).length - 1, 1);
        if (legacy) assert.ok(modal.includes(summaries[lang]));
      }
    }
  } finally {
    await server.close();
  }
});
