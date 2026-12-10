import React from "react";
import { relativeTime } from "../lib/helpers";

export default function PopularCard({ a, lang, onOpen }) {
  const time = relativeTime(a.publishedAt, lang);
  return (
    <button onClick={() => onOpen(a)} className="popular-card">
      <span className="popular-card-copy">
        <span className="popular-card-title">{a[lang].title}</span>
        <span className="popular-card-meta">
          {time && <>{time} • </>}{a.siteName}
        </span>
      </span>
    </button>
  );
}
