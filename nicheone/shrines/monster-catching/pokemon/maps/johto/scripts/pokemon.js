const JOHTO_POKEMON = {
  chikorita: {
    species: 'Chikorita',
    types: ['grass'],
    dialogues: [
      "So? Do you like my fragrance?",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      bayleef: {
        experience: 1600,
      },
    },
  },
  bayleef: {
    species: 'Bayleef',
    types: ['grass'],
    dialogues: [
      "Let the fragrance from my neck energize you!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      meganium: {
        experience: 3200,
      },
    },
  },
  meganium: {
    species: 'Meganium',
    types: ['grass'],
    dialogues: [
      "My breath revives wilted flowers and plants!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  cyndaquil: {
    species: 'Cyndaquil',
    types: ['fire'],
    dialogues: [
      "Make me angry and I'll burn you!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      quilava: {
        experience: 1400,
      },
    },
  },
  quilava: {
    species: 'Quilava',
    types: ['fire'],
    dialogues: [
      "I'm on fire, but I don't get burned!",
    ],
    animation: {
      idle: 0,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      typhlosion: {
        experience: 3600,
      },
    },
  },
  typhlosion: {
    species: 'Typhlosion',
    types: ['fire'],
    dialogues: [
      "Anything touches me, it gets burned to a cinder!",
    ],
    animation: {
      idle: 0,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  totodile: {
    species: 'Totodile',
    types: ['water'],
    dialogues: [
      "Can I bite? Can I really bite?",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      croconaw: {
        experience: 1800,
      },
    },
  },
  croconaw: {
    species: 'Croconaw',
    types: ['water'],
    dialogues: [
      "It doesn't matter if I lose my fangs--they grow back in!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      feraligatr: {
        experience: 3000,
      },
    },
  },
  feraligatr: {
    species: 'Feraligatr',
    types: ['water'],
    dialogues: [
      "The strength in my jaws is tops in the world!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  pidgey: {
    species: 'Pidgey',
    types: ['normal', 'flying'],
    dialogues: [
      "I'm not a good fighter, but I'll give you my best!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      pidgeotto: {
        experience: 1800,
      },
    },
  },
  pidgeotto: {
    species: 'Pidgeotto',
    types: ['normal', 'flying'],
    dialogues: [
      "I'll drop foes with my sharp claws!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      pidgeot: {
        experience: 3600,
      },
    },
  },
  pidgeot: {
    species: 'Pidgeot',
    types: ['normal', 'flying'],
    dialogues: [
      "Let my mach-2 speed set the pace!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  spearow: {
    species: 'Spearow',
    types: ['normal', 'flying'],
    dialogues: [
      "I might be small, but I'm quick!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      fearow: {
        experience: 2000,
      },
    },
  },
  fearow: {
    species: 'Fearow',
    types: ['normal', 'flying'],
    dialogues: [
      "I'm proud of these big wings.",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 90,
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
  noctowl: {
    species: 'Noctowl',
    types: ['normal', 'flying'],
    dialogues: [
      "I used my brain to fight!",
    ],
    animation: {
      idle: 16,
      sleep: 2,
    },
    catchRate: 90,
  },
  rattata: {
    species: 'Rattata',
    types: ['normal'],
    dialogues: [
      "I'll gnaw the best I can!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      raticate: {
        experience: 2000,
      },
    },
  },
  raticate: {
    species: 'Raticate',
    types: ['normal'],
    dialogues: [
      "I'll gnaw and gnaw until the foe goes down!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 127,
  },
  sentret: {
    species: 'Sentret',
    types: ['normal'],
    dialogues: [
      "Is it safe? Is it dangerous? All clear!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      raticate: {
        experience: 1500,
      },
    },
  },
  furret: {
    species: 'Furret',
    types: ['normal'],
    dialogues: [
      "My legs are short, but I'm slick and quick!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 90,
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
  caterpie: {
    species: 'Caterpie',
    types: ['bug'],
    dialogues: [
      "I'll eat lots and grow big.",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      metapod: {
        experience: 700,
      },
    },
  },
  metapod: {
    species: 'Metapod',
    types: ['bug'],
    dialogues: [
      "Now is the time to endure.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      butterfree: {
        experience: 1000,
      },
    },
  },
  butterfree: {
    species: 'Butterfree',
    types: ['bug', 'flying'],
    dialogues: [
      "I'll protect you with the wicked toxins in my wings.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  weedle: {
    species: 'Weedle',
    types: ['bug', 'poison'],
    dialogues: [
      "My horn's poisonous.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      kakuna: {
        experience: 700,
      },
    },
  },
  kakuna: {
    species: 'Kakuna',
    types: ['bug', 'poison'],
    dialogues: [
      "I'll use Harden and ride it out.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      beedrill: {
        experience: 1000,
      },
    },
  },
  beedrill: {
    species: 'Beedrill',
    types: ['bug', 'poison'],
    dialogues: [
      "Count on me for speediness!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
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
  ledian: {
    species: 'Ledian',
    types: ['bug', 'flying'],
    dialogues: [
      "I won't lose so long as the stars sparkle and shine in the sky!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 90,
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
  ariados: {
    species: 'Ariados',
    types: ['bug', 'poison'],
    dialogues: [
      "Don't get my head and rear end mixed up!",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 90,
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
  cleffa: {
    species: 'Cleffa',
    types: ['fairy'],
    dialogues: [
      "The stars in the sky are where I came from!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 150,
    femaleChance: 0.75,
    evolution: {
      clefairy: {
        friendship: 50,
      },
    },
  },
  clefairy: {
    species: 'Clefairy',
    types: ['fairy'],
    dialogues: [
      "Clefairy feels a little shy, but Clefairy will fight!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 150,
    femaleChance: 0.75,
    evolution: {
      clefable: {
        item: 'moon_stone',
      },
    },
  },
  clefable: {
    species: 'Clefable',
    types: ['fairy'],
    dialogues: [
      "Fighting is so loud. But I'll do my best!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 25,
    femaleChance: 0.75,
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
  togepi: {
    species: 'Togepi',
    types: ['fairy'],
    dialogues: [
      "I want to make everyone happy!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    femaleChance: 0.125,
    evolution: {
      togetic: {
        friendship: 100,
      },
    },
  },
  togetic: {
    species: 'Togetic',
    types: ['fairy', 'flying'],
    dialogues: [
      "Your compassion becomes your power!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0.125,
    evolution: {
      togekiss: {
        item: 'shiny_stone',
      },
    },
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
  ekans: {
    species: 'Ekans',
    types: ['poison'],
    dialogues: [
      "The poison in my fangs is wicked!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      arbok: {
        experience: 2200,
      },
    },
  },
  arbok: {
    species: 'Arbok',
    types: ['poison'],
    dialogues: [
      "Don't mistake this pattern as my real face!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 90,
  },
  dunsparce: {
    species: 'Dunsparce',
    types: ['normal'],
    dialogues: [
      "Please, don't look at me like that. It makes me very self-conscious.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 190,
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
  flaaffy: {
    species: 'Flaaffy',
    types: ['electric'],
    dialogues: [
      "My body doesn't conduct electricity!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      ampharos: {
        experience: 3000,
      },
    },
  },
  ampharos: {
    species: 'Ampharos',
    types: ['electric'],
    dialogues: [
      "If you get lost, you can use me as a beacon!",
    ],
    animation: {
      idle: 7,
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
  gastly: {
    species: 'Gastly',
    types: ['ghost', 'poison'],
    dialogues: [
      "Peeeuuw! Do I smell gas?",
    ],
    animation: {
      idle: 6,
      sleep: 8,
    },
    catchRate: 190,
    evolution: {
      haunter: {
        experience: 2500,
      },
    },
  },
  haunter: {
    species: 'Haunter',
    types: ['ghost', 'poison'],
    dialogues: [
      "There is nothing that can impede me!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 90,
    evolution: {
      gengar: {
        missions: 1,
      },
    },
  },
  gengar: {
    species: 'Gengar',
    types: ['ghost', 'poison'],
    dialogues: [
      "My red eyes aren't from lack of sleep!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
  },
  unown_a: {
    species: 'Unown A',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
    catchRate: 225,
  },
  unown_b: {
    species: 'Unown B',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_c: {
    species: 'Unown C',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_d: {
    species: 'Unown D',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_e: {
    species: 'Unown E',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_f: {
    species: 'Unown F',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_g: {
    species: 'Unown G',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_h: {
    species: 'Unown H',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_i: {
    species: 'Unown I',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_j: {
    species: 'Unown J',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_k: {
    species: 'Unown K',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_l: {
    species: 'Unown L',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_m: {
    species: 'Unown M',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_n: {
    species: 'Unown N',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_o: {
    species: 'Unown O',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_p: {
    species: 'Unown P',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_q: {
    species: 'Unown Q',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_r: {
    species: 'Unown R',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_s: {
    species: 'Unown S',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_t: {
    species: 'Unown T',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_u: {
    species: 'Unown U',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_v: {
    species: 'Unown V',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_w: {
    species: 'Unown W',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_x: {
    species: 'Unown X',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_y: {
    species: 'Unown Y',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_z: {
    species: 'Unown Z',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_em: {
    species: 'Unown !',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  unown_qm: {
    species: 'Unown ?',
    types: ['psychic'],
    dialogues: [
      "What am I, you ask?",
    ],
    animation: {
      idle: 4,
      sleep: 4,
    },
    catchRate: 225,
    isGenderNeutral: true,
  },
  onix: {
    species: 'Onix',
    types: ['rock', 'ground'],
    dialogues: [
      "I tell you, I'm better under the ground!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      steelix: {
        item: 'metal_coat',
        missions: 1,
      },
    },
  },
  steelix: {
    species: 'Steelix',
    types: ['steel', 'ground'],
    dialogues: [
      "This body is harder than diamond!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 25,
  },
  bellsprout: {
    species: 'Bellsprout',
    types: ['grass', 'poison'],
    dialogues: [
      "Bugs are my favorite things to eat.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      weepinbell: {
        experience: 2100,
      },
    },
  },
  weepinbell: {
    species: 'Weepinbell',
    types: ['grass', 'poison'],
    dialogues: [
      "I can melt anything with the fluid in my mouth!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 120,
    evolution: {
      victreebel: {
        item: 'leaf_stone',
      },
    },
  },
  victreebel: {
    species: 'Victreebel',
    types: ['grass', 'poison'],
    dialogues: [
      "Nothing gets out of my mouth alive!",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 45,
  },
  hoppip: {
    species: 'Hoppip',
    types: ['grass', 'flying'],
    dialogues: [
      "All I do is get blown by the wind♪~",
    ],
    animation: {
      idle: 15,
      sleep: 6,
    },
    catchRate: 120,
    evolution: {
      skiploom: {
        experience: 1800,
      },
    },
  },
  skiploom: {
    species: 'Skiploom',
    types: ['grass', 'flying'],
    dialogues: [
      "It feels fabulous to float in the sky!",
    ],
    animation: {
      idle: 2,
      sleep: 6,
    },
    catchRate: 45,
    evolution: {
      jumpluff: {
        experience: 2700,
      },
    },
  },
  jumpluff: {
    species: 'Jumpluff',
    types: ['grass', 'flying'],
    dialogues: [
      "It's simply sublime to ride the winds on journeys to wherever!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
  },
  paras: {
    species: 'Paras',
    types: ['bug', 'grass'],
    dialogues: [
      "The mushrooms on my back are my friends!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      parasect: {
        experience: 2400,
      },
    },
  },
  parasect: {
    species: 'Parasect',
    types: ['bug', 'grass'],
    dialogues: [
      "The poison I leak from my back can also be used as medicine!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 75,
  },
  poliwag: {
    species: 'Poliwag',
    types: ['water'],
    dialogues: [
      "It's easier for me in the water!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      poliwhirl: {
        experience: 2500,
      },
    },
  },
  poliwhirl: {
    species: 'Poliwhirl',
    types: ['water'],
    dialogues: [
      "Ground or water, I'm good for both!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 120,
    evolution: {
      poliwrath: {
        item: 'water_stone',
      },
      politoed: {
        item: 'kings_rock',
        missions: 1,
      },
    },
  },
  poliwrath: {
    species: 'Poliwrath',
    types: ['water', 'fighting'],
    dialogues: [
      "My swimming is world class!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  politoed: {
    species: 'Politoed',
    types: ['water'],
    dialogues: [
      "I like to sing in a big chorus for a good time♪~",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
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
  slowpoke: {
    species: 'Slowpoke',
    types: ['water', 'psychic'],
    dialogues: [
      "...? ...?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      slowbro: {
        experience: 3700,
      },
      slowking: {
        item: 'kings_rock',
        missions: 1,
      },
    },
  },
  slowbro: {
    species: 'Slowbro',
    types: ['water', 'psychic'],
    dialogues: [
      "......? ......?",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
  },
  slowking: {
    species: 'Slowking',
    types: ['water', 'psychic'],
    dialogues: [
      "Empty your mind of anxiety, and solutions will come to you.",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 70,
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
  drowzee: {
    species: 'Drowzee',
    types: ['psychic'],
    dialogues: [
      "\"You are powerful!\" Did my hypnotism work?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      hypno: {
        experience: 2600,
      },
    },
  },
  hypno: {
    species: 'Hypno',
    types: ['psychic'],
    dialogues: [
      "\"You are invincible!\" Did my hypnotism work its magic?",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 75,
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
  ditto: {
    species: 'Ditto',
    types: ['normal'],
    dialogues: [
      "Who should I copy next?",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 35,
    isGenderNeutral: true,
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
  forretress: {
    species: 'Forretress',
    types: ['bug', 'steel'],
    dialogues: [
      "What goes on inside my shell is a secret!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 75,
  },
  nidoran_f: {
    species: 'Nidoran♀',
    types: ['poison'],
    dialogues: [
      "I'm small but I'm tough!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 235,
    femaleChance: 1,
    evolution: {
      nidorina: {
        experience: 1600,
      },
    },
  },
  nidorina: {
    species: 'Nidorina',
    types: ['poison'],
    dialogues: [
      "I'll bite with my pointed fangs!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 120,
    femaleChance: 1,
    evolution: {
      nidoqueen: {
        item: 'moon_stone',
      },
    },
  },
  nidoqueen: {
    species: 'Nidoqueen',
    types: ['poison', 'ground'],
    dialogues: [
      "Don't you underestimate me because I'm female!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 1,
  },
  nidoran_m: {
    species: 'Nidoran♂',
    types: ['poison'],
    dialogues: [
      "Don't laugh at my poisonous spikes!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 235,
    femaleChance: 0,
    evolution: {
      nidorino: {
        experience: 1600,
      },
    },
  },
  nidorino: {
    species: 'Nidorino',
    types: ['poison'],
    dialogues: [
      "One jab of my poison spikes will do it!",
    ],
    animation: {
      idle: 10,
      sleep: 2,
    },
    catchRate: 120,
    femaleChance: 0,
    evolution: {
      nidoking: {
        item: 'moon_stone',
      },
    },
  },
  nidoking: {
    species: 'Nidoking',
    types: ['poison', 'ground'],
    dialogues: [
      "I'm the male among males!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
  },
  yanma: {
    species: 'Yanma',
    types: ['bug', 'flying'],
    dialogues: [
      "Front, sides, and to the back--there's nothing my eyes don't see.",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 75,
  },
  yanmega: {
    species: 'Yanmega',
    types: ['bug', 'flying'],
    dialogues: [
      "Buzz! What? I'm too noisy? Sorry...",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 30,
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
  sunflora: {
    species: 'Sunflora',
    types: ['grass'],
    dialogues: [
      "The sun is my source of energy.",
    ],
    animation: {
      idle: 16,
      sleep: 2,
    },
    catchRate: 120,
  },
  exeggcute: {
    species: 'Exeggcute',
    types: ['grass', 'psychic'],
    dialogues: [
      "Don't make fun of us because we look like eggs!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 90,
    evolution: {
      exeggutor: {
        item: 'leaf_stone',
      },
    },
  },
  exeggutor: {
    species: 'Exeggutor',
    types: ['grass', 'psychic'],
    dialogues: [
      "Let's go get 'em! I agree! I agree, too!",
    ],
    animation: {
      idle: 4,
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
  venonat: {
    species: 'Venonat',
    types: ['bug', 'poison'],
    dialogues: [
      "The beams from my eyes make it safe in darkness!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      venomoth: {
        experience: 3100,
      },
    },
  },
  venomoth: {
    species: 'Venomoth',
    types: ['bug', 'poison'],
    dialogues: [
      "I'll dump venomous powder on foes with every flap of my wings!",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 75,
  },
  scyther: {
    species: 'Scyther',
    types: ['bug', 'flying'],
    dialogues: [
      "My scythes are honed to ultimate sharpness!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      scizor: {
        item: 'metal_coat',
        missions: 1,
      },
    },
  },
  scizor: {
    species: 'Scizor',
    types: ['bug', 'steel'],
    dialogues: [
      "I can't fly, but I have power to spare!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 25,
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
  ambipom: {
    species: 'Ambipom',
    types: ['normal'],
    dialogues: [
      "I can manipulate anything with my tail. I have no use for my hands. Is that bad?",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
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
  granbull: {
    species: 'Granbull',
    types: ['fairy'],
    dialogues: [
      "I'm a little scared, but... I'll do my best to bite!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0.75,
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
  growlithe: {
    species: 'Growlithe',
    types: ['fire'],
    dialogues: [
      "I'll protect my master!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 190,
    femaleChance: 0.25,
    evolution: {
      arcanine: {
        item: 'fire_stone',
      },
    },
  },
  arcanine: {
    species: 'Arcanine',
    types: ['fire'],
    dialogues: [
      "No one can keep up with my speed!",
    ],
    animation: {
      idle: 1,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0.25,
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
  diglett: {
    species: 'Diglett',
    types: ['ground'],
    dialogues: [
      "Please don't whack me on the head!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      dugtrio: {
        experience: 2600,
      },
    },
  },
  dugtrio: {
    species: 'Dugtrio',
    types: ['ground'],
    dialogues: [
      "We three are as one!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 50,
  },
  mankey: {
    species: 'Mankey',
    types: ['fighting'],
    dialogues: [
      "They call me the offspring of a fighting spirit!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      primeape: {
        experience: 2800,
      },
    },
  },
  primeape: {
    species: 'Primeape',
    types: ['fighting'],
    dialogues: [
      "I'll chase you to the ends of the world!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 75,
  },
  meowth: {
    species: 'Meowth',
    types: ['normal'],
    dialogues: [
      "Round things... I adore them, meow!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 255,
    evolution: {
      persian: {
        experience: 2800,
      },
    },
  },
  persian: {
    species: 'Persian',
    types: ['normal'],
    dialogues: [
      "If my tail's up, it means I'm furious!",
    ],
    animation: {
      idle: 1,
      sleep: 2,
    },
    catchRate: 90,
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
  tyrogue: {
    species: 'Tyrogue',
    types: ['fighting'],
    dialogues: [
      "It doesn't matter how often I lose, I don't give up!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 75,
    femaleChance: 0,
  },
  hitmonlee: {
    species: 'Hitmonlee',
    types: ['fighting'],
    dialogues: [
      "I'll KO the bad guys with my blindingly fast high kicks!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
  },
  hitmonchan: {
    species: 'Hitmonchan',
    types: ['fighting'],
    dialogues: [
      "I'll dance around and stun you with my moves!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
  },
  hitmontop: {
    species: 'Hitmontop',
    types: ['fighting'],
    dialogues: [
      "I'll KO foes by the ton with my awesome kicks!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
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
  tauros: {
    species: 'Tauros',
    types: ['normal'],
    dialogues: [
      "Don't show me anything red!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0,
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
  magby: {
    species: 'Magby',
    types: ['fire'],
    dialogues: [
      "Be careful! I dribble fire from my nose and mouth.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.25,
    evolution: {
      magmar: {
        experience: 3000,
      },
    },
  },
  magmar: {
    species: 'Magmar',
    types: ['fire'],
    dialogues: [
      "My body's real hot! Don't get burned!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.25,
    evolution: {
      magmortar: {
        item: 'magmarizer',
        missions: 1,
      },
    },
  },
  smoochum: {
    species: 'Smoochum',
    types: ['ice', 'psychic'],
    dialogues: [
      "I can tell if you're weak or strong--all it takes is just a little kiss!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 1,
    evolution: {
      jynx: {
        experience: 3000,
      },
    },
  },
  jynx: {
    species: 'Jynx',
    types: ['ice', 'psychic'],
    dialogues: [
      "∞✕◯@#*~♪∞✕◯@#*~♪",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 1,
  },
  elekid: {
    species: 'Elekid',
    types: ['electric'],
    dialogues: [
      "I wave my arms in circles to loose electric attacks!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.25,
    evolution: {
      electabuzz: {
        experience: 3000,
      },
    },
  },
  electabuzz: {
    species: 'Electabuzz',
    types: ['electric'],
    dialogues: [
      "All I need is electricity! Nothing else!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.25,
    evolution: {
      electivire: {
        item: 'electirizer',
        missions: 1,
      },
    },
  },
  "mr._mime": {
    species: 'Mr. Mime',
    types: ['psychic', 'fairy'],
    dialogues: [
      "Believe it or not, but I am an artist!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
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
  farfetchd: {
    species: "Farfetch'd",
    types: ['normal', 'flying'],
    dialogues: [
      "This stalk I bear... It's not just for looks.",
    ],
    animation: {
      idle: 4,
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
  qwilfish: {
    species: 'Qwilfish',
    types: ['water', 'poison'],
    dialogues: [
      "Oh, you have to stay back! You might get stuck with a poison quill!",
    ],
    animation: {
      idle: 7,
      sleep: 6,
    },
    catchRate: 45,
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
  krabby: {
    species: 'Krabby',
    types: ['water'],
    dialogues: [
      "I'll be snipping, snipping with these snippers, yeah!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 225,
    evolution: {
      kingler: {
        experience: 2800,
      },
    },
  },
  kingler: {
    species: 'Kingler',
    types: ['water'],
    dialogues: [
      "These pincers pack 10,000 horsepower!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 60,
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
  shellder: {
    species: 'Shellder',
    types: ['water'],
    dialogues: [
      "My shell is harder than any diamond!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 190,
    evolution: {
      cloyster: {
        item: 'water_stone',
      },
    },
  },
  cloyster: {
    species: 'Cloyster',
    types: ['water', 'ice'],
    dialogues: [
      "My shell can't be broken no matter what attack is thrown!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 60,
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
  seel: {
    species: 'Seel',
    types: ['water'],
    dialogues: [
      "I'm strong against the cold, actually!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      dewgong: {
        experience: 3400,
      },
    },
  },
  dewgong: {
    species: 'Dewgong',
    types: ['water', 'ice'],
    dialogues: [
      "The colder it gets, the stronger I become!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 75,
  },
  lickitung: {
    species: 'Lickitung',
    types: ['normal'],
    dialogues: [
      "Are you sweet? Spicy? Salty?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  lickilicky: {
    species: 'Lickilicky',
    types: ['normal'],
    dialogues: [
      "Can I lick your food? No? Why not? *sigh*",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 30,
  },
  tangela: {
    species: 'Tangela',
    types: ['grass'],
    dialogues: [
      "Careful. You don't want to get tangled up in my vines.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  tangrowth: {
    species: 'Tangrowth',
    types: ['grass'],
    dialogues: [
      "They say I should trim my vines. But then the tangles won't be free to grow!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 30,
  },
  eevee: {
    species: 'Eevee',
    types: ['normal'],
    dialogues: [
      "Want to take a chance on my evolution?",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      vaporeon: {
        item: 'water_stone',
      },
      jolteon: {
        item: 'thunder_stone',
      },
      flareon: {
        item: 'fire_stone',
      },
      espeon: {
        friendship: 100,
        daytime: 'day',
      },
      umbreon: {
        friendship: 100,
        daytime: 'night',
      },
    },
  },
  vaporeon: {
    species: 'Vaporeon',
    types: ['water'],
    dialogues: [
      "My body's made of water!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  jolteon: {
    species: 'Jolteon',
    types: ['electric'],
    dialogues: [
      "I turn negative ions into electricity!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  flareon: {
    species: 'Flareon',
    types: ['fire'],
    dialogues: [
      "I breathe 3,000-degree flames!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  espeon: {
    species: 'Espeon',
    types: ['psychic'],
    dialogues: [
      "I sense the movements of foes from the flow of air!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  umbreon: {
    species: 'Umbreon',
    types: ['dark'],
    dialogues: [
      "I can take foes down using poison!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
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
  delibird: {
    species: 'Delibird',
    types: ['ice', 'flying'],
    dialogues: [
      "If you need anything delivered, I'm at your service!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  swinub: {
    species: 'Swinub',
    types: ['ice', 'ground'],
    dialogues: [
      "Mmm... I smell something nice... It fills me with happiness!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 225,
    evolution: {
      piloswine: {
        experience: 3300,
      },
    },
  },
  piloswine: {
    species: 'Piloswine',
    types: ['ice', 'ground'],
    dialogues: [
      "Is there an enemy in front? I can't see what lies ahead of me...",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 75,
  },
  mamoswine: {
    species: 'Mamoswine',
    types: ['ice', 'ground'],
    dialogues: [
      "If you stay still, your body will freeze to the core. You should keep moving.",
    ],
    animation: {
      idle: 9,
      sleep: 2,
    },
    catchRate: 50,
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
  ursaring: {
    species: 'Ursaring',
    types: ['normal'],
    dialogues: [
      "Is that food I smell? Maybe not.",
    ],
    animation: {
      idle: 14,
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
  mantine: {
    species: 'Mantine',
    types: ['water', 'flying'],
    dialogues: [
      "I don't let little things bother me.",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 25,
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
  ponyta: {
    species: 'Ponyta',
    types: ['fire'],
    dialogues: [
      "My hooves are harder than diamond!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      rapidash: {
        experience: 4000,
      },
    },
  },
  rapidash: {
    species: 'Rapidash',
    types: ['fire'],
    dialogues: [
      "If I gallop flat out, I can outrun a bullet train!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 60,
  },
  cubone: {
    species: 'Cubone',
    types: ['ground'],
    dialogues: [
      "I feel lonesome, but I'll work hard for my mother's sake!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 190,
    evolution: {
      marowak: {
        experience: 2800,
      },
    },
  },
  marowak: {
    species: 'Marowak',
    types: ['ground'],
    dialogues: [
      "This bone flies like a boomerang!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 75,
  },
  kangaskhan: {
    species: 'Kangaskhan',
    types: ['normal'],
    dialogues: [
      "A mother protecting her child is one ferocious beast!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 1,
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
  murkrow: {
    species: 'Murkrow',
    types: ['dark', 'flying'],
    dialogues: [
      "Don't blame me if you get lost in dungeons!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 30,
    evolution: {
      honchkrow: {
        item: 'dusk_stone',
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
  houndoom: {
    species: 'Houndoom',
    types: ['dark', 'fire'],
    dialogues: [
      "My Howl leaves foes shaking with fear!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 45,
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
  sneasel: {
    species: 'Sneasel',
    types: ['dark', 'ice'],
    dialogues: [
      "Never let your guard down. That's for your own benefit.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 60,
  },
  misdreavus: {
    species: 'Misdreavus',
    types: ['ghost'],
    dialogues: [
      "Would you like me to pull on your hair?",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 45,
    evolution: {
      mismagius: {
        item: 'dusk_stone',
      },
    },
  },
  porygon: {
    species: 'Porygon',
    types: ['normal'],
    dialogues: [
      "THERE IS NOTHING THAT SCIENCE CANNOT ACHIEVE.",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
    evolution: {
      porygon2: {
        item: 'upgrade',
        missions: 1,
      },
    },
  },
  porygon2: {
    species: 'Porygon2',
    types: ['normal'],
    dialogues: [
      "I can perform actions beyond my programmed parameters.",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
    evolution: {
      'porygon-z': {
        item: 'dubious_disc',
        missions: 1,
      },
    },
  },
  chansey: {
    species: 'Chansey',
    types: ['normal'],
    dialogues: [
      "What is happiness? Can you tell me? Can you tell me?",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 30,
    femaleChance: 1,
    evolution: {
      blissey: {
        friendship: 50,
      },
    },
  },
  blissey: {
    species: 'Blissey',
    types: ['normal'],
    dialogues: [
      "I don't like to fight... Everyone's really kindhearted...",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 30,
    femaleChance: 1,
  },
  lapras: {
    species: 'Lapras',
    types: ['water', 'ice'],
    dialogues: [
      "The shell on my back is the ultimate in ride comfort!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  omanyte: {
    species: 'Omanyte',
    types: ['rock', 'water'],
    dialogues: [
      "In the distant past, the seas were amazingly pure.",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      omastar: {
        experience: 4000,
      },
    },
  },
  omastar: {
    species: 'Omastar',
    types: ['rock', 'water'],
    dialogues: [
      "There's no getting away from my tentacles' embrace!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  kabuto: {
    species: 'Kabuto',
    types: ['rock', 'water'],
    dialogues: [
      "I can't keep up with the latest fashions, but I'll do my best!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      kabutops: {
        experience: 4000,
      },
    },
  },
  kabutops: {
    species: 'Kabutops',
    types: ['rock', 'water'],
    dialogues: [
      "I'm thirsty... Find me some prey!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  aerodactyl: {
    species: 'Aerodactyl',
    types: ['rock', 'flying'],
    dialogues: [
      "It isn't just birds that can fly!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  snorlax: {
    species: 'Snorlax',
    types: ['normal'],
    dialogues: [
      "I eat, I eat, and I still want to eat!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 25,
    femaleChance: 0.125,
  },
  bulbasaur: {
    species: 'Bulbasaur',
    types: ['grass', 'poison'],
    dialogues: [
      "I'm going to make a big flower bloom!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      ivysaur: {
        experience: 1600,
      },
    },
    credits: {
      0: { author: 'Audino', url: 'https://github.com/audinowho' },
      1: { author: 'Gust', url: 'https://twitter.com/Estelaris__' },
    },
  },
  ivysaur: {
    species: 'Ivysaur',
    types: ['grass', 'poison'],
    dialogues: [
      "My big flower is ready to bloom!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      venusaur: {
        experience: 3600,
      },
    },
    credits: {
      0: { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' },
      1: { author: 'Gust', url: 'https://twitter.com/Estelaris__' },
    },
  },
  venusaur: {
    species: 'Venusaur',
    types: ['grass', 'poison'],
    dialogues: [
      "My flower's in bloom! Let me handle things!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    credits: {
      0: { author: 'CHUNSOFT', url: 'https://www.spike-chunsoft.com/' },
      1: { author: 'Gã€œ', url: 'https://bsky.app/profile/justtr4sh.pmd.social' },
    },
  },
  charmander: {
    species: 'Charmander',
    types: ['fire'],
    dialogues: [
      "My flame's small, but I'll do my best!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      charmeleon: {
        experience: 1600,
      },
    },
  },
  charmeleon: {
    species: 'Charmeleon',
    types: ['fire'],
    dialogues: [
      "I'll KO foes with my burning tail!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      charizard: {
        experience: 3600,
      },
    },
  },
  charizard: {
    species: 'Charizard',
    types: ['fire', 'flying'],
    dialogues: [
      "Leave it to me! I'll raze everything!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  squirtle: {
    species: 'Squirtle',
    types: ['water'],
    dialogues: [
      "I'll knock them out with my Water Gun!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      wartortle: {
        experience: 1600,
      },
    },
  },
  wartortle: {
    species: 'Wartortle',
    types: ['water'],
    dialogues: [
      "Did you know? I live a long time.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
    evolution: {
      blastoise: {
        experience: 3600,
      },
    },
  },
  blastoise: {
    species: 'Blastoise',
    types: ['water'],
    dialogues: [
      "This thick shell isn't just for show!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 45,
    femaleChance: 0.125,
  },
  articuno: {
    species: 'Articuno',
    types: ['ice', 'flying'],
    dialogues: [
      "I represent the power of ice! I always fight at full power!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  zapdos: {
    species: 'Zapdos',
    types: ['electric', 'flying'],
    dialogues: [
      "I represent the power of lightning!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  moltres: {
    species: 'Moltres',
    types: ['fire', 'flying'],
    dialogues: [
      "I represent the power of fire! My fire can never be extinguished!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  raikou: {
    species: 'Raikou',
    types: ['electric'],
    dialogues: [
      "I am the thunderbolt that races through the fields!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  entei: {
    species: 'Entei',
    types: ['fire'],
    dialogues: [
      "Let volcanoes lend me the power to strike down foes!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  suicune: {
    species: 'Suicune',
    types: ['water'],
    dialogues: [
      "Let us go! The north wind will be our ally!",
    ],
    animation: {
      idle: 14,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  dratini: {
    species: 'Dratini',
    types: ['dragon'],
    dialogues: [
      "I might be small, but I'm still a Pokémon of legend!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      dragonair: {
        experience: 3000,
      },
    },
  },
  dragonair: {
    species: 'Dragonair',
    types: ['dragon'],
    dialogues: [
      "The sea and the sky... Both are my allies!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      dragonite: {
        experience: 5500,
      },
    },
  },
  dragonite: {
    species: 'Dragonite',
    types: ['dragon', 'flying'],
    dialogues: [
      "I fly, but I'm still considered a guardian of the sea.",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
    catchRate: 45,
  },
  larvitar: {
    species: 'Larvitar',
    types: ['rock', 'ground'],
    dialogues: [
      "I'd like to chow down on a mountain!",
    ],
    animation: {
      idle: 12,
      sleep: 2,
    },
    catchRate: 45,
    evolution: {
      pupitar: {
        experience: 3000,
      },
    },
  },
  pupitar: {
    species: 'Pupitar',
    types: ['rock', 'ground'],
    dialogues: [
      "I'm in a pupal stage, but I can jump around. No problem!",
    ],
    animation: {
      idle: 8,
      sleep: 6,
    },
    catchRate: 45,
    evolution: {
      tyranitar: {
        experience: 5500,
      },
    },
  },
  tyranitar: {
    species: 'Tyranitar',
    types: ['rock', 'dark'],
    dialogues: [
      "Let us fight! For our victory!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    catchRate: 45,
  },
  lugia: {
    species: 'Lugia',
    types: ['psychic', 'flying'],
    dialogues: [
      "My power is with you!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  "ho-oh": {
    species: 'Ho-Oh',
    types: ['fire', 'flying'],
    dialogues: [
      "A vivid rainbow gives me protection!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  mewtwo: {
    species: 'Mewtwo',
    types: ['psychic'],
    dialogues: [
      "I long to demonstrate my power to the world!",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
    catchRate: 3,
    isGenderNeutral: true,
  },
  mew: {
    species: 'Mew',
    types: ['psychic'],
    dialogues: [
      "It makes me happy being with you!",
    ],
    animation: {
      idle: 4,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
  },
  celebi: {
    species: 'Celebi',
    types: ['psychic', 'grass'],
    dialogues: [
      "I traveled through time to be with you!",
    ],
    animation: {
      idle: 6,
      sleep: 6,
    },
    catchRate: 45,
    isGenderNeutral: true,
  },
};
