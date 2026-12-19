let currentImageId = '-1';
let images = [{ id: '-1', src: '', alt: '', description: '' }];
const gallerySectionData = [
  {
    id: 'home',
    title: 'Home',
    description: 'These are some of the rooms in my house. When I reconnected, I realized that most of it was a mess and I have no idea why. I guess I started to redecorate and left it halfway done. So instead, I took pics of the finished rooms and nice corners. If I ever complete the decoration, I\'ll add new pics here.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/kitchen.jpg',
        description: 'This room was the first one that I ever tried to decorate with a bit more realism. Usually, I\'d pick decor from the same theme just to earn points instead of making it look my own. After I "completed" the game, I decided I wanted to make my house mine, and this is where I started. I particularly like how cluttered it is.',
        alt: 'Kitchen',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/bathroom.webp',
        description: 'This was the second room that I tried to make realistic. It has way less decoration, but then again, it\'s a bathroom, so there isn\'t much to put in it. I like the Keroppi thingy in there. I think it\'s the only Sanrio furniture I ended up using.',
        alt: 'Bathroom',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/japanese_thingy.jpg',
        description: 'This room is a survivor from the themed decoration I had for earning points. I always went for japanese-styled houses because it felt easier than other styles, no idea why. There is some stuff from here that I\'d like to keep, mainly the plants and bugs, but as details within a whole different setting.',
        alt: 'Japanese-style room',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/desk.webp',
        description: 'Just a little piece of one of my rooms. The whole thing is a bit messy, but I like this specific corner for writing, with some books in the background. If I ever redecorate, I\'ll fill this room with bookshelves, plants and places to write/draw.',
        alt: 'Desk',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/garden.webp',
        description: 'I love plants, and since I couldn\'t fit all of them inside the house, I placed them in the garden. One thing that disappointed me a lot from ACNH was the huge lack of plant variety. I feel like there used to be more and, even if there weren\'t, it\'s still a disappointment that they didn\'t add them. Instead, they cut off lots of furniture collections.',
        alt: 'Garden',
      },
    ],
  },
  {
    id: 'enchanted-forest',
    title: 'Enchanted Forest',
    description: 'This is a multi-layered forest around my house, which sits at the highest level. I placed trees and bamboos at different levels. The parts closer to the western beach have palm trees instead. Playing with the game\'s perspective makes it look nice, with lots of little decorations hidden between the trees and magical mushroom lights.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_entrance.webp',
        description: 'This is the entrance to the Enchanted Forest, located in the northwest corner. The area is designed in multiple levels to give a more lush feeling, with different types of lights for that "enchanted" feeling. Since it also has japanese/chinese vibes, I decorated the only entrance with these statues.',
        alt: 'Entrance',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_neighbors.webp',
        description: 'Skye (left) and Ozzie (right) live right after entering the forest. The bench between both houses has great views when playing with the perspective, because of the palm trees on the lower level behind it. I remember feeling rather proud after finishing this piece as it was my first time playing with levels and perspective.',
        alt: 'My neighbors',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_spa.jpg',
        description: 'Next to Ozzie\'s house, there are some hotsprings and playing areas. Oh, how I wish furniture was more interactive for them to get in! Many of my neighbours\' houses have their own little decor like these.',
        alt: 'Mini spa',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_pandas.webp',
        description: 'There are a lot of small things scattered in the Enchanted Forest to give it a relaxed, magical ambience with both sounds and lights. Walking through the middle level let\'s you see the panda family from different angles, partially hidden by the trees.',
        alt: 'Panda family',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_mushroom_lookout.webp',
        description: 'This spot is a nice place to sit and look at the stars. It\'s at the northern edge of the forest, so you can also look at the see. At night, the mushroom lights make it look pretty whimsical.',
        alt: 'Mushroom lookout',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/enchanted_forest_near_home.webp',
        description: 'At the top of the forest, on the northwestern edge, sits my house. This picture is the path leading to it, illuminated by multi-colored mushroom lights.',
        alt: 'Home entrance',
      },
    ],
  },
  {
    id: 'seashore',
    title: 'Seashore',
    description: 'I\'m dumping here how all my beaches and seashore areas are decorated. These pictures start at the northeast corner of the island and follow its border counter-clockwise, finishing in the place where Redd docks his ship.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/seashell_napping_spot.webp',
        description: 'This might not be a good spot for napping in real life, but in Animal Crossing? Of course it is! I just wanted an excuse to use all that shell furniture, and a beach napping spot was perfect for that. Also, a little goldfish on the corner because there are never too many critters when it comes to decoration.',
        alt: 'Seashell napping spot',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/seashell_bar.webp',
        description: 'This was the first bar I created on my island. I remember going bananas with both bars and painted stands like the one you see in here. Also, I love the aesthetic of bubble teas and popsicles, but I don\'t really like them in real life because they\'re too sweet for me...still cute though. The grapes on the stand are from New Year if I recall. I just wanted to use those somewhere.',
        alt: 'Seashell bar',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/beach_2.webp',
        description: 'This is the top part of the Jock Beach. Sadly, I don\'t remember for who I created it originally, but I\'m sure it was for a jock neighbor because of all the sports decor I placed in it. In the background, you can see a staircase that leads nowhere. That\'s for diving. You climb up there with a bathing suit and then jump, because it\'s next to the water.',
        alt: 'Jock beach',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/beach_1.webp',
        description: 'This is a slightly less jock-y part of the beach, but still a little bit. It was also my first experiment coloring furniture, right before I got into creating colored stands and bars everywhere.',
        alt: 'Jock beach',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/fish_market.webp',
        alt: 'Fish market',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/horseshoe_crabs.webp',
        alt: 'Horseshoe crabs',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/lighthouse.webp',
        alt: 'Lighthouse',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/pirate_bay.webp',
        alt: 'Pirate bay',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/redds_dock.webp',
        alt: 'Redd\'s dock',
      },
    ],
  },
  {
    id: 'botanical-garden',
    title: 'Botanical Garden',
    description: 'I love botanical gardens! In my Minecraft gallery there\'s also one, to back my point. Anyways, this one is a small garden where I placed all the fruit trees and flower types, as well as every plant decor I could find. I wish they hadn\'t cut so many plants from the previous games. There\'s really no excuse for how many furniture was left out and I\'m still salty about that. This section will definitely get more pics BTW',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/botanical_garden_plants.jpg',
        alt: 'Plant expo',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/botanical_garden_flowers.jpg',
        alt: 'Flower collection',
      },
    ],
  },
  {
    id: 'carnival',
    title: 'Carnival',
    description: 'I just really wanted to have something like this. I like carnivals and I like fairs, even though I get anxious because there are too many people. So I decorated the spot southeast of my city hall with rides, balloons and sweets.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/carnival_plaza.jpg',
        alt: 'Plaza',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/carnival_beach.webp',
        alt: 'Beach & Bar',
      },
    ],
  },
  {
    id: 'cemetery',
    title: 'Cemetery',
    description: 'This whole area? Inspired by the tile design (not my own) that looks like an open grave in the second picture. I also wanted something with a Halloween feel to it, so it worked well with the tile design I mentioned. Pumpkins everywhere!',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/cemetery_entrance.webp',
        alt: 'Entrance',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/cemetery_graveyard.webp',
        alt: 'Graveyard',
      },
    ],
  },
  {
    id: 'stargazing-peak',
    title: 'Stargazing Peak',
    description: 'I wanted to dedicate a little spot to Blathers and Celeste. This part is for her, with a telescope and some of the decor created with her recipes. Also, if I recall, I got inspired for the spot because she showed up there when I was figuring out what to put in that area. It\'s located next to the Digsite, which is the piece for Blathers (check the pic in the Various section).',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/stargazing_peak_1.webp',
        alt: 'Stargazing Spot',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/stargazing_peak_2.webp',
        alt: 'Relax area',
      },
    ],
  },
  {
    id: 'teddy-bear-forest',
    title: 'Teddy Bear Forest',
    description: 'This is sorely missing pictures, and possibly some extra decor. It\'s on the southeast corner of the island, where I have the campsite. I built a forest around it and put some campfires for the visitors. Also, watch out! There are bears in this forest. TEDDY bears.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/teddy_bear_forest_1.jpg',
        alt: 'Camping area',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/teddy_bear_forest_2.webp',
        alt: 'Teddy bears',
      },
    ],
  },
  {
    id: 'various',
    title: 'Various',
    description: 'I\'m dumping here all the areas that are scattered between the biggest ones. I will probably add more pictures for some and they\'ll become a section. But until then, they need to sit somewhere.',
    images: [
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/bazar.jpg',
        alt: 'Bazar',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/cookies_garden.jpg',
        alt: 'Cookie\'s Garden',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/tangys_arcade_1.jpg',
        alt: 'Tangy\'s Arcade 1',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/tangys_arcade_2.webp',
        alt: 'Tangy\'s Arcade 2',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/flea_market.webp',
        alt: 'Flea Market',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/lake.webp',
        alt: 'Lake',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/museum.webp',
        alt: 'Museum',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/able_sisters.webp',
        alt: 'Able Sisters',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/playground.jpg',
        alt: 'Playground',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/digsite.webp',
        alt: 'Digsite',
      },
      {
        src: '/Lochan-web/nicheone/assets/gallery/animal-crossing-nh/dreaming.webp',
        alt: 'Dream (love the aesthetic)',
      },
    ],
  },
];

// Shows/hides the image viewer
function toggleImageViewer (id, shouldOpen) {
  // Get UI elements of the viewer
  const imageViewer = document.getElementById('image-viewer');
  const imageViewed = document.getElementById('image-viewed');
  const imageTitle = document.getElementById('image-title');
  const imageDescription = document.getElementById('image-description');

  // Get the data of the clicked image
  const imageData = images.find((image) => image.id === id) || images[0];

  // Put the data in the UI
  imageViewed.alt = imageData.alt;
  imageViewed.src = imageData.src;
  imageTitle.innerText = imageData.alt;
  imageDescription.innerText = imageData.description;
  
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
  const imageDescription = document.getElementById('image-description');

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
  imageDescription.innerText = imageData.description;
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
    const p = document.createElement('p');
    const sectionGallery = document.createElement('div');

    div.className = 'section';
    sectionGallery.id = section.id;
    h2.innerText = section.title;
    p.innerText = section.description;

    div.appendChild(h2);
    sectionGallery.appendChild(p);
    div.appendChild(sectionGallery);
    gallery.appendChild(div);
  });

  images.forEach((image) => {
    const img = document.createElement('img');
    img.id = image.id;
    img.loading = 'lazy';
    img.style.aspectRatio = 'auto 16 / 9';
    img.width = 1080;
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
