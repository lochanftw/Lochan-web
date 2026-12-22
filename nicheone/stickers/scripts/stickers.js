const SCRAPBOOK_KEY = 'nicheone-anime-scrapbook-v1';

const CATEGORY_COLORS = {
  all: '#0EA5E9',
  'one-piece': '#E07034',
  'mint-chibi': '#7C3AED',
  natsuyaya: '#DB2777',
  'dragon-ball-z': '#EA580C',
  naruto: '#16A34A',
  'death-note': '#334155',
  'black-clover': '#0D9488',
  'one-punch-man': '#DC2626',
  'demon-slayer': '#E11D48',
  'jujutsu-kaisen': '#4F46E5',
  'my-hero-academia': '#2563EB',
  'mob-psycho-100': '#9333EA',
  'attack-on-titan': '#65A30D',
  'hunter-x-hunter': '#059669',
  'vinland-saga': '#B45309',
  'dr-stone': '#4D7C0F',
  bleach: '#4338CA',
  'chainsaw-man': '#BE123C',
  'your-name': '#0284C7',
  'jojos-bizarre-adventure': '#C026D3',
  'blue-lock': '#1D4ED8',
};

const GROUP_ORDER = [
  'Shonen & Action',
  'Isekai & Fantasy',
  'Dark Fantasy & Sci-Fi',
  'Sports & Comedy',
  'Ghibli & Films',
  'Classic Legends',
  'Starter Packs',
];

const GENERAL_GROUP_OVERRIDE = {
  'one-piece': 'Shonen & Action',
  'dragon-ball-z': 'Shonen & Action',
  naruto: 'Shonen & Action',
  'black-clover': 'Shonen & Action',
  'one-punch-man': 'Shonen & Action',
  'demon-slayer': 'Shonen & Action',
  'jujutsu-kaisen': 'Shonen & Action',
  'my-hero-academia': 'Shonen & Action',
  'hunter-x-hunter': 'Shonen & Action',
  bleach: 'Shonen & Action',
  'death-note': 'Dark Fantasy & Sci-Fi',
  'mob-psycho-100': 'Shonen & Action',
  'attack-on-titan': 'Dark Fantasy & Sci-Fi',
  'vinland-saga': 'Dark Fantasy & Sci-Fi',
  'dr-stone': 'Shonen & Action',
  'chainsaw-man': 'Dark Fantasy & Sci-Fi',
  'your-name': 'Ghibli & Films',
  'jojos-bizarre-adventure': 'Classic Legends',
  'blue-lock': 'Sports & Comedy',
  'mint-chibi': 'Starter Packs',
  natsuyaya: 'Starter Packs',
};

const GROUP_PALETTES = {
  'Shonen & Action': ['#E07034', '#DC2626', '#16A34A', '#2563EB', '#EA580C', '#0D9488'],
  'Isekai & Fantasy': ['#7C3AED', '#4F46E5', '#9333EA', '#059669', '#0284C7'],
  'Dark Fantasy & Sci-Fi': ['#334155', '#BE123C', '#4338CA', '#991B1B', '#1E293B'],
  'Sports & Comedy': ['#1D4ED8', '#0EA5E9', '#16A34A', '#DB2777', '#D97706'],
  'Ghibli & Films': ['#0284C7', '#059669', '#0D9488', '#65A30D', '#2563EB'],
  'Classic Legends': ['#B45309', '#C026D3', '#4338CA', '#B91C1C', '#0369A1'],
  'Starter Packs': ['#6D28D9', '#BE185D'],
};

let catalogData = [];
let activeGroup = 'all';
let activeCategory = 'all';
const compactStickerLayout = matchMedia('(max-width: 960px)');
let searchQuery = '';
let catalogSearchTimer;
let boardItems = [];

function getCatGroup (cat) {
  if (GENERAL_GROUP_OVERRIDE[cat.slug]) return GENERAL_GROUP_OVERRIDE[cat.slug];
  return cat.group || 'Shonen & Action';
}

function getCatColor (cat, index) {
  if (CATEGORY_COLORS[cat.slug]) return CATEGORY_COLORS[cat.slug];
  const palette = GROUP_PALETTES[getCatGroup(cat)] || GROUP_PALETTES['Shonen & Action'];
  return palette[index % palette.length];
}

function escapeHtml (str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function saveScrapbook () {
  try {
    localStorage.setItem(SCRAPBOOK_KEY, JSON.stringify(boardItems));
  } catch {}
}

function loadScrapbook () {
  try {
    const raw = localStorage.getItem(SCRAPBOOK_KEY);
    if (raw) {
      boardItems = JSON.parse(raw) || [];
      return;
    }
  } catch {}

  const op = catalogData.find((c) => c.slug === 'one-piece')?.items || [];
  const mint = catalogData.find((c) => c.slug === 'mint-chibi')?.items || [];
  const defaults = [op[0], op[1], op[5], mint[0]].filter(Boolean);
  boardItems = defaults.map((item, idx) => ({
    id: item.id,
    name: item.name,
    src: item.src,
    x: 16 + idx * 21,
    y: idx % 2 === 0 ? 40 : 58,
    rot: idx % 2 === 0 ? -5 : 5,
  }));
  saveScrapbook();
}

function renderScrapbook () {
  const board = document.getElementById('anime-scrapbook');
  const hint = document.getElementById('anime-scrapbook-hint');
  if (!board) return;

  board.querySelectorAll('.board-sticker').forEach((n) => n.remove());
  if (hint) hint.style.display = boardItems.length ? 'none' : 'flex';

  boardItems.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = 'board-sticker';
    el.style.left = `${item.x}%`;
    el.style.top = `${item.y}%`;
    el.style.setProperty('--srot', `${item.rot}deg`);
    el.title = `${item.name} — drag to move, double-click to peel`;
    el.innerHTML = `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" />`;

    el.addEventListener('dblclick', () => {
      boardItems.splice(index, 1);
      saveScrapbook();
      renderScrapbook();
    });

    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
      const rect = board.getBoundingClientRect();
      const startX = e.clientX;
      const startY = e.clientY;
      const origX = item.x;
      const origY = item.y;

      const onMove = (ev) => {
        const dxPct = ((ev.clientX - startX) / Math.max(1, rect.width)) * 100;
        const dyPct = ((ev.clientY - startY) / Math.max(1, rect.height)) * 100;
        item.x = Math.min(92, Math.max(8, origX + dxPct));
        item.y = Math.min(82, Math.max(16, origY + dyPct));
        el.style.left = `${item.x.toFixed(1)}%`;
        el.style.top = `${item.y.toFixed(1)}%`;
      };

      const onUp = () => {
        el.classList.remove('is-dragging');
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        saveScrapbook();
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
    });

    board.appendChild(el);
  });
}

function addBoardSticker (item) {
  boardItems.push({
    id: item.id,
    name: item.name,
    src: item.src,
    x: Math.round(12 + Math.random() * 76),
    y: Math.round(20 + Math.random() * 58),
    rot: Math.round((Math.random() - 0.5) * 16),
  });
}

function sprinklePack () {
  const pool = catalogData.flatMap((c) => c.items);
  if (!pool.length) return;
  for (let i = 0; i < 5; i++) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    addBoardSticker(pick);
  }
  saveScrapbook();
  renderScrapbook();
}

function clearBoard () {
  boardItems = [];
  saveScrapbook();
  renderScrapbook();
}

function getGroupFilteredCatalog () {
  return activeGroup === 'all'
    ? catalogData
    : catalogData.filter((c) => getCatGroup(c) === activeGroup);
}

function renderGroupTabs () {
  const bar = document.getElementById('group-filter-bar');
  if (!bar) return;
  bar.innerHTML = '';

  const counts = {};
  catalogData.forEach((cat) => {
    const g = getCatGroup(cat);
    counts[g] = (counts[g] || 0) + 1;
  });

  const makeTab = (key, label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `group-tab${activeGroup === key ? ' active' : ''}`;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(activeGroup === key));
    btn.addEventListener('click', () => {
      activeGroup = key;
      activeCategory = 'all';
      for (const tab of bar.children) {
        tab.classList.toggle('active', tab === btn);
        tab.setAttribute('aria-pressed', String(tab === btn));
      }
      renderCategoryPills();
      renderCatalog();
    });
    return btn;
  };

  bar.appendChild(makeTab('all', `All (${catalogData.length})`));
  GROUP_ORDER.forEach((g) => {
    if (counts[g]) bar.appendChild(makeTab(g, `${g} (${counts[g]})`));
  });
}

function renderCategoryPills () {
  const wrap = document.getElementById('category-pills');
  if (!wrap) return;
  wrap.innerHTML = '';

  const disclosure = document.getElementById('sticker-categories');
  const selection = document.getElementById('sticker-category-selection');
  const scoped = getGroupFilteredCatalog();
  const total = scoped.reduce((sum, c) => sum + c.items.length, 0);
  const firstPreview = scoped[0]?.items[0]?.src || '';
  const groupLabel = activeGroup === 'all' ? 'All Series' : activeGroup;
  selection.textContent = scoped.find(cat => cat.slug === activeCategory)?.title || groupLabel;

  const createStitchedButton = (slug, title, countLabel, thumbSrc, colorHex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cat-pill stitched-cat-btn${activeCategory === slug ? ' active' : ''}`;
    btn.setAttribute('aria-pressed', String(activeCategory === slug));
    btn.dataset.slug = slug;
    btn.style.setProperty('--cat-bg', colorHex || CATEGORY_COLORS[slug] || '#1637FF');
    btn.innerHTML = `
      <span class="stitched-cat-inner">
        <span class="stitched-cat-text">
          <span class="stitched-cat-title">${escapeHtml(title)}</span>
          <span class="stitched-cat-count">${escapeHtml(countLabel)}</span>
        </span>
        ${thumbSrc ? `<img class="stitched-cat-thumb" src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" decoding="async" />` : ''}
      </span>
    `;
    btn.addEventListener('click', () => {
      activeCategory = slug;
      selection.textContent = title;
      for (const option of wrap.children) {
        option.classList.toggle('active', option === btn);
        option.setAttribute('aria-pressed', String(option === btn));
      }
      if (compactStickerLayout.matches) {
        disclosure.open = false;
        disclosure.querySelector('summary').focus({ preventScroll: true });
      }
      renderCatalog();
    });
    return btn;
  };

  wrap.appendChild(
    createStitchedButton(
      'all',
      groupLabel,
      `${total} Stickers · ${scoped.length} Series`,
      firstPreview,
      '#0EA5E9'
    )
  );

  scoped.forEach((cat, idx) => {
    const thumb = cat.items[0]?.src || '';
    wrap.appendChild(
      createStitchedButton(
        cat.slug,
        cat.title,
        `${getCatGroup(cat)} · ${cat.items.length}`,
        thumb,
        getCatColor(cat, idx)
      )
    );
  });
}

let catalogFrame = 0;

function renderCatalog () {
  clearTimeout(catalogSearchTimer);
  cancelAnimationFrame(catalogFrame);
  catalogFrame = 0;
  const root = document.getElementById('categories-root');
  const stats = document.getElementById('sticker-stats');
  if (!root) return;

  const q = searchQuery.trim().toLowerCase();
  const scoped = getGroupFilteredCatalog();

  let shownStickers = 0;

  const matches = scoped.flatMap((cat, idx) => {
    if (activeCategory !== 'all' && cat.slug !== activeCategory) return [];

    const groupName = getCatGroup(cat);
    const matchingItems = q
      ? cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            groupName.toLowerCase().includes(q) ||
            (item.source && item.source.toLowerCase().includes(q))
        )
      : cat.items;

    if (!matchingItems.length) return [];

    shownStickers += matchingItems.length;
    return [{ cat, idx, groupName, matchingItems }];
  });
  const shownCategories = matches.length;

  function createSection ({ cat, idx, groupName, matchingItems }) {
    const section = document.createElement('section');
    section.className = 'sticker-category-section';
    section.id = `cat-${cat.slug}`;
    section.style.setProperty('--cat-bg', getCatColor(cat, idx));

    const head = document.createElement('div');
    head.className = 'sticker-category-head';
    head.innerHTML = `
      <h2>${escapeHtml(cat.title)}</h2>
      <span class="sticker-source-badge">${escapeHtml(groupName)} · ${escapeHtml(cat.source)} · ${matchingItems.length} Stickers</span>
    `;
    section.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'sticker-grid';

    matchingItems.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'sticker-card';

      const imgWrap = document.createElement('div');
      imgWrap.className = 'sticker-card-img-wrap';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = item.src;
      img.alt = `${item.name} — ${cat.title} sticker`;
      imgWrap.appendChild(img);

      const title = document.createElement('p');
      title.className = 'sticker-card-title';
      title.textContent = item.name;

      const actions = document.createElement('div');
      actions.className = 'sticker-card-actions';

      const stickBtn = document.createElement('button');
      stickBtn.type = 'button';
      stickBtn.className = 'sticker-mini-btn sticker-mini-btn--stick';
      stickBtn.textContent = 'Stick';
      stickBtn.addEventListener('click', () => {
        addBoardSticker(item);
        saveScrapbook();
        renderScrapbook();
      });

      const dlLink = document.createElement('a');
      dlLink.className = 'sticker-mini-btn';
      dlLink.href = item.src;
      dlLink.download = `${item.id}${item.src.slice(item.src.lastIndexOf('.'))}`;
      dlLink.textContent = 'Save';

      actions.appendChild(stickBtn);
      actions.appendChild(dlLink);

      card.appendChild(imgWrap);
      card.appendChild(title);
      card.appendChild(actions);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    return section;
  }

  root.replaceChildren();
  if (!shownStickers) {
    const empty = document.createElement('section');
    empty.className = 'sticker-category-section';
    empty.innerHTML = '<p class="sticker-empty">No matching stickers found. Try another English keyword or select All categories.</p>';
    root.appendChild(empty);
  } else {
    let next = 0;
    function appendBatch () {
      const batch = document.createDocumentFragment();
      const until = performance.now() + 5;
      do {
        batch.appendChild(createSection(matches[next++]));
      } while (next < matches.length && performance.now() < until);
      root.appendChild(batch);
      catalogFrame = next < matches.length ? requestAnimationFrame(appendBatch) : 0;
    }
    appendBatch();
  }

  if (stats) {
    const stickers = document.createElement('span');
    stickers.textContent = `${shownStickers} ${shownStickers === 1 ? 'sticker' : 'stickers'}`;
    const separator = document.createElement('span');
    separator.className = 'sticker-count-separator';
    separator.textContent = ' · ';
    const categories = document.createElement('span');
    categories.textContent = `${shownCategories} ${shownCategories === 1 ? 'category' : 'categories'}`;
    stats.replaceChildren(stickers, separator, categories);
  }
}

async function initStickersPage () {
  const disclosures = [document.getElementById('sticker-categories'), document.getElementById('sticker-scrapbook')];
  const fitDisclosures = () => {
    for (const disclosure of disclosures) disclosure.open = !compactStickerLayout.matches;
  };
  compactStickerLayout.addEventListener('change', fitDisclosures);
  fitDisclosures();

  const stats = document.getElementById('sticker-stats');
  try {
    const res = await fetch('/Lochan-web/nicheone/stickers/data/catalog.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rawCats = data.categories || [];
    rawCats.sort((a, b) => {
      const aBottom = getCatGroup(a) === 'Starter Packs' ? 1 : 0;
      const bBottom = getCatGroup(b) === 'Starter Packs' ? 1 : 0;
      return aBottom - bBottom;
    });
    catalogData = rawCats;
  } catch (err) {
    if (stats) stats.innerText = 'Failed to load catalog';
    console.error(err);
    return;
  }

  loadScrapbook();
  renderGroupTabs();
  renderCategoryPills();
  renderCatalog();
  renderScrapbook();

  const searchInput = document.getElementById('sticker-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      clearTimeout(catalogSearchTimer);
      catalogSearchTimer = setTimeout(renderCatalog, 120);
    });
  }

  const sprinkleBtn = document.getElementById('btn-sprinkle');
  if (sprinkleBtn) sprinkleBtn.addEventListener('click', sprinklePack);

  const clearBtn = document.getElementById('btn-clear-board');
  if (clearBtn) clearBtn.addEventListener('click', clearBoard);
}

if (typeof window !== 'undefined') {
  window.initStickersPage = initStickersPage;
}

