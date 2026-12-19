// After adding a new one, increase --no-of-slides in the CSS
const neighbours = [
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif', href: 'https://nostalgic.neocities.org/', alt: 'Nostalgic Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png', href: 'https://bluemoonfalls.com/', alt: 'Blue Moon Falls Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif', href: 'https://comfort.neocities.org', alt: 'Comfort Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png', href: 'https://www.thefrugalgamer.net/', alt: 'The Frugal Gamer Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif', href: 'https://keysklubhouse.com/', alt: 'Key\'s Klubhouse Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/isopals.png', href: 'https://therift.neocities.org/pages/network/cliques/isopals/', alt: 'Isopals Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/luvstar-kei.webp', href: 'https://luvstarkei.com/', alt: 'Luvstar Kei Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/clownfredzone.gif', href: 'https://clownfred.zone/', alt: 'Clownfred Zone Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/onio.gif', href: 'https://onio.club/', alt: 'Onio Club Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/vidapon.gif', href: 'https://vidapon.net/home', alt: 'Astertrails Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/seafare.png', href: 'https://seafare.neocities.org/', alt: 'Seafare Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/no-follow.gif', href: 'https://shishka.neocities.org/nofollow/', alt: 'No Follow Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/dog-house.gif', href: 'https://dog-house.neocities.org/', alt: 'Dog House Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/blackmagegaming.gif', href: 'https://blackmagegaming.com/', alt: 'Black Mage Gaming Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/lockheartlove.png', href: 'https://lockheartlove.neocities.org/', alt: 'Lockheart Love Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/oculus-felis.png', href: 'https://matatabby.neocities.org/index.html', alt: 'Oculus Felis Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/knoxstation.gif', href: 'https://knoxstation.neocities.org/', alt: 'Knoxstation Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/pixel-safari.gif', href: 'https://pixelsafari.neocities.org/', alt: 'Pixel Safari Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/peach-lantern.png', href: 'https://peachlantern.neocities.org/', alt: 'Peach Lantern Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/ichomancers-domain.gif', href: 'https://ichomancer.com/', alt: 'Ichomancer\'s Domain Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/butteroncookies_button.png', href: 'https://butteroncookies.neocities.org/', alt: 'Butteroncookies Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/cozyamanda-pinkbutton.png', href: 'https://cozyamanda.neocities.org/', alt: 'Amanda in Wonderland Link' },
  { src: '/Lochan-web/nicheone/assets/toys/neighbours/ranseisvoid.gif', href: 'https://ransei.neocities.org/', alt: 'Ransei\'s Void Link' },
];

const ORIGINAL_STICKERS = [
  {
    id: 'chao-aqua',
    label: 'Aqua Chao',
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="11" r="6" fill="#38BDF8" stroke="#0D0E12" stroke-width="2.5"/><path d="M32 17V23" stroke="#0D0E12" stroke-width="3"/><circle cx="32" cy="38" r="18" fill="#BAE6FD" stroke="#0D0E12" stroke-width="3"/><ellipse cx="25" cy="36" rx="3" ry="5" fill="#0D0E12"/><ellipse cx="39" cy="36" rx="3" ry="5" fill="#0D0E12"/><path d="M27 45Q32 49 37 45" stroke="#0D0E12" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'astro-moth',
    label: 'Astro Moth',
    svg: `<svg width="58" height="56" viewBox="0 0 64 64" fill="none"><path d="M30 28C16 10 4 14 6 30C8 42 22 44 30 36Z" fill="#1637FF" stroke="#0D0E12" stroke-width="2.5"/><path d="M34 28C48 10 60 14 58 30C56 42 42 44 34 36Z" fill="#1637FF" stroke="#0D0E12" stroke-width="2.5"/><circle cx="17" cy="27" r="4" fill="#D6FF2B"/><circle cx="47" cy="27" r="4" fill="#D6FF2B"/><ellipse cx="32" cy="36" rx="6" ry="14" fill="#0D0E12"/><circle cx="32" cy="24" r="8" fill="#FFF" stroke="#0D0E12" stroke-width="2.5"/><circle cx="32" cy="24" r="4" fill="#38BDF8"/></svg>`,
  },
  {
    id: 'gb-cart',
    label: 'Cartridge 02',
    svg: `<svg width="52" height="56" viewBox="0 0 64 64" fill="none"><path d="M14 8H44L52 16V56H14V8Z" fill="#2563EB" stroke="#0D0E12" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="22" width="24" height="22" rx="3" fill="#D6FF2B" stroke="#0D0E12" stroke-width="2.5"/><text x="32" y="37" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#0D0E12">02</text></svg>`,
  },
  {
    id: 'holo-tama',
    label: 'Holo Egg',
    svg: `<svg width="52" height="56" viewBox="0 0 64 64" fill="none"><path d="M32 8C20 8 12 24 12 38C12 50 20 56 32 56C44 56 52 50 52 38C52 24 44 8 32 8Z" fill="#FF3B1F" stroke="#0D0E12" stroke-width="3"/><rect x="21" y="24" width="22" height="18" rx="3" fill="#D6FF2B" stroke="#0D0E12" stroke-width="2.5"/><circle cx="28" cy="33" r="2.5" fill="#0D0E12"/><circle cx="36" cy="33" r="2.5" fill="#0D0E12"/></svg>`,
  },
  {
    id: 'froggy',
    label: 'Froggy Pal',
    svg: `<svg width="56" height="52" viewBox="0 0 64 64" fill="none"><circle cx="21" cy="20" r="8" fill="#4ADE80" stroke="#0D0E12" stroke-width="2.5"/><circle cx="43" cy="20" r="8" fill="#4ADE80" stroke="#0D0E12" stroke-width="2.5"/><ellipse cx="32" cy="38" rx="22" ry="16" fill="#4ADE80" stroke="#0D0E12" stroke-width="3"/><circle cx="21" cy="20" r="3" fill="#0D0E12"/><circle cx="43" cy="20" r="3" fill="#0D0E12"/><path d="M23 40Q32 46 41 40" stroke="#0D0E12" stroke-width="2.5" stroke-linecap="round"/><circle cx="19" cy="38" r="3" fill="#FB7185"/><circle cx="45" cy="38" r="3" fill="#FB7185"/></svg>`,
  },
  {
    id: 'cassette',
    label: 'Mixtape 99',
    svg: `<svg width="64" height="48" viewBox="0 0 72 52" fill="none"><rect x="4" y="6" width="64" height="40" rx="6" fill="#0D0E12" stroke="#0D0E12" stroke-width="3"/><rect x="10" y="12" width="52" height="22" rx="3" fill="#38BDF8"/><circle cx="24" cy="23" r="5" fill="#FFF" stroke="#0D0E12" stroke-width="2"/><circle cx="48" cy="23" r="5" fill="#FFF" stroke="#0D0E12" stroke-width="2"/><polygon points="20,46 52,46 48,38 24,38" fill="#D6FF2B"/></svg>`,
  },
  {
    id: 'star-wand',
    label: 'Star Wand',
    svg: `<svg width="52" height="56" viewBox="0 0 64 64" fill="none"><line x1="12" y1="54" x2="36" y2="28" stroke="#1637FF" stroke-width="6" stroke-linecap="round"/><polygon points="40,6 45,18 58,19 48,28 51,40 40,33 29,40 32,28 22,19 35,18" fill="#D6FF2B" stroke="#0D0E12" stroke-width="3" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'floppy',
    label: 'Save File',
    svg: `<svg width="52" height="52" viewBox="0 0 64 64" fill="none"><path d="M10 10H46L54 18V54H10V10Z" fill="#0EA5E9" stroke="#0D0E12" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="10" width="20" height="16" fill="#FFF" stroke="#0D0E12" stroke-width="2.5"/><rect x="18" y="34" width="28" height="16" rx="2" fill="#FFF" stroke="#0D0E12" stroke-width="2.5"/></svg>`,
  },
  {
    id: 'potion',
    label: 'Mana Soda',
    svg: `<svg width="52" height="56" viewBox="0 0 64 64" fill="none"><rect x="24" y="8" width="16" height="8" rx="2" fill="#D6FF2B" stroke="#0D0E12" stroke-width="2.5"/><path d="M26 16H38L50 38C52 46 46 54 32 54C18 54 12 46 14 38L26 16Z" fill="#38BDF8" stroke="#0D0E12" stroke-width="3"/><circle cx="28" cy="40" r="3" fill="#FFF"/><circle cx="38" cy="34" r="2" fill="#FFF"/></svg>`,
  },
  {
    id: 'saturn',
    label: 'Orbit 09',
    svg: `<svg width="62" height="48" viewBox="0 0 72 52" fill="none"><circle cx="36" cy="26" r="15" fill="#1637FF" stroke="#0D0E12" stroke-width="3"/><ellipse cx="36" cy="26" rx="30" ry="9" transform="rotate(-18 36 26)" stroke="#D6FF2B" stroke-width="4"/></svg>`,
  },
  {
    id: 'holo-eye',
    label: 'Vision Eye',
    svg: `<svg width="60" height="46" viewBox="0 0 72 52" fill="none"><path d="M6 26C16 10 56 10 66 26C56 42 16 42 6 26Z" fill="#FFF" stroke="#0D0E12" stroke-width="3.5"/><circle cx="36" cy="26" r="11" fill="#1637FF"/><circle cx="36" cy="26" r="5" fill="#D6FF2B"/><circle cx="39" cy="23" r="2.5" fill="#FFF"/></svg>`,
  },
  {
    id: 'clover',
    label: 'Lucky Leaf',
    svg: `<svg width="52" height="54" viewBox="0 0 64 64" fill="none"><circle cx="24" cy="22" r="10" fill="#22C55E" stroke="#0D0E12" stroke-width="2.5"/><circle cx="40" cy="22" r="10" fill="#22C55E" stroke="#0D0E12" stroke-width="2.5"/><circle cx="24" cy="36" r="10" fill="#22C55E" stroke="#0D0E12" stroke-width="2.5"/><circle cx="40" cy="36" r="10" fill="#22C55E" stroke="#0D0E12" stroke-width="2.5"/><path d="M32 36Q34 50 40 56" stroke="#0D0E12" stroke-width="3" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'crt-tv',
    label: 'Mini CRT',
    svg: `<svg width="56" height="54" viewBox="0 0 64 64" fill="none"><path d="M22 10L32 20L42 10" stroke="#0D0E12" stroke-width="3" stroke-linecap="round"/><rect x="10" y="20" width="44" height="34" rx="8" fill="#1E293B" stroke="#0D0E12" stroke-width="3"/><rect x="16" y="26" width="24" height="22" rx="4" fill="#38BDF8"/><circle cx="47" cy="31" r="3" fill="#D6FF2B"/><circle cx="47" cy="40" r="3" fill="#FF3B1F"/></svg>`,
  },
  {
    id: 'ufo',
    label: 'UFO Beam',
    svg: `<svg width="62" height="52" viewBox="0 0 72 56" fill="none"><polygon points="26,34 46,34 56,52 16,52" fill="#D6FF2B" opacity="0.55"/><path d="M24 22C24 12 48 12 48 22Z" fill="#7DD3FC" stroke="#0D0E12" stroke-width="2.5"/><ellipse cx="36" cy="26" rx="26" ry="9" fill="#1637FF" stroke="#0D0E12" stroke-width="3"/><circle cx="24" cy="26" r="2.5" fill="#FFF"/><circle cx="36" cy="27" r="2.5" fill="#D6FF2B"/><circle cx="48" cy="26" r="2.5" fill="#FFF"/></svg>`,
  },
  {
    id: 'vinyl-disc',
    label: 'Track 01',
    svg: `<svg width="54" height="54" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#0D0E12"/><circle cx="32" cy="32" r="18" stroke="#38BDF8" stroke-width="1.5" opacity="0.5"/><circle cx="32" cy="32" r="9" fill="#FF3B1F" stroke="#FFF" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#0D0E12"/></svg>`,
  },
  {
    id: 'volt-bolt',
    label: 'High Voltage',
    svg: `<svg width="46" height="56" viewBox="0 0 56 64" fill="none"><polygon points="34,4 10,34 26,34 20,60 46,28 30,28" fill="#D6FF2B" stroke="#0D0E12" stroke-width="3" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'specimen-badge',
    label: 'Specimen 02',
    svg: `<svg width="74" height="44" viewBox="0 0 90 48" fill="none"><rect x="3" y="4" width="84" height="40" rx="20" fill="#1637FF" stroke="#0D0E12" stroke-width="3"/><text x="45" y="29" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="#D6FF2B">SPECIMEN★</text></svg>`,
  },
  {
    id: 'boba',
    label: 'Azure Boba',
    svg: `<svg width="48" height="56" viewBox="0 0 56 64" fill="none"><line x1="32" y1="6" x2="28" y2="20" stroke="#FF3B1F" stroke-width="4" stroke-linecap="round"/><polygon points="16,20 40,20 36,56 20,56" fill="#7DD3FC" stroke="#0D0E12" stroke-width="3"/><ellipse cx="28" cy="20" rx="14" ry="4" fill="#FFF" stroke="#0D0E12" stroke-width="2.5"/><circle cx="24" cy="48" r="3" fill="#0D0E12"/><circle cx="31" cy="49" r="3" fill="#0D0E12"/><circle cx="27" cy="43" r="3" fill="#0D0E12"/></svg>`,
  },
];

const BONUS_CLIQUE_STICKERS = [
  { text: 'DIGITAL GARDENER', bg: '#1637FF', fg: '#D6FF2B', dot: '#38BDF8' },
  { text: 'PIXEL CRAFTER', bg: '#0D0E12', fg: '#FFFFFF', dot: '#FF3B1F' },
  { text: 'NIGHT CODER', bg: '#0EA5E9', fg: '#0D0E12', dot: '#D6FF2B' },
  { text: 'SYNTHWAVE CLUB', bg: '#4F46E5', fg: '#E0F2FE', dot: '#D6FF2B' },
  { text: 'STICKER HOARDER', bg: '#D6FF2B', fg: '#0D0E12', dot: '#1637FF' },
];

const BONUS_BLINKIE_STICKERS = [
  { text: '★ BLUE HOUR MODE ★', bg: 'linear-gradient(90deg, #0D0E12, #1637FF)' },
  { text: 'PRESS START TO DREAM', bg: 'linear-gradient(90deg, #1E3A8A, #0284C7)' },
  { text: 'STICKER SHEET v2.0', bg: 'linear-gradient(90deg, #0D0E12, #4338CA)' },
  { text: '100% HANDCRAFTED WEB', bg: 'linear-gradient(90deg, #0369A1, #2563EB)' },
  { text: 'POWERED BY CAFFEINE', bg: 'linear-gradient(90deg, #0D0E12, #B91C1C)' },
];

const STICKER_STORAGE_KEY = 'nicheone-toys-stickers-v1';

function loadNeighbours () {
  const carousel = document.getElementById('carousel');
  if (!carousel) return;
  const track = document.createElement('div');
  track.className = 'carousel-track';
  const duplicatedNeighbours = [...neighbours, ...neighbours];

  duplicatedNeighbours.forEach((neighbour) => {
    const a = document.createElement('a');
    a.href = neighbour.href;
    a.className = 'link';
    a.target = '_blank';

    const img = document.createElement('img');
    img.src = neighbour.src;
    img.alt = neighbour.alt;
    img.decoding = 'async';

    a.appendChild(img);
    track.appendChild(a);
  });

  carousel.appendChild(track);
}

function appendBonusSectionStickers () {
  const cliquesBox = document.getElementById('bonus-cliques');
  if (cliquesBox) {
    BONUS_CLIQUE_STICKERS.forEach((item) => {
      const chip = document.createElement('span');
      chip.className = 'vinyl-sticker vinyl-sticker--badge';
      chip.innerHTML = `<span class="svg-clique-chip" style="background:${item.bg};color:${item.fg}"><span style="width:6px;height:6px;border-radius:99px;background:${item.dot}"></span>${item.text}</span>`;
      cliquesBox.appendChild(chip);
    });
  }

  const blinkiesBox = document.getElementById('bonus-blinkies');
  if (blinkiesBox) {
    BONUS_BLINKIE_STICKERS.forEach((item) => {
      const bar = document.createElement('span');
      bar.className = 'vinyl-sticker';
      bar.innerHTML = `<span class="svg-blinkie-bar" style="background:${item.bg}">${item.text}</span>`;
      blinkiesBox.appendChild(bar);
    });
  }

  const miscBox = document.getElementById('bonus-misc');
  if (miscBox) {
    ORIGINAL_STICKERS.slice(12, 18).forEach((stk) => {
      const el = document.createElement('span');
      el.className = 'vinyl-sticker vinyl-sticker--svg';
      el.title = `${stk.label} — click to stick onto board`;
      el.innerHTML = stk.svg;
      el.addEventListener('click', () => addStickerToBoard(stk.id));
      miscBox.appendChild(el);
    });
  }
}

let placedStickersState = [];

function saveBoardState () {
  try {
    localStorage.setItem(STICKER_STORAGE_KEY, JSON.stringify(placedStickersState));
  } catch {}
}

function renderBoardStickers () {
  const board = document.getElementById('sticker-scrapbook');
  const hint = document.getElementById('sticker-scrapbook-hint');
  if (!board) return;

  board.querySelectorAll('.placed-sticker').forEach((n) => n.remove());
  if (hint) hint.style.display = placedStickersState.length ? 'none' : 'flex';

  placedStickersState.forEach((item, index) => {
    const def = ORIGINAL_STICKERS.find((s) => s.id === item.id) || ORIGINAL_STICKERS[0];
    const el = document.createElement('div');
    el.className = 'placed-sticker';
    el.style.left = `${item.x}%`;
    el.style.top = `${item.y}%`;
    el.style.setProperty('--sticker-rot', `${item.rot}deg`);
    el.title = `${def.label} (drag to move, double-click to peel)`;
    el.innerHTML = def.svg;

    el.addEventListener('dblclick', () => {
      placedStickersState.splice(index, 1);
      saveBoardState();
      renderBoardStickers();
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
        item.x = Math.min(90, Math.max(10, origX + dxPct));
        item.y = Math.min(82, Math.max(16, origY + dyPct));
        el.style.left = `${item.x.toFixed(1)}%`;
        el.style.top = `${item.y.toFixed(1)}%`;
      };

      const onUp = () => {
        el.classList.remove('is-dragging');
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        saveBoardState();
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
    });

    board.appendChild(el);
  });
}

function addStickerToBoard (stickerId) {
  const rot = Math.round((Math.random() - 0.5) * 18);
  const x = Math.round(12 + Math.random() * 76);
  const y = Math.round(20 + Math.random() * 60);
  placedStickersState.push({ id: stickerId, x, y, rot });
  saveBoardState();
  renderBoardStickers();
}

function sprinkleRandomStickers () {
  for (let i = 0; i < 4; i++) {
    const pick = ORIGINAL_STICKERS[Math.floor(Math.random() * ORIGINAL_STICKERS.length)];
    addStickerToBoard(pick.id);
  }
}

function clearStickerBoard () {
  placedStickersState = [];
  saveBoardState();
  renderBoardStickers();
}

function initStickerStudio () {
  const tray = document.getElementById('original-sticker-tray');
  if (tray) {
    ORIGINAL_STICKERS.forEach((stk) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vinyl-sticker vinyl-sticker--svg';
      btn.title = `Stick ${stk.label} onto your board`;
      btn.innerHTML = stk.svg;
      btn.addEventListener('click', () => addStickerToBoard(stk.id));
      tray.appendChild(btn);
    });
  }

  try {
    const saved = localStorage.getItem(STICKER_STORAGE_KEY);
    if (saved) {
      placedStickersState = JSON.parse(saved) || [];
    } else {
      placedStickersState = [
        { id: 'chao-aqua', x: 16, y: 38, rot: -6 },
        { id: 'astro-moth', x: 38, y: 52, rot: 4 },
        { id: 'cassette', x: 62, y: 40, rot: -4 },
        { id: 'specimen-badge', x: 82, y: 56, rot: 6 },
      ];
      saveBoardState();
    }
  } catch {
    placedStickersState = [];
  }

  appendBonusSectionStickers();
  renderBoardStickers();
}

if (typeof window !== 'undefined') {
  window.sprinkleRandomStickers = sprinkleRandomStickers;
  window.clearStickerBoard = clearStickerBoard;
}
