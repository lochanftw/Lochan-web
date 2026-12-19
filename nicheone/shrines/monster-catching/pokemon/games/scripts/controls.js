const MISC_PAGES = {
  pages: {
    title: 'Pages',
    links: [
      { text: 'Overview', url: '#overview' },
      { text: 'Pokémon Yellow', url: '#pokemon-yellow' },
      { text: 'Pokémon Crystal', url: '#pokemon-crystal' },
      { text: 'Pokémon Ruby', url: '#pokemon-ruby' },
      { text: 'PMD: Blue Rescue Team', url: '#pmd-blue-rescue-team' },
    ],
  },
};

function loadPagesList () {
  const pagesContainer = document.getElementById('pages');

  Object.values(MISC_PAGES).forEach((page) => {
    const separator = document.createElement('div');
    separator.className = 'separator';
    pagesContainer.appendChild(separator);

    const h3 = document.createElement('h3');
    h3.innerText = page.title;
    pagesContainer.appendChild(h3);

    page.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.url;
      a.innerText = link.text;
      pagesContainer.appendChild(a);
    });
  });
}

function initMisc () {
  loadThemeList();
  presetTheme();
  loadPagesList();
}
