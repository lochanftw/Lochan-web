/* Ambient vibrant Hanuman background effects (GPU-optimized):
 * - Pre-rendered glow sprites (zero per-frame radial gradient allocations)
 * - rAF-throttled parallax, disabled on touch-only mobile devices
 * - Automatic pause when tab is hidden and respects prefers-reduced-motion
 */
(function () {
  if (document.getElementById("hanuman-aura-canvas")) return;

  const reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch =
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  const bgLayer = document.createElement("div");
  bgLayer.className = "hanuman-bg-layer";
  bgLayer.setAttribute("aria-hidden", "true");

  const sunRays = document.createElement("div");
  sunRays.className = "hanuman-sunrays";
  sunRays.setAttribute("aria-hidden", "true");

  const auraGlow = document.createElement("div");
  auraGlow.className = "hanuman-aura-glow";
  auraGlow.setAttribute("aria-hidden", "true");

  const canvas = document.createElement("canvas");
  canvas.id = "hanuman-aura-canvas";
  canvas.setAttribute("aria-hidden", "true");

  document.body.prepend(auraGlow);
  document.body.prepend(sunRays);
  document.body.prepend(bgLayer);

  if (reduced || isTouch) return;
  auraGlow.after(canvas);

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let frameId;
  let targetMx = 0.5;
  let targetMy = 0.5;
  let curMx = 0.5;
  let curMy = 0.5;

  const COLORS_DAY = [
    [255, 214, 102], // bright temple gold
    [255, 138, 42],  // glowing saffron
    [255, 92, 54],   // vibrant sindoor
    [255, 240, 190], // warm ivory spark
    [66, 224, 216],  // subtle peacock accent
  ];

  const COLORS_NIGHT = [
    [190, 220, 255], // full-moon silver-blue
    [142, 188, 255], // celestial sapphire
    [186, 148, 255], // twilight lavender
    [255, 244, 214], // distant starlight
    [255, 206, 118], // warm temple diya gold
  ];

  // Pre-render soft radial glow sprites once per palette (massive FPS win vs per-frame gradients!)
  function makeSprite(r, g, b) {
    const size = 64;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const gctx = c.getContext("2d");
    const grad = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
    grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.45)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  }

  const spritesDay = COLORS_DAY.map((c) => makeSprite(c[0], c[1], c[2]));
  const spritesNight = COLORS_NIGHT.map((c) => makeSprite(c[0], c[1], c[2]));

  function isNight() {
    return document.body.classList.contains("goodnite-mode");
  }

  const embers = [];
  const streaks = [];
  const ripples = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeEmber(randomY) {
    const isOrb = Math.random() < 0.22;
    const isAccent = Math.random() < 0.14;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : h + 12 + Math.random() * 60,
      r: isOrb ? 6 + Math.random() * 14 : 1.1 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(isOrb ? 0.18 + Math.random() * 0.26 : 0.45 + Math.random() * 1.1),
      phase: Math.random() * Math.PI * 2,
      twinkle: 0.6 + Math.random() * 1.6,
      alpha: isOrb ? 0.15 + Math.random() * 0.18 : 0.44 + Math.random() * 0.50,
      isOrb,
      colorIdx: isAccent ? 4 : Math.floor(Math.random() * 4),
    };
  }

  function spawnStreak() {
    streaks.push({
      x: Math.random() * w * 0.55,
      y: Math.random() * h * 0.32,
      vx: 3.5 + Math.random() * 2.5,
      vy: 0.9 + Math.random() * 1.1,
      len: 70 + Math.random() * 90,
      life: 1.0,
    });
  }

  resize();
  const emberCount = w < 900 || isTouch ? 36 : 72;
  for (let i = 0; i < emberCount; i++) embers.push(makeEmber(true));

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 120);
  }, { passive: true });

  if (!isTouch) {
    window.addEventListener("pointermove", (e) => {
      targetMx = e.clientX / Math.max(1, w);
      targetMy = e.clientY / Math.max(1, h);
    }, { passive: true });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("a, button, input, select, textarea, .win98popup")) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.72 });
  });

  let last = performance.now();
  let streakTimer = 2.8;

  function frame(now) {
    frameId = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now * 0.001;

    // Smooth rAF-driven parallax (no CSS transition fight on pointermove!)
    if (!isTouch) {
      curMx += (targetMx - curMx) * 0.08;
      curMy += (targetMy - curMy) * 0.08;
      const ox = (curMx - 0.5) * 20;
      const oy = (curMy - 0.5) * 14;
      auraGlow.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0)`;
      bgLayer.style.transform = `translate3d(${(-ox * 0.35).toFixed(1)}px, ${(-oy * 0.3).toFixed(1)}px, 0) scale(1.03)`;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    const sprites = isNight() ? spritesNight : spritesDay;
    for (let i = 0; i < embers.length; i++) {
      const p = embers[i];
      p.x += p.vx + Math.sin(t * 0.8 + p.phase) * (p.isOrb ? 0.25 : 0.36);
      p.y += p.vy;
      if (p.y < -32 || p.x < -32 || p.x > w + 32) {
        embers[i] = makeEmber(false);
        continue;
      }
      const pulse = 0.62 + 0.38 * Math.sin(t * p.twinkle + p.phase);
      const drawR = p.isOrb ? p.r * 1.45 : p.r * 3.4;
      const d = drawR * 2;
      ctx.globalAlpha = p.alpha * pulse;
      ctx.drawImage(sprites[p.colorIdx], p.x - drawR, p.y - drawR, d, d);
    }

    ctx.globalAlpha = 1;
    streakTimer -= dt;
    if (streakTimer <= 0 && streaks.length < 2) {
      spawnStreak();
      streakTimer = 4.8 + Math.random() * 5.0;
    }
    for (let i = streaks.length - 1; i >= 0; i--) {
      const s = streaks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= dt * 0.9;
      if (s.life <= 0) {
        streaks.splice(i, 1);
        continue;
      }
      const tx = s.x - (s.vx * s.len) / 5;
      const ty = s.y - (s.vy * s.len) / 5;
      const grad = ctx.createLinearGradient(s.x, s.y, tx, ty);
      grad.addColorStop(0, `rgba(255, 236, 178, ${(s.life * 0.85).toFixed(3)})`);
      grad.addColorStop(1, "rgba(255, 138, 42, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += dt * 190;
      rp.alpha -= dt * 0.95;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(255, 200, 92, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.globalCompositeOperation = "source-over";
  }

  function syncVisibility() {
    cancelAnimationFrame(frameId);
    if (!document.hidden) {
      last = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  document.addEventListener("visibilitychange", syncVisibility);
  syncVisibility();
})();
