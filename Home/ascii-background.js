(() => {
  const intro = document.querySelector(".opening");
  const toggle = document.querySelector(".ascii-toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  const frameInterval = 1000 / 12;

  let frame = 0;
  let renderedAt = 0;
  let elapsed = 0;
  let paused = false;

  const ramp = " .,:-+*#%@";
  const clamp = value => Math.min(1, Math.max(0, value));

  function quietArea(x, y, mirrored) {
    const center = mirrored ? 0.55 : 0.45;
    const distance = Math.hypot((x - center) / 0.30, (y - 0.53) / 0.22);
    return 0.14 + clamp((distance - 0.72) / 0.65) * 0.86;
  }

  function prepareWaves(columns, rows, mirrored) {
    const bands = 6;
    const strengths = new Float32Array(columns * rows);
    const weights = Array.from({ length: bands }, (_, line) => 0.54 + 0.39 * Math.sin((line + 1) * Math.PI / 7));
    const lastRow = rows - 1;

    function addBand(column, center, radius, weight) {
      const first = Math.max(0, Math.ceil((center - radius) * lastRow));
      const last = Math.min(lastRow, Math.floor((center + radius) * lastRow));
      for (let row = first; row <= last; row += 1) {
        const cell = row * columns + column;
        const ridge = (1 - Math.abs(row / lastRow - center) / radius) * weight;
        if (ridge > strengths[cell]) strengths[cell] = ridge;
      }
    }

    return {
      update(time) {
        strengths.fill(0);
        for (let column = 0; column < columns; column += 1) {
          const normalized = column / (columns - 1);
          const x = mirrored ? 1 - normalized : normalized;
          const envelope = 0.45 + 0.55 * Math.sin(x * Math.PI);
          for (let line = 0; line < bands; line += 1) {
            const center = 0.59 + (line - 2.5) * 0.037
              + envelope * (0.14 * Math.sin(tau * (x * 1.13 + line * 0.051 - time * 0.115))
              + 0.062 * Math.sin(tau * (x * 2.45 - line * 0.038 + time * 0.088)));
            addBand(column, center, 0.038, weights[line]);
          }
          addBand(column, 0.20 + 0.045 * Math.sin(tau * (x * 2 - 0.22 + time * 0.14)), 0.029, 0.45);
        }
        return strengths;
      },
    };
  }

  const fields = [...document.querySelectorAll(".landing .ascii-field")].map(element => ({
    element,
    mirrored: element.classList.contains("ascii-field--portfolio")
  }));

  function resizeFields() {
    let resized = false;
    for (const field of fields) {
      if (!field.element.clientWidth || !field.element.clientHeight) continue;

      const font = parseFloat(getComputedStyle(field.element).fontSize);
      const columns = Math.max(2, Math.floor(field.element.clientWidth / (font * 0.6)));
      const rows = Math.max(2, Math.floor(field.element.clientHeight / (font * 1.25)));
      if (columns === field.columns && rows === field.rows) continue;

      resized = true;
      field.columns = columns;
      field.rows = rows;
      field.pattern = prepareWaves(columns, rows, field.mirrored);
      field.weights = new Float32Array(columns * rows);
      field.specks = new Uint8Array(columns * rows);

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const cell = row * columns + column;
          const grain = ((column * 13 + row * 19) % 17) / 17;
          const clarity = quietArea(column / (columns - 1), row / (rows - 1), field.mirrored);
          field.weights[cell] = clarity * (0.73 + grain * 0.27) * (ramp.length - 1);
          field.specks[cell] = grain > 0.94 && clarity > 0.7 ? 1 : 0;
        }
      }
    }
    if (resized && !intro.open && (paused || reducedMotion.matches)) drawFields();
  }

  function drawFields() {
    for (const { element, columns, rows, pattern, weights, specks } of fields) {
      if (!pattern) continue;

      const strengths = pattern.update(elapsed);
      const lines = [];
      for (let row = 0; row < rows; row += 1) {
        let line = "";
        for (let column = 0; column < columns; column += 1) {
          const cell = row * columns + column;
          const tone = Math.round(strengths[cell] * weights[cell]);
          line += tone === 0 && specks[cell] ? "." : ramp[tone];
        }
        lines.push(line.trimEnd());
      }
      element.textContent = lines.join("\n");
    }
  }


  function tick(timestamp) {
    const delta = timestamp - renderedAt;
    if (delta >= frameInterval) {
      elapsed += Math.min(delta, 150) / 1000;
      renderedAt = timestamp;
      drawFields();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncAnimation() {
    toggle.hidden = reducedMotion.matches;
    const introCoversHome = intro.open && !intro.hasAttribute("data-revealing-home");
    if (paused || reducedMotion.matches || document.hidden || introCoversHome) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reducedMotion.matches && !intro.open) drawFields();
      return;
    }
    if (!frame) {
      elapsed += frameInterval / 1000;
      drawFields();
      renderedAt = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    const label = paused ? "Resume ASCII background" : "Pause ASCII background";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    toggle.firstElementChild.textContent = paused ? "▶︎" : "⏸︎";
    syncAnimation();
  });

  resizeFields();
  const observer = new ResizeObserver(resizeFields);
  fields.forEach(field => observer.observe(field.element));
  new MutationObserver(syncAnimation).observe(intro, { attributeFilter: ["open", "data-revealing-home"] });
  document.addEventListener("visibilitychange", syncAnimation);
  reducedMotion.addEventListener("change", syncAnimation);
  syncAnimation();
})();


