# Blog Pages

Writing the pages for this entire Coding section would be too tedious if I were using raw HTML elements. Instead of that, what I do is writing markdown (`.md`) files and then using a library to render said content in my pages. This tutorial is to show how I did that.

## Creating a markdown file

Markdown is basically a language that allows you to write content pretty much as if you were using a text editor. This <a href="https://www.markdownguide.org/basic-syntax/" target="_blank">Mardown Guide (↗)</a> explains it better with plenty of examples. The idea is that, instead of having to write separate HTML tags with `<h1>`, `<p>`, etc. we'll write all of our content in markdown using different levels of titles, paragraphs, etc.

You can write all sorts of content using it (text, images, blocks of code, tables, etc.). It's all about learning to use the markdown language, which is very similar to normal text.

For this tutorial, let's say you have your `index.html` file in the root folder. Add a new file called `content.md`. You can call it whatever you need though. Let's add some basic content in that `content.md`:

```markdown
# Main title
## Subtitle

Regular paragraph followed by a list:
- Element one.
- Element two.
- Etc.
```

We can save that file and move onto the part of loading this content in our HTML.

## Loading the content

In our `index.html` file, we'll first need to fetch some scripts. Inside the `head` part, add the scripts that will handle the markdown content:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- The rest of your metadata content -->

    <!-- Import these. They're the library that will take care of rendering the markdown -->
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/showdown/dist/showdown.min.js"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/themes/prism.min.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/prism.min.js"></script>
  </head>
  <body></body>
</html>
```

Those scripts will be the ones that will transform the markdown into HTML tags. So for example, the `# ` will become `<h1>`, the normal text will be `<p>`, etc. You won't have to worry about that part at all.

Now, we'll add the container where we'll render the markdown and a script to do so:

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- The rest of your metadata content -->
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/showdown/dist/showdown.min.js"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/themes/prism.min.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/prism.min.js"></script>
  </head>
  <body>
    <!-- This container is where the markdown will be rendered as HTML elements -->
    <div id="text-container"></div>

    <!-- The script to fetch the mardown content and convert it -->
    <script type="text/javascript">
      // Fetch the file that we created in the previous section. Be careful it matches the
      // name you used
      fetch('/content.md')
        .then(function (response) {
          // After the fetch is done, pick the text content received
          return response.text();
        })
        .then(function (data) {
          // Use these methods from the markdown library to convert it
          const converter = new showdown.Converter();
          const htmlContent = converter.makeHtml(data);

          // Get the HTML div we created to show the content and load the parsed markdown in it
          document.getElementById('text-container').innerHTML = htmlContent;
          Prism.highlightAll();
        })
        .catch(function (e) {
          // Some basic error handling
          console.log('Error getting content: ' + e);
        });
    </script>
  </body>
</html>
```

Since your markdown content will be parsed to HTML elements such as `<h2>`, `<h3>`, etc. you can also use your CSS file to style it. In some cases, you might need to use `!important` after specific styles to overwrite the default styles applied by the markdown libraries.

And that's it. With the above script you should be able to load any markdown content you write in your `content.md` file. I'm adding in the next section a few extras in case you want to make it more reusable.

## Reusing the script

In my case, I have multiple pages where I want to load markdown content. Instead of writing the same lines for the script everywhere, I've separated that part into its own file called `fetchContent.js`:

```js
// The "file" parameter is the name of the file you want to use to pick the content
function fetchContent (file) {
  fetch(file)
    .then(function (response) {
      return response.text();
    })
    .then(function (data) {
      var converter = new showdown.Converter();
      var htmlContent = converter.makeHtml(data);
      document.getElementById('text-container').innerHTML = htmlContent;
      Prism.highlightAll();
    })
    .catch(function (e) {
      console.log('Error getting content: ' + e);
    });
}
```

Then, in any pages where I want to use this script, I have:

```html
<!DOCTYPE html>
<html>
  <head>
    <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/showdown/dist/showdown.min.js"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/themes/prism.min.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/prism/1.25.0/prism.min.js"></script>

    <!-- Import the new script. To avoid problems, make sure it's below the libraries -->
    <script src="/fetchContent.js"></script>
  </head>
  <body>
    <div id="text-container"></div>

    <script type="text/javascript">
      // Replace the code with a call to our new function
      fetchContent('/content.md');
    </script>
  </body>
</html>
```

If you right-click this page and click on "View source code" you can see it in use, although you might get an updated version if you're reading the tutorial long after it was written. I hope this helped!