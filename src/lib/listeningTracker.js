export function createListeningTracker(audio, onProgress, now = () => performance.now()) {
  let articleId = null;
  let listening = false;
  let lastTime = 0;
  let lastPosition = 0;

  function resetPosition() {
    lastTime = now();
    lastPosition = audio.currentTime;
  }

  function update() {
    const time = now();
    const position = audio.currentTime;
    if (listening && articleId != null && !audio.seeking) {
      const elapsed = Math.max(0, (time - lastTime) / 1000);
      const played = Math.max(0, position - lastPosition);
      onProgress(articleId, Math.min(elapsed, played));
    }
    lastTime = time;
    lastPosition = position;
  }

  function start() {
    resetPosition();
    listening = true;
  }

  function stop() {
    update();
    listening = false;
  }

  function seek() {
    listening = false;
    resetPosition();
  }

  function seeked() {
    resetPosition();
    listening = !audio.paused && audio.readyState >= 3;
  }

  const events = {
    playing: start,
    timeupdate: update,
    pause: stop,
    waiting: stop,
    ended: stop,
    error: stop,
    seeking: seek,
    seeked,
  };
  Object.entries(events).forEach(([name, handler]) => audio.addEventListener(name, handler));

  return {
    setArticleId(id) {
      if (articleId !== id) {
        update();
        articleId = id;
        resetPosition();
      }
    },
    destroy() {
      update();
      Object.entries(events).forEach(([name, handler]) => audio.removeEventListener(name, handler));
    },
  };
}
