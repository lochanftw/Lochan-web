
const entryData = [
  {
    id: '4',
    title: 'Chao Garden ToDos',
    file: 'Chao Garden',
    type: 'ToDo',
    status: 'Done!',
    path: 'todos/chao-garden',
    isNew: true,
  },
  {
    id: '3',
    title: 'Animal Crossing ToDos',
    file: 'Animal Crossing',
    type: 'ToDo',
    status: 'Rewriting!',
    path: 'todos/animal-crossing',
    isNew: true,
  },
  {
    id: '2',
    title: 'Chao Garden Changelog',
    file: 'Chao Garden',
    type: 'Changelog',
    status: 'Updated!',
    path: 'changelogs/chao-garden',
    isNew: true,
  },
  {
    id: '1',
    title: 'Animal Crossing Changelog',
    file: 'Animal Crossing',
    type: 'Changelog',
    status: 'Updated!',
    path: 'changelogs/animal-crossing',
    isNew: true,
  },
];

function loadEntries() {
  const entries = document.getElementById('entries');

  entryData.forEach((entry) => {
    // The link containing the notepad
    const a = document.createElement('a');
    a.href = `/Lochan-web/nicheone/blog/site-notes/${entry.path}`;
    a.title = entry.title;

    // Create the notepad
    const notepad = document.createElement('div');
    notepad.className = 'notepad';

    // Create the rings
    const rings = document.createElement('div');
    rings.className = 'rings';
    [...Array(5).keys()].forEach(() => {
      const ring = document.createElement('span');
      ring.className = 'ring';
      rings.appendChild(ring);
    });
    notepad.appendChild(rings);

    // Create the pages
    const pages = document.createElement('div');
    pages.className = 'pages';

    // Create the first page
    const page = document.createElement('div');
    page.className = 'page';
    const lines = document.createElement('div');
    lines.className = 'lines';
    page.appendChild(lines);

    // Create the first page content
    const list = document.createElement('ul');
    list.className = 'list';

    const fileLi = document.createElement('li');
    const fileLiLabel = document.createElement('b');
    fileLiLabel.innerText = 'File: ';
    fileLi.appendChild(fileLiLabel);
    fileLi.innerHTML += entry.file;
    
    const typeLi = document.createElement('li');
    const typeLiLabel = document.createElement('b');
    typeLiLabel.innerText = 'Type: ';
    typeLi.appendChild(typeLiLabel);
    typeLi.innerHTML += entry.type;
    
    const statusLi = document.createElement('li');
    const statusLiLabel = document.createElement('b');
    statusLiLabel.innerText = 'Status: ';
    statusLi.appendChild(statusLiLabel);
    statusLi.innerHTML += entry.status;

    list.appendChild(fileLi);
    list.appendChild(typeLi);
    list.appendChild(statusLi);
    [...Array(5).keys()].forEach(() => {
      const emptyLi = document.createElement('li');
      emptyLi.innerHTML = '&nbsp';
      list.appendChild(emptyLi);
    });
    page.appendChild(list);

    // Create the folded corner
    const pageFold = document.createElement('div');
    pageFold.className = 'page-fold';
    const div = document.createElement('div');
    const triangle = document.createElement('span');
    triangle.className = 'triangle';
    div.appendChild(triangle);
    pageFold.appendChild(div);

    page.appendChild(pageFold);
    pages.appendChild(page);
    notepad.appendChild(pages);

    // Add the notepad to the list of entries
    a.appendChild(notepad);
    entries.appendChild(a);
  });
}
