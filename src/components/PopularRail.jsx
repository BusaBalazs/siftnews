import React from "react";
import PopularCard from "./PopularCard";

export default function PopularRail({ articles, lang, t, onOpen }) {
  if (articles.length === 0) return null;
  return (
    <aside className="popular-rail">
      <div className="popular-rail-inner">
        <h2>{t.popularTitle}<small>Top {articles.length}</small></h2>
        {articles.map((a) => <PopularCard key={a.id ?? a.url + a.publishedAt} a={a} lang={lang} onOpen={onOpen} />)}
        {/* <div className="newsletter-box">
          <strong>{t.newsletterTitle}</strong>
          <p>{t.newsletterText}</p>
        </div> */}
      </div>
    </aside>
  );
}
