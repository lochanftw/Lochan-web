# Gameboy Cartridge Shape

For my <a href="/Lochan-web/nicheone/blog/reviews" target="_target">Reviews</a> page, I have a set of cartridge-looking links. Something like this:

<div class="cartridge">
  <span class="shadow"></span>
  <div class="top-border">
    <span class="clipped"></span>
  </div>
  <div class="branding">
    <div class="lines">
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
    </div>
    <div class="game-type">
      <p>OTHER</p>
    </div>
  </div>
  <div class="central-area">
    <div class="game-image">
      <img src="/Lochan-web/nicheone/assets/blog/reviews/games/digimon-vital-bracelet/cartridge.webp" alt="Digimon Vital Bracelet cover">
    </div>
  </div>
  <div class="details">
    <span class="left"></span>
    <span class="right"></span>
    <span class="bottom-arrow"></span>
  </div>
</div>

## TL;DR

If you only want to use it, put this code in your CSS:

```css
:root {
  --cartridge-light-color: #a7a9ac;
  --cartridge-medium-color: #939598;
  --cartridge-dark-color: #828487;
  --secondary-color: #FBA250;
}

#content > #entries > a {
  @media screen and (max-width: 300px) {
    width: 100%;
  }
}

.cartridge {
  width: 250px;
  aspect-ratio: 0.88;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  

  @media screen and (max-width: 300px) {
    width: 100%;
  }
}

.cartridge:hover > .shadow {
  position: absolute;
  z-index: -1;
  bottom: 0;
  box-shadow: 0 4px 20px var(--secondary-color);
  width: 250px;
  aspect-ratio: 0.9;
}

.cartridge > .top-border {
  width: 100%;
  display: flex;
  justify-content: flex-start;
}

.cartridge > .top-border > .clipped {
  width: 91%;
  aspect-ratio: 17.3;
  background-color: var(--cartridge-light-color);
  border-radius: 3px 3px 0 0;
}

.cartridge > .branding {
  width: 100%;
  aspect-ratio: 5;
  background-color: var(--cartridge-light-color);
  position: relative;
  display: flex;
  justify-content: center;
  border-top-right-radius: 3px;
}

.cartridge > .branding > .lines {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 5% 0;
  gap: 2px;
}

.cartridge > .branding > .lines > .line {
  height: 6px;
  width: 100%;
  background-color: var(--cartridge-dark-color);
}

.cartridge > .branding > .game-type {
  background-color: var(--cartridge-medium-color);
  width: 200px;
  aspect-ratio: 3.7;
  border: 4px solid var(--cartridge-light-color);
  border-radius: 30px;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cartridge > .branding > .game-type > p {
  color: var(--cartridge-light-color);
  margin: 0;
  font-family: Gill Sans, Gill Sans MT, Calibri, sans-serif;
  font-style: italic; 
}

.cartridge > .central-area {
  width: 100%;
  aspect-ratio: 1.5;
  background-color: var(--cartridge-light-color);
  display: flex;
  justify-content: center;
  align-items: center;
}

.cartridge > .central-area > .game-image {
  width: 77%;
  aspect-ratio: 1.1;
  background-color: var(--cartridge-medium-color);
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.cartridge > .central-area > .game-image > img {
  object-fit: cover;
  padding: 3px;
  width: calc(100% - 6px);
  height: calc(100% - 6px);
  border-radius: 4px;
}

.cartridge > .details {
  position: relative;
  width: 100%;
  aspect-ratio: 7.6;
  background-color: var(--cartridge-light-color);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 0 0 3px 3px;
}

.cartridge > .details > .left {
  position: absolute;
  left: 0;
  bottom: 0;
  background-color: var(--cartridge-medium-color);
  width: 2.6%;
  aspect-ratio: 0.04;
}

.cartridge > .details > .right {
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: var(--cartridge-medium-color);
  width: 2.6%;
  aspect-ratio: 0.04;
}

.cartridge > .details > .bottom-arrow {
  border: 20px solid transparent;
  border-top: 20px solid var(--cartridge-medium-color);
  border-bottom: none;
  width: 0;
  height: 0;
}
```

And the following code within the `body` of your HTML. Make sure you're using the above CSS:

```html
<div class="cartridge">
  <span class="shadow"></span>
  <div class="top-border">
    <span class="clipped"></span>
  </div>
  <div class="branding">
    <div class="lines">
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
      <span class="line"></span>
    </div>
    <div class="game-type">
      <p>OTHER</p>
    </div>
  </div>
  <div class="central-area">
    <div class="game-image">
      <img src="/Lochan-web/nicheone/assets/blog/reviews/games/digimon-vital-bracelet/cartridge.webp" alt="Digimon Vital Bracelet cover">
    </div>
  </div>
  <div class="details">
    <span class="left"></span>
    <span class="right"></span>
    <span class="bottom-arrow"></span>
  </div>
</div>
```

## Details and script to auto-generate

If you're interested in tweaking it or having a script to create them automatically (the HTML is quite chunky), this section is for you!

All the colors can be changed from the `:root` pseudo-class. You can learn more about it in the <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/:root" target="_blank">MDN Web Docs</a>. This is what they look like:

```css
:root {
  --cartridge-light-color: #a7a9ac;
  --cartridge-medium-color: #939598;
  --cartridge-dark-color: #828487;
  --secondary-color: #FBA250;
}
```

As for the sizes, I've used as much as possible the `aspect-ratio` based on the measures I took from a real cartridge. Basically, I set the width and that ratio ensures the proportions are maintained. If you change those widths, the heights should adapt fairly well, but you might still need to tweak stuff like font sizes, gaps, etc. to look good. Especially the horizontal dark lines at the top.

A quick explanation for the HTML/CSS is that it breaks the cartridge into four pieces stacked vertically inside a common container. These four pieces are: the clipped piece at the top, the game type below it (branding), the game image and the arrow (including the left/right vertical lines). The external common container gives the total size of the cartridge and the pieces inside adapt to it so the proportions are maintained (as far as I know).

The last piece is that I plan on adding lots of entries to my Reviews page, so it'd be unreadable to have so much HTML in one place. To avoid that, I created a script to auto-generate new cartridge-looking links. If you want the same, put an HTML element inside your `body` tag. Ensure it has an `id` property (in my case, `entries`):

```html
<div id="entries"></div>
```

Then, add the following code inside a `script` tag withing your `body` tag (I usually put it at the bottom):

```html
<body>
  <div id="entries"></div>

  <script>
    // It will create as many cartridges as objects are inside here
    const games = [
      // Add more content here as needed for your page
      {
        id: '2',
        title: 'Second Cartridge',
        platform: '3DS',
        img: 'assets/cartridge1.jpg',
        path: 'second-cartridge', // I have this because I create links. If that's not your plan, you can remove it
      },
      {
        id: '1',
        title: 'First Cartridge',
        platform: 'SWITCH',
        img: 'assets/cartridge1.jpg',
        path: 'first-cartridge',
      },
    ];

    // Method to create a CMD for each link inside pageLinks
    function loadEntries() {
      // Get the HTML element where you want to place your cartridges. Make sure it matches the id you used before
      const entries = document.getElementById('entries');

      // Create a cartridge for each of your links
      games.forEach((game) => {
        // The link containing the cartridge. You can remove these 3 lines if you don't want links
        const a = document.createElement('a');
        a.href = game.path;
        a.title = game.title; // If you don't want the link, then add "cartridge.title = game.title" below the next 2 lines so it shows when the cartridge is hovered

        // The main container of the cartridge
        const cartridge = document.createElement('div');
        cartridge.className = 'cartridge';
        
        // The shadow that shows behind the cartridge. Since the cardrige has a weird clip at the top, the shadow is created as a separate element to put it behind the whole cartridge without creating a weird box around the missing clipped area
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
        img.src = game.img; // Ensure you have your images in the exact path you've set in the games array at the top of this script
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

        // Add the cartridge to the link and that to the main container
        a.appendChild(cartridge); // If you removed the link creation at the top of this code, delete this line as well
        entries.appendChild(a); // If you removed the link creation at the top of this code, replace this line with "entries.appendChild(cartridge);"
      });
    }

    // Call the method to load the cartridges
    loadEntries();
  </script>
</body>
```
