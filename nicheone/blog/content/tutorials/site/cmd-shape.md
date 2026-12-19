# CMD Shape

For my <a href="/Lochan-web/nicheone/blog/tutorials" target="_target">Tutorials</a> page, I have a set of CMD-looking links. Something like this:

<div class="window">
  <div class="window-data">
    <div class="program-name">
      <img src="/Lochan-web/nicheone/assets/blog/tutorials/ui/cmd-icon.svg" height="16" alt="">
      <p>CMD Shape</p>
    </div>
    <div class="controls">
      <div class="control"><span>🗕</span></div>
      <div class="control"><span>🗖</span></div>
      <div class="control"><span>✖</span></div>
    </div>
  </div>
  <div class="cmd">
    <div>
      <p>&gt;_ Writing content...</p>
      <p>&gt;_ Testing demos...</p>
      <p>&gt;_ Checking for typos...</p>
      <p>&gt;_ Done!</p>
      <br>
      <p>&gt;_ Read tutorial? (Y/n)<span>_</span></p>
    </div>
  </div>
</div>

## TL;DR

If you only want to use it, put this code in your CSS:

```css
:root {
  --window-color: #E0E0E0;
  --window-border-color: #A1A1A1;
  --window-data-color: #B785BA;
  --cmd-color: #3E202C;
  --secondary-color: #FBA250;
  --transparent-white-color: #FFFFFF80;
}

@keyframes blinking {
  50% {
    opacity: 0;
  }
}

.window {
  width: 350px;
  aspect-ratio: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: var(--window-color);
  border-radius: 8px;

  @media screen and (max-width: 400px) {
    width: 100%;
  }
}

.window:hover {
  box-shadow: 0 0 8px var(--secondary-color);
}

.window > .window-data {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--window-data-color);
  border-radius: 8px 8px 0 0;
  border: 1px solid var(--window-data-color);
  border-bottom: none;
}

.window > .window-data > .program-name {
  display: flex;
  flex: 1;
  justify-content: start;
  align-items: center;
  height: 100%;
  margin-left: 8px;
  gap: 8px;
}

.window > .window-data > .program-name > img {
  margin-top: 2px;
}


.window > .window-data > .program-name > p {
  font-family: Consolas, Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace, serif;
  color: #FFFFFF;
  margin: 8px 0;
  font-size: 1rem;
}

.window > .window-data > .controls {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin: 0 8px;
}

.window > .window-data > .controls > .control {
  height: calc(100% - 16px);
  aspect-ratio: 1;
  border: 2px solid #FFFFFF;
  border-radius: 4px;
  background-color: var(--transparent-white-color);
  display: flex;
  justify-content: center;
}

.window > .window-data > .controls > .control > span {
  color: #FFFFFF;
  font-size: 0.8rem;
}

.window > .cmd {
  display: flex;
  width: 100%;
  height: 100%;
  border-radius: 0 0 8px 8px;
  border: 1px solid var(--window-border-color);
  border-top: none;
}

.window > .cmd > div {
  background-color: var(--cmd-color);
  width: 100%;
  border-radius: 0 0 8px 8px;
  margin: 4px;
}

.window > .cmd > div > p {
  font-family: Consolas, Menlo, Monaco, Lucida Console, Liberation Mono, DejaVu Sans Mono, Bitstream Vera Sans Mono, Courier New, monospace, serif;
  color: #FFFFFF;
  font-size: 0.8rem;
  margin: 0 8px;
}

.window > .cmd > div > p > span {
  color: #FFFFFF;
}

.window:hover > .cmd > div > p > span {
  animation: blinking 1s step-start infinite;
}
```

And the following code within the `body` of your HTML. Make sure you're using the above CSS:

```html
<div class="window">
  <div class="window-data">
    <div class="program-name">
      <img src="/Lochan-web/nicheone/assets/blog/tutorials/ui/cmd-icon.svg" height="16" alt="">
      <p>CMD Shape</p>
    </div>
    <div class="controls">
      <div class="control"><span>🗕</span></div>
      <div class="control"><span>🗖</span></div>
      <div class="control"><span>✖</span></div>
    </div>
  </div>
  <div class="cmd">
    <div>
      <p>>_ Writing content...</p>
      <p>>_ Testing demos...</p>
      <p>>_ Checking for typos...</p>
      <p>>_ Done!</p>
      <br>
      <p>>_ Read tutorial? (Y/n)<span>_</span></p>
    </div>
  </div>
</div>
```

## Details and script to auto-generate

If you're interested in tweaking it or having a script to create them automatically (the HTML is quite chunky), this section is for you!

All the colors can be changed from the `:root` pseudo-class. You can learn more about it in the <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/:root" target="_blank">MDN Web Docs</a>. This is what they look like:

```css
:root {
  --window-color: #E0E0E0;
  --window-border-color: #A1A1A1;
  --window-data-color: #B785BA;
  --cmd-color: #3E202C;
  --secondary-color: #FBA250;
  --transparent-white-color: #FFFFFF80;
}
```

As for the sizes, I think the weirdest thing is the `aspect-ratio`. Basically, I set the width and that ratio ensures the proportions are maintained. If you change those widths, the heights should adapt fairly well, but you might still need to tweak stuff like font sizes, gaps, etc. to look good.

You might have noticed that there's a blinking underscore when you hover the CMD. If you don't want it or prefer different configs, these are the lines to change it:

```css
/* This defines the blinking animation */
@keyframes blinking {
  50% {
    opacity: 0;
  }
}

/* ...the rest of the CSS remains the same */

/* This uses the blinking animation defined above when the CMD is hovered */
.window:hover > .cmd > div > p > span {
  animation: blinking 1s step-start infinite;
}
```

The last piece is that I plan on adding lots of links to my Tutorials page, so it'd be unreadable to have so much HTML in one place. To avoid that, I created a script to auto-generate new CMD-looking links. If you want the same, put an HTML element inside your `body` tag. Ensure it has an `id` property (in my case, `entries`):

```html
<div id="entries"></div>
```

Then, add the following code inside a `script` tag withing your `body` tag (I usually put it at the bottom):

```html
<body>
  <div id="entries"></div>

  <script>
    // It will create as many CMDs as objects are inside here
    const pageLinks = [
      // Add more content here as needed for your page
      {
        id: '2',
        title: 'Second CMD',
        path: 'second-cmd', // I have this because I create links. If that's not your plan, you can remove it
      },
      {
        id: '1',
        title: 'First CMD',
        path: 'first-cmd',
      },
    ];
  
    // The top-right buttons in an array to make the code smaller
    const windowControls = ['🗕', '🗖', '✖'];

    // The texts that will show inside the CMD. Change them as needed
    // The last one (">_ Read tutorial? (Y/n)") is created separately because of the blinking. That's why it's not here
    const cmdTexts = [
      '>_ Writing content...',
      '>_ Testing demos...',
      '>_ Checking for typos...',
      '>_ Done!',
    ];

    // Method to create a CMD for each link inside pageLinks
    function loadEntries() {
      // Get the HTML element where you want to place your CMDs. Make sure it matches the id you used before
      const entries = document.getElementById('entries');

      // Create a CMD for each of your links
      pageLinks.forEach((linkData) => {
        // The link containing the CMD. You can remove these 3 lines if you don't want links
        const a = document.createElement('a');
        a.href = linkData.path;
        a.title = linkData.title;

        // Parent container of the whole CMD
        const window = document.createElement('div');
        window.className = 'window';

        // Create the top bar of the CMD window
        const windowData = document.createElement('div');
        windowData.className = 'window-data';

        // Add the icon and title of the top bar
        const programName = document.createElement('div');
        programName.className = 'program-name';
        const img = document.createElement('img');
        img.src = '/Lochan-web/nicheone/assets/cmd-icon.svg'; // You'll need to have an icon somewhere in your site. Use the path to your icon.
        img.height = 16;
        img.alt = '';
        programName.appendChild(img);
        const windowTitle = document.createElement('p');
        windowTitle.innerText = linkData.title;
        programName.appendChild(windowTitle);
        windowData.appendChild(programName);

        // Add the minimize/maximize/close icons to the top bar
        const controls = document.createElement('div');
        controls.className = 'controls';
        windowControls.forEach((windowControl) => {
          const control = document.createElement('div');
          control.className = 'control';
          const span = document.createElement('span');
          span.innerText = windowControl;
          control.appendChild(span);
          controls.appendChild(control);
        });
        windowData.appendChild(controls);
        window.appendChild(windowData);

        // Create the text area of the CMD
        const cmd = document.createElement('div');
        cmd.className = 'cmd';
        const div = document.createElement('div');
        cmdTexts.forEach((cmdText) => {
          const p = document.createElement('p');
          p.innerText = cmdText;
          div.appendChild(p);
        });
        const br = document.createElement('br');
        div.appendChild(br);
        const inputRequest = document.createElement('p');
        inputRequest.innerText = '>_ Read tutorial? (Y/n)';
        const blinkingUnderscore = document.createElement('span');
        blinkingUnderscore.innerText = '_';
        inputRequest.appendChild(blinkingUnderscore);
        div.appendChild(inputRequest);
        cmd.appendChild(div);
        window.appendChild(cmd);

        // Add the CMD to the link and that to the main container
        a.appendChild(window); // If you removed the link creation at the top of this code, delete this line as well
        entries.appendChild(a); // If you removed the link creation at the top of this code, replace this line with "entries.appendChild(window);"
      });
    }

    // Call the method to load the CMDs
    loadEntries();
  </script>
</body>
```
