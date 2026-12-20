const MUSIC = 'https://dl.dropboxusercontent.com/scl/fi/v1bghbdu8syef6on22xll/10.-Rescue-Team-Base.mp3?rlkey=i5u9uarxf7q64gbljwlz3s1ob&st=m5cyuobw&dl=0';
const THEME_STORAGE_KEY = 'pkmn-home-theme';
const THEME_NAMES = [
  'bulbasaur',
  'charmander',
  'chikorita',
  'cubone',
  'cyndaquil',
  'eevee',
  'machop',
  'meowth',
  'mudkip',
  'pikachu',
  'psyduck',
  'skitty',
  'squirtle',
  'torchic',
  'totodile',
  'treecko',
];
const THEME_COLORS = {
  bulbasaur: {
    primary: '#086838',
    primary_dark: '#03552c',
    secondary: '#91e048',
    panel: '#09380fAA',
    background: '#f8fffbdd',
    h1: '#09380f',
    h1_shadow: '#91e048',
    h2: '#086838',
    h2_shadow: '#91e048',
    h3: '#086838',
    h3_shadow: '#91e048',
    text: '#09380f',
    text_shadow: '#b4d9c5',
    accent: '#ed4046',
    accent_text: '#edfff6',
    accent_shadow: '#b4d9c5',
    games_icon: 'pinap',
    favourites_icon: 'lum',
    misc_icon: 'rowap',
    friendareas_icon: 'sitrus',
    berrygarden_icon: 'kee',
    maps_icon: 'bluk',
    teambase_icon: 'cheri',
  },
  charmander: {
    primary: '#f17f29',
    primary_dark: '#cf691b',
    secondary: '#f9b069',
    panel: '#2e2512AA',
    background: '#fff9f5dd',
    h1: '#2e2512',
    h1_shadow: '#f9b069',
    h2: '#f17f29',
    h2_shadow: '#2e2512',
    h3: '#f17f29',
    h3_shadow: '#2e2512',
    text: '#2e2512',
    text_shadow: '#d6c5b4',
    accent: '#c72525',
    accent_text: '#ffecd9',
    accent_shadow: '#d6c5b4',
    games_icon: 'grepa',
    favourites_icon: 'yache',
    misc_icon: 'tanga',
    friendareas_icon: 'kasib',
    berrygarden_icon: 'chilan',
    maps_icon: 'pecha',
    teambase_icon: 'coba',
  },
  chikorita: {
    primary: '#a7e070',
    primary_dark: '#81ba4c',
    secondary: '#e8f8a7',
    panel: '#09301280',
    background: '#fafff5dd',
    h1: '#093012',
    h1_shadow: '#81ba4c',
    h2: '#a7e070',
    h2_shadow: '#093012',
    h3: '#a7e070',
    h3_shadow: '#093012',
    text: '#093012',
    text_shadow: '#d1dfc4',
    accent: '#007061',
    accent_text: '#f0ffe2',
    accent_shadow: '#d1dfc4',
    games_icon: 'roseli',
    favourites_icon: 'shuca',
    misc_icon: 'petaya',
    friendareas_icon: 'babiri',
    berrygarden_icon: 'payapa',
    maps_icon: 'oran',
    teambase_icon: 'charti',
  },
  cubone: {
    primary: '#d8d87f',
    primary_dark: '#c7c774',
    secondary: '#81804a',
    panel: '#f8f8d8AA',
    background: '#1d2019dd',
    h1: '#f8f8d8',
    h1_shadow: '#81804a',
    h2: '#d8d87f',
    h2_shadow: '#81804a',
    h3: '#d8d87f',
    h3_shadow: '#81804a',
    text: '#f8f8d8',
    text_shadow: '#2f3824',
    accent: '#f3f3a7',
    accent_text: '#212b12',
    accent_shadow: '#2f3824',
    games_icon: 'bluk',
    favourites_icon: 'enigma',
    misc_icon: 'colbur',
    friendareas_icon: 'ganlon',
    berrygarden_icon: 'kasib',
    maps_icon: 'cornn',
    teambase_icon: 'belue',
  },
  cyndaquil: {
    primary: '#485e75',
    primary_dark: '#37495e',
    secondary: '#5fa8b6',
    panel: '#18272080',
    background: '#fffcefdd',
    h1: '#182720',
    h1_shadow: '#5fa8b6',
    h2: '#485e75',
    h2_shadow: '#5fa8b6',
    h3: '#485e75',
    h3_shadow: '#5fa8b6',
    text: '#182720',
    text_shadow: '#d6cfb3',
    accent: '#d05001',
    accent_text: '#fff8db',
    accent_shadow: '#d6cfb3',
    games_icon: 'chesto',
    favourites_icon: 'wacan',
    misc_icon: 'cornn',
    friendareas_icon: 'grepa',
    berrygarden_icon: 'kebia',
    maps_icon: 'wiki',
    teambase_icon: 'babiri',
  },
  eevee: {
    primary: '#6f3b18',
    primary_dark: '#4e2910',
    secondary: '#f0f080',
    panel: '#403708AA',
    background: '#fffcf2dd',
    h1: '#2e2704',
    h1_shadow: '#f0f080',
    h2: '#6f3b18',
    h2_shadow: '#f0f080',
    h3: '#6f3b18',
    h3_shadow: '#f0f080',
    text: '#2e2704',
    text_shadow: '#d1c9b0',
    accent: '#e3c145',
    accent_text: '#fffae8',
    accent_shadow: '#c9b985',
    games_icon: 'razz',
    favourites_icon: 'mago',
    misc_icon: 'aguav',
    friendareas_icon: 'magost',
    berrygarden_icon: 'watmel',
    maps_icon: 'pomeg',
    teambase_icon: 'qualot',
  },
  machop: {
    primary: '#7f9098',
    primary_dark: '#6c7d84',
    secondary: '#a7c8cf',
    panel: '#203120AA',
    background: '#1b231bdd',
    h1: '#e5f7ff',
    h1_shadow: '#6c7d84',
    h2: '#a8d0d9',
    h2_shadow: '#3f513f',
    h3: '#a8d0d9',
    h3_shadow: '#3f513f',
    text: '#e5f7ff',
    text_shadow: '#3f513f',
    accent: '#c9651e',
    accent_text: '#ffffd8',
    accent_shadow: '#3f513f',
    games_icon: 'maranga',
    favourites_icon: 'ganlon',
    misc_icon: 'babiri',
    friendareas_icon: 'rawst',
    berrygarden_icon: 'enigma',
    maps_icon: 'rabuta',
    teambase_icon: 'cornn',
  },
  meowth: {
    primary: '#716038',
    primary_dark: '#64542e',
    secondary: '#d9d889',
    panel: '#202010AA',
    background: '#f2f2e3dd',
    h1: '#202010',
    h1_shadow: '#d9d889',
    h2: '#716038',
    h2_shadow: '#d9d889',
    h3: '#716038',
    h3_shadow: '#d9d889',
    text: '#202010',
    text_shadow: '#cfcfb5',
    accent: '#e4cd24',
    accent_text: '#f7f8c8',
    accent_shadow: '#9b9b77',
    games_icon: 'haban',
    favourites_icon: 'oran',
    misc_icon: 'magost',
    friendareas_icon: 'pomeg',
    berrygarden_icon: 'colbur',
    maps_icon: 'durin',
    teambase_icon: 'passho',
  },
  mudkip: {
    primary: '#50b0f1',
    primary_dark: '#3a94d0',
    secondary: '#88f0f8',
    panel: '#234A69AA',
    background: '#f2fafadd',
    h1: '#12283a',
    h1_shadow: '#88f0f8',
    h2: '#3a94d0',
    h2_shadow: '#88f0f8',
    h3: '#3a94d0',
    h3_shadow: '#88f0f8',
    text: '#12283a',
    text_shadow: '#bad8d8',
    accent: '#f9b149',
    accent_text: '#eff9f8',
    accent_shadow: '#bad8d8',
    games_icon: 'kebia',
    favourites_icon: 'kasib',
    misc_icon: 'kelpsy',
    friendareas_icon: 'chople',
    berrygarden_icon: 'payapa',
    maps_icon: 'lum',
    teambase_icon: 'grepa',
  },
  pikachu: {
    primary: '#e1bf00',
    primary_dark: '#c9ab00',
    secondary: '#ecd760',
    panel: '#131106AA',
    background: '#fffef1dd',
    h1: '#131106',
    h1_shadow: '#ecd760',
    h2: '#c9ab00',
    h2_shadow: '#ffec83',
    h3: '#c9ab00',
    h3_shadow: '#ffec83',
    text: '#131106',
    text_shadow: '#d0cda5',
    accent: '#d85f38',
    accent_text: '#fffeec',
    accent_shadow: '#d0cda5',
    games_icon: 'chilan',
    favourites_icon: 'starf',
    misc_icon: 'belue',
    friendareas_icon: 'pinap',
    berrygarden_icon: 'kee',
    maps_icon: 'liechi',
    teambase_icon: 'leppa',
  },
  psyduck: {
    primary: '#f0e038',
    primary_dark: '#d6c82d',
    secondary: '#f9f178',
    panel: '#61581fAA',
    background: '#fffef3dd',
    h1: '#29250b',
    h1_shadow: '#f9f178',
    h2: '#d6c82d',
    h2_shadow: '#f9f178',
    h3: '#d6c82d',
    h3_shadow: '#f9f178',
    text: '#29250b',
    text_shadow: '#f2edba',
    accent: '#716716',
    accent_text: '#fffdea',
    accent_shadow: '#f2edba',
    games_icon: 'qualot',
    favourites_icon: 'pomeg',
    misc_icon: 'persim',
    friendareas_icon: 'occa',
    berrygarden_icon: 'pecha',
    maps_icon: 'pinap',
    teambase_icon: 'nanab',
  },
  skitty: {
    primary: '#e98062',
    primary_dark: '#d27156',
    secondary: '#f8e199',
    panel: '#381f11AA',
    background: '#fff3f3dd',
    h1: '#381f11',
    h1_shadow: '#f8e199',
    h2: '#e98062',
    h2_shadow: '#f8e199',
    h3: '#e98062',
    h3_shadow: '#f8e199',
    text: '#381f11',
    text_shadow: '#efc6c6',
    accent: '#efcc1f',
    accent_text: '#fff2eb',
    accent_shadow: '#efc6c6',
    games_icon: 'custap',
    favourites_icon: 'cheri',
    misc_icon: 'chople',
    friendareas_icon: 'razz',
    berrygarden_icon: 'magost',
    maps_icon: 'occa',
    teambase_icon: 'iapapa',
  },
  squirtle: {
    primary: '#57d8bf',
    primary_dark: '#46c8ae',
    secondary: '#b8f8db',
    panel: '#4f380dAA',
    background: '#f4fffddd',
    h1: '#714904',
    h1_shadow: '#b8f8db',
    h2: '#46c8ae',
    h2_shadow: '#b8f8db',
    h3: '#46c8ae',
    h3_shadow: '#b8f8db',
    text: '#2c1e06',
    text_shadow: '#cffff6',
    accent: '#c79237',
    accent_text: '#effffc',
    accent_shadow: '#cffff6',
    games_icon: 'apicot',
    favourites_icon: 'watmel',
    misc_icon: 'coba',
    friendareas_icon: 'rabuta',
    berrygarden_icon: 'persim',
    maps_icon: 'salac',
    teambase_icon: 'belue',
  },
  torchic: {
    primary: '#ef901e',
    primary_dark: '#d05f18',
    secondary: '#eee158',
    panel: '#3e2710AA',
    background: '#fffdf1dd',
    h1: '#2b1a08',
    h1_shadow: '#eee158',
    h2: '#ef901e',
    h2_shadow: '#eee158',
    h3: '#ef901e',
    h3_shadow: '#eee158',
    text: '#2b1a08',
    text_shadow: '#e7dda8',
    accent: '#f8c900',
    accent_text: '#fffbe8',
    accent_shadow: '#beb273',
    games_icon: 'spelon',
    favourites_icon: 'tamato',
    misc_icon: 'kee',
    friendareas_icon: 'colbur',
    berrygarden_icon: 'figy',
    maps_icon: 'cheri',
    teambase_icon: 'haban',
  },
  totodile: {
    primary: '#2f88b1',
    primary_dark: '#25769c',
    secondary: '#48c0e0',
    panel: '#202920AA',
    background: '#f4f5e7dd',
    h1: '#2b1a08',
    h1_shadow: '#48c0e0',
    h2: '#2f88b1',
    h2_shadow: '#70cce6',
    h3: '#2f88b1',
    h3_shadow: '#70cce6',
    text: '#202920',
    text_shadow: '#dbdfab',
    accent: '#d84927',
    accent_text: '#eef2d1',
    accent_shadow: '#dbdfab',
    games_icon: 'rawst',
    favourites_icon: 'hondew',
    misc_icon: 'pamtre',
    friendareas_icon: 'kebia',
    berrygarden_icon: 'yache',
    maps_icon: 'belue',
    teambase_icon: 'rindo',
  },
  treecko: {
    primary: '#92b327',
    primary_dark: '#a0c12f',
    secondary: '#cff94b',
    panel: '#373e10AA',
    background: '#fdfff5dd',
    h1: '#373e10',
    h1_shadow: '#cff94b',
    h2: '#92b327',
    h2_shadow: '#cff94b',
    h3: '#92b327',
    h3_shadow: '#cff94b',
    text: '#373e10',
    text_shadow: '#dfeab3',
    accent: '#c0385f',
    accent_text: '#fcfff0',
    accent_shadow: '#dfeab3',
    games_icon: 'rabuta',
    favourites_icon: 'nomel',
    misc_icon: 'durin',
    friendareas_icon: 'grepa',
    berrygarden_icon: 'leppa',
    maps_icon: 'wiki',
    teambase_icon: 'wepear',
  },
};
const SECTION_NAMES = ['games', 'favourites', 'misc', 'friendareas', 'berrygarden', 'maps', 'teambase'];

var isThemeMenuOpen = false;
var theme = 'bulbasaur';

function loadThemeList () {
  const themeMenu = document.getElementById('theme-menu');

  THEME_NAMES.forEach((theme) => {
    const themeBtn = document.createElement('button');
    themeBtn.id = theme;
    themeBtn.className = 'theme-btn';
    themeBtn.addEventListener('click', () => changeTheme(theme));

    const themeIcon = document.createElement('img');
    themeIcon.src = `/Lochan-web/nicheone/assets/shrines/pokemon/landing/pokemon-icons/${theme}.png`;
    themeIcon.alt = '';

    const themeName = document.createElement('span');
    themeName.innerText = theme;

    themeBtn.appendChild(themeIcon);
    themeBtn.appendChild(themeName);
    themeMenu.appendChild(themeBtn);
  });
}

function presetTheme () {
  let previousTheme
  try { previousTheme = localStorage.getItem(THEME_STORAGE_KEY) } catch {}
  theme = THEME_NAMES.includes(previousTheme) ? previousTheme : 'bulbasaur';

  changeTheme(theme, true);
}

function initHome () {
  loadThemeList();
  presetTheme();
}

function toggleThemeMenu () {
  isThemeMenuOpen = !isThemeMenuOpen;

  const themeMenu = document.getElementById('theme-menu');
  themeMenu.style.display = isThemeMenuOpen ? 'flex' : 'none';
}

function changeTheme (newTheme, isInit) {
  theme = newTheme;
  const themeColors = THEME_COLORS[theme];

  // Change the background
  const body = document.getElementsByTagName('body')[0];
  body.style.backgroundImage = `url('/Lochan-web/nicheone/assets/shrines/pokemon/landing/backgrounds/${theme}.png')`;
  switch (theme) {
    case 'squirtle':
      body.style.backgroundPositionY = '-124px';
      break;
    case 'mudkip':
      body.style.backgroundPositionY = '-100px';
      break;
    case 'cubone':
      body.style.backgroundPositionY = '-88px';
      break;
    case 'charmander':
    case 'cyndaquil':
    case 'eevee':
    case 'torchic':
      body.style.backgroundPositionY = '-76px';
      break;
    default:
      body.style.backgroundPositionY = '-64px';
      break;
  }

  // Change the theme colors
  document.documentElement.style.setProperty('--primary', themeColors.primary);
  document.documentElement.style.setProperty('--primary-dark', themeColors.primary_dark);
  document.documentElement.style.setProperty('--secondary', themeColors.secondary);
  document.documentElement.style.setProperty('--panel', themeColors.panel);
  document.documentElement.style.setProperty('--background', themeColors.background);
  document.documentElement.style.setProperty('--h1', themeColors.h1);
  document.documentElement.style.setProperty('--h1-shadow', themeColors.h1_shadow);
  document.documentElement.style.setProperty('--h2', themeColors.h2);
  document.documentElement.style.setProperty('--h2-shadow', themeColors.h2_shadow);
  document.documentElement.style.setProperty('--h3', themeColors.h3);
  document.documentElement.style.setProperty('--h3-shadow', themeColors.h3_shadow);
  document.documentElement.style.setProperty('--text', themeColors.text);
  document.documentElement.style.setProperty('--text-shadow', themeColors.text_shadow);
  document.documentElement.style.setProperty('--accent', themeColors.accent);
  document.documentElement.style.setProperty('--accent-text', themeColors.accent_text);
  document.documentElement.style.setProperty('--accent-shadow', themeColors.accent_shadow);

  // Change the berries
  SECTION_NAMES.forEach((name) => {
    const linkIcons = document.getElementsByClassName(`${name}-icon`);
    for (var index = 0; index < linkIcons.length; index++) {
      const imageName = themeColors[`${name}_icon`];
      linkIcons[index].src = `/Lochan-web/nicheone/assets/shrines/pokemon/landing/berry-icons/${imageName}.png`;
    }
  });

  // Change the icon of the selected theme
  const selectedThemeIcon = document.getElementById('selected-theme-icon');
  selectedThemeIcon.src = `/Lochan-web/nicheone/assets/shrines/pokemon/landing/pokemon-icons/${theme}.png`;
  selectedThemeIcon.alt = `Selected theme: ${theme}`;

  // Highlight the selected theme in the list
  const themeButtons = document.getElementsByClassName('theme-btn');
  for (var index = 0; index < themeButtons.length; index++) {
    if (themeButtons[index].id === theme) {
      themeButtons[index].className = 'theme-btn active';
    } else {
      themeButtons[index].className = 'theme-btn';
    }
  }

  // Save it for future visits
  try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch {}

  if (!isInit) {
    toggleThemeMenu();
  }
}
