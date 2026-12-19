const STEEL_POKEMON = {
  skarmory: {
    species: 'Skarmory',
    types: ['steel', 'flying'],
    ribbons: ['cool'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "Its sturdy wings look heavy, but they are actually hollow and light, allowing it to fly freely in the sky.",
      silver: "After nesting in bramble bushes, the wings of its chicks grow hard from scratches by thorns.",
      crystal: "The feathers that it sheds are very sharp. It is said that people once used the feathers as swords.",
      ruby: "Skarmory is entirely encased in hard, protective armor. This Pokémon flies at close to 190 mph. It slashes foes with its wings that possess swordlike cutting edges.",
      firered: "After nesting in bramble bushes, the wings of its chicks grow hard from scratches by thorns.",
      diamond: "Despite being clad entirely in iron-hard armor, it flies at speeds over 180 mph.",
      heartgold: "Its sturdy wings look heavy, but they are actually hollow and light, allowing it to fly freely in the sky.",
      black: "Despite being clad entirely in iron-hard armor, it flies at speeds over 180 mph.",
      x: "After nesting in bramble bushes, the wings of its chicks grow hard from scratches by thorns.",
      alphasapphire: "Skarmory's steel wings become tattered and bashed in from repeated battles. Once a year, the battered wings grow back completely, restoring the cutting edges to their pristine state.",
      moon: "Its metal body is sturdy, but it does rust rather easily. So on rainy days, this Pokémon prefers to stay put in its nest.",
      letsgoeevee: "",
      sword: "The pointed feathers of these Pokémon are sharper than swords. Skarmory and Corviknight fight viciously over territory.",
      brilliantdiamond: "Skarmory is clad entirely in ironhard armor. It flies at speeds over 180 mph.",
      violet: "Since the feathers that it sheds are thin and sharp, people apparently once used them as swords.",
    },
    opinion: [
      "I've never had one on my team, but I think they look pretty cool. And the idea of reusing its feathers as blades after it molts is neat too. That chonky body is so funny though."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Noo', url: 'https://artfight.net/~NooNoo_Skidoo' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hm. A visitor? Keep up if you can. I don't slow down for anyone.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The sky isn't conquered by those who fly the fastest. It's conquered by those who never stop improving.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Every scratch on my armor tells a story, don't forget it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My wings are the best out there. Sharp as a razor, light as feathers!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Don't mistake confidence for arrogance. I know exactly what I'm capable of.",
        ],
      },
      {
        type: 'info',
        roll: [
          "You're not half-bad. If you want, next time I molt you can keep one of my feathers. It makes a fine blade.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I grew so tough because I've trained since I was a kid. Really! I was raised between bramble bushes.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 7,
        width: 40,
        height: 64,
        cooldown: 0,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 48,
        cooldown: 4,
      },
    },
  },
  mawile: {
    species: 'Mawile',
    types: ['steel', 'fairy'],
    ribbons: ['cool', 'smart', 'beauty'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Mawile's huge jaws are actually steel horns that have been transformed. Its docile-looking face serves to lull its foe into letting down its guard. When the foe least expects it, Mawile chomps it with its gaping jaws.",
      firered: "It uses its docile-looking face to lull foes into complacency, then bites with its huge, relentless jaws.",
      diamond: "Attached to its head is a huge set of jaws formed by horns. It can chew through iron beams.",
      heartgold: "It chomps with its gaping mouth. Its huge jaws are actually steel horns that have been transformed.",
      black: "Attached to its head is a huge set of jaws formed by horns. It can chew through iron beams.",
      x: "It uses its docile-looking face to lull foes into complacency, then bites with its huge, relentless jaws.",
      alphasapphire: "Don't be taken in by this Pokémon's cute face—it's very dangerous. Mawile fools the foe into letting down its guard, then chomps down with its massive jaws. The steel jaws are really horns that have been transformed.",
      moon: "",
      letsgoeevee: "",
      sword: "It uses its docile-looking face to lull foes into complacency, then bites with its huge, relentless jaws.",
      brilliantdiamond: "",
      violet: "Attached to its head is a huge set of jaws formed by horns. It can chew through iron beams.",
    },
    opinion: [
      "I like Mawile's design for multiple reasons. First of all, it looks kinda cool but also has a certain elegance. Even more so in its Mega Evolution, where its mouth splits in two. It looks so rad!",
      "But I also like the concept of luring others with a cute face before biting them with its huge jaws. Neat!",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'baronessfaron', url: '' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! A new face! Come closer, sweetie, I won't bite!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You should never judge a book by its cover... but I do thrive on those who do, teehee!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "It's amazing how easily people ignore the giant mouth behind me.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I'm not lying. I'm just... presenting the truth creatively.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "People call me sneaky. I prefer to think I'm resourceful.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 13,
        width: 56,
        height: 48,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 40,
        height: 32,
        cooldown: 4,
      },
    },
  },
  aggron: {
    species: 'Aggron',
    types: ['steel', 'rock'],
    ribbons: ['tough', 'friendship'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Aggron claims an entire mountain as its own territory. It mercilessly beats up anything that violates its environment. This Pokémon vigilantly patrols its territory at all times.",
      firered: "It claims a large mountain as its sole territory. It mercilessly thrashes those that violate its space.",
      diamond: "While seeking iron for food, it digs tunnels by breaking through bedrock with its steel horns.",
      heartgold: "You can tell its age by the length of its iron horns. It claims an entire mountain as its territory.",
      black: "While seeking iron for food, it digs tunnels by breaking through bedrock with its steel horns.",
      x: "It claims an entire mountain as its own. The more wounds it has, the more it has battled, so don't take it lightly.",
      alphasapphire: "Aggron is protective of its environment. If its mountain is ravaged by a landslide or a fire, this Pokémon will haul topsoil to the area, plant trees, and beautifully restore its own territory.",
      moon: "",
      letsgoeevee: "",
      sword: "Aggron has a horn sharp enough to perforate thick iron sheets. It brings down its opponents by ramming into them horn first.",
      brilliantdiamond: "While seeking iron for food, it digs tunnels by breaking through bedrock with its steel horns.",
      violet: "",
    },
    opinion: [
      "Aggron looks super cool, but it actually joined my Pokémon Ruby team because Aron is super cute haha",
      "It ended up being some sort of substitute for my Pokémon Gold/Silver/Crystal Tyranitar, which I wasn't expecting.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'baronessfaron', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Who are you? Hm. Fine. If you've come in peace, you're welcome to stay.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Not all wounds can be seen. Some of the deepest scars are the ones hidden inside.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "A mountain isn't strong because it's hard. It's strong because it endures.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Strength means very little if it's only used for yourself.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I rebuild damaged parts of the mountain whenever I can. If this place shelters me, the least I can do is return the favor.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 40,
        height: 48,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 40,
        height: 40,
        cooldown: 4,
      },
    },
  },
}