const MISC_PAGES = {
  pages: {
    title: 'Pages',
    links: [
      { text: 'Trainer Card', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/trainer-card' },
      { text: 'My Collection', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/friend-areas/?mode=collection' },
      { text: 'Catch \'em All!', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/maps/' },
      { text: 'Inspiration', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/inspiration' },
      { text: 'Cool Sites', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/cool-sites' },
    ],
  },
  devLogs: {
    title: 'Dev Logs',
    links: [
      { text: 'Berry Garden', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/berry-garden' },
      { text: 'Friend Areas', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/friend-areas' },
      { text: 'Team Base', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/team-base' },
    ],
  },
  toDo: {
    title: 'To-Do',
    links: [
      { text: 'Berry Garden', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/to-do/berry-garden' },
      { text: 'Friend Areas', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/to-do/friend-areas' },
      { text: 'Team Base', url: '/Lochan-web/nicheone/shrines/monster-catching/pokemon/misc/to-do/team-base' },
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
