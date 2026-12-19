// Fetches the markdown content to load in a page
function fetchContent (file) {
  fetch(file)
    .then(function (response) {
      if (!response.ok) throw new Error('Article unavailable');
      return response.text();
    })
    .then(function (data) {
      var converter = new showdown.Converter();
      var htmlContent = converter.makeHtml(data);
      const article = document.getElementById('text-container');
      article.innerHTML = htmlContent;
      article.querySelectorAll('img').forEach(img => {
        img.loading = 'lazy';
        img.decoding = 'async';
      });
      article.querySelectorAll('a[target]').forEach(link => {
        link.rel = 'noopener noreferrer';
      });
      Prism.highlightAllUnder(article);
    })
    .catch(function (e) {
      const retry = document.createElement('button');
      retry.textContent = 'Try loading the article again';
      retry.onclick = () => fetchContent(file);
      document.getElementById('text-container').replaceChildren(retry);
    });
}
