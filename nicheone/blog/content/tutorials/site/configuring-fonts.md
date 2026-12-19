# Configuring fonts

This is a quick tutorial to configure fonts for your site. It's not for decorating your texts, but with some of the typefaces you'll find out there, you might not need to!

## Default fonts

First of all, you can see in <a href="https://www.w3schools.com/cssref/css_websafe_fonts.php">W3Schools</a> what fonts can be safely used by default. Just in case those work for you without needing any external files.

## Google fonts

If the defaults don't have you covered, the next easy-to-use fonts are <a href="https://fonts.google.com/">Google Fonts</a>. They have lots of variety, with filters to search by style and free to use. You don't have to host the font files in your site either, so it's very easy to use them.

The site itself tells you how to use them. In short:
- Search and select the font that you like. For my example I'm using one named `Honk`.
- There should be a "Get font" button on the right side.
- That button should take you to the selected font page. Now just click on "Get embed code".

To me, it gives me this HTML to put in my `<head>` tag so the font is imported:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Honk&display=swap" rel="stylesheet">
```

And a CSS similar to this to apply the font:

```css
.honk-example {
  font-family: "Honk", system-ui;
  font-optical-sizing: auto;
  font-weight: 400;
  font-style: normal;
  font-variation-settings:
    "MORF" 15,
    "SHLN" 50;
}
```

If I put those two things in my HTML and CSS, I can use the font. You can inspect the following text to see it working:

<p class="honk-example">Tutorial test</p>

With the above you're basically hotlinking the font, but you can also download it. If you prefer to do that, the next part of the tutorial explains how to used downloaded fonts.

## Importing fonts

If you don't want (or can't) hotlink the font from somewhere else, this section is for you. For this, I'm going to <a href="https://www.dafont.com/annon.font" target="_blank">this</a> one from <a href="https://www.dafont.com/" target="_blank">Dafont</a>.

When you select a font, you can see in the right side of the page a Download button. It will give you a ZIP containing a TTF. Depending on what font you choose or the website, it may have a different format (OTF, WOFF, etc.). Place the TTF somewhere in your site. Now, in your CSS code, use it like this:

```css
@font-face {
  font-family: 'UnownFont'; /* Name you want to give it */
  src: url('/Lochan-web/nicheone/stylesheets/tutorials/unown.ttf') format('truetype'); /* Your file location, using the right format */
}

.unown-example {
  font-family: 'UnownFont', Fallback, sans-serif; /* Use the name you set above */

  /* Any other extra styles you want for your text */
  font-size: 24px;
  color: black;
}
```

And if you use that class in your HTML like:

```html
<!-- Use your class name -->
<p class="unown-example">Some mysterious text</p>
```

You should get this result but with the font you downloaded:

<p class="unown-example">Some mysterious text</p>

## Extra compatibility

The file type I used in the above example was a TTF. However, depending on the format, it will be more or less compatible with different browsers. <a href="https://css-tricks.com/snippets/css/using-font-face-in-css/" target="_blank">This</a> tutorial explains it way better than me TBH.

I just use <a href="https://cloudconvert.com/" target="_blank">cloudconvert</a> to get four different file types of the same font (EOT, TTF, WOFF, WOFF2) and then put something like this in my CSS:

```css
@font-face {
  font-family: 'UnownFont';
  src: url('/Lochan-web/nicheone/stylesheets/tutorials/unown.eot');
  src: url('/Lochan-web/nicheone/stylesheets/tutorials/unown.woff2') format('woff2'),
       url('/Lochan-web/nicheone/stylesheets/tutorials/unown.woff') format('woff'),
       url('/Lochan-web/nicheone/stylesheets/tutorials/unown.ttf') format('truetype');
}
```

Just make sure the URLs for each of the files use the right format. Not sure if there might be fonts out there that can't be converted correctly, but it's worth a shot if you want the extra compatibility.