let uiState = {
  openMenu: '', // inventory, shop, buysell, fieldguide, encyclopedia
  openDialogueBox: '', // dialogue, dialogueoptions
  focusedPlot: '', // id of the plot without any suffix/prefix (e.g. 3_1)
  focusedDialogueOption: '',
  focusedShopButton: '',
  focusedListItem: '',
  focusedListSection: '',
  focusedPopUpOption: '',
  hasSections: true,
};

// Receives key presses and uses the right handler based on the menus active
function handleKeyboard (event) {
  const activeElement = document.activeElement;
  
  // If there's an active item, it means the player used the mouse and then the keyboard
  if (activeElement) {
    // If it's pressing space or enter, prevent the default behavior so it doesn't click the mouse-focused element
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
    }
  }

  const keyPressed = event.key.toLowerCase();
  const timeout = keyPressed === 'enter' || keyPressed === 'escape' ? 100 : 0;

  setTimeout(() => {
    // We're looking at the garden, handle key presses for it
    if (!uiState.openMenu && !uiState.openDialogueBox) {
      handleGardenKeyboard(event);
      return;
    }

    // We have a dialogue open, handle key presses for it
    if (uiState.openDialogueBox) {
      switch (uiState.openDialogueBox) {
        case 'dialogue':
          handleDialogueKeyboard(event);
          break;
        case 'dialogueoptions':
          handleDialogueOptionsKeyboard(event);
          break;
      }
      return;
    }

    // We have a menu open, handle key presses for it
    if (uiState.openMenu) {
      switch (uiState.openMenu) {
        case 'shop':
          handleShopKeyboard(event);
          break;
        case 'buysell':
          handleBuySellKeyboard(event);
          break;
        case 'buysellpopup':
          handleBuySellPopUpKeyboard(event);
          break;
        case 'inventory':
          handleInventoryKeyboard(event);
          break;
        case 'inventorypopup':
          handleInventoryPopUpKeyboard(event);
          break;
        case 'encyclopedia':
          handleEncyclopediaKeyboard(event);
          break;
        case 'fieldguide':
          handleFieldGuideKeyboard(event);
          break;
      }
      return;
    }
  }, timeout);
}

// Handles navigation between plots, starting dialogues with Zigzagoon/helper and opening menus
function handleGardenKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'f':
      // Open Field Guide
      document.getElementById('field-guide-btn').click();
      break;
    case 'b':
      // Open Bag
      document.getElementById('bag-btn').click();
      break;
    case 'e':
      // Open Encyclopedia
      document.getElementById('encyclopedia-btn').click();
      break;
    case 'h':
      // Talk to Helper
      document.getElementById(helperKey).click();
      break;
    case 'z':
      // Talk to Zigzagoon
      document.getElementById('zigzagoon').click();
      break;
    case 't':
      // Open Shop
      document.getElementById('shop-btn').click();
      break;
    case 'a':
      // Navigate plots left
      navigatePlots('left');
      break;
    case 'd':
      // Navigate plots right
      navigatePlots('right');
      break;
    case 'w':
      // Navigate plots up
      navigatePlots('up');
      break;
    case 's':
      // Navigate plots down
      navigatePlots('down');
      break;
    case 'enter':
      // Click focused plot
      document.getElementById(`plot-${uiState.focusedPlot}`)?.click();
      break;
  }
}

// Handles the enter key so it's always a click on the dialogue box even if it's not focused
function handleDialogueKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'enter':
      // Click the dialogue box
      const prefix = uiState.openMenu ? 'shop-' : '';
      const pokemonDialogue = document.getElementById(`${prefix}pokemon-dialogue`);
      const genericDialogue = document.getElementById(`${prefix}generic-dialogue`);

      if (pokemonDialogue.className.includes('closed')) {
        genericDialogue.click();
      } else {
        pokemonDialogue.click();
      }
      break;
  }
}

// Handles navigation between the options of an ongoing dialogue
function handleDialogueOptionsKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 's':
      // Down or first option
      navigateDialogueOptions('down');
      break;
    case 'w':
      // Up or last option
      navigateDialogueOptions('up');
      break;
    case 'enter':
      // Click focused option
      document.getElementById(uiState.focusedDialogueOption).click();
      break;
    case 'escape':
      // Click the option that represent the cancel
      document.getElementById('cancel-option').click();
      break;
  }
}

// Handles the Shop menu, where navigation is horizontal
function handleShopKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'd':
      // Right or first option
      navigateShop('right');
      break;
    case 'a':
      // Left or last option
      navigateShop('left');
      break;
    case 'enter':
      // Click focused item
      document.getElementById(uiState.focusedShopButton)?.click();
      break;
    case 'escape':
      // Close the shop
      document.getElementById('leave-option').click();
      break;
  }
}

// Handles the Buy/Sell menus, which have lists and sections
function handleBuySellKeyboard (event) {
  const keyPressed = event.key.toLowerCase();
  const shopModeText = document.getElementById('shop-mode');

  switch (keyPressed) {
    case 'w':
      // Navigate list up
      navigateListWithPopupMenus('up');
      break;
    case 's':
      // Navigate list down
      navigateListWithPopupMenus('down');
      break;
    case 'e':
      // Next section
      onChangeSection('next', 'shop', shopModeText.innerText.toLowerCase());
      break;
    case 'q':
      // Prev section
      onChangeSection('prev', 'shop', shopModeText.innerText.toLowerCase());
      break;
    case 'enter':
      // Click focused item
      document.getElementById(uiState.focusedListItem).childNodes[0].click();
      break;
    case 'escape':
      // Close the buy/sell menu
      document.getElementById('buy-sell-close-btn').click();
      break;
  }
}

// Handles the Buy/Sell pop-ups, which have amounts besides options
function handleBuySellPopUpKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'w':
      // Navigate options up
      navigatePopUpWithAmount('up');
      break;
    case 's':
      // Navigate options down
      navigatePopUpWithAmount('down');
      break;
    case 'd':
      // Increase number
      document.getElementById(`${uiState.focusedPopUpOption.split('-')[0]}-increase-btn`)?.click();
      break;
    case 'a':
      // Decrease number
      document.getElementById(`${uiState.focusedPopUpOption.split('-')[0]}-decrease-btn`)?.click();
      break;
    case 'enter':
      // Click focused item
      document.getElementById(uiState.focusedPopUpOption).click();
      break;
    case 'escape':
      // Close the popup
      document.getElementById(`${uiState.focusedPopUpOption.split('-')[0]}-cancel-popup-option`).click();
      break;
  }
}

// Handles the Inventory menu, which has lists and sections
function handleInventoryKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'w':
      // Navigate list up
      navigateListWithPopupMenus('up');
      break;
    case 's':
      // Navigate list down
      navigateListWithPopupMenus('down');
      break;
    case 'e':
      // Next section
      if (uiState.hasSections) {
        onChangeSection('next', 'inventory');
      }
      break;
    case 'q':
      // Prev section
      if (uiState.hasSections) {
        onChangeSection('prev', 'inventory');
      }
      break;
    case 'enter':
      // Click focused item
      document.getElementById(uiState.focusedListItem).childNodes[0].click();
      break;
    case 'escape':
      // Close the Inventory menu
      document.getElementById('inventory-close-btn').click();
      break;
  }
}

// Handles the Inventory pop-ups, which only have options
function handleInventoryPopUpKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'w':
      // Navigate options up
      navigatePopUpWithoutAmount('up');
      break;
    case 's':
      // Navigate options down
      navigatePopUpWithoutAmount('down');
      break;
    case 'enter':
      // Click focused item
      document.getElementById(uiState.focusedPopUpOption).click();
      break;
    case 'escape':
      // Close the popup
      document.getElementById(`${uiState.focusedPopUpOption.split('-')[0]}-cancel-popup-option`).click();
      break;
  }
}

// Handles the Encyclopedia menu, which only has a list
function handleEncyclopediaKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'w':
      // Navigate list up
      navigateListWithoutPopupMenus('up');
      break;
    case 's':
      // Navigate list down
      navigateListWithoutPopupMenus('down');
      break;
    case 'escape':
      // Close the Encyclopedia menu
      document.getElementById('encyclopedia-close-btn').click();
      break;
  }
}

// Handles the Field Guide menu, which only has a list
function handleFieldGuideKeyboard (event) {
  const keyPressed = event.key.toLowerCase();

  switch (keyPressed) {
    case 'w':
      // Navigate list up
      navigateListWithoutPopupMenus('up');
      break;
    case 's':
      // Navigate list down
      navigateListWithoutPopupMenus('down');
      break;
    case 'escape':
      // Close the Field Guide menu
      document.getElementById('field-guide-close-btn').click();
      break;
  }
}

// Navigates the options available during a dialogue
function navigateDialogueOptions (direction) {
  // Get dialogue options that isn't closed
  const currentFocusedDialogueOption = uiState.focusedDialogueOption;
  const visibleDialogueOptions = document.querySelectorAll('.options-menu:not(.closed)').item(0);

  // Get options inside the visible menu
  const options = visibleDialogueOptions.firstElementChild.children;
  const optionsLength = options.length;

  // Based on the currently focusedListItem and the direction, get the new focusedListItem
  for (let i = 0; i < optionsLength; i++) {
    if (options[i].id === currentFocusedDialogueOption) {
      let nextIndex;

      if (direction === 'down') {
        nextIndex = i < optionsLength - 1 ? i + 1 : 0;
      } else {
        nextIndex = i <= 0 ? optionsLength - 1 : i - 1;
      }

      uiState.focusedDialogueOption = options[nextIndex].id;
    }
  }

  // Update the UI to reflect what's focused
  activateElements('dialogue-option', [uiState.focusedDialogueOption]);
}

// Navigates the entrance menu of the Shop
function navigateShop (direction) {
  // Get items-list that isn't closed
  const currentFocusedListItem = uiState.focusedShopButton;

  if (currentFocusedListItem) {
    const visibleList = document.getElementById('shop-options');

    // Get items inside the visible list
    const items = visibleList.children;
    const itemsLength = items.length;

    // Based on the currently focusedListItem and the direction, get the new focusedListItem
    for (let i = 0; i < itemsLength; i++) {
      if (items[i].id === currentFocusedListItem) {
        let nextIndex;

        if (direction === 'right') {
          nextIndex = i < itemsLength - 1 ? i + 1 : 0;
        } else {
          nextIndex = i <= 0 ? itemsLength - 1 : i - 1;
        }

        uiState.focusedShopButton = items[nextIndex].id;
      }
    }
  } else {
    uiState.focusedShopButton = 'buy-option';
  }

  // Update the UI to reflect what's focused
  activateElements('option', [uiState.focusedShopButton]);
}

// Navigates a list of items that has a pop-up associated to each element (Inventory, Buy, Sell)
function navigateListWithPopupMenus (direction) {
  // Get items-list that isn't closed
  const currentFocusedListItem = uiState.focusedListItem;
  let nextFocusedListItem;
  const visibleList = document.querySelectorAll('.items-list:not(.closed)').item(0);

  // Get items inside the visible list
  const items = visibleList.children;
  const itemsLength = items.length;

  // Based on the currently focusedListItem and the direction, get the new focusedListItem
  for (let i = 0; i < itemsLength; i++) {
    if (items[i].id === currentFocusedListItem) {
      let nextIndex;

      if (direction === 'down') {
        nextIndex = i < itemsLength - 1 ? i + 1 : 0;
      } else {
        nextIndex = i <= 0 ? itemsLength - 1 : i - 1;
      }

      nextFocusedListItem = items[nextIndex].id;
    }
  }

  // Update the UI to reflect what's focused
  const menu = uiState.openMenu === 'inventory' ? 'inventory' : 'shop';
  updateVisibleItemDetails(menu, nextFocusedListItem.split('-').pop(), uiState.focusedListSection);
}

// Navigates a list of items that has no pop-up menus (Encyclopedia, Field Guide)
function navigateListWithoutPopupMenus (direction) {
  // Get items-list that isn't closed
  const currentFocusedListItem = uiState.focusedListItem;
  let nextFocusedListItem;
  const visibleList = document.getElementById(uiState.openMenu === 'encyclopedia' ? 'encyclopedia-berries-list' : 'guides-list');

  // Get items inside the visible list
  const items = visibleList.children;
  const itemsLength = items.length;

  // Based on the currently focusedListItem and the direction, get the new focusedListItem
  for (let i = 0; i < itemsLength; i++) {
    if (items[i].id === currentFocusedListItem) {
      let nextIndex;

      if (direction === 'down') {
        nextIndex = i < itemsLength - 1 ? i + 1 : 0;
      } else {
        nextIndex = i <= 0 ? itemsLength - 1 : i - 1;
      }

      nextFocusedListItem = items[nextIndex].id;
    }
  }

  // Update the UI to reflect what's focused
  if (uiState.openMenu === 'encyclopedia') {
    onEncyclopediaItemClicked(nextFocusedListItem.split('-').pop());
  } else {
    onFieldGuideItemClicked(nextFocusedListItem.split('-').pop());
  }
}

// Navigates a list pop-up that has no amount controls (Inventory)
function navigatePopUpWithoutAmount (direction) {
  // Get the item menu that isn't closed
  const currentFocusedPopUpOption = uiState.focusedPopUpOption;
  const visibleItemMenu = document.querySelectorAll('.item-menu:not(.closed)').item(0);

  // Get options inside the visible menu
  const options = visibleItemMenu.children;
  const optionsLength = options.length;

  // Based on the currentFocusedPopUpOption and the direction, get the new focusedPopUpOption
  for (let i = 0; i < optionsLength; i++) {
    if (options[i].id === currentFocusedPopUpOption) {
      let nextIndex;

      if (direction === 'down') {
        nextIndex = i < optionsLength - 1 ? i + 1 : 0;
      } else {
        nextIndex = i <= 0 ? optionsLength - 1 : i - 1;
      }

      uiState.focusedPopUpOption = options[nextIndex].id;
    }
  }

  // Update the UI to reflect what's focused
  activateElements('item-menu-btn', [uiState.focusedPopUpOption]);
}

// Navigates a list pop-up that has amount controls (Buy, Sell)
function navigatePopUpWithAmount (direction) {
  // Get the item menu that isn't closed
  const currentFocusedPopUpOption = uiState.focusedPopUpOption;
  const visibleItemMenu = document.querySelectorAll('.item-menu:not(.closed)').item(0);

  // Get options inside the visible menu
  const options = visibleItemMenu.firstChild.lastChild.children;
  const optionsLength = options.length;

  // Based on the currentFocusedPopUpOption and the direction, get the new focusedPopUpOption
  for (let i = 0; i < optionsLength; i++) {
    if (options[i].id === currentFocusedPopUpOption) {
      let nextIndex;

      if (direction === 'down') {
        nextIndex = i < optionsLength - 1 ? i + 1 : 0;
      } else {
        nextIndex = i <= 0 ? optionsLength - 1 : i - 1;
      }

      uiState.focusedPopUpOption = options[nextIndex].id;
    }
  }

  // Update the UI to reflect what's focused
  activateElements('item-menu-btn', [uiState.focusedPopUpOption]);
}

// Navigates the garden plots
function navigatePlots (direction) {
  let focusedPlot = uiState.focusedPlot;

  if (!focusedPlot) {
    // Start at the top left
    focusedPlot = '3_1';
  } else {
    const [row, column] = focusedPlot.split('_').map((e) => parseInt(e));

    switch (direction) {
      case 'left':
        focusedPlot = column === 1 ? `${row}_9` : `${row}_${column - 1}`;
        break;
      case 'right':
        focusedPlot = column === 9 ? `${row}_1` : `${row}_${column + 1}`;
        break;
      case 'up':
        focusedPlot = row === 3 ? `1_${column}` : `${row + 1}_${column}`;
        break;
      case 'down':
        focusedPlot = row === 1 ? `3_${column}` : `${row - 1}_${column}`;
        break;
    }
  }

  activateElements('plot-btn', [`plot-${focusedPlot}`]);
  uiState.focusedPlot = focusedPlot;
}
