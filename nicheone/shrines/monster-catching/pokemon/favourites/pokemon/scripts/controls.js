const MUSIC = {
  mtgreen: 'https://dl.dropboxusercontent.com/scl/fi/prmud13ngfq8q661koqyc/20.-Friend-Area-Steppe.mp3?rlkey=ciwo0jlsajwtms699hxo1mvil&st=r3wca19w&dl=0',
  mtdiscipline: 'https://dl.dropboxusercontent.com/scl/fi/ydke7ig6vkjht08u2ndiw/22.-Friend-Area-Wilds.mp3?rlkey=23arbw0lcrv8m8580xbbgcbe9&st=3c3nb3g9&dl=0',
  flyawayforest: 'https://dl.dropboxusercontent.com/scl/fi/gbscia73tjsryw73ilgfr/21.-Friend-Area-Forest.mp3?rlkey=syawhuq3ah9qnk27m1pvto94m&st=r2znjdir&dl=0',
  poisonswamp: 'https://dl.dropboxusercontent.com/scl/fi/lkjxfdnyc3grv9hnrbuzl/23.-Friend-Area-Swamp.mp3?rlkey=tfa4703edmvjs9wuxapak1pf8&st=asg4jjch&dl=0',
  witheringdesert: 'https://dl.dropboxusercontent.com/scl/fi/ydke7ig6vkjht08u2ndiw/22.-Friend-Area-Wilds.mp3?rlkey=23arbw0lcrv8m8580xbbgcbe9&st=3c3nb3g9&dl=0',
  echocave: 'https://dl.dropboxusercontent.com/scl/fi/cghpcj917nkdopm4b8jkt/60.-Friend-Area-Caves.mp3?rlkey=3gqpckw0vdz4ehbyojsiz2eqx&st=4emc8unf&dl=0',
  mistriseforest: 'https://dl.dropboxusercontent.com/scl/fi/gbscia73tjsryw73ilgfr/21.-Friend-Area-Forest.mp3?rlkey=syawhuq3ah9qnk27m1pvto94m&st=r2znjdir&dl=0',
  darknessridge: 'https://dl.dropboxusercontent.com/scl/fi/lkjxfdmnyc3grv9hnrbuzl/23.-Friend-Area-Swamp.mp3?rlkey=tfa4703edmvjs9wuxapak1pf8&st=asg4jjch&dl=0',
  magneticquarry: 'https://dl.dropboxusercontent.com/scl/fi/ydke7ig6vkjht08u2ndiw/22.-Friend-Area-Wilds.mp3?rlkey=23arbw0lcrv8m8580xbbgcbe9&st=3c3nb3g9&dl=0',
  scorchedplains: 'https://dl.dropboxusercontent.com/scl/fi/wwn8t0mex9z3u1rrtrehk/19.-Friend-Area-Field.mp3?rlkey=2fm8qjirdudqtb8wdssxz1t88&st=6c3uotvk&dl=0',
  treasuresea: 'https://dl.dropboxusercontent.com/scl/fi/v7dx6ehg921jxlsu8wn9t/58.-Friend-Area-Oceanic.mp3?rlkey=qcj8c4m59zb1j72g4fz1lnnx7&st=nxkyt7k3&dl=0',
  jungle: 'https://dl.dropboxusercontent.com/scl/fi/ydke7ig6vkjht08u2ndiw/22.-Friend-Area-Wilds.mp3?rlkey=23arbw0lcrv8m8580xbbgcbe9&st=3c3nb3g9&dl=0',
  energeticforest: 'https://dl.dropboxusercontent.com/scl/fi/gbscia73tjsryw73ilgfr/21.-Friend-Area-Forest.mp3?rlkey=syawhuq3ah9qnk27m1pvto94m&st=r2znjdir&dl=0',
  healingforest: 'https://dl.dropboxusercontent.com/scl/fi/d56sna3k8jdj3b2644fjo/68.-Friend-Area-Healing-Forest.mp3?rlkey=j90u3lpf1rwopiq3ugqoc3hst&st=rbh9qehr&dl=0',
  icefloebeach: 'https://dl.dropboxusercontent.com/scl/fi/v7dx6ehg921jxlsu8wn9t/58.-Friend-Area-Oceanic.mp3?rlkey=qcj8c4m59zb1j72g4fz1lnnx7&st=nxkyt7k3&dl=0',
  dragoncave: 'https://dl.dropboxusercontent.com/scl/fi/cghpcj917nkdopm4b8jkt/60.-Friend-Area-Caves.mp3?rlkey=3gqpckw0vdz4ehbyojsiz2eqx&st=4emc8unf&dl=0',
  mtmoonview: 'https://dl.dropboxusercontent.com/scl/fi/gbscia73tjsryw73ilgfr/21.-Friend-Area-Forest.mp3?rlkey=syawhuq3ah9qnk27m1pvto94m&st=r2znjdir&dl=0',
  mushroomforest: 'https://dl.dropboxusercontent.com/scl/fi/gbscia73tjsryw73ilgfr/21.-Friend-Area-Forest.mp3?rlkey=syawhuq3ah9qnk27m1pvto94m&st=r2znjdir&dl=0',
};

const DIRECTIONS = {
  down: 0,
  downRight: 1,
  right: 2,
  upRight: 3,
  up: 4,
  upLeft: 5,
  left: 6,
  downLeft: 7,
};

const ACTIONS = {
  idle: 'idle',
  sleep: 'sleep',
};

const GAMES = {
  blue: {
    name: 'Blue',
    background: '#2e50d8',
    color: 'white',
  },
  yellow: {
    name: 'Yellow',
    background: '#ffd733',
    color: 'black',
  },
  gold: {
    name: 'Gold',
    background: '#daa520',
    color: 'black',
  },
  silver: {
    name: 'Silver',
    background: '#c0c0c0',
    color: 'black',
  },
  crystal: {
    name: 'Crystal',
    background: '#4fd9ff',
    color: 'black',
  },
  ruby: {
    name: 'Ruby',
    background: '#cd2236',
    color: 'white',
  },
  firered: {
    name: 'Fire Red',
    background: '#f15c01',
    color: 'black',
  },
  diamond: {
    name: 'Diamond',
    background: '#90beed',
    color: 'black',
  },
  heartgold: {
    name: 'Heart Gold',
    background: '#e8b502',
    color: 'black',
  },
  black: {
    name: 'Black',
    background: '#444444',
    color: 'white',
  },
  x: {
    name: 'X',
    background: '#025da6',
    color: 'white',
  },
  alphasapphire: {
    name: 'A. Sapphire',
    background: '#26649c',
    color: 'white',
  },
  moon: {
    name: 'Moon',
    background: '#5599ca',
    color: 'black',
  },
  letsgoeevee: {
    name: 'L.G. Eevee',
    background: '#d4924b',
    color: 'black',
  },
  sword: {
    name: 'Sword',
    background: '#00a1e9',
    color: 'white',
  },
  brilliantdiamond: {
    name: 'Br. Diamond',
    background: '#44bae5',
    color: 'black',
  },
  violet: {
    name: 'Violet',
    background: '#8334b7',
    color: 'white',
  },
};

const FRIEND_AREAS = {
  mtgreen: {
    title: 'Mt. Deepgreen',
    validCoordinates: [
      { x: 85, y: 180 },
      { x: 375, y: 130 },
      { x: 280, y: 130 },
      { x: 250, y: 160 },
      { x: 170, y: 150 },
      { x: 220, y: 235 },
      { x: 240, y: 280 },
      { x: 215, y: 260 },
      { x: 160, y: 290 },
      { x: 295, y: 240 },
    ],
    pokemon: ['meowth', 'chansey', 'ditto'],
  },
  mtdiscipline: {
    title: 'Mt. Discipline',
    validCoordinates: [
      { x: 150, y: 100 },
      { x: 250, y: 110 },
      { x: 180, y: 170 },
      { x: 190, y: 130 },
      { x: 270, y: 140 },
      { x: 220, y: 160 },
      { x: 280, y: 200 },
    ],
    pokemon: ['lucario', 'mienshao', 'pancham'],
  },
  flyawayforest: {
    title: 'Flyaway Forest',
    validCoordinates: [
      { x: 165, y: 70 },
      { x: 260, y: 90 },
      { x: 340, y: 120 },
      { x: 300, y: 180 },
      { x: 180, y: 190 },
      { x: 90, y: 140 },
      { x: 400, y: 280 },
      { x: 35, y: 270 },
    ],
    pokemon: ['swablu', 'altaria', 'chatot'],
  },
  poisonswamp: {
    title: 'Poison Swamp',
    validCoordinates: [
      { x: 120, y: 70 },
      { x: 90, y: 150 },
      { x: 50, y: 65 },
      { x: 265, y: 90 },
      { x: 285, y: 70 },
      { x: 330, y: 110 },
      { x: 210, y: 140 },
      { x: 285, y: 285 },
      { x: 110, y: 175 },
    ],
    pokemon: ['nidorina', 'wooper_paldea', 'gulpin'],
  },
  witheringdesert: {
    title: 'Furnace Desert',
    validCoordinates: [
      { x: 150, y: 160 },
      { x: 130, y: 210 },
      { x: 60, y: 230 },
      { x: 120, y: 260 },
      { x: 160, y: 220 },
      { x: 200, y: 235 },
      { x: 260, y: 260 },
      { x: 270, y: 230 },
      { x: 300, y: 200 },
      { x: 285, y: 160 },
      { x: 325, y: 230 },
      { x: 365, y: 235 },
    ],
    pokemon: ['sandshrew', 'cubone', 'phanpy', 'trapinch'],
  },
  echocave: {
    title: 'Echo Cave',
    validCoordinates: [
      { x: 230, y: 90 },
      { x: 200, y: 180 },
      { x: 270, y: 170 },
      { x: 230, y: 205 },
      { x: 210, y: 260 },
      { x: 290, y: 270 },
      { x: 65, y: 200 },
      { x: 390, y: 200 },
      { x: 190, y: 290 },
      { x: 285, y: 290 },
    ],
    pokemon: ['omanyte', 'kabuto', 'aerodactyl'],
  },
  mistriseforest: {
    title: 'Mist-Rise Forest',
    validCoordinates: [
      { x: 115, y: 125 },
      { x: 330, y: 130 },
      { x: 100, y: 160 },
      { x: 370, y: 200 },
      { x: 180, y: 245 },
      { x: 60, y: 240 },
      { x: 340, y: 230 },
      { x: 250, y: 260 },
    ],
    pokemon: ['caterpie', 'shuckle', 'leavanny'],
  },
  darknessridge: {
    title: 'Darkness Ridge',
    validCoordinates: [
      { x: 150, y: 85 },
      { x: 210, y: 110 },
      { x: 280, y: 80 },
      { x: 330, y: 130 },
      { x: 290, y: 160 },
      { x: 110, y: 90 },
      { x: 170, y: 140 },
      { x: 400, y: 105 },
      { x: 390, y: 85 },
      { x: 330, y: 190 },
      { x: 320, y: 150 },
    ],
    pokemon: ['gastly', 'haunter', 'gengar'],
  },
  magneticquarry: {
    title: 'Magnetic Quarry',
    validCoordinates: [
      { x: 110, y: 270 },
      { x: 135, y: 285 },
      { x: 170, y: 290 },
      { x: 290, y: 285 },
      { x: 330, y: 285 },
      { x: 370, y: 290 },
    ],
    pokemon: ['skarmory', 'mawile', 'aggron'],
  },
  scorchedplains: {
    title: 'Scorched Plains',
    validCoordinates: [
      { x: 200, y: 190 },
      { x: 250, y: 200 },
      { x: 210, y: 230 },
      { x: 260, y: 160 },
      { x: 210, y: 140 },
      { x: 150, y: 170 },
      { x: 120, y: 220 },
      { x: 300, y: 220 },
      { x: 315, y: 200 },
    ],
    pokemon: ['charizard', 'vulpix', 'ninetales'],
  },
  treasuresea: {
    title: 'Treasure Sea',
    validCoordinates: [
      { x: 350, y: 150 },
      { x: 380, y: 175 },
      { x: 310, y: 210 },
      { x: 360, y: 220 },
      { x: 280, y: 240 },
      { x: 300, y: 270 },
      { x: 340, y: 260 },
      { x: 190, y: 270 },
      { x: 390, y: 240 },
    ],
    pokemon: ['slowpoke', 'lapras', 'totodile'],
  },
  jungle: {
    title: 'Jungle',
    validCoordinates: [
      { x: 220, y: 160 },
      { x: 170, y: 205 },
      { x: 255, y: 200 },
      { x: 200, y: 250 },
      { x: 260, y: 255 },
      { x: 100, y: 210 },
      { x: 80, y: 175 },
      { x: 60, y: 135 },
      { x: 355, y: 175 },
    ],
    pokemon: ['exeggutor_alola', 'meganium', 'skiploom'],
  },
  energeticforest: {
    title: 'Energetic Forest',
    validCoordinates: [
      { x: 220, y: 260 },
      { x: 280, y: 210 },
      { x: 310, y: 245 },
      { x: 250, y: 270 },
      { x: 170, y: 200 },
      { x: 150, y: 260 },
      { x: 170, y: 280 },
    ],
    pokemon: ['flaaffy', 'plusle', 'minun'],
  },
  healingforest: {
    title: 'Healing Forest',
    validCoordinates: [
      { x: 200, y: 160 },
      { x: 170, y: 190 },
      { x: 210, y: 190 },
      { x: 260, y: 170 },
      { x: 280, y: 200 },
      { x: 260, y: 220 },
      { x: 220, y: 250 },
    ],
    pokemon: ['xatu', 'espeon', 'unown'],
  },
  icefloebeach: {
    title: 'Ice Floe Beach',
    validCoordinates: [
      { x: 240, y: 100 },
      { x: 250, y: 140 },
      { x: 190, y: 150 },
      { x: 260, y: 180 },
      { x: 210, y: 200 },
      { x: 340, y: 75 },
    ],
    pokemon: ['dewgong', 'snorunt', 'spheal'],
  },
  dragoncave: {
    title: 'Dragon Cave',
    validCoordinates: [
      { x: 220, y: 210 },
      { x: 180, y: 230 },
      { x: 250, y: 240 },
      { x: 270, y: 175 },
      { x: 160, y: 170 },
      { x: 170, y: 245 },
      { x: 245, y: 275 },
    ],
    pokemon: ['dragonair', 'gible', 'hydreigon'],
  },
  mtmoonview: {
    title: 'Mt. Moonview',
    validCoordinates: [
      { x: 195, y: 75 },
      { x: 155, y: 115 },
      { x: 105, y: 200 },
      { x: 180, y: 185 },
      { x: 325, y: 245 },
      { x: 230, y: 270 },
      { x: 265, y: 280 },
    ],
    pokemon: ['houndoom', 'umbreon', 'absol'],
  },
  mushroomforest: {
    title: 'Mushroom Forest',
    validCoordinates: [
      { x: 160, y: 170 },
      { x: 140, y: 210 },
      { x: 150, y: 250 },
      { x: 200, y: 260 },
      { x: 260, y: 240 },
      { x: 310, y: 230 },
      { x: 290, y: 180 },
    ],
    pokemon: ['togepi', 'flabebe', 'slurpuff'],
  },
};

const TYPES = {
  normal: {
    friendAreas: ['mtgreen', 'wildplains', 'safari'],
    backgroundLight: '#bcc0bc',
    background: '#9ea09e',
    border: '#7d7e7d',
  },
  fighting: {
    friendAreas: ['mtdiscipline'],
    backgroundLight: '#ff942a',
    background: '#ff8000',
    border: '#d16800',
  },
  flying: {
    friendAreas: ['flyawayforest', 'ravagedfield'],
    backgroundLight: '#9dccf7',
    background: '#81b9ef',
    border: '#6c9fcf',
  },
  poison: {
    friendAreas: ['poisonswamp'],
    backgroundLight: '#a556de',
    background: '#9141cb',
    border: '#7830ab',
  },
  ground: {
    friendAreas: ['witheringdesert', 'bouldercave'],
    backgroundLight: '#ab6530',
    background: '#915121',
    border: '#643e20',
  },
  rock: {
    friendAreas: ['echocave', 'mtcleft'],
    backgroundLight: '#c6c19b',
    background: '#afa981',
    border: '#878261',
  },
  bug: {
    friendAreas: ['mistriseforest', 'overgrownforest', 'secretiveforest'],
    backgroundLight: '#a6b725',
    background: '#91a119',
    border: '#738011',
  },
  ghost: {
    friendAreas: ['darknessridge'],
    backgroundLight: '#825182',
    background: '#704170',
    border: '#542d54',
  },
  steel: {
    friendAreas: ['magneticquarry'],
    backgroundLight: '#76b6cd',
    background: '#60a1b8',
    border: '#538090',
  },
  fire: {
    friendAreas: ['scorchedplains', 'crater'],
    backgroundLight: '#f44343',
    background: '#e62829',
    border: '#bd1919',
  },
  water: {
    friendAreas: ['treasuresea', 'deepseafloor', 'mysticlake', 'serenesea', 'rubadubriver', 'turtleshellpond', 'shallowbeach', 'waterfalllake', 'peanutswamp', 'bountifulsea'],
    backgroundLight: '#4391f7',
    background: '#2980ef',
    border: '#1c67ca',
  },
  grass: {
    friendAreas: ['jungle', 'transformforest', 'tadpolepond', 'beauplains'],
    backgroundLight: '#57be40',
    background: '#3fa129',
    border: '#2c751b',
  },
  electric: {
    friendAreas: ['energeticforest', 'thundermeadow', 'powerplant'],
    backgroundLight: '#fbcc32',
    background: '#fac000',
    border: '#ca9b00',
  },
  psychic: {
    friendAreas: ['healingforest', 'decrepitlab'],
    backgroundLight: '#fa6795',
    background: '#ef4179',
    border: '#be2d5b',
  },
  ice: {
    friendAreas: ['icefloebeach', 'frigidcavern'],
    backgroundLight: '#79e0fa',
    background: '#3dcef3',
    border: '#1aaed3',
  },
  dragon: {
    friendAreas: ['dragoncave'],
    backgroundLight: '#6a7af3',
    background: '#5060e1',
    border: '#3544b8',
  },
  dark: {
    friendAreas: ['mtmoonview'],
    backgroundLight: '#6e5a5b',
    background: '#624d4e',
    border: '#3f2e2f',
  },
  fairy: {
    friendAreas: ['mushroomforest', 'skyblueplains'],
    backgroundLight: '#f68ef6',
    background: '#ef70ef',
    border: '#c74dc7',
  },
};

const SAVED_STATE_KEY = 'pkmn-favourite-pokemon';

var selectedType = 'bug';
var selectedFriendArea = 'mistriseforest';
var pokemonInAreaNames = [];
var pokemonInAreaDirections = {};
var pokemonInAreaActions = {};
var pokemonInAreaAnimations = {};
var selectedPokemon = '';
var frame = 0;
var isMusicPlaying = false;
var musicPlaying;

function saveState (pokemon, shouldReset) {
  const rawState = localStorage.getItem(SAVED_STATE_KEY);
  const previousState = rawState ? JSON.parse(rawState) : {};
  const conversationIndex = !shouldReset && previousState[pokemon] ? parseInt(previousState[pokemon]) + 1 : 1;

  // This stores what was the last conversation of the pokémon to reduce repetition { sandshrew: 3, gengar: 2, ... }
  // Once it reaches the max index for the pokémon, it resets to 1 instead of 0 to avoid greeting again
  localStorage.setItem(SAVED_STATE_KEY, JSON.stringify({ ...previousState, [pokemon]: conversationIndex}));
}

function getConversationIndex (pokemon) {
  const rawState = localStorage.getItem(SAVED_STATE_KEY);
  const previousState = rawState ? JSON.parse(rawState) : {};
  return previousState && previousState[pokemon] ? parseInt(previousState[pokemon]) : 0;
}

function loadTypeButtons () {
  const typesList = document.getElementById('types-list');

  Object.entries(TYPES).forEach(([key, value]) => {
    const typeBtn = document.createElement('button');
    typeBtn.className = 'type-btn';
    typeBtn.style.borderColor = value.border;
    typeBtn.style.backgroundImage = `linear-gradient(0deg,${value.backgroundLight || value.background} 0%, ${value.background} 50%, ${value.backgroundLight || value.background} 100%)`;
    typeBtn.id = `${key}-type`;
    typeBtn.innerText = key;
    typeBtn.addEventListener('click', () => onTypeSelected(key));

    typesList.appendChild(typeBtn);
  });
}

function loadGameButtons (pokemonData) {
  const gameTitles = document.getElementById('game-titles');

  // Clear all existing game buttons
  var previousGameBtn = document.getElementsByClassName('game-btn');

  while (previousGameBtn[0]) {
    previousGameBtn[0].parentNode.removeChild(previousGameBtn[0]);
  }

  // Add buttons to the list only for the games with dex entries
  Object.entries(pokemonData.dexEntries).forEach(([game, entry]) => {
    if (entry) {
      const gameStyles = GAMES[game];
      const gameBtn = document.createElement('button');
      gameBtn.className = 'game-btn';
      gameBtn.style.background = gameStyles.background;
      gameBtn.style.color = gameStyles.color;
      gameBtn.id = game;
      gameBtn.innerText = gameStyles.name;
      gameBtn.addEventListener('click', () => onGameSelected(game));

      gameTitles.appendChild(gameBtn);
    }
  });
}

function nextFrame () {
  Object.entries(pokemonInAreaAnimations).forEach(([pokemon, animation]) => {
    const sprite = document.getElementById(`${pokemon}-sprite`);
    const direction = pokemonInAreaDirections[pokemon];
    const action = pokemonInAreaActions[pokemon];
    const animationData = animation[action];
    const nextFrame = animation.frame < animationData.frames - 1 ? animation.frame + 1 : -animationData.cooldown;
    const { height, width } = animationData;

    sprite.style.backgroundPositionX = nextFrame >= 0 ? `${-nextFrame * width}px` : '0';
    sprite.style.backgroundPositionY = `${-direction * height}px`;

    pokemonInAreaAnimations[pokemon].frame = nextFrame;
  });
}

function shuffle (array) {
  let currentIndex = array.length;

  while (currentIndex != 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
}

function initContent () {
  loadTypeButtons();
  onTypeSelected(selectedType);
  setInterval(nextFrame, 160);
}

function onTypeSelected (newType) {
  selectedType = newType;
  const typeData = TYPES[selectedType];

  selectedFriendArea = typeData.friendAreas[0];
  const friendAreaData = FRIEND_AREAS[selectedFriendArea];
  playStopMusic(true);

  // Change friend area
  const typeContent = document.getElementById('type-content');
  const friendAreaImage = document.getElementById('friend-area-image');
  const friendAreaName = document.getElementById('friend-area-name');
  typeContent.style.opacity = 0;
  setTimeout(() => {
    friendAreaName.innerText = friendAreaData.title;
    friendAreaImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/friend-areas/${selectedFriendArea}.png`;
  }, 100);
  setTimeout(() => {
    typeContent.style.opacity = 1;
  }, 100);

  // Change background
  const body = document.getElementsByTagName('body')[0];
  const backgroundImage = document.getElementById('background-image');
  backgroundImage.style.opacity = 0;
  setTimeout(() => {
    backgroundImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/friend-area-backgrounds/${selectedFriendArea}.webp`;
  }, 100);
  setTimeout(() => {
    backgroundImage.style.opacity = 1;
  }, 100);

  // Change theme
  document.documentElement.style.setProperty('--background', typeData.background);
  document.documentElement.style.setProperty('--border', typeData.border);

  // Clear all the previously rendered pokémon
  const friendAreaContainer = document.getElementById('friend-area');
  var previousPokemonBtn = document.getElementsByClassName('pokemon-sprite-btn');

  while (previousPokemonBtn[0]) {
    previousPokemonBtn[0].parentNode.removeChild(previousPokemonBtn[0]);
  }

  // Get pokémon for the new frien area
  pokemonInAreaNames = friendAreaData.pokemon;

  // Give each pokémon an action
  pokemonInAreaNames.forEach((pokemon) => {
    const randomAction = Object.keys(ACTIONS)[Math.floor(Math.random() * Object.keys(ACTIONS).length)];
    pokemonInAreaActions[pokemon] = ACTIONS[randomAction];
  });

  // Give each pokémon a direction
  pokemonInAreaNames.forEach((pokemon) => {
    const action = pokemonInAreaActions[pokemon];
    const randomDirection = action !== 'sleep' ? Object.keys(DIRECTIONS)[Math.floor(Math.random() * Object.keys(DIRECTIONS).length)]: DIRECTIONS.down;
    pokemonInAreaDirections[pokemon] = DIRECTIONS[randomDirection];
  });

  // Initialize animation states for each pokémon
  pokemonInAreaAnimations = {};
  pokemonInAreaNames.forEach((pokemon) => {
    pokemonInAreaAnimations[pokemon] = {
      ...POKEMON[pokemon].animation,
      frame: 0,
    };
  });

  // Place new Pokémon in friend area
  const validCoordinates = friendAreaData.validCoordinates;
  shuffle(validCoordinates);
  pokemonInAreaNames.forEach((pokemon, index) => {
    const coordinates = validCoordinates[index]
    const pokemonSpriteBtn = document.createElement('button');
    pokemonSpriteBtn.id = pokemon;
    pokemonSpriteBtn.className = 'pokemon-sprite-btn';
    pokemonSpriteBtn.style.left = `${coordinates.x}px`;
    pokemonSpriteBtn.style.top = `${coordinates.y}px`;
    pokemonSpriteBtn.addEventListener('click', () => onPokemonSelected(pokemon));

    const pokemonSprite = document.createElement('div');
    const direction = pokemonInAreaDirections[pokemon];
    const action = pokemonInAreaActions[pokemon];
    const width = pokemonInAreaAnimations[pokemon][action].width;
    const height = pokemonInAreaAnimations[pokemon][action].height;
    pokemonSprite.id = `${pokemon}-sprite`;
    pokemonSprite.className = 'pokemon-sprite';
    pokemonSprite.style.width = `${width}px`;
    pokemonSprite.style.height = `${height}px`;
    pokemonSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${pokemon}/${action}.png)`;
    pokemonSprite.style.backgroundPositionY = `${-direction * height}px`;

    pokemonSpriteBtn.appendChild(pokemonSprite);
    friendAreaContainer.appendChild(pokemonSpriteBtn);
  });

  // Reset selected pokémon
  onPokemonSelected();
}

function onGameSelected (newGame) {
  const dexEntry = document.getElementById('dex-entry-text');
  dexEntry.innerText = POKEMON[selectedPokemon].dexEntries[newGame];
}

function onPokemonSelected (newPokemon) {
  if (newPokemon !== selectedPokemon) {
    // Reset dex states
    onDexTabSelected('dex-entries');
    const dexEntryText = document.getElementById('dex-entry-text');
    dexEntryText.innerText = 'Choose a game to see its Pokédex entry.';
  }

  selectedPokemon = newPokemon;
  const pokemonData = POKEMON[selectedPokemon];

  // Show/hide the expected containers
  const pokemonDialogue = document.getElementById('pokemon-dialogue');
  const noPokemonSelected = document.getElementById('no-pokemon-selected');
  const pokemonSelected = document.getElementById('pokemon-selected');

  pokemonDialogue.className = newPokemon ? '' : 'closed';
  noPokemonSelected.className = newPokemon ? 'closed' : '';
  pokemonSelected.className = newPokemon ? '' : 'closed';

  if (selectedPokemon) {
    // Prepare game buttons based on the entries available for the pokémon
    loadGameButtons(pokemonData);

    // Show dialogue
    const conversationText = document.getElementById('conversation-text');
    const conversationIndex = getConversationIndex(selectedPokemon);
    conversationText.innerHTML = `<span id="dialogue-name">${pokemonData.species}: </span>${pokemonData.dialogues[conversationIndex].roll[0]}`;
    saveState(selectedPokemon, conversationIndex >= pokemonData.dialogues.length - 1);

    // Show portrait image
    const dialogImage = document.getElementById('dialogue-image');
    dialogImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${selectedPokemon}/normal.png`;

    // Make the pokémon face down and idle
    pokemonInAreaDirections[selectedPokemon] = DIRECTIONS.down;
    pokemonInAreaActions[selectedPokemon] = ACTIONS.idle;
    pokemonInAreaAnimations[selectedPokemon].frame = 0;
    const width = pokemonInAreaAnimations[selectedPokemon].idle.width;
    const height = pokemonInAreaAnimations[selectedPokemon].idle.height;
    const pokemonSprite = document.getElementById(`${selectedPokemon}-sprite`);
    pokemonSprite.style.width = `${width}px`;
    pokemonSprite.style.height = `${height}px`;
    pokemonSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${selectedPokemon}/idle.png)`;
    pokemonSprite.style.backgroundPositionY = '0';

    // Show profile data
    const profileImage = document.getElementById('profile-image');
    profileImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${selectedPokemon}/pokedex.webp`;

    const profileName = document.getElementById('profile-name');
    profileName.innerText = `Name: ${pokemonData.species}`;

    const profileType = document.getElementById('profile-type');
    var previousTypeBadges = document.getElementsByClassName('type-badge');

    while (previousTypeBadges[0]) {
      previousTypeBadges[0].parentNode.removeChild(previousTypeBadges[0]);
    }

    pokemonData.types.forEach((type) => {
      const typeBadge = document.createElement('img');
      typeBadge.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/type-badges/${type}.png`;
      typeBadge.className = 'type-badge';
      typeBadge.alt = `${type} type`;
      profileType.appendChild(typeBadge);
    });

    const profileRibbons = document.getElementById('profile-ribbons');
    var previousRibbons = document.getElementsByClassName('ribbon-icon');

    while (previousRibbons[0]) {
      previousRibbons[0].parentNode.removeChild(previousRibbons[0]);
    }

    pokemonData.ribbons.forEach((ribbon) => {
      const ribbonIcon = document.createElement('img');
      ribbonIcon.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/ribbons/${ribbon}.png`;
      ribbonIcon.className = 'ribbon-icon';
      ribbonIcon.alt = ribbon === 'friendship' ? 'Travelled with me or helped me a lot!' : `I think this design is ${ribbon === 'beauty' ? 'beautiful' : ribbon}!`;
      ribbonIcon.title = ribbon === 'friendship' ? 'Travelled with me or helped me a lot!' : `I think this design is ${ribbon === 'beauty' ? 'beautiful' : ribbon}!`;
      profileRibbons.appendChild(ribbonIcon);
    });

    // Show notes
    const comments = document.getElementById('comments');
    comments.innerHTML = `${pokemonData.opinion.map((line) => (`<p>${line}</p>`))}`;
    
    const credits = document.getElementById('credits-text');
    const creditLinks = pokemonData.credits.map(({ author, url }) => (url ? `<a href="${url}" target="_blank">${author}</a>` : `${author}`)).join(', ');
    credits.innerHTML = `<p>The sprites I used were created by ${creditLinks}.`;
  }
}

function onDexTabSelected (dexTab) {
  const selectedTabContent = document.getElementsByClassName('dex-tab-content');

  for (var index = 0; index < selectedTabContent.length; index++) {
    if (selectedTabContent[index].id === dexTab) {
      selectedTabContent[index].className = 'dex-tab-content';
    } else {
      selectedTabContent[index].className = 'dex-tab-content closed';
    }
  }
}

function onNextDialogue () {
  onPokemonSelected(selectedPokemon);
}

function playStopMusic (isAreaChange) {
  if (!isAreaChange) {
    isMusicPlaying = !isMusicPlaying;

    const playMusicText = document.getElementById('play-music-text');
    playMusicText.innerText = isMusicPlaying ? 'Pause' : 'Play';
  }

  if (isMusicPlaying) {
    if (isAreaChange) {
      musicPlaying.pause();
      musicPlaying.currentTime = 0;
    }

    musicPlaying = new Audio(MUSIC[selectedFriendArea]);
    musicPlaying.loop = true;
    const track = musicPlaying;
    track.play().catch(() => {
      if (track === musicPlaying && isMusicPlaying) {
        playStopMusic();
        document.getElementById('play-music-text').innerText = 'Retry';
      }
    });
  } else if (musicPlaying) {
    musicPlaying.pause();
    musicPlaying.currentTime = 0;
  }
}
