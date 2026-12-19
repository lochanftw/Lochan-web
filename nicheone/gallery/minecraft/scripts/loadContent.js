let currentImageId = '-1';
let images = [{ id: '-1', src: '', alt: '', description: '' }];
const rawImages = [
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-sunset.webp',
    alt: 'Aquarium during sunset',
    description: 'The building is barely visible, but I just like the sunset behind it. I hope that once I make the surface area bigger and add more stuff on the sky, the view will be prettier. Since most of the building is underwater, right now it looks like a tiny, sad house floating on the sea. One of these days I\'ll finish it, I promise. The best part is that building the whole thing took hours because I had to dry the underwater rooms. I chose to do that while having the most basic, cubic house ever. Yep, clear priorities.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-turtles-and-axolotl.webp',
    alt: 'Aquarium Turtles & Axolotl Lake',
    description: 'This lake was originally meant for the turtles, but then I discovered that axolotls were a thing and I hadn\'t accounted for them, so I just dropped them here for now. I still need to get more sand and sandstone to make the lake bigger anyways, so might as well add a separate area for the axolotls. Oh, also, this place was also going to have the frogs. But then they decided to jump over the fence and I realized it wasn\'t going to work.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-stairs.webp',
    alt: 'Aquarium Staircase',
    description: 'I never got particularly good at decorating interiors, so I just filled the place with frames containing sea-related stuff. Basically all the corals, fish, etc. And slimeballs. Because I just didn\'t know what to use anymore.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-frogs.webp',
    alt: 'Aquarium Frogs\' enclosure',
    description: 'Since I couldn\'t put the frogs outside because they jumped over the fence, I used the central space of the staircase. I tried to make it look a bit swampy as well. And THEN had to put glass all around it when I realized that they can jump REALLY high, not just above fences. I have 2/3 of the frog variants. No idea where the third one is, but I don\'t want to look it up just yet to keep it a "surprise".',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-salmon.webp',
    alt: 'Aquarium Salmon tank',
    description: 'This was the first tank where I put some fish, since living in a cold region it\'s either these or cods. It really brought me joy to have the first creatures after hours building the place and "drying" all the water. In fact, I might have added these before the building was even finished.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-cods.webp',
    alt: 'Aquarium Cod tank',
    description: 'These was the second tank I populated. And just like the tropical fish, I have no idea why they like to huddle together on one spot of their tank. They\'re not even close to the trapdoor, so it\'s not like they\'re trying to escape.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-pufferfish.webp',
    alt: 'Aquarium Pufferfish tank',
    description: 'These guys were the only variety of fish from when I used to play back then, I think? Anyways, I died inside this tank while putting them in there. The reason? They kept pushing me to the side with their poison, so I could\'t reach the trapdoor to exit the tank and drowned in it. I\'m truly a Minecraft pro.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-clownfish.webp',
    alt: 'Aquarium Clownfish tank',
    description: 'This is a fish tank for clownfish, which is one of the few species that I recognize and can name in English. When I first built it, I left a hole in the glass and they escaped...had to travel another 5k blocks back to a warm ocean, since I live in a cold region. The PAIN.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-miku.webp',
    alt: 'Miku Allay in the Aquarium',
    description: 'Here is a close-up of one of my allays, nothing else. I\'m using the Vocallay texture pack, which makes them look like Vocaloid characters. I keep them as "visitors" of the aquarium, since I haven\'t built anything big enough to need help (yet). I haven\'t collected all of the variants yet, but I\'d like to do that as well.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-tropical-fish-area.webp',
    alt: 'Aquarium Tropical Fish Area',
    description: 'Here I wanted to have a semicircular tank with all the tropical fish to walk around the center looking at them. But they\'re always on the same end of the tank, so the rest is mostly empty, making it a bit pointless. Oh well.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/aquarium-tropical-crowd.webp',
    alt: 'Aquarium Tropical Fish Tank',
    description: 'This is what I mean by having them all on one end. For some reason, all my tropical fish just huddle on this side. There is a trapdoor around there, but still. I tried placing a trapdoor on the other end to see if that would attract them, but it didn\'t, so I guess they\'re staying on this corner forever.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-overview.webp',
    alt: 'Botanical Garden overview',
    description: 'This is the general view of the Botanical Garden so you can get an idea of its layout. It\'s not as big as I initially wanted it to be, but tbh I ended up liking it this way. I\'ll probably end up creating floating islands to simulate whole biomes anyways, so the garden is fine this size.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-1.webp',
    alt: 'Botanical Garden building entrance',
    description: 'This is the main building of my Botanical Garden. I started it right after the Aquarium, because building a decent house could wait a bit longer. It took all of my dark oak, but I really liked how it looks now, paired with birch, glass and cherry leaves/saplings. Botanical gardens are one of my favourite places to visit alongside aquariums so, given how many plants were added, I couldn\'t let it pass.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-2.webp',
    alt: 'Botanical Garden inside (right)',
    description: 'This is the right side of the Botanical Garden building. It\'s a mix of showcasing tiny-sized biomes plus some pots to show all the flowers, mushrooms, saplings, etc. I know I\'m missing a few, but I don\'t want to look them up yet so it\'s a surprise once I find them.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-3.webp',
    alt: 'Botanical Garden inside (left)',
    description: 'This is the left side of the Botanical Garden building. It has a small sample of a pale garden, lush "cave", cherry groove and desert/wasteland. They really added lots of biomes while I was out and I kept stumbling upon them not knowing anything. The pale garden crept me out to no end and I didn\'t even find the creaking in there. Thankfully, because I also wasn\'t aware those were a thing and I would have probably screamed if it had sneaked up on me.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-4.webp',
    alt: 'Botanical Garden lake source',
    description: 'I selected some of my favourite spots from the garden. This is a view of the main building taken from the top of a little pond that comes from between the jungle/swamp trees.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-5.webp',
    alt: 'Botanical Garden mangrove trees',
    description: 'I grew a bunch of mangrove trees a left them there in whichever way they generated. The result was a very dense area around the path, and I quite like the natural feel of it. I might add some mud/moss eventually too.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-6.webp',
    alt: 'Botanical Garden tree corridor',
    description: 'I just those are nice in real-life gardens, so I tried creating one in here. It\'s not as dense as I would have liked, but pretty close. If I ever make the garden bigger, I\'ll probably add another, but with more trees behind the ones surrounding the path.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-14.webp',
    alt: 'Botanical Garden plaza',
    description: 'This is a view of the central area of the garden. It has some benches and a little lake. Nothing fancy, but I find it cozy.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-8.webp',
    alt: 'Botanical Garden armadillos',
    description: 'This felt like the right place to put these little guys. Had to bring them from faaaar away, but totally worth it. The area was meant to simulate their environment, with the trees and all, but the sand/dirt didn\'t look that good, so it ended up with just grass.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-9.webp',
    alt: 'Botanical Garden Nether entrance',
    description: 'When I first went into the Nether, I spawned near a warped forest and I LOVED it. Back in the day (man, I sound old) everything was either nether waste or a fortress, so this was a nice change. Dind\'t love the endermen infestation though. Anyways, it seemed right to add a small section for Nether plants...and then I read about crimson forests after I ran out of space. Great planning on my part. Since I haven\'t discovered any of those yet, that\'s a problem for future me. Oh, I also brought back a strider, but it felt bad to have him freezing, so I prepared a lava pool for him. I\'ll make it bigger at some point. And less prison-like, but I just didn\'t want to fall in it.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-12.webp',
    alt: 'Botanical Garden warped forest',
    description: 'This is my small representation of a warped forest. The skeleton horses were a surprised a few days after I started my world. I didn\'t know those were a thing (of course) and was just building around my base. A storm started, night came and I had phantoms, thunderbolts and...a quartet of these guys spawned atop of one of my sheep farms. What a surprise to approach the area to see what that was only to get attacked by skeletons. Anyways, I managed to keep three out of four and named them after the Four Horsemen of Apocalypse. Sadly, I\'m missing one and I haven\'t found any other skeleton horses since that one time.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/botanical-garden-13.webp',
    alt: 'Botanical Garden End area',
    description: 'I wanted to create a small section for the End with some chorus plants, but it ended looking quite sad ngl. I\'ll probably expand the Nether area into this one and create a crimson forest instead. And then I guess I\'ll either move this to a taller place, where the chorus plants can grow bigger, or leave it for a floating island, where I can build an End city to spice it up a bit.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cat-cafe.webp',
    alt: 'Cat Cafe from the distance',
    description: 'That building on the distance is my Cat Cafe. Right now it looks a bit misplaced, since all my other buildings are packed together around my house. But since I plan on adding more stuff, it\'ll eventually merge with the rest.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cat-cafe-front.webp',
    alt: 'Cat Cafe front',
    description: 'Those are little cat ears at the top of the building. I tried to use different materials than my usual ones, because I always end up building with dark oak and birch. I went mainly with white clay, cherry and jungle wood to give it some sort of soft pastel feel.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cat-cafe-inside.webp',
    alt: 'Cat Cafe inside',
    description: 'I tried to collect all the cat types and at this point I\'m only missing black cats because, since I live in a cold region, it\'s hard to get to any swamps (let alone finding a witch hut). I ended up with repeated colors because I kept forgetting which ones I had. Seeing they had added so many variants was very exciting, so I created this cafe to have a place for them. I also tried to create a little cat tower, placed near a wall.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cat-cafe-menu.webp',
    alt: 'Cat Cafe kitchen and menu',
    description: 'This is a close-up of the kitchen area, with some items displayed plus the menu at the top to simulate a cafe/bakery.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/sheep-farms-overview.webp',
    alt: 'Sheep farms overview',
    description: 'This is the complete view of my sheep farms. It\'s basically 16 buildings made of wool with the shape of a sheep head. The corridors they form are decorated with trees and flowers, with bees flying around. Love to walk among them, even if it\'s not the most efficient sheep farm design.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/house-front-1.webp',
    alt: 'House front',
    description: 'This is the front of my house. I ended up building it after the sheep/crop farms, the aquarium and the botanical garden. I even got derailed building a prison under my house because the zombie pigmen were in the way. Priorities!',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/house-garden.webp',
    alt: 'House roof garden',
    description: 'I added a little garden to the roof top of my house to make it a bit less square-y. It\'s a nice place to enjoy the view of the area and I just like to put gardens everywhere.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/farms-aurora.webp',
    alt: 'Farm view under an aurora',
    description: 'This is the view of the farms from the roof garden under an aurora. I love when those happen.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/main-room.webp',
    alt: 'House main room',
    description: 'This is the main room of my house, with a kitchen and every crafting block I have. Even if I don\'t use most of them and sometimes I don\'t even know what they do. I also drop any new pets in here until I find a better place, which is why there are a bunch of dogs in there. I plan on creating a dog cafe or similar (maybe a hot dog restaurant?).'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/bedroom.webp',
    alt: 'House bedroom',
    description: 'This is the bedroom. Nothing much in it, just some storage for treasure, armors and tools. But it\'s nice to have it separated.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/reena-and-gaudy.webp',
    alt: 'Reena and Gaudy',
    description: 'And these are my cats, Reena and Gaudy. They\'re the highlight of the whole house, really. They were pretty much the first ones I got, and I chose these breeds because they\'re the ones that look the closes to my irl cats (you can check my About page for a pic of them).'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/prison-corridor.webp',
    alt: 'Prison corridor',
    description: 'This is the entrance to the prison located below my house. Why is there a prison? Because I used to have a pig pen with no roof, and I forgot that pigs struck by rays transform into zombie pigmen. I left them there after they transformed, but once I started to build my house, they got in the way, so I thought this would be a nice place to have them. As nice as a prison can be, I guess. Super noisy though, because they\'re right below the main room and I don\'t feel like relocating them. That was a pain the first time I did it.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/prison-cell.webp',
    alt: 'Prison cell',
    description: 'All the cells look pretty similar. A couple of grey beds, a lantern and some chains. They\'re just kind of hanging in there now.',
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/amethyst.webp',
    alt: 'Amethyst Geode',
    description: 'This is just a geode I found. I didn\'t do anything there, just thought it was cool because I didn\'t know they have added such a thing.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cloud-islands-1.webp',
    alt: 'Cloud Islands',
    description: 'These took ages to build, tons of wool and lots of redesigns to get them to look the way I wanted. I could have just created a normal building for my Mooshrooms, but this was a better idea. Much easier, clearly. At first they were going to be separate islands to simulate biomes, but as I started to plan those, I realized it was too much to get so many resources, let alone placing them in the sky (I haven\'t updated to the latest version with the Happy Ghasts), so instead I simplified it to clouds with rainbows and waterfalls.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cloud-islands-2.webp',
    alt: 'Mooshrooms pen',
    description: 'There are three main islands, all of them with mycelium and giant mushrooms to look like the natural habitat of Mooshrooms. This is one of them, still empty until I have enough Mooshrooms to fill it.'
  },
  {
    src: '/Lochan-web/nicheone/assets/gallery/minecraft/cloud-islands-3.webp',
    alt: 'Some Mooshrooms',
    description: 'I got pretty lucky with my seed, so I found two islands with Mooshrooms, one of them only 1500x1500 blocks away from my home. I brought them back and they have been sitting in one of the sheep buildings until now. Look at these babies! :D'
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
  images = rawImages.map((image, index) => ({ ...image, id: index.toString() }));

  // Create all the img elements with the images' data and add them to the container
  images.forEach((image) => {
    const img = document.createElement('img');
    img.id = image.id;
    img.loading = 'lazy';
    img.style.aspectRatio = 'auto 1080 / 572';
    img.decoding = 'async';
    img.src = image.src;
    img.alt = image.alt;
    img.width = '300';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `View ${img.alt}`);
    img.addEventListener('click', () => toggleImageViewer(img.id, true));
    img.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      toggleImageViewer(img.id, true);
    });

    gallery.appendChild(img);
  });
}
