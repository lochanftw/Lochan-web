# Looping Carousel

For my <a href="/Lochan-web/nicheone/toys">Toys</a> page, I have an automatic carousel to link to other people's sites. That one has some extra complexity, so I've created this tutorial to explain how it's done. My carousel is a simplified version of <a href="https://stackoverflow.com/questions/70442770/infinite-scrolling-carousel-css-only" target="_blank">this Stackoverflow answer<a>.

<div class="carousel">
  <!-- Images we want to show in the carousel -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>

  <!-- Repeated images. These duplicated images are here so the carousel doesn't do weird jumps when the animation completes -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>
</div>

## TL;DR

If you only want the carousel, put this code in your CSS:

```css
:root {
  --no-of-slides: 5;
  --carousel-width: 400px;
  --slide-width: 88px;
  --loop-time: 5s;
}

.carousel {
  display: flex;
  align-items: center;
  overflow: hidden;
  width: var(--carousel-width);
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(calc(var(--slide-width) * var(--no-of-slides)* -1));
  }
}

.link {
  animation: scroll var(--loop-time) linear infinite;
  width: var(--slide-width);
  height: fit-content;
}
```

And the following code within the `body` of your HTML. Make sure you're using the above CSS in it and replace the `src` of the images with your own:

```html
<div class="carousel">
  <!-- Images we want to show -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>

  <!-- Repeated images -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>
</div>
```

## Tutorial for the basic carousel

If you're interested in understanding how it works and how to tweak it to have more images, make it go faster, etc., this is the section.

The first step is setting some variables in the CSS file. For that, we have the `:root` pseudo-class. You can learn more about it in the <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/:root" target="_blank">MDN Web Docs</a>. Using it for variables, when we want to alter any configuration of the carousel content, we can do so easily because they're all in one place at the top:

```css
:root {
  --no-of-slides: 5;
  --carousel-width: 400px;
  --slide-width: 88px;
  --loop-time: 5s;
}
```

Here's what they do:
- `--no-of-slides`: the total number of images, not just the ones that are visible at the same time on the carousel. This doesn't take into account the duplicated images, since those are there to avoid weird jumps in the animation. Change this **if you want more or less images**.
- `--carousel-width`: the width of the whole carousel. Everything that leaves this area will be hidden. You can use any units: `px`, `rem`, `vw`, etc. Make sure it's **not too wide** for your number of images **or you will run out of images** before it finishes scrolling.
- `--slide-width`: the width of the image. This has the limitation that all the carousel images need to be the same width. It doesn't matter if their heights are different though. Again, you can use any units.
- `--loop-time`: the time in seconds that it takes for the carousel to finish. Change it **to make it go slower or faster**.

Now we create the CSS classes that will use those variables. For the carousel:

```css
.carousel {
  display: flex;
  align-items: center;
  overflow: hidden;
  width: var(--carousel-width);
}
```

We're just telling it that the images should be presented next to each other (`flex`) and vertically centered just in case we have different heights. The `oveflow: hidden` means that any images that are outside the carousel won't be visible. And the width uses the variable we defined in `:root`.

If you want some separation between your images, just add something like `gap: 8px;` or any other value that works for you.

Next, we create the animation that moves the images to the left and apply it to them:

```css
/* The animation */
@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(calc(var(--slide-width) * var(--no-of-slides)* -1));
  }
}

/* The image styles */
.link {
  animation: scroll var(--loop-time) linear infinite;
  width: var(--slide-width);
  height: fit-content;
}
```

The `@keyframes` is used to create animations and you can learn more about it in its <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes" target="_blank">docs</a>. What we're saying to that animation is that:
- It should move (`translateX`) at the beginning (`0%`) to the position 0.
- It should move to a position equivalent to the negative (`* -1`) width of the total slides (`--slide-width * --no-of-slides`).
- The name of the animation is `scroll`.

Then, in the `link` class we apply the `scroll` animation telling it how long it should take (`--loop-time`). It will move linearly and be infinite. And that's it!

We just apply the classes to the carousel and images inside it like this:

```html
<div class="carousel">
  <!-- Images we want to show -->
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>

  <!-- Repeated images -->
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
  <a class="link" href="yourlink"><img src="/yourpath" /></a>
</div>
```

The above is the simplified code for readability. Only the `class` part is important. And having the images twice. The reason for this is because, if you don't have them duplicated, the animation reaches the end of your images and then does a sudden jump to the beginning. There might be a way to avoid this repetition by playing with the numbers, I haven't tried too much to be honest.

## Vertical carousel

But what if you want your carousel in a sidebar so it has to be vertical? Well, it's pretty much the same but with slight changes. It'll look like this:

<div class="vertical-carousel">
  <!-- Images we want to show in the carousel -->
  <a class="vertical-link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="vertical-link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="vertical-link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="vertical-link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="vertical-link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>

  <!-- Repeated images. These duplicated images are here so the carousel doesn't do weird jumps when the animation completes -->
  <a class="vertical-link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="vertical-link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="vertical-link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="vertical-link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="vertical-link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>
</div>

This is the CSS:

```css
:root {
  --no-of-slides: 5;
  --carousel-height: 100px;
  --slide-height: 31px;
  --loop-time: 5s;
}

.vertical-carousel {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: var(--carousel-height);
}

@keyframes vertical-scroll {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(calc(var(--slide-height) * var(--no-of-slides)* -1));
  }
}

.vertical-link {
  animation: vertical-scroll var(--loop-time) linear infinite;
  height: var(--slide-height);
  width: fit-content;
}
```

This is the HTML:

```html
<div class="vertical-carousel">
  <!-- Images we want to show in the carousel -->
  <a class="vertical-link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="vertical-link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="vertical-link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="vertical-link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="vertical-link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>

  <!-- Repeated images. These duplicated images are here so the carousel doesn't do weird jumps when the animation completes -->
  <a class="vertical-link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="vertical-link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="vertical-link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="vertical-link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="vertical-link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>
</div>
```

It only changes the width values with height values, makes the animation vertical (`translateY`) and places the images atop of each other (`flex-direction: column`). The explanations from the previous section apply the same.

## Reverse directions

For the horizontal carousel, if you want it to go from left to right, you need to reverse the animation like this:

```css
@keyframes scroll {
  0% {
    transform: translateX(calc(var(--slide-width) * var(--no-of-slides) * -1));
  }
  100% {
    transform: translateX(0);
  }
}
```

And something similar for the vertical carousel if you want it to go from top to bottom:

```css
@keyframes vertical-scroll {
  0% {
    transform: translateY(calc(var(--slide-height) * var(--no-of-slides)* -1));
  }
  100% {
    transform: translateY(0);
  }
}
```

## Pausing the animation

What if you want to pause the carousel loop so people have time to check out your images? This carousel pauses its animation while hovered:

<div id="carousel" class="carousel" onmouseenter="playStopCarousel(true)" onmouseleave="playStopCarousel(false)">
  <!-- Images we want to show in the carousel -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>

  <!-- Repeated images. These duplicated images are here so the carousel doesn't do weird jumps when the animation completes -->
  <a class="link" href="https://nostalgic.neocities.org/" target="_blank">
    <img alt="Nostalgic Link" src="/Lochan-web/nicheone/assets/toys/neighbours/key-nostalgic.gif" />
  </a>
  <a class="link" href="https://bluemoonfalls.com/" target="_blank">
    <img alt="Blue Moon Falls Link" src="/Lochan-web/nicheone/assets/toys/neighbours/bluemoonfalls.png" />
  </a>
  <a class="link" href="https://comfort.neocities.org" target="_blank">
    <img alt="Comfort Link" src="/Lochan-web/nicheone/assets/toys/neighbours/comfort.gif" />
  </a>
  <a class="link" href="https://www.thefrugalgamer.net/" target="_blank">
    <img alt="The Frugal Gamer" src="/Lochan-web/nicheone/assets/toys/neighbours/the-frugal-gamer.png" />
  </a>
  <a class="link" href="https://keysklubhouse.com/" target="_blank">
    <img alt="Key's Klubhouse" src="/Lochan-web/nicheone/assets/toys/neighbours/keys-klubhouse.gif" />
  </a>
</div>

To do that, we don't have to change the CSS at all. And the HTML only needs to change the first line, where the carousel `div` opens. This is how it should look:

```html
<div id="carousel" class="carousel" onmouseenter="playStopCarousel(true)" onmouseleave="playStopCarousel(false)">
 <!-- Carousel content --> 
</div>
```

We have added an `id` and a couple of listeners: `onmouseenter` to detect the carousel is being hovered and `onmouseleave` to detect it's no longer being hovered. Those listeners will call the `playStopCarousel` function. We add the function by putting this inside the `body` of your HTML:

```html
<script type="text/javascript">
  function playStopCarousel (isStopped) {
    // Find the carousel by its id
    const carousel = document.getElementById('carousel');
    // Get all the links inside it, because they're the ones with the animation
    const links = carousel.getElementsByClassName('link');

    // Starting at index 0, go through each of the links incrementing the index on each loop
    for (var index = 0; index < links.length; index++) {
      // And change the animation-play-state for each link based on whether it should stop or not
      links[index].style['animation-play-state'] = isStopped ? 'paused' : 'running';
    }
  }
</script>
```

I'd recommend putting the code at the bottom of the `body`, but it just needs to be inside it. My code might be a bit too condensed. If that's the case, these are the docs of the things I've used:
- <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById" target="_blank">getElementById</a>
- <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementsByClassName" target="_blank">getElementsByClassName</a>
- <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for" target="_blank">"for" loop</a>
- <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator" target="_blank">Ternary operator</a> - This is just a shorthand if-else.
- <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/animation-play-state" target="_blank">animation-play-state</a> - This is a CSS style, but set from the code.

That's all you need to pause it. I hope this tutorial was helpful and happy coding!

(P.S. if you use anything from this tutorial, linking back is appreciated but don't feel pressured to do it! Just don't copy the explanations to present them as your own.)
