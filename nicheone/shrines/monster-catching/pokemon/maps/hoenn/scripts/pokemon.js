const HOENN_POKEMON = {
  treecko: {
    species: 'Treecko',
    types: ['grass'],
    dialogues: [
      "The weather tomorrow? Oh, you're not interested?",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      grovyle: {
        experience: 1600,
      },
    },
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
    },
  },
  grovyle: {
    species: 'Grovyle',
    types: ['grass'],
    dialogues: [
      "My legs let me bound over any boulder! I'm proud of them!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      sceptile: {
        experience: 3600,
      },
    },
    credits: {
      0: { author: 'SpectrumStars', url: 'https://x.com/numbertism' },
      1: { author: 'Morei', url: 'https://bsky.app/profile/murpia57.bsky.social' },
    },
  },
  sceptile: {
    species: 'Sceptile',
    types: ['grass'],
    dialogues: [
      "Witness how sharply my leaves cut!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
      1: { author: '0palite', url: 'https://zeropalart.tumblr.com/' },
      2: { author: 'baronessfaron', url: '' },
    },
  },
  torchic: {
    species: 'Torchic',
    types: ['fire'],
    dialogues: [
      "The fire sac in my belly feels very warm.",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      combusken: {
        experience: 1600,
      },
    },
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
    },
  },
  combusken: {
    species: 'Combusken',
    types: ['fire', 'fighting'],
    dialogues: [
      "I shriek in battle to raise my concentration!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      blaziken: {
        experience: 3600,
      },
    },
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
      1: { author: 'JFain', url: '' },
      2: { author: 'Blanky', url: 'https://www.tumblr.com/theblankest123' },
    },
  },
  blaziken: {
    species: 'Blaziken',
    types: ['fire', 'fighting'],
    dialogues: [
      "No one gets the better of me at kicking!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    credits: {
      3: { author: 'baronessfaron', url: '' },
      7: { author: 'Deeshura', url: 'https://bsky.app/profile/deeshura.bsky.social' },
    },
  },
  mudkip: {
    species: 'Mudkip',
    types: ['water'],
    dialogues: [
      "I might be little, but I'm proud of my strength!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      marshtomp: {
        experience: 1600,
      },
    },
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
    },
  },
  marshtomp: {
    species: 'Marshtomp',
    types: ['water', 'ground'],
    dialogues: [
      "I like the ground to be muddy if I can have it my way.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      swampert: {
        experience: 3600,
      },
    },
    credits: {
      0: { author: 'Gust', url: 'https://twitter.com/Estelaris__' },
      1: { author: 'Chesyon', url: 'https://linktr.ee/chesyon' },
    },
  },
  swampert: {
    species: 'Swampert',
    types: ['water', 'ground'],
    dialogues: [
      "One swing of my arms will shatter foes!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    credits: {
      8: { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' },
      9: { author: 'Gust', url: 'https://twitter.com/Estelaris__' },
    },
  },
  poochyena: {
    species: 'Poochyena',
    types: ['dark'],
    dialogues: [
      "Grr... I smell foes!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      mightyena: {
        experience: 1800,
      },
    },
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
      1: { author: 'Smalusion', url: 'https://twitter.com/Smalusion' },
      11: { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' },
    },
  },
  mightyena: {
    species: 'Mightyena',
    types: ['dark'],
    dialogues: [
      "I will obey any order! It's my duty to serve and protect you!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 127,
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
      1: { author: 'deltaflare', url: '<@555360707617488904>' },
      9: { author: 'Gust', url: 'https://twitter.com/Estelaris__' },
      12: { author: 'KCN015', url: '' },
    },
  },
  zigzagoon: {
    species: 'Zigzagoon',
    types: ['normal'],
    dialogues: [
      "I wonder what's in store here? This is so exciting!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      linoone: {
        experience: 2000,
      },
    },
    credits: {
      11: { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' },
      12: { author: 'Okami', url: 'okamiromhacks@gmail.com' },
    },
  },
  linoone: {
    species: 'Linoone',
    types: ['normal'],
    dialogues: [
      "Sudden stops and turns just aren't my thing!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 90,
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
    },
  },
  wurmple: {
    species: 'Wurmple',
    types: ['bug'],
    dialogues: [
      "When I'm attacked, I strike back with my poisonous spikes!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      silcoon: {
        experience: 700,
      },
      cascoon: {
        experience: 700,
      },
    },
  },
  silcoon: {
    species: 'Silcoon',
    types: ['bug'],
    dialogues: [
      "I'm not sleeping! I'm waiting!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      beautifly: {
        experience: 1000,
      },
    },
  },
  beautifly: {
    species: 'Beautifly',
    types: ['bug', 'flying'],
    dialogues: [
      "I attack by jabbing with my long mouth!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  cascoon: {
    species: 'Cascoon',
    types: ['bug'],
    dialogues: [
      "When this cocoon shows cracks, I'll be ready to evolve!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      dustox: {
        experience: 1000,
      },
    },
  },
  dustox: {
    species: 'Dustox',
    types: ['bug', 'poison'],
    dialogues: [
      "I get drawn to bright lights. It's in my nature.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
  },
  lotad: {
    species: 'Lotad',
    types: ['water', 'grass'],
    dialogues: [
      "I have to be careful to not let my big leaf wilt...",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      lombre: {
        experience: 1400,
      },
    },
  },
  lombre: {
    species: 'Lombre',
    types: ['water', 'grass'],
    dialogues: [
      "Actually, I'm better at night.",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      ludicolo: {
        item: 'water_stone',
      },
    },
  },
  ludicolo: {
    species: 'Ludicolo',
    types: ['water', 'grass'],
    dialogues: [
      "Amigo! Let us dance merrily!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  seedot: {
    species: 'Seedot',
    types: ['grass'],
    dialogues: [
      "Please don't mistake me for an acorn!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      nuzleaf: {
        experience: 1400,
      },
    },
  },
  nuzleaf: {
    species: 'Nuzleaf',
    types: ['grass', 'dark'],
    dialogues: [
      "I'll strike fear into the foes with my grass flute!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      shiftry: {
        item: 'leaf_stone',
      },
    },
  },
  shiftry: {
    species: 'Shiftry',
    types: ['grass', 'dark'],
    dialogues: [
      "Fufufu... I can see through your thoughts.",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
  },
  taillow: {
    species: 'Taillow',
    types: ['normal', 'flying'],
    dialogues: [
      "What I lack in size, I make up with guts!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 200,
    evolution: {
      swellow: {
        experience: 2200,
      },
    },
  },
  swellow: {
    species: 'Swellow',
    types: ['normal', 'flying'],
    dialogues: [
      "I'm a wanderer. The skies are free!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
  },
  wingull: {
    species: 'Wingull',
    types: ['water', 'flying'],
    dialogues: [
      "I can fly forever as long as a wind is blowing.",
    ],
    animation: {
      idle: 18,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      pelipper: {
        experience: 2500,
      },
    },
  },
  pelipper: {
    species: 'Pelipper',
    types: ['water', 'flying'],
    dialogues: [
      "You need things delivered? You've come to the right place!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  ralts: {
    species: 'Ralts',
    types: ['psychic', 'fairy'],
    dialogues: [
      "I sense hostility... I'm scared!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 235,
    evolution: {
      kirlia: {
        experience: 2000,
      },
    },
  },
  kirlia: {
    species: 'Kirlia',
    types: ['psychic', 'fairy'],
    dialogues: [
      "Your cheerful energy turns into my power!",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      gardevoir: {
        experience: 3000,
      },
      gallade: {
        item: 'dawn_stone',
      },
    },
  },
  gardevoir: {
    species: 'Gardevoir',
    types: ['psychic', 'fairy'],
    dialogues: [
      "You must clear the path to your own future!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  gallade: {
    species: 'Gallade',
    types: ['psychic', 'fighting'],
    dialogues: [
      "I'm Gallade, the leader of Team Raider. Appreciate your having me along!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
  },
  surskit: {
    species: 'Surskit',
    types: ['bug', 'water'],
    dialogues: [
      "Want to race me on water? I won't lose!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 200,
    evolution: {
      masquerain: {
        experience: 2200,
      },
    },
  },
  masquerain: {
    species: 'Masquerain',
    types: ['bug', 'flying'],
    dialogues: [
      "I don't like it when it rains. It prevents me from flying.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
  },
  shroomish: {
    species: 'Shroomish',
    types: ['grass'],
    dialogues: [
      "I like it where it's dank and damp.",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      breloom: {
        experience: 2300,
      },
    },
  },
  breloom: {
    species: 'Breloom',
    types: ['grass', 'fighting'],
    dialogues: [
      "My tail doles out punches faster than your eyes can see!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 90,
  },
  slakoth: {
    species: 'Slakoth',
    types: ['normal'],
    dialogues: [
      "Duhhhh... I'm not just loafing... Duhhh...",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      vigoroth: {
        experience: 1800,
      },
    },
  },
  vigoroth: {
    species: 'Vigoroth',
    types: ['normal'],
    dialogues: [
      "I get this feeling that I'll just keel over if I stop!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      slaking: {
        experience: 3600,
      },
    },
  },
  slaking: {
    species: 'Slaking',
    types: ['normal'],
    dialogues: [
      "When I get serious, you'd best watch out, too.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 45,
  },
  abra: {
    species: 'Abra',
    types: ['psychic'],
    dialogues: [
      "Zzz... Zzz...",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 200,
    femaleChance: 0.25,
    evolution: {
      kadabra: {
        experience: 1600,
      },
    },
  },
  kadabra: {
    species: 'Kadabra',
    types: ['psychic'],
    dialogues: [
      "Let me demonstrate real psychic power!",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 100,
    femaleChance: 0.25,
    evolution: {
      alakazam: {
        missions: 1,
      },
    },
  },
  alakazam: {
    species: 'Alakazam',
    types: ['psychic'],
    dialogues: [
      "Do not believe in only what the eyes see!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 50,
    femaleChance: 0.25,
  },
  nincada: {
    species: 'Nincada',
    types: ['bug', 'ground'],
    dialogues: [
      "My antennae serve as my eyes.",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      ninjask: {
        experience: 2000,
      },
      shedinja: {
        helper: '',
      },
    },
  },
  ninjask: {
    species: 'Ninjask',
    types: ['bug', 'flying'],
    dialogues: [
      "Can you keep up with my speed?",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 120,
  },
  shedinja: {
    species: 'Shedinja',
    types: ['bug', 'ghost'],
    dialogues: [
      "I'm an empty shell, but still I'll fight!",
    ],
    animation: {
      idle: 12,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
  },
  whismur: {
    species: 'Whismur',
    types: ['normal'],
    dialogues: [
      "Whisper... Murmur...",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      loudred: {
        experience: 2000,
      },
    },
  },
  loudred: {
    species: 'Loudred',
    types: ['normal'],
    dialogues: [
      "Hah?! You want me to talk quieter?!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      exploud: {
        experience: 4000,
      },
    },
  },
  exploud: {
    species: 'Exploud',
    types: ['normal'],
    dialogues: [
      "When I'm feeling good, my voice gets loud!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  makuhita: {
    species: 'Makuhita',
    types: ['fighting'],
    dialogues: [
      "My life revolves entirely around training!",
    ],
    animation: {
      idle: 16,
      sleep: 2,
    },
    catchRate: 180,
    femaleChance: 0.25,
    evolution: {
      hariyama: {
        experience: 2400,
      },
    },
  },
  hariyama: {
    species: 'Hariyama',
    types: ['fighting'],
    dialogues: [
      "Let me straight-arm my way to victory!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 200,
    femaleChance: 0.25,
  },
  goldeen: {
    species: 'Goldeen',
    types: ['water'],
    dialogues: [
      "Does this frilly outfit suit me?",
    ],
    animation: {
      idle: 15,
      sleep: 6,
    },
    catchRate: 225,
    evolution: {
      seaking: {
        experience: 3300,
      },
    },
  },
  seaking: {
    species: 'Seaking',
    types: ['water'],
    dialogues: [
      "This horn is for digging out a nest.",
    ],
    animation: {
      idle: 15,
      sleep: 6,
    },
    catchRate: 60,
  },
  magikarp: {
    species: 'Magikarp',
    types: ['water'],
    dialogues: [
      "I'm the world's weakest Pokémon. You knew that, yes?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      gyarados: {
        experience: 2000,
      },
    },
  },
  gyarados: {
    species: 'Gyarados',
    types: ['water', 'flying'],
    dialogues: [
      "Don't make me angry. I can ruin the world!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
  },
  azurill: {
    species: 'Azurill',
    types: ['normal', 'fairy'],
    dialogues: [
      "My tail is bigger than my body!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 150,
    femaleChance: 0.75,
    evolution: {
      marill: {
        friendship: 100,
      },
    },
  },
  marill: {
    species: 'Marill',
    types: ['water', 'fairy'],
    dialogues: [
      "This tail acts like a float.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 190,
    femaleChance: 0.75,
    evolution: {
      azumarill: {
        experience: 1800,
      },
    },
  },
  azumarill: {
    species: 'Azumarill',
    types: ['water', 'fairy'],
    dialogues: [
      "My ears can pick up the sound of a pin dropping far away!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0.75,
  },
  geodude: {
    species: 'Geodude',
    types: ['rock', 'ground'],
    dialogues: [
      "My control's great for picking up and pitching rocks!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 255,
    evolution: {
      graveler: {
        experience: 2500,
      },
    },
  },
  graveler: {
    species: 'Graveler',
    types: ['rock', 'ground'],
    dialogues: [
      "Get in my way and I'll just crush you under me!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      golem: {
        missions: 1,
      },
    },
  },
  golem: {
    species: 'Golem',
    types: ['rock', 'ground'],
    dialogues: [
      "Even dynamite can't shatter my armor!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  nosepass: {
    species: 'Nosepass',
    types: ['rock'],
    dialogues: [
      "This nose is a magnet!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
  },
  probopass: {
    species: 'Probopass',
    types: ['rock', 'steel'],
    dialogues: [
      "I have a question for you! What's growing under my nose, a mustache or nose hair?",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 60,
  },
  skitty: {
    species: 'Skitty',
    types: ['normal'],
    dialogues: [
      "I'm finicky about friends, but I can fight with you.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    femaleChance: 0.75,
    evolution: {
      delcatty: {
        item:'moon_stone',
      },
    },
  },
  delcatty: {
    species: 'Delcatty',
    types: ['normal'],
    dialogues: [
      "We should bring grace and elegance into our fighting.",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 60,
    femaleChance: 0.75,
  },
  zubat: {
    species: 'Zubat',
    types: ['poison', 'flying'],
    dialogues: [
      "My ultrasonic radar makes me fearless!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      golbat: {
        experience: 2200,
      },
    },
  },
  golbat: {
    species: 'Golbat',
    types: ['poison', 'flying'],
    dialogues: [
      "I don't let go when I chomp down!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
    evolution: {
      crobat: {
        friendship: 100,
      },
    },
  },
  crobat: {
    species: 'Crobat',
    types: ['poison', 'flying'],
    dialogues: [
      "I'll give you a demonstration of silent and quick precision flying!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 90,
  },
  tentacool: {
    species: 'Tentacool',
    types: ['water', 'poison'],
    dialogues: [
      "I shoot weird beams! They're really weird!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      tentacruel: {
        experience: 3000,
      },
    },
  },
  tentacruel: {
    species: 'Tentacruel',
    types: ['water', 'poison'],
    dialogues: [
      "Know how many of these tentacles I have? Eighty!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 60,
  },
  sableye: {
    species: 'Sableye',
    types: ['dark', 'ghost'],
    dialogues: [
      "You'll appreciate my luminous eyes in darkness.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  mawile: {
    species: 'Mawile',
    types: ['steel', 'fairy'],
    dialogues: [
      "The unwary... I chomp!",
    ],
    animation: {
      idle: 13,
      sleep: 2,
    },
    catchRate: 45,
  },
  aron: {
    species: 'Aron',
    types: ['steel', 'rock'],
    dialogues: [
      "I grow big on a diet of iron!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 180,
    evolution: {
      lairon: {
        experience: 3200,
      },
    },
  },
  lairon: {
    species: 'Lairon',
    types: ['steel', 'rock'],
    dialogues: [
      "Nothing alive could break through this steel armor!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
    evolution: {
      aggron: {
        experience: 4200,
      },
    },
  },
  aggron: {
    species: 'Aggron',
    types: ['steel', 'rock'],
    dialogues: [
      "I don't forgive anyone that messes with my territory!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
  },
  machop: {
    species: 'Machop',
    types: ['fighting'],
    dialogues: [
      "I'd fight even against a hundred foes!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 180,
    femaleChance: 0.25,
    evolution: {
      machoke: {
        experience: 2800,
      },
    },
  },
  machoke: {
    species: 'Machoke',
    types: ['fighting'],
    dialogues: [
      "If it's all about power, no one gets the better of me!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
    femaleChance: 0.25,
    evolution: {
      machamp: {
        missions: 1,
      },
    },
  },
  machamp: {
    species: 'Machamp',
    types: ['fighting'],
    dialogues: [
      "Can you even see my flurry of punches?",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.25,
  },
  meditite: {
    species: 'Meditite',
    types: ['fighting', 'psychic'],
    dialogues: [
      "Nothing can best a serene heart in battle!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 180,
    evolution: {
      medicham: {
        experience: 3700,
      },
    },
  },
  medicham: {
    species: 'Medicham',
    types: ['fighting', 'psychic'],
    dialogues: [
      "The mystical power of nature--that is yoga!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 90,
  },
  electrike: {
    species: 'Electrike',
    types: ['electric'],
    dialogues: [
      "My body hair stores static electricity.",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      manectric: {
        experience: 2600,
      },
    },
  },
  manectric: {
    species: 'Manectric',
    types: ['electric'],
    dialogues: [
      "Lightning becomes my energy!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
  },
  plusle: {
    species: 'Plusle',
    types: ['electric'],
    dialogues: [
      "I work best with Minun!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 200,
  },
  minun: {
    species: 'Minun',
    types: ['electric'],
    dialogues: [
      "I work best with Plusle!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 200,
  },
  magnemite: {
    species: 'Magnemite',
    types: ['electric', 'steel'],
    dialogues: [
      "BZBZBZZ... MAGNEMITE...",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 190,
    isGenderNeutral: true,
    evolution: {
      magneton: {
        experience: 3000,
      },
    },
  },
  magneton: {
    species: 'Magneton',
    types: ['electric', 'steel'],
    dialogues: [
      "VZVZVZZ... GO TO NEXT.",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 60,
    isGenderNeutral: true,
  },
  magnezone: {
    species: 'Magnezone',
    types: ['electric', 'steel'],
    dialogues: [
      "I'll arrest anyone bad! Arresting! Arresting!",
    ],
    animation: {
      idle: 13,
      sleep: 8,
    },
    catchRate: 30,
    isGenderNeutral: true,
  },
  voltorb: {
    species: 'Voltorb',
    types: ['electric'],
    dialogues: [
      "Careful! Touching me will zap you!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 190,
    isGenderNeutral: true,
    evolution: {
      electrode: {
        experience: 3000,
      },
    },
  },
  electrode: {
    species: 'Electrode',
    types: ['electric'],
    dialogues: [
      "Whoa! Don't touch me! I'm liable to blow up!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 60,
    isGenderNeutral: true,
  },
  volbeat: {
    species: 'Volbeat',
    types: ['bug'],
    dialogues: [
      "My lit-up taillight is a symbol of my maleness!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 150,
    femaleChance: 0,
  },
  illumise: {
    species: 'Illumise',
    types: ['bug'],
    dialogues: [
      "I skate across the night sky with my Volbeat friends!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 150,
    femaleChance: 1,
  },
  oddish: {
    species: 'Oddish',
    types: ['grass', 'poison'],
    dialogues: [
      "I'm a Grass type: poisonous and decidedly odd!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      gloom: {
        experience: 2100,
      },
    },
  },
  gloom: {
    species: 'Gloom',
    types: ['grass', 'poison'],
    dialogues: [
      "I know I stink, but I'll KO foes, so please bear with me!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      vileplume: {
        item: 'leaf_stone',
      },
      bellossom: {
        item: 'sun_stone',
      },
    },
  },
  vileplume: {
    species: 'Vileplume',
    types: ['grass', 'poison'],
    dialogues: [
      "Let me dose enemies with toxic pollen!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 45,
  },
  bellossom: {
    species: 'Bellossom',
    types: ['grass'],
    dialogues: [
      "My dancing soothes everyone!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  doduo: {
    species: 'Doduo',
    types: ['normal', 'flying'],
    dialogues: [
      "Left or right, I can see both ways!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      dodrio: {
        experience: 3100,
      },
    },
  },
  dodrio: {
    species: 'Dodrio',
    types: ['normal', 'flying'],
    dialogues: [
      "I'm gonna do my best! Me too! Me too!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
  },
  budew: {
    species: 'Budew',
    types: ['grass', 'poison'],
    dialogues: [
      "When I go home, I wanna eat lots of snacks! ♪",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      roselia: {
        friendship: 100,
        daytime: 'day',
      },
    },
  },
  roselia: {
    species: 'Roselia',
    types: ['grass', 'poison'],
    dialogues: [
      "Let the aroma of my flowers relax you.",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 150,
    evolution: {
      roserade: {
        item: 'shiny_stone',
      },
    },
  },
  roserade: {
    species: 'Roserade',
    types: ['grass', 'poison'],
    dialogues: [
      "I'm Roserade of Team Raider, the legendary exploration team!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
  },
  gulpin: {
    species: 'Gulpin',
    types: ['poison'],
    dialogues: [
      "I eat everything in one big gulp. It's delicious that way!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      swalot: {
        experience: 2600,
      },
    },
  },
  swalot: {
    species: 'Swalot',
    types: ['poison'],
    dialogues: [
      "I eat everything in one gulp. It doesn't matter how big!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
  },
  carvanha: {
    species: 'Carvanha',
    types: ['water', 'dark'],
    dialogues: [
      "I can munch down a cow. No problem!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 225,
    evolution: {
      sharpedo: {
        experience: 3000,
      },
    },
  },
  sharpedo: {
    species: 'Sharpedo',
    types: ['water', 'dark'],
    dialogues: [
      "My fangs can rip apart iron!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 60,
  },
  wailmer: {
    species: 'Wailmer',
    types: ['water'],
    dialogues: [
      "I eat a ton of food every day!",
    ],
    animation: {
      idle: 7,
      sleep: 6,
    },
    catchRate: 125,
    evolution: {
      wailord: {
        experience: 4000,
      },
    },
  },
  wailord: {
    species: 'Wailord',
    types: ['water'],
    dialogues: [
      "I'm the biggest of all Pokémon!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 60,
  },
  numel: {
    species: 'Numel',
    types: ['fire', 'ground'],
    dialogues: [
      "If it gets cold, the magma in my belly will harden!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      camerupt: {
        experience: 3300,
      },
    },
  },
  camerupt: {
    species: 'Camerupt',
    types: ['fire', 'ground'],
    dialogues: [
      "If I get angry, I just might start erupting with lava!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 150,
  },
  slugma: {
    species: 'Slugma',
    types: ['fire'],
    dialogues: [
      "If I stop moving, I cool down and solidify!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      magcargo: {
        experience: 3800,
      },
    },
  },
  magcargo: {
    species: 'Magcargo',
    types: ['fire', 'rock'],
    dialogues: [
      "Please, don't touch my shell. It crumbles very easily.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
  },
  torkoal: {
    species: 'Torkoal',
    types: ['fire'],
    dialogues: [
      "I have coal burning inside my belly.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
  },
  grimer: {
    species: 'Grimer',
    types: ['poison'],
    dialogues: [
      "I'll attack with Sludge! Hahaha!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      muk: {
        experience: 3800,
      },
    },
  },
  muk: {
    species: 'Muk',
    types: ['poison'],
    dialogues: [
      "Touch me at the risk of your health!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
  },
  koffing: {
    species: 'Koffing',
    types: ['poison'],
    dialogues: [
      "Ooh, I'm feeling a little bloated with gas. Can I release some?",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 190,
    evolution: {
      weezing: {
        experience: 3500,
      },
    },
  },
  weezing: {
    species: 'Weezing',
    types: ['poison'],
    dialogues: [
      "Peeeuuw! You smell awful! Seriously, you reek!",
    ],
    animation: {
      idle: 11,
      sleep: 6,
    },
    catchRate: 60,
  },
  spoink: {
    species: 'Spoink',
    types: ['psychic'],
    dialogues: [
      "If I don't keep bouncing, I lose my life!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      grumpig: {
        experience: 3200,
      },
    },
  },
  grumpig: {
    species: 'Grumpig',
    types: ['psychic'],
    dialogues: [
      "Can you follow my artistic dance steps?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 60,
  },
  sandshrew: {
    species: 'Sandshrew',
    types: ['ground'],
    dialogues: [
      "Defense Curl makes me better protected!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      sandslash: {
        experience: 2200,
      },
    },
  },
  sandslash: {
    species: 'Sandslash',
    types: ['ground'],
    dialogues: [
      "Let me take them on with the spikes on my back and my big claws!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
  },
  spinda: {
    species: 'Spinda',
    types: ['normal'],
    dialogues: [
      "I'm not the way I look. I can walk in a straight line, thank you!",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 255,
  },
  skarmory: {
    species: 'Skarmory',
    types: ['steel', 'flying'],
    dialogues: [
      "These wings are quite light, actually.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 25,
  },
  trapinch: {
    species: 'Trapinch',
    types: ['ground'],
    dialogues: [
      "Learn to endure! Endurance will always help you!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      vibrava: {
        experience: 3500,
      },
    },
  },
  vibrava: {
    species: 'Vibrava',
    types: ['ground', 'dragon'],
    dialogues: [
      "My ultrasonic waves are beyond your range of hearing. OK?",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      flygon: {
        experience: 4500,
      },
    },
  },
  flygon: {
    species: 'Flygon',
    types: ['ground', 'dragon'],
    dialogues: [
      "If the going gets too rough, I duck and hide in a sandstorm!",
    ],
    animation: {
      idle: 7,
      sleep: 6,
    },
    catchRate: 45,
  },
  cacnea: {
    species: 'Cacnea',
    types: ['grass'],
    dialogues: [
      "I can live for thirty days without having anything to drink!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      cacturne: {
        experience: 3200,
      },
    },
  },
  cacturne: {
    species: 'Cacturne',
    types: ['grass', 'dark'],
    dialogues: [
      "It's too hot in the desert, so I like it at night.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 60,
  },
  swablu: {
    species: 'Swablu',
    types: ['normal', 'flying'],
    dialogues: [
      "They might look like cotton candy, but they're my wings.",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      altaria: {
        experience: 3500,
      },
    },
  },
  altaria: {
    species: 'Altaria',
    types: ['dragon', 'flying'],
    dialogues: [
      "Mmm♪~ Hmm♪~ I like to hum to myself.",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
  },
  zangoose: {
    species: 'Zangoose',
    types: ['normal'],
    dialogues: [
      "Cooperating with Seviper is one thing I won't do!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 90,
  },
  seviper: {
    species: 'Seviper',
    types: ['poison'],
    dialogues: [
      "Go with Zangoose? Sorry, I don't do that!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
  },
  lunatone: {
    species: 'Lunatone',
    types: ['rock', 'psychic'],
    dialogues: [
      "The power of the moon is my power.",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
  },
  solrock: {
    species: 'Solrock',
    types: ['rock', 'psychic'],
    dialogues: [
      "Let me marshal the power of the sun for massive attacks!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
  },
  barboach: {
    species: 'Barboach',
    types: ['water', 'ground'],
    dialogues: [
      "I can slip, squirm, and slime my way out of any trouble!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 190,
    evolution: {
      whiscash: {
        experience: 3000,
      },
    },
  },
  whiscash: {
    species: 'Whiscash',
    types: ['water', 'ground'],
    dialogues: [
      "Even long battles must eventually end!",
    ],
    animation: {
      idle: 10,
      sleep: 6,
    },
    catchRate: 75,
  },
  corphish: {
    species: 'Corphish',
    types: ['water'],
    dialogues: [
      "Hey, you don't have a clue how hardy my kind can be!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 205,
    evolution: {
      crawdaunt: {
        experience: 3000,
      },
    },
  },
  crawdaunt: {
    species: 'Crawdaunt',
    types: ['water', 'dark'],
    dialogues: [
      "My two pincers can destroy anything!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 155,
  },
  baltoy: {
    species: 'Baltoy',
    types: ['ground', 'psychic'],
    dialogues: [
      "Balance! Balance! Balance is the important thing!",
    ],
    animation: {
      idle: 6,
      sleep: 10,
    },
    catchRate: 255,
    isGenderNeutral: true,
    evolution: {
      claydol: {
        experience: 3600,
      },
    },
  },
  claydol: {
    species: 'Claydol',
    types: ['ground', 'psychic'],
    dialogues: [
      "Hovering in the air is quite pleasant, actually.",
    ],
    animation: {
      idle: 2,
      sleep: 6,
    },
    catchRate: 90,
    isGenderNeutral: true,
  },
  lileep: {
    species: 'Lileep',
    types: ['rock', 'grass'],
    dialogues: [
      "I've returned from 100 million years ago!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      cradily: {
        experience: 4000,
      },
    },
  },
  cradily: {
    species: 'Cradily',
    types: ['rock', 'grass'],
    dialogues: [
      "Don't get dizzy looking at the patterns on my body!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  anorith: {
    species: 'Anorith',
    types: ['rock', 'bug'],
    dialogues: [
      "Did you know? I'm an ancestral Pokémon.",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      armaldo: {
        experience: 4000,
      },
    },
  },
  armaldo: {
    species: 'Armaldo',
    types: ['rock', 'bug'],
    dialogues: [
      "I offer a good balance of offense and defense!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  igglybuff: {
    species: 'Igglybuff',
    types: ['normal', 'fairy'],
    dialogues: [
      "If I start rolling, I can't stop! Please, help me if I do!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 170,
    femaleChance: 0.75,
    evolution: {
      jigglypuff: {
        friendship: 100,
      },
    },
  },
  jigglypuff: {
    species: 'Jigglypuff',
    types: ['normal', 'fairy'],
    dialogues: [
      "Please don't fall asleep when I sing!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 170,
    femaleChance: 0.75,
    evolution: {
      wigglytuff: {
        item: 'moon_stone',
      },
    },
  },
  wigglytuff: {
    species: 'Wigglytuff',
    types: ['normal', 'fairy'],
    dialogues: [
      "This fur you see is of the highest grade!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 50,
    femaleChance: 0.75,
  },
  feebas: {
    species: 'Feebas',
    types: ['water'],
    dialogues: [
      "Do you know what it feels like to be ignored by everyone?",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 255,
    evolution: {
      milotic: {
        item: 'prism_scale',
        missions: 1,
      },
    },
  },
  milotic: {
    species: 'Milotic',
    types: ['water'],
    dialogues: [
      "Everyone seems to find my appearance captivating.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 60,
  },
  castform: {
    species: 'Castform',
    types: ['normal'],
    dialogues: [
      "My appearance changes with the power of nature.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
  },
  staryu: {
    species: 'Staryu',
    types: ['water'],
    dialogues: [
      "When I glow red, it means I'm in tip-top condition!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 225,
    isGenderNeutral: true,
    evolution: {
      starmie: {
        item: 'water_stone',
      },
    },
  },
  starmie: {
    species: 'Starmie',
    types: ['water', 'psychic'],
    dialogues: [
      "This gem's glitter is worth a million Poké!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 60,
    isGenderNeutral: true,
  },
  kecleon: {
    species: 'Kecleon',
    types: ['normal'],
    dialogues: [
      "What color do you like? I can change into it!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 200,
  },
  kecleon_purple: {
    species: 'Kecleon',
    types: ['normal'],
    dialogues: [
      "What color do you like? I can change into it!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 200,
  },
  shuppet: {
    species: 'Shuppet',
    types: ['ghost'],
    dialogues: [
      "This horn senses dark feelings like vengeance and envy!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 225,
    evolution: {
      banette: {
        experience: 3700,
      },
    },
  },
  banette: {
    species: 'Banette',
    types: ['ghost'],
    dialogues: [
      "I'm driven by the power of an unresolved grudge!",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 45,
  },
  duskull: {
    species: 'Duskull',
    types: ['ghost'],
    dialogues: [
      "Walls don't mean much to me!",
    ],
    animation: {
      idle: 6,
      sleep: 8,
    },
    catchRate: 190,
    evolution: {
      dusclops: {
        experience: 3700,
      },
    },
  },
  dusclops: {
    species: 'Dusclops',
    types: ['ghost'],
    dialogues: [
      "My mouth draws in anything! It's the gateway to terror!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 90,
    evolution: {
      dusknoir: {
        item: 'reaper_cloth',
        missions: 1,
      },
    },
  },
  dusknoir: {
    species: 'Dusknoir',
    types: ['ghost'],
    dialogues: [
      "Whether it's in our world or another world… it's always darkest before dawn.",
    ],
    animation: {
      idle: 13,
      sleep: 8,
    },
    catchRate: 45,
  },
  tropius: {
    species: 'Tropius',
    types: ['grass', 'flying'],
    dialogues: [
      "That's not my beard! They're fruits!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 200,
  },
  chingling: {
    species: 'Chingling',
    types: ['psychic'],
    dialogues: [
      "I make a ringing noise when I hop! ♪",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      chimecho: {
        friendship: 100,
        daytime: 'night',
      },
    },
  },
  chimecho: {
    species: 'Chimecho',
    types: ['psychic'],
    dialogues: [
      "Blown by summer breezes, I chime into song!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
  },
  absol: {
    species: 'Absol',
    types: ['dark'],
    dialogues: [
      "I'm here to fight off natural disasters!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 30,
  },
  vulpix: {
    species: 'Vulpix',
    types: ['fire'],
    dialogues: [
      "I'm little, but I have six tails!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    femaleChance: 0.75,
    evolution: {
      ninetales: {
        item: 'fire_stone',
      },
    },
  },
  ninetales: {
    species: 'Ninetales',
    types: ['fire'],
    dialogues: [
      "Feel privileged to see the 1,000-year knowledge of our clan!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0.75,
  },
  pichu: {
    species: 'Pichu',
    types: ['electric'],
    dialogues: [
      "I can't store electricity very well yet!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      pikachu: {
        friendship: 100,
      },
    },
  },
  pikachu: {
    species: 'Pikachu',
    types: ['electric'],
    dialogues: [
      "You can depend on my electric attacks!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      raichu: {
        item: 'thunder_stone',
      },
    },
  },
  raichu: {
    species: 'Raichu',
    types: ['electric'],
    dialogues: [
      "I'll send foes flying with my Thunderbolt!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 75,
  },
  psyduck: {
    species: 'Psyduck',
    types: ['water'],
    dialogues: [
      "Owowowow! My head hurts!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      golduck: {
        experience: 3300,
      },
    },
  },
  golduck: {
    species: 'Golduck',
    types: ['water'],
    dialogues: [
      "If it's in the water, leave it to me!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
  },
  wynaut: {
    species: 'Wynaut',
    types: ['psychic'],
    dialogues: [
      "Wynaut likes to be with friends!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 125,
    evolution: {
      wobbuffet: {
        experience: 1500,
      },
    },
  },
  wobbuffet: {
    species: 'Wobbuffet',
    types: ['psychic'],
    dialogues: [
      "I'm very shy. Please don't come up to me from behind.",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 45,
  },
  natu: {
    species: 'Natu',
    types: ['psychic', 'flying'],
    dialogues: [
      "What is captured within my affixed stare?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      xatu: {
        experience: 2500,
      },
    },
  },
  xatu: {
    species: 'Xatu',
    types: ['psychic', 'flying'],
    dialogues: [
      "All the yesterdays, today, and all tomorrows--they are as one!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
  },
  girafarig: {
    species: 'Girafarig',
    types: ['normal', 'psychic'],
    dialogues: [
      "Don't get too close to my tail--it bites!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 60,
  },
  phanpy: {
    species: 'Phanpy',
    types: ['ground'],
    dialogues: [
      "Can I bump with my trunk? Can I bump with my trunk?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      donphan: {
        experience: 2500,
      },
    },
  },
  donphan: {
    species: 'Donphan',
    types: ['ground'],
    dialogues: [
      "The length of these tusks is a measure of my power!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 60,
  },
  pinsir: {
    species: 'Pinsir',
    types: ['bug'],
    dialogues: [
      "My pincers are a one-way ride to your oblivion!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
  },
  heracross: {
    species: 'Heracross',
    types: ['bug', 'fighting'],
    dialogues: [
      "This horn is proof of my strength and power!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
  },
  rhyhorn: {
    species: 'Rhyhorn',
    types: ['ground', 'rock'],
    dialogues: [
      "I'm kinda very hard.",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      rhydon: {
        experience: 4200,
      },
    },
  },
  rhydon: {
    species: 'Rhydon',
    types: ['ground', 'rock'],
    dialogues: [
      "There's nothing I can't punch my horn through!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 60,
    evolution: {
      rhyperior: {
        item: 'protector',
        missions: 1,
      },
    },
  },
  rhyperior: {
    species: 'Rhyperior',
    types: ['ground', 'rock'],
    dialogues: [
      "I'm a member of the legendary Team Raider! We never miss what we aim for!",
    ],
    animation: {
      idle: 11,
      sleep: 2,
    },
    catchRate: 30,
  },
  snorunt: {
    species: 'Snorunt',
    types: ['ice'],
    dialogues: [
      "Did you know? You can grow rich by being with me.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      glalie: {
        experience: 4200,
      },
      froslass: {
        item: 'dawn_stone',
      },
    },
  },
  glalie: {
    species: 'Glalie',
    types: ['ice'],
    dialogues: [
      "The ice forming my body can't be melted, even by fire!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 75,
  },
  froslass: {
    species: 'Froslass',
    types: ['ice', 'ghost'],
    dialogues: [
      "I'm a member of the legendary Team Raider! We never miss what we aim for!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 1,
  },
  spheal: {
    species: 'Spheal',
    types: ['ice', 'water'],
    dialogues: [
      "My fur is thick and fluffy so I don't feel cold.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      sealeo: {
        experience: 3200,
      },
    },
  },
  sealeo: {
    species: 'Sealeo',
    types: ['ice', 'water'],
    dialogues: [
      "Do you have something for me to roll on my nose? I so want to!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      walrein: {
        experience: 4400,
      },
    },
  },
  walrein: {
    species: 'Walrein',
    types: ['ice', 'water'],
    dialogues: [
      "I rode out on ice floes!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
  },
  clamperl: {
    species: 'Clamperl',
    types: ['water'],
    dialogues: [
      "In my lifetime, I can make one pearl, and that's it!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      huntail: {
        item: 'deep_sea_tooth',
        missions: 1,
      },
      gorebyss: {
        item: 'deep_sea_scale',
        missions: 1,
      },
    },
  },
  huntail: {
    species: 'Huntail',
    types: ['water'],
    dialogues: [
      "I like the bottom of the sea where it's dark and relaxing.",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 60,
  },
  gorebyss: {
    species: 'Gorebyss',
    types: ['water'],
    dialogues: [
      "I want to live elegantly, whatever the occasion.",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 60,
  },
  relicanth: {
    species: 'Relicanth',
    types: ['water', 'rock'],
    dialogues: [
      "The world is awash in change--but not everything changes.",
    ],
    animation: {
      idle: 9,
      sleep: 6,
    },
    catchRate: 25,
    femaleChance: 0.125,
  },
  corsola: {
    species: 'Corsola',
    types: ['water', 'rock'],
    dialogues: [
      "The branches on my head are used for expensive jewelry!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 60,
    femaleChance: 0.75,
  },
  chinchou: {
    species: 'Chinchou',
    types: ['water', 'electric'],
    dialogues: [
      "Want me to light you up from behind?",
    ],
    animation: {
      idle: 5,
      sleep: 7,
    },
    catchRate: 190,
    evolution: {
      lanturn: {
        experience: 2700,
      },
    },
  },
  lanturn: {
    species: 'Lanturn',
    types: ['water', 'electric'],
    dialogues: [
      "Am I too bright? Sorry, sorry.",
    ],
    animation: {
      idle: 9,
      sleep: 6,
    },
    catchRate: 75,
  },
  luvdisc: {
    species: 'Luvdisc',
    types: ['water'],
    dialogues: [
      "Love is a wonderful thing! Do you love love? Don't you love love?",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 225,
    femaleChance: 0.75,
  },
  horsea: {
    species: 'Horsea',
    types: ['water'],
    dialogues: [
      "My Water Gun hits a perfect hundred out of a hundred!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 225,
    evolution: {
      seadra: {
        experience: 3200,
      },
    },
  },
  seadra: {
    species: 'Seadra',
    types: ['water'],
    dialogues: [
      "Don't stand behind me! Not if you don't want to get hurt.",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 75,
    evolution: {
      kingdra: {
        item: 'dragon_scale',
        missions: 1,
      },
    },
  },
  kingdra: {
    species: 'Kingdra',
    types: ['water', 'dragon'],
    dialogues: [
      "When I awaken, tornadoes form!",
    ],
    animation: {
      idle: 12,
      sleep: 6,
    },
    catchRate: 45,
  },
  bagon: {
    species: 'Bagon',
    types: ['dragon'],
    dialogues: [
      "My head might be rock hard, but I'm not stubborn!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      bagon: {
        experience: 3000,
      },
    },
  },
  shelgon: {
    species: 'Shelgon',
    types: ['dragon'],
    dialogues: [
      "Everything bounces off my armor! But it's awfully heavy!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      salamence: {
        experience: 5000,
      },
    },
  },
  salamence: {
    species: 'Salamence',
    types: ['dragon', 'flying'],
    dialogues: [
      "I raze everything with my fiery breath!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
  },
  beldum: {
    species: 'Beldum',
    types: ['steel', 'psychic'],
    dialogues: [
      "I converse with others using magnetism. +++-+--+",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 25, // In the games it's 3, but that's too hard
    isGenderNeutral: true,
    evolution: {
      metang: {
        experience: 2000,
      },
    },
  },
  metang: {
    species: 'Metang',
    types: ['steel', 'psychic'],
    dialogues: [
      "I control magnetism to float.",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 25, // In the games it's 3, but that's too hard
    isGenderNeutral: true,
    evolution: {
      metagross: {
        experience: 4500,
      },
    },
  },
  metagross: {
    species: 'Metagross',
    types: ['steel', 'psychic'],
    dialogues: [
      "There is nothing to fear, for I have merged with others!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 25, // In the games it's 3, but that's too hard
    isGenderNeutral: true,
  },
  regirock: {
    species: 'Regirock',
    types: ['rock'],
    dialogues: [
      "I AM A PRESENCE BEYOND THE REALM OF SCIENCE.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  regice: {
    species: 'Regice',
    types: ['ice'],
    dialogues: [
      "I AM A LIFE-FORM THAT FUSED WITH ICE.",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  registeel: {
    species: 'Registeel',
    types: ['steel'],
    dialogues: [
      "I AM A LIFE-FORM BORN FAR UNDER THE GROUND.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  latias: {
    species: 'Latias',
    types: ['dragon', 'psychic'],
    dialogues: [
      "Please, show me your heart.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 3,
    femaleChance: 1,
  },
  latios: {
    species: 'Latios',
    types: ['dragon', 'psychic'],
    dialogues: [
      "Let the power of flight make your dreams come true!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 3,
    femaleChance: 0,
  },
  kyogre: {
    species: 'Kyogre',
    types: ['water'],
    dialogues: [
      "I created the seas. What do you wish of me?",
    ],
    animation: {
      idle: 10,
      sleep: 6,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  groudon: {
    species: 'Groudon',
    types: ['ground'],
    dialogues: [
      "All the power of the land lies with me!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  rayquaza: {
    species: 'Rayquaza',
    types: ['dragon', 'flying'],
    dialogues: [
      "Like a star blazing in the sky, I shall help you!",
    ],
    animation: {
      idle: 4,
      sleep: 8,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  jirachi: {
    species: 'Jirachi',
    types: ['steel', 'psychic'],
    dialogues: [
      "Wishes can always come true! You mustn't ever give up!",
    ],
    animation: {
      idle: 4,
      sleep: 8,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  deoxys: {
    species: 'Deoxys',
    types: ['psychic'],
    dialogues: [
      "This world is but tiny in the vastness of space...",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  hoothoot: {
    species: 'Hoothoot',
    types: ['normal', 'flying'],
    dialogues: [
      "Ticktock... Hoot! I keep perfect time!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      noctowl: {
        experience: 2000,
      },
    },
  },
  spinarak: {
    species: 'Spinarak',
    types: ['bug', 'poison'],
    dialogues: [
      "Don't get tangled up in the webbing I spit!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      ariados: {
        experience: 2200,
      },
    },
  },
  mareep: {
    species: 'Mareep',
    types: ['electric'],
    dialogues: [
      "I'm fluffy and warm!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 235,
    evolution: {
      flaaffy: {
        experience: 1500,
      },
    },
  },
  aipom: {
    species: 'Aipom',
    types: ['normal'],
    dialogues: [
      "This tail here? It works like another hand!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  sunkern: {
    species: 'Sunkern',
    types: ['grass'],
    dialogues: [
      "It doesn't take much for me to grow. Just a little water'll do me fine!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 235,
    evolution: {
      nidoking: {
        item: 'sun_stone',
      },
    },
  },
  gligar: {
    species: 'Gligar',
    types: ['ground', 'flying'],
    dialogues: [
      "I startle my foes, then jab them with my poison stinger!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 60,
    evolution: {
      gliscor: {
        item: 'razor_fang',
        daytime: 'night',
      },
    },
  },
  snubbull: {
    species: 'Snubbull',
    types: ['fairy'],
    dialogues: [
      "When we finish fighting, let's go out and play!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 190,
    femaleChance: 0.75,
    evolution: {
      granbull: {
        experience: 2300,
      },
    },
  },
  stantler: {
    species: 'Stantler',
    types: ['normal'],
    dialogues: [
      "My antlers create a weird space where reality is distorted!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
  },
  wooper: {
    species: 'Wooper',
    types: ['water', 'ground'],
    dialogues: [
      "I might be damp, but I have a cheerful character!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      quagsire: {
        experience: 2000,
      },
    },
  },
  quagsire: {
    species: 'Quagsire',
    types: ['water', 'ground'],
    dialogues: [
      "I'll be careful not to bonk my head while fighting.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 90,
  },
  remoraid: {
    species: 'Remoraid',
    types: ['water'],
    dialogues: [
      "My Water Gun's aim is precisely accurate!",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 190,
    evolution: {
      octillery: {
        experience: 2500,
      },
    },
  },
  octillery: {
    species: 'Octillery',
    types: ['water'],
    dialogues: [
      "My suction cups are impossible to pry off!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
  },
  ledyba: {
    species: 'Ledyba',
    types: ['bug', 'flying'],
    dialogues: [
      "I'm so glad you're on my side!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      ledian: {
        experience: 1800,
      },
    },
  },
  pineco: {
    species: 'Pineco',
    types: ['bug'],
    dialogues: [
      "I just hang around, and the bugs... They just flock to me.",
    ],
    animation: {
      idle: 2,
      sleep: 6,
    },
    catchRate: 190,
    evolution: {
      forretress: {
        experience: 3100,
      },
    },
  },
  teddiursa: {
    species: 'Teddiursa',
    types: ['normal'],
    dialogues: [
      "My paws taste very sweet!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      ursaring: {
        experience: 3000,
      },
    },
  },
  houndour: {
    species: 'Houndour',
    types: ['dark', 'fire'],
    dialogues: [
      "I'm good at running down prey using teamwork.",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      houndoom: {
        experience: 2400,
      },
    },
  },
  miltank: {
    species: 'Miltank',
    types: ['normal'],
    dialogues: [
      "My milk is full of healthy nutrients.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 1,
  },
  shuckle: {
    species: 'Shuckle',
    types: ['bug', 'rock'],
    dialogues: [
      "If the going gets too rough, I'll retreat within my shell!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
  },
  smeargle: {
    species: 'Smeargle',
    types: ['normal'],
    dialogues: [
      "Would you like me to paint? Art is an explosion of passion and talent!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
  },
  sudowoodo: {
    species: 'Sudowoodo',
    types: ['rock'],
    dialogues: [
      "I'm not a liar. I'm just a very good mimic!",
    ],
    animation: {
      idle: 1,
      sleep: 2,
    },
    catchRate: 65,
  },
};
