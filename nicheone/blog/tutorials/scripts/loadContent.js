
const tutorials = [
  {
    id: '8',
    title: 'Music Player',
    path: 'music-player',
    isNew: true,
  },
  {
    id: '7',
    title: 'GB Cartridge Shape',
    path: 'gb-cartridge-shape',
    isNew: false,
  },
  {
    id: '6',
    title: 'CMD Shape',
    path: 'cmd-shape',
    isNew: false,
  },
  {
    id: '5',
    title: 'Configuring Fonts',
    path: 'configuring-fonts',
    isNew: false,
  },
  {
    id: '4',
    title: 'Looping Carousel',
    path: 'looping-carousel',
    isNew: false,
  },
  {
    id: '3',
    title: 'Blog Pages',
    path: 'blog-pages',
    isNew: false,
  },
  {
    id: '2',
    title: 'Theme Switcher',
    path: 'theme-switcher',
    isNew: false,
  },
  {
    id: '1',
    title: 'Helpful Sites',
    path: 'helpful-sites',
    isNew: false,
  },
];

const windowControls = ['🗕', '🗖', '✖'];
const cmdTexts = [
  '>_ Writing content...',
  '>_ Testing demos...',
  '>_ Checking for typos...',
  '>_ Done!',
];

function loadEntries() {
  const entries = document.getElementById('entries');

  tutorials.forEach((tutorial) => {
    // The link containing the CMD
    const a = document.createElement('a');
    a.href = `/Lochan-web/nicheone/blog/tutorials/site/${tutorial.path}`;
    a.title = tutorial.title;

    // Parent container of the whole CMD
    const window = document.createElement('div');
    window.className = 'window';

    // Create the top bar of the CMD window
    const windowData = document.createElement('div');
    windowData.className = 'window-data';

    // Add the icon and title of the top bar
    const programName = document.createElement('div');
    programName.className = 'program-name';
    const img = document.createElement('img');
    img.src = '/Lochan-web/nicheone/assets/blog/tutorials/ui/cmd-icon.svg';
    img.height = 16;
    img.alt = '';
    programName.appendChild(img);
    const windowTitle = document.createElement('p');
    windowTitle.innerText = tutorial.title;
    programName.appendChild(windowTitle);
    windowData.appendChild(programName);

    // Add the minimize/maximize/close icons to the top bar
    const controls = document.createElement('div');
    controls.className = 'controls';
    windowControls.forEach((windowControl) => {
      const control = document.createElement('div');
      control.className = 'control';
      const span = document.createElement('span');
      span.innerText = windowControl;
      control.appendChild(span);
      controls.appendChild(control);
    });
    windowData.appendChild(controls);
    window.appendChild(windowData);

    // Create the text area of the CMD
    const cmd = document.createElement('div');
    cmd.className = 'cmd';
    const div = document.createElement('div');
    cmdTexts.forEach((cmdText) => {
      const p = document.createElement('p');
      p.innerText = cmdText;
      div.appendChild(p);
    });
    const br = document.createElement('br');
    div.appendChild(br);
    const inputRequest = document.createElement('p');
    inputRequest.innerText = '>_ Read tutorial? (Y/n)';
    const blinkingUnderscore = document.createElement('span');
    blinkingUnderscore.innerText = '_';
    inputRequest.appendChild(blinkingUnderscore);
    div.appendChild(inputRequest);
    cmd.appendChild(div);
    window.appendChild(cmd);

    // Add the New highlight
    if (tutorial.isNew) {
      const newHighlight = document.createElement('img');
      newHighlight.src = '/Lochan-web/nicheone/assets/common/chao-new.gif';
      newHighlight.className = 'new-highlight';
      a.appendChild(newHighlight);
    }

    // Add the CMD to the link and that to the main container
    a.appendChild(window);
    entries.appendChild(a);
  });
}
