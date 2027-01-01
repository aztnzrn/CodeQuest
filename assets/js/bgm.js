(function () {
  const bgm = new Audio(encodeURI("assets/media/background music.mp3"));
  bgm.loop = true;
  bgm.volume = 0.35;
  let manualMuted = false;

  function updateBtn() {
    const btn = document.getElementById("bgmToggle");
    if (btn) btn.textContent = manualMuted ? "🔇 Senyap" : "🔊 Muzik";
  }

  function tryPlay() {
    if (!manualMuted) bgm.play().catch(() => {});
  }

  tryPlay();
  ["click", "keydown", "touchstart"].forEach((evt) => {
    window.addEventListener(evt, tryPlay, { once: true });
  });

  function syncVideoMute() {
    const anyPlaying = Array.from(document.querySelectorAll("video")).some(
      (v) => !v.paused && !v.ended,
    );
    bgm.muted = manualMuted || anyPlaying;
  }

  window.toggleGlobalBGM = function () {
    manualMuted = !manualMuted;
    if (!manualMuted) tryPlay();
    syncVideoMute();
    updateBtn();
  };

  document.addEventListener(
    "play",
    (e) => {
      if (e.target && e.target.tagName === "VIDEO") syncVideoMute();
    },
    true,
  );
  document.addEventListener(
    "pause",
    (e) => {
      if (e.target && e.target.tagName === "VIDEO") syncVideoMute();
    },
    true,
  );
  document.addEventListener(
    "ended",
    (e) => {
      if (e.target && e.target.tagName === "VIDEO") syncVideoMute();
    },
    true,
  );
})();
