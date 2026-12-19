# Lochan

[Open the site](https://lochanftw.github.io/Lochan-web/)

The Home page leads to Niche and the professional portfolio. The repository
contains the source for all three. The `gh-pages` branch holds the static site.

## Local preview

Use Python 3.10+ and Node.js 22 with npm. From the repository root run

```sh
npm ci --prefix "professional portfolio"
npm run build --prefix "professional portfolio"
python serve.py
```

Open http://127.0.0.1:4176/ to preview all three sections together.

## GitHub Pages

After building the professional portfolio, run `python build_pages.py` to
generate a fresh `_site` directory. The build rewrites local URLs for
`/Lochan-web/` and includes the Home entry point. To update the public site,
publish the contents of this directory at the root of the `gh-pages` branch.
The local Python server is only for development.
