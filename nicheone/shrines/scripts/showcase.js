function initShrineTabs () {
  const btns = [...document.querySelectorAll('.shrine-tab-btn[data-tab]')];
  const panels = [...document.querySelectorAll('.shrine-tab-panel')];
  if (!btns.length) return;

  function activate (tabId) {
    btns.forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabId);
      b.setAttribute('aria-pressed', String(b.dataset.tab === tabId));
    });
    panels.forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
  }

  activate((btns.find(btn => btn.classList.contains('active')) || btns[0]).dataset.tab);
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activate(btn.dataset.tab);
      if (location.hash.startsWith('#tab-')) history.replaceState(null, '', '#tab-' + btn.dataset.tab);
    });
  });

  // Medallion landing hub wiring (Animal Crossing shrine pattern)
  const hubCards = document.querySelectorAll('.medallion-card[data-open-tab]');
  if (hubCards.length) {
    let opener;
    function openHash () {
      const tab = btns.find(btn => location.hash === '#tab-' + btn.dataset.tab ||
        location.hash === '#' + btn.dataset.tab);
      document.body.classList.toggle('shrine-section-open', Boolean(tab));
      if (tab) activate(tab.dataset.tab);
      (tab || opener)?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.addEventListener('hashchange', openHash);
    if (location.hash) openHash();
    hubCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        opener = card;
        history.pushState(null, '', card.hash);
        openHash();
      });
    });
    const backBtn = document.getElementById('hub-return-btn');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        history.replaceState(null, '', location.pathname + location.search);
        openHash();
      });
    }
  }
}

function initShrineThemes (storageKey, themes, defaultKey) {
  const dock = document.getElementById('shrine-themes');
  if (!dock || !themes) return;

  let activeKey = defaultKey;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved && themes[saved]) activeKey = saved;
  } catch {}

  function applyTheme (key) {
    const t = themes[key];
    if (!t) return;
    activeKey = key;
    const body = document.body;
    body.style.setProperty('--shrine-accent', t.accent);
    body.style.setProperty('--shrine-accent-2', t.accent2);
    body.style.setProperty('--shrine-bg-top', t.bgTop);
    body.style.setProperty('--shrine-bg-bottom', t.bgBottom);
    dock.querySelectorAll('.theme-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.theme === key);
    });
    try { localStorage.setItem(storageKey, key); } catch {}
  }

  Object.entries(themes).forEach(([key, t]) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'theme-chip';
    chip.dataset.theme = key;
    chip.innerText = t.label;
    chip.addEventListener('click', () => applyTheme(key));
    dock.appendChild(chip);
  });

  applyTheme(activeKey);
}

let audioCtx = null;
function playShrineTone (freq = 520, duration = 0.08, type = 'triangle', gainPeak = 0.06) {
  try {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) audioCtx = new AudioCtor();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainPeak, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {}
}

