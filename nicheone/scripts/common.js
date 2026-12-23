// The local preview mounts these scripts at /scripts/, Pages at /<repo>/nicheone/scripts/.
const nicheBase = new URL('../', document.currentScript.src).pathname.slice(0, -1);
const siteBase = nicheBase.replace(/\/nicheone$/, '');

// Use a native CSS cursor so dialogs and zoomed game surfaces track the pointer.
// Touch-only devices need neither the drawing code nor a running timer.
(() => {
  const mouse = matchMedia('(any-pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timer, requested = false;
  const root = document.documentElement;
  function syncCursor () {
    clearTimeout(timer);
    if (!mouse.matches || document.hidden) return;
    if (typeof pixelCursors === 'undefined') {
      if (requested) return;
      requested = true;
      if (!document.querySelector('link[href$="/stylesheets/cursor.css"]')) {
        const sheet = document.createElement('link');
        sheet.rel = 'stylesheet';
        sheet.href = nicheBase + '/stylesheets/cursor.css';
        document.head.appendChild(sheet);
      }
      const script = document.createElement('script');
      script.src = siteBase + '/Home/cursor-shapes.js';
      script.onload = syncCursor;
      document.head.appendChild(script);
      return;
    }
    const choice = pixelCursors.preference();
    const rotate = choice === 'auto' && !reduced.matches;
    const now = Date.now();
    const index = rotate ? Math.floor(now / 25000) % pixelCursors.rotation.length : 0;
    const name = choice === 'auto' ? pixelCursors.rotation[index] : choice;
    const { blue, hot } = pixelCursors.get(name);
    const icon = blue + ' ' + hot.join(' ');
    root.style.setProperty('--niche-cursor', icon + ', auto');
    root.style.setProperty('--niche-link-cursor', icon + ', pointer');
    if (rotate) timer = setTimeout(syncCursor, 25000 - now % 25000);
  }
  mouse.addEventListener('change', syncCursor);
  reduced.addEventListener('change', syncCursor);
  document.addEventListener('visibilitychange', syncCursor);
  syncCursor();
})();

// Draw a complete first frame behind the splash before enabling touch input.
async function prepareGameScene (sprites, drawScene, gameLoop) {
  const button = document.querySelector('#splash-screen button');
  const images = Object.values(sprites).filter(image => image.src);
  try {
    await Promise.all(images.map(image => image.decode()));
  } catch {
    button.textContent = 'Retry loading';
    button.onclick = () => location.reload();
    button.disabled = false;
    return;
  }
  drawScene();
  button.addEventListener('click', () => requestAnimationFrame(gameLoop), { once: true });
  button.textContent = 'Click to Play!';
  button.disabled = false;
}

function deferredAudio (url) {
  const audio = new Audio();
  audio.preload = 'none';
  audio.src = url;
  return audio;
}

const PAGES = [
  { title: 'Home', path: '/' },
  { title: 'Games I Played', path: '/my-games' },
  { title: 'About Me', path: '/about-me' },
  { title: 'Games You Can Play', path: '/games' },
  { title: 'Shrines', path: '/shrines' },
  { title: 'Gallery', path: '/gallery' },
  { title: 'Stickers', path: '/stickers' },
];

const PAGES_WITHOUT_NAVIGATION = ['/'];
const GAME_HUD_PATHS = [
  '/games/chao-garden',
  '/games/animal-crossing',
  '/games/mario-kart',
];

let isNavOpen = false;

function getNichePath () {
  return window.location.pathname.slice(nicheBase.length).replace(/^\/nicheone(?=\/|$)/, '') || '/';
}

// Initializes the navigation
function initNav () {
  const body = document.body || document.getElementsByTagName('body')[0];
  if (!body) return;

  const navBar = document.createElement('div');
  navBar.id = 'niche-navigation';
  body.prepend(navBar);

  const navButton = document.createElement('button');
  navButton.id = 'nav-button';
  navButton.type = 'button';
  navButton.title = 'Navigation';
  navButton.setAttribute('aria-expanded', 'false');
  navButton.setAttribute('aria-controls', 'nav-menu');
  navButton.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleNav();
  });

  const burger = document.createElement('span');
  burger.className = 'nav-hamburger';
  burger.setAttribute('aria-hidden', 'true');
  burger.appendChild(document.createElement('i'));
  burger.appendChild(document.createElement('i'));
  burger.appendChild(document.createElement('i'));

  const navButtonSpan = document.createElement('span');
  navButtonSpan.innerText = 'Menu';

  navButton.appendChild(burger);
  navButton.appendChild(navButtonSpan);
  navBar.appendChild(navButton);

  const navMenu = document.createElement('nav');
  navMenu.id = 'nav-menu';
  navMenu.className = 'hidden';
  navMenu.setAttribute('aria-label', 'Site navigation');

  const currentPath = getNichePath();
  PAGES.forEach((page, idx) => {
    const navLink = document.createElement('a');
    navLink.href = page.path === '/' ? siteBase + '/nicheone/' : nicheBase + page.path + '/';
    navLink.innerText = page.title;
    navLink.dataset.index = String(idx + 1).padStart(2, '0');
    navLink.style.setProperty('--nav-i', String(idx));
    const isMatch = page.path === '/'
      ? currentPath === '/'
      : currentPath === page.path || currentPath.startsWith(page.path + '/');
    if (isMatch) navLink.classList.add('is-current');
    navMenu.appendChild(navLink);
  });

  navBar.appendChild(navMenu);

  document.addEventListener('click', (e) => {
    if (isNavOpen && !navMenu.contains(e.target) && !navButton.contains(e.target)) {
      toggleNav(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isNavOpen) {
      toggleNav(false);
      navButton.focus({ preventScroll: true });
    }
  });
}

// Shows/Hides the navigation menu
function toggleNav (forceState) {
  const navMenu = document.getElementById('nav-menu');
  const navButton = document.getElementById('nav-button');
  if (!navMenu) return;

  isNavOpen = typeof forceState === 'boolean' ? forceState : !isNavOpen;
  if (navButton) {
    navButton.classList.toggle('is-open', isNavOpen);
    navButton.setAttribute('aria-expanded', String(isNavOpen));
  }

  if (isNavOpen) {
    navMenu.classList.remove('hidden');
    navMenu.style.display = 'flex';
    requestAnimationFrame(() => {
      if (isNavOpen) navMenu.classList.add('is-open');
    });
  } else {
    navMenu.classList.remove('is-open');
    setTimeout(() => {
      if (!isNavOpen) navMenu.style.display = 'none';
    }, 220);
  }
}

// Calculates whether the current page should have navigation or not
function hasNavigation () {
  const path = getNichePath();
  return PAGES_WITHOUT_NAVIGATION.includes(path) ? false : true;
}

// Lightweight ambient motion canvas behind hub pages (skipped on heavy catalogs & game HUDs)
function initMotionField () {
  if (document.body.hasAttribute('data-scene')) return;
  const path = getNichePath();
  const isLightHub = path === '/' || path === '/games/' || path === '/games' || path === '/blog/' || path === '/blog' || path === '/shrines/' || path === '/shrines';
  if (!isLightHub || GAME_HUD_PATHS.some((gp) => path.startsWith(gp))) return;
  if (document.getElementById('motion-field')) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'motion-field';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  const shapes = [];
  const palette = ['#93C5FD', '#38BDF8', '#D6FF2B', '#FFFFFF'];

  function setup () {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    shapes.length = 0;
    const count = w < 768 ? 8 : 12;
    for (let i = 0; i < count; i++) {
      shapes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: 6 + Math.random() * 10,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        kind: i % 4,
        color: palette[i % palette.length],
        alpha: 0.14 + Math.random() * 0.14,
      });
    }
  }

  setup();
  window.addEventListener('resize', setup, { passive: true });

  let t = 0;
  let lastDraw = 0;
  let frameId;
  function frame (now) {
    frameId = requestAnimationFrame(frame);
    if (now - lastDraw < 32) return;
    lastDraw = now;
    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    // Subtle single cyan sine wave
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.14)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 44) {
      const y = h * 0.5 + Math.sin(x * 0.006 + t) * 42;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (let i = 0; i < shapes.length; i++) {
      const s = shapes[i];
      s.x += s.vx;
      s.y += s.vy;
      s.angle += s.spin;

      if (s.x < -24) s.x = w + 24;
      if (s.x > w + 24) s.x = -24;
      if (s.y < -24) s.y = h + 24;
      if (s.y > h + 24) s.y = -24;

      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.globalAlpha = s.alpha;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.5;

      if (s.kind === 0) {
        ctx.beginPath();
        ctx.moveTo(-s.size, 0);
        ctx.lineTo(s.size, 0);
        ctx.moveTo(0, -s.size);
        ctx.lineTo(0, s.size);
        ctx.stroke();
      } else if (s.kind === 1) {
        ctx.beginPath();
        ctx.arc(0, 0, s.size * 0.75, 0, Math.PI * 2);
        ctx.stroke();
      } else if (s.kind === 2) {
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.85, s.size * 0.7);
        ctx.lineTo(-s.size * 0.85, s.size * 0.7);
        ctx.closePath();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, s.size * 0.9, 0, Math.PI * 1.15);
        ctx.stroke();
      }
      ctx.restore();
    }

  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function syncField () {
    cancelAnimationFrame(frameId);
    canvas.hidden = reduced.matches;
    if (!document.hidden && !reduced.matches) frameId = requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', syncField);
  reduced.addEventListener('change', syncField);
  syncField();
}

// The page-specific scenery uses CSS transforms and can be paused across Niche pages.
function initSceneMotion (body) {
  if (!body.hasAttribute('data-scene')) return;

  const layer = document.createElement('div');
  layer.className = 'scene-motion';
  layer.setAttribute('aria-hidden', 'true');
  body.prepend(layer);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'scene-toggle';
  button.setAttribute('aria-label', 'Background motion');
  const nav = document.getElementById('niche-navigation');
  if (nav) nav.after(button);
  else body.prepend(button);

  const storageKey = 'niche-background-motion';
  const deviceKey = 'niche-motion-budget-' + body.dataset.scene;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(pointer: coarse)');
  let paused = false;
  let hasPreference = false;
  let autoPaused = false;
  let probeFrame = 0;
  let probeTimer = 0;

  try {
    autoPaused = touch.matches && sessionStorage.getItem(deviceKey) === 'paused';
  } catch {}

  function readPreference () {
    try {
      const preference = localStorage.getItem(storageKey);
      hasPreference = preference !== null;
      paused = preference === 'paused';
    } catch {}
  }

  function syncScene () {
    const enabled = !reduced.matches && !paused && !(autoPaused && !hasPreference);
    body.toggleAttribute('data-scene-playing', enabled && !document.hidden);
    button.hidden = reduced.matches;
    button.setAttribute('aria-pressed', String(enabled));
    button.title = enabled ? 'Pause background motion' : 'Play background motion';
  }

  function checkFrameBudget () {
    if (!touch.matches || document.hidden || reduced.matches || hasPreference || autoPaused) return;
    let previous = 0;
    let sampled = 0;
    let slow = 0;
    function measure (timestamp) {
      if (document.hidden || reduced.matches || hasPreference) return;
      if (previous) {
        sampled++;
        if (timestamp - previous > 38) slow++;
      }
      previous = timestamp;
      if (sampled < 24) {
        probeFrame = requestAnimationFrame(measure);
        return;
      }
      if (slow < 15) return;
      autoPaused = true;
      try {
        sessionStorage.setItem(deviceKey, 'paused');
      } catch {}
      syncScene();
    }
    probeFrame = requestAnimationFrame(measure);
  }

  button.addEventListener('click', () => {
    paused = button.getAttribute('aria-pressed') === 'true';
    hasPreference = true;
    try {
      localStorage.setItem(storageKey, paused ? 'paused' : 'playing');
    } catch {}
    syncScene();
  });

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    readPreference();
    syncScene();
  });
  window.addEventListener('pagehide', () => {
    body.removeAttribute('data-scene-playing');
    cancelAnimationFrame(probeFrame);
    clearTimeout(probeTimer);
  });
  window.addEventListener('pageshow', () => {
    readPreference();
    syncScene();
  });
  document.addEventListener('visibilitychange', syncScene);
  reduced.addEventListener('change', syncScene);
  readPreference();
  syncScene();
  function scheduleProbe () {
    if (touch.matches && !hasPreference && !autoPaused) probeTimer = setTimeout(checkFrameBudget, 650);
  }
  if (document.readyState === 'complete') scheduleProbe();
  else window.addEventListener('load', scheduleProbe, { once: true });
}

// Initializes foundry motion choreography without idle continuous CSS var invalidation
function initMotion () {
  const body = document.body;
  if (!body || document.getElementById('scroll-progress-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'scroll-progress-bar';
  bar.setAttribute('aria-hidden', 'true');
  body.appendChild(bar);
  initSceneMotion(body);

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const protectedSelectors = '#chao-garden-game, #animal-crossing-game, #switch-screen, #editor-container canvas, #map-container, .inventory-overlay';
  const candidateNodes = document.querySelectorAll(
    '.links > h1, .links > p, .links nav .link, #toys-container > .section, #links-container > div > a, .painting, #pages-list > .page-link, #shrines-list .column > a, #entries > a, #content > .section, #about-tabs-content > div'
  );

  const revealTargets = [];
  candidateNodes.forEach((el, i) => {
    if (el.closest(protectedSelectors)) return;
    el.classList.add('motion-reveal');
    el.style.setProperty('--stagger', String(i % 8));
    revealTargets.push(el);
  });

  if (revealTargets.length) {
    if (!prefersReduced && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 40px 0px' });

      revealTargets.forEach((el) => observer.observe(el));
      requestAnimationFrame(() => {
        const visibleTargets = revealTargets.filter((el) =>
          el.closest('.links, #shrines-list') || el.getBoundingClientRect().top < window.innerHeight
        );
        visibleTargets.forEach((el) => {
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      });
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }

  if (prefersReduced) return;

  // On-demand damped pupil tracking (runs ONLY while pointer moves/settles — 0% idle CPU/style cost)
  const pupils = [...document.querySelectorAll('.eye-pupil')];
  if (pupils.length) {
    let targetX = 0;
    let targetY = 0;
    let nx = 0;
    let ny = 0;
    let rafId = null;

    function tickPupils () {
      nx += (targetX - nx) * 0.16;
      ny += (targetY - ny) * 0.16;
      for (const p of pupils) {
        const range = Number(p.dataset.range || 5);
        p.style.transform = `translate3d(${(nx * range).toFixed(2)}px, ${(ny * range).toFixed(2)}px, 0)`;
      }
      if (Math.abs(targetX - nx) > 0.005 || Math.abs(targetY - ny) > 0.005) {
        rafId = requestAnimationFrame(tickPupils);
      } else {
        rafId = null;
      }
    }

    window.addEventListener('pointermove', (e) => {
      targetX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
      targetY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
      if (!rafId) rafId = requestAnimationFrame(tickPupils);
    }, { passive: true });
  }

  initMotionField();
}

// Replaces legacy copied Clippy/Rover/Pikmin images with original kinetic SVG companions
function replaceSubpageMascots () {
  const templates = {
    clippy: `<svg id="clippy" class="subpage-creature" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="90" cy="30" r="9" fill="#D6FF2B" stroke="#0D0E12" stroke-width="4"/>
      <line x1="90" y1="39" x2="90" y2="62" stroke="#0D0E12" stroke-width="4" stroke-linecap="round"/>
      <rect x="42" y="62" width="96" height="92" rx="22" fill="#1637FF" stroke="#0D0E12" stroke-width="4.5"/>
      <rect x="54" y="76" width="72" height="44" rx="12" fill="#FAF8F2" stroke="#0D0E12" stroke-width="3.5"/>
      <circle cx="76" cy="98" r="9" fill="#0D0E12"/>
      <circle cx="104" cy="98" r="9" fill="#0D0E12"/>
      <g class="eye-pupil" data-range="4">
        <circle cx="76" cy="98" r="4" fill="#D6FF2B"/>
        <circle cx="104" cy="98" r="4" fill="#D6FF2B"/>
      </g>
      <path d="M72 134 H108" stroke="#D6FF2B" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
    rover: `<svg id="rover" class="subpage-creature" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M48 70 L38 26 L80 56 Z" fill="#FF3B1F" stroke="#0D0E12" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M132 70 L142 26 L100 56 Z" fill="#FF3B1F" stroke="#0D0E12" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="90" cy="108" r="52" fill="#FAF8F2" stroke="#0D0E12" stroke-width="4.5"/>
      <circle cx="72" cy="102" r="11" fill="#0D0E12"/>
      <circle cx="108" cy="102" r="11" fill="#0D0E12"/>
      <g class="eye-pupil" data-range="4">
        <circle cx="72" cy="102" r="4.5" fill="#1637FF"/>
        <circle cx="108" cy="102" r="4.5" fill="#1637FF"/>
      </g>
      <polygon points="84,120 96,120 90,130" fill="#FF3B1F" stroke="#0D0E12" stroke-width="3"/>
    </svg>`,
    'pikmin-chat': `<svg id="pikmin-chat" class="subpage-creature" viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="44" y="42" width="112" height="118" rx="16" fill="#0D0E12" stroke="#0D0E12" stroke-width="4"/>
      <rect x="60" y="58" width="80" height="54" rx="8" fill="#D6FF2B" stroke="#0D0E12" stroke-width="3.5"/>
      <circle cx="84" cy="84" r="9" fill="#0D0E12"/>
      <circle cx="116" cy="84" r="9" fill="#0D0E12"/>
      <g class="eye-pupil" data-range="4">
        <circle cx="84" cy="84" r="3.5" fill="#FAF8F2"/>
        <circle cx="116" cy="84" r="3.5" fill="#FAF8F2"/>
      </g>
      <circle cx="78" cy="134" r="8" fill="#FF3B1F"/>
      <circle cx="122" cy="134" r="8" fill="#1637FF"/>
      <path d="M100 42 L100 18 L116 28" stroke="#0D0E12" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    'pikmin-troop': `<svg id="pikmin-troop" class="subpage-creature" viewBox="0 0 320 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(10, 26)">
        <rect x="10" y="24" width="66" height="66" rx="18" fill="#FF3B1F" stroke="#0D0E12" stroke-width="4"/>
        <circle cx="43" cy="14" r="7" fill="#D6FF2B" stroke="#0D0E12" stroke-width="3"/>
        <line x1="43" y1="21" x2="43" y2="24" stroke="#0D0E12" stroke-width="4"/>
        <circle cx="32" cy="54" r="8" fill="#FAF8F2" stroke="#0D0E12" stroke-width="3"/>
        <circle cx="54" cy="54" r="8" fill="#FAF8F2" stroke="#0D0E12" stroke-width="3"/>
        <g class="eye-pupil" data-range="3">
          <circle cx="32" cy="54" r="3.5" fill="#0D0E12"/>
          <circle cx="54" cy="54" r="3.5" fill="#0D0E12"/>
        </g>
      </g>
      <g transform="translate(108, 12)">
        <rect x="10" y="24" width="76" height="76" rx="22" fill="#1637FF" stroke="#0D0E12" stroke-width="4"/>
        <polygon points="48,4 58,20 38,20" fill="#D6FF2B" stroke="#0D0E12" stroke-width="3"/>
        <circle cx="36" cy="58" r="9" fill="#FAF8F2" stroke="#0D0E12" stroke-width="3"/>
        <circle cx="60" cy="58" r="9" fill="#FAF8F2" stroke="#0D0E12" stroke-width="3"/>
        <g class="eye-pupil" data-range="3">
          <circle cx="36" cy="58" r="4" fill="#0D0E12"/>
          <circle cx="60" cy="58" r="4" fill="#0D0E12"/>
        </g>
      </g>
      <g transform="translate(216, 32)">
        <circle cx="44" cy="54" r="34" fill="#D6FF2B" stroke="#0D0E12" stroke-width="4"/>
        <circle cx="34" cy="48" r="8" fill="#0D0E12"/>
        <circle cx="54" cy="48" r="8" fill="#0D0E12"/>
        <g class="eye-pupil" data-range="3">
          <circle cx="34" cy="48" r="3" fill="#FAF8F2"/>
          <circle cx="54" cy="48" r="3" fill="#FAF8F2"/>
        </g>
      </g>
    </svg>`,
  };

  for (const [id, markup] of Object.entries(templates)) {
    const existing = document.getElementById(id);
    if (existing && existing.tagName === 'IMG') {
      const wrap = document.createElement('div');
      wrap.innerHTML = markup;
      existing.replaceWith(wrap.firstElementChild);
    }
  }

  // Upgrade legacy pink/white outline sticker PNGs (#title, #pikmin-title, /about, /blog buttons) to foundry type
  const pikminTitle = document.getElementById('pikmin-title');
  if (pikminTitle) {
    const badge = document.createElement('a');
    badge.id = 'pikmin-title';
    badge.href = pikminTitle.getAttribute('href') || nicheBase + '/games';
    badge.className = 'specimen-page-wordmark specimen-page-wordmark--games';
    badge.innerText = 'Games';
    pikminTitle.replaceWith(badge);
  }

  const pageTitles = document.querySelectorAll(
    '#links-container > img#title, #toys-container > img#title, .page-title-container > img#title, #page-title-container > img[src*="about.png"]'
  );
  pageTitles.forEach((img) => {
    const label = (img.getAttribute('alt') || '').trim() || document.title.split(' ')[0] || 'Archive';
    const wordmark = document.createElement('span');
    if (img.id) wordmark.id = img.id;
    wordmark.className = 'specimen-page-wordmark';
    wordmark.innerText = label;
    img.replaceWith(wordmark);
  });

  const blogLinks = document.querySelectorAll('#links-container > div > a');
  blogLinks.forEach((anchor, idx) => {
    const img = anchor.querySelector('img');
    if (!img) return;
    const href = anchor.getAttribute('href') || '';
    const map = {
      '/blog/tutorials': 'Tutorials',
      '/blog/reviews': 'Reviews',
      '/blog/site-notes': 'Site Notes',
      '/blog/microblog': 'Microblog',
    };
    const label = map[href] || img.getAttribute('alt') || 'Entry';
    const span = document.createElement('span');
    span.className = 'blog-card-label';
    span.innerHTML = `<span class="blog-card-idx">${String(idx + 1).padStart(2, '0')}</span><span>${label}</span><span aria-hidden="true">↗</span>`;
    img.replaceWith(span);
  });
}

// Initializes any elements necessary for the page (navigation, motion, etc.)
function initPage () {
  if (hasNavigation()) {
    initNav();
  }
  replaceSubpageMascots();
  initMotion();
}
