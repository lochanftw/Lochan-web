(() => {
  const cabinet = document.querySelector('#switch');
  const screen = cabinet?.querySelector('#switch-screen');
  if (!screen) return;

  const narrow = matchMedia('(max-width: 900px), (max-height: 620px), (pointer: coarse)');
  const landscape = matchMedia('(min-width: 580px) and (max-height: 550px) and (orientation: landscape)');
  const portrait = matchMedia('(max-width: 540px) and (orientation: portrait)');
  const nav = document.querySelector('#niche-navigation');
  const raceCanvas = screen.querySelector('#mk-canvas');
  const controls = document.querySelector('.mk-hud-controls, #cg-touch-controls, #ac-touch-controls');
  const controlParent = controls?.parentElement;
  const placeholder = document.createComment('game controls');
  controls?.before(placeholder);

  function fitConsole () {
    if (narrow.matches) {
      if (nav && nav.parentElement !== cabinet) cabinet.prepend(nav);
      if (controls && controls.parentElement !== cabinet) cabinet.appendChild(controls);
      controls?.classList.add('mobile-game-controls');

      if (!controls) return;
      const baseHeight = raceCanvas ? 288 : 320;
      const style = getComputedStyle(cabinet);
      const rail = landscape.matches ? parseFloat(style.getPropertyValue('--console-rail')) + parseFloat(style.columnGap) : 0;
      const heightLimit = landscape.matches ? Math.max(156, window.innerHeight - 124) : Infinity;
      const scale = Math.min(1.25, (cabinet.clientWidth - rail - 4) / 500, heightLimit / baseHeight);
      const height = raceCanvas && portrait.matches
        ? Math.round(Math.min(560, Math.max(baseHeight, window.innerHeight * 0.49 / scale)))
        : baseHeight;

      cabinet.style.setProperty('--console-scale', scale);
      cabinet.style.setProperty('--console-screen-height', `${height}px`);
    } else {
      if (nav && nav.parentElement === cabinet) document.body.prepend(nav);
      if (controls && controls.parentElement !== controlParent) placeholder.after(controls);
      controls?.classList.remove('mobile-game-controls');
      cabinet.style.removeProperty('--console-scale');
      cabinet.style.removeProperty('--console-screen-height');
    }
  }

  for (const button of controls?.querySelectorAll('[data-ac-key], .cg-pad-btn') ?? []) {
    function release (event) {
      const key = button.dataset.acKey;
      if (key && window.AnimalCrossing) window.AnimalCrossing.KEY_PRESSES[key] = false;
      if (!key && typeof button.onpointerup === 'function') button.onpointerup(event);
    }

    button.addEventListener('pointerdown', event => {
      button.setPointerCapture(event.pointerId);
      const key = button.dataset.acKey;
      if (key && window.AnimalCrossing) window.AnimalCrossing.KEY_PRESSES[key] = true;
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(type, release);
    window.addEventListener('blur', release);
  }

  new ResizeObserver(fitConsole).observe(cabinet);
  narrow.addEventListener('change', fitConsole);
  window.addEventListener('resize', fitConsole);
  fitConsole();
})();
