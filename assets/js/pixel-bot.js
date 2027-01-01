(function () {
  // 1. Pixel-Game Moving Background Canvas
  const canvas = document.createElement("canvas");
  canvas.id = "pixelBg";
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "0",
    pointerEvents: "none",
    opacity: "0.45",
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const px = 4; // pixel block size

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  const stars = Array.from({ length: 48 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    s: Math.random() > 0.6 ? px * 2 : px,
    speed: 0.25 + Math.random() * 0.65,
    color: Math.random() > 0.35 ? "#5ee7f5" : "#fde047",
  }));

  const blocks = Array.from({ length: 14 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: px * (3 + Math.floor(Math.random() * 3)),
    speed: 0.3 + Math.random() * 0.45,
    color: Math.random() > 0.5 ? "rgba(56, 189, 248, 0.22)" : "rgba(168, 85, 247, 0.22)",
  }));

  function drawPixelBg() {
    ctx.clearRect(0, 0, w, h);

    // Subtle pixel grid
    ctx.fillStyle = "rgba(148, 163, 184, 0.05)";
    for (let gx = 0; gx < w; gx += 48) {
      ctx.fillRect(gx, 0, 2, h);
    }
    for (let gy = 0; gy < h; gy += 48) {
      ctx.fillRect(0, gy, w, 2);
    }

    // Moving pixel stars
    stars.forEach((st) => {
      st.x -= st.speed;
      if (st.x < -st.s) {
        st.x = w + st.s;
        st.y = Math.random() * h;
      }
      ctx.fillStyle = st.color;
      ctx.fillRect(Math.round(st.x / px) * px, Math.round(st.y / px) * px, st.s, st.s);
    });

    // Floating pixel blocks
    blocks.forEach((b) => {
      b.y -= b.speed;
      if (b.y < -b.size) {
        b.y = h + b.size;
        b.x = Math.random() * w;
      }
      ctx.fillStyle = b.color;
      ctx.fillRect(Math.round(b.x / px) * px, Math.round(b.y / px) * px, b.size, b.size);
    });

    requestAnimationFrame(drawPixelBg);
  }
  drawPixelBg();

  // 2. Power Sphera (Ochobot-style) Floating Bot
  const style = document.createElement("style");
  style.textContent = `
    #spheraBotWrap {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 90;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
      pointer-events: none;
    }
    #spheraBubble {
      background: rgba(15, 23, 42, 0.92);
      color: #f8fafc;
      border: 2px solid #5ee7f5;
      border-radius: 12px;
      padding: 8px 12px;
      font-size: 0.8rem;
      max-width: 100px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45), 0 0 14px rgba(94, 231, 245, 0.25);
      pointer-events: auto;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    #spheraBot {
      width: 96px;
      height: 96px;
      position: relative;
      cursor: pointer;
      pointer-events: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #spheraBot img {
      width: 96px;
      height: 96px;
      object-fit: contain;
      display: block;
      filter: drop-shadow(0 0 12px rgba(94, 231, 245, 0.7)) drop-shadow(0 10px 16px rgba(245, 158, 11, 0.45));
      transition: filter 0.25s ease, transform 0.25s ease;
      animation: zyroFloat 2.4s ease-in-out infinite;
    }
    #spheraBot:hover img {
      filter: drop-shadow(0 0 18px rgba(94, 231, 245, 0.95)) drop-shadow(0 12px 22px rgba(245, 158, 11, 0.65));
      transform: scale(1.08);
    }
    @keyframes zyroFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-7px); }
    }
  `;
  document.head.appendChild(style);

  const tips = [
    "Hai! Saya ZyroBot ⚡ Jom teroka CodeQuest!",
    "Ingat: Jujukan → Pilihan → Ulangan!",
    "Jangan lupa semak ralat sintaks & logik!",
    "Selesaikan misi satu demi satu untuk kumpul XP ⭐",
  ];
  let tipIdx = 0;

  const zyroFrames = [
    "assets/image/ZyroBot - a.png",
    "assets/image/ZyroBot - b.png",
    "assets/image/ZyroBot - c.png",
  ];
  let zyroIdx = 0;

  const wrap = document.createElement("div");
  wrap.id = "spheraBotWrap";
  wrap.innerHTML = `
    <div id="spheraBubble">${tips[0]}</div>
    <div id="spheraBot" role="button" tabindex="0">
      <img id="zyroBotImg" src="${zyroFrames[0]}" alt="ZyroBot" />
    </div>
  `;
  document.body.appendChild(wrap);

  const botEl = document.getElementById("spheraBot");
  const botImg = document.getElementById("zyroBotImg");
  const bubble = document.getElementById("spheraBubble");

  setInterval(() => {
    zyroIdx = (zyroIdx + 1) % zyroFrames.length;
    botImg.src = zyroFrames[zyroIdx];
  }, 800);

  function nextTip() {
    tipIdx = (tipIdx + 1) % tips.length;
    bubble.textContent = tips[tipIdx];
  }
  setInterval(nextTip, 5000);
  botEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") nextTip();
  });
})();
