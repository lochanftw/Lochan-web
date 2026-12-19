(() => {
  const landing = document.querySelector(".landing");
  const intro = document.querySelector(".opening");
  const canvas = document.querySelector(".landing-pixels");
  const pointer = document.querySelector(".landing-pointer");
  const cursorSetting = document.querySelector(".cursor-setting");
  const cursorSelect = cursorSetting.querySelector("select");
  const [farthest, nearest, tip] = pointer.children;
  const ctx = canvas.getContext("2d");
  const useEffects = matchMedia("(min-width: 681px) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (!ctx) return;

  const blue = ["#73a6ff", "#bcd7ff", "#3b68c7"];
  const red = ["#ed8494", "#ffb4b7", "#ac3b58"];
  // Each band ends at the same height as its step in --paper-edge.
  const seamBands = [[13, 49], [24, 48.35], [33, 50.3], [43, 47.8], [54, 51.4],
    [67, 46.45], [81, 49.85], [91, 47.65], [Infinity, 50.3]];
  const pixels = [];
  const mouse = { x: 0, y: 0 };
  const near = { x: 0, y: 0 };
  const far = { x: 0, y: 0 };
  let frame = 0;
  let width = 0;
  let height = 0;
  let painted = 0;
  let drifted = 0;
  let shifted = 0;
  let seam = 0;
  let showPointer = false;
  let previousPoint;
  const cursorInterval = 25_000;
  let rotationIndex = 0;
  let nextShapeAt = Infinity;

  for (const [value, label] of pixelCursors.options) {
    cursorSelect.add(new Option(label, value));
  }

  function applyCursor(name) {
    const { hot, blue, red } = pixelCursors.get(name);
    pointer.style.setProperty("--cursor-blue", blue);
    pointer.style.setProperty("--cursor-red", red);
    pointer.style.setProperty("--cursor-hot-x", hot[0] + "px");
    pointer.style.setProperty("--cursor-hot-y", hot[1] + "px");
    pointer.dataset.shape = name;
  }

  cursorSelect.addEventListener("change", () => {
    pixelCursors.preference(cursorSelect.value);
    const auto = cursorSelect.value === "auto";
    if (auto) rotationIndex = 0;
    applyCursor(auto ? pixelCursors.rotation[rotationIndex] : cursorSelect.value);
    nextShapeAt = auto ? performance.now() + cursorInterval : Infinity;
  });

  cursorSelect.value = pixelCursors.preference();
  applyCursor(cursorSelect.value === "auto" ? pixelCursors.rotation[rotationIndex] : cursorSelect.value);

  function hidePointer() {
    showPointer = false;
    previousPoint = undefined;
    pointer.hidden = true;
    landing.classList.remove("has-pixel-pointer");
  }

  function sizeCanvas() {
    const density = Math.min(devicePixelRatio || 1, 1.5);
    width = landing.clientWidth;
    height = landing.clientHeight;
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx.setTransform(density, 0, 0, density, 0, 0);
  }

  function addPixel(x, y, vx, vy, size, life, colors) {
    if (pixels.length >= 86) pixels.shift();
    pixels.push({ x, y, vx, vy, size, life, age: 0, color: colors[Math.floor(Math.random() * colors.length)] });
  }

  function paint(timestamp) {
    if (!painted) painted = timestamp - 34;
    const delta = Math.min((timestamp - painted) / 1000, 0.07);
    painted = timestamp;

    if (timestamp - shifted > 65) {
      const nudge = showPointer ? Math.max(-19, Math.min(19, (mouse.x - width / 2) * 0.045)) : 0;
      seam = Math.round((Math.sin(timestamp * 0.0028) * 9 + nudge) / 3) * 3;
      landing.style.setProperty("--seam-shift", seam + "px");
      shifted = timestamp;
    }

    if (timestamp - drifted > 88) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const y = Math.random() * height;
      const x = width * (0.49 + (Math.random() - 0.5) * 0.05) + seam;
      addPixel(x, y, side * (28 + Math.random() * 59), (Math.random() - 0.5) * 18,
        3 + Math.floor(Math.random() * 7), 0.95 + Math.random() * 0.8, side < 0 ? blue : red);
      drifted = timestamp;
    }

    ctx.clearRect(0, 0, width, height);
    for (let index = pixels.length - 1; index >= 0; index -= 1) {
      const pixel = pixels[index];
      pixel.age += delta;
      if (pixel.age >= pixel.life) {
        pixels.splice(index, 1);
        continue;
      }

      pixel.x += pixel.vx * delta;
      pixel.y += pixel.vy * delta;
      ctx.globalAlpha = 0.79 * (1 - pixel.age / pixel.life);
      ctx.fillStyle = pixel.color;
      ctx.fillRect(Math.round(pixel.x / 2) * 2, Math.round(pixel.y / 2) * 2, pixel.size, pixel.size);
    }
    ctx.globalAlpha = 1;
  }

  function isPortfolioSide(x, y) {
    const [, edge] = seamBands.find(([bottom]) => y < height * bottom / 100);
    return x >= width * edge / 100 + seam;
  }

  function moveArrow(element, position) {
    element.style.transform = "translate3d(" + Math.round(position.x) + "px," + Math.round(position.y) + "px,0)";
    element.classList.toggle("is-red", isPortfolioSide(position.x + scrollX, position.y + scrollY));
  }

  function tick(timestamp) {
    if (timestamp - painted > 30) paint(timestamp);

    if (timestamp >= nextShapeAt) {
      rotationIndex = (rotationIndex + 1) % pixelCursors.rotation.length;
      applyCursor(pixelCursors.rotation[rotationIndex]);
      nextShapeAt = timestamp + cursorInterval;
    }

    if (showPointer) {
      near.x += (mouse.x - near.x) * 0.34;
      near.y += (mouse.y - near.y) * 0.34;
      far.x += (near.x - far.x) * 0.27;
      far.y += (near.y - far.y) * 0.27;
      moveArrow(tip, mouse);
      moveArrow(nearest, near);
      moveArrow(farthest, far);
    }

    frame = requestAnimationFrame(tick);
  }

  function syncEffects() {
    cursorSetting.hidden = !useEffects.matches;
    const introCoversHome = intro.open && !intro.hasAttribute("data-revealing-home");
    if (useEffects.matches && !document.hidden && !introCoversHome) {
      if (frame) return;
      sizeCanvas();
      painted = 0;
      if (cursorSelect.value === "auto") nextShapeAt = performance.now() + cursorInterval;
      frame = requestAnimationFrame(tick);
      return;
    }

    cancelAnimationFrame(frame);
    frame = 0;
    pixels.length = 0;
    seam = 0;
    ctx.clearRect(0, 0, width, height);
    landing.style.removeProperty("--seam-shift");
    hidePointer();
  }

  landing.addEventListener("pointermove", event => {
    if (!frame || event.pointerType !== "mouse") return;

    mouse.x = event.clientX;
    mouse.y = event.clientY;
    moveArrow(tip, mouse);
    if (!showPointer) {
      Object.assign(near, mouse);
      Object.assign(far, mouse);
      [nearest, farthest].forEach(arrow => moveArrow(arrow, mouse));
      showPointer = true;
      pointer.hidden = false;
      landing.classList.add("has-pixel-pointer");
    }
    pointer.classList.toggle("is-link", Boolean(event.target.closest("a, button, select")));

    const point = { x: event.pageX, y: event.pageY };
    if (previousPoint) {
      const dx = point.x - previousPoint.x;
      const dy = point.y - previousPoint.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 10) return;

      const count = Math.min(5, Math.floor(distance / 16) + 1);
      for (let index = 0; index < count; index += 1) {
        const amount = (index + 1) / count;
        const x = previousPoint.x + dx * amount;
        const y = previousPoint.y + dy * amount;
        addPixel(x, y, -dx / distance * 30, -dy / distance * 25 + 16,
          3 + Math.floor(Math.random() * 4), 0.28 + Math.random() * 0.24, isPortfolioSide(x, y) ? red : blue);
      }
    }
    previousPoint = point;
  }, { passive: true });

  for (const door of landing.querySelectorAll(".landing-door")) {
    door.addEventListener("pointerenter", event => {
      if (!frame || event.pointerType !== "mouse") return;

      const colors = isPortfolioSide(event.pageX, event.pageY) ? red : blue;
      for (let index = 0; index < 13; index += 1) {
        const angle = index * Math.PI * 2 / 13;
        const speed = 52 + Math.random() * 93;
        addPixel(event.pageX, event.pageY, Math.cos(angle) * speed, Math.sin(angle) * speed,
          3 + Math.floor(Math.random() * 5), 0.32 + Math.random() * 0.32, colors);
      }
    });
  }

  landing.addEventListener("pointerleave", hidePointer);
  window.addEventListener("blur", hidePointer);
  window.addEventListener("keydown", hidePointer);
  window.addEventListener("resize", () => { if (frame) sizeCanvas(); }, { passive: true });
  document.addEventListener("visibilitychange", syncEffects);
  useEffects.addEventListener("change", syncEffects);
  new MutationObserver(syncEffects).observe(intro, { attributeFilter: ["open", "data-revealing-home"] });
  syncEffects();
})();
