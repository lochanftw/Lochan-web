rocket.extend($ = rocket.$, rocket);
var arcade = {};

arcade.minesweeper = function(play_area, face) {
  play_area.preventSelect();
  this.play_area = play_area;
}

arcade.minesweeper.prototype.play_area;
arcade.minesweeper.prototype.play_table;
arcade.minesweeper.prototype.grid;
arcade.minesweeper.prototype.grid_area;
arcade.minesweeper.prototype.header_td_mine_count;
arcade.minesweeper.prototype.header_td_timer;
arcade.minesweeper.prototype.width;
arcade.minesweeper.prototype.height;
arcade.minesweeper.prototype.number_mines;
arcade.minesweeper.prototype.mine_counter;
arcade.minesweeper.prototype.mouse = {"left": false, "right": false};
arcade.minesweeper.prototype.face = null;

// Timer-related properties
arcade.minesweeper.prototype.timerInterval = null;
arcade.minesweeper.prototype.timerStarted = false;
arcade.minesweeper.prototype.gameActive = false;
arcade.minesweeper.prototype.observer = null;

arcade.minesweeper.prototype.build = function(width, height) {
  this.play_table = $.createElement("table").setAttribute({"cellspacing": 0, "cellpadding": 0}).style({"border": "1px solid black", "width": width*16 + 22,"margin": "auto"});
  var tbody = $.createElement("tbody");

  // 5 Rows
  var tr_border_top = $.createElement("tr");
  var tr_header = $.createElement("tr");
  var tr_border_middle = $.createElement("tr");
  var tr_border_bottom = $.createElement("tr");

  // Cells
  var td_border_top_left = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "0px -81px"});
  var td_border_top_right = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-26px -81px"});
  tr_border_top.appendChild(td_border_top_left);
  for(var i = 0; i < width; i++) {
    tr_border_top.appendChild($.createElement("td").style({"width": 16, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-10px -81px"}));
  }
  tr_border_top.appendChild(td_border_top_right);
  tbody.appendChild(tr_border_top);

  var td_header_left = $.createElement("td").style({"width": 10, "height": 32, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"});
  var td_header_center = $.createElement("td").style({"background-color": "#c0c0c0"}).setAttribute({"colspan": width});
  var td_header_right = $.createElement("td").style({"width": 10, "height": 32, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"});
  tr_header.appendChild(td_header_left);
  tr_header.appendChild(td_header_center);
  tr_header.appendChild(td_header_right);
  tbody.appendChild(tr_header);

  var td_border_middle_left = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-0px -91px"});
  var td_border_middle_right = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-26px -91px"});
  tr_border_middle.appendChild(td_border_middle_left);
  for(var i = 0; i < width; i++) {
    tr_border_middle.appendChild($.createElement("td").style({"background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-10px -81px"}));
  }
  tr_border_middle.appendChild(td_border_middle_right);
  tbody.appendChild(tr_border_middle);

  var tr_grid_area = $.createElement("tr");
  tr_grid_area.appendChild($.createElement("td").style({"height": 16, "width": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"}));
  this.grid_area = $.createElement("td").setAttribute({"colspan": width, "rowspan": height});
  tr_grid_area.appendChild(this.grid_area);
  tr_grid_area.appendChild($.createElement("td").style({"height": 16, "width": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"}));
  tbody.appendChild(tr_grid_area);
  for(var i = 0; i < height-1; i++) {
    tr_grid_area = $.createElement("tr");
    tr_grid_area.appendChild($.createElement("td").style({"height": 16, "width": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"}));
    tr_grid_area.appendChild($.createElement("td").style({"height": 16, "width": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-36px -81px"}));
    tbody.appendChild(tr_grid_area);
  }

  var td_border_bottom_left = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "0px -101px"});
  var td_border_bottom_right = $.createElement("td").style({"width": 10, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-26px -101px"});
  tr_border_bottom.appendChild(td_border_bottom_left);
  for(var i = 0; i < width; i++) {
    tr_border_bottom.appendChild($.createElement("td").style({"width": 16, "height": 10, "background-image": "url('/Lochan-web/nicheone/about-me/scrapbook/minesweeper/image/sprite.png')", "background-repeat": "no-repeat", "background-position": "-10px -101px"}));
  }
  tr_border_bottom.appendChild(td_border_bottom_right);
  tbody.appendChild(tr_border_bottom);

  this.play_table.appendChild(tbody);
  this.play_area.appendChild(this.play_table);

  // Header
  var header_table = $.createElement("table").setAttribute({"cellpadding": 0, "cellspacing": 0}).style({"width": "100%"});
  var header_tbody = $.createElement("tbody");
  var header_tr = $.createElement("tr");
  this.header_td_mine_count = $.createElement("td").style({"width": 53, "text-align": "center"});
  this.header_td_face = $.createElement("td").style({"text-align": "center"});
  this.header_td_timer = $.createElement("td").style({"width": 53, "text-align": "center"});
  header_tr.appendChild(this.header_td_mine_count);
  header_tr.appendChild(this.header_td_face);
  header_tr.appendChild(this.header_td_timer);
  header_tbody.appendChild(header_tr);
  header_table.appendChild(header_tbody);
  td_header_center.appendChild(header_table);
}

// Timer management methods
arcade.minesweeper.prototype.startTimer = function() {
  var self = this;
  if (!this.timerStarted && this.gameActive) {
    this.timerStarted = true;
    // Only start the actual interval if popup3 is visible
    this.updateTimerState();
  }
}

arcade.minesweeper.prototype.stopTimer = function() {
  if (this.timerInterval) {
    clearInterval(this.timerInterval);
    this.timerInterval = null;
  }
  this.timerStarted = false;
}

arcade.minesweeper.prototype.resetTimer = function() {
  this.stopTimer();
  if (this.timer) {
    this.timer.set_value(0);
  }
}

arcade.minesweeper.prototype.resetTimerDisplay = function() {
  this.stopTimer();
  // Don't reset the display value - just stop the timer
}

arcade.minesweeper.prototype.updateTimerState = function() {
  var popup3 = document.getElementById('popup3');
  var isPopupVisible = popup3 && window.getComputedStyle(popup3).display !== 'none';
  
  if (this.timerStarted && this.gameActive && isPopupVisible) {
    // Start the interval if not already running
    if (!this.timerInterval) {
      var self = this;
      this.timerInterval = setInterval(function() {
        self.timer.increment();
      }, 1000);
    }
  } else {
    // Pause the timer (stop interval but keep timerStarted flag if game is active)
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
}

arcade.minesweeper.prototype.endGame = function() {
  this.gameActive = false;
  this.stopTimer(); // Just stop the timer, don't reset the display
}

arcade.minesweeper.prototype.gameOver = function() {
  // Called when player hits a mine
  this.endGame();
  if (this.face) {
    this.face.set_state("dead");
  }
}

arcade.minesweeper.prototype.gameWon = function() {
  // Called when player wins
  this.endGame();
  if (this.face) {
    this.face.set_state("sunglasses");
  }
}

arcade.minesweeper.prototype.new_game = function(width, height, number_mines) {
  var self = this;

  // Clean up previous game
  this.resetTimer(); // Only reset timer display when starting a NEW game
  if (this.observer) {
    this.observer.disconnect();
    this.observer = null;
  }

  this.width = width;
  this.height = height;
  this.number_mines = number_mines;
  this.gameActive = true;

  this.play_area.innerHTML("");

  this.build(width, height);

  // Store the face reference
  this.face = new arcade.minesweeper.face(this, this.header_td_face);

  this.play_table.removeEventListener("mousedown,mouseup").style({"cursor": "default", "border": "1px solid #444"});
  this.play_table
    .addEventListener("mousedown", function(e) {
      if(!self.gameActive) return false;
      if(e.target === self.face.get_element()) return false;
      // Only show scared face on grid tile clicks, not anywhere
      var tile = self.grid ? self.grid.get_tile_from_td(e.target) : null;
      if(tile && e.which === 1) self.face.set_state("scared");
    })
    .addEventListener("mouseup", function(e) {
      if(!self.gameActive) return false;
      if(self.face.get_state() === "scared") {
        self.face.set_state("smile");
      }
    });

  this.mine_counter = new arcade.minesweeper.ssd(this.header_td_mine_count, number_mines);
  this.timer = new arcade.minesweeper.ssd(this.header_td_timer, 0);

  // Set up MutationObserver to watch for popup3 visibility changes
  var popup3 = document.getElementById('popup3');
  if(popup3) {
    this.observer = new MutationObserver(function() {
      self.updateTimerState();
    });
    this.observer.observe(popup3, { attributes: true, attributeFilter: ['style', 'class'] });
  }

  this.grid = new arcade.minesweeper.grid(this, this.grid_area, width, height, this.face);
  this.grid.generate(number_mines);
}

arcade.minesweeper.prototype.restart = function() {
  this.new_game(this.width, this.height, this.number_mines);
}

window.initMinesweeper = function() {
  var minesweeper = new arcade.minesweeper($("#play_area"));
  minesweeper.new_game(16, 16, 40);

  $("#button_beginner").addEventListener("click", function() {
    minesweeper.new_game(9, 9, 10);
  });
  $("#button_intermediate").addEventListener("click", function() {
    minesweeper.new_game(16, 16, 40);
  });
  $("#button_expert").addEventListener("click", function() {
    minesweeper.new_game(30, 16, 99);
  });

  $(document)
    .addEventListener("mousedown", function(e) {
      if(e.which == 1) minesweeper.mouse.left = true;
      else if(e.which == 3) minesweeper.mouse.right = true;
      
      // Don't process grid clicks if game is not active
      if (!minesweeper.gameActive) return false;
      
      if(e.target.nodeName !== "TD") return false;

      var tile = minesweeper.grid.get_tile_from_td(e.target);
      if(!tile) return false;

      // On right click, mark the tile if the right mouse is the only button down
      if(minesweeper.mouse.right && !minesweeper.mouse.left) {
        var state = tile.mark();
        if(state === "flag") minesweeper.mine_counter.decrement();
        else if(state === "question") minesweeper.mine_counter.increment();
      }

      // On left click OR if I have both mouse buttons down
      if(minesweeper.mouse.left || (minesweeper.mouse.right && minesweeper.mouse.left)) {
        var tiles_to_highlight = [];
        tiles_to_highlight.push(minesweeper.grid.get_tile_from_td(e.target));

        // If I have both mouse buttons down, add the surrounding tiles to the highlight array
        if(minesweeper.mouse.left && minesweeper.mouse.right) {
          var coordinates = minesweeper.grid.get_coordinates_from_td(e.target);
          var surrounding_tiles = minesweeper.grid.get_surrounding_tiles(coordinates.x, coordinates.y);
          tiles_to_highlight = tiles_to_highlight.concat(surrounding_tiles);
        }

        // Highlight the tiles
        for(var i in tiles_to_highlight) {
          if(tiles_to_highlight[i].highlight()) {
            minesweeper.grid.highlighted_tiles.push(tiles_to_highlight[i]);
          }
        }
      }
    })
    .addEventListener("mouseup", function(e) {
      if(e.target.nodeName !== "TD") {
        if(e.which == 1) minesweeper.mouse.left = false;
        else if(e.which == 3) minesweeper.mouse.right = false;
        return false;
      }
      
      // Don't process grid clicks if game is not active
      if (!minesweeper.gameActive) {
        if(e.which == 1) minesweeper.mouse.left = false;
        else if(e.which == 3) minesweeper.mouse.right = false;
        return false;
      }
      
      if(minesweeper.mouse.left || (minesweeper.mouse.left && minesweeper.mouse.right)) {
        var click_coordinates = minesweeper.grid.get_coordinates_from_td(e.target);

        if(click_coordinates.x === -1 || click_coordinates.y === -1) {
          if(e.which == 1) minesweeper.mouse.left = false;
          else if(e.which == 3) minesweeper.mouse.right = false;
          return false;
        }

        // Start timer on first cell click (if game is active and timer not started)
        if(minesweeper.gameActive && !minesweeper.timerStarted) {
          minesweeper.startTimer();
        }

        if(minesweeper.mouse.left && minesweeper.mouse.right) {
          var flag_count = 0;
          for(var i in minesweeper.grid.highlighted_tiles) {
            if(minesweeper.grid.highlighted_tiles[i].get_state() === "flag") flag_count++;
          }

          if(flag_count == minesweeper.grid.tiles[click_coordinates.x][click_coordinates.y].get_mine_count() && minesweeper.grid.tiles[click_coordinates.x][click_coordinates.y].is_revealed() ) {
            for(var i in minesweeper.grid.highlighted_tiles) {
              var coordinates = minesweeper.grid.get_coordinates_from_td(minesweeper.grid.highlighted_tiles[i].get_element());
              minesweeper.grid.reveal_area(coordinates.x, coordinates.y);
            }
          }
          else {
            for(var i in minesweeper.grid.highlighted_tiles) {
              minesweeper.grid.highlighted_tiles[i].unhighlight();
            }
          }

        }
        else {
          minesweeper.grid.reveal_area(click_coordinates.x, click_coordinates.y);
        }

        minesweeper.grid.highlighted_tiles = [];
      }
      if(e.which == 1) minesweeper.mouse.left = false;
      else if(e.which == 3) minesweeper.mouse.right = false;
    })
    .addEventListener("keydown", function() {

    });
};
