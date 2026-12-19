const MUSIC = 'https://dl.dropboxusercontent.com/scl/fi/wkxvxozjqvrnvi78ztol0/14.-Pok-mon-Square.mp3?rlkey=b7c91yhwe3tpkv788suqccigt&st=m0w7puc2&dl=0';
const LOCALSTORAGE_KEY = 'pkmn-shrine';

let ownedFriendAreas;
let mode;

// Presents the expected Friend Area buttons in the page
function loadMap () {
  loadGame();
  const requestedMode = new URLSearchParams(location.search).get('mode');
  if (requestedMode === 'demo' || requestedMode === 'collection') mode = requestedMode;
  document.getElementById('mode').value = mode;

  const friendAreasToShow = mode === 'collection' ? ownedFriendAreas : FRIEND_AREAS;
  renderFriendAreaButtons(friendAreasToShow);
}

// Renders the buttons for the Friend Areas that should show
function renderFriendAreaButtons (friendAreasToShow) {
  const friendAreasContainer = document.getElementById('friend-areas-container');
  const mobileFriendAreasContainer = document.getElementById('mobile-area-buttons-container');

  removePreviousElementsByClassName('friend-area-button-container');
  removePreviousElementsByClassName('mobile-area-btn');

  const visibleAreas = Object.entries(FRIEND_AREAS).filter(([area]) => Object.hasOwn(friendAreasToShow, area));
  const areaUrl = area => `area/?mode=${mode}#${area}`;

  // Desktop buttons
  [...visibleAreas]
    .sort(([, a], [, b]) => b.coordinates.y - a.coordinates.y)
    .forEach(([area, areaData]) => {
        const link = document.createElement('a');
        link.id = area;
        link.href = areaUrl(area);
        link.ariaLabel = `Navigate to ${areaData.name}`;
        link.className = 'friend-area-button-container';
        link.style.left = `${areaData.coordinates.x}%`;
        link.style.top = `${areaData.coordinates.y}%`;

        const tooltipContainer = document.createElement('div');

        const areaName = document.createElement('span');
        areaName.textContent = areaData.name;

        tooltipContainer.appendChild(areaName);
        link.appendChild(tooltipContainer);
        friendAreasContainer.appendChild(link);
    });

  // Mobile and tablet buttons
  for (const [area, areaData] of visibleAreas) {
      const link = document.createElement('a');
      link.textContent = areaData.name;
      link.href = areaUrl(area);
      link.ariaLabel = `Navigate to ${areaData.name}`;
      link.className = 'mobile-area-btn';
      mobileFriendAreasContainer.appendChild(link);
  }

  // Show a warning message if no Friend Areas are owned
  document.getElementById('no-friend-areas').style.display = visibleAreas.length === 0 ? 'flex' : 'none';
}

// Updates the Friend Areas visible based on the mode selected
function onModeChange (event) {
  mode = event.value;
  const url = new URL(location.href);
  url.searchParams.set('mode', mode);
  history.replaceState(null, '', url);
  saveGame();

  const friendAreasToShow = mode === 'collection' ? ownedFriendAreas : FRIEND_AREAS;
  renderFriendAreaButtons(friendAreasToShow);
}

// Removes all the HTML elements with a given classname
function removePreviousElementsByClassName (classToRemove) {
  var previousElements = document.getElementsByClassName(classToRemove);

  while (previousElements[0]) {
    previousElements[0].parentNode.removeChild(previousElements[0]);
  }
}

// Saves the game in localstorage
function saveGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};

  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify({
    ...savedShrineState,
    friend_areas_mode: mode,
  }));
}

// Loads the game from localstorage
function loadGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const friendAreasState = savedShrineState?.friend_areas;
  const friendAreasMode = savedShrineState?.friend_areas_mode;

  ownedFriendAreas = friendAreasState || {};
  mode = ['demo', 'collection'].includes(friendAreasMode)
    ? friendAreasMode
    : Object.keys(ownedFriendAreas).length ? 'collection' : 'demo';
}
