let currentImageId = '-1';
let images = [{ id: '-1', src: '', alt: '', description: '' }];
const gallerySectionData = [
  {
    id: 'cat-villagers',
    title: 'Cat Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/bob.png',
        alt: 'Bob spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/kiki.png',
        alt: 'Kiki spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/mitzi.png',
        alt: 'Mitzi spritesheet',
      },
    ],
  },
  {
    id: 'dog-villagers',
    title: 'Dog Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/cookie.png',
        alt: 'Cookie spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/biskit.png',
        alt: 'Biskit spritesheet',
      },
    ],
  },
  {
    id: 'koala-villagers',
    title: 'Koala Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/lyman.png',
        alt: 'Lyman spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/melba.png',
        alt: 'Melba spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/sydney.png',
        alt: 'Sydney spritesheet',
      },
    ],
  },
  {
    id: 'rabbit-villagers',
    title: 'Rabbit Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/dotty.png',
        alt: 'Dotty spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/coco.png',
        alt: 'Coco spritesheet',
      },
    ],
  },
  {
    id: 'frog-villagers',
    title: 'Frog Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/henry.png',
        alt: 'Henry spritesheet',
      },
    ],
  },
  {
    id: 'hamster-villagers',
    title: 'Hamster Villagers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/npcs/marlo.png',
        alt: 'Marlo spritesheet',
      },
    ],
  },
  {
    id: 'trees',
    title: 'Trees',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/trees/tree.png',
        alt: 'Tree spritesheet',
      },
    ],
  },
  {
    id: 'flowers',
    title: 'Flowers',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/bloom_dandelions.png',
        alt: 'Bloom dandelions spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/young_dandelions.png',
        alt: 'Young dandelions spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/red_pansies.png',
        alt: 'Red pansies spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/white_pansies.png',
        alt: 'White pansies spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/yellow_pansies.png',
        alt: 'Yellow pansies spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/red_tulips.png',
        alt: 'Red tulips spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/white_tulips.png',
        alt: 'White tulips spritesheet',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/background/yellow_tulips.png',
        alt: 'Yellow tulips spritesheet',
      },
    ],
  },
  {
    id: 'items',
    title: 'Items',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/apple.png',
        alt: 'Apple item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/cherry.png',
        alt: 'Cherry item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/lemon.png',
        alt: 'Lemon item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/orange.png',
        alt: 'Orange item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/peach.png',
        alt: 'Peach item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/persimmon.png',
        alt: 'Persimmon item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/bloom_dandelions.png',
        alt: 'Bloom dandelions item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/young_dandelions.png',
        alt: 'Young dandelions item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/red_pansies.png',
        alt: 'Red pansies item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/white_pansies.png',
        alt: 'White pansies item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/yellow_pansies.png',
        alt: 'Yellow pansies item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/red_tulips.png',
        alt: 'Red tulips item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/white_tulips.png',
        alt: 'White tulips item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/yellow_tulips.png',
        alt: 'Yellow tulips item icon',
      },
      {
        src: '/Lochan-web/nicheone/assets/games/ac-game/items/leaf.png',
        alt: 'Leaf item icon',
      },
    ]
  }
];

// Shows/hides the image viewer
function toggleImageViewer (id, shouldOpen) {
  // Get UI elements of the viewer
  const imageViewer = document.getElementById('image-viewer');
  const imageViewed = document.getElementById('image-viewed');
  const imageTitle = document.getElementById('image-title');

  // Get the data of the clicked image
  const imageData = images.find((image) => image.id === id) || images[0];

  // Put the data in the UI
  imageViewed.alt = imageData.alt;
  imageViewed.src = imageData.src;
  imageTitle.innerText = imageData.alt;
  
  // Show/hide the viewer
  if (shouldOpen && !imageViewer.open) imageViewer.showModal();
  if (!shouldOpen && imageViewer.open) imageViewer.close();
  currentImageId = parseInt(id);
}

// Shows the next/prev image when the arrow buttons are clicked
function changeViewedImage (direction) {
  // Get UI elements of the viewer
  const imageViewed = document.getElementById('image-viewed');
  const imageTitle = document.getElementById('image-title');

  // Calculate what should be the new image Id
  if (direction === 'prev') {
    currentImageId = currentImageId <= 0 ? images.length - 1 : currentImageId - 1;
  } else {
    currentImageId = currentImageId >= images.length - 1 ? 0 : currentImageId + 1;
  }

  // Get the data of the new image
  const imageData = images.find((image) => image.id === currentImageId.toString());

  // Put the data in the UI
  imageViewed.alt = imageData.alt;
  imageViewed.src = imageData.src;
  imageTitle.innerText = imageData.alt;
}

// Renders the images programmatically so it's easier to have detailed data about them
function renderGallery () {   
  // Get the UI elements and prepare the images so they have Ids for the viewer     
  const gallery = document.getElementById('gallery');

  let parsedImages = [];
  gallerySectionData.forEach((section) => {
    const indexOffset = parsedImages.length;
    section.images.forEach((image, iId) => {
      parsedImages.push({
        ...image,
        id: (indexOffset + iId).toString(),
        type: section.id,
      })
    });
  })
  images = parsedImages;

  // Create all the img elements with the images' data and add them to the container
  gallerySectionData.forEach((section) => {
    const div = document.createElement('div');
    const h2 = document.createElement('h2');
    const sectionGallery = document.createElement('div');

    div.className = 'section';
    sectionGallery.id = section.id;
    h2.innerText = section.title;

    div.appendChild(h2);
    div.appendChild(sectionGallery);
    gallery.appendChild(div);
  });

  images.forEach((image) => {
    const img = document.createElement('img');
    img.id = image.id;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = image.src;
    img.alt = image.alt;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `View ${img.alt}`);
    img.addEventListener('click', () => toggleImageViewer(img.id, true));
    img.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggleImageViewer(img.id, true);
    });

    const sectionGallery = document.getElementById(image.type);
    sectionGallery.appendChild(img);
  });
}
