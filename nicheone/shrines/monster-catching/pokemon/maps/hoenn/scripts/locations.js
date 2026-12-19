const LOCATIONS = {
  "littleroot_town": {
    mapIndex: 0,
    name: "Littleroot Town",
    shortDescription: "A town that can't be shaded any hue.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "littleroot_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/pttii5y1f6oncsj4kzetf/105-Littleroot-Town.mp3?rlkey=4blygfh4i37fiu9aadwmu23rj&st=crt3y3q5&dl=0",
        notes: [
          "This is where our adventure begins! We moved here with our family because of our dad's job as a gym leader. Professor Birch and his son Brendan also live here.",
          "A long journey awaits!",
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 13,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_101": {
    mapIndex: 0,
    name: "Route 101",
    shortDescription: "Littleroot Town - Oldale Town",
    previewDescriptions: ["Littleroot Town - Oldale Town"],
    tourismData: [
      {
        image: "route_101",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        notes: [
          "Here's where we get our first Pokémon after rescuing Professor Birch from a Poochyena. Me? I always choose Torchic!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_101",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "poochyena", probability: 0.1 },
          { species: "zigzagoon", probability: 0.45 },
          { species: "wurmple", probability: 0.45 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 12,
        width: 1,
        height: 1,
      },
    ],
  },
  "oldale_town": {
    mapIndex: 0,
    name: "Oldale Town",
    shortDescription: "Where things start off scarce.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "oldale_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/n5kdn0q4jk46axn7gtu9a/112-Oldale-Town.mp3?rlkey=1r8gfxkgt0e6xlnhc89s9r1fa&st=jfvx4wii&dl=0",
        notes: [
          "We see our first Pokémon Center and Shop here. There isn't much else to do, so things start off scarce, indeed.",
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 11,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_102": {
    mapIndex: 0,
    name: "Route 102",
    shortDescription: "Oldale Town - Petalburg City",
    previewDescriptions: ["Oldale Town - Petalburg City"],
    tourismData: [
      {
        image: "route_102",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        notes: ["We find our first set of berries here. Yay! They're Pecha and Oran, not the rarest but still good. This is also the point where I start getting delayed because I go back to harvest the planted berries..."],
      },
    ],
    catchemallData: [
      {
        image: "route_102",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "poochyena", probability: 0.15 },
          { species: "zigzagoon", probability: 0.3 },
          { species: "wurmple", probability: 0.3 },
          { species: "lotad", probability: 0.1 },
          { species: "seedot", probability: 0.1 },
          { species: "ralts", probability: 0.05 },
        ],
      },
      {
        image: "route_102-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "surskit", probability: 0.05 },
          { species: "goldeen", probability: 0.15 },
          { species: "marill", probability: 0.35 },
          { species: "magikarp", probability: 0.35 },
          { species: "corphish", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 11,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_103": {
    mapIndex: 0,
    name: "Route 103",
    shortDescription: "Oldale Town - Route 110",
    previewDescriptions: ["Oldale Town - Route 110", "Altering Cave"],
    tourismData: [
      {
        image: "route_103",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        notes: ["We find Brendan training in this route, and it is here where we have our first battle against him, officially becoming rivals."],
      },
      {
        image: "route_103-trees",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        notes: ["We can't visit the eastern side of the route until much later. I quite like its design; feels a bit like a labyrinth!"],
      },
      {
        image: "route_103-altering_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        notes: ["Not gonna lie, I didn't know this place existed. Apparently, it was meant to be used for event Pokémon, but ended up only with Zubat. Either way, it becomes available after we enter the Hall of Fame."],
      },
    ],
    catchemallData: [
      {
        image: "route_103",
        music: "https://dl.dropboxusercontent.com/scl/fi/kd2f72e85m9iptyqqrom0/111-Route-101.mp3?rlkey=jirj8tr4wpv13s3d3sjtp6w5v&st=3emqk9yo&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "poochyena", probability: 0.3 },
          { species: "zigzagoon", probability: 0.6 },
          { species: "wingull", probability: 0.1 },
        ],
      },
      {
        image: "route_103-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.3 },
          { species: "wailmer", probability: 0.1 },
          { species: "sharpedo", probability: 0.05 },
        ],
      },
      {
        image: "route_103-altering_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0", // TODO: use the right track, which comes from FireRed/GreenLeaf
        area: { label: "Altering Cave", value: "altering_cave" },
        pokemon: [
          { species: "zubat", probability: 1 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 10,
        width: 4,
        height: 1,
      },
    ],
  },
  "petalburg_city": {
    mapIndex: 0,
    name: "Petalburg City",
    shortDescription: "Where people mingle with nature.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "petalburg_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/b2jhhvvi9chtfxo7o78g9/120-Petalburg-City.mp3?rlkey=amuhrrpm14lhceukbxmxz3az0&st=qp8by7xq&dl=0",
        notes: [
          "This is where our dad's gym is located! We can't challenge Norman the first time we visit though, as it's the fifth gym.",
          "Oh, and we also meet Willy, a boy of delicate health whom we help catch his first Pokémon (Ralts) before he moves to Verdanturf Town.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "petalburg_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/b2jhhvvi9chtfxo7o78g9/120-Petalburg-City.mp3?rlkey=amuhrrpm14lhceukbxmxz3az0&st=qp8by7xq&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "marill", probability: 0.35 },
          { species: "goldeen", probability: 0.15 },
          { species: "magikarp", probability: 0.35 },
          { species: "corphish", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 2,
        y: 11,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_104": {
    mapIndex: 0,
    name: "Route 104",
    shortDescription: "Petalburg City - Rustboro City - Route 105",
    previewDescriptions: ["Petalburg City - Rustboro City - Route 105", "Briney's Cottage", "Petalburg Woods", "Flower Shop"],
    tourismData: [
      {
        image: "route_104-brineys_cottage",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: [
          "This route has quite a few things. The first of them is Briney's cottage. He comes back after we rescue Peeko, his Wingull, from the clutches of a Team Aqua grunt.",
          "After that, he'll ferry us all the way to Dewford Town and Slateport City.",
          "And, as if all that wasn't enough, he gifts us an S.S. Ticket after we enter the Hall of Fame. What a good guy!"
        ],
      },
      {
        image: "route_104-petalburg_woods",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        notes: ["What region doesn't have a forest? Several bug and grass Pokémon live here. Devon employees can also be found, as we rescue one of them from a Team Aqua grunt."],
      },
      {
        image: "route_104-flower_shop",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: [
          "My favourite spot on this route. Why? Well, it has flowers, we receive the Wailmer Pail to take care of berries and a girl gifts us a daily berry.",
          "Once we unlock Secret Bases, they also start selling flowers to decorate ours!"
        ],
      },
      {
        image: "route_104-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: ["It's a little thing, but I loved how the water rippled with the wind in this lake. Oh, and the little puddles!"],
      },
    ],
    catchemallData: [
      {
        image: "route_104-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "marill", probability: 0.2 },
          { species: "poochyena", probability: 0.2 },
          { species: "zigzagoon", probability: 0.2 },
          { species: "wurmple", probability: 0.2 },
          { species: "taillow", probability: 0.1 },
          { species: "wingull", probability: 0.1 },
        ],
      },
      {
        image: "route_104-brineys_cottage",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
        ],
      },
      {
        image: "route_104-petalburg_woods",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        area: { label: "Woods", value: "woods" },
        pokemon: [
          { species: "poochyena",  probability: 0.15 },
          { species: "zigzagoon",  probability: 0.15 },
          { species: "wurmple",  probability: 0.25 },
          { species: "silcoon",  probability: 0.1 },
          { species: "cascoon",  probability: 0.1 },
          { species: "taillow",  probability: 0.05 },
          { species: "shroomish",  probability: 0.15 },
          { species: "slakoth",  probability: 0.05 },
        ],
      },
      {
        image: "route_104-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "wingull", probability: 0.7 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.25 },
        ],
      },
    ],
    positions: [
      {
        x: 1,
        y: 9,
        width: 1,
        height: 3,
      },
    ],
  },
  "rustboro_city": {
    mapIndex: 0,
    name: "Rustboro City",
    shortDescription: "The city probing the integration of nature and science.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "rustboro_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "In this city we can find the Devon Corporation, whose president will entrust us with a letter for Steven and the Devon Goods to deliver to Slateport City after we recover them.",
        ],
      },
      {
        image: "rustboro_city-school",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "We also find the first gym we'll challenge, led by Roxanne, an honors student of the Rustboro City School that you can see in the photo above.",
        ],
      },
    ],
    positions: [
      {
        x: 1,
        y: 7,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_105": {
    mapIndex: 0,
    name: "Route 105",
    shortDescription: "Route 104 - Route 106",
    previewDescriptions: ["Route 104 - Route 106"],
    tourismData: [
      {
        image: "route_105",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "We first cross this route by riding on Briney's ferry. It'll be a long while until we can surf through it. The next photo is a spoiler, so don't check if you want to avoid it!",
        ],
      },
      {
        image: "route_105-regice",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "Inside the Island Cave we'll find a braille puzzle that, once solved, will open the chamber where Regice was sealed. I always loved those puzzles as a kid!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_105",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 1,
        y: 12,
        width: 1,
        height: 3,
      },
    ],
  },
  "route_106": {
    mapIndex: 0,
    name: "Route 106",
    shortDescription: "Route 105 - Dewford Town",
    previewDescriptions: ["Route 105 - Dewford Town", ' Granite Cave'],
    tourismData: [
      {
        image: "route_106-granite_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        notes: [
          "The most outstanding part of this route is Granite Cave, where we'll first find Steven, the recipient of the letter we received back at Rustboro City. This guy sure loves some good ol' rocks!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_106",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
      {
        image: "route_106-granite_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        area: { label: "Granite Cave", value: "granite_cave" },
        pokemon: [
          { species: "zubat", probability: 0.25 },
          { species: "abra", probability: 0.05 },
          { species: "geodude", probability: 0.25 },
          { species: "makuhita", probability: 0.25 },
          { species: "aron", probability: 0.05 },
          { species: "sableye", probability: 0.05 },
          { species: "mawile", probability: 0.05 },
          { species: "nosepass", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 1,
        y: 15,
        width: 3,
        height: 1,
      },
    ],
  },
  "dewford_town": {
    mapIndex: 0,
    name: "Dewford Town",
    shortDescription: "A tiny island in the blue sea.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "dewford_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/8rdd7cgttf3ovhk65gq9q/130-Dewford-Town.mp3?rlkey=49lqmamm1qad2ts5md9592k3r&st=4t2ypt8s&dl=0",
        notes: [
          "For a tiny town it sure has a few important things. The second gym, led by Brawly, sits here. Besides that, we'll find Dewford Hall, which doesn't seem important until you want to get a Feebas in Route 119.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "dewford_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/8rdd7cgttf3ovhk65gq9q/130-Dewford-Town.mp3?rlkey=49lqmamm1qad2ts5md9592k3r&st=4t2ypt8s&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 16,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_107": {
    mapIndex: 0,
    name: "Route 107",
    shortDescription: "Dewford Town - Route 108",
    previewDescriptions: ["Dewford Town - Route 108"],
    tourismData: [
      {
        image: "route_107",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: [
          "This route... is kind of empty. We sail through it in Briney's ferry, but returning while surfing doesn't add much to the experience. Sometimes you just have to appreciate the peace and quiet.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_107",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 4,
        y: 16,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_108": {
    mapIndex: 0,
    name: "Route 108",
    shortDescription: "Route 107 - Route 109",
    previewDescriptions: ["Route 107 - Route 109", "Abandoned Ship"],
    tourismData: [
      {
        image: "route_108",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "In this route sits the Abandoned Ship. Not the kind of place one would expect to find people, but there it is, full of trainers. Worth re-checking once you're able to dive underwater.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_108",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 7,
        y: 16,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_109": {
    mapIndex: 0,
    name: "Route 109",
    shortDescription: "Route 108 - Slateport City",
    previewDescriptions: ["Route 108 - Slateport City", "Slateport Beach", "Seashore House"],
    tourismData: [
      {
        image: "route_109",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: [
          "I quite like this beach, with its colourful umbrellas, golden sand, the Seashore House... it just feels so cozy. This is where Mr. Briney docks his ferry after taking us all the way from Route 104.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_109",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 14,
        width: 1,
        height: 3,
      },
    ],
  },
  "slateport_city": {
    mapIndex: 0,
    name: "Slateport City",
    shortDescription: "The port where people and Pokémon cross paths.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "slateport_city-market",
        music: "https://dl.dropboxusercontent.com/scl/fi/r5bxht92tdrx8dez0vsyz/132-Slateport-City.mp3?rlkey=g1amxhez2ie3w0a2qjj9tmx8a&st=jz7mvawt&dl=0",
        notes: [
          "Slateport is one of my favourite cities in the game, and this little market is one of the main reasons. We can find many things in it, but the most interesting ones for me are the Secret Base decorations. I also like the colours. So pretty!",
        ],
      },
      {
        image: "slateport_city-museum",
        music: "https://dl.dropboxusercontent.com/scl/fi/r5bxht92tdrx8dez0vsyz/132-Slateport-City.mp3?rlkey=g1amxhez2ie3w0a2qjj9tmx8a&st=jz7mvawt&dl=0",
        notes: [
          "The museum is also cool. While we find it crowded by Team Aqua grunts during our first visit, it's still a pretty interesting place. I love how Pokémon museums still take the chance to share real-life bits of knowledge.",
        ],
      },
      {
        image: "slateport_city-pokemon_fan_club",
        music: "https://dl.dropboxusercontent.com/scl/fi/r5bxht92tdrx8dez0vsyz/132-Slateport-City.mp3?rlkey=g1amxhez2ie3w0a2qjj9tmx8a&st=jz7mvawt&dl=0",
        notes: [
          "The Pokémon Fan Club is also a cute place to visit. Plenty of Pokémon fans in this game, but this one feels particularly cozy to me for some reason.",
        ],
      }
    ],
    catchemallData: [
      {
        image: "slateport_city-market",
        music: "https://dl.dropboxusercontent.com/scl/fi/r5bxht92tdrx8dez0vsyz/132-Slateport-City.mp3?rlkey=g1amxhez2ie3w0a2qjj9tmx8a&st=jz7mvawt&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.35 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.35 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 12,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_110": {
    mapIndex: 0,
    name: "Route 110",
    shortDescription: "Slateport City - Mauville City - Route 103",
    previewDescriptions: ["Slateport City - Mauville City - Route 103", "Trick House", "New Mauville", "Seaside Cycling Road"],
    tourismData: [
      {
        image: "route_110-trick_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=s64h1lw9&dl=0",
        notes: [
          "Welcome to the Trick House, where you'll put your HM techniques to the test! Every now and then the Trick Master will come up with new challenges, so make sure to pay him a visit whenever you unlock new abilities. I always liked these small \"sidequests\" in Pokémon games.",
        ],
      },
      {
        image: "route_110-seaside_cycling_road",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=s64h1lw9&dl=0",
        notes: [
          "Riding on a bike is cool, but you know what's cooler? Breaking a record on this road with your Mach Bike. It'd be cooler if you got a prize for it, because the challenge of crossing the road quickly and without bumping into anyone can be exasperating.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_110-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=s64h1lw9&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "oddish", probability: 0.1 },
          { species: "poochyena", probability: 0.2 },
          { species: "wingull", probability: 0.1 },
          { species: "electrike", probability: 0.3 },
          { species: "plusle", probability: 0.05 },
          { species: "minun", probability: 0.05 },
          { species: "gulpin", probability: 0.2 },
        ],
      },
      {
        image: "route_110-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=s64h1lw9&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
      {
        image: "route_110-new_mauville",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        area: { label: "New Mauville", value: "new_mauville" },
        pokemon: [
          { species: "magnemite", probability: 0.49 },
          { species: "magneton", probability: 0.01 },
          { species: "voltorb", probability: 0.49 },
          { species: "electrode", probability: 0.01 },
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 9,
        width: 1,
        height: 3,
      },
    ],
  },
  "mauville_city": {
    mapIndex: 0,
    name: "Mauville City",
    shortDescription: "The bright and shiny city of fun!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "mauville_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "Rydel's Cycles, the most important place in this city! Not like the third gym led by Wattson. Who needs that? Just kidding, poor guy is a nice chap who later gives us the key to New Mauville.",
          "Hoenn added the special detail of having two types of bikes: Acro and Mach. We can reach different areas depending on which one we use. You know why your bike is free though? Because it's all covered in ads for their shop. That's how Rydel's business works, I guess."
        ],
      },
      {
        image: "mauville_city-game_corner",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "Ah, gambling, that thing that disappeared from Pokémon games long ago. It's an ugly thing to put casinos in a kid's game, but now we make games and toys in formats that are entirely a gamble so... at least kids weren't spending real-life money here.",
          "I learned from in-game casinos that you're more likely to lose money than to win it. So I just bought the coins needed to get what I wanted, even if it was pricey."
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 8,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_111": {
    mapIndex: 0,
    name: "Route 111",
    shortDescription: "Mauville City - Route 112 - Route 113",
    previewDescriptions: ["Mauville City - Route 112 - Route 113", "Trainer Hill", "The Winstrate Family", "Desert", "Mirage Tower", "Old Lady's Rest Shop"],
    tourismData: [
      {
        image: "route_111",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        notes: [
          "It might not look like much, but this spot is my favourite on this route. We can find a guy that will give us the TM Secret Power, with which we can create Secret Bases in trees, bushes or indented walls. As a kid, I used to rush to this place because of that."
        ],
      },
      {
        image: "route_111-winstrate_family",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        notes: [
          "This route has a couple of places for fighting: the Winstrate Family house and the Trainer Hill. I'm not a big fan of Pokémon battles, but if that's your thing, the Trainer Hill might be interesting."
        ],
      },
      {
        image: "route_111-desert",
        music: "https://dl.dropboxusercontent.com/scl/fi/wrvpwn93funh752og3zjw/148-Route-111.mp3?rlkey=js2t091j643yhb7qasotmx9dg&st=a8rpraz2&dl=0",
        notes: [
          "It's a pity I didn't manage to take a photo of the Mirage Tower before it fell apart. I was too greedy and wanted the fossil immediately... so it crumbled afterwards and now it's gone forever. Just trust me, it was there. The next photo is a bit of a spoiler, so don't look at it if you want to avoid it!"
        ],
      },
      {
        image: "route_111-regirock",
        music: "https://dl.dropboxusercontent.com/scl/fi/wrvpwn93funh752og3zjw/148-Route-111.mp3?rlkey=js2t091j643yhb7qasotmx9dg&st=a8rpraz2&dl=0",
        notes: [
          "Inside the Desert Ruins we'll find a braille puzzle that, once solved, will open the chamber where Regirock was sealed. I always loved those puzzles as a kid!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_111-winstrate_family",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        area: { label: "Lakes", value: "lakes" },
        pokemon: [
          { species: "goldeen", probability: 0.1 },
          { species: "marill", probability: 0.4 },
          { species: "surskit", probability: 0.1 },
          { species: "magikarp", probability: 0.3 },
          { species: "barboach", probability: 0.1 },
        ],
      },
      {
        image: "route_111-desert",
        music: "https://dl.dropboxusercontent.com/scl/fi/wrvpwn93funh752og3zjw/148-Route-111.mp3?rlkey=js2t091j643yhb7qasotmx9dg&st=a8rpraz2&dl=0",
        area: { label: "Desert", value: "desert" },
        pokemon: [
          { species: "sandshrew", probability: 0.35 },
          { species: "trapinch", probability: 0.35 },
          { species: "cacnea", probability: 0.05 },
          { species: "baltoy", probability: 0.25 },
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 2,
        width: 1,
        height: 6,
      },
    ],
  },
  "route_112": {
    mapIndex: 0,
    name: "Route 112",
    shortDescription: "Lavaridge Town - Route 111",
    previewDescriptions: ["Lavaridge Town - Route 111", "Cable Car", "Fiery Path", "Jagged Pass"],
    tourismData: [
      {
        image: "route_112-cable_car",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        notes: [
          "Not sure about the safety of a cable car going up to a volcano, but here we are. At the top we find Team Magma doing their thing to expand the land, but surely we'll be able to thwart their attempts."
        ],
      },
      {
        image: "route_112-jagged_pass",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        notes: [
          "The Jagged Pass probably wouldn't be so fun in real life, but it's nice to hop down from Mt. Chimney's top to Lavaridge Town. Even better with the Acro Bike!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_112",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "machop", probability: 0.1 },
          { species: "marill", probability: 0.1 },
          { species: "numel", probability: 0.75 },
          { species: "torchic", probability: 0.05 },
        ],
      },
      {
        image: "route_112-fiery_path",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        area: { label: "Fiery Path", value: "fiery_path" },
        pokemon: [
          { species: "machop", probability: 0.15 },
          { species: "grimer", probability: 0.05 },
          { species: "koffing", probability: 0.25 },
          { species: "slugma", probability: 0.1 },
          { species: "numel", probability: 0.3 },
          { species: "torkoal", probability: 0.15 },
        ],
      },
      {
        image: "route_112-jagged_pass",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        area: { label: "Jagged Pass", value: "jagged_pass" },
        pokemon: [
          { species: "machop", probability: 0.25 },
          { species: "numel", probability: 0.55 },
          { species: "spoink", probability: 0.2 },
        ],
      },
    ],
    positions: [
      {
        x: 7,
        y: 5,
        width: 2,
        height: 1,
      },
    ],
  },
  "lavaridge_town": {
    mapIndex: 0,
    name: "Lavaridge Town",
    shortDescription: "Pokémon Center Hot Springs - An excellent place for relaxing!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "lavaridge_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/n5kdn0q4jk46axn7gtu9a/112-Oldale-Town.mp3?rlkey=1r8gfxkgt0e6xlnhc89s9r1fa&st=jfvx4wii&dl=0",
        notes: [
          "Lavaridge Town might be small but it has its own gym, led by Flannery, and the fourth in our adventure. It also has great hot springs. They really look comfy, don't they?",
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 5,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_113": {
    mapIndex: 0,
    name: "Route 113",
    shortDescription: "Route 111 - Fallarbor Town",
    previewDescriptions: ["Route 111 - Fallarbor Town", "Glass Workshop"],
    tourismData: [
      {
        image: "route_113",
        music: "https://dl.dropboxusercontent.com/scl/fi/7xu4vssh84kpobqyh59sc/142-Route-113.mp3?rlkey=6w7j4h7js27wn64oeksssvrka&st=xrxrhq5z&dl=0",
        notes: [
          "I quite like this route, even if it's not as colourful as others. The ash falling thingy is quite creative and the special trees are neat.",
          "Back in the day, the bushes getting dusted as I walked through them was incredible to me. I spent hours collecting ash to buy the glass furniture... even if I didn't like it that much when I saw them. Also, I love Spindas and the little detail of their spots changing on each encounter.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_113",
        music: "https://dl.dropboxusercontent.com/scl/fi/7xu4vssh84kpobqyh59sc/142-Route-113.mp3?rlkey=6w7j4h7js27wn64oeksssvrka&st=xrxrhq5z&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "slugma", probability: 0.25 },
          { species: "skarmory", probability: 0.05 },
          { species: "spinda", probability: 0.70 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 2,
        width: 4,
        height: 1,
      },
    ],
  },
  "fallarbor_town": {
    mapIndex: 0,
    name: "Fallarbor Town",
    shortDescription: "A farm community with small gardens.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "fallarbor_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/eevt3zmgbjxifmjzjqirj/144-Fall-Arbor-Town.mp3?rlkey=bd100ne1qgdjkpssqg47i8kec&st=fjtbpaul&dl=0",
        notes: [
          "There isn't much here except a Battle Tent and Professor Cosmo's house. Don't forget to pay him a visit after you rescue him, by the way. Oh, and it just occurred to me that this is a farm community because the ash makes the soil fertile...? Huh.",
        ],
      },
    ],
    positions: [
      {
        x: 4,
        y: 2,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_114_bis": { // TODO: this is a patch until multi-point locations work
    mapIndex: 0,
    name: "Route 114",
    shortDescription: "Fallarbor Town - Route 115",
    previewDescriptions: ["Fallarbor Town - Route 115", "Fossil Maniac's House", "Lanette's House", "Meteor Falls"],
    tourismData: [
      {
        image: "route_114-lakes",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        notes: [
          "I don't know why but I like the palette of this specific corner of the route, so the photo is focused on it even if the important thing is the Fossil Maniac's House. Make sure to pay him a visit after you enter the Hall of Fame!"
        ],
      },
      {
        image: "route_114",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        notes: [
          "Bill was the original creator of the Pokémon boxes, but guess who improved it? Lanette, and this is her house! She added box wallpapers to ensure different types of Pokémon felt at home in them. Back then I set a specific order for mine and I still keep it to this day.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_114-lakes",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        area: { label: "Lakes", value: "lakes" },
        pokemon: [
          { species: "goldeen", probability: 0.1 },
          { species: "marill", probability: 0.4 },
          { species: "surskit", probability: 0.1 },
          { species: "magikarp", probability: 0.3 },
          { species: "barboach", probability: 0.1 },
        ],
      },
      {
        image: "route_114",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "lotad", probability: 0.15 },
          { species: "lombre", probability: 0.05 },
          { species: "seedot", probability: 0.15 },
          { species: "nuzleaf", probability: 0.05 },
          { species: "surskit", probability: 0.05 },
          { species: "swablu", probability: 0.45 },
          { species: "zangoose", probability: 0.05 },
          { species: "seviper", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 2,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_114": {
    mapIndex: 0,
    name: "Route 114",
    shortDescription: "Fallarbor Town - Route 115",
    previewDescriptions: ["Fallarbor Town - Route 115", "Fossil Maniac's House", "Lanette's House", "Meteor Falls"],
    tourismData: [
      {
        image: "route_114-lakes",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        notes: [
          "I don't know why but I like the palette of this specific corner of the route, so the photo is focused on it even if the important thing is the Fossil Maniac's House. Make sure to pay him a visit after you enter the Hall of Fame!"
        ],
      },
      {
        image: "route_114",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        notes: [
          "Bill was the original creator of the Pokémon boxes, but guess who improved it? Lanette, and this is her house! She added box wallpapers to ensure different types of Pokémon felt at home in them. Back then I set a specific order for mine and I still keep it to this day.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_114-lakes",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        area: { label: "Lakes", value: "lakes" },
        pokemon: [
          { species: "goldeen", probability: 0.1 },
          { species: "marill", probability: 0.4 },
          { species: "surskit", probability: 0.1 },
          { species: "magikarp", probability: 0.3 },
          { species: "barboach", probability: 0.1 },
        ],
      },
      {
        image: "route_114",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=i1z6uxz0&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "lotad", probability: 0.15 },
          { species: "lombre", probability: 0.05 },
          { species: "seedot", probability: 0.15 },
          { species: "nuzleaf", probability: 0.05 },
          { species: "surskit", probability: 0.05 },
          { species: "swablu", probability: 0.45 },
          { species: "zangoose", probability: 0.05 },
          { species: "seviper", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 2,
        y: 2,
        width: 1,
        height: 3,
      },
    ],
  },
  "route_115": {
    mapIndex: 0,
    name: "Route 115",
    shortDescription: "Route 114 - Rustboro City",
    previewDescriptions: ["Route 114 - Rustboro City", "Meteor Falls"],
    tourismData: [
      {
        image: "route_115-meteor_falls",
        music: "https://dl.dropboxusercontent.com/scl/fi/h5la71rkjfzh32x74mhnj/228-Cave-of-Origin-Meteor-Falls.mp3?rlkey=98uicwu7kir5suuwt8rgbo59r&st=1ikvvzdq&dl=0",
        notes: [
          "While there are other places on this route, the highlight for me is the Meteor Falls. I love their aesthetic! I just wish there were more Moon Stones in them... Oh, and it's also Steven's favourite spot. That's a guy with good taste!"
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_115",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
      {
        image: "route_115-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "igglybuff", probability: 0.02 },
          { species: "jigglypuff", probability: 0.1 },
          { species: "taillow", probability: 0.38 },
          { species: "swellow", probability: 0.1 },
          { species: "wingull", probability: 0.1 },
          { species: "swablu", probability: 0.3 },
        ],
      },
      {
        image: "route_115-meteor_falls",
        music: "https://dl.dropboxusercontent.com/scl/fi/h5la71rkjfzh32x74mhnj/228-Cave-of-Origin-Meteor-Falls.mp3?rlkey=98uicwu7kir5suuwt8rgbo59r&st=1ikvvzdq&dl=0",
        area: { label: "Meteor Falls", value: "meteor_falls" },
        pokemon: [
          { species: "zubat", probability: 0.64 },
          { species: "golbat", probability: 0.05 },
          { species: "lunatone", probability: 0.15 },
          { species: "solrock", probability: 0.15 },
          { species: "bagon", probability: 0.01 },
        ],
      },
      {
        image: "route_115-meteor_falls",
        music: "https://dl.dropboxusercontent.com/scl/fi/h5la71rkjfzh32x74mhnj/228-Cave-of-Origin-Meteor-Falls.mp3?rlkey=98uicwu7kir5suuwt8rgbo59r&st=1ikvvzdq&dl=0",
        area: { label: "Meteor Falls (Water)", value: "meteor_falls_water" },
        pokemon: [
          { species: "zubat", probability: 0.4 },
          { species: "golbat", probability: 0.06 },
          { species: "lunatone", probability: 0.02 },
          { species: "solrock", probability: 0.02 },
          { species: "goldeen", probability: 0.2 },
          { species: "magikarp", probability: 0.2 },
          { species: "barboach", probability: 0.08 },
          { species: "whiscash", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 1,
        y: 4,
        width: 1,
        height: 3,
      },
    ],
  },
  "route_116": {
    mapIndex: 0,
    name: "Route 116",
    shortDescription: "Rustboro City - Verdanturf Town",
    previewDescriptions: ["Rustboro City - Verdanturf Town", "Tunneller's Resthouse", "Rusturf Tunnel"],
    tourismData: [
      {
        image: "route_116",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        notes: [
          "This route connects Rustboro City to Verdanturf Town. But not from the beginning, as the tunnel was blocked and the tunnellers couldn't do anything about it without disturbing the Pokémon living in there.",
        ],
      },
      {
        image: "route_116-rusturf_tunnel",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        notes: [
          "Inside the tunnel is where we recover the Devon Goods from Team Aqua, rescue Peeko to return them to Briney and, eventually, come back to help two lovers reunite by breaking the boulders that blocked the tunnel. That's a lot for such a small place!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_116",
        music: "https://dl.dropboxusercontent.com/scl/fi/2mtok7ljp2tochv3obrmw/122-Route-104.mp3?rlkey=gt1zyd2cqop3cpam3gnvtx4z0&st=o1ttlmfu&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "abra", probability: 0.1 },
          { species: "poochyena", probability: 0.28 },
          { species: "taillow", probability: 0.2 },
          { species: "nincada", probability: 0.2 },
          { species: "whismur", probability: 0.2 },
          { species: "skitty", probability: 0.02 },
        ],
      },
      {
        image: "route_116-rusturf_tunnel",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=gnr7fg85&dl=0",
        area: { label: "Rusturf Tunnel", value: "rusturf_tunnel" },
        pokemon: [
          { species: "whismur", probability: 1 },
        ],
      },
    ],
    positions: [
      {
        x: 2,
        y: 7,
        width: 4,
        height: 1,
      },
    ],
  },
  "verdanturf_town": {
    mapIndex: 0,
    name: "Verdanturf Town",
    shortDescription: "The windswept highlands with the sweet fragance of grass.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "verdanturf_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/whqhl4hbijlskdkjn747f/141-Verdanturf-Town.mp3?rlkey=1dlakbhh5mg169x6ao9mnvugp&st=bjejf7x3&dl=0",
        notes: [
          "This is where Wally's family lives, and where he moved to in order to improve his health. Apparently, the air is cleaner here due to the wind always blowing the volcano's ashes away.",
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 8,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_117": {
    mapIndex: 0,
    name: "Route 117",
    shortDescription: "Verdanturf Town - Mauville City",
    previewDescriptions: ["Verdanturf Town - Mauville City", "Pokémon Day Care"],
    tourismData: [
      {
        image: "route_117",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        notes: [
          "In this beautiful route filled with flowers, we can find the Pokémon Day Care, where we can leave one of our buddies for them to look after while we're away. And maybe even get an egg! Aww... just look at how cute it is. I wish I could be in there.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_117",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "oddish", probability: 0.3 },
          { species: "azurill", probability: 0.02 },
          { species: "marill", probability: 0.1 },
          { species: "poochyena", probability: 0.26 },
          { species: "illumise", probability: 0.15 },
          { species: "volbeat", probability: 0.05 },
          { species: "surskit", probability: 0.05 },
          { species: "budew", probability: 0.02 },
          { species: "roselia", probability: 0.05 },
        ],
      },
      {
        image: "route_117-lakes",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=l485s2ob&dl=0",
        area: { label: "Lakes", value: "lakes" },
        pokemon: [
          { species: "goldeen", probability: 0.1 },
          { species: "azurill", probability: 0.02 },
          { species: "marill", probability: 0.58 },
          { species: "surskit", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "corphish", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 8,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_118": {
    mapIndex: 0,
    name: "Route 118",
    shortDescription: "Mauville City - Route 119 - Route 123",
    previewDescriptions: ["Mauville City - Route 119 - Route 123"],
    tourismData: [
      {
        image: "route_118",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        notes: [
          "This route is super small, so there isn't much to it. It's curious that the music playing changes on the left and right sides of the water patch. Also, Brendan gave me quite the scare right at the spot you see in the photo."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_118",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "zigzagoon", probability: 0.3 },
          { species: "linoone", probability: 0.1 },
          { species: "wingull", probability: 0.19 },
          { species: "electrike", probability: 0.3 },
          { species: "manectric", probability: 0.1 },
          { species: "kecleon", probability: 0.01 },
        ],
      },
      {
        image: "route_118-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/cl3gnf0msd8adcvkaswy3/134-Route-110.mp3?rlkey=a376w0bkkp3vm43ya8dct0v4s&st=s64h1lw9&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.3 },
          { species: "carvanha", probability: 0.1 },
          { species: "sharpedo", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 11,
        y: 8,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_119": {
    mapIndex: 0,
    name: "Route 119",
    shortDescription: "Route 118 - Fortree City",
    previewDescriptions: ["Route 118 - Fortree City", "Weather Institute"],
    tourismData: [
      {
        image: "route_119-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        notes: [
          "While it's a bit annoying if you're trying to fight them, the trainers of the Mimic Circle are a neat concept. Each of them mimics your movements in different ways while hiding in the super tall grass."
        ],
      },
      {
        image: "route_119-river",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        notes: [
          "If you want a Feebas, this is the spot! Well, at least some of the squares in this route have it... Back in the day, the technique was \"fish 7-8 times on each square until you find it\". So many hours in here... You can find online calculators nowadays that will give you the tiles based on Dewford Hall's trendy phrase."
        ],
      },
      {
        image: "route_119-weather_institute",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        notes: [
          "Team Aqua really likes invading places, and the Weather Institute was one of them. They showed up to try to control the weather, but we came to save the day. Oh, and we got a Castform as a reward! It's so cute the way it changes its form based on the weather.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_119-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "treecko", probability: 0.05 },
          { species: "oddish", probability: 0.3 },
          { species: "zigzagoon", probability: 0.25 },
          { species: "linoone", probability: 0.3 },
          { species: "castform", probability: 0.01 },
          { species: "kecleon", probability: 0.01 },
          { species: "tropius", probability: 0.08 },
        ],
      },
      {
        image: "route_119-river",
        music: "https://dl.dropboxusercontent.com/scl/fi/4v59yw9ir9ugaqdz5rfqn/201-Route-119.mp3?rlkey=euoeixpn7eahnc4qul1xrperp&st=35cj8lmm&dl=0",
        area: { label: "River", value: "river" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.3 },
          { species: "carvanha", probability: 0.1 },
          { species: "feebas", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 12,
        y: 2,
        width: 1,
        height: 6,
      },
    ],
  },
  "fortree_city": {
    mapIndex: 0,
    name: "Fortree City",
    shortDescription: "The treetop city that frolics with nature.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "fortree_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/j2oa9r0its71i89owz32p/202-Fortree-City.mp3?rlkey=kzddw2hfywb8mdn08cra9k11r&st=biogu9ea&dl=0",
        notes: [
          "Fortree City has such a neat concept! I feel like Hoenn came up with the most creative designs for cities in the franchise. I know similar things exist in real life, but I still like walking across the bridges between the tree houses in here. I wish Winona's gym, our sixth one, was also on a tree."
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 2,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_120": {
    mapIndex: 0,
    name: "Route 120",
    shortDescription: "Route 119 - Route 121",
    previewDescriptions: ["Route 119 - Route 121", "Scorched Slab"],
    tourismData: [
      {
        image: "route_120-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        notes: [
          "The ever-changing weather of this route is lovely, and the resulting puddles and clouds make up for a great palette. I particularly like this spot, with the berries, grass, Secret Base and clouds reflected in the puddles as they pass by."
        ],
      },
      {
        image: "route_120-scorched_slab",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        notes: [
          "This is the Scorched Slab. If you're wondering what's the deal with it, like I did... it serves no purpose besides having an item inside. At least not in this generation. I even looked it up as I couldn't figure it out myself lol. The next photo is a spoiler, so don't check if you want to avoid it!"
        ],
      },
      {
        image: "route_120-registeel",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        notes: [
          "Inside the Ancient Tomb we'll find a braille puzzle that, once solved, will open the chamber where Registeel was sealed. I always loved those puzzles as a kid!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_120-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "oddish", probability: 0.2 },
          { species: "marill", probability: 0.1 },
          { species: "poochyena", probability: 0.05 },
          { species: "mightyena", probability: 0.17 },
          { species: "zigzagoon", probability: 0.05 },
          { species: "linoone", probability: 0.18 },
          { species: "seedot", probability: 0.02 },
          { species: "surskit", probability: 0.03 },
          { species: "kecleon", probability: 0.05 },
          { species: "absol", probability: 0.1 },
          { species: "castform", probability: 0.05 },
        ],
      },
      {
        image: "route_120-lake",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "mudkip", probability: 0.05 },
          { species: "goldeen", probability: 0.3 },
          { species: "marill", probability: 0.3 },
          { species: "surskit", probability: 0.05 },
          { species: "magikarp", probability: 0.25 },
          { species: "barboach", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 14,
        y: 2,
        width: 1,
        height: 4,
      },
    ],
  },
  "route_121": {
    mapIndex: 0,
    name: "Route 121",
    shortDescription: "Route 120 - Route 122 - Lilycove City",
    previewDescriptions: ["Route 120 - Route 122 - Lilycove City", "Safari Zone"],
    tourismData: [
      {
        image: "route_121-safari_zone",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        notes: [
          "The Safari Zone sits in this route, introducing the use of PokéBlocks to lure Pokémon based on their Nature. Some of the areas can only be accessed with one of the two bikes, so make sure to switch before returning. Oh! And pay another visit after you enter the Hall of Fame."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_121",
        music: "https://dl.dropboxusercontent.com/scl/fi/06e637p5tgdowllxvjxu2/203-Route-120.mp3?rlkey=c4ueeyperywagsi0lig7vr2bx&st=nqrnyo0r&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "oddish", probability: 0.15 },
          { species: "gloom", probability: 0.05 },
          { species: "poochyena", probability: 0.1 },
          { species: "mightyena", probability: 0.2 },
          { species: "wingull", probability: 0.09 },
          { species: "kecleon", probability: 0.01 },
          { species: "shuppet", probability: 0.25 },
          { species: "duskull", probability: 0.25 },
        ],
      },
      {
        image: "route_121-safari_zone_central_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (Central, Grass)", value: "safari_zone_central_grass" },
        pokemon: [
          { species: "pichu", probability: 0.02 },
          { species: "pikachu", probability: 0.03 },
          { species: "oddish", probability: 0.4 },
          { species: "gloom", probability: 0.05 },
          { species: "doduo", probability: 0.1 },
          { species: "natu", probability: 0.1 },
          { species: "girafarig", probability: 0.2 },
          { species: "wynaut", probability: 0.02 },
          { species: "wobbuffet", probability: 0.08 },
        ],
      },
      {
        image: "route_121-safari_zone_west_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (West, Grass)", value: "safari_zone_west_grass" },
        pokemon: [
          { species: "pichu", probability: 0.02 },
          { species: "pikachu", probability: 0.03 },
          { species: "oddish", probability: 0.4 },
          { species: "gloom", probability: 0.05 },
          { species: "doduo", probability: 0.1 },
          { species: "natu", probability: 0.1 },
          { species: "girafarig", probability: 0.2 },
          { species: "wynaut", probability: 0.02 },
          { species: "wobbuffet", probability: 0.08 },
        ],
      },
      {
        image: "route_121-safari_zone_west_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (West, Water)", value: "safari_zone_west_water" },
        pokemon: [
          { species: "psyduck", probability: 0.6 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
        ],
      },
      {
        image: "route_121-safari_zone_northwest_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (Northwest, Grass)", value: "safari_zone_northwest_grass" },
        pokemon: [
          { species: "oddish", probability: 0.3 },
          { species: "gloom", probability: 0.15 },
          { species: "doduo", probability: 0.15 },
          { species: "dodrio", probability: 0.05 },
          { species: "rhyhorn", probability: 0.3 },
          { species: "pinsir", probability: 0.05 },
        ],
      },
      {
        image: "route_121-safari_zone_northwest_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (Northwest, Water)", value: "safari_zone_northwest_water" },
        pokemon: [
          { species: "psyduck", probability: 0.55 },
          { species: "golduck", probability: 0.05 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
        ],
      },
      {
        image: "route_121-safari_zone_north_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (North, Grass)", value: "safari_zone_north_grass" },
        pokemon: [
          { species: "oddish", probability: 0.3 },
          { species: "gloom", probability: 0.15 },
          { species: "natu", probability: 0.15 },
          { species: "xatu", probability: 0.05 },
          { species: "heracross", probability: 0.05 },
          { species: "phanpy", probability: 0.28 },
          { species: "geodude", probability: 0.02 },
        ],
      },
      {
        image: "route_121-safari_zone_east_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (East, Grass)", value: "safari_zone_east_grass" },
        pokemon: [
          { species: "hoothoot", probability: 0.05 },
          { species: "spinarak", probability: 0.1 },
          { species: "mareep", probability: 0.3 },
          { species: "aipom", probability: 0.1 },
          { species: "sunkern", probability: 0.3 },
          { species: "gligar", probability: 0.05 },
          { species: "snubbull", probability: 0.05 },
          { species: "stantler", probability: 0.05 },
        ],
      },
      {
        image: "route_121-safari_zone_east_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (East, Water)", value: "safari_zone_east_water" },
        pokemon: [
          { species: "marill", probability: 0.2 },
          { species: "wooper", probability: 0.25 },
          { species: "quagsire", probability: 0.05 },
          { species: "goldeen", probability: 0.1 },
          { species: "magikarp", probability: 0.1 },
          { species: "remoraid", probability: 0.25 },
          { species: "octillery", probability: 0.05 },
        ],
      },
      {
        image: "route_121-safari_zone_northeast_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/8qpz338on8tfjtgcrta06/205-Safari-Zone.mp3?rlkey=e85flvxulwc2i13pggr5zsdo0&st=o03381c4&dl=0",
        area: { label: "Safari Zone (Northeast, Grass)", value: "safari_zone_northeast_grass" },
        pokemon: [
          { species: "hoothoot", probability: 0.05 },
          { species: "ledyba", probability: 0.1 },
          { species: "aipom", probability: 0.25 },
          { species: "sunkern", probability: 0.1 },
          { species: "pineco", probability: 0.05 },
          { species: "teddiursa", probability: 0.3 },
          { species: "houndour", probability: 0.05 },
          { species: "miltank", probability: 0.05 },
          { species: "shuckle", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 5,
        width: 4,
        height: 1,
      },
    ],
  },
  "route_122": {
    mapIndex: 0,
    name: "Route 122",
    shortDescription: "Route 121 - Route 123",
    previewDescriptions: ["Route 121 - Route 123", "Mt. Pyre"],
    tourismData: [
      {
        image: "route_122-mt_pyre_top",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        notes: [
          "My favourite will always be Lavender Town's tune, but Mt. Pyre's also does a great job with the oppressive atmosphere you'd expect in a place filled with ghosts. I love the vibe of such places!"
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_122",
        music: "https://dl.dropboxusercontent.com/scl/fi/41kuv7qlo6hihi69mrttn/104-Opening-Selection.mp3?rlkey=tv7dpyox93rkwrqf9ft9egjif&st=ypapgd3j&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
      {
        image: "route_122-mt_pyre",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        notes: [],
        area: { label: "Mt. Pyre", value: "mt_pyre" },
        pokemon: [
          { species: "shuppet", probability: 0.3 },
          { species: "duskull", probability: 0.3 },
          { species: "vulpix", probability: 0.13 },
          { species: "wingull", probability: 0.08 },
          { species: "meditite", probability: 0.15 },
          { species: "chingling", probability: 0.02 },
          { species: "chimecho", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 17,
        y: 6,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_123": {
    mapIndex: 0,
    name: "Route 123",
    shortDescription: "Route 118 - Route 122",
    previewDescriptions: ["Route 118 - Route 122", "Berry Master's House"],
    tourismData: [
      {
        image: "route_123-berry_masters_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/41kuv7qlo6hihi69mrttn/104-Opening-Selection.mp3?rlkey=tv7dpyox93rkwrqf9ft9egjif&st=ypapgd3j&dl=0",
        notes: [
          "This route has the Berry Master's House, which was the main inspiration for my Berry Garden game. At least looks-wise, because the mechanics have nothing to do with it. Either way, this place looks lovely and I'm always eager to reach this route because of it."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_123-berry_masters_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/41kuv7qlo6hihi69mrttn/104-Opening-Selection.mp3?rlkey=tv7dpyox93rkwrqf9ft9egjif&st=ypapgd3j&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "oddish", probability: 0.15 },
          { species: "gloom", probability: 0.05 },
          { species: "poochyena", probability: 0.2 },
          { species: "mightyena", probability: 0.2 },
          { species: "wingull", probability: 0.09 },
          { species: "kecleon", probability: 0.01 },
          { species: "shuppet", probability: 0.15 },
          { species: "duskull", probability: 0.15 },
        ],
      },
      {
        image: "route_123-lake",
        music: "https://dl.dropboxusercontent.com/scl/fi/41kuv7qlo6hihi69mrttn/104-Opening-Selection.mp3?rlkey=tv7dpyox93rkwrqf9ft9egjif&st=ypapgd3j&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "tentacool", probability: 0.4 },
          { species: "wingull", probability: 0.1 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.4 },
          { species: "wailmer", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 8,
        width: 5,
        height: 1,
      },
    ],
  },
  "lilycove_city": {
    mapIndex: 0,
    name: "Lilycove City",
    shortDescription: "Where the land ends and the sea begins.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "lilycove_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=u2x0o3cb&dl=0",
        notes: ["THIS. MALL. The amount of money I've spent in it to have all the Secret Base decorations available... And to try out different combinations. Not to mention the TMs and stuff... but mainly decorations."],
      },
      {
        image: "lilycove_city-pokemon_contest_hall",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=u2x0o3cb&dl=0",
        notes: ["Besides the mall, I also like the Pokémon Contest Hall. I really loved the concept of a different type of competition that wasn't about battling, and this was the place to do just that."],
      },
      {
        image: "lilycove_city-cove_lily_motel",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=u2x0o3cb&dl=0",
        notes: ["A small mention of Cove Lily Motel, whose owner seems to always be watching TV. Originally empty, we can find Game Freak's staff inside after we enter the Hall of Fame. Let's try to complete that Pokédex!"],
      },
    ],
    catchemallData: [
      {
        image: "lilycove_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=u2x0o3cb&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "staryu", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 5,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_124": {
    mapIndex: 0,
    name: "Route 124",
    shortDescription: "Lilycove City - Mossdeep City - Route 126",
    previewDescriptions: ["Lilycove City - Mossdeep City - Route 126", "Hunter's House"],
    tourismData: [
      {
        image: "route_124-hunters_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "This is one of the best routes to test our diving skills, in my opinion. Not only does it have plenty of Pokémon underwater, but we can also find shards and get Evolution Stones by trading them at Hunter's House."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_124-hunters_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
      {
        image: "route_124-underwater",
        music: "https://dl.dropboxusercontent.com/scl/fi/m1p19v1elzqkuytztcwve/226-Dive.mp3?rlkey=1trpr3w626s6t0xml8q5tmeh2&st=5wv8k8bn&dl=0",
        area: { label: "Underwater", value: "underwater" },
        pokemon: [
          { species: "chinchou", probability: 0.3 },
          { species: "clamperl", probability: 0.6 },
          { species: "relicanth", probability: 0.05 },
          { species: "lileep", probability: 0.02 },
          { species: "anorith", probability: 0.03 },
        ],
      },
    ],
    positions: [
      {
        x: 21,
        y: 5,
        width: 4,
        height: 3,
      },
    ],
  },
  "mossdeep_city": {
    mapIndex: 0,
    name: "Mossdeep City",
    shortDescription: "Our slogan: Cherish Pokémon!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "mossdeep_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "In this city is where Steven lives. Again, he has good taste; this spot has a beautiful palette and setup for a photo. We can also find our seventh gym, led by Tate and Liza, the twins that always give me the hardest battle of the game for some reason.",
        ],
      },
      {
        image: "mossdeep_city-space_institute",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        notes: [
          "I love space and everything that has to do with it, so I really appreciate this place. We find it invaded by Team Magma the first time we visit though!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "mossdeep_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/pv89hc0p3lhlr1kk9btwa/127-Rustboro-City.mp3?rlkey=5ih9np3vfyi0du57pckzhz690&st=462k8n7r&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 25,
        y: 7,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_125": {
    mapIndex: 0,
    name: "Route 125",
    shortDescription: "Mossdeep City - Dead End",
    previewDescriptions: ["Mossdeep City - Dead End", "Shoal Cave"],
    tourismData: [
      {
        image: "route_125-shoal_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        notes: [
          "The Shoal Cave is yet another neat concept! Using the tide changes to make different areas available is quite interesting, besides being educative. The first generation to introduce time-based changes was the second, but the third one got creative with it."
        ],
      },
      {
        image: "route_125-shoal_cave_2",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        notes: [
          "The Shoal Cave is yet another neat concept! Using the tide changes to make different areas available is quite interesting, besides being educative. The first generation to introduce time-based changes was the second, but the third one got creative with it."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_125",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
      {
        image: "route_125-shoal_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        area: { label: "Shoal Cave", value: "shoal_cave" },
        pokemon: [
          { species: "zubat", probability: 0.4 },
          { species: "golbat", probability: 0.05 },
          { species: "spheal", probability: 0.4 },
          { species: "snorunt", probability: 0.15 },
        ],
      },
      {
        image: "route_125-shoal_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/q6ukemlleh8o4bm5pzrjh/215-Mount-Pyre.mp3?rlkey=jtrwxwxcqu2c24v1dj61s7hai&st=91h27h3f&dl=0",
        area: { label: "Shoal Cave (Water)", value: "shoal_cave_water" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "zubat", probability: 0.2 },
          { species: "spheal", probability: 0.1 },
          { species: "magikarp", probability: 0.3 },
          { species: "wailmer", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 25,
        y: 5,
        width: 2,
        height: 2,
      },
    ],
  },
  "route_126": {
    mapIndex: 0,
    name: "Route 126",
    shortDescription: "Route 124 - Route 127 - Sootopolis City",
    previewDescriptions: ["Route 124 - Route 127 - Sootopolis City"],
    tourismData: [
      {
        image: "route_126",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "Here is the underwater entrance to Sootopolis. If I understood it correctly, people said it was discovered by Captain Stern using his submarine? Then... how did the population move in?"
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_126",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
      {
        image: "route_126-underwater",
        music: "https://dl.dropboxusercontent.com/scl/fi/m1p19v1elzqkuytztcwve/226-Dive.mp3?rlkey=1trpr3w626s6t0xml8q5tmeh2&st=5wv8k8bn&dl=0",
        area: { label: "Underwater", value: "underwater" },
        pokemon: [
          { species: "chinchou", probability: 0.3 },
          { species: "clamperl", probability: 0.6 },
          { species: "relicanth", probability: 0.05 },
          { species: "lileep", probability: 0.03 },
          { species: "anorith", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 21,
        y: 8,
        width: 3,
        height: 3,
      },
    ],
  },
  "sootopolis_city": {
    mapIndex: 0,
    name: "Sootopolis City",
    shortDescription: "The mystical city where history slumbers.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "sootopolis_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/5n631uacmxu9td6jl9lt3/227-Sootopolis-City.mp3?rlkey=lxtptnp8ljknv4a6cee6hqr1u&st=hri3c8q5&dl=0",
        notes: [
          "This city, even though it's not very colourful, has quite an interesting design. Not just the location, but also the all-white houses seemingly carved into the rock. Nice!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "sootopolis_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/5n631uacmxu9td6jl9lt3/227-Sootopolis-City.mp3?rlkey=lxtptnp8ljknv4a6cee6hqr1u&st=hri3c8q5&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.35 },
          { species: "magikarp", probability: 0.6 },
          { species: "gyarados", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 22,
        y: 9,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_127": {
    mapIndex: 0,
    name: "Route 127",
    shortDescription: "Mossdeep City - Route 126 - Route 128",
    previewDescriptions: ["Mossdeep City - Route 126 - Route 128"],
    tourismData: [
      {
        image: "route_127",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "There isn't much in all these water routes, but I like this particular spot with the trees."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_127",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 24,
        y: 8,
        width: 3,
        height: 3,
      },
    ],
  },
  "route_128": {
    mapIndex: 0,
    name: "Route 128",
    shortDescription: "Route 127 - Route 129 - Ever Grande City",
    previewDescriptions: ["Route 127 - Route 129 - Ever Grande City", "Seafloor Cavern"],
    tourismData: [
      {
        image: "route_128",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "We find Team Aqua on this route doing their own thing to expand the oceans... and causing a mess as a result. Who would have thought floods could be a problem? Huh.",
          "The rest of the route is just water, but I like the spot in the photo, with those little islands scattered around it."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_128",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "luvdisc", probability: 0.1 },
          { species: "corsola", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 24,
        y: 11,
        width: 4,
        height: 1,
      },
    ],
  },
  "route_129": {
    mapIndex: 0,
    name: "Route 129",
    shortDescription: "Route 128 - Route 130",
    previewDescriptions: ["Route 128 - Route 130"],
    tourismData: [
      {
        image: "route_129",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "You'll have to trust me when I say that this is Route 129 and not something else. There wasn't a single patch of land or anything else that I could use for a fancy photo.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_129",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.30 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.23 },
          { species: "wailord", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 25,
        y: 12,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_130": {
    mapIndex: 0,
    name: "Route 130",
    shortDescription: "Route 128 - Route 130",
    previewDescriptions: ["Route 128 - Route 130", "Mirage Island"],
    tourismData: [
      {
        image: "route_130",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "If I ever get a photo of Mirage Island, I'll put it in here. For now, we'll have to make do with just some more sea.",
          "Did you know you could hunt for it? Go to Pacifidlog, save in front of the PC and talk to the old man who checks for the island. If he doesn't see it, soft-reset, grab 5 new Pokémon (always keep a strong one) from the PC and talk to him again.",
          "If he sees the island, don't change your party. If you run out of Pokémon to test with, repeat all that the next day. The chances are very low, but they're based on your party Pokémon and calculated daily.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_130",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.29 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
          { species: "wynaut", probability: 0.01 },
        ],
      },
    ],
    positions: [
      {
        x: 22,
        y: 12,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_131": {
    mapIndex: 0,
    name: "Route 131",
    shortDescription: "Route 130 - Pacifidlog Town",
    previewDescriptions: ["Route 130 - Pacifidlog Town", "Sky Pillar"],
    tourismData: [
      {
        image: "route_131",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "This route is where the Sky Pillar sits. And it took me way longer than it should have to find it, because I was convinced it was in the opposite direction. Even though there's a man in Pacifidlog looking at this route and saying it's here. Don't be like me.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_131",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
      {
        image: "route_131-sky_pillar",
        music: "https://dl.dropboxusercontent.com/scl/fi/g4ogvbxztnywebcnjd3z2/146-Chimney-Mountain.mp3?rlkey=evbjk8r2d99ynkagvx5qloik1&st=1oy5pm8f&dl=0",
        area: { label: "Sky Pillar", value: "sky_pillar" },
        pokemon: [
          { species: "golbat", probability: 0.3 },
          { species: "sableye", probability: 0.15 },
          { species: "mawile", probability: 0.15 },
          { species: "altaria", probability: 0.06 },
          { species: "claydol", probability: 0.2 },
          { species: "banette", probability: 0.07 },
          { species: "dusclops", probability: 0.07 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 12,
        width: 3,
        height: 1,
      },
    ],
  },
  "pacifidlog_town": {
    mapIndex: 0,
    name: "Pacifidlog Town",
    shortDescription: "Where the morning sun smiles upon the waters.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "pacifidlog_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=abf95gxd&dl=0",
        notes: [
          "I really like the effect of walking on those little logs floating in the water. It's probably not very comfy to live like that, but it's great to look at. Yet another clever concept for a location.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "pacifidlog_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/klbb0421829ht5bg04760/207-Lilycove-City.mp3?rlkey=wpa6v4x3ahfuoyldyz4zucygh&st=abf95gxd&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 18,
        y: 12,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_132": {
    mapIndex: 0,
    name: "Route 132",
    shortDescription: "Pacifidlog Town - Route 133",
    previewDescriptions: ["Pacifidlog Town - Route 133", "Ocean Current"],
    tourismData: [
      {
        image: "route_132",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "Here's where the Ocean Current begins. Does that count as a location? The map seems to imply it. Either way, be careful where you start if you want to explore every corner of the next routes.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_132",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
          { species: "horsea", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 12,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_133": {
    mapIndex: 0,
    name: "Route 133",
    shortDescription: "Route 132 - Route 134",
    previewDescriptions: ["Route 132 - Route 134", "Ocean Current"],
    tourismData: [
      {
        image: "route_133",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "There isn't much to say about this route. You're still in the middle of the Ocean Current, so good luck with your trip!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_133",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
          { species: "horsea", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 12,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_134": {
    mapIndex: 0,
    name: "Route 134",
    shortDescription: "Route 133 - Slateport City",
    previewDescriptions: ["Route 133 - Slateport City", "Ocean Current", "Sealed Chamber"],
    tourismData: [
      {
        image: "route_134",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        notes: [
          "If you made all the right choices in the previous routes, you'll reach this spot, from which you can access the Sealed Chamber and break the seals of the three Gigas. That said, you'll need a Pokémon that can Dive, another that can Dig, a Wailord and a Relicanth. Good luck with that!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_134",
        music: "https://dl.dropboxusercontent.com/scl/fi/ozl3rzjgutukynnylyyse/154-Surfing-Theme.mp3?rlkey=1v2u672kjp2xa8qk20j0ubzae&st=mgqj834f&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "sharpedo", probability: 0.1 },
          { species: "horsea", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 10,
        y: 12,
        width: 3,
        height: 1,
      },
    ],
  },
  "ever_grande_city": {
    mapIndex: 0,
    name: "Ever Grande City",
    shortDescription: "The paradise of flowers, the sea, and Pokémon.",
    previewDescriptions: ["Victory Road"],
    tourismData: [
      {
        image: "ever_grande_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/kn138ql2ub6onjn6fige7/231-Ever-Grande-City.mp3?rlkey=9r46lu4mmbi3r91uhs2x77zmd&st=w7sjgn7w&dl=0",
        notes: [
          "Finally here! After earning every Gym Badge, going through Victory Road and even saving Hoenn, we've made it to Ever Grande City. It's a tough challenge, but we'll surely enter the Hall of Fame, won't we?",
        ],
      },
    ],
    catchemallData: [
      {
        image: "ever_grande_city-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/kn138ql2ub6onjn6fige7/231-Ever-Grande-City.mp3?rlkey=9r46lu4mmbi3r91uhs2x77zmd&st=w7sjgn7w&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "wingull", probability: 0.2 },
          { species: "pelipper", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "wailmer", probability: 0.15 },
          { species: "luvdisc", probability: 0.1 },
          { species: "corsola", probability: 0.05 },
        ],
      },
      {
        image: "ever_grande_city-victory_road",
        music: "https://dl.dropboxusercontent.com/scl/fi/fxsuyv6vqqfdovivtt06p/242-Champion-Road.mp3?rlkey=3ovvyjgp4ptnb5trd87kej10s&st=1xqt6h6p&dl=0",
        area: { label: "Victory Road", value: "victory_road" },
        pokemon: [
          { species: "zubat", probability: 0.02 },
          { species: "golbat", probability: 0.19 },
          { species: "whismur", probability: 0.02 },
          { species: "loudred", probability: 0.1 },
          { species: "makuhita", probability: 0.02 },
          { species: "hariyama", probability: 0.19 },
          { species: "aron", probability: 0.02 },
          { species: "lairon", probability: 0.1 },
          { species: "sableye", probability: 0.05 },
          { species: "mawile", probability: 0.05 },
          { species: "meditite", probability: 0.05 },
          { species: "medicham", probability: 0.1 },
          { species: "geodude", probability: 0.02 },
          { species: "graveler", probability: 0.05 },
          { species: "beldum", probability: 0.02 },
        ],
      },
      {
        image: "ever_grande_city-victory_road",
        music: "https://dl.dropboxusercontent.com/scl/fi/fxsuyv6vqqfdovivtt06p/242-Champion-Road.mp3?rlkey=3ovvyjgp4ptnb5trd87kej10s&st=1xqt6h6p&dl=0",
        area: { label: "Victory Road (Water)", value: "victory_road_water" },
        pokemon: [
          { species: "golbat", probability: 0.3 },
          { species: "goldeen", probability: 0.2 },
          { species: "magikarp", probability: 0.3 },
          { species: "barboach", probability: 0.15 },
          { species: "whiscash", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 28,
        y: 10,
        width: 1,
        height: 2,
      },
    ],
  },
  "battle_frontier": {
    mapIndex: 0,
    name: "Battle Frontier",
    shortDescription: "The front lines of Pokémon battling!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "battle_frontier-battle_palace",
        music: "https://dl.dropboxusercontent.com/scl/fi/fhqwjovr7fpzuq1yixx8w/03-Battle-Frontier.mp3?rlkey=fxsin6ccv6oxryufsgfwzkf6c&st=0zrw5pe8&dl=0",
        notes: [
          "Do you love Pokémon battles? Then you'll love this place! It has several buildings where you can test your skills and take them to the next level. I'm not a fan of battles, but I can appreciate it as a great addition to the region. Also, I want its exclusive plushies.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "battle_frontier-artisan_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/4oj8h4xbc08c5d035zcbh/123-Petalburg-Forest.mp3?rlkey=7picbcc2p5jc5kdwbyc3i6kb6&st=3yaqeryd&dl=0",
        area: { label: "Artisan Cave", value: "artisan_cave" },
        pokemon: [
          { species: "smeargle", probability: 0.95 },
          { species: "sudowoodo", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 23,
        y: 14,
        width: 1,
        height: 1,
      },
    ],
  },
};
