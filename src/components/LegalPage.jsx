import React, { useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { LEGAL_PAGES } from "../i18n/legal";

// **bold** and [placeholder] inline markup
function Inline({ text }) {
  return text.split(/(\*\*.+?\*\*(?!\*)|\[[^\]]+\])/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    }
    if (part.startsWith("[") && part.endsWith("]")) {
      return <span key={i} className="legal-ph">{part}</span>;
    }
    return part;
  });
}

function Heading({ text }) {
  const m = text.match(/^(\d+)\.\s+(.*)$/);
  return m ? (
    <>
      <span className="legal-num">{m[1]}</span>
      <span>{m[2]}</span>
    </>
  ) : (
    <span>{text}</span>
  );
}

function Block({ block }) {
  if (typeof block === "string") return <p><Inline text={block} /></p>;
  if (Array.isArray(block)) {
    return <ul>{block.map((item, i) => <li key={i}><Inline text={item} /></li>)}</ul>;
  }
  if (block.h3) return <h3>{block.h3}</h3>;
  if (block.kv) {
    return (
      <dl className="legal-kv">
        {block.kv.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd><Inline text={v} /></dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
}

export default function LegalPage({ page, lang, t }) {
  const config = LEGAL_PAGES[page];
  const doc = config[lang];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    const previous = document.title;
    document.title = `${doc.title} — SiftNews`;
    return () => {
      document.title = previous;
    };
  }, [doc.title]);

  const goTo = (i) =>
    document.getElementById(`legal-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="legal">
      <nav className="legal-crumbs" aria-label="Breadcrumb">
        <a href="#/">{t.home}</a>
        <ChevronRight size={13} aria-hidden="true" />
        <span aria-current="page">{doc.title}</span>
      </nav>

      <header className="legal-head">
        <h1>{doc.title}</h1>
        <p>{doc.lead}</p>
        {config.meta && (
          <dl className="legal-meta">
            <div><dt>{t.legalWebsite}</dt><dd><Inline text="[https://shiftnews.hu]" /></dd></div>
            <div><dt>{t.legalEffective}</dt><dd><Inline text={lang === "hu" ? "[ÉÉÉÉ.HH.NN.]" : "[YYYY-MM-DD]"} /></dd></div>
            <div><dt>{t.legalOperator}</dt><dd><Inline text={lang === "hu" ? "[üzemeltető teljes neve]" : "[operator's full legal name]"} /></dd></div>
          </dl>
        )}
      </header>

      <div className="legal-layout">
        <aside className="legal-toc">
          <h2>{t.legalContents}</h2>
          <ol>
            {doc.sections.map((s, i) => (
              <li key={i}>
                <button onClick={() => goTo(i)}><Heading text={s.h} /></button>
              </li>
            ))}
          </ol>
        </aside>

        <div className="legal-body">
          {doc.sections.map((s, i) => (
            <section key={i} id={`legal-${i}`} className="legal-section">
              <h2><Heading text={s.h} /></h2>
              {s.blocks.map((b, j) => <Block key={j} block={b} />)}
            </section>
          ))}
          <a href="#/" className="legal-back">← {t.backHome}</a>
        </div>
      </div>
    </div>
  );
}
