const POKEMON = {
  ...KANTO_POKEMON,
  ...JOHTO_POKEMON,
  ...HOENN_POKEMON,
  // TODO: these will go in their respective regions once they exist
  honchkrow: {
    species: 'Honchkrow',
    types: ['dark', 'flying'],
    dialogues: [
      "My name is Honchkrow! I'm the head honcho of all the Murkrow!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
  },
  riolu: {
    species: 'Riolu',
    types: ['fighting'],
    dialogues: [
      "Feel and follow aura when lost.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    evolution: {
      lucario: {
        friendship: 100,
        daytime: 'day',
      },
    },
  },
  lucario: {
    species: 'Lucario',
    types: ['fighting', 'steel'],
    dialogues: [
      "Whatever the situation, aura will show you the way!",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
  },
  mismagius: {
    species: 'Mismagius',
    types: ['ghost'],
    dialogues: [
      "Can I chant incantations? They may sound strange, but they'll make everyone happy! ♪",
    ],
    animation: {
      idle: 8,
      sleep: 8,
    },
  },
  bonsly: {
    species: 'Bonsly',
    types: ['rock'],
    dialogues: [
      "I'm not crying! I'm only discharging excess fluid!",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
  },
  "mime_jr.": {
    species: 'Mime Jr.',
    types: ['psychic', 'fairy'],
    dialogues: [
      "I love copycatting! Let me sing songs! The first one that I'll sing is called...",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
  },
  happiny: {
    species: 'Happiny',
    types: ['normal'],
    dialogues: [
      "I really like things that are round and white! ♪ I just get so drawn to them! ♪",
    ],
    animation: {
      idle: 5,
      sleep: 2,
    },
    evolution: {
      chansey: {
        item: 'oval_stone',
        daytime: 'day',
      },
    },
  },
  munchlax: {
    species: 'Munchlax',
    types: ['normal'],
    dialogues: [
      "Munchlax is hungry... Do you have anything to eat?",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
    evolution: {
      snorlax: {
        friendship: 100,
      },
    },
  },
  mantyke: {
    species: 'Mantyke',
    types: ['water', 'flying'],
    dialogues: [
      "What? Why does the pattern on my back look like a face? Yikes!",
    ],
    animation: {
      idle: 7,
      sleep: 8,
    },
    evolution: {
      mantine: {
        helper: 'remoraid',
      },
    },
  },
  weavile: {
    species: 'Weavile',
    types: ['dark', 'ice'],
    dialogues: [
      "My claws come out when I meet resistance!",
    ],
    animation: {
      idle: 2,
      sleep: 2,
    },
  },
  magmortar: {
    species: 'Magmortar',
    types: ['fire'],
    dialogues: [
      "I'm Magmortar! I serve Entei! Morrtaar!",
    ],
    animation: {
      idle: 3,
      sleep: 2,
    },
  },
  electivire: {
    species: 'Electivire',
    types: ['electric'],
    dialogues: [
      "Linking moves? Oh yeah! I remember doing that! Gahaha!",
    ],
    animation: {
      idle: 7,
      sleep: 2,
    },
  },
  togekiss: {
    species: 'Togekiss',
    types: ['fairy', 'flying'],
    dialogues: [
      "Kiss! Kiss! Togekiss! What do I need to do to get a kiss?",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
  },
  leafeon: {
    species: 'Leafeon',
    types: ['grass'],
    dialogues: [
      "I can clean the air by using photosynthesis! Ecology conscious, aren't I?",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
  },
  glaceon: {
    species: 'Glaceon',
    types: ['ice'],
    dialogues: [
      "I can freeze the air around me. No, I don't mean that I freeze others out.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
  },
  sylveon: {
    species: 'Sylveon',
    types: ['fairy'],
    dialogues: [
      "If anyone's about to have a fight, you need to come get me so I can stop them.",
    ],
    animation: {
      idle: 8,
      sleep: 2,
    },
  },
  gliscor: {
    species: 'Gliscor',
    types: ['ground', 'flying'],
    dialogues: [
      "I want to glide around the planet on the wind!",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
  },
  "porygon-z": {
    species: 'Porygon-Z',
    types: ['normal'],
    dialogues: [
      "It seems a program added to me has some problems... Can someone fix it for me?",
    ],
    animation: {
      idle: 16,
      sleep: 2,
    },
  },
  leavanny: {
    species: 'Leavanny',
    types: ['bug', 'grass'],
    dialogues: [
      "It's getting cold. Let me sew a blanket for you, dear.",
    ],
    animation: {
      idle: 6,
      sleep: 2,
    },
  },
  lilligant: {
    species: 'Leavanny',
    types: ['grass'],
    dialogues: [
      "If you take good care of yourself, you too will bloom into a beatiful flower.",
    ],
    animation: {
      idle: 4,
      sleep: 2,
    },
  },
};
