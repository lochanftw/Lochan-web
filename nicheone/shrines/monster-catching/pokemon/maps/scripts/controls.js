const LOCALSTORAGE_KEY = 'pkmn-shrine';
const LOCATION_SIZE = 16;

// From lowest rarity to highest
const BERRY_CATCH_RATES = [255, 200, 100, 50, 0];
const MAX_CHECKS_PER_LOCATION = 5;
const DEFAULT_MAP_MUSIC = {
  kanto: 'pallet_town',
  hoenn: 'littleroot_town',
}

let selectedRegion;
let availablePokemon;
let selectedLocation;
let selectedMode = 'tourism';
let selectedTourismIndex = 0;
let selectedArea;
let encounteredPokemon;
let encounteredPokemonData = {};
let isEncounterInProgress = false;
let pokemonAnimations = {};
let inventory = {};
let friendAreas = {};
let maps = {};
let isMusicPlaying = false;
let musicPlayingUrl;
let musicPlaying;

// For the Maps' hub, so the background changes when hovering a region button
function onRegionLinkHoverEffect (region, isHovered) {
  const defaultBackground = document.getElementById('default-background');
  const regionBackground = document.getElementById('region-background');

  if (isHovered) {
    regionBackground.src = `/Lochan-web/nicheone/assets/shrines/pokemon/maps/${region}-map.webp`;
    
    setTimeout(() => {
      defaultBackground.style.opacity = 0;
    }, 100);
  } else {
    setTimeout(() => {
      defaultBackground.style.opacity = 1;
    }, 100);
  }
}

// Render all the page elements of a specific region map
async function initMap () {
  loadGame();
  showLocationPreview();
  renderLocations();
  encounteredPokemonData = await preloadPokemon(encounteredPokemon);
  drawPokemon(encounteredPokemon);
  setInterval(nextPokemonFrame, 160);
}

// Place locations in the map
function renderLocations () {
  const mapContainer = document.getElementById('map-container');
  const picker = document.getElementById('map-location-picker');
  picker?.replaceChildren(new Option('Choose a location', ''));

  Object.entries(LOCATIONS).forEach(([location, locationData]) => {
    if (locationData.mapIndex === selectedMapIndex) {
      const { name, positions } = locationData;
      picker?.add(new Option(name, location));

      const locationBtn = document.createElement('button');
      locationBtn.id = location;
      locationBtn.ariaLabel = name;
      locationBtn.className = 'location-btn';
      // TODO: rework this once there are routes with multiple points, such as the ones in the ocean
      positions.forEach(({ x, y, width, height }) => {
        locationBtn.style.left = `${x * LOCATION_SIZE}px`;
        locationBtn.style.top = `${y * LOCATION_SIZE}px`;
        locationBtn.style.width = `${width * LOCATION_SIZE}px`;
        locationBtn.style.height = `${height * LOCATION_SIZE}px`;
      });
      locationBtn.onmouseenter = () => showLocationPreview(location);
      locationBtn.onmouseleave = () => showLocationPreview();
      locationBtn.onclick = () => showLocationData(location);

      mapContainer.appendChild(locationBtn);
    }
  });
}

// Show location preview on hover
function showLocationPreview (location) {
  const hoveredName = document.getElementById('hovered-name');
  const hoveredDescription = document.getElementById('hovered-description');

  if (location) {
    const { name, previewDescriptions } = LOCATIONS[location];
    hoveredName.innerHTML = name;
    hoveredDescription.innerHTML = `${previewDescriptions.join(', ')}`;
  } else {
    hoveredName.innerHTML = `${selectedRegion} Map`;
    hoveredDescription.innerHTML = 'Hover over the map to view different locations. Click on any to see its details.';
  }
}

// Show location data on map click
function showLocationData (location) {
  if (!isEncounterInProgress) {
    selectedLocation = location;
    const picker = document.getElementById('map-location-picker');
    if (picker) picker.value = location;
    selectedTourismIndex = 0;

    updateTourismData();
    updateCatchemallData();
    onChangeModeClick(selectedMode);

    // Handle music
    playStopMusic(true);
  }
}

// Updates the data for the Tourism mode
function updateTourismData () {
  const { name, shortDescription, tourismData } = LOCATIONS[selectedLocation];
  const data = tourismData[selectedTourismIndex];

  // Hide the arrows if there's only one area in the location
  document.getElementById('tourism-prev-btn').style.display = LOCATIONS[selectedLocation].tourismData.length <= 1 ?'none' : 'flex';
  document.getElementById('tourism-next-btn').style.display = LOCATIONS[selectedLocation].tourismData.length <= 1 ?'none' : 'flex';

  // Tourism HTML elements
  const tourismLocationImage = document.getElementById('tourism-location-image');
  const tourismLocationName = document.getElementById('tourism-location-name');
  const tourismLocationDescription = document.getElementById('tourism-location-description');
  const tourismLocationNotes = document.getElementById('tourism-location-notes');

  // Show the image
  tourismLocationImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/${selectedRegion}/locations/${data.image}.png`;
  tourismLocationImage.alt = `Screenshot taken in ${name}.`;
  
  // Show the name
  tourismLocationName.innerHTML = name;

  // Show the description
  tourismLocationDescription.innerHTML = shortDescription;

  // Show the notes
  removePreviousElementsByClassName('note');
  data.notes.forEach((note) => {
    const p = document.createElement('p');
    p.innerHTML = note;
    p.className = 'note';
    tourismLocationNotes.appendChild(p);
  });
}

// Updates the data for the Catchemall mode
function updateCatchemallData () {
  const { name, catchemallData = [], tourismData } = LOCATIONS[selectedLocation];
  const defaultData = catchemallData[0] || tourismData[0];
  
  // Catchemall HTML elements 
  const catchemallLocationImage = document.getElementById('catchemall-location-image');
  const catchemallLocationName = document.getElementById('catchemall-location-name');

  // Show the image
  catchemallLocationImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/${selectedRegion}/locations/${defaultData.image}.png`;
  catchemallLocationImage.alt = `Screenshot taken in ${name}.`;

  // Show the name
  catchemallLocationName.innerHTML = name;

  // Reset tab state (Catchemall only)
  onCatchemallTabClicked('actions');

  // Show the right text depending on whether there's Berry Garden data and/or Pokémon roaming in the selected location
  const areasIntro = document.getElementById('areas-intro');
  const hasAreasWithPokemon = catchemallData.length > 0;
  const hasBerriesInInventory = Object.keys(inventory.berries).length > 0;
  areasIntro.innerHTML = !hasBerriesInInventory ?
    "Without berries and Friend Areas, you won't be able to befriend any Pokémon. Visit the <a href=\"/Lochan-web/nicheone/shrines/monster-catching/pokemon/berry-garden\" target=\"_blank\">Berry Garden</a> to get those. You can still look around areas to register Pokémon." : hasAreasWithPokemon ? 
    "Where do you want to check?" : 
    "This location has no roaming Pokémon. Please choose a different one.";

  // Show the available areas if the game can be played
  removePreviousElementsByClassName('area');
  if (hasAreasWithPokemon) {
    getCatchemallAreas();
  }
}

// Clicking a mode on the left column
function onChangeModeClick (mode) {
  if (!isEncounterInProgress) {
    selectedMode = mode;
    activateElements('mode', [`${mode}-mode`]);

    if (selectedLocation) {
      activateElements('mode-content', [`${mode}-content`]);

      if (mode === 'catchemall') {
        onCatchemallTabClicked('actions');
      }
    }
  }
}

// Changes the visible map for regions that have multiple
function onChangeSelectedMap (direction) {
  if (!isEncounterInProgress) {
    // Calculate the map to show
    selectedMapIndex = direction === 'next' ?
      selectedMapIndex < REGIONAL_MAPS.length - 1 ? selectedMapIndex + 1 : 0 :
      selectedMapIndex > 0 ? selectedMapIndex - 1 : REGIONAL_MAPS.length - 1;
    
    // Show the new map
    document.getElementById('map-img').src = `/Lochan-web/nicheone/assets/shrines/pokemon/kanto/${REGIONAL_MAPS[selectedMapIndex]}.png`;

    // Remove all the previous locations
    removePreviousElementsByClassName('location-btn');

    // Redraw the locations that apply to the map
    renderLocations();
  }
}

// Changes the information shown about a location
function onTourismLocationChangeClick (direction) {
  const numberOfAreas = LOCATIONS[selectedLocation].tourismData.length;

  if (direction === 'next') {
    selectedTourismIndex = selectedTourismIndex + 1 < numberOfAreas ? selectedTourismIndex + 1 : 0;
  } else {
    selectedTourismIndex = selectedTourismIndex > 0 ? selectedTourismIndex - 1 : numberOfAreas - 1;
  }

  updateTourismData();

  // Handle music
  playStopMusic(true);
}

// Clicking a tab with the catchemall mode active
function onCatchemallTabClicked (tab) {
  if (!isEncounterInProgress) {
    // Hide the Pokémon sprite in case it was visible from an encounter
    const sprite = document.getElementById('encounter-sprite');
    sprite.style.opacity = 0;
    document.getElementById('encounter-owned').style.opacity = 0;

    // Restore the image to its original state in case it was blurred from an encounter
    const locationImage = document.getElementById('catchemall-location-image');
    locationImage.style.filter = 'brightness(100%) blur(0)';

    activateElements('tab', [`${tab}-tab`]);

    if (tab === 'actions') {
      // Actions tab to "Look" or "Leave Berry"
      activateElements('actions-details', ['catchemall-check']);
      activateElements('encounter-details', []);
      activateElements('area', []);
      activateElements('action', []);
      activateElements('encounter-action', []);
    } else {
      // Encounters tab to see the list of Pokémon in the location
      activateElements('actions-details', []);
      activateElements('encounter-details', ['catchemall-encounters']);
      loadPotentialEncounters();
    }
  }
}

// Clicking an area within the "Actions" tab with the catchemall mode active
function onCatchemallAreaClicked (area) {
  selectedArea = area;
  const areaData = LOCATIONS[selectedLocation].catchemallData.find((areaData) => areaData.area.value === area);

  // Show the area image instead of the default
  const catchemallLocationImage = document.getElementById('catchemall-location-image');
  catchemallLocationImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/${selectedRegion}/locations/${areaData.image}.png`;

  // Show the UI controls after an area has been selected
  activateElements('area', [area]);
  activateElements('actions-details', ['catchemall-check', 'catchemall-actions']);
  activateElements('action', []);

  // Handle music
  playStopMusic(true);
}

// Clicking an action after an area was chosen (Look, Leave Berry)
async function onCatchemallActionClicked (action) {
  if (action === 'look') {
    // Handle "Look", which triggers an encounter if the location wasn't explored too many times
    handleLookAction();
  } else {
    // Handle "Leave Berry", which allows luring specific Pokémon types based on the berry left
    activateElements('action', [`${action}-action`]);

    // Load list of berries based on the Berry Garden's inventory
    const berryList = document.getElementById('leave-berry-list');
    loadBerryList(berryList, inventory.berries, onCatchemallLeaveBerry);

    activateElements('actions-details', ['catchemall-check', 'catchemall-actions', 'catchemall-berry']);
  }
}

// Clicking a berry when "Leave Berry" was chosen to leave it for luring
function onCatchemallLeaveBerry (berry) {
  const berryTypes = BERRIES[berry].likedByType;
  const berryTypesText = berryTypes.map((type, index) => `<span class="item-name">${type}</span>${index === berryTypes.length - 1 ? '' : index === berryTypes.length - 2 ? ' and ' : ', '}`).join('');
  const berryResultText = document.getElementById('berry-result-text');
  berryResultText.innerHTML = `You left a <span class="item-name">${berry}</span> berry in the area. Tomorrow ${berryTypesText} Pokémon will have higher chances of appearing, if possible.`;
  
  activateElements('actions-details', ['catchemall-berry-result']);
}

// Clicking an action during an encounter when "Look" was chosen (Give Berry, Leave)
function onEncounterActionClicked (action) {
  activateElements('encounter-action', [`${action}-encounter-action`]);

  if (action === 'berry') {
    const { gender } = encounteredPokemonData;
    const pronoun = gender === 'neutral' ? 'them' : gender === 'female' ? 'her' : 'him';

    const encounterBerryText = document.getElementById('catchemall-encounter-berry-text');
    encounterBerryText.innerHTML = `What berry would you like to give ${pronoun}? You will not recover it.`;

    // Load list of berries based on the Berry Garden's inventory
    const berryList = document.getElementById('encounter-berry-list');

    // Filter out the berries to pick only those that the Pokémon will like based on its type
    const likedBerryNames = getLikedBerriesOwned(encounteredPokemon);
    const likedBerries = {};
    likedBerryNames.forEach((berryName) => {
      likedBerries[berryName] = inventory.berries[berryName];
    });

    // Show the list of berries that match the Pokémon types
    loadBerryList(berryList, likedBerries, onCatchemallGiveBerry);
    activateElements('actions-details', ['catchemall-look', 'catchemall-encounter-actions', 'catchemall-encounter-berry']);
  } else {
    activateElements('actions-details', ['catchemall-look', 'catchemall-encounter-actions', 'catchemall-leave']);
  }
}

// Clicking a berry when "Give Berry" was chosen to give it to the encountered Pokémon
function onCatchemallGiveBerry (berry) {
  const encounterResult = document.getElementById('encounter-result-text');
  const encounterResultAction = document.getElementById('encounter-result-ok');
  const isBefriended = getGiveBerryResult(berry);

  if (isBefriended) {
    // Show message that the Pokémon was befriended and send it to the right Friend Area
    sendPokemonToFriendArea(encounteredPokemonData);
  } else {
    // Show messaging that the Pokémon was not befriended
    encounterResult.innerHTML = `Oh. It seems <span class="encounter-name">${encounteredPokemon}</span> liked it, but not enough to join our team. Better luck next time!`;
    encounterResultAction.innerHTML = 'Ok';
  }

  // Deduct berry from the latest version of the inventory
  reloadInventory();
  if (inventory.berries[berry] - 1 > 0) {
    inventory.berries[berry] = parseInt(inventory.berries[berry]) - 1;
  } else {
    delete inventory.berries[berry];
  }
  saveInventory();

  // Show the results in the UI
  isEncounterInProgress = false;
  activateElements('actions-details', ['catchemall-encounter-result']);
}

// Clicking an action when "Leave" was chosen to leave/stay in an encounter based on what's chosen (Yes, No)
function onEncounterLeaveAction (hasLeft) {
  if (hasLeft) {
    const leaveResult = document.getElementById('leave-result-text');
    leaveResult.innerHTML = "You left the encounter.";
    isEncounterInProgress = false;
    activateElements('actions-details', ['catchemall-leave-result']);
  } else {
    activateElements('actions-details', ['catchemall-look', 'catchemall-encounter-actions']);
    activateElements('encounter-action', []);
  }
}

// Resets the Catch 'Em All UI to its initial state
function onResetAfterAction () {
  isEncounterInProgress = false;
  onChangeModeClick('catchemall');
}

// Loads a list of berries with their click events (e.g. when leaving a berry, encountering a Pokémon, etc.)
function loadBerryList (listElement, berries, onClick) {
  removePreviousElementsByClassName('berry');
  Object.entries(berries).forEach(([berry, amount]) => {
    const berryBtn = document.createElement('button');

    // The button
    berryBtn.id = berry;
    berryBtn.className = 'berry';
    berryBtn.onclick = () => onClick(berry);

    // Berry name
    const berryName = document.createElement('span');
    berryName.className = 'berry-name';
    berryName.innerHTML = berry;
    berryBtn.appendChild(berryName);

    // Berry amount
    const berryAmount = document.createElement('span');
    berryAmount.innerHTML = `x${amount}`;
    berryBtn.appendChild(berryAmount);

    listElement.appendChild(berryBtn);
  });
}

// Loads the sprites of the Pokémon that can be found in the selected location
async function loadPotentialEncounters () {
  // Get all the Pokémon species in the area
  const rawPokemonInLocation = [];
  LOCATIONS[selectedLocation].catchemallData?.forEach((areaData) => {
    areaData.pokemon.forEach((p) => rawPokemonInLocation.push(p.species));
  });
  const pokemonInLocation = [...new Set(rawPokemonInLocation)]

  // Render the Pokémon sprites in the container
  const encountersContainer = document.getElementById('catchemall-encounters');
  removePreviousElementsByClassName('pokemon-sprite-container');

  const pokemonSpritesData = await Promise.all(pokemonInLocation.map(async (pokemon) => {
    return preloadPokemon(pokemon);
  }));

  const direction = 0; // Down
  const action = 'idle';
  let maxWidth = 0; // Used to ensure all the sprite containers have the same width to look prettier

  pokemonSpritesData.forEach((spriteData) => { 
    maxWidth = maxWidth < spriteData.sprites[action].width ? spriteData.sprites[action].width : maxWidth;
  });

  pokemonSpritesData.forEach((spriteData) => {
    const width = spriteData.sprites[action].width;
    const height = spriteData.sprites[action].height;
    const pokemon = spriteData.spriteName;

    const spriteContainer = document.createElement('div');
    spriteContainer.id = `${pokemon}-sprite-container`;
    spriteContainer.className = 'pokemon-sprite-container';
    spriteContainer.style.width = `${maxWidth}px`;

    const sprite = document.createElement('div');
    sprite.id = `${pokemon}-sprite`;
    sprite.className = 'pokemon-sprite';
    sprite.style.width = `${width}px`;
    sprite.style.height = `${height}px`;
    sprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${pokemon}/${action}.png)`;
    sprite.style.backgroundPositionY = `${-direction * height}px`;

    const species = availablePokemon[pokemon].species;
    if (Object.values(friendAreas).find((area) => !!Object.keys(area.expansion_0.pokemon).find((p) => p.includes(pokemon)))) {
      spriteContainer.style.background = 'var(--soft-green-color)';
      sprite.title = `${species} already joined our team`;
    } else if (!maps[selectedRegion].pokemon[pokemon]) {
      spriteContainer.style.background = 'var(--soft-white-color)';
      sprite.style.filter = 'brightness(0)';
      sprite.title = 'Unknown Pokémon';
    } else {
      spriteContainer.style.background = 'var(--soft-purple-color)';
      sprite.title = `${species} has been spotted here`;
    }

    spriteContainer.appendChild(sprite);
    encountersContainer.appendChild(spriteContainer);
  });
}

// Enriches the data of a Pokémon with the width, height and number of frames of its sprite
function preloadPokemon (pokemon) {
  return new Promise((resolve, reject) => {
    const spritesheet = new Image();
    const action = 'idle';
    const { isGenderNeutral = false, femaleChance = 0.5, sprites, animation } = availablePokemon[pokemon];
    const gender = isGenderNeutral ?
      'neutral' : femaleChance >= Math.random() ?
      'female' :
      'male';

    spritesheet.onload = () => {
      resolve({
        ...availablePokemon[pokemon],
        spriteName: pokemon,
        gender,
        sprites: {
          ...sprites,
          [action]: {
            frames: animation[action],
            cooldown: 4,
            width: spritesheet.naturalWidth / animation[action],
            height: spritesheet.naturalHeight / (action === 'idle' ? 8 : 1),
          },
        },
      });
    };

    spritesheet.onerror = () => {
      reject(new Error(`Failed to load ${pokemon} ${action} spritesheet`));
    };

    spritesheet.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${pokemon}/${action}.png`;
  });
}

// Draws a given Pokémon in the UI
function drawPokemon (pokemon) {
  // Initialize animation states for the Pokémon
  pokemonAnimations = {
    [pokemon]: {
      ...encounteredPokemonData.sprites,
      currentPokemonFrame: 0,
    }
  };

  // Place new Pokémon in the location image
  const pokemonSprite = document.getElementById('encounter-sprite');
  const direction = 0; // Down
  const action = 'idle';
  const width = pokemonAnimations[pokemon][action].width;
  const height = pokemonAnimations[pokemon][action].height;
  pokemonSprite.style.width = `${width}px`;
  pokemonSprite.style.height = `${height}px`;
  pokemonSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/favourites/pokemon/${pokemon}/${action}.png)`;
  pokemonSprite.style.backgroundPositionY = `${-direction * height}px`;
  pokemonSprite.style.opacity = 0;
}

// Animates any Pokémon drawn
function nextPokemonFrame () {
  Object.entries(pokemonAnimations).forEach(([pokemon, animation]) => {
    const sprite = document.getElementById('encounter-sprite');
    const direction = 0; // Down
    const action = 'idle';
    const animationData = animation[action];
    const nextFrame = animation.currentPokemonFrame < animationData.frames - 1 ? animation.currentPokemonFrame + 1 : -animationData.cooldown;
    const { height, width } = animationData;

    sprite.style.backgroundPositionX = nextFrame >= 0 ? `${-nextFrame * width}px` : '0';
    sprite.style.backgroundPositionY = `${-direction * height}px`;

    pokemonAnimations[pokemon].currentPokemonFrame = nextFrame;
  });
}

// Calculates the areas of the selected location
function getCatchemallAreas () {
  const { catchemallData = [] } = LOCATIONS[selectedLocation];
  const areas = document.getElementById('areas');

  catchemallData.forEach((areaData) => {  
    const { area: { label, value } } = areaData;
    const areaBtn = document.createElement('button');

    areaBtn.id = value;
    areaBtn.innerHTML = label;
    areaBtn.className = 'area';
    areaBtn.onclick = () => onCatchemallAreaClicked(value);

    areas.appendChild(areaBtn);
  });
}

// Handles clicking the "Look" action in the Catch Em All mode
async function handleLookAction () {
  activateElements('actions-details', ['catchemall-look']);
  const canLookInLocation = getCanLook(selectedLocation);

  if (canLookInLocation) {
    updateTimesLooked(selectedLocation, 'increase');

    // Show loading text while doing calculations and image loads
    const lookIntro = document.getElementById('look-intro');
    lookIntro.innerHTML = 'Looking...';

    // Calculate random Pokémon within possible ones
    const availablePokemon = LOCATIONS[selectedLocation].catchemallData.find((d) => d.area.value === selectedArea).pokemon;
    encounteredPokemon = getRandomPokemon(availablePokemon).species;

    // Mark it as seen if it wasn't
    markPokemonAsSeen(encounteredPokemon);

    // Use the found Pokémon sprites
    encounteredPokemonData = await preloadPokemon(encounteredPokemon);
    drawPokemon(encounteredPokemon);

    // Show found Pokémon after a short wait
    setTimeout(() => {
      isEncounterInProgress = true;
      showFoundPokemon(encounteredPokemonData);
    }, 2000);
  } else {
    // Player has looked too many times in the same location, tell them to come back tomorrow after "looking"
    const lookIntro = document.getElementById('look-intro');
    lookIntro.innerHTML = 'Looking...';

    // Show the message
    setTimeout(() => {
      const leaveResultText = document.getElementById('leave-result-text');
      leaveResultText.innerHTML = "No Pokémon seem to be around. Maybe it's best to come back tomorrow.";
      activateElements('actions-details', ['catchemall-leave-result']);
    }, 2000);
  }
}

// Calculates whether the user can looked around in the given location or not
function getCanLook (location) {
  const checkedAt = maps[selectedRegion].locations[location]?.checkedAt;

  if (checkedAt) {
    // If the player has looked around in the location before, check when and how many times
    const isSameDay = getIsSameDate(checkedAt);

    if (!isSameDay) {
      // If it's a different day, ignore the counter and reset the state
      updateTimesLooked(location, 'reset');
      return true;
    }

    // If it's the same day, then check if the player has looked too many times or not
    const timesChecked = maps[selectedRegion].locations[location].timesChecked;
    return parseInt(timesChecked) < MAX_CHECKS_PER_LOCATION;
  }

  // If it's the first time the player looks around in the location, they can look
  return true;
}

// Updates the counter for the times the player has looked around in a location
function updateTimesLooked (location, action) {
  reloadMaps();

  // Increase the times the player has looked around in the location
  if (action === 'increase') {
    const locationData = maps[selectedRegion].locations[location] || {};

    maps[selectedRegion].locations[location] = {
      isVisited: true,
      checkedAt: locationData.checkedAt || (new Date()).toISOString(),
      timesChecked: parseInt(locationData.timesChecked || 0) + 1,
    };
  }

  // Reset the location data, normally used when a day has passed since the player looked around in it
  if (action === 'reset') {
    maps[selectedRegion].locations[location] = {
      isVisited: true,
    };
  }

  saveMaps();
}

// Returns true if the given date is the same as today. It only takes into account the day, not the time
function getIsSameDate (date) {
  const dateToCheck = new Date(date);
  const today = new Date();
  return dateToCheck.getFullYear() === today.getFullYear() &&
    dateToCheck.getMonth() === today.getMonth() &&
    dateToCheck.getDate() === today.getDate();
}

// Gets a random Pokémon from the ones available in the selected area taking into account their probabilities
function getRandomPokemon (pokemonInArea) {
  // First, we do a safety check. It will warn us if the probabilities don't add up to 100%
  const totalProbability = pokemonInArea.reduce((total, pokemon) => total + pokemon.probability, 0);

  if (totalProbability !== 1) {
    console.log(`Pokemon probabilities add up to ${totalProbability}, not 1.`);
  }

  // Calculate the random Pokémon
  let random = Math.random();

  // E.g. if random is lower than 0.1 chance, choose the Pokémon. If not, try the next one that might have 0.45 and so on
  for (const pokemon of pokemonInArea) {
    random = random - pokemon.probability;

    if (random < 0) {
      return pokemon;
    }
  }
}

// Marks the Pokémon as seen
function markPokemonAsSeen (pokemon) {
  reloadMaps();

  if (!maps[selectedRegion].pokemon[pokemon]) {
    maps[selectedRegion].pokemon[pokemon] = {
      seenAt: (new Date()).toISOString(),
    };
  }

  saveMaps();
}

// Shows the encountered Pokémon alongside the actions available, if any
function showFoundPokemon (pokemonData) {
  reloadFriendAreas();
  reloadInventory();

  const { species, spriteName, gender } = pokemonData;
  const genderText = gender === 'neutral' ? '' : gender === 'female' ? '♀' : '♂';
  const pronoun = gender === 'neutral' ? 'they' : gender === 'female' ? 'she' : 'he';
  const pronoun2 = gender === 'neutral' ? 'them' : gender === 'female' ? 'her' : 'him';
  const lookIntro = document.getElementById('look-intro');
  lookIntro.innerHTML = `Found a <span class="encounter-name">${species}${genderText ? ` (<span class="encounter-gender">${genderText}</span>)` : ''}</span>!`;

  // Make the sprite visible
  const sprite = document.getElementById('encounter-sprite');
  sprite.style.opacity = 1;

  // If the Pokémon is already in a Friend Area, show the owned icon
  if (Object.values(friendAreas).find((area) => !!Object.keys(area.expansion_0.pokemon).find((p) => p.includes(encounteredPokemon)))) {
    document.getElementById('encounter-owned').style.opacity = 1;
  }

  // Darken the location image
  const locationImage = document.getElementById('catchemall-location-image');
  locationImage.style.filter = 'brightness(80%) blur(2px)';

  // Show the actions available
  const validFriendArea = getFriendAreaRequired(spriteName);
  const hasFriendArea = !!validFriendArea;
  const hasSpaceInFriendArea = validFriendArea && spaceLeftInFriendArea(validFriendArea[0]) > 0;
  const hasRightBerry = getLikedBerriesOwned(spriteName).length > 0;

  if (hasFriendArea && hasRightBerry && hasSpaceInFriendArea) {
    // Player can befriend the Pokémon -> allow them
    const encounterActionsText = document.getElementById('encounter-actions-text');
    encounterActionsText.innerHTML = `Do you want to give ${pronoun2} a berry and see if ${pronoun}'d join our team?`;
    activateElements('actions-details', ['catchemall-look', 'catchemall-encounter-actions']);
  } else {
    // Player can't befriend the Pokémon -> tell them why
    const leaveResultText = document.getElementById('leave-result-text');
    leaveResultText.innerHTML = !hasRightBerry ?
      `Oh. We don't have any berries ${pronoun} might like. We should grow more in our garden. Let's leave for now.` : !hasFriendArea ?
      `Maybe we could give ${pronoun2} a berry, but we wouldn't be able to befriend ${pronoun2} without the right Friend Area... Let's leave for now.` :
      `Oh, no! There isn't enough space in <span class="item-name">${validFriendArea[1].name}</span> for ${pronoun2} to live there! We'll have to make room before anyone else can join our team...`;
    activateElements('actions-details', ['catchemall-look', 'catchemall-leave-result']);
  }
}

// Calculates whether the Pokémon was befriended with the given berry or not
function getGiveBerryResult (berry) {
  const { rarity } = BERRIES[berry];

  if (rarity === 5) return true; // These berries never fail

  const berryCatchRate = BERRY_CATCH_RATES[rarity - 1];
  const pokemonCatchRate = encounteredPokemonData.catchRate;

  // Generate random number between zero and berryCatchRate
  const random = Math.floor(Math.random() * (berryCatchRate + 1));

  // If number is lower than pokemonCatchRate, the Pokémon is befriended
  return random <= pokemonCatchRate;
}

// Calculate how much space is left in a given Friend Area owned by the player
function spaceLeftInFriendArea (friendArea) {
  // Defaulting to expansion_0 as it's not possible to have more yet
  const friendAreaPokemonAmount = Object.keys(friendAreas[friendArea].expansion_0.pokemon).length;
  const friendAreaDataCapacity = FRIEND_AREAS[friendArea].capacity;
  return friendAreaDataCapacity - friendAreaPokemonAmount;
}

// Stores the befriended Pokémon into the right area
function sendPokemonToFriendArea (pokemonData) {
  reloadFriendAreas();

  const { spriteName, gender } = pokemonData;
  const pronoun = gender === 'neutral' ? 'them' : gender === 'female' ? 'her' : 'him';
  const encounterResult = document.getElementById('encounter-result-text');
  const encounterResultAction = document.getElementById('encounter-result-ok');

  // Show messaging
  const [areaName, areaData] = getFriendAreaRequired(spriteName);
  const hasRoom = spaceLeftInFriendArea(areaName) > 1;
  encounterResult.innerHTML = `You befriended <span class="encounter-name">${availablePokemon[spriteName].species}</span>! We can pay ${pronoun} a visit later in <span class="item-name">${areaData.name}</span>.${!hasRoom ? ' Oh! And we just ran out of space. Let\'s make some room in there, or other Pokémon might not be able to join our team.' : ''}`;
  encounterResultAction.innerHTML = 'Great!';

  // Add the Pokémon to the right Friend Area. Defaulting to the first expansion as there are no others yet
  const pokemonInArea = Object.keys(friendAreas[areaName].expansion_0.pokemon);
  const pokemonOfSameSpecies = pokemonInArea.filter((pokemonId) => getPokemonKey(pokemonId) === spriteName);
  let suffix = 0;
  pokemonOfSameSpecies.forEach((p) => {
    suffix = parseInt(p.split('_').pop()) > suffix ? parseInt(p.split('_').pop()) : suffix;
  });

  friendAreas[areaName].expansion_0.pokemon[`${spriteName}_${suffix + 1}`] = {
    name: availablePokemon[spriteName].species,
    gender,
    isHelper: false,
    isNew: true,
    joinedAt: (new Date()).toISOString(),
  };

  saveFriendAreas();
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

// Gets the list of berries that can be used with the encountered Pokémon
function getLikedBerriesOwned (pokemon) {
  const ownedBerries = inventory.berries;

  return Object.keys(ownedBerries)
    .filter((berry) => {
      const pokemonType = availablePokemon[pokemon].types[0]; // Only the first type is considered
      const berryTypes = BERRIES[berry].likedByType;

      return berryTypes.includes(pokemonType);
    });
}

// Returns the name of the Friend Area that needs to be owned in order to befriend a given Pokémon
function getFriendAreaRequired (pokemon) {
  const ownedFriendAreas = Object.keys(friendAreas);

  return Object.entries(FRIEND_AREAS).find(([friendArea, friendAreaData]) => {
    return friendAreaData.pokemon.includes(pokemon) && ownedFriendAreas.includes(friendArea);
  });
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

// Removes all the HTML elements with a given classname
function removePreviousElementsByClassName (classToRemove) {
  var previousElements = document.getElementsByClassName(classToRemove);

  while (previousElements[0]) {
    previousElements[0].parentNode.removeChild(previousElements[0]);
  }
}

// Plays/Stops the music
function playStopMusic (isLocationChange) {
  if (!isLocationChange) {
    isMusicPlaying = !isMusicPlaying;

    const playMusicText = document.getElementById('play-music-text');
    playMusicText.innerText = isMusicPlaying ? 'Pause' : 'Play';
  }

  if (isMusicPlaying) {
    const musicLocation = selectedLocation || DEFAULT_MAP_MUSIC[selectedRegion];
    let selectedAreaData;

    if (selectedMode === 'tourism' || !LOCATIONS[musicLocation].catchemallData) {
      selectedAreaData = LOCATIONS[musicLocation].tourismData[selectedTourismIndex] || LOCATIONS[musicLocation].tourismData[0];
    } else {
      selectedAreaData = selectedArea ? (LOCATIONS[musicLocation].catchemallData.find((areaData) => areaData.area.value === selectedArea) || LOCATIONS[musicLocation].catchemallData[0]) : LOCATIONS[musicLocation].catchemallData[0];
    }
    const newMusicUrl = selectedAreaData.music;

    if (newMusicUrl !== musicPlayingUrl || !isLocationChange) {
      musicPlayingUrl = newMusicUrl;

      if (isLocationChange) {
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

// Gets the latest version of the Friend Areas data just in case the user has two tabs open
function reloadFriendAreas () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  friendAreas = savedShrineState.friend_areas || {};
}

// Gets the latest version of the Berry Garden data just in case the user has two tabs open
function reloadInventory () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const berryGardenState = savedShrineState.berry_garden;
  inventory = {
    berries: berryGardenState?.inventory?.berries || {},
    mulches: berryGardenState?.inventory?.mulches || {},
    friendareas: berryGardenState?.inventory?.friendareas || {},
    money: berryGardenState?.inventory?.money || 0,
  };
}

// Gets the latest version of the Maps data just in case the user has two tabs open
function reloadMaps () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const mapsState = savedShrineState.maps;
  maps = {
    kanto: mapsState?.kanto || { pokemon: {}, locations: {} },
    johto: mapsState?.johto || { pokemon: {}, locations: {} },
    hoenn: mapsState?.hoenn || { pokemon: {}, locations: {} },
    sinnoh: mapsState?.sinnoh || { pokemon: {}, locations: {} },
  };
}

// Saves the Maps changes to avoid affecting other parts of the game
function saveMaps () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  savedShrineState.maps = maps;
  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(savedShrineState));
}

// Saves the Friend Areas changes to avoid affecting other parts of the game
function saveFriendAreas () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  savedShrineState.friend_areas = friendAreas;
  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(savedShrineState));
}

// Saves the Bag changes from the Berry Garden to avoid affecting other parts of the game
function saveInventory () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  savedShrineState.berry_garden = {
    ...(savedShrineState.berry_garden || {}),
    inventory,
  };
  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(savedShrineState));
}

// Loads the game from localstorage
function loadGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const berryGardenState = savedShrineState.berry_garden;
  const friendAreasState = savedShrineState.friend_areas;
  const mapsState = savedShrineState.maps;

  inventory = {
    berries: berryGardenState?.inventory?.berries || {},
    mulches: berryGardenState?.inventory?.mulches || {},
    friendareas: berryGardenState?.inventory?.friendareas || {},
    money: berryGardenState?.inventory?.money || 0,
  };
  friendAreas = friendAreasState || {};
  maps = {
    kanto: mapsState?.kanto || { pokemon: {}, locations: {} },
    johto: mapsState?.johto || { pokemon: {}, locations: {} },
    hoenn: mapsState?.hoenn || { pokemon: {}, locations: {} },
    sinnoh: mapsState?.sinnoh || { pokemon: {}, locations: {} },
  };
}
