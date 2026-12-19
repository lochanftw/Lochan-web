const mapLink = document.getElementById('back-to-map');
const areaName = document.getElementById('area-name');
const areaDescription = document.getElementById('area-description');
const areaImage = document.getElementById('area-image');
const areaResidents = document.getElementById('area-residents');
const residentsTitle = document.getElementById('residents-title');
const residentSummary = document.getElementById('resident-summary');
const residentList = document.getElementById('resident-list');

function readCollection () {
  try {
    return JSON.parse(localStorage.getItem('pkmn-shrine'))?.friend_areas ?? {};
  } catch {
    return {};
  }
}

function renderArea () {
  const key = location.hash.slice(1).toLowerCase();
  const area = Object.hasOwn(FRIEND_AREAS, key) ? FRIEND_AREAS[key] : null;
  const collectionMode = new URLSearchParams(location.search).get('mode') === 'collection';
  mapLink.href = collectionMode ? '../?mode=collection' : '../?mode=demo';
  areaImage.hidden = !area;
  areaResidents.hidden = !area;
  residentList.replaceChildren();

  if (!area) {
    document.title = 'Niche — Friend Area';
    areaName.textContent = 'Friend Area';
    areaDescription.textContent = 'Choose a Friend Area on the map to see its details.';
    return;
  }

  document.title = `Niche — ${area.name}`;
  areaName.textContent = area.name;
  areaDescription.textContent = area.description;
  areaImage.src = `/Lochan-web/nicheone/assets/shrines/pokemon/favourites/friend-area-backgrounds/${key}.webp`;

  const residents = collectionMode
    ? Object.values(readCollection()[key]?.expansion_0?.pokemon ?? {}).map(pokemon => pokemon?.name).filter(Boolean)
    : area.pokemon.map(pokemon => pokemon.replace(/[_-]/g, ' '));
  residentsTitle.textContent = collectionMode ? 'Your Pokémon' : 'Pokémon found here';
  residentSummary.textContent = collectionMode
    ? (residents.length ? `${residents.length} of ${area.capacity} spaces filled` : 'No Pokémon have joined this area yet.')
    : '';
  residentSummary.hidden = !collectionMode;
  for (const name of residents) {
    const item = document.createElement('li');
    item.textContent = name;
    residentList.appendChild(item);
  }
}

areaImage.addEventListener('error', () => { areaImage.hidden = true; });
window.addEventListener('hashchange', renderArea);
renderArea();
