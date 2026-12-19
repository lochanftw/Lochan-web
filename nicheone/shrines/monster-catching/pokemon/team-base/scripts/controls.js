const LOCALSTORAGE_KEY = 'pkmn-shrine';

let scaleSelected = 3;
let wallMaterialSelected = 'tree';
let floorMaterialSelected = 'tree';
let layoutSelected = 'layout_1';
let decorationSelected = 'small_desk';
let teamBaseElementFocused = '';
let teamBaseDemo = {};
let roomSelected = 'room_0';
let decorationPlaced = {};
let highestZIndex = 1;
let isEditing = false;

// Loads the Scale dropdown
function loadScales () {
  const select = document.getElementById('scale');
  ['1', '2', '3'].forEach((scale) => {
    const option = document.createElement('option');
    option.value = scale;
    option.innerHTML = `x${scale}`;
    option.selected = scale === scaleSelected.toString();
    select.appendChild(option);
  });
}

// Loads the Layout dropdown
function loadLayouts () {
  const select = document.getElementById('layout');
  Object.entries(LAYOUTS).forEach(([value, { name }]) => {
    const option = document.createElement('option');
    option.value = value;
    option.innerHTML = name;
    option.selected = value === layoutSelected;
    select.appendChild(option);
  });
}

// Loads the Wall and Floor Material dropdowns
function loadMaterials () {
  ['wall', 'floor'].forEach((prefix) => {
    const select = document.getElementById(`${prefix}-material`);
    Object.entries(MATERIALS).forEach(([value, { name }]) => {
      const option = document.createElement('option');
      option.value = value;
      option.innerHTML = name;
      option.selected = 
        (prefix === 'wall' && wallMaterialSelected === value) || 
        (prefix === 'floor' && floorMaterialSelected === value);
      select.appendChild(option);
    });
  });
}

// Loads the Decoration Type dropdown
function loadDecorationTypes () {
  const select = document.getElementById('decoration-type');
  Object.entries(DECORATION_TYPES).forEach(([value, label]) => {
    const option = document.createElement('option');
    option.value = value;
    option.innerHTML = label;
    option.selected = value === 'desk';
    select.appendChild(option);
  });
}

// Loads all the decoration dropdowns (Desk, Chair, Ornament, etc.)
function loadDecorations () {
  Object.keys(DECORATION_TYPES).forEach((prefix) => {
    const select = document.getElementById(`${prefix}-decoration`);
    Object.entries(DECORATIONS).forEach(([value, { name, type }]) => {
      if (prefix === type) {
        const option = document.createElement('option');
        option.value = value;
        option.innerHTML = name;
        select.appendChild(option);
      }
    });
  });
};

// Updates the selected scale and re-renders the base
function onScaleChange (event) {
  const newScale = parseInt(event.value);

  // Reposition the decorations based on the scale
  Object.keys(decorationPlaced).forEach((decorationId) => {
    const previousScaleData = decorationPlaced[decorationId];
    decorationPlaced[decorationId] = {
      ...previousScaleData,
      startX: (parseInt(previousScaleData.startX || 0) / scaleSelected) * newScale,
      startY: (parseInt(previousScaleData.startY || 0) / scaleSelected) * newScale,
      offsetLeft: (parseInt(previousScaleData.offsetLeft || 0) / scaleSelected) * newScale,
      offsetTop: (parseInt(previousScaleData.offsetTop || 0) / scaleSelected) * newScale,
    };
  });

  // Apply the scale change and redraw everything
  scaleSelected = newScale;
  renderTeamBaseLayout();
  renderPreviousDecoration();
}

// Updates the selected base layout and re-renders the base
function onLayoutChange (event) {
  layoutSelected = event.value;
  onClearRoomClick();
  renderTeamBaseLayout();
}

// Updates the selected wall material and re-renders the base
function onWallMaterialChange (event) {
  wallMaterialSelected = event.value;
  renderTeamBaseLayout();
}

// Updates the selected floor material and re-renders the base
function onFloorMaterialChange (event) {
  floorMaterialSelected = event.value;
  renderTeamBaseLayout();
}

// Updates the selected decoration type and shows the right Decoration dropdown
function onDecorationTypeChange (event) {
  activateElements('decoration-control', [`${event.value}-control`]);
  decorationSelected = Object.entries(DECORATIONS).find(([_value, { type }]) => type === event.value)[0];
  setSelectedOption(`${event.value}-decoration`, decorationSelected);
  onDecorationChange({ value: decorationSelected });
}

// Updates the selected decoration and renders its preview
function onDecorationChange (event) {
  decorationSelected = event.value;
  const decorationPreview = document.getElementById('decoration-preview');
  const { name, coordinates: { x, y }, size: { width, height }} = DECORATIONS[decorationSelected];

  decorationPreview.title = `${name} preview`;
  decorationPreview.style.width = `${width * TILE_SIZE}px`;
  decorationPreview.style.height = `${height * TILE_SIZE}px`;
  decorationPreview.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/team-base/secret_base_decorations.png)`;
  decorationPreview.style.backgroundPositionY = `${-(y * TILE_SIZE)}px`;
  decorationPreview.style.backgroundPositionX = `${-(x * TILE_SIZE)}px`;

  const previewControl = document.getElementById('preview-control');
  previewControl.style.minHeight = `${height * TILE_SIZE * scaleSelected}px`;
}

// Handle pressing a decoration placed on the Team Base (only in Edit mode)
function onPointerDown (event, element) {
  event.preventDefault();
  if (!isEditing) return;

  teamBaseElementFocused = element.id;
  selectElements('decoration-sprite active', [teamBaseElementFocused]);
  decorationPlaced[element.id].isDragging = true;
  
  // Move to front
  highestZIndex++;
  element.style.zIndex = highestZIndex;
  decorationPlaced[element.id].zIndex = highestZIndex;

  // Save the position of the decoration and the pointer
  decorationPlaced[element.id].startX = event.clientX;
  decorationPlaced[element.id].startY = event.clientY;
  decorationPlaced[element.id].offsetLeft = element.offsetLeft;
  decorationPlaced[element.id].offsetTop = element.offsetTop;

  // Listen to what the poitner is doing
  element.setPointerCapture(event.pointerId);
}

// Handle dragging the pressed decoration on the Team Base (only in Edit mode)
function onPointerMove (event, element) {
  event.preventDefault();
  if (!isEditing) return;

  if (!decorationPlaced[element.id].isDragging) return;

  const container = document.getElementById('base-container');
  
  // Get the distances by which the pointer moved
  const distanceX = event.clientX - decorationPlaced[element.id].startX;
  const distanceY = event.clientY - decorationPlaced[element.id].startY;

  // Calculate the new offsets based on those distances
  let newLeft = decorationPlaced[element.id].offsetLeft + distanceX;
  let newTop = decorationPlaced[element.id].offsetTop + distanceY;

  // Calculate the real position of the element by ensuring it doesn't leave the Team Base
  const maxLeft = container.clientWidth - element.offsetWidth;
  const maxTop = container.clientHeight - element.offsetHeight;

  newLeft = Math.max(0, Math.min(newLeft, maxLeft));
  newTop = Math.max(0, Math.min(newTop, maxTop));

  // Apply the real position
  element.style.left = `${newLeft}px`;
  element.style.top = `${newTop}px`;
}

// Handle releasing the decoration on the Team Base (only in Edit mode)
function onPointerUp (event, element) {
  event.preventDefault();

  if (decorationPlaced[element.id].isDragging) {
    decorationPlaced[element.id].isDragging = false;
    element.releasePointerCapture(event.pointerId);
    decorationPlaced[element.id].startX = event.clientX;
    decorationPlaced[element.id].startY = event.clientY;
    decorationPlaced[element.id].offsetLeft = element.offsetLeft;
    decorationPlaced[element.id].offsetTop = element.offsetTop;
  }
};

// Handles actions coming from decoration clicks
function onActionTriggered (action) {
  const [actionType, actionDetail] = action.split('-');

  switch (actionType) {
    case 'text':
      document.getElementById('view-controls').style.display = 'none';   
      document.getElementById('interaction-controls').style.display = 'flex';   
      document.getElementById('interaction-text').innerHTML = DECORATION_TEXTS[actionDetail];
      break;
    case 'sfx':
      DECORATION_SFX[actionDetail]?.play().catch(() => {});
      break;
    case 'animation':
      // TODO: this would trigger a CSS animation
      break;
    case 'close_interaction':
      document.getElementById('view-controls').style.display = 'flex';   
      document.getElementById('interaction-controls').style.display = 'none';   
      break;
  }
}

// Handles clicking on a decoration element (only in View mode)
function onDecorationSpriteClick (decorationId) {
  const { key } = decorationPlaced[decorationId];
  const { actions } = DECORATIONS[key];
  actions.split(',').forEach((action) => onActionTriggered(action));
}

// Makes the given element (a decoration) draggable
function makeDraggable(element) {
  decorationPlaced[element.id] = {
    ...decorationPlaced[element.id],
    isDragging: false,
    startX: parseInt(decorationPlaced[element.id]?.startX || 0),
    startY: parseInt(decorationPlaced[element.id]?.startY || 0),
    offsetLeft: parseInt(decorationPlaced[element.id]?.offsetLeft || 0),
    offsetTop: parseInt(decorationPlaced[element.id]?.offsetTop || 0),
  };

  element.onpointerdown = isEditing ? (event) => onPointerDown(event, element) : null;
  element.onpointermove = isEditing ? (event) => onPointerMove(event, element) : null;
  element.onpointerup = isEditing ? (event) => onPointerUp(event, element) : null;
  element.onpointercancel = isEditing ? (event) => onPointerUp(event, element) : null;
  element.ondragstart = isEditing ? (event) => event.preventDefault() : null;
  element.onclick = isEditing ? null : () => onDecorationSpriteClick(element.id);
}

// Adds the selected decoration to the base
function onAddDecorationClick () {
  const decorationId = generateId();
  addDecoration(decorationId, decorationSelected);
  selectElements('decoration-sprite active', [decorationId]);
}

// Removes the focused decoration element from the base
function onRemoveDecorationClick () {
  if (teamBaseElementFocused) {
    delete decorationPlaced[teamBaseElementFocused];
    document.getElementById(teamBaseElementFocused).outerHTML = "";
    teamBaseElementFocused = undefined;
  }
}

// Activates the Edit mode
function onEditClick () {
  isEditing = true;
  updateModeControls();

  // Ensure the selections of the dropdowns match the rendered data
  setSelectedOption('scale', scaleSelected);
  setSelectedOption('layout', layoutSelected);
  setSelectedOption('wall-material', wallMaterialSelected);
  setSelectedOption('floor-material', floorMaterialSelected);
  setSelectedOption('decoration-type', 'desk');
  onDecorationTypeChange({ value: 'desk' });
}

// Deactivates the Edit mode without saving any changes
function onCancelClick () {
  isEditing = false;

  // Clear everything as a way to remove changes
  onClearRoomClick();

  // Recover the original decoration from the saved data and apply it
  loadGame();
  document.getElementById('room-name').innerHTML = nameSelected;
  renderTeamBaseLayout();
  renderPreviousDecoration();

  // Change the controls to View mode
  updateModeControls();
}

// Saves the changes done in the decoration 
function onSaveClick () {
  saveGame();
  isEditing = false;
  updateModeControls();
}

// Removes all the decoration from the room
function onClearRoomClick () {
  Object.keys(decorationPlaced).forEach((decorationId) => {
    teamBaseElementFocused = decorationId;
    onRemoveDecorationClick();
  })
}

// Renders the Team Base background (not the decorations placed)
function renderTeamBaseLayout () {
  const { layout } = LAYOUTS[layoutSelected];
  const layoutWidth = layout[0].length;
  const layoutHeight = layout.length;

  const sprites = new Image();
  sprites.src = '/Lochan-web/nicheone/assets/shrines/pokemon/team-base/secret_base_tiles.png';

  sprites.onload = () => {
    // Resize the canvas to match the layout's size
    canvas = document.getElementById('team-base-layout');
    canvas.width = layoutWidth * TILE_SIZE * scaleSelected;
    canvas.height = layoutHeight * TILE_SIZE * scaleSelected;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled  = false;

    // Render the floor so it draws as many floor titles necessary to cover the base
    const { x, y } = TILE_COORDINATES.floor;
    const floorMaterialOffset = MATERIALS[floorMaterialSelected].offset * TILES_PER_MATERIAL;
    [...Array(layoutHeight).keys()].forEach((canvasY) => {
      [...Array(layoutWidth).keys()].forEach((canvasX) => {
        drawElement(ctx, sprites, canvasX, canvasY, x, y + floorMaterialOffset);
      });
    });

    // Render the layout based on the type of tiles that should appear
    const wallMaterialOffset = MATERIALS[wallMaterialSelected].offset * TILES_PER_MATERIAL;
    layout.forEach((row, canvasY) => {
      row.forEach((column, canvasX) => {
        if (TILE_COORDINATES[column]) {
          const { x: tileX, y: tileY } = TILE_COORDINATES[column];
          drawElement(ctx, sprites, canvasX, canvasY, tileX, tileY + wallMaterialOffset);
        }
      });
    });
  };
}

// Draws a tile of the Team Base layout
function drawElement (ctx, image, canvasX, canvasY, xTile, yTile) {
  ctx.drawImage(
    image,
    xTile * TILE_SIZE,
    yTile * TILE_SIZE,
    TILE_SIZE,
    TILE_SIZE,
    canvasX * TILE_SIZE * scaleSelected,
    canvasY * TILE_SIZE * scaleSelected,
    TILE_SIZE * scaleSelected,
    TILE_SIZE * scaleSelected,
  );
};

// Adds a decoration to the Team Base
function addDecoration (decorationId, decorationKey) {
  const { name, coordinates: { x, y }, size: { width, height }} = DECORATIONS[decorationKey];

  const baseContainer = document.getElementById('base-container');
  const decorationSprite = document.createElement('div');

  // Set the data of the decoration element in the state
  decorationPlaced[decorationId] = { ...decorationPlaced[decorationId], key: decorationKey };
  teamBaseElementFocused = decorationId;

  // Configure general details for the sprite
  decorationSprite.id = decorationId;
  decorationSprite.className = isEditing ? 'decoration-sprite active' : 'decoration-sprite';
  decorationSprite.style.scale = scaleSelected;
  decorationSprite.title = `${name}`;
  decorationSprite.style.width = `${width * TILE_SIZE}px`;
  decorationSprite.style.height = `${height * TILE_SIZE}px`;
  decorationSprite.style.backgroundImage = `url(/Lochan-web/nicheone/assets/shrines/pokemon/team-base/secret_base_decorations.png)`;
  decorationSprite.style.backgroundPositionY = `${-(y * TILE_SIZE)}px`;
  decorationSprite.style.backgroundPositionX = `${-(x * TILE_SIZE)}px`;

  // If there was previous state data for the sprite created (loading from localStorage), use it
  if (decorationPlaced[decorationId].offsetLeft) {
    decorationSprite.style.left = `${decorationPlaced[decorationId].offsetLeft}px`;
  }
  if (decorationPlaced[decorationId].offsetTop) {
    decorationSprite.style.top = `${decorationPlaced[decorationId].offsetTop}px`;
  }
  if (decorationPlaced[decorationId].zIndex) {
    decorationSprite.style.zIndex = decorationPlaced[decorationId].zIndex;
    highestZIndex = decorationPlaced[decorationId].zIndex > highestZIndex ? decorationPlaced[decorationId].zIndex : highestZIndex;
  } else {
    decorationSprite.style.zIndex = highestZIndex;
  }

  // Make it draggable and place it above the Team Base layout
  makeDraggable(decorationSprite);
  baseContainer.appendChild(decorationSprite);
}

// Generates a random UUID
function generateId () {
  return "10000000-1000-4000-8000-100000000000".replace(
    /[018]/g,
    (c) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
  );
};

// Gets all the elements of the given class and actives (different color, visible, etc.) the ones with matching Ids
function activateElements (classToCheck, idsToActivate) {
  var elementsToUpdate = document.getElementsByClassName(classToCheck);

  for (var index = 0; index < elementsToUpdate.length; index++) {
    if (idsToActivate.includes(elementsToUpdate[index].id) || idsToActivate.includes('all')) {
      elementsToUpdate[index].className = `${classToCheck} active`;
    } else {
      elementsToUpdate[index].className = classToCheck;
    }
  }
}

// Gets all the elements of the given class and selects it (for decorations) the ones with matching Ids
function selectElements (classToCheck, idsToActivate) {
  var elementsToUpdate = document.getElementsByClassName(classToCheck);

  for (var index = 0; index < elementsToUpdate.length; index++) {
    if (idsToActivate.includes(elementsToUpdate[index].id) || idsToActivate.includes('all')) {
      elementsToUpdate[index].className = `${classToCheck} selected`;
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

// Sets the selected option (by optionId) of a given dropdown (by selectId)
function setSelectedOption (selectId, optionId) {
  const select = document.getElementById(selectId);
  Array.from(select.options).forEach((option) => {
    option.selected = option.value === optionId.toString();
  });
}

// Renders the previously saved decoration
function renderPreviousDecoration () {
  removePreviousElementsByClassName('decoration-sprite');
  Object.entries(decorationPlaced).forEach(([decorationId, { key }]) => {
    addDecoration(decorationId, key);
  });
}

// Shows/Hides the controls available in the UI based on the mode selected (View/Edit)
function updateModeControls () {
  // Show the right mode buttons (View/Edit modes)
  document.getElementById('edit-control').style.display = isEditing ? 'none' : 'flex';
  document.getElementById('save-control').style.display = isEditing ? 'flex' : 'none';
  document.getElementById('cancel-control').style.display = isEditing ? 'flex' : 'none';

  // Show the right preview controls (interact with decoration or edit it)
  document.getElementById('view-controls').style.display = isEditing ? 'none' : 'flex';
  document.getElementById('interaction-controls').style.display = 'none';
  document.getElementById('edit-controls').style.display = isEditing ? 'flex' : 'none';

  // Show the right room controls (allowing to remove decoration or not)
  document.getElementById('room-controls').style.display = isEditing ? 'flex' : 'none';

  // Apply the right cursor style and draggability for the decoration sprites
  activateElements('decoration-sprite', isEditing ? ['all'] : []);
  Object.keys(decorationPlaced).forEach((decorationId) => makeDraggable(document.getElementById(decorationId)));
}

// Initializes the Team Base appearance
function onInitBase () {
  updateModeControls();

  // Load game data
  loadGame();

  // Load dropdown contents
  loadScales();
  loadLayouts();
  loadMaterials();
  loadDecorationTypes();
  loadDecorations();

  // Render the preview of the default decoration selected
  onDecorationChange({ value: decorationSelected });

  // Render the Team Base based on saved data or defaults
  document.getElementById('room-name').innerHTML = nameSelected;
  renderTeamBaseLayout();
  renderPreviousDecoration();
}

// Saves the game in localstorage
function saveGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};

  // JSON.parse doesn't like decimals, so doing some rounding before saving
  const decoration = {};
  Object.entries(decorationPlaced).forEach(([id, data]) => {
    decoration[id] = {
      ...data,
      startX: Math.round(data.startX),
      startY: Math.round(data.startY),
      offsetLeft: Math.round(data.offsetLeft),
      offsetTop: Math.round(data.offsetTop),
    }
  });

  // Save the state in the UI (for the Cancel functionality) and in localStorage
  teamBaseDemo = {
    room_0: {
      name: nameSelected,
      scale: scaleSelected,
      layout: layoutSelected,
      wallMaterial: wallMaterialSelected,
      floorMaterial: floorMaterialSelected,
      decoration,
      updatedAt: (new Date()).toISOString(),
    }
  };

  localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify({
    ...savedShrineState,
    team_base_demo: teamBaseDemo,
  }));
}

// Loads the game from localstorage
function loadGame () {
  const rawSavedShrineState = localStorage.getItem(LOCALSTORAGE_KEY);
  const savedShrineState = rawSavedShrineState ? JSON.parse(rawSavedShrineState) : {};
  const teamBaseDemoState = savedShrineState.team_base_demo;

  teamBaseDemo = teamBaseDemoState || { 
    room_0: {
      name: 'Demo Room',
      scale: 3,
      layout: 'layout_1',
      wallMaterial: 'tree',
      floorMaterial: 'tree',
      decoration: {},
    }
  };
  nameSelected = teamBaseDemo[roomSelected]?.name;
  scaleSelected = teamBaseDemo[roomSelected]?.scale;
  layoutSelected = teamBaseDemo[roomSelected]?.layout;
  wallMaterialSelected = teamBaseDemo[roomSelected]?.wallMaterial;
  floorMaterialSelected = teamBaseDemo[roomSelected]?.floorMaterial;
  decorationPlaced = teamBaseDemo[roomSelected]?.decoration;
}
