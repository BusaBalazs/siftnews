import React, { useEffect, useMemo, useRef, useState } from "react";
import AudioPlayer from "./AudioPlayer";
import { STRINGS } from "../i18n/strings";
import { getAudioUrl } from "../lib/helpers";
import { restoreSequence, saveSequenceProgress, sequenceArticles } from "../lib/newsSequence";

export default function NewsSequencePlayer({ articles, lang, readIds, feedReadIds, articleOpen, dock, headerHeight, persistProgress = true }) {
  const allArticles = useMemo(() => sequenceArticles(articles, lang), [articles, lang]);
  const queue = useMemo(() => allArticles.filter((article) => !feedReadIds.has(article.id)), [allArticles, feedReadIds]);
  const totalCount = articles.filter((article) => article.id != null).length;
  const readCount = articles.filter((article) => article.id != null && readIds.has(article.id)).length;
  const [progress, setProgress] = useState({ currentId: undefined });
  const [autoStart, setAutoStart] = useState(false);
  const [docked, setDocked] = useState(false);
  const [shown, setShown] = useState(false);
  const previousQueue = useRef(allArticles);
  const playing = useRef(false);
  const initialized = useRef(false);
  const startingSequence = useRef(true);
  const t = STRINGS[lang];
  const restored = restoreSequence(queue, progress, previousQueue.current);
  const index = queue.findIndex((article) => article.id === restored.currentId);
  const article = queue[index];
  const currentRemoved = progress.currentId !== restored.currentId;
  const resumeAfterRemoval = currentRemoved && playing.current;

  useEffect(() => {
    if (dock) {
      setDocked(true);
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setShown(true));
      });
      return () => cancelAnimationFrame(frame);
    }
    setShown(false);
    const timer = setTimeout(() => setDocked(false), 350);
    return () => clearTimeout(timer);
  }, [dock]);

  useEffect(() => {
    previousQueue.current = queue;
    if (!initialized.current || currentRemoved) {
      initialized.current = true;
      if (currentRemoved) {
        setProgress(restored);
        setAutoStart(false);
      }
      if (persistProgress) saveSequenceProgress(lang, { currentId: restored.currentId ?? null });
    }
  }, [queue, currentRemoved, restored.currentId, lang, persistProgress]);

  const save = (next, start) => {
    setAutoStart(start);
    setProgress(next);
    if (persistProgress) saveSequenceProgress(lang, next);
  };

  const step = (direction, start) => {
    const next = queue[index + direction];
    if (next) {
      startingSequence.current = false;
      save({ currentId: next.id }, start);
    }
  };

  const ended = () => {
    const next = queue[index + 1];
    startingSequence.current = false;
    save({ currentId: next?.id ?? article.id }, Boolean(next));
  };

  const start = () => {
    startingSequence.current = false;
    save(restored, false);
    return false;
  };

  return (
    <div className="sequence-slot">
      <div
        className={`sequence-player${docked ? " is-docked" : ""}${shown ? " is-shown" : ""}`}
        style={{ "--sequence-header-height": `${headerHeight}px` }}
      >
        <div className="sequence-heading">
          <span>{t.sequenceTitle}</span>
          <span className="sequence-count" aria-label={t.sequenceProgress(readCount, totalCount)}>
            {readCount}/{totalCount}
          </span>
        </div>
        {article ? <AudioPlayer
          key={`${article.id}-${lang}`}
          src={getAudioUrl(article, lang)}
          articleId={article.id}
          lang={lang}
          sequence={{
            autoStart: currentRemoved ? resumeAfterRemoval : autoStart,
            restartFromBeginning: startingSequence.current,
            articleOpen,
            hasPrevious: index > 0,
            hasNext: index < queue.length - 1,
            onStep: step,
            onEnded: ended,
            onPlay: start,
            onPlaybackChange: (isPlaying) => { playing.current = isPlaying; },
          }}
        /> : <div className="audio-player sequence-empty">{t.sequenceEmpty}</div>}
      </div>
    </div>
  );
}
