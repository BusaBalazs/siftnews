import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Loader2,
  Volume2,
  Volume1,
  VolumeX,
  RotateCw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { STRINGS } from "../i18n/strings";
import {
  acquireAudio,
  claimPlayback,
  ownsPlayback,
  releaseAudio,
  releasePlayback,
  setVolume,
  toggleMute,
  useAudioSettings,
} from "../lib/audioManager";

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function AudioPlayer({ src, lang, articleId, sequence }) {
  const t = STRINGS[lang];
  const audioRef = useRef(null);
  const ownerRef = useRef({});
  const sequenceRef = useRef(sequence);
  sequenceRef.current = sequence;
  const { volume, muted } = useAudioSettings();

  const [status, setStatus] = useState("idle"); // idle | loading | playing | paused | error
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const play = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.ended) el.currentTime = 0;
    claimPlayback(el, articleId, ownerRef.current);
    setStatus((s) => (s === "playing" ? s : "loading"));
    el.play().catch((err) => {
      // AbortError = play() was interrupted by a pause()/load(), not a real failure
      if (err?.name !== "AbortError") {
        el.dispatchEvent(new Event("playbackerror"));
        releasePlayback(el);
      }
    });
  }, [articleId]);

  useEffect(() => {
    const el = acquireAudio(src);
    audioRef.current = el;
    const updateTime = () => setCurrent(el.currentTime);
    const updateDuration = () =>
      setDuration(Number.isFinite(el.duration) ? el.duration : 0);
    const onPlay = () => {
      setStatus("loading");
      sequenceRef.current?.onPlaybackChange(ownsPlayback(el, ownerRef.current));
    };
    const onPlaying = () => setStatus("playing");
    const onWaiting = () => {
      if (!el.paused) setStatus("loading");
    };
    const onPause = () => {
      setStatus((s) => (s === "error" ? s : "paused"));
      sequenceRef.current?.onPlaybackChange(false);
    };
    const onError = () => {
      setStatus("error");
      sequenceRef.current?.onPlaybackChange(false);
    };
    const onEnded = () => {
      onPause();
      if (ownsPlayback(el, ownerRef.current)) sequenceRef.current?.onEnded();
    };
    const events = {
      loadedmetadata: updateDuration,
      durationchange: updateDuration,
      timeupdate: updateTime,
      seeking: updateTime,
      play: onPlay,
      playing: onPlaying,
      waiting: onWaiting,
      pause: onPause,
      ended: onEnded,
      error: onError,
      playbackerror: onError,
    };
    Object.entries(events).forEach(([name, handler]) =>
      el.addEventListener(name, handler),
    );
    if (sequenceRef.current?.restartFromBeginning && el.paused) el.currentTime = 0;
    updateTime();
    updateDuration();
    setStatus(
      el.error
        ? "error"
        : el.paused
          ? "paused"
          : el.readyState < 3
            ? "loading"
            : "playing",
    );
    if (sequenceRef.current?.autoStart) play();

    return () => {
      Object.entries(events).forEach(([name, handler]) =>
        el.removeEventListener(name, handler),
      );
      if (sequenceRef.current && ownsPlayback(el, ownerRef.current) && !el.paused) el.pause();
      audioRef.current = null;
      releaseAudio(src, el);
    };
  }, [src, play]);

  const articleOpen = sequence?.articleOpen;
  useEffect(() => {
    const el = audioRef.current;
    if (articleOpen && el && ownsPlayback(el, ownerRef.current) && !el.paused) {
      el.pause();
    }
  }, [articleOpen]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      if (sequenceRef.current?.restartFromBeginning) el.currentTime = 0;
      if (!sequenceRef.current?.onPlay()) play();
    }
    else el.pause();
  };

  const retry = () => {
    const el = audioRef.current;
    if (!el) return;
    setStatus("idle");
    el.load();
    play();
  };

  const seek = (e) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    const value = Number(e.target.value);
    el.currentTime = value;
    setCurrent(value);
  };

  const VolumeIcon =
    muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const shownVolume = muted ? 0 : volume;
  const progressPct = duration ? (current / duration) * 100 : 0;
  const playing = status === "playing";
  const step = (direction) => {
    const el = audioRef.current;
    sequence.onStep(direction, !!el && !el.paused);
  };

  return (
    <div
      role="group"
      aria-label={sequence ? t.sequenceTitle : t.listen}
      // clicks inside the player must not open the article modal
      onClick={(e) => e.stopPropagation()}
      className="audio-player flex items-center gap-2 rounded-lg px-2 py-1.5"
    >
      {sequence && (
        <button type="button" onClick={() => step(-1)} disabled={!sequence.hasPrevious}
          aria-label={t.audioPrevious} title={t.audioPrevious}
          className="sequence-skip">
          <SkipBack size={15} fill="currentColor" aria-hidden="true" />
        </button>
      )}
      {status === "error" ? (
        <>
          <span
            className="flex-1 text-[11px]  truncate"
            style={{ color: "var(--ink-muted)" }}
          >
            {t.audioError}
          </span>
          <button
            onClick={retry}
            aria-label={t.audioRetry}
            title={t.audioRetry}
            className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center"
            style={{ color: "var(--ink)" }}
          >
            <RotateCw size={14} />
          </button>
        </>
      ) : (
        <>
          <button
            onClick={togglePlay}
            aria-label={playing ? t.audioPause : t.audioPlay}
            title={playing ? t.audioPause : t.audioPlay}
            className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center transition-transform active:scale-90${playing ? " audio-playing" : ""}`}
            style={{ background: "var(--primary)", color: "#fff" }}
          >
            {status === "loading" ? (
              <Loader2 size={14} className="animate-spin" />
            ) : playing ? (
              <Pause size={13} fill="currentColor" />
            ) : (
              <Play size={13} fill="currentColor" style={{ marginLeft: 1 }} />
            )}
          </button>
          {sequence && (
            <button type="button" onClick={() => step(1)} disabled={!sequence.hasNext}
              aria-label={t.audioNext} title={t.audioNext}
              className="sequence-skip">
              <SkipForward size={15} fill="currentColor" aria-hidden="true" />
            </button>
          )}
          <input
            type="range"
            className="audio-range min-w-0 flex-1"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(current, duration || 1)}
            onChange={seek}
            disabled={!duration}
            aria-label={t.listen}
            style={{ "--fill": `${progressPct}%` }}
          />

          <span
            className="text-[11px]  tabular-nums shrink-0"
            style={{ color: "var(--ink-faint)" }}
          >
            {duration
              ? `${formatTime(current)} / ${formatTime(duration)}`
              : formatTime(current)}
          </span>

          {/* volume: click = mute / unmute, hover or focus = slider */}
          <div className="relative group shrink-0">
            <button
              onClick={toggleMute}
              aria-label={muted ? t.audioUnmute : t.audioMute}
              title={t.audioVolume}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ color: "var(--ink-muted)" }}
            >
              <VolumeIcon size={15} />
            </button>
            <div className="absolute bottom-full right-0 pb-2 hidden group-hover:block group-focus-within:block z-10">
              <div
                className="w-28 rounded-md px-3 py-2.5 shadow-lg"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <input
                  type="range"
                  className="audio-range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={shownVolume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label={t.audioVolume}
                  style={{ "--fill": `${shownVolume * 100}%` }}
                />
              </div>
            </div>
          </div>
        </>
      )}
      {sequence && status === "error" && (
        <button type="button" onClick={() => step(1)} disabled={!sequence.hasNext}
          aria-label={t.audioNext} title={t.audioNext}
          className="sequence-skip">
          <SkipForward size={15} fill="currentColor" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
