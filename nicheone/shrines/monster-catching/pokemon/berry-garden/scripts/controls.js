
const MUSIC = {
  garden: 'https://dl.dropboxusercontent.com/scl/fi/o5j2l5tx3w1hpob2q9kni/05.-Awakening.mp3?rlkey=uqbog5nsrw1uu7r8p0efxr2e1&st=czvgjc8o&dl=0',
  shop: 'https://dl.dropboxusercontent.com/scl/fi/gqflvtqcxx8fwqeih6me9/16.-Kecleon-Shop.mp3?rlkey=10qwga55krk3ittihxujqwwpz&st=brfparub&dl=0',
};
const TIPS = [
"This is a browser-based game about growing berries. It can't be installed on your device and requires an internet connection to play. Your saved data will be stored in your browser unless you're using an incognito window.",
"If you want to continue your saved game on a different device or browser, click the Export Save button. This will download a JSON file containing your data that you can import elsewhere.",
"To interact with the garden plots, click on them. You can also use the W/A/S/D, Enter and Escape keys.",
"To proceed with a dialogue, click on its box or press Enter.",
"To open the Bag, Encyclopedia and Field Guide menus, click on their respective buttons. You can also use the B/E/F keys.",
"To open the Shop, click on the tree or press the T key.",
"The Bag, Encyclopedia, Field Guide, Buy and Sell menus can be navigated by clicking on list items or the section arrows at the top-left. You can also use the W/S keys to navigate the lists, the Q/E keys to navigate the sections and the A/D keys to adjust the amounts.",
"To interact with your helper or Zigzagoon, click on them. You can also use the H/Z keys, respectively. At first, Zigzagoon will also be your helper, so she'll share the same key.",
"This game is linked to the Maps and Friend Areas. You'll eventually need to visit them to progress in Berry Garden.",
"Even if you haven't unlocked Friend Areas yet, you can still check out their Demo mode. Similarly, you can check out the Maps to discover which Pokémon appear in each location.",
"Make sure to buy different types of Friend Areas to befriend different types of Pokémon.",
"Always keep enough berries in your Bag to plant. Otherwise, you'll be stuck until the berries you've planted finish growing.",
"Keep different types of berries in your Bag. You never know what types of Pokémon you'll encounter when visiting different locations on the Maps.",
"Rarer berries give you a higher chance of befriending a Pokémon. Don't be stingy!",
"To obtain new berries, try different types of Pokémon (Fire, Water, etc.) and keep them around for a few days. They're bound to find something interesting if you do.",
"Mutations are a great way to obtain rarer berries. Talk to Zigzagoon frequently and try mixing the berries she mentions."
];
const LOCALSTORAGE_KEY = 'pkmn-shrine';
const INVENTORY_SECTIONS = ['berries', 'mulches'];
const BUY_SECTIONS = ['berries', 'mulches', 'friendareas'];
const SELL_SECTIONS = ['berries', 'mulches'];
const FRAME_WIDTH = 46;
const FRAME_HEIGHT = 70;
const TREE_WIDTH = 36;
const SPECIAL_SPRITES_ROW = 12;
const SPECIAL_SPRITES_COLS = {
  planted: 30,
  sprouted: 28,
  mulched: 27,
  watered: 26,
  dry: 25,
  empty: 0,
};
const MAX_FLAVOUR_VALUE = 40;
const MAX_SMOOTH_VALUE = 60;
const RARITY_LEVELS = ['common', 'uncommon', 'rare', 'exotic', 'legendary'];
const TUTORIAL_TREES = ['cheri', 'chesto', 'pecha', 'rawst', 'aspear'];
const BASE_MUTATION_CHANCE = 0.10;
const BASE_PERFECT_CHANCE = 0.00125;
const WATER_YIELD_EFFECT = 0.2;
const MULCH_EFFECTS = {
  boost1: { time: 0.75, perfect: 0.5, rarity: 1 }, // Time reduced by 25%, perfect berries reduced by 50%
  boost2: { time: 0.75, perfect: 0.5, rarity: 2 },
  boost3: { time: 0.75, perfect: 0.5, rarity: 3 },
  boost4: { time: 0.75, perfect: 0.5, rarity: 4 },
  boost5: { time: 0.75, perfect: 0.5, rarity: 5 },
  turbo1: { time: 0.5, perfect: 0, rarity: 1 }, // Time reduced by 50%, no perfect berries
  turbo2: { time: 0.5, perfect: 0, rarity: 2 },
  turbo3: { time: 0.5, perfect: 0, rarity: 3 },
  turbo4: { time: 0.5, perfect: 0, rarity: 4 },
  turbo5: { time: 0.5, perfect: 0, rarity: 5 },
  damp: { time: 1.25, perfect: 4 }, // Time increased by 25%, perfect berries quadrupled
  sticky: { isPersisted: true, mutation: 0 }, // Berries don't fall, no mutations
  vital: { perfect: 20 }, // Perfect berries multiplied by 20
  rich1: { isMaxYield: true, rarity: 1 }, // Allows max yield
  rich2: { isMaxYield: true, rarity: 2 },
  rich3: { isMaxYield: true, rarity: 3 },
  rich4: { isMaxYield: true, rarity: 4 },
  rich5: { isMaxYield: true, rarity: 5 },
  wonder: { mutation: 4 }, // Mutation chance multiplied by 4
  miracle: { mutation: 8 }, // Mutation chance multiplied by 8
};
const UNKONWN_DATA_BADGE = '<span class="unknown-data">???</span>';
const COIN_IMG = '<img class="coin-icon" alt="" height="16" src="/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/icons/poke.png" />';
const POKEMON_TYPES = ['normal', 'fighting', 'flying', 'poison', 'ground', 'rock', 'bug', 'ghost', 'steel', 'fire', 'water', 'grass', 'electric', 'psychic', 'ice', 'dragon', 'dark', 'fairy'];
const PLOT_GROUPS = ['1-2-3', '4-5-6', '7-8-9'];
const DEFAULT_PLOT_CONTENT = {
  '3_1': {
    berry: 'cheri',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    mulchedAt: initDefaultStateDates(),
    mulchApplied: 'rich1',
    timesWatered: 1,
  },
  '3_2': {
    berry: 'cheri',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '3_3': {
    berry: 'cheri',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '3_4': {
    berry: 'chesto',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    mulchedAt: initDefaultStateDates(),
    mulchApplied: 'rich1',
    timesWatered: 1,
  },
  '3_5': {
    berry: 'chesto',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '3_6': {
    berry: 'chesto',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '3_7': {
    berry: 'pecha',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    mulchedAt: initDefaultStateDates(),
    mulchApplied: 'rich1',
    timesWatered: 1,
  },
  '3_8': {
    berry: 'pecha',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '3_9': {
    berry: 'pecha',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '2_1': {
    berry: 'rawst',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    mulchedAt: initDefaultStateDates(),
    mulchApplied: 'rich1',
    timesWatered: 1,
  },
  '2_2': {
    berry: 'rawst',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '2_3': {
    berry: 'rawst',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '2_4': {
    berry: 'aspear',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    mulchedAt: initDefaultStateDates(),
    mulchApplied: 'rich1',
    timesWatered: 1,
  },
  '2_5': {
    berry: 'aspear',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
  '2_6': {
    berry: 'aspear',
    plantedAt: initDefaultStateDates(),
    wateredAt: initDefaultStateDates(),
    timesWatered: 1,
  },
};
const DEFAULT_HELPER = 'zigzagoon';
const SHOP = 'shop';

let currentTipIndex = 0;
let plotContent = {};
let inventory = {};
let flags = {};
let encyclopedia = {};
let fieldGuides = {};
let friendAreas = {};
let friendAreasModified = false;
let dialogues;
let isGardenUILocked = false;
let isMenuUILocked = false;
let currentInventorySection = 'berries';
let currentTreeFrame = 0;
let frame = 0;
let renderedPokemon = {};
let pokemonKeys = [DEFAULT_HELPER];
let pokemonAnimations = {};
let helperKey = DEFAULT_HELPER;
let helperName = DEFAULT_HELPER;
let currentDialogue = {};
let isMusicPlaying = false;
let musicPlayingUrl;
let musicPlaying;

// Initializes the Berry Garden to load everything necessary
async function initBerryGarden () {
  // Load saved game data
  loadGame();

  // Show the trees
  placePlots();
  drawTrees();
  setInterval(nextTreeFrame, 500);

  // Show the Pokémon
  calculateRenderedPokemon();
  await loadPokemonSprites();
  drawPokemon();
  setInterval(nextPokemonFrame, 160);

  // Listen to keyboard controls
  document.addEventListener('keydown', handleKeyboard);
}

// Rendering functions to show the berry trees and Pokémon
function placePlots () {
  const berryGardenContainer = document.getElementById('berry-garden-container');

  for (let row = 1; row <= 3; row++) {
    for (let column = 1; column <= 9; column++) {
      // The plot button
      const plotBtn = document.createElement('button');
      plotBtn.id = `plot-${row}_${column}`;
      plotBtn.className = 'plot-btn';
      plotBtn.onclick = () => onActionTriggered(`clickedplot-${row}_${column}`);
      plotBtn.style.bottom = `${114 + ((row - 1) * 76)}px`;
      plotBtn.style.left = `${156 + ((column - 1) * 38) + (column >= 4 ? 74 : 0) + (column >= 7 ? 74 : 0)}px`;

      // The plot border
      const plotBorder = document.createElement('div');
      plotBorder.className = 'plot-border';
      plotBtn.appendChild(plotBorder);

      berryGardenContainer.appendChild(plotBtn);
    }
  }
}

function drawTrees () {
  Object.entries(plotContent).forEach(([plotId, treeState]) => {
    if (!treeState) return;

    createTreeSprite(plotId);
    drawTreeSprite(plotId, treeState);
  });
}

function nextTreeFrame () {
  currentTreeFrame = currentTreeFrame === 0 ? 1 : 0;

  Object.entries(plotContent).forEach(([plotId, treeState]) => {
    let plotSprite = document.getElementById(`${plotId}-sprite`);
    
    // If there's no state, ensure the plot shows empty because it was harvested
    if (!treeState) {
      if (plotSprite) {
        plotSprite.parentNode.removeChild(plotSprite);
      }

      return;
    };

    // If there's state but no sprite, ensure it's created because it was freshly planted
    if (!plotSprite) {
      createTreeSprite(plotId);
    }

    drawTreeSprite(plotId, treeState);
  });
}

// Enriches the data of a Pokémon with the width, height and number of frames of its sprite
function preloadPokemon (pokemon, action) {
  return new Promise((resolve, reject) => {
    const spritesheet = new Image();

    spritesheet.onload = () => {
      renderedPokemon[pokemon] = {
        ...renderedPokemon[pokemon],
        sprites: {
          ...renderedPokemon[pokemon].sprites,
          [action]: {
            frames: renderedPokemon[pokemon].animation[action],
            cooldown: 4,
            width: spritesheet.naturalWidth / renderedPokemon[pokemon].animation[action],
            height: spritesheet.naturalHeight / (action === 'idle' ? 8 : 1),
          },
        },
      };

      resolve();
    };

    spritesheet.onerror = () => {
      reject(new Error(`Failed to load ${pokemon} ${action} spritesheet`));
    };

    spritesheet.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${getPokemonKey(pokemon)}/${action}.png`;
  });
}

// Enriches the data of all the Pokémon that should be rendered with their width, height and number of frames
async function loadPokemonSprites () {
  await Promise.all(
    Object.keys(renderedPokemon).map((pokemon) => preloadPokemon(pokemon, 'idle'))
  );
}

// Draws all the Pokémon in the garden
function drawPokemon () {
  const berryGardenContainer = document.getElementById('berry-garden-container');

  // Clear all the previously rendered pokémon
  removePreviousElementsByClassName('pokemon-sprite-btn');

  // Initialize animation states for each pokémon
  pokemonAnimations = {};
  pokemonKeys.forEach((pokemonKey) => {
    pokemonAnimations[pokemonKey] = {
      ...renderedPokemon[pokemonKey].sprites,
      frame: 0,
    };
  });

  // Place new Pokémon in the garden
  pokemonKeys.forEach((pokemonKey) => {
    const pokemon = getPokemonKey(pokemonKey);
    const direction = 0; // Down
    const action = 'idle';
    const width = pokemonAnimations[pokemonKey][action].width;
    const height = pokemonAnimations[pokemonKey][action].height;
    const coordinates = pokemonKey === DEFAULT_HELPER ? { x: 545, y: 60 } : { x: 220 - (width * 2), y: 100 };

    const pokemonSpriteBtn = document.createElement('button');
    pokemonSpriteBtn.id = pokemonKey;
    pokemonSpriteBtn.className = 'pokemon-sprite-btn';
    pokemonSpriteBtn.style.left = `${coordinates.x}px`;
    pokemonSpriteBtn.style.top = `${coordinates.y}px`;
    pokemonSpriteBtn.onclick = () => onActionTriggered(`startdialogue-${pokemon}`);
    
    const pokemonSprite = document.createElement('div');
    pokemonSprite.id = `${pokemonKey}-sprite`;
    pokemonSprite.className = 'pokemon-sprite';
    pokemonSprite.style.width = `${width}px`;
    pokemonSprite.style.height = `${height}px`;
    pokemonSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${pokemon}/${action}.png)`;
    pokemonSprite.style.backgroundPositionY = `${-direction * height}px`;

    pokemonSpriteBtn.appendChild(pokemonSprite);
    berryGardenContainer.appendChild(pokemonSpriteBtn);
  });
}

// Calculates the helper name based on which one was selected in the Friend Areas
function calculateRenderedPokemon () {
  let pokemonNames = [DEFAULT_HELPER]; // Zigzagoon is always there

  // Get the helper, in case it's not Zigzagoon
  Object.values(friendAreas).forEach((areaData) => {
    Object.entries(areaData.expansion_0.pokemon).forEach(([pokemon, pokemonData]) => {
      if (pokemonData.isHelper) {
        helperKey = pokemon;
        helperName = getPokemonKey(pokemon);
      }
    });
  });

  // If the helper isn't Zigzagoon, add it to the list that needs to be rendered
  if (helperKey !== DEFAULT_HELPER) {
    pokemonKeys.push(helperKey);
    pokemonNames.push(helperName);
  }

  pokemonKeys.forEach((pokemon) => {
    renderedPokemon[pokemon] = POKEMON[getPokemonKey(pokemon)];
  });
}

// Animates all the Pokémon in the area
function nextPokemonFrame () {
  Object.entries(pokemonAnimations).forEach(([pokemon, animation]) => {
    const sprite = document.getElementById(`${pokemon}-sprite`);
    const direction = 0; // Down
    const action = 'idle';
    const animationData = animation[action];
    const nextFrame = animation.frame < animationData.frames - 1 ? animation.frame + 1 : -animationData.cooldown;
    const { height, width } = animationData;

    sprite.style.backgroundPositionX = nextFrame >= 0 ? `${-nextFrame * width}px` : '0';
    sprite.style.backgroundPositionY = `${-direction * height}px`;

    pokemonAnimations[pokemon].frame = nextFrame;
  });
}

function getTreeHeight (speciesData, treeStage) {
  if (speciesData.heights[treeStage]) {
    return speciesData.heights[treeStage];
  }

  if (treeStage === 'sprouted') {
    return 30;
  }

  return 22;
}

function getTreeRow (treeStage, spritesheetPosition) {
  const speciesRowOffset = treeStage === 'planted' || treeStage === 'sprouted' ? SPECIAL_SPRITES_ROW : (spritesheetPosition[0] * 3);
  const stageOffset = treeStage === 'berries' ? 2 : treeStage === 'flowering' ? 1 : 0;
  return speciesRowOffset + stageOffset;
}

function getTreeCol (treeStage, spritesheetPosition) {
  const speciesColOffset = 
    treeStage === 'planted' ? SPECIAL_SPRITES_COLS.planted : 
    treeStage === 'sprouted' ? SPECIAL_SPRITES_COLS.sprouted : 
    (spritesheetPosition[1] * 2);
  return speciesColOffset + currentTreeFrame;
}

// Redirects all actions happening in the game. Use this centralized function so that it's easier to
// control whether an action can happen or not (e.g. can't open the inventory with and ongoing dialogue)
function onActionTriggered (action) {
  const actionData =  action.split('-');
  const actionName = actionData[0];

  // The first interaction of the game should be an introductory dialogue
  if (!Boolean(flags.introduction?.enabled) && !actionName.includes('dialogue') && !actionName.includes('activateflag')) {
    onStartDialogueClicked();
    return;
  }

  switch (actionName) {
    case 'changetip':
      onChangeTip();
      break;
    case 'clickedplot':
      if (isGardenUILocked) return;

      const plotInteractedId = actionData[1];
      const plotState = plotContent[plotInteractedId];

      activateElements('plot-btn', [`plot-${plotInteractedId}`]);
      uiState.focusedPlot = plotInteractedId;

      // Empty plot, offer planting something
      if (!plotState) {
        onEmptyPlotClicked(plotInteractedId);
      }

      // The plot has something planted, offer actions accordingly
      if (plotState) {
        const treeState = plotContent[plotInteractedId];
        const treeStage = getTreeStage(treeState);

        if (treeStage === 'berries') {
          onGrownBerryPlotClicked(plotInteractedId);
        } else {
          onGrowingBerryPlotClicked(plotInteractedId, treeStage);
        }
      }
      break;
    case 'plantberry':
      const berryToPlant = actionData[1];
      const plantedPlotId = actionData[2];
      onPlantBerryClicked(berryToPlant, plantedPlotId);
      break;
    case 'watertree':
      const plotWateredId = actionData[1];
      onWaterTreeClicked(plotWateredId);
      break;
    case 'applymulch':
      const mulchToApply = actionData[1];
      const mulchedPlotId = actionData[2];
      onApplyMulchClicked(mulchToApply, mulchedPlotId);
      break;
    case 'harvesttree':
      const plotHarvestedId = actionData[1];
      onHarvestTreeClicked(plotHarvestedId);
      break;
    case 'showberriesmenutoapply':
    case 'showmulchmenutoapply':
      onCloseDialogueClicked();

      const menuToOpen = actionName;
      const plotToUseItemId = actionData[1];
      onShowInventoryMenuClicked(true, menuToOpen, plotToUseItemId);
      break;
    case 'inventoryitemclicked':
      if (isMenuUILocked) return;

      const itemTypeToShowData = actionData[1];
      const itemNameToShowData = actionData[2];
      onInventoryItemClicked(true, itemNameToShowData, itemTypeToShowData);
      break;
    case 'closeitemmenu':
      const itemToApplyActionName = actionData[1];
      onInventoryItemClicked(false, itemToApplyActionName);
      break;
    case 'openbag':
      if (isMenuUILocked || isGardenUILocked) return;

      onShowInventoryMenuClicked(true);
      break;
    case 'closeinventorymenu':
      if (isMenuUILocked) return;

      onShowInventoryMenuClicked(false);
      break;
    case 'previnventorysection':
      if (isMenuUILocked) return;

      onChangeSection('prev', 'inventory');
      break;
    case 'nextinventorysection':
      if (isMenuUILocked) return;

      onChangeSection('next', 'inventory');
      break;
    case 'openencyclopediamenu':
      if (isMenuUILocked || isGardenUILocked) return;

      onShowEncyclopediaMenuClicked(true);
      break;
    case 'encyclopediaitemclicked':
      if (isMenuUILocked) return;

      const encyclopediaItem = actionData[1];
      onEncyclopediaItemClicked(encyclopediaItem);
      break;
    case 'closeencyclopediamenu':
      if (isMenuUILocked) return;

      onShowEncyclopediaMenuClicked(false);
      break;
    case 'openfieldguidemenu':
      if (isMenuUILocked || isGardenUILocked) return;

      onShowFieldGuideMenuClicked(true);
      break;
    case 'fieldguideitemclicked':
      if (isMenuUILocked) return;

      const fieldGuideItem = actionData[1];
      onFieldGuideItemClicked(fieldGuideItem);
      break;
    case 'closefieldguidemenu':
      if (isMenuUILocked) return;

      onShowFieldGuideMenuClicked(false);
      break;
    case 'openshopmenu':
      if (isMenuUILocked || isGardenUILocked) return;

      onShowShopMenuClicked(true);
      break;
    case 'closeshopmenu':
      if (isMenuUILocked) return;

      onShowShopMenuClicked(false);
      break;
    case 'openbuymenu':
      if (isMenuUILocked || uiState.openMenu === 'buysell') return;

      onShowBuySellMenuClicked(true, 'buy');
      break;
    case 'buyitemclicked':
    case 'sellitemclicked':
      if (isMenuUILocked) return;

      const buyItemTypeToShowData = actionData[1];
      const buyItemNameToShowData = actionData[2];
      onBuySellItemClicked(true, buyItemNameToShowData, buyItemTypeToShowData);
      break;
    case 'buy':
      const itemTypeBought = actionData[1];
      const itemNameBought = actionData[2];
      onBuyItemClicked(itemTypeBought, itemNameBought);
      break;
    case 'sell':
      const itemTypeSold = actionData[1];
      const itemNameSold = actionData[2];
      onSellItemClicked(itemTypeSold, itemNameSold);
      break;
    case 'closebuysellitemmenu':
      const itemTypeClosed = actionData[1];
      const itemNameClosed = actionData[2];
      onBuySellItemClicked(false, itemNameClosed, itemTypeClosed);
      break;
    case 'opensellmenu':
      if (isMenuUILocked || uiState.openMenu === 'buysell') return;

      onShowBuySellMenuClicked(true, 'sell');
      break;
    case 'increaseamount':
      const itemTypeToIncrease = actionData[1];
      const itemNameToIncrease = actionData[2];
      onIncreaseAmount(itemTypeToIncrease, itemNameToIncrease);
      break;
    case 'decreaseamount':
      const itemTypeToDecrease = actionData[1];
      const itemNameToDecrease = actionData[2];
      onDecreaseAmount(itemTypeToDecrease, itemNameToDecrease);
      break;
    case 'prevshopsection':
      if (isMenuUILocked) return;

      const prevMode = actionData[1];
      onChangeSection('prev', 'shop', prevMode);
      break;
    case 'nextshopsection':
      if (isMenuUILocked) return;

      const nextMode = actionData[1];
      onChangeSection('next', 'shop', nextMode);
      break;
    case 'closebuysellmenu':
      if (isMenuUILocked) return;

      onShowBuySellMenuClicked(false, 'buy');
      break;
    case 'startdialogue':
      if (!uiState.openDialogueBox) {
        const triggerPokemon = actionData[1];
        const startDialogueId = actionData[2];
        onStartDialogueClicked(triggerPokemon, startDialogueId);
      }
      break;
    case 'nextdialogue':
      const nextDialogueId = actionData[1];
      onNextDialogueClicked(nextDialogueId);
      break;
    case 'enddialogue':
      const endDialogueId = actionData[1];
      onEndDialogueClicked(endDialogueId);
      break
    case 'dialogueoptions':
      const dialogueOptionsId = actionData[1];
      onDialogueOptionsClicked(dialogueOptionsId);
      break;
    case 'closedialogue':
      onCloseDialogueClicked();
      break;
    case 'randomhelperberry':
      onRandomHelperBerry();
      break;
    case 'receivefirstfriendareas':
      onReceiveFirstFriendAreas();
      break;
    case 'receivewildplains':
      onReceiveWildPlains();
      break;
    case 'activateflag':
      const activatedFlag = actionData[1];
      onActivateFlag(activatedFlag);
      break;
    case 'unlockguide':
      const guideUnlocked = actionData[1];
      onGuideUnlocked(guideUnlocked);
      break;
    case 'exportsave':
      onExportSaveClicked();
      break;
    case 'importsave':
      onImportSaveClicked();
      break;
    case 'showfriendareapokemon':
      onShowFriendAreaPokemonClicked();
      break;
  }
}

// Changes the tip text
function onChangeTip () {
  currentTipIndex = currentTipIndex + 1 < TIPS.length ? currentTipIndex + 1 : 0;
  document.getElementById('tip-text').innerHTML = TIPS[currentTipIndex];
  document.getElementById('tip-container').scrollTop = 0;
}

// Handles the dialogue and options when an empty plot is clicked
function onEmptyPlotClicked (plotId) {
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericDialogue = document.getElementById('generic-dialogue');
  const optionsMenu = document.getElementById('options-menu');
  const genericText = document.getElementById('generic-text');
  const dialogueOptions = document.getElementById('dialogue-options');
  const hasBerryInInventory = Object.keys(inventory.berries).length > 0;

  // Prepare the text
  genericText.innerHTML = hasBerryInInventory ?
    "It's soft, loamy soil. Want to plant a berry?" :
    "It's soft, loamy soil. You could plant a berry if you had any.";

  // Prepare the options if it's possible to plant a berry
  if (hasBerryInInventory) {
  let firstOption;
  removePreviousElementsByClassName('dialogue-option');
    ['Yes', 'No'].forEach((option) => {
      const optionBtn = document.createElement('button');
      optionBtn.innerText = option;
      optionBtn.className = 'dialogue-option';

      if (option === 'Yes') {
        optionBtn.id = 'yes-option';
        optionBtn.onclick = () => onActionTriggered(`showberriesmenutoapply-${plotId}`);
        firstOption = optionBtn;
      } else {
        optionBtn.id = 'cancel-option';
        optionBtn.onclick = () => onActionTriggered('closedialogue');
      }

      dialogueOptions.appendChild(optionBtn);
    });

    // Remove any click listeners from the dialogue so it can't be closed without choosing
    genericDialogue.onclick = null;

    // Show the right dialogue containers
    dialogueContainer.className = '';
    genericDialogue.className = 'dialogue';
    optionsMenu.className = 'options-menu';
    isGardenUILocked = true;
    uiState.openDialogueBox = 'dialogueoptions';
    uiState.focusedDialogueOption = 'yes-option';
    activateElements('dialogue-option', ['yes-option']);
  } else {
    // Show the right dialogue containers
    dialogueContainer.className = '';
    genericDialogue.className = 'dialogue';
    genericDialogue.onclick = () => onActionTriggered('closedialogue');
    isGardenUILocked = true;
    uiState.openDialogueBox = 'dialogue';
  }
}

// Handles the dialogue and options when a plot with a growing tree is clicked
function onGrowingBerryPlotClicked (plotId, treeStage) {
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericDialogue = document.getElementById('generic-dialogue');
  const optionsMenu = document.getElementById('options-menu');
  const genericText = document.getElementById('generic-text');
  const dialogueOptions = document.getElementById('dialogue-options');
  const { berry, mulchedAt } = plotContent[plotId];
  const canMulch = !mulchedAt;
  const canWater = getCanWater(plotContent[plotId]);
  const hasMulchInInventory = Object.keys(inventory.mulches).length > 0;
  const actionText = canWater && (canMulch && hasMulchInInventory) ? 
    'Do you want to water it or apply mulch?' : canWater ?
    'Do you want to water it?' : canMulch && hasMulchInInventory ?
    'Do you want to apply mulch?' : canMulch && !hasMulchInInventory ?
    'It could use some mulch.' :
    'It seems to be growing happily.';
  let textToShow = '';

  switch (treeStage) {
    case 'planted':
      textToShow = `A <span class="dialogue-item-name">${berry}</span> berry was planted here. ${actionText}`;
      break;
    case 'sprouted':
      textToShow = `The <span class="dialogue-item-name">${berry}</span> tree has sprouted. ${actionText}`;
      break;
    case 'taller':
      textToShow = `The <span class="dialogue-item-name">${berry}</span> tree is growing. ${actionText}`;
      break;
    case 'flowering':
      textToShow = `The <span class="dialogue-item-name">${berry}</span> tree has flowered. ${actionText}`;
      break;
  }

  // Prepare the text
  genericText.innerHTML = textToShow;

  // Prepare the options if there are any
  if ((canMulch && hasMulchInInventory) || canWater) {
    removePreviousElementsByClassName('dialogue-option');
    const optionsAvailable = (canMulch && hasMulchInInventory) && canWater ?
      ['Water', 'Mulch', 'No'] : canMulch && hasMulchInInventory ?
      ['Mulch', 'No'] :
      ['Water', 'No'];

    optionsAvailable.forEach((option, index) => {
      const optionBtn = document.createElement('button');
      optionBtn.innerText = option;
      optionBtn.className = 'dialogue-option';

      switch (option) {
        case 'Water':
          optionBtn.id = 'water-option';
          optionBtn.onclick = () => onActionTriggered(`watertree-${plotId}`);
          break;
        case 'Mulch':
          optionBtn.id = 'mulch-option';
          optionBtn.onclick = () => onActionTriggered(`showmulchmenutoapply-${plotId}`);
          break;
        default:
          optionBtn.id = 'cancel-option';
          optionBtn.onclick = () => onActionTriggered('closedialogue');
          break;
      }

      dialogueOptions.appendChild(optionBtn);
    });

    // Remove any click listeners from the dialogue so it can't be closed without choosing
    genericDialogue.onclick = null;
    optionsMenu.className = 'options-menu';
    uiState.openDialogueBox = 'dialogueoptions';
    uiState.focusedDialogueOption = `${optionsAvailable[0].toLowerCase()}-option`;
    activateElements('dialogue-option', [`${optionsAvailable[0].toLowerCase()}-option`]);
  } else {
    // Add click listener so the dialogue closes when clicked
    genericDialogue.onclick = () => onActionTriggered('closedialogue');
    optionsMenu.className = 'closed';
    uiState.openDialogueBox = 'dialogue';
  }

  // Show the right dialogue containers
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';
  isGardenUILocked = true;
}

// Handles the dialogue and options when a plot with a fully grown tree is clicked
function onGrownBerryPlotClicked (plotId) {
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericDialogue = document.getElementById('generic-dialogue');
  const optionsMenu = document.getElementById('options-menu');
  const genericText = document.getElementById('generic-text');
  const dialogueOptions = document.getElementById('dialogue-options');
  const treeState = plotContent[plotId];
  const { berry: berryYield, mutationBerry, perfectBerry } = getYield(plotId, treeState);

  // Prepare the text
  genericText.innerHTML = `The <span class="dialogue-item-name">${treeState.berry}</span> tree has grown ${berryYield} ${berryYield === 1 ? 'berry' : 'berries'}. ${mutationBerry ? `And a <span class="dialogue-item-name">${mutationBerry}</span> berry! ` : ''} ${perfectBerry ? 'Oh, and a perfect berry! ' : ''}Do you want to harvest ${berryYield === 1 && !mutationBerry && !perfectBerry ? 'it' : 'them'}?`;

  // Prepare the options
  removePreviousElementsByClassName('dialogue-option');
  ['Yes', 'No'].forEach((option) => {
    const optionBtn = document.createElement('button');
    optionBtn.innerText = option;
    optionBtn.className = 'dialogue-option';

    if (option === 'Yes') {
      optionBtn.id = 'yes-option';
      optionBtn.onclick = () => onActionTriggered(`harvesttree-${plotId}`);
    } else {
      optionBtn.id = 'cancel-option';
      optionBtn.onclick = () => onActionTriggered('closedialogue');
    }

    dialogueOptions.appendChild(optionBtn);
    uiState.focusedDialogueOption = 'yes-option';
    activateElements('dialogue-option', ['yes-option']);
  });

  // Remove any click listeners from the dialogue so it can't be closed without choosing
  genericDialogue.onclick = null;

  // Show the right dialogue containers
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';
  optionsMenu.className = 'options-menu';
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogueoptions';
}

// Handles the process of planting the berry selected in the inventory menu so it appears in the plot
function onPlantBerryClicked (berry, plotId) {
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericDialogue = document.getElementById('generic-dialogue');
  const genericText = document.getElementById('generic-text');

  // Deduct from inventory
  if (inventory.berries[berry] - 1 > 0) {
    inventory.berries[berry] = parseInt(inventory.berries[berry]) - 1;
  } else {
    delete inventory.berries[berry];
  }

  // Change plot state
  plotContent[plotId] = {
    berry,
    plantedAt: (new Date()).toISOString(),
  };

  // Update the encyclopedia
  updateEncyclopediaData(berry, 1, 0);

  // Hide inventory menu
  onShowInventoryMenuClicked(false);

  // Show dialogue to specify the action that happened
  genericText.innerHTML = `You planted a <span class="dialogue-item-name">${berry}</span> berry in the soft, loamy soil.`;

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  
  // Show the right dialogue containers
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';
  isMenuUILocked = false;
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';

  // Save the state
  saveGame();
}

// Handles the process of watering a berry tree
function onWaterTreeClicked (plotId) {
  const genericDialogue = document.getElementById('generic-dialogue');
  const optionsMenu = document.getElementById('options-menu');
  const genericText = document.getElementById('generic-text');

  // Update the plot state
  plotContent[plotId] = {
    ...plotContent[plotId],
    wateredAt: (new Date()).toISOString(),
    timesWatered: (plotContent[plotId].timesWatered || 0) + 1,
  };

  // The Water option was clicked, hide the options menu
  optionsMenu.className = 'closed';

  // Prepare the text
  genericText.innerHTML = "You watered it. The plant seems to be delighted.";

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';

  // Save the state
  saveGame();
}

// Handles the process of applying the mulch selected in the inventory menu
function onApplyMulchClicked (mulch, plotId) {
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericDialogue = document.getElementById('generic-dialogue');
  const genericText = document.getElementById('generic-text');
  const isValidMulchRarity = getIsValidMulchRarity(plotId, mulch);

  // Hide inventory menu
  onShowInventoryMenuClicked(false);

  if (isValidMulchRarity) {
    // Deduct from inventory
    if (inventory.mulches[mulch] - 1 > 0) {
      inventory.mulches[mulch] = parseInt(inventory.mulches[mulch] || 0) - 1;
    } else {
      delete inventory.mulches[mulch];
    }

    // Change plot state
    plotContent[plotId] = {
      ...plotContent[plotId],
      mulchedAt: (new Date()).toISOString(),
      mulchApplied: mulch,
    };
  }

  // Show dialogue to specify the action that happened
  genericText.innerHTML = isValidMulchRarity ?
    `You applied <span class="dialogue-item-name">${MULCHES[mulch].name}</span> mulch to the soil.` :
    `Your <span class="dialogue-item-name">${MULCHES[mulch].name}</span> mulch isn't rare enough for this berry, so applying it won't have any effect. You'll have to try a rarer one.`;

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  
  // Show the right dialogue containers
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';
  isMenuUILocked = false;
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';

  // Save the state
  saveGame();
}

// Handles the process of harvesting a berry tree
function onHarvestTreeClicked (plotId) {
  const genericDialogue = document.getElementById('generic-dialogue');
  const optionsMenu = document.getElementById('options-menu');
  const genericText = document.getElementById('generic-text');
  const treeState = plotContent[plotId];
  const { berry: berryYield, mutationBerry, perfectBerry } = getYield(plotId, treeState);

  // Update the inventory
  inventory.berries = {
    ...inventory.berries,
    [treeState.berry]: parseInt(([inventory.berries[treeState.berry] || 0] || 0)) + (berryYield || 0),
  };

  if (mutationBerry) {
    inventory.berries = {
      ...inventory.berries,
      [mutationBerry]: parseInt(([inventory.berries[mutationBerry] || 0] || 0)) + 1,
    };
  }

  if (perfectBerry) {
    inventory.berries = {
      ...inventory.berries,
      [perfectBerry]: parseInt(([inventory.berries[perfectBerry] || 0] || 0)) + 1,
    };
  }

  // Update the encyclopedia
  updateEncyclopediaData(treeState.berry, 0, berryYield);

  if (mutationBerry) {
    updateEncyclopediaData(mutationBerry, 0, 1);
  }

  // Empty the plot
  plotContent[plotId] = undefined;

  // The Harvest option was clicked, hide the options menu
  optionsMenu.className = 'closed';

  // Prepare the text
  genericText.innerHTML = `You harvested the ${berryYield === 1 && !mutationBerry && !perfectBerry ? 'berry' : 'berries'} from the <span class="dialogue-item-name">${treeState.berry}</span> tree. The soil is empty now.`;

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';

  // Save the state
  saveGame();
}

// Opens/Closes the inventory menu
function onShowInventoryMenuClicked (shouldShow, action, plotId) {
  const inventoryMenu = document.getElementById('inventory-menu');
  const berriesList = document.getElementById('berries-list');
  const mulchesList = document.getElementById('mulches-list');

  // Generate items in inventory
  removePreviousElementsByClassName('item');
  if (shouldShow) {
    removePreviousElementsByClassName('empty-list-text');
    fillInventoryList('berries', berriesList, plotId);
    fillInventoryList('mulches', mulchesList, plotId);
  }

  // Show inventory menu
  inventoryMenu.className = shouldShow ? 'overlay-menu' : 'overlay-menu closed';
  isGardenUILocked = shouldShow;
  uiState.openMenu = shouldShow ? 'inventory' : '';

  if (shouldShow) {
    switch (action) {
      case 'showberriesmenutoapply':
        updateVisibleInventoryList('inventory', 'berries');
        if (inventory.berries) {
          const firstPlant = Object.keys(inventory.berries)[0];
          updateVisibleItemDetails('inventory', firstPlant, 'berries');
        }
        toggleInventorySectionControls(false);
        currentInventorySection = 'berries';
        uiState.hasSections = false;
        break;
      case 'showmulchmenutoapply':
        updateVisibleInventoryList('inventory', 'mulches');
        if (inventory.mulches) {
          const firstApply = Object.keys(inventory.mulches)[0];
          updateVisibleItemDetails('inventory', firstApply, 'mulches');
        }
        toggleInventorySectionControls(false);
        currentInventorySection = 'mulches';
        uiState.hasSections = false;
        break;
      default:
        removePreviousElementsByClassName('item-menu'); // Bag menu has no actions
        updateVisibleInventoryList('inventory', 'berries');
        if (inventory.berries) {
          const firstItem = Object.keys(inventory.berries)[0];
          updateVisibleItemDetails('inventory', firstItem, 'berries');
        }
        toggleInventorySectionControls(true);
        currentInventorySection = 'berries';
        uiState.hasSections = true;
        break;
    }
  }
}

// Opens the submenu of an item within the inventory
function onInventoryItemClicked (shouldShow, itemName, itemType) {
  // If the inventory menu is visible, it should show the clicked item details
  if (shouldShow) {
    updateVisibleItemDetails('inventory', itemName, itemType);
  }

  // Show/hide the inventory menu only if the menu exists (planting, applying mulch)
  const itemMenu = document.getElementById(`item-menu-${itemName}`);
  if (itemMenu) {
    if (!shouldShow) {
      itemMenu.classList.add('closed');
    } else {
      itemMenu.classList.remove('closed');
    }
    isMenuUILocked = shouldShow;
    isGardenUILocked = shouldShow;
    uiState.openMenu = shouldShow ? 'inventorypopup' : 'inventory';
    uiState.focusedPopUpOption = shouldShow ? `${itemName}-accept-popup-option` : '';

    if (uiState.focusedPopUpOption) {
      activateElements('item-menu-btn', [uiState.focusedPopUpOption]);
    }
  }
}

// Controls the prev/next arrows
function onChangeSection (direction, mode, modeCondition) {
  const sections = 
    mode === 'inventory' ? INVENTORY_SECTIONS : 
    modeCondition === 'buy' && Boolean(flags.friendareasunlocked?.enabled) ? BUY_SECTIONS :
    SELL_SECTIONS;
  const currentInventorySectionIndex = sections.indexOf(currentInventorySection);

  if (direction === 'next') {
    const nextInventorySectionIndex = currentInventorySectionIndex + 1 <= sections.length - 1 ? currentInventorySectionIndex + 1 : 0;
    currentInventorySection = sections[nextInventorySectionIndex];
  } else {
    const prevInventorySectionIndex = currentInventorySectionIndex - 1 >= 0 ? currentInventorySectionIndex - 1 : sections.length - 1;
    currentInventorySection = sections[prevInventorySectionIndex];
  }

  // Refreshes the list contents
  updateVisibleInventoryList(mode, currentInventorySection);

  // Changes the item focused so it's the first one of the new list
  const visibleList = document.querySelectorAll('.items-list:not(.closed)').item(0);
  updateVisibleItemDetails(mode, visibleList?.firstChild?.id?.split('-').pop(), currentInventorySection);

  // If it's the Friend Areas section, it should show the See Pokémon button
  document.getElementById('shop-item-description-btn').style.display = currentInventorySection === 'friendareas' ? 'flex' : 'none'
}

// Opens/Closes the Encyclopedia menu
function onShowEncyclopediaMenuClicked (shouldShow) {
  const encyclopediaMenu = document.getElementById('encyclopedia-menu');

  if (shouldShow) {
    fillEncyclopediaList();

    // Show data of the first berry in the list
    onEncyclopediaItemClicked('cheri');
  }

  encyclopediaMenu.className = shouldShow ? 'overlay-menu' : 'overlay-menu closed';
  isGardenUILocked = shouldShow;
  uiState.openMenu = shouldShow ? 'encyclopedia' : '';
}

// Shows the data of the selected Encyclopedia item
function onEncyclopediaItemClicked (pageName) {
  const { 
    name,
    rarity,
    description,
    flavour,
    growth,
    minYield,
    maxYield,
    driesIn,
    likedByType,
    foundByType,
    mutatedFrom,
    isSpecial,
    spritesheet,
  } = BERRIES[pageName];

  const {
    harvested = 0,
    planted = 0,
    typesUnlocked = [],
  } = encyclopedia.berries[pageName] || {};

  const isLocked = !encyclopedia.berries[pageName];

  // Update active list item
  uiState.focusedListItem = `item-${pageName}`;
  activateElements('item', [`item-${pageName}`]);
  document.getElementById(`item-${pageName}`)?.scrollIntoView({
    block: 'center',
  });

  // Overview
  const selectedBerryImage = document.getElementById('selected-berry-image');
  selectedBerryImage.src = isLocked ? '/Lochan-web/nicheone/assets/common/icons/info.svg' : `/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/inventory-berries/${name.toLowerCase()}.webp`;
  selectedBerryImage.style.width = isLocked ? '75px' : '120px';
  selectedBerryImage.style.height = isLocked ? '75px' : 'auto';
  selectedBerryImage.style.filter = isLocked ? 'hue-rotate(20deg)' : 'hue-rotate(0)';

  const berryNameText = document.getElementById('berry-name-text');
  berryNameText.innerText = isLocked ? '???' : name;

  const berryRarityBadge = document.getElementById('berry-rarity-badge');
  const rarityText = RARITY_LEVELS[rarity - 1];
  berryRarityBadge.innerText = isLocked ? 'Unknown' : rarityText;
  berryRarityBadge.className = `rarity-badge ${!isLocked ? rarityText : 'common'}`

  const berryDescriptionText = document.getElementById('berry-description-text');
  berryDescriptionText.innerText = isLocked ? "You haven't found this berry yet. Try experimenting with different types of helpers or mixing berries." : description;

  const detailsContainer = document.getElementById('details');
  const lockedContainer = document.getElementById('locked');
  detailsContainer.className = isLocked ? 'bottom-container closed' : 'bottom-container';
  lockedContainer.className = !isLocked ? 'bottom-container closed' : 'bottom-container';

  if (!isLocked) {
    // Characteristics
    const flavourDetailsContainer = document.getElementById('flavour-details-container');
    removePreviousElementsByClassName('flavour-container');

    Object.entries(flavour).forEach(([meter, value]) => {
      const flavourContainer = document.createElement('div');
      flavourContainer.className = 'flavour-container';

      const flavourLabel = document.createElement('label');
      flavourLabel.className = 'flavour-label';
      flavourLabel.innerText = `${meter}:`;

      const flavourMeter = document.createElement('div');
      flavourMeter.className = `flavour-meter ${meter}`;

      const flavourMeterFill = document.createElement('div');
      flavourMeterFill.className = `flavour-meter-fill ${meter}`;
      flavourMeterFill.style.width = '1%';
      flavourMeterFill.title = value;
      setTimeout(() => {
        flavourMeterFill.style.width = `${((value * 100) / (meter !== 'smooth' ? MAX_FLAVOUR_VALUE : MAX_SMOOTH_VALUE)) || 1}%`;
      }, 100);

      flavourContainer.appendChild(flavourLabel);
      flavourMeter.appendChild(flavourMeterFill);
      flavourContainer.appendChild(flavourMeter);
      flavourDetailsContainer.appendChild(flavourContainer);
    });

    const likedByBadges = document.getElementById('likedby-badges');
    removePreviousElementsByClassName('likedby-badge');
    likedByType.forEach((type) => {
      const badgeImg = document.createElement('img');
      badgeImg.className = 'likedby-badge';
      badgeImg.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/type-badges/${type}.png`;
      badgeImg.alt = `${type} Pokémon`;
      likedByBadges.appendChild(badgeImg);
    });

    // Growth
    const stagesContainer = document.getElementById('stages-container');
    removePreviousElementsByClassName('stage-container');
    Object.entries(growth).forEach(([stage, time]) => {
      const stageContainer = document.createElement('div');
      stageContainer.className = 'stage-container';

      const stageSprite = document.createElement('div');
      stageSprite.className = 'stage-sprite';

      // Draw the static sprite for each stage
      const row = getTreeRow(stage, spritesheet);
      const col = getTreeCol(stage, spritesheet);
      const realX = (col * FRAME_WIDTH);
      const realY = (row * FRAME_HEIGHT) + 2;

      // Cut the spritesheet and place it in the UI
      stageSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/berry-trees.png)`;
      stageSprite.style.backgroundPositionY = `${-realY}px`;
      stageSprite.style.backgroundPositionX = `${-realX}px`;
      stageSprite.title = `Time to reach the ${stage} stage`;

      const stageTime = document.createElement('p');
      stageTime.innerHTML = planted >= 10 ? `${time}h` : UNKONWN_DATA_BADGE;

      stageContainer.appendChild(stageSprite);
      stageContainer.appendChild(stageTime);
      stagesContainer.appendChild(stageContainer);
    });

    const waterText = document.getElementById('water-text');
    waterText.innerHTML = planted >= 20 ? `${driesIn}h` : UNKONWN_DATA_BADGE;

    const yieldIcon = document.getElementById('yield-icon');
    const yieldText = document.getElementById('yield-text');
    yieldIcon.src = `/Lochan-web/nicheone/assets/shrines/pokemon/landing/berry-icons/${name}.png`;
    yieldText.innerHTML = planted >= 30 ? `${minYield}-${maxYield}` : UNKONWN_DATA_BADGE;

    const plantedText = document.getElementById('planted-text');
    plantedText.innerHTML = planted;

    const harvestedText = document.getElementById('harvested-text');
    harvestedText.innerHTML = harvested;

    const acquisitionMethods = document.getElementById('acquisition-methods');
    removePreviousElementsByClassName('acquisition-method');

    // Found by a Pokémon type
    if (foundByType) {
      const pokemonMethod = document.createElement('li');
      pokemonMethod.className = 'acquisition-method';

      const pokemonMethodContent = document.createElement('div');
      const pokemonMethodLabel = document.createElement('p');
      pokemonMethodLabel.innerText = 'Found by:';
      pokemonMethodContent.appendChild(pokemonMethodLabel);

      let numberOfLockedTypes = 0;
      badgesToShow = foundByType[0] === 'all' ? POKEMON_TYPES : foundByType;
      badgesToShow.forEach((type) => {
        if (typesUnlocked.includes(type)) {
          const typeBadge = document.createElement('img');
          typeBadge.alt = `${type} Pokémon`;
          typeBadge.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/type-badges/${type}.png`;
          pokemonMethodContent.appendChild(typeBadge);
        } else {
          numberOfLockedTypes++;
        }
      });

      if (numberOfLockedTypes > 0) {
        const lockedTypesBadge = document.createElement('span');
        lockedTypesBadge.className = 'unknown-data';
        lockedTypesBadge.innerText = `+${numberOfLockedTypes}`;
        pokemonMethodContent.appendChild(lockedTypesBadge);
      }

      pokemonMethod.appendChild(pokemonMethodContent);
      acquisitionMethods.appendChild(pokemonMethod);
    }
    
    // Mutation obtained from two berries
    if (mutatedFrom) {
      const mutationMethod = document.createElement('li');
      mutationMethod.className = 'acquisition-method';

      const mutationMethodContent = document.createElement('div');
      const mutationMethodLabel = document.createElement('p');
      mutationMethodLabel.innerText = 'By mixing:';
      mutationMethodContent.appendChild(mutationMethodLabel);

      mutatedFrom.forEach((berry, index) => {
        const berryIcon = document.createElement('img');
        berryIcon.alt = `${berry} berry`;
        berryIcon.title = `${berry} berry`;
        berryIcon.src = `/Lochan-web/nicheone/assets/shrines/pokemon/landing/berry-icons/${berry}.png`;
        mutationMethodContent.appendChild(berryIcon);

        if (index === 0) {
          const plusText = document.createElement('p');
          plusText.innerText = ' + ';
          mutationMethodContent.appendChild(plusText);
        }
      });

      mutationMethod.appendChild(mutationMethodContent);
      acquisitionMethods.appendChild(mutationMethod);
    }

    // Special berries
    if (isSpecial) {
      const specialMethod = document.createElement('li');
      specialMethod.className = 'acquisition-method';

      const specialMethodContent = document.createElement('div');
      const specialMethodLabel = document.createElement('p');
      specialMethodLabel.innerText = 'Received at a special event!';

      specialMethodContent.appendChild(specialMethodLabel);
      specialMethod.appendChild(specialMethodContent);
      acquisitionMethods.appendChild(specialMethod);
    }
  }
}

// Opens/Closes the Field Guide menu
function onShowFieldGuideMenuClicked (shouldShow) {
  const fieldGuideMenu = document.getElementById('field-guide-menu');

  if (shouldShow) {
    fillFieldGuideMenuList();

    // Show data of the first berry in the list
    onFieldGuideItemClicked('berrygarden');
  }

  fieldGuideMenu.className = shouldShow ? 'overlay-menu' : 'overlay-menu closed';
  isGardenUILocked = shouldShow;
  uiState.openMenu = shouldShow ? 'fieldguide' : '';
}

// Shows the data of the selected Field Guide item
function onFieldGuideItemClicked (pageName) {
  const guideImage = document.getElementById('guide-image');
  const guideInfo = document.getElementById('guide-info');

  // Update active list item
  uiState.focusedListItem = `item-${pageName}`;
  activateElements('item', [`item-${pageName}`]);
  document.getElementById(`item-${pageName}`)?.scrollIntoView({
    block: 'end',
  });

  // Show the guide image
  guideImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/field-guides/${pageName}.webp`

  // Show the guide text
  const { description } = FIELD_GUIDES[pageName];

  removePreviousElementsByClassName('guide-text');
  description.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'guide-text';
    p.innerHTML = text;
    guideInfo.appendChild(p);
  });
}

// Unlocks a guide for the Field Guide
function onGuideUnlocked (guide) {
  if (!fieldGuides[guide]) {
    fieldGuides = {
      ...fieldGuides,
      [guide]: {
        unlockedAt: (new Date()).toISOString(),
        isNew: true,
      }
    }
  }
}

// Opens/Closes the shop menu
function onShowShopMenuClicked (shouldShow) {
  // Show or hide the Katrina depending on game progress
  const isKatrinaThere = getEventName(SHOP) === 'friendareasunlockedgreeting' || Boolean(flags.friendareasunlocked?.enabled);
  document.getElementById('shopkeep-right').style.opacity = isKatrinaThere ? 1 : 0;
  document.getElementById('shop-generic-text').innerHTML = isKatrinaThere ? 'Welcome to our shop! How may we help you today?' : 'Welcome to our shop! How may I help you today?';

  // Open the shop
  const shopMenu = document.getElementById('shop-menu');
  shopMenu.className = shouldShow ? 'full-menu' : 'full-menu closed';
  uiState.openMenu = shouldShow ? 'shop' : '';

  // Handle music
  playStopMusic(true);
}

// Opens/Closes the buy/sell menus
function onShowBuySellMenuClicked (shouldShow, mode) {
  const eventName = getEventName(SHOP);
  const isInterceptedByEvent = 
    eventName === 'shoplockedgreeting' || 
    eventName === 'shopstilllocked' || 
    eventName === 'shopunlockedgreeting' ||
    eventName === 'friendareasunlockedgreeting';

  if (!isInterceptedByEvent) {
    const buySellMenu = document.getElementById('buy-sell-menu');
    const berriesList = document.getElementById('shop-berries-list');
    const mulchesList = document.getElementById('shop-mulches-list');
    const friendAreasList = document.getElementById('shop-friendareas-list');

    // Update mode title
    const shopModeText = document.getElementById('shop-mode');
    shopModeText.innerText = mode;

    // Generate items in inventory
    removePreviousElementsByClassName('item');
    if (shouldShow) {
      removePreviousElementsByClassName('empty-list-text');
      fillShopList(mode, 'berries', berriesList);
      fillShopList(mode, 'mulches', mulchesList);
      if (Boolean(flags.friendareasunlocked?.enabled)) {
        fillShopList(mode, 'friendareas', friendAreasList);
      }
      currentInventorySection = 'berries';
    }

    // Update the onClick event when changing the section so the sections are as expected (friendareas can't be sold)
    const prevSectionBtn = document.getElementById('shop-prev-section');
    const nextSectionBtn = document.getElementById('shop-next-section');
    const prevSectionBtnMobile = document.getElementById('shop-prev-section-mobile');
    const nextSectionBtnMobile = document.getElementById('shop-next-section-mobile');

    prevSectionBtn.onclick = () => onActionTriggered(`prevshopsection-${mode}`);
    nextSectionBtn.onclick = () => onActionTriggered(`nextshopsection-${mode}`);
    prevSectionBtnMobile.onclick = () => onActionTriggered(`prevshopsection-${mode}`);
    nextSectionBtnMobile.onclick = () => onActionTriggered(`nextshopsection-${mode}`);

    // Show the first list an highlight its first element
    updateVisibleInventoryList('shop', 'berries');
    if (mode === 'buy') {
      updateVisibleItemDetails('shop', 'oran', 'berries');
    } else {
      updateVisibleItemDetails('shop', Object.keys(inventory.berries)[0], 'berries');
    }

    // Show the money owned
    const moneyText = document.getElementById('shop-inventory-money');
    moneyText.innerHTML = `${inventory.money || 0}${COIN_IMG}`;

    // Show buy/sell menu
    buySellMenu.className = shouldShow ? 'buy-sell transparent-overlay-menu' : 'buy-sell transparent-overlay-menu closed';
    isGardenUILocked = shouldShow;
    uiState.openMenu = shouldShow ? 'buysell' : 'shop';
  } else {
    onActionTriggered('startdialogue-shop');
  }
}

// Opens the submenu of an item within the buy/sell menu
function onBuySellItemClicked (shouldShow, itemName, itemType) {
  // If the buy/sell menu is visible, it should show the clicked item details
  if (shouldShow) {
    updateVisibleItemDetails('shop', itemName, itemType);

    // Reset the amount configs
    document.getElementById(`${itemName}-amount-selected`).innerHTML = '1';
    const mode = document.getElementById('shop-mode').innerText.toLowerCase();
    const itemData =
      itemType === 'berries' ? BERRIES[itemName] :
      itemType === 'mulches' ? MULCHES[itemName] :
      FRIEND_AREAS[itemName];
    const itemPrice = itemData[`${mode}Price`];
    document.getElementById(`total-price-${itemName}`).innerHTML = `${itemPrice} ${COIN_IMG}`;
  }

  // Show/hide the item's submenu
  const itemMenu = document.getElementById(`item-menu-${itemName}`);
  if (itemMenu) {
    if (!shouldShow) {
      itemMenu.classList.add('closed');
    } else {
      itemMenu.classList.remove('closed');
    }
    isMenuUILocked = shouldShow;
    isGardenUILocked = shouldShow;
    uiState.openMenu = shouldShow ? 'buysellpopup' : 'buysell';
    uiState.focusedPopUpOption = shouldShow ? `${itemName}-accept-popup-option` : '';

    if (uiState.focusedPopUpOption) {
      activateElements('item-menu-btn', [uiState.focusedPopUpOption]);
    }
  }
}

// Buys an item if possible
function onBuyItemClicked (itemType, itemName) {
  // Get the amount to buy
  const selectedAmount = document.getElementById(`${itemName}-amount-selected`);
  const amount = parseInt(selectedAmount.innerText);

  // Check the player has enough money
  const itemPrice = 
    itemType === 'berries' ? BERRIES[itemName].buyPrice :
    itemType === 'mulches' ? MULCHES[itemName].buyPrice :
    FRIEND_AREAS[itemName].buyPrice;
  const money = parseInt(inventory.money);
  const cost = amount * itemPrice;

  if (money >= cost) {
    // Player has enough money, buy it
    inventory[itemType][itemName] = (parseInt(inventory[itemType][itemName] || 0)) + amount;
    inventory.money = parseInt(inventory.money || 0) - cost;

    // Update the money and amount owned visible in the UI
    const moneyText = document.getElementById('shop-inventory-money');
    moneyText.innerHTML = `${inventory.money || 0}${COIN_IMG}`;
    const amountOwnedText = document.getElementById('shop-inventory-amount');
    amountOwnedText.innerText = inventory[itemType]?.[itemName] || 0;

    // Update the encyclopedia if it's a berry, just in case it's new
    if (itemType === 'berries') {
      updateEncyclopediaData(itemName, 0, 0);
    }

    // Close item menu
    onBuySellItemClicked(false, itemName, itemType);

    // Update the Friend Areas owned if it's one, as they have their own state
    if (itemType === 'friendareas') {
      updateFriendAreas(itemName);
      document.getElementById(`item-${itemName}`).outerHTML = "";
      const visibleList = document.querySelectorAll('.items-list:not(.closed)').item(0);
      updateVisibleItemDetails('shop', visibleList?.firstChild?.id?.split('-').pop(), 'friendareas');
    }

    saveGame();
  } else {
    // Show message to tell the player they don't have the money
    onShowTransactionComment(true, 'Oh! It seems you don\'t have enough money.');

    // Close item menu
    onBuySellItemClicked(false, itemName, itemType);
  }
}

// Sells an item
function onSellItemClicked (itemType, itemName) {
  // Get the amount to sell
  const selectedAmount = document.getElementById(`${itemName}-amount-selected`);
  const amount = parseInt(selectedAmount.innerText);

  // Get the money earned
  const itemPrice = 
    itemType === 'berries' ? BERRIES[itemName].sellPrice :
    itemName === 'mulches' ? MULCHES[itemName].sellPrice :
    FRIEND_AREAS[itemName].buyPrice;
  const benefit = amount * itemPrice;

  // Deduct the items from the inventory and increase the money
  inventory[itemType][itemName] = (parseInt(inventory[itemType][itemName] || 0)) - amount;
  inventory.money = parseInt(inventory.money || 0) + benefit;

  // Update the money and amount owned visible in the UI
  const moneyText = document.getElementById('shop-inventory-money');
  moneyText.innerHTML = `${inventory.money || 0}${COIN_IMG}`;
  const amountOwnedText = document.getElementById('shop-inventory-amount');
  amountOwnedText.innerText = inventory[itemType]?.[itemName] || 0;

  // Close item menu
  onBuySellItemClicked(false, itemName, itemType);

  // If the final amount of the item is zero or undefined, remove the item from the list
  if (!inventory[itemType]?.[itemName]) {
    const itemRow = document.getElementById(`item-${itemName}`);
    itemRow.parentNode.removeChild(itemRow);
    delete inventory[itemType][itemName];
    const visibleList = document.querySelectorAll('.items-list:not(.closed)').item(0);
    updateVisibleItemDetails('shop', visibleList?.firstChild?.id?.split('-').pop(), itemType);
  }

  saveGame();
}

// Shows the given comment within the shop UI
function onShowTransactionComment (shouldShow, comment) {
  const transactionComment = document.getElementById('transaction-comment');
  const itemDescription = document.getElementById('shop-item-description-container');

  // Prepare the comment
  if (shouldShow) {
    const transactionText = document.getElementById('transaction-text');
    transactionText.innerText = comment;
    transactionComment.onclick = () => onShowTransactionComment(false);
  } else {
    transactionComment.onclick = null;
  }

  // Show the right content
  transactionComment.className = shouldShow ? 'dialogue' : 'dialogue closed';
  itemDescription.className = !shouldShow ? 'item-description-container' : 'item-description-container closed';
}

// Replaces the Friend Area description with the list of Pokémon that appear in it
function onShowFriendAreaPokemonClicked () {
  const friendAreaDescription = document.getElementById('shop-item-description');
  const seePokemonBtn = document.getElementById('shop-item-description-btn');
  const activeItem = document.querySelectorAll('.item.active').item(0);

  if (activeItem?.id) {
    const friendArea = activeItem.id.split('-')[1];
    const { description, pokemon } = FRIEND_AREAS[friendArea];

    if (seePokemonBtn.innerText === 'See Pokémon »') {
      friendAreaDescription.innerHTML = `Inhabitants: ${pokemon.map((p) => POKEMON[p].species).join(', ')}.`;
      seePokemonBtn.innerHTML = 'See description »';
    } else {
      friendAreaDescription.innerHTML = description;
      seePokemonBtn.innerHTML = 'See Pokémon »';
    }
  }
}

// Starts a new dialogue. It can also be called from an ending dialogue (e.g. option chose in previous dialogue)
function onStartDialogueClicked (triggerPokemon = DEFAULT_HELPER, dialogueId) {
  // Hide the options menu in case we came from choosing an option
  const optionsMenu = document.getElementById('options-menu');
  optionsMenu.className = 'closed';

  // Get dialogue to show
  const dialogue = getDialogue(triggerPokemon, dialogueId);

  // Get piece of dialogue to render  
  const dataToRender = Object.values(dialogue.roll)[currentDialogue.index || 0];
  const { expression, text, action, pokemon } = dataToRender;

  // Render the dialogue content
  const elementPrefix = uiState.openMenu === 'shop' ? 'shop-' : '';
  const dialogueImage = pokemon === 'helper' ? helperName : pokemon;
  const dialogueName = pokemon === 'helper' ? helperName : pokemon === 'kecleon_purple' ? 'katrina' : pokemon;
  const dialogueImageElement = document.getElementById(`${elementPrefix}dialogue-image`);
  dialogueImageElement.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${dialogueImage}/${expression}.png`;
  dialogueImageElement.alt = `${expression} expression`; 

  const pokemonText = document.getElementById(`${elementPrefix}pokemon-text`);
  pokemonText.innerHTML = `<span class="dialogue-pokemon-name">${dialogueName}:</span> ${text.replace("${parentBerry}", currentDialogue.parentBerry)}`;

  // Open the dialogue
  const dialogueContainer = document.getElementById(`${elementPrefix}dialogue-container`);
  dialogueContainer.className = '';

  const genericDialogue = document.getElementById(`${elementPrefix}generic-dialogue`);
  const pokemonDialogue = document.getElementById(`${elementPrefix}pokemon-dialogue`);
  genericDialogue.className = 'dialogue closed';
  pokemonDialogue.className = 'dialogue';

  // Add click listener to dialogue container based on the expected action
  if (!action.includes('dialogueoptions')) {
    pokemonDialogue.onclick = () => onActionTriggered(action);
  } else {
    onActionTriggered(action);
  }

  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';
}

// Shows the next piece of text within a dialogue.
function onNextDialogueClicked (dialogueId) {
  // Hide the options menu in case we came from choosing an option
  const optionsMenu = document.getElementById('options-menu');
  optionsMenu.className = 'closed';

  // Get current dialogue
  const dialogue = DIALOGUES[dialogueId];

  // Get piece of dialogue to render
  let currentDialogueIndex = currentDialogue.id === dialogueId ? currentDialogue.index + 1 : 0;
  currentDialogue = { id: dialogueId, index: currentDialogueIndex };
  const dataToRender = Object.values(dialogue.roll)[currentDialogueIndex];
  const { expression, text, action, pokemon } = dataToRender;

  // Render the dialogue content
  const elementPrefix = uiState.openMenu === 'shop' ? 'shop-' : '';
  const dialogueImage = pokemon === 'helper' ? helperName : pokemon;
  const dialogueName = pokemon === 'helper' ? helperName : pokemon === 'kecleon_purple' ? 'katrina' : pokemon;
  const dialogueImageElement = document.getElementById(`${elementPrefix}dialogue-image`);
  dialogueImageElement.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${dialogueImage}/${expression}.png`;
  dialogueImageElement.alt = `${expression} expression`; 

  const pokemonText = document.getElementById(`${elementPrefix}pokemon-text`);
  pokemonText.innerHTML = `<span class="dialogue-pokemon-name">${dialogueName}:</span> ${text}`;

  // Remove previous click listener on the dialogue container
  const pokemonDialogue = document.getElementById(`${elementPrefix}pokemon-dialogue`);

  // Add click listener to dialogue container based on the expected action
  if (!action.includes('dialogueoptions')) {
    pokemonDialogue.onclick = () => onActionTriggered(action);
  } else {
    onActionTriggered(action);
  }

  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';
}

// Finishes a dialogue entirely (i.e. NOT when an option is chosen) and updates flags if needed
function onEndDialogueClicked (dialogueId) {
  // Get current dialogue
  const dialogue = DIALOGUES[dialogueId];

  // Get dialogue data to update flags if necessary
  const dataToCheck = Object.values(dialogue.roll)[currentDialogue.index];
  const { secondaryActions } = dataToCheck;

  // Close the dialogue
  onCloseDialogueClicked();

  // If there are secondary action (e.g. giving a berry to the player), execute it
  if (secondaryActions) {
    secondaryActions.split(',').forEach((secondaryAction) => {
      onActionTriggered(secondaryAction);
    });
  }
}

// Activates the given flag
function onActivateFlag (activatedFlag) {
  flags = {
    ...flags, 
    [activatedFlag]: {
      enabled: true,
      enabledAt: (new Date()).toISOString(),
    },
  };
  saveGame();
}

// Handles options within a dialogue so the next action (usually another dialogue) takes place
function onDialogueOptionsClicked (dialogueId) {
  // Get current dialogue
  const dialogue = DIALOGUES[dialogueId];

  // Get options to render
  const dataToRender = Object.values(dialogue.roll)[currentDialogue.index];
  const { options } = dataToRender;

  // Render the options
  const optionsMenu = document.getElementById('options-menu');
  const dialogueOptions = document.getElementById('dialogue-options');

  removePreviousElementsByClassName('dialogue-option');
  Object.values(options).forEach((option, index) => {
    const optionBtn = document.createElement('button');
    optionBtn.id = index === Object.values(options).length - 1 ? 'cancel-option' : `${option.action}-option`; // TODO: it might not be action, there are no example dialogues anymore
    optionBtn.innerText = option.label;
    optionBtn.className = 'dialogue-option';
    optionBtn.onclick = () => onActionTriggered(option.action);
    dialogueOptions.appendChild(optionBtn);
  });

  // Remove any click listeners from the dialogue so it can't be closed without choosing
  const pokemonDialogue = document.getElementById('pokemon-dialogue');
  pokemonDialogue.onclick = null;
  optionsMenu.className = 'options-menu';
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogueoptions';
}

// Closes the dialogue box and everything inside it
function onCloseDialogueClicked () {
  const elementPrefix = uiState.openMenu === 'shop' ? 'shop-' : '';
  const dialogueContainer = document.getElementById(`${elementPrefix}dialogue-container`);
  const pokemonDialogue = document.getElementById(`${elementPrefix}pokemon-dialogue`);
  const genericDialogue = document.getElementById(`${elementPrefix}generic-dialogue`);
  const shopGenericText = document.getElementById('shop-generic-text');
  const optionsMenu = document.getElementById(`${elementPrefix}options-menu`);

  dialogueContainer.className = uiState.openMenu === 'shop' ? '' : 'closed';;
  pokemonDialogue.className = 'dialogue closed';
  genericDialogue.className = uiState.openMenu === 'shop' ? 'dialogue' : 'dialogue closed';
  shopGenericText.innerHTML = 'Welcome to our shop! How may we help you today?';
  optionsMenu.className = 'closed';

  uiState.openDialogueBox = '';
  isGardenUILocked = false;
  isMenuUILocked = false;
}

// Generates the daily random berry collected from the helper Pokémon
function onRandomHelperBerry () {
  const specialCaseType = getSpecialCaseHelperType();

  // Get random berry from the possible ones
  const helperType = specialCaseType || POKEMON[helperName].types[0];
  const helperBerries = Object.entries(BERRIES).filter(([_, berryData]) => {
    if (berryData.foundByType) {
      return berryData.foundByType.includes(helperType) || berryData.foundByType[0] === 'all';
    }
    
    return false;
  }).map(([berry, _]) => berry); // All berries that can be found by the type

  const berriesNotFoundYet = helperBerries.filter((berry) => {
    if (encyclopedia.berries[berry]) {
      const { typesUnlocked } = encyclopedia.berries[berry];
      return !typesUnlocked.includes(helperType);
    }

    return true;
  }); // Berries that haven't been found by the type

  let randomBerry;
  if (berriesNotFoundYet.length > 0) {
    // If there are new berries to be found, prioritize those
    randomBerry = berriesNotFoundYet[Math.floor(Math.random() * berriesNotFoundYet.length)];
  } else {
    // Otherwise, just pick a random one from the whole possible set
    randomBerry = helperBerries[Math.floor(Math.random() * helperBerries.length)];
  }

  // Update inventory
  inventory.berries = {
    ...inventory.berries,
    [randomBerry]: parseInt(([inventory.berries[randomBerry] || 0] || 0)) + 1,
  };

  // Update encyclopedia
  updateEncyclopediaData(randomBerry, 0, 1, helperType);

  // Show text to notify the player
  const genericDialogue = document.getElementById('generic-dialogue');
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericText = document.getElementById('generic-text');
  genericText.innerHTML = `You received a <span class="dialogue-item-name">${randomBerry}</span> berry from <span class="dialogue-pokemon-name">${POKEMON[helperName].species}</span>.`;
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  uiState.openDialogueBox = 'dialogue';
  isGardenUILocked = true;

  // Save state
  dialogues.dailyBerryPickedAt = (new Date()).toISOString();
  saveGame();
}

// Receives the first two Friend Areas after Katrina introduces them
function onReceiveFirstFriendAreas () {
  // Update Inventory
  inventory.friendareas = {
    ...inventory.friendareas,
    shallowbeach: 1,
    mistriseforest: 1,
  };

  // Update Friend Areas
  updateFriendAreas('shallowbeach');
  updateFriendAreas('mistriseforest');

  // Show text to notify the player
  const genericDialogue = document.getElementById('shop-generic-dialogue');
  const dialogueContainer = document.getElementById('shop-dialogue-container');
  const genericText = document.getElementById('shop-generic-text');
  genericText.innerHTML = `You received <span class="dialogue-item-name">Shallow Beach</span> and <span class="dialogue-item-name">Mist-Rise Forest</span> from <span class="dialogue-pokemon-name">Katrina</span>.`;
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  uiState.openDialogueBox = 'dialogue';

  // Save state
  saveGame();
}

// Receives Wild Plains after talking with Zigzagoon once Friend Areas are unlocked
function onReceiveWildPlains () {
  // Update Inventory
  inventory.friendareas = {
    ...inventory.friendareas,
    wildplains: 1,
  };

  // Update Friend Areas
  updateFriendAreas('wildplains');

  // Show text to notify the player
  const genericDialogue = document.getElementById('generic-dialogue');
  const dialogueContainer = document.getElementById('dialogue-container');
  const genericText = document.getElementById('generic-text');
  genericText.innerHTML = `You received <span class="dialogue-item-name">Wild Plains</span> from <span class="dialogue-pokemon-name">Zigzagoon</span>.`;
  dialogueContainer.className = '';
  genericDialogue.className = 'dialogue';

  // Add click listener so the dialogue closes when clicked
  genericDialogue.onclick = () => onActionTriggered('closedialogue');
  isGardenUILocked = true;
  uiState.openDialogueBox = 'dialogue';

  // Save state
  saveGame();
}

// Exports the saved data into a JSON file
function onExportSaveClicked () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const dataToDownload = {
    ...savedShrineState,
    berry_garden: {
      plotContent,
      inventory,
      flags,
      encyclopedia,
      fieldGuides,
      dialogues,
    },
  };

  const file = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dataToDownload, null, 2));
  const exportLink = document.createElement('a');
  exportLink.setAttribute('href', file);
  exportLink.setAttribute('download', `berry-garden-${(new Date()).toISOString()}.json`);
  exportLink.click();
}

// Imports the saved data from a JSON file
function onImportSaveClicked() {
  const importInput = document.getElementById('import-input');
  const file = importInput.files[0];

  new Response(file).json().then((json) => {
    const berryGardenState = json.berry_garden;
    const friendAreasState = json.friend_areas;

    if (berryGardenState || friendAreasState) {
      plotContent = berryGardenState?.plotContent || plotContent;
      inventory = berryGardenState?.inventory || inventory;
      flags = berryGardenState?.flags || flags;
      encyclopedia = berryGardenState?.encyclopedia || encyclopedia;
      fieldGuides = berryGardenState?.fieldGuides || fieldGuides;
      dialogues = berryGardenState?.dialogues || dialogues;
      friendAreas = friendAreasState || friendAreas;
      friendAreasModified = Boolean(friendAreasState);

      saveGame();
      location.reload();
    }
  }, () => {
    console.log('The file imported is not a JSON file.');
  })
}

// Removes all the HTML elements with a given classname. Useful for emptying menus before showing new options in them
function removePreviousElementsByClassName (classToRemove) {
  // Clear all the previously rendered pokémon
  var previousElements = document.getElementsByClassName(classToRemove);

  while (previousElements[0]) {
    previousElements[0].parentNode.removeChild(previousElements[0]);
  }
}

// Calculates if enough time has passed before allowing to water a tree again
function getCanWater (treeState) {
  if (!treeState.wateredAt) return true;

  const speciesData = BERRIES[treeState.berry];
  const wateredAt = new Date(treeState.wateredAt);
  const hoursElapsed = (Date.now() - wateredAt.getTime()) / (1000 * 60 * 60);

  return hoursElapsed >= speciesData.driesIn;
}

// Returns the plots adjacent to the given plotId
function getAdjacentPlots (plotId) {
  const [row, column] = plotId.split('_');

  // Get the adjacent columns
  const group = PLOT_GROUPS.find((g) => g.includes(column));
  const groupColumns = group.split('-');

  // Get the adjacent plot ids
  const adjacentPlotColumns = groupColumns.filter((c) => c !== column);
  return adjacentPlotColumns.map((c) => `${row}_${c}`);
}

// Returns the berries in the plots adjacent to the given plotId
function getAdjacentPlotBerries (plotId) {
  const adjacentPlotIds = getAdjacentPlots(plotId);

  // Get the berries in the adjacent plots
  return adjacentPlotIds.map((id) => plotContent[id]?.berry || '');
}

// Given a berry and its adjacent species, it return the mutation that can be obtained, if any
function getPotentialMutationBerry(berry, adjacentPlotBerries) {
  let mutationBerry;

  Object.entries(BERRIES).forEach(([berryChecked, berryData]) => {
    if (berryData.mutatedFrom) {
      const firstBerry = berryData.mutatedFrom[0];
      const secondBerry = berryData.mutatedFrom[1];
      const hasFirstBerry = berry === firstBerry || adjacentPlotBerries.includes(firstBerry);
      const hasSecondBerry = berry === secondBerry || adjacentPlotBerries.includes(secondBerry);

      // Both berries need to be there, and one of them has to be the one we're collecting
      if (hasFirstBerry && hasSecondBerry && (berry === firstBerry || berry === secondBerry)) {
        mutationBerry = berryChecked;
      }
    }
  });

  return mutationBerry || '';
}

// Calculates how many berries will be harvested from a fully grown tree
function getYield (plotId, treeState) {
  // Get relevant state data
  const { 
    berry, 
    plantedAt: plantedAtString, 
    mulchApplied, 
    timesWatered, 
    wasCalculated, 
    previouslyCalculatedMutationBerry,
    hasMutationBerry, 
    hasPerfectBerry,
  } = treeState;

  // Get berry data
  const { minYield, maxYield, growth, rarity } = BERRIES[berry];

  // Calculate if berries have dropped due to excessive waiting (twice the growth time or two days for short-time berries)
  const plantedAt = new Date(plantedAtString);
  const hoursElapsedSincePlanting = (Date.now() - plantedAt.getTime()) / (1000 * 60 * 60);

  if (mulchApplied !== 'sticky' && hoursElapsedSincePlanting > (Math.max(growth.berries, 24) * 2)) {
    return {
      berry: 1,
    };
  }

  const yield = {
    berry: minYield,
  };

  // Calculate mutations
  const adjacentPlotBerries = getAdjacentPlotBerries(plotId);
  const potentialMutationBerry = previouslyCalculatedMutationBerry || getPotentialMutationBerry(berry, adjacentPlotBerries);

  if (wasCalculated) {
    if (hasMutationBerry) {
      yield.mutationBerry = potentialMutationBerry;
    }
  } else {
    if (potentialMutationBerry) {
      if (!previouslyCalculatedMutationBerry) {
        plotContent[plotId].previouslyCalculatedMutationBerry = potentialMutationBerry;

        getAdjacentPlots(plotId).forEach((adPlotId) => {
          // Only update the state if the plot has something planted
          if (plotContent[adPlotId]) {
            // The mutation can only happen if the plot has a berry that is one of the two needed for said mutation
            if (BERRIES[potentialMutationBerry].mutatedFrom.find((parentBerry) => parentBerry === plotContent[adPlotId].berry))
            plotContent[adPlotId].previouslyCalculatedMutationBerry = potentialMutationBerry;
          }
        });
      }

      let mutationChance = BASE_MUTATION_CHANCE;

      if (mulchApplied && MULCH_EFFECTS[mulchApplied].mutation !== undefined) {
        mutationChance = mutationChance * MULCH_EFFECTS[mulchApplied].mutation;
      }

      const hasMutation = Math.random() < mutationChance;

      if (hasMutation) {
        yield.mutationBerry = potentialMutationBerry;
        plotContent[plotId].hasMutationBerry = true;
        onGuideUnlocked('mutations');
      }
    }
  }

  // Calculate perfect berries
  if (wasCalculated) {
    if (hasPerfectBerry) {
      yield.perfectBerry = `perfect-${berry}`;
    }
  } else {
    let perfectBerryChance = BASE_PERFECT_CHANCE + (timesWatered * BASE_PERFECT_CHANCE);

    if (mulchApplied && MULCH_EFFECTS[mulchApplied].perfect !== undefined) {
      perfectBerryChance = perfectBerryChance * MULCH_EFFECTS[mulchApplied].perfect;
    }


    // Commented until perfect berries are fully implemented and tested
    /*
    const hasPerfect = Math.random() < perfectBerryChance;
    if (hasPerfect) {
      yield.perfectBerry = `perfect-${berry}`;
      plotContent[plotId].hasPerfectBerry = true;
      onGuideUnlocked('perfectberries');
    }
    */
  }

  // Calculate yield of the main berry
  if (timesWatered > 0) {
    yield.berry = yield.berry + (maxYield * WATER_YIELD_EFFECT);
  }

  if (mulchApplied && MULCH_EFFECTS[mulchApplied].isMaxYield && MULCH_EFFECTS[mulchApplied].rarity >= rarity ) {
    yield.berry = yield.berry + (maxYield - minYield - (maxYield * WATER_YIELD_EFFECT));
  }

  // Mark that the yield has already been calculated for the plot so it's not recalculated
  plotContent[plotId].wasCalculated = true;
  saveGame();

  return yield;
}

// Prepares the entries of the Encyclopedia
function fillEncyclopediaList () {
  const berriesList = document.getElementById('encyclopedia-berries-list');
  removePreviousElementsByClassName('item');

  Object.keys(BERRIES).forEach((berry, index) => {
    // Get the data previously stored to show the berry name or not based on unlocked status
    const dataUnlocked = encyclopedia.berries[berry];
    const berryNumber = `${(index + 1).toString().padStart(2, "0")}.`;

    const itemContainer = document.createElement('div');
    itemContainer.id = `item-${berry}`;
    itemContainer.className = 'item';

    // Border to show what's focused
    const itemBorder = document.createElement('div');
    itemBorder.className = 'item-border';

    // Button for the berry entry
    const itemDetails = document.createElement('div');
    itemDetails.className = !dataUnlocked ? 'item-details locked' : 'item-details';
    itemDetails.role = 'button';
    itemDetails.tabIndex = 0;
    itemDetails.onclick = () => onActionTriggered(`encyclopediaitemclicked-${berry}`);

    const itemNumberSpan = document.createElement('span');
    itemNumberSpan.innerHTML = berryNumber;
    itemNumberSpan.style.textTransform = 'capitalize';
    itemNumberSpan.style.minWidth = '28px';
    itemDetails.appendChild(itemNumberSpan);

    const itemNameSpan = document.createElement('span');
    itemNameSpan.innerHTML = !dataUnlocked ? '???' : berry;
    itemNameSpan.style.textTransform = 'capitalize';
    itemDetails.appendChild(itemNameSpan);

    // Append everything to the list
    itemContainer.appendChild(itemDetails);
    itemContainer.appendChild(itemBorder);
    berriesList.appendChild(itemContainer);
  });
}

// Prepares the entries of the FieldGuide
function fillFieldGuideMenuList () {
  const guidesList = document.getElementById('guides-list');

  removePreviousElementsByClassName('item');

  Object.entries(FIELD_GUIDES).forEach(([guide, guideData]) => {
    // Get the data previously stored
    const isUnlocked = !!fieldGuides[guide];

    // Only create the button if there's data unlocked
    if (isUnlocked) {
      const itemContainer = document.createElement('div');
      itemContainer.id = `item-${guide}`;
      itemContainer.className = 'item';

      // Border to show what's focused
      const itemBorder = document.createElement('div');
      itemBorder.className = 'item-border';

      // Button for the field guide entry
      const itemDetails = document.createElement('div');
      itemDetails.className = 'item-details';
      itemDetails.role = 'button';
      itemDetails.tabIndex = 0;
      itemDetails.onclick = () => onActionTriggered(`fieldguideitemclicked-${guide}`);

      const itemNameSpan = document.createElement('span');
      itemNameSpan.innerHTML = guideData.name;
      itemNameSpan.style.textTransform = 'capitalize';
      itemDetails.appendChild(itemNameSpan);

      // Append everything to the list
      itemContainer.appendChild(itemDetails);
      itemContainer.appendChild(itemBorder);
      guidesList.appendChild(itemContainer);
    }
  });
}

// Prepares the items inside the different sections of the inventory
function fillInventoryList (itemType, listElement, plotId) {
  const inventoryLength = Object.entries(inventory[itemType]).length;

  if (inventoryLength > 0) {
    Object.entries(inventory[itemType]).forEach(([itemName, amount], index) => {
      const isMenuAbove = inventoryLength >= 7 && inventoryLength - index < 4;
      const itemContainer = document.createElement('div');
      itemContainer.id = `item-${itemName}`;
      itemContainer.className = 'item';

      const itemBorder = document.createElement('div');
      itemBorder.className = 'item-border';

      const itemDetails = document.createElement('div');
      itemDetails.className = 'item-details';
      itemDetails.role = 'button';
      itemDetails.tabIndex = 0;
      itemDetails.onclick = () => onActionTriggered(`inventoryitemclicked-${itemType}-${itemName}`);

      // Name
      const itemNameSpan = document.createElement('span');
      const uiItemName = 
        itemType === 'berries' ? itemName :
        itemType === 'mulches' ? MULCHES[itemName].name :
        FRIEND_AREAS[itemName].name

      itemNameSpan.innerText = uiItemName;
      itemNameSpan.style.textTransform = 'capitalize';
      itemDetails.appendChild(itemNameSpan);

      // Amount owned
      const itemAmountSpan = document.createElement('span');
      itemAmountSpan.innerHTML = `x${amount}`;
      itemDetails.appendChild(itemAmountSpan);
      itemContainer.appendChild(itemDetails);

      const itemMenu = document.createElement('div');
      itemMenu.id = `item-menu-${itemName}`;
      itemMenu.className = !isMenuAbove ? 'item-menu closed' : 'item-menu above closed';

      // Create the controls
      switch (itemType) {
        case 'berries':
          ['Plant', 'Cancel'].forEach((option) => {
            const itemMenuBtn = document.createElement('button');
            itemMenuBtn.innerText = option;
            itemMenuBtn.className = 'item-menu-btn';

            if (option === 'Plant') {
              itemMenuBtn.id = `${itemName}-accept-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`plantberry-${itemName}-${plotId}`);
            } else {
              itemMenuBtn.id = `${itemName}-cancel-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`closeitemmenu-${itemName}`);
            }
            itemMenu.appendChild(itemMenuBtn);
          });
          break;
        case 'mulches':
          ['Apply', 'Cancel'].forEach((option) => {
            const itemMenuBtn = document.createElement('button');
            itemMenuBtn.innerText = option;
            itemMenuBtn.className = 'item-menu-btn';

            if (option === 'Apply') {
              itemMenuBtn.id = `${itemName}-accept-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`applymulch-${itemName}-${plotId}`);
            } else {
              itemMenuBtn.id = `${itemName}-cancel-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`closeitemmenu-${itemName}`);
            }
            itemMenu.appendChild(itemMenuBtn);
          });
          break;
      }

      itemContainer.appendChild(itemMenu);
      itemContainer.appendChild(itemBorder);
      listElement.appendChild(itemContainer);
    });
  } else {
    const emptyListText = document.createElement('p');
    emptyListText.innerHTML = itemType === 'friendareas' ? "You should go to the Friend Areas map to see them. Can't possible have them inside a bag!" : "There's nothing in here!";
    emptyListText.className = 'empty-list-text';
    listElement.appendChild(emptyListText);
  }
}

// Prepares the items inside the different sections of the shop
function fillShopList (menu, itemType, listElement) {
  const shopItems = getShopItems(menu, itemType);
  const shopListLength = Object.entries(shopItems).length;

  if (shopListLength > 0) {
    Object.entries(shopItems).forEach(([itemName, amount], index) => {
      const isMenuAbove = shopListLength >= 7 && shopListLength - index < 4;
      const itemContainer = document.createElement('div');
      itemContainer.id = `item-${itemName}`;
      itemContainer.className = 'item';

      const itemBorder = document.createElement('div');
      itemBorder.className = 'item-border';

      const itemDetails = document.createElement('div');
      itemDetails.className = 'item-details';
      itemDetails.role = 'button';
      itemDetails.tabIndex = 0;
      itemDetails.onclick = () => onActionTriggered(`${menu}itemclicked-${itemType}-${itemName}`);

      // Name
      const itemNameSpan = document.createElement('span');
      const uiItemName = 
        itemType === 'berries' ? itemName :
        itemType === 'mulches' ? MULCHES[itemName].name :
        FRIEND_AREAS[itemName].name

      itemNameSpan.innerText = uiItemName;
      itemNameSpan.style.textTransform = 'capitalize';
      itemDetails.appendChild(itemNameSpan);

      // Price
      const itemAmountSpan = document.createElement('span');
      itemAmountSpan.innerHTML = `${amount}${COIN_IMG}`;
      itemDetails.appendChild(itemAmountSpan);
      itemContainer.appendChild(itemDetails);

      const itemMenu = document.createElement('div');
      itemMenu.id = `item-menu-${itemName}`;
      itemMenu.className = !isMenuAbove ? 'item-menu closed' : 'item-menu above closed';
      
      // Wrapper menu to place the amount information on the left and the controls on the right
      const shopMenuWrapper = document.createElement('div');
      shopMenuWrapper.className = 'menu-wrapper';

      const shopMenuWrapperLeft = document.createElement('div');
      shopMenuWrapperLeft.className = 'menu-wrapper-section';
      const shopMenuWrapperRight = document.createElement('div');
      shopMenuWrapperRight.className = 'menu-wrapper-section';

      // Create the total price text
      const totalPrice = document.createElement('p');
      const itemData =
        itemType === 'berries' ? BERRIES[itemName] :
        itemType === 'mulches' ? MULCHES[itemName] :
        FRIEND_AREAS[itemName];
      totalPrice.innerHTML = `${itemData[`${menu}Price`]}${COIN_IMG}`;
      totalPrice.id = `total-price-${itemName}`;

      // Create the amount handler
      const amountWrapper = document.createElement('div');
      amountWrapper.className = 'amount-wrapper';

      // Decrease button
      if (itemType !== 'friendareas') {
        const decreaseButton = document.createElement('button');
        decreaseButton.id = `${itemName}-decrease-btn`;
        decreaseButton.className = 'amount-btn';
        decreaseButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="8" cy="8" r="6.5" />
          <line x1="4.5" y1="8" x2="11.5" y2="8" />
        </svg>
        `;
        decreaseButton.onclick = () => onActionTriggered(`decreaseamount-${itemType}-${itemName}`);
        amountWrapper.appendChild(decreaseButton);
      }

      // Amount label
      const amountLabel = document.createElement('p');
      amountLabel.id = `${itemName}-amount-selected`;
      amountLabel.className = 'selected-amount';
      amountLabel.innerHTML = '1';
      amountWrapper.appendChild(amountLabel);

      // Increase button
      if (itemType !== 'friendareas') {
        const increaseButton = document.createElement('button');
        increaseButton.id = `${itemName}-increase-btn`;
        increaseButton.className = 'amount-btn';
        increaseButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="8" cy="8" r="6.5" />
          <line x1="8" y1="4.5" x2="8" y2="11.5" />
          <line x1="4.5" y1="8" x2="11.5" y2="8" />
        </svg>
        `;
        increaseButton.onclick = () => onActionTriggered(`increaseamount-${itemType}-${itemName}`);
        amountWrapper.appendChild(increaseButton);
      }

      // Append the input and total price to the left side of the menu
      shopMenuWrapperLeft.appendChild(amountWrapper);
      shopMenuWrapperLeft.appendChild(totalPrice);

      // Create controls
      switch (menu) {
        case 'buy':
          ['Buy', 'Cancel'].forEach((option) => {
            const itemMenuBtn = document.createElement('button');
            itemMenuBtn.className = 'item-menu-btn';
            itemMenuBtn.innerText = option;

            if (option === 'Buy') {
              itemMenuBtn.id = `${itemName}-accept-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`buy-${itemType}-${itemName}`);
            } else {
              itemMenuBtn.id = `${itemName}-cancel-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`closebuysellitemmenu-${itemType}-${itemName}`);
            }
            shopMenuWrapperRight.appendChild(itemMenuBtn);
          });
          break;
        case 'sell':
          const sellOptions = itemType !== 'friendareas' ? ['Sell', 'Cancel'] : ['Cancel'];
          sellOptions.forEach((option) => {
            const itemMenuBtn = document.createElement('button');
            itemMenuBtn.className = 'item-menu-btn';
            itemMenuBtn.innerText = option;

            if (option === 'Sell') {
              itemMenuBtn.id = `${itemName}-accept-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`sell-${itemType}-${itemName}`);
            } else {
              itemMenuBtn.id = `${itemName}-cancel-popup-option`;
              itemMenuBtn.onclick = () => onActionTriggered(`closebuysellitemmenu-${itemType}-${itemName}`);
            }
            shopMenuWrapperRight.appendChild(itemMenuBtn);
          });
          break;
      }

      // Append a divider, the controls on the right and the whole thing inside the menu
      const verticalDivider = document.createElement('div');
      verticalDivider.className = 'vertical-divider';

      shopMenuWrapper.appendChild(shopMenuWrapperLeft);
      shopMenuWrapper.appendChild(verticalDivider);
      shopMenuWrapper.appendChild(shopMenuWrapperRight);
      itemMenu.appendChild(shopMenuWrapper);

      itemContainer.appendChild(itemMenu);
      itemContainer.appendChild(itemBorder);
      listElement.appendChild(itemContainer);
    });
  } else {
    const emptyListText = document.createElement('p');
    emptyListText.innerHTML = itemType === 'friendareas' ? "Sorry! You can't sell Friend Areas. What if someone is already living in them?" : "There's nothing in here!";
    emptyListText.className = 'empty-list-text';
    listElement.appendChild(emptyListText);
  }
}

// Increase the amount to buy or sell
function onIncreaseAmount (itemType, itemName) {
  const amountSelected = document.getElementById(`${itemName}-amount-selected`);
  const mode = document.getElementById('shop-mode').innerText.toLowerCase();
  const itemData =
    itemType === 'berries' ? BERRIES[itemName] :
    itemType === 'mulches' ? MULCHES[itemName] :
    FRIEND_AREAS[itemName];
  const itemPrice = itemData[`${mode}Price`];

  const currentAmount = parseInt(amountSelected.innerText);
  const newAmount = currentAmount + 1;
  const newAmountPrice = newAmount * itemPrice;
  
  const canBuy = mode === 'buy' && newAmountPrice <= inventory.money;
  const canSell = mode === 'sell' && newAmount <= inventory[itemType][itemName];

  // Update the amount and its price
  if (canBuy || canSell) {
    const totalPriceText = document.getElementById(`total-price-${itemName}`);
    amountSelected.innerHTML = newAmount;
    totalPriceText.innerHTML = `${newAmount * itemPrice} ${COIN_IMG}`;
  }
}

// Increase the amount to buy or sell
function onDecreaseAmount (itemType, itemName) {
    const totalPriceText = document.getElementById(`total-price-${itemName}`);
  const amountSelected = document.getElementById(`${itemName}-amount-selected`);
  const mode = document.getElementById('shop-mode').innerText.toLowerCase();
  const itemData =
    itemType === 'berries' ? BERRIES[itemName] :
    itemType === 'mulches' ? MULCHES[itemName] :
    FRIEND_AREAS[itemName];
  const itemPrice = itemData[`${mode}Price`];

  const currentAmount = parseInt(amountSelected.innerText);
  const newAmount = currentAmount > 1 ? currentAmount - 1 : 1;

  amountSelected.innerHTML = newAmount;
  totalPriceText.innerHTML = `${newAmount * itemPrice} ${COIN_IMG}`;
}

// Calculates which items should be available in the shop based on the player's progression
function getShopItems (menu, itemType) {
  switch (itemType) {
    case 'berries':
      const shopBerries = {};
      
      if (menu === 'buy') {
        shopBerries.oran = BERRIES.oran.buyPrice;
        shopBerries.persim = BERRIES.persim.buyPrice;

        Object.keys(encyclopedia.berries).forEach((berry) => {
          shopBerries[berry] = BERRIES[berry].buyPrice;
        });
      } else {
        Object.keys(inventory.berries).forEach((berry) => {
          shopBerries[berry] = BERRIES[berry].sellPrice;
        });
      }
      return shopBerries;
    case 'mulches':
      const shopMulches = {};

      if (menu === 'buy') {
        const hasMutation = hasMutationBerry();
        const highestRarity = getHighestBerryRarity();

        Object.entries(MULCHES).forEach(([mulch, mulchData]) => {
          // Mulches related to perfect berries are hidden for now
          if (mulch === 'damp' || mulch === 'vital') {
            return;
          }

          // Miracle mulch is only available after obtaining at least one mutation berry
          if (mulch === 'miracle' && !hasMutation) {
            return;
          }

          if (mulchData.rarity) {
            // Rarity-based mulches are unlocked when a berry of the same level is unlocked
            if (highestRarity >= mulchData.rarity) {
              shopMulches[mulch] = mulchData.buyPrice;
            } else {
              return;
            }
          } else {
            // The remaining mulches have no special conditions
            shopMulches[mulch] = mulchData.buyPrice;
          }
        });
      } else {
        Object.keys(inventory.mulches).forEach((mulch) => {
          shopMulches[mulch] = MULCHES[mulch].sellPrice;
        });
      }

      return shopMulches;
    case 'friendareas':
      const sortableFriendAreas = [];
      const shopFriendAreas = {};

      // Get the Friend Areas that can be purchased
      if (menu === 'buy') {
        Object.entries(FRIEND_AREAS).forEach(([friendArea, friendAreaData]) => {
          if (!inventory.friendareas[friendArea] && friendAreaData.canPurchase) {
            sortableFriendAreas.push([friendArea, friendAreaData.buyPrice]);
          }
        });

        // Sort the array of areas by price
        sortableFriendAreas.sort((area1, area2) => {
            return area1[1] - area2[1];
        });

        // Turn the array into an object to match other item types
        sortableFriendAreas.forEach(([friendArea, price]) => {
          shopFriendAreas[friendArea] = price;
        });
      }

      return shopFriendAreas;
  }
}

// Shows/hides the arrows to change the inventory section. This allows locking them for certain actions such as planting or mulching
function toggleInventorySectionControls (shouldShow) {
  document.getElementById('prev-section').className = shouldShow ? 'section-btn' : 'section-btn closed';
  document.getElementById('prev-section-mobile').className = shouldShow ? 'section-btn' : 'section-btn closed';
  document.getElementById('next-section').className = shouldShow ? 'section-btn' : 'section-btn closed';
  document.getElementById('next-section-mobile').className = shouldShow ? 'section-btn' : 'section-btn closed';
}

// Shows the right list of items based on the selected section of the inventory
function updateVisibleInventoryList (menu, itemType) {
  const itemsLists = document.getElementsByClassName('items-list');
  const currentSection = document.getElementById(`${menu === 'shop' ? 'shop-' : ''}current-section`);
  const currentSectionMobile = document.getElementById(`${menu === 'shop' ? 'shop-' : ''}current-section-mobile`);

  // Show the right list
  for (var index = 0; index < itemsLists.length; index++) {
    if (itemsLists[index].id === `${menu === 'shop' ? 'shop-' : ''}${itemType}-list`) {
      itemsLists[index].className = 'items-list';
    } else {
      itemsLists[index].className = 'items-list closed';
    }
  }
      
  // Update the section in the UI
  currentSection.innerText = itemType === 'friendareas' ? 'Friend Areas' : itemType;
  if (currentSectionMobile) {
    currentSectionMobile.innerText = itemType === 'friendareas' ? 'Friend Areas' : itemType;
  }
}

// Shows the right section name, item image and item description based on what was clicked inside the inventory
function updateVisibleItemDetails (menu, itemName, itemType) {
  const itemImage = document.getElementById(`${menu === 'shop' ? 'shop-' : ''}item-image`);
  const itemDescription = document.getElementById(`${menu === 'shop' ? 'shop-' : ''}item-description`);

  if (itemName) {
    // Update container class to show border
    activateElements('item', [`item-${itemName}`]);
    document.getElementById(`item-${itemName}`)?.scrollIntoView({
      block: 'center',
    });
    uiState.focusedListItem = `item-${itemName}`;
    uiState.focusedListSection = itemType;

    // Update image
    itemImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/inventory-${itemType}/${itemName}.webp`;
    itemImage.className = itemType === 'friendareas' ? 'item-image friend-area' : 'item-image regular';

    // Update description
    switch (itemType) {
      case 'berries':
        document.getElementById('shop-item-description-btn').style.display = 'none';
        itemDescription.innerText = BERRIES[itemName].description;
        break;
      case 'mulches':
        document.getElementById('shop-item-description-btn').style.display = 'none';
        itemDescription.innerText = MULCHES[itemName].description;
        break;
      case 'friendareas':
        document.getElementById('shop-item-description-btn').innerHTML = 'See Pokémon »';
        itemDescription.innerText = FRIEND_AREAS[itemName].description;
        break;
    }

    // Update amount owned if shopping and hide any potential comments from previous transactions
    if (menu === 'shop') {
      const amountOwned = document.getElementById('shop-inventory-amount');
      amountOwned.innerText = inventory[itemType]?.[itemName] || 0;
      onShowTransactionComment(false);
    }
  } else {
    itemDescription.innerHTML = 'No description available.';
    itemImage.className = 'no-item-image';
    itemImage.src = '/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/zigzagoon/empty-bag.png';
  }
}

// Updates the encyclopedia data based on the event that triggered the update
function updateEncyclopediaData (berry, planted, harvested, newType) {
  const isTutorialTree = TUTORIAL_TREES.includes(berry);
  const isNew = !encyclopedia.berries[berry];

  if (isNew) {
    encyclopedia.berries[berry] = {
      isNew,
      obtainedAt: (new Date()).toISOString(),
      planted: 0,
      harvested: 0,
      typesUnlocked: isTutorialTree ? ['normal'] : [],
    };
  }

  encyclopedia.berries[berry].planted = parseInt(encyclopedia.berries[berry].planted) + parseInt(planted || 0);
  encyclopedia.berries[berry].harvested = parseInt(encyclopedia.berries[berry].harvested) + parseInt(harvested || 0);

  if (newType) {
    encyclopedia.berries[berry].typesUnlocked = [...encyclopedia.berries[berry].typesUnlocked, newType];
  }

  saveGame();
}

// Updates the Friend Areas' state so they can later be used for managing Pokémon in their page
function updateFriendAreas (friendArea) {
  // Refresh the Friend Areas before updating them to ensure it doesn't overwrite Pokémon from another open tab
  if (!friendAreasModified) {
    refreshFriendAreas();
    friendAreasModified = true;
  }

  // Only one area per type can be bought for now, so it's fine to always initialize the first expansion
  friendAreas[friendArea] = {
    expansion_0: {
      name: FRIEND_AREAS[friendArea].name,
      pokemon: {},
      isNew: true,
      unlockedAt: (new Date()).toISOString(),
    },
  }
}

// Calculates the time needed to reach a growth stage taking into account the use of a mulch
function getMulchedStageTime (growthTime, hoursElapsedUntilMulching, timeMultiplier) {
  // The stage has already passed, no reason to consider the mulch
  if (growthTime <= hoursElapsedUntilMulching) {
    return growthTime;
  }

  // The stage hasn't passed, consider the mulch
  return (hoursElapsedUntilMulching + ((growthTime - hoursElapsedUntilMulching) * timeMultiplier));
};

// Calculates the growth stage of a given tree
function getTreeStage(treeState) {
  // Berry data
  const { growth, rarity } = BERRIES[treeState.berry];

  // Mulch data
  const mulchEffect = MULCH_EFFECTS[treeState.mulchApplied]; // Effect data
  const hasEffect = mulchEffect?.rarity === undefined || mulchEffect.rarity >= rarity; // Whether it will affect the growth or not
  const timeMultiplier = hasEffect && mulchEffect?.time ? mulchEffect.time : 1; // By how much it will affect

  // Basic time calculations
  const plantedAt = new Date(treeState.plantedAt);
  const hoursElapsedSincePlanting = (Date.now() - plantedAt.getTime()) / (1000 * 60 * 60);

  // Calculate the stage when no mulch is used or it has no time effect
  if (!hasEffect || !mulchEffect?.time) {
    if (hoursElapsedSincePlanting < growth.sprouted) {
      return 'planted';
    }

    if (hoursElapsedSincePlanting < growth.taller) {
      return 'sprouted';
    }

    if (hoursElapsedSincePlanting < growth.flowering) {
      return 'taller';
    }

    if (hoursElapsedSincePlanting < growth.berries) {
      return 'flowering';
    }

    return 'berries';
  }

  // Mulch time calculations
  const mulchedAt = new Date(treeState.mulchedAt);
  const hoursElapsedUntilMulching = (mulchedAt.getTime() - plantedAt.getTime()) / (1000 * 60 * 60);
  const mulchedStageTimes = {
    sprouted: getMulchedStageTime(growth.sprouted, hoursElapsedUntilMulching, timeMultiplier),
    taller: getMulchedStageTime(growth.taller, hoursElapsedUntilMulching, timeMultiplier),
    flowering: getMulchedStageTime(growth.flowering, hoursElapsedUntilMulching, timeMultiplier),
    berries: getMulchedStageTime(growth.berries, hoursElapsedUntilMulching, timeMultiplier),
  };

  // Calculate the stage when a mulch with time effect was used
  if (hoursElapsedSincePlanting < mulchedStageTimes.sprouted) {
    return 'planted';
  }

  if (hoursElapsedSincePlanting < mulchedStageTimes.taller) {
    return 'sprouted';
  }

  if (hoursElapsedSincePlanting < mulchedStageTimes.flowering) {
    return 'taller';
  }

  if (hoursElapsedSincePlanting < mulchedStageTimes.berries) {
    return 'flowering';
  }

  return 'berries';
}

// Prepares the sprite element of a tree so it can be later drawn inside the element
function createTreeSprite (plotId) {
  const plotBtn = document.getElementById(`plot-${plotId}`);
  const plotSprite = document.createElement('div');
  const soilSprite = document.createElement('div');
  const treeSprite = document.createElement('div');
  const mulchSprite = document.createElement('div');

  // The container plot
  plotSprite.id = `${plotId}-sprite`;
  plotSprite.className = 'plot-sprite';
  plotSprite.style.width = `${TREE_WIDTH}px`;

  // The soil
  soilSprite.id = `${plotId}-soil-sprite`;
  soilSprite.className = 'soil-sprite';
  soilSprite.style.width = `${TREE_WIDTH}px`;
  plotSprite.appendChild(soilSprite);

  // The tree
  treeSprite.id = `${plotId}-tree-sprite`;
  treeSprite.className = 'tree-sprite';
  treeSprite.style.width = `${TREE_WIDTH}px`;
  plotSprite.appendChild(treeSprite);

  // The mulch
  mulchSprite.id = `${plotId}-mulch-sprite`;
  mulchSprite.className = 'mulch-sprite';
  mulchSprite.style.width = `${TREE_WIDTH}px`;
  plotSprite.appendChild(mulchSprite);

  plotBtn.appendChild(plotSprite);
}

// Draws the tree inside a previously created sprite element
function drawTreeSprite (plotId, treeState) {
  let soilSprite = document.getElementById(`${plotId}-soil-sprite`);
  let treeSprite = document.getElementById(`${plotId}-tree-sprite`);
  let mulchSprite = document.getElementById(`${plotId}-mulch-sprite`);
  let plotSprite = document.getElementById(`${plotId}-sprite`);
  const speciesData = BERRIES[treeState.berry];
  const treeStage = getTreeStage(treeState);
  const treeHeight = getTreeHeight(speciesData, treeStage);
  
  // Row and column of the frame to render
  const spritesheetPosition = speciesData.spritesheet;
  const row = getTreeRow(treeStage, spritesheetPosition);
  const col = getTreeCol(treeStage, spritesheetPosition);

  // Raw (x,y) positions of the frame to render
  const rawX = (col * FRAME_WIDTH);
  const rawY = row * FRAME_HEIGHT;

  // Offsetted (x,y) based on the real width and height of the tree
  const offsetX = (FRAME_WIDTH - TREE_WIDTH) / 2;
  const offsetY = treeStage === 'planted' ? 46 : treeStage === 'sprouted' ? 40 : (FRAME_HEIGHT - treeHeight);
  const realX = rawX + offsetX;
  const realY = rawY + offsetY;

  // Cut the soil sprite and place it in the UI
  const soilRawX = (getCanWater(treeState) ? SPECIAL_SPRITES_COLS.dry : SPECIAL_SPRITES_COLS.watered) * FRAME_WIDTH;
  const soilRawY = SPECIAL_SPRITES_ROW * FRAME_HEIGHT;
  const soilRealX = soilRawX + offsetX;
  const soilRealY = soilRawY + offsetY;

  soilSprite.style.height = `${treeHeight}px`;
  soilSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/berry-trees.png)`;
  soilSprite.style.backgroundPositionY = `${-soilRealY}px`;
  soilSprite.style.backgroundPositionX = `${-soilRealX}px`;

  // Cut the tree spritesheet and place it in the UI
  treeSprite.style.height = `${treeHeight}px`;
  treeSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/berry-trees.png)`;
  treeSprite.style.backgroundPositionY = `${-realY}px`;
  treeSprite.style.backgroundPositionX = `${-realX}px`;

  // Cut the mulch sprite and place it in the UI
  const mulchRawX = (treeState.mulchedAt ? SPECIAL_SPRITES_COLS.mulched : SPECIAL_SPRITES_COLS.empty) * FRAME_WIDTH;
  const mulchRawY = SPECIAL_SPRITES_ROW * FRAME_HEIGHT;
  const mulchRealX = mulchRawX + offsetX;
  const mulchRealY = mulchRawY + offsetY;

  mulchSprite.style.height = `${treeHeight}px`;
  mulchSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/berry-garden/berry-trees.png)`;
  mulchSprite.style.backgroundPositionY = `${-mulchRealY}px`;
  mulchSprite.style.backgroundPositionX = `${-mulchRealX}px`;

  // Ensure right height for the parent container
  plotSprite.style.height = `${treeHeight}px`;
}

// Calculates the Pokémon key to use for fetching sprites (e.g. vulpix_1 is vulpix, nidoran_f_1 is nidoran_f, etc.)
function getPokemonKey (rawPokemonKey) {
  const keyParts = rawPokemonKey.split('_');

  if (keyParts.length <= 2) {
    return keyParts[0];
  } else {
    return `${keyParts[0]}_${keyParts[1]}`;
  }
}

// Gets which dialogue should show for the helper Pokémon
function getDialogue (triggerPokemon, dialogueId) {
  if (dialogueId) {
    // Use the received dialogueId
    currentDialogue = { id: dialogueId, index: 0 };
  } else {
    // Sets the currentDialogue depending on the triggerPokemon
    switch (triggerPokemon) {
      case DEFAULT_HELPER: // Zigzagoon
        calculateZigzagoonDialogue(triggerPokemon);
        break;
      case SHOP: // Shop, either green or purple Kecleon
        calculateShopDialogue(triggerPokemon);
        break;
      default: // Helper, but only if it's not Zigzagoon
        calculateHelperDialogue();
        break;
    }
  }

  saveGame();
  return DIALOGUES[currentDialogue.id];
}

// Calculates the days passed between two given dates
function calculateDaysElapsed(date1String, date2String) {
  // Create the dates ignoring the time so the comparison is between midnights
  const date1 = new Date(date1String.slice(0, 10));
  const date2 = new Date(date2String.slice(0, 10));

  // Calculate the absolute difference in milliseconds
  const diffTime = Math.abs(date2 - date1);

  // Convert milliseconds to full days
  const oneDayMilliseconds = 24 * 60 * 60 * 1000;
  return Math.round(diffTime / oneDayMilliseconds);
}

// Chooses the helper dialogue to show within the possible ones
function calculateHelperDialogue () {
  let daysElapsedSinceBerry = 0;

  if (dialogues.dailyBerryPickedAt) {
    daysElapsedSinceBerry = calculateDaysElapsed(dialogues.dailyBerryPickedAt, (new Date()).toISOString());
  }

  if ((!dialogues.dailyBerryPickedAt || daysElapsedSinceBerry > 0)) {
    // Daily hasn't happened, pick the daily berry dialogue (d_1)
    currentDialogue = { id: 'd_1', index: 0 };
    return DIALOGUES[currentDialogue.id];
  } else {
    // Daily has happened, pick filler dialogue
    const fillerDialogues = getFillerDialogues('h_');
    const lastFillerIndex = parseInt(dialogues.lastHelperFillerIndex || 0);
    const nextFillerIndex = lastFillerIndex + 1 >= fillerDialogues.length ? 0 : lastFillerIndex + 1;
    const nextFillerId = fillerDialogues[nextFillerIndex].id;
    
    currentDialogue = { id: nextFillerId, index: 0 };
    dialogues.lastHelperFillerIndex = nextFillerIndex;
  }
}

// Chooses the dialogue to show when interacting with Zigzagoon within the possible ones, depending on events, helper, etc.
function calculateZigzagoonDialogue (triggerPokemon) {
  const eventName = getEventName(triggerPokemon);

  if (eventName) {
    switch (eventName) {
      case 'firstvisit':
        // Pick the introduction dialogue
        currentDialogue = { id: 'firstvisit_1', index: 0 };
        break;
      case 'visitshopreminder':
        // Pick the dialogue to remind the player they should visit the Shop
        currentDialogue = { id: 'visitshopreminder_1', index: 0 };
        break;
      case 'firstmutationavailable':
        // Pick the dialogue that gives detailed mutation tips to the player
        currentDialogue = { id: 'firstmutationavailable_1', index: 0 };
        break;
      case 'newmutationavailable':
        // Pick the dialogue that gives a vague mutation tip to the player
        const mutationParents = getPotentialMutationParents(); 
        const parentBerry = mutationParents[Math.floor(Math.random() * mutationParents.length)];
        currentDialogue = { id: 'newmutationavailable_1', index: 0, parentBerry };
        break;
      case 'giftwildplains':
        // Pick the dialogue that tells the player about befriending Pokémon and gifts Wild Plains
        currentDialogue = { id: 'giftwildplains_1', index: 0 };
        break;
      default:
        // Something went wrong, pick the first filler dialogue to avoid a crash
        currentDialogue = { id: 'z_1', index: 0 };
        break;
    }
  } else {
    // If introduction has already happened, check other types
    let daysElapsedSinceBerry = 0;

    if (dialogues.dailyBerryPickedAt) {
      daysElapsedSinceBerry = calculateDaysElapsed(dialogues.dailyBerryPickedAt, (new Date()).toISOString());
    }

    if ((!dialogues.dailyBerryPickedAt || daysElapsedSinceBerry > 0) && DEFAULT_HELPER === helperName) {
      // Daily hasn't happened and Zigzagoon is the helper, pick the daily berry dialogue (d_1)
      currentDialogue = { id: 'd_1', index: 0 };
      return DIALOGUES[currentDialogue.id];
    } else {
      // Daily has happened or Zigzagoon is not the helper, pick filler dialogue
      const fillerDialogues = getFillerDialogues('z_');
      const lastFillerIndex = parseInt(dialogues.lastZigzagoonFillerIndex || 0);
      const nextFillerIndex = lastFillerIndex + 1 >= fillerDialogues.length ? 0 : lastFillerIndex + 1;
      const nextFillerId = fillerDialogues[nextFillerIndex].id;
      
      currentDialogue = { id: nextFillerId, index: 0 };
      dialogues.lastZigzagoonFillerIndex = nextFillerIndex;
    }
  }
}

// Choses the dialogue to show within the possible ones depending on events
function calculateShopDialogue (triggerPokemon) {
  const eventName = getEventName(triggerPokemon);

  if (eventName) {
    switch (eventName) {
      case 'shoplockedgreeting':
        // Pick the dialogue that tells the player to come back later
        currentDialogue = { id: 'shoplockedgreeting_1', index: 0 };
        break;
      case 'shopstilllocked':
        // Pick the dialogue that repeats to the player that the Shop isn't open in case they insist
        currentDialogue = { id: 'shopstilllocked_1', index: 0 };
        break;
      case 'shopunlockedgreeting':
        // Pick the dialogue that introduces the player to the newly open Shop
        currentDialogue = { id: 'shopunlockedgreeting_1', index: 0 };
        break;
      case 'friendareasreminder':
        // Pick the dialogue that introduces the reminds the player Kecleon's sister is about to arrive
        currentDialogue = { id: 'friendareasreminder_1', index: 0 };
        break;
      case 'friendareasunlockedgreeting':
        // Pick the dialogue that introduces the player to the newly unlocked Friend Areas
        currentDialogue = { id: 'friendareasunlockedgreeting_1', index: 0 };
        break;
      default:
        // Something went wrong, pick the first filler dialogue to avoid a crash
        currentDialogue = { id: 's_1', index: 0 };
        break;
    }
  } else {
    // Pick a filler dialogue for the "Talk" action of the Shop
    const fillerDialogues = getFillerDialogues('s_');
    const lastFillerIndex = parseInt(dialogues.lastShopFillerIndex || 0);
    const nextFillerIndex = lastFillerIndex + 1 >= fillerDialogues.length ? 0 : lastFillerIndex + 1;
    const nextFillerId = fillerDialogues[nextFillerIndex].id;
    
    currentDialogue = { id: nextFillerId, index: 0 };
    dialogues.lastShopFillerIndex = nextFillerIndex;
  }
}

// Returns the set of filler dialogues to pick from
function getFillerDialogues (prefix) {
  const fillerDialogues = Object.entries(DIALOGUES).filter(([id, d]) => id.includes(prefix) && d.type === 'filler').map(([id, d]) => ({ id, ...d }));
  const availableFillerDialogues = fillerDialogues.filter((d) => {
    let isAvailable = true;
    d.conditions?.forEach((c) => {
      if (c.type === 'flag') {
        if (Boolean(flags[c.condition]?.enabled) !== c.value) {
          isAvailable = false;
        }
      }
    });
    return isAvailable;
  });
  return availableFillerDialogues;
}

// Checks if there's an event that should happen and, if so, returns it
function getEventName (triggerPokemon) {
  // Zigzagoon events
  if (triggerPokemon === DEFAULT_HELPER) {
    // firstvisit
    if (!Boolean(flags.introduction?.enabled)) {
      return 'firstvisit';
    }

    // visitshopreminder
    if (!Boolean(flags.shopvisited?.enabled)) {
      return 'visitshopreminder';
    }

    // firstmutationavailable
    const potentialMutationParents = getPotentialMutationParents();

    if (!Boolean(flags.firstmutationavailable?.enabled) && potentialMutationParents.length > 0) {
      return 'firstmutationavailable';
    }

    // newmutationavailable
    if (Boolean(flags.firstmutationavailable?.enabled)) {
      const daysPassedSinceFirstMutationAvailable = calculateDaysElapsed(flags.firstmutationavailable.enabledAt, (new Date()).toISOString());

      if (daysPassedSinceFirstMutationAvailable >= 2) {
        // The newmutationavailable can only happen if the firstmutationavailable has happened and it's been 5 days or more
        if (Boolean(flags.newmutationavailable?.enabled)) {
          // The newmutationavailable event should be reset to false every 2 days so the hint is repeated
          const daysPassedSinceNewMutationAvailable = calculateDaysElapsed(flags.newmutationavailable.enabledAt, (new Date()).toISOString());
          flags.newmutationavailable.enabled = daysPassedSinceNewMutationAvailable < 2;
        }

        if (Boolean(flags.firstmutationavailable?.enabled) && !Boolean(flags.newmutationavailable?.enabled) && potentialMutationParents?.length > 0) {
          return 'newmutationavailable';
        }
      }
    }

    // giftwildplains
    if (Boolean(flags.friendareasunlocked?.enabled) && !Boolean(flags.giftwildplains?.enabled) && Object.keys(friendAreas).length > 0 && !friendAreas.wildplains) {
      return 'giftwildplains';
    }
  }

  // Shop events
  if (triggerPokemon === SHOP) {
    if (!Boolean(flags.shopvisited?.enabled)) {
      return 'shoplockedgreeting';
    }
    
    const daysPassedSinceFirstVisit = calculateDaysElapsed(flags.shopvisited?.enabledAt, (new Date()).toISOString());
    if (Boolean(flags.shopvisited?.enabled) && daysPassedSinceFirstVisit < 1) {
      return 'shopstilllocked';
    }

    if (Boolean(flags.shopvisited?.enabled) && !Boolean(flags.shopopen?.enabled) && daysPassedSinceFirstVisit >= 1) {
      return 'shopunlockedgreeting';
    }

    const daysPassedSinceShopOpen = calculateDaysElapsed(flags.shopopen?.enabledAt, (new Date()).toISOString());
    if (!Boolean(flags.friendareasunlocked?.enabled) && !Boolean(flags.friendareasreminder?.enabled) && daysPassedSinceShopOpen === 1) {
      return 'friendareasreminder';
    } 

    if (!Boolean(flags.friendareasunlocked?.enabled) && daysPassedSinceShopOpen >= 2) {
      return 'friendareasunlockedgreeting';
    } 
  }
}

// Gets a couple of berries that could be used by the player to obtain a mutation they don't have yet
function getPotentialMutationParents () {
  let parentBerries = [];

  // Check all the berries to see if the player could get a new mutation
  Object.entries(BERRIES).forEach(([berry, berryData]) => {
    if (berryData.mutatedFrom) {
      const hasParentBerries = encyclopedia.berries[berryData.mutatedFrom[0]] && encyclopedia.berries[berryData.mutatedFrom[1]];
      const hasMutation = encyclopedia.berries[berry];

      // If the player has the parent berries but hasn't obtained the mutation yet, that's a potential mutation
      if (hasParentBerries && !hasMutation) {
        parentBerries.push(berryData.mutatedFrom);
      }
    }
  });  

  return parentBerries[Math.floor(Math.random() * parentBerries.length)];
}

// Gets whether the player has already unlocked a mutation berry or not
function hasMutationBerry () {
  let hasMutationBerry = false;

  // Check all the berries to see if the player has unlocked any mutation berries
  Object.entries(BERRIES).forEach(([berry, berryData]) => {
    if (berryData.mutatedFrom && encyclopedia.berries[berry]) {
      hasMutationBerry = true;
    }
  });  

  return hasMutationBerry;
}

// Gets the highest berry rarity unlocked by the player
function getHighestBerryRarity () {
  let highestRarity = 1;

  Object.keys(encyclopedia.berries).forEach((berry) => {
    highestRarity = BERRIES[berry].rarity > highestRarity ? BERRIES[berry].rarity : highestRarity;
  });

  return highestRarity;
}

// Most (if not all) Flying-type have Flying as their secondary type. To compensate, if Normal/Flying, pick Flying
// Fairy types are rare in older generations, an many have it as a secondary type. To compensate, if Normal/Fairy, pick Fairy
function getSpecialCaseHelperType () {
  const helperData = POKEMON[helperName];

  if (helperData.types[2]) {
    if (helperData.types[1] === 'normal' && helperData.types[2] === 'flying') {
      return 'flying';
    }
    
    if (helperData.types[1] === 'normal' && helperData.types[2] === 'fairy') {
      return 'fairy';
    }
  }

  return '';
}

// Returns true if the mulch has enough rarity for the berry
function getIsValidMulchRarity (plotId, mulch) {
  const mulchRarity = MULCHES[mulch].rarity;
  const berryRarity = BERRIES[plotContent[plotId].berry].rarity;
  
  return !mulchRarity || parseInt(mulchRarity) >= parseInt(berryRarity);
}

// Creates dates set on the day before so the default berry trees are already grown on the first visit of the user
function initDefaultStateDates() {
  const date = new Date();
  date.setDate(date.getDate() - 1);

  return date.toISOString();
}

// Plays/Stops the music
function playStopMusic (isScreenChange) {
  if (!isScreenChange) {
    isMusicPlaying = !isMusicPlaying;

    const playMusicText = document.getElementById('play-music-text');
    playMusicText.innerText = isMusicPlaying ? 'Pause' : 'Play';
  }

  if (isMusicPlaying) {
    const newMusicUrl = MUSIC[uiState.openMenu === 'shop' ? 'shop' : 'garden'];

    if (newMusicUrl !== musicPlayingUrl || !isScreenChange) {
      musicPlayingUrl = newMusicUrl;

      if (isScreenChange) {
        musicPlaying.pause();
        musicPlaying.currentTime = 0;
      }

      musicPlaying = new Audio(musicPlayingUrl);
      musicPlaying.loop = true;
      const track = musicPlaying;
      track.play().catch(() => {
        if (track === musicPlaying && isMusicPlaying) {
          playStopMusic();
          document.getElementById('play-music-text').innerText = 'Retry';
        }
      });
    }
  } else if (musicPlaying) {
    musicPlaying.pause();
    musicPlaying.currentTime = 0;
  }
}

// Gets all the elements of the given class and actives (different color, visible, etc.) the ones with matching Ids
function activateElements (classToCheck, idsToActivate) {
  var elementsToUpdate = document.getElementsByClassName(classToCheck);

  for (var index = 0; index < elementsToUpdate.length; index++) {
    if (idsToActivate.includes(elementsToUpdate[index].id)) {
      elementsToUpdate[index].className = `${classToCheck} active`;
    } else {
      elementsToUpdate[index].className = classToCheck;
    }
  }
}

// Gets the latest version of the Friend Areas data just in case the user has two tabs open
function refreshFriendAreas () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  friendAreas = savedShrineState.friend_areas || {};
}

// Saves the game in localstorage
function saveGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};

  savedShrineState.berry_garden = {
    plotContent,
    inventory,
    flags,
    encyclopedia,
    fieldGuides,
    dialogues,
  };

  // Only save the Friend Areas if they had changes
  if (friendAreasModified) {
    savedShrineState.friend_areas = friendAreas;
    friendAreasModified = false;
  }

  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(savedShrineState));
}

// Loads the game from localstorage
function loadGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const berryGardenState = savedShrineState.berry_garden;
  const friendAreasState = savedShrineState.friend_areas;

  plotContent = berryGardenState?.plotContent || DEFAULT_PLOT_CONTENT;
  inventory = {
    berries: berryGardenState?.inventory?.berries || {},
    mulches: berryGardenState?.inventory?.mulches || {},
    friendareas: berryGardenState?.inventory?.friendareas || {},
    money: berryGardenState?.inventory?.money || 500,
  };
  flags = berryGardenState?.flags || {};
  encyclopedia = berryGardenState?.encyclopedia || { berries: {} };
  fieldGuides = berryGardenState?.fieldGuides || {};
  dialogues = berryGardenState?.dialogues || {};
  friendAreas = friendAreasState || {};
  sanitizeFriendAreas();
}

// FUNCTIONS CREATED FOR BUGS REPORTED

// Sanitizes the saved data after a Friend Area was wrongly sold
function sanitizeFriendAreas () {
  // Check the inventory for Friend Areas
  // A Friend Area should only appear in it with a value greater than zero
  // Anything else is a bug because it means a Friend Area got sold
  if (inventory.friendareas) {
    Object.entries(inventory.friendareas).forEach(([friendArea, amount]) => {
      if (parseInt(amount || 0) <= 0) {
        delete inventory.friendareas[friendArea];
        delete friendAreas[friendArea];
        friendAreasModified = true;
        saveGame();
      }
    });
  }
}
