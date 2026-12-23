const GIFS = [
  'blathers-sleeping',
  'bulleting-board',
  'butterflies',
  'cozy-cafe',
  'deep-fish',
  'doctor-alli',
  'dog-park',
  'dotty-butterfly-watching',
  'dung-beetle',
  'fish-tank',
  'flower-garden',
  'horseshoe-crabs',
  'lakeside',
  'lighthouse',
  'patty-bug-watching',
  'pirate-bay',
  'reese-and-cyrus-wedding',
  'sea-fish',
  'sydney-nurse',
  'tent',
  'the-roost',
  'watching-the-sunset-together',
];

var gif = GIFS[20];

function changeGif () {
  const gifPlaying = document.getElementById('gif-playing');
  const phoneScene = document.getElementById('gif-mobile');
  if (phoneScene) {
    if (gif === 'the-roost') phoneScene.srcset = '/Lochan-web/nicheone/assets/shrines/animal-crossing/gifs/the-roost-mobile.webp';
    else phoneScene.removeAttribute('srcset');
  }
  gifPlaying.src = `/Lochan-web/nicheone/assets/shrines/animal-crossing/gifs/${gif}.webp`;
}

function nextGif () {
  const currentGifIndex = GIFS.indexOf(gif);
  const nextIndex = currentGifIndex < GIFS.length - 1 ? currentGifIndex + 1 : 0;
  gif = GIFS[nextIndex];
  changeGif();
}

function prevGif () {
  const currentGifIndex = GIFS.indexOf(gif);
  const prevIndex = currentGifIndex <= 0 ? GIFS.length - 1 : currentGifIndex - 1;
  gif = GIFS[prevIndex];
  changeGif();
}

function initVideoUI () {
  changeGif();
}
