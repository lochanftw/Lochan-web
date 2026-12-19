
const games = [
  {
    id: '7',
    title: 'Hello Kitty Island Adventure',
    platform: 'SWITCH',
    path: 'hello-kitty-island-adventure',
    img: 'hello-kitty-island-adventure/cartridge.webp',
    isNew: true,
  },
  {
    id: '6',
    title: 'Cassette Beasts',
    platform: 'SWITCH',
    path: 'cassette-beasts',
    img: 'cassette-beasts/cartridge.webp',
    isNew: false,
  },
  {
    id: '5',
    title: 'Digimon Vital Bracelet BE',
    platform: 'OTHER',
    path: 'digimon-vital-bracelet',
    img: 'digimon-vital-bracelet/cartridge.webp',
    isNew: false,
  },
  {
    id: '4',
    title: 'Dragonvale',
    platform: 'MOBILE',
    path: 'dragonvale',
    img: 'dragonvale/cartridge.jpg',
    isNew: false,
  },
  {
    id: '4',
    title: 'The Legend of Zelda: Echoes of Wisdom',
    platform: 'SWITCH',
    path: 'tloz-echoes-of-wisdom',
    img: 'tloz-echoes-of-wisdom/cartridge.jpg',
    isNew: false,
  },
  {
    id: '3',
    title: 'Animal Crossing Pocket Camp',
    platform: 'MOBILE',
    path: 'ac-pocket-camp',
    img: 'ac-pocket-camp/cartridge.jpg',
    isNew: false,
  },
  {
    id: '2',
    title: 'Nexomon/Nexomon: Extinction',
    platform: 'SWITCH',
    path: 'nexomon',
    img: 'nexomon/cartridge.jpg',
    isNew: false,
  },
  {
    id: '1',
    title: 'New Art Academy',
    platform: '3DS',
    path: 'new-art-academy',
    img: 'new-art-academy/cartridge.jpg',
    isNew: false,
  },
];

function loadEntries() {
  const entries = document.getElementById('entries');

  games.forEach((game) => {
    // The link containing the cartridge
    const a = document.createElement('a');
    a.href = `/Lochan-web/nicheone/blog/reviews/games/${game.path}`;
    a.title = game.title;

    // The main container of the cartridge
    const cartridge = document.createElement('div');
    cartridge.className = 'cartridge';
    
    // The shadow that shows behind the cartridge
    const shadow = document.createElement('span');
    shadow.className = 'shadow';
    cartridge.appendChild(shadow);

    // The clipped part at the top of the cartridge
    const topBorder = document.createElement('div');
    topBorder.classList = 'top-border';
    const clipped = document.createElement('span');
    clipped.className = 'clipped';
    topBorder.appendChild(clipped);
    cartridge.appendChild(topBorder);

    // The area to show the platform of the game
    const branding = document.createElement('div');
    branding.className = 'branding';
    const lines = document.createElement('div');
    lines.className = 'lines';
    [...Array(5).keys()].forEach(() => {
      const line = document.createElement('span');
      line.className = 'line';
      lines.appendChild(line);
    });
    branding.appendChild(lines);
    const gameType = document.createElement('div');
    gameType.className = 'game-type';
    const p = document.createElement('p');
    p.innerText = game.platform.toUpperCase();
    gameType.appendChild(p);
    branding.appendChild(gameType);
    cartridge.appendChild(branding);

    // The central area with the image
    const centralArea = document.createElement('div');
    centralArea.className = 'central-area';
    const gameImage = document.createElement('div');
    gameImage.className = 'game-image';
    const img = document.createElement('img');
    img.src = `/Lochan-web/nicheone/assets/blog/reviews/games/${game.img}`;
    img.alt = `${game.title} cover`;
    gameImage.appendChild(img);
    centralArea.appendChild(gameImage);
    cartridge.appendChild(centralArea);

    // The details at the bottom (arrow) and sides of the cartridge
    const details = document.createElement('div');
    details.className = 'details';
    const left = document.createElement('span');
    left.className = 'left';
    const right = document.createElement('span');
    right.className = 'right';
    const bottomArrow = document.createElement('span');
    bottomArrow.className = 'bottom-arrow';
    details.appendChild(left);
    details.appendChild(right);
    details.appendChild(bottomArrow);
    cartridge.appendChild(details);

    // Add the New highlight
    if (game.isNew) {
      const newHighlight = document.createElement('img');
      newHighlight.src = '/Lochan-web/nicheone/assets/common/chao-new.gif';
      newHighlight.className = 'new-highlight';
      a.appendChild(newHighlight);
    }

    // Add the cartridge to the link and that to the main container
    a.appendChild(cartridge);
    entries.appendChild(a);
  });
}
