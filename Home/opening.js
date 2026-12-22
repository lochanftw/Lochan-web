(() => {
  const intro = document.querySelector(".opening");
  const replay = document.querySelector(".replay");
  const skip = intro.querySelector(".skip-intro");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const gsap = window.gsap;

  if (!gsap || typeof intro.showModal !== "function") return;

  // Keep the intro on schedule when the visible preview drops frames.
  // The visibility handler pauses the timeline while the tab is hidden.
  gsap.ticker.lagSmoothing(0);

  const film = intro.querySelector(".film");
  const tunnel = film.querySelector(".film-tunnel");
  const tiles = film.querySelector(".tiles");
  const progress = intro.querySelector(".film-track div");
  const homeHeading = document.querySelector(".masthead h1");
  const blueTiles = ["#243960", "#4771a6", "var(--niche-bright)", "#344c80"];
  const redTiles = ["var(--portfolio-ink)", "#9d4b5d", "#d99198", "#8e3c50"];
  const tileExit = 2.36;
  const fadeDuration = 0.88;
  const duration = tileExit + fadeDuration;
  const compact = matchMedia("(pointer: coarse)").matches;
  const tileColumns = compact ? 6 : 8;
  const tileRows = compact ? 4 : 6;
  let timeline;
  let replaying = false;
  let frames;
  let cells;

  function prepareOpening() {
    if (frames) return;
    const frameCount = compact ? 6 : 9;
    frames = Array.from({ length: frameCount }, () => {
      const frame = document.createElement("div");
      const firstWord = document.createElement("span");
      const secondWord = document.createElement("span");
      frame.className = "tunnel-frame";
      firstWord.textContent = "Two";
      secondWord.textContent = "Worlds.";
      frame.append(firstWord, secondWord);
      return frame;
    });
    tunnel.append(...frames);

    tiles.style.setProperty("--columns", tileColumns);
    tiles.style.setProperty("--rows", tileRows);
    cells = Array.from({ length: tileColumns * tileRows }, (_, index) => {
      const tile = document.createElement("div");
      tile.className = "film-cell";
      const colors = index % tileColumns < tileColumns / 2 ? blueTiles : redTiles;
      tile.style.setProperty("--cell", colors[(index + Math.floor(index / tileColumns)) % colors.length]);
      return tile;
    });
    tiles.append(...cells);
  }

  function closeOpening() {
    if (!intro.open) return;

    timeline.kill();
    timeline = undefined;
    intro.removeAttribute("data-revealing-home");
    intro.close();
    const destination = replaying && !replay.hidden ? replay : homeHeading;
    destination.focus({ preventScroll: true });
  }

  function playOpening(fromReplay = false) {
    if (reducedMotion.matches || intro.open) return;

    prepareOpening();
    replaying = fromReplay;
    const depth = index => index * 8 / (frames.length - 1);
    gsap.set(intro, { opacity: 1 });
    gsap.set(tunnel, { opacity: 1 });
    gsap.set(frames, {
      scale: index => 0.14 + (depth(index) ** 1.75) * 0.032,
      rotation: index => -20 + depth(index) * 5,
      opacity: index => 0.34 + depth(index) * 0.075
    });
    gsap.set(cells, { scale: 0, opacity: 0, rotation: -22 });
    gsap.set(progress, { scaleX: 0 });
    const tileGrid = [tileRows, tileColumns];
    const tileOrder = { grid: tileGrid, from: "center", amount: 0.55 };
    timeline = gsap.timeline({ paused: true, onComplete: closeOpening });
    timeline
      .to(progress, { scaleX: 1, duration, ease: "none" }, 0)
      .to(frames, {
        scale: index => 0.44 + (depth(index) ** 1.7) * 0.13,
        rotation: index => 22 + depth(index) * 4,
        duration: 1.85,
        ease: "power2.in"
      }, 0)
      .to(cells, {
        scale: 1, rotation: 0, opacity: 0.95, stagger: tileOrder, duration: 0.5, ease: "power3.out"
      }, 1.31)
      .to(tunnel, { opacity: 0, duration: 0.43 }, 1.79)
      .to(cells, {
        scale: 0.2,
        rotation: 26,
        opacity: 0,
        stagger: { grid: tileGrid, from: "edges", amount: 0.38 },
        duration: 0.42,
        ease: "power3.inOut"
      }, tileExit)
      .to(intro, {
        opacity: 0,
        duration: fadeDuration,
        ease: "power2.out",
        onStart: () => intro.setAttribute("data-revealing-home", "")
      }, tileExit);
    intro.showModal();
    timeline.paused(document.hidden);
  }

  skip.addEventListener("click", closeOpening);
  intro.addEventListener("cancel", event => {
    event.preventDefault();
    closeOpening();
  });
  replay.addEventListener("click", () => playOpening(true));
  document.addEventListener("visibilitychange", () => {
    if (intro.open) timeline.paused(document.hidden);
  });
  reducedMotion.addEventListener("change", () => {
    replay.hidden = reducedMotion.matches;
    if (reducedMotion.matches) closeOpening();
  });
  replay.hidden = reducedMotion.matches;

  // A slow connection may have already revealed the doors. Never cover them again.
  if (document.documentElement.classList.contains("intro-pending")) {
    playOpening();
    document.documentElement.classList.remove("intro-pending");
  }
})();
