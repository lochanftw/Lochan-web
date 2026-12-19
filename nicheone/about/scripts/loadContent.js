let isSectionsCollapsed = true;

// Changes the tab
function toggleSections () {
  const sectionsButton = document.getElementById('sections-button');
  const sectionsMenuContainer = document.getElementById('sections-menu-container');

  sectionsButton.className = isSectionsCollapsed ? '' : 'collapsed';
  sectionsMenuContainer.className = isSectionsCollapsed ? '' : 'collapsed';
  isSectionsCollapsed = !isSectionsCollapsed;
}

// Changes the About section viewed
function changeActiveTab (newTab) {
  const tabs = {
    'about-me': document.getElementById('about-me'),
    'about-reena': document.getElementById('about-reena'),
    'about-gaudy': document.getElementById('about-gaudy'),
  };

  Object.keys(tabs).forEach((key) => {
    tabs[key].style.display = key === newTab ? 'flex' : 'none';
  });
}