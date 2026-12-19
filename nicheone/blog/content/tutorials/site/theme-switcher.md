# Theme Switcher

In my home page there is a little section with button icons that lets you change the theme of the site. Or at least I hope that's still there by the time you read this. I'll be explaining here how I implemented that so you can use it on your site. Enjoy!

## Setting up your CSS

First of all, you'll have to use your CSS stylesheet to organize your styles. I know some people just use the `style` property directly in their HTML, but that gets messy really soon when you're creating themes because there are a lot of shared styles that will get repeated if you don't use classes instead of styles.

Let's say you want to implement the switch in your home page, which is the `index.html` file. And your stylesheet is called `style.css`. First, let's make sure we're using that CSS file in the home page. You should have something like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <link href="/styles.css" rel="stylesheet" type="text/css" media="all">
  </head>
  <body>
    <!-- Your HTML -->
  </body>
</html>
```

Now let's structure the `style.css` to have different themes. Personally, I like to organize it into different sections: one for each theme and an extra one for all the common stuff. Let's say we want to have red and blue themes. This is how the base would look.

```css
/* Red theme */
/* Styling exclusive to the red theme */

/* Blue theme */
/* Styling exclusive to the blue theme */

/* Common styles */
/* Styling that applies to both themes */
```

The reason for having a common section is that most of the styles (sizes, page structure, etc.) are common regardless of the theme. With theming you usually change minor stuff like colors.

Now that we have the structure, let's define what styles will be common and which ones will be specific for both themes:
- The font color for the red theme will be `#b30000`. For the blue theme it will be `#004080`.
- There will be a `div` element with `border-radius: 8px`, `padding: 8px` and `width: 100px` in both themes.
- The border color of the `div` for the red theme will be `#ff0000`. For the blue theme it will be `#3399ff`.
- There will be a `button` element with `border-radius: 4px` and `padding: 8px 16px`.
- The border color of the `button` for the red theme will be `#ff0000`. For the blue theme it will be `#3399ff`.
- The `button` will show a `cursor: pointer` for both themes when hovered.
- The hover effect of the `button` for the red theme will change the background color to `#ffe6e6`. For the blue theme it will change to `#e6f2ff`.

Let's the `div` we described above will have the class `custom-div`. It will contain a `p` element (no class) and a `button` with class `custom-button`. First we'll add the styles to our CSS. There are different ways to do it, but personally I'd go with this:

```css
/* Red theme */
/* The body.red-theme prefix means it will affect all the elements, classes, etc. placed inside the <body> when it has the class "red-theme" */

/* This is how we style all the <p> */
/* Note there's no dot before the p; that's because it's an element selector */
body.red-theme p {
  color: #b30000;
}

/* This is how we style the "custom-div" and "custom-button" classes */
/* Note they have a dot before their names; that's because those are class selectors */
/* The comma separating both is to indicate the styles apply to "custom-div" and "custom-button" classes inside a <body> tag with the class "red-theme" */
/* I'm styling both of them together because they will have the same border for the red theme */
body.red-theme .custom-div, body.red-theme .custom-button {
  border: 1px solid #ff0000;
}

/* This is how we style the "custom-button" class when the element using it is hovered */
/* Note the : separating the class from the state; that allows to select special states (hover, active, visited, etc. */
body.red-theme .custom-button:hover {
  background-color: #ffe6e6;
}

/* Blue theme */
/* The body.blue-theme prefix means it will affect all the elements, classes, etc. placed inside the <body> when it has the class "blue-theme". For this example, only the colors change. */
body.blue-theme p {
  color: #004080;
}

body.blue-theme .custom-div, body.blue-theme .custom-button {
  border: 1px solid #3399ff;
}

body.blue-theme .custom-button:hover {
  background-color: #e6f2ff;
}

/* Common styles */
/* These are styles that will be applied to the "custom-div" and "custom-button" classes regardless of the class applied the <body> tag */
.custom-div {
  border-radius: 8px;
  padding: 8px;
  width: 100px;
}

.custom-button {
  border-radius: 4px;
  padding: 8px 16px;
}

.custom-button:hover {
  cursor: pointer;
}
```

## Preparing the HTML

Now that we have the styles and classes, it's time to use them in our HTML. Continuing the `index.html` file I started at the beginning of this tutorial:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <link href="/styles.css" rel="stylesheet" type="text/css" media="all">
  </head>
  <!-- I'm setting by default the red-theme to ensure some basic colors -->
  <body class="red-theme">
    <!-- The elements described in the previous section with their classes -->
    <div class="custom-div">
      <p>Some text</p>
      <button class="custom-button">I do nothing!</button>
    </div>
  </body>
</html>
```

## Implementing the theme switch

For our switch, we'll need to add a very simple function that changes the class of the `body` element. And a couple of buttons to call the function. Here's the modified `index.html` file:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <link href="/styles.css" rel="stylesheet" type="text/css" media="all">
  </head>
  <body class="red-theme">
    <div class="custom-div">
      <p>Some text</p>
      <button class="custom-button">I do nothing!</button>
    </div>

    <!-- These buttons will change the theme -->
    <button onclick="changeTheme('red-theme')">Red theme</button>
    <button onclick="changeTheme('blue-theme')">Blue theme</button>

    <script>
      // Note that the "theme" parameter needs to match the class names used in your CSS. In our case it's either "red-theme" or "blue-theme"
      function changeTheme(theme) {
        // Get our <body> element
        const body = document.getElementsByTagName('body')[0];
        
        // Remove the previous theme
        body.classList.remove(body.className);

        // Add the new one
        body.classList.add(theme);
      }
    </script>
  </body>
</html>
```

And that's it! With this, the theme of your site will change. It won't be preserved across pages though, but that's for the next section.

## Maintaining the theme across pages

Usually, you have multiple pages and you want to use the theme selected for all of them. Assuming you have theming in others, that is. So for that, we'll need to store the selected theme somewhere.

The easiest way (to me) is using the <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank">`localStorage` (↗)</a> to save the selected theme when the user clicks the button. The `localStorage` is a storage located in the user's browser. That means it won't work if the user opens a different browser. But it will be maintained if they reopen your site in the same one, without an expiration date. So it works for what we want because it won't disappear unless the user deletes it.

So what we'll do is modifying our `changeTheme` function to save in the `localStorage`. And we'll create a new `presetTheme` function that will read from the `localStorage`. This `presetTheme` function will be called when the page loads to recover and apply the theme. Our `index.html` file will look like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <link href="/styles.css" rel="stylesheet" type="text/css" media="all">
  </head>
  <body class="red-theme">
    <div class="custom-div">
      <p>Some text</p>
      <button class="custom-button">I do nothing!</button>
    </div>

    <button onclick="changeTheme('red-theme')">Red theme</button>
    <button onclick="changeTheme('blue-theme')">Blue theme</button>

    <script>
      function changeTheme(theme) {
        const body = document.getElementsByTagName('body')[0];
        body.classList.remove(body.className);
        body.classList.add(theme);

        // This new line saves the selected theme under the name "theme"
        localStorage.setItem('theme', theme);
      }

      // This function will get the previously selected theme to use it instead of the default
      function presetTheme () {
        // Try to read the previous theme. If none found, default to "red-theme"
        // Note the getItem requests "theme". It needs to match the name used in setItem
        const theme = localStorage.getItem('theme') || 'red-theme';

        // Change the theme to the one that was saved
        changeTheme(theme);
      }

      // Call the preset function, or else it won't read the saved theme when the page loads
      presetTheme();
    </script>
  </body>
</html>
```

The above would do the following:
- If the user visits for the first time, getItem will find nothing and default to `red-theme`.
- When the user clicks a button, it changes the theme and saves the selection.
- The next time the user visits your site, the page will get the saved selection and load that instead of the default `red-theme`.

If you add the above `script` block to any pages, it will be able to apply themes so long as you're using a CSS file that is structured as I showed in the "Setting up your CSS" part.

## Cleaning up

It's a bit messy to be copying around two scripts on each of your pages. Especially when you have lots of other functions. Instead of that, what I do is creating a separate JS file, importing it in the HTML and then just calling the `presetTheme` function. Let's do that to wrap this up!

Create a new file named `themeFunctions.js`. For my example, I'm going to create it at the same level of the `index.html` file. This would be the content of the `themeFunctions.js`:

```js
function changeTheme (theme) {
  const body = document.getElementsByTagName('body')[0];
  
  body.classList.remove(body.className);
  body.classList.add(theme);

  localStorage.setItem('theme', theme);
}

function presetTheme () {
  const theme = localStorage.getItem('theme') || 'red-theme';
  changeTheme(theme);
}
```

Now, we'll need to import that `themeFunctions.js` into the `index.html` and use the `presetTheme` function. Your `index.html` should end up looking like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <link href="/styles.css" rel="stylesheet" type="text/css" media="all">
    <!-- This new line imports the themeFunctions.js that contains our theming code -->
    <script type="text/javascript" src="/Lochan-web/nicheone/scripts/themeFunctions.js"></script>
  </head>
  <body class="red-theme">
    <div class="custom-div">
      <p>Some text</p>
      <button class="custom-button">I do nothing!</button>
    </div>

    <button onclick="changeTheme('red-theme')">Red theme</button>
    <button onclick="changeTheme('blue-theme')">Blue theme</button>

    <script>
      // The functions' code doesn't need to be here anymore
      // This call will work because we're importing the themeFunctions.js above
      presetTheme();
    </script>
  </body>
</html>
```

And let's say you have another page called "Tutorials" that is located in the path `/tutorials/index.html`. If you want to use theming in there, that `index.html` would be:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- ...your metadata, scripts and other stuff -->
    <!-- This new CSS would also need to have a structure similar to styles.css to support the theming -->
    <link href="/tutorials/tutorial-styles.css" rel="stylesheet" type="text/css" media="all">
    <!-- You still need to import the themeFunctions.js file -->
    <script type="text/javascript" src="/Lochan-web/nicheone/scripts/themeFunctions.js"></script>
  </head>
  <body class="red-theme">
    <!-- You can create new classes in your Tutorials CSS file. Just use the body.red-theme or body.blue-theme prefixes for any theme-specific styles -->
    <div class="a-different-class">
      Content for a different page. No need to have a theme switcher.
    </div>

    <script>
      // This needs to stay so the page gets the selected theme
      presetTheme();
    </script>
  </body>
</html>
```

That's it! If you create new pages, just make sure their CSS files maintain the prefix structure for any theme-specific styles. And don't forget to import and call the `presetTheme`.
