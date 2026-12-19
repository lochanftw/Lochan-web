const DARK_POKEMON = {
  houndoom: {
    species: 'Houndoom',
    types: ['dark', 'fire'],
    ribbons: ['cool'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "If you are burned by the flames it shoots from its mouth, the pain will never go away.",
      silver: "Upon hearing its eerie howls, other Pokémon get the shivers and head straight back to their nests.",
      crystal: "The pungent-smelling flame that shoots from its mouth results from toxins burning in its body.",
      ruby: "In a Houndoom pack, the one with its horns raked sharply towards the back serves a leadership role. These Pokémon choose their leader by fighting amongst themselves.",
      firered: "Upon hearing its eerie howls, other Pokémon get the shivers and head straight back to their nests.",
      diamond: "Long ago, people imagined its eerie howls to be the call of the grim reaper.",
      heartgold: "If you are burned by the flames it shoots from its mouth, the pain will never go away.",
      black: "The flames it breathes when angry contain toxins. If they cause a burn, it will hurt forever.",
      x: "Long ago, people imagined its eerie howls to be the call of the grim reaper.",
      alphasapphire: "In a Houndoom pack, the one with its horns raked sharply toward the back serves a leadership role. These Pokémon choose their leader by fighting among themselves.",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "Long ago, people imagined its eerie howls to be the call of the grim reaper.",
      violet: "Upon hearing its eerie howls, other Pokémon get the shivers and head straight back to their nests.",
    },
    opinion: [
      "As someone who's scared of fire, the Gold Pokédex entry sounds horrifying to me. But the design looks too good not to like it. I don't think I've ever had one on my team, which is a shame."
    ],
    credits: [{ author: 'baronessfaron', url: '' }, { author: 'Cloudy', url: 'https://twitter.com/cloudyskys17695' }, { author: 'Emboarger', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "...You've got nerve walking into my territory. Good. I hate cowards more than intruders.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You can stay... but don't make me put you in your place.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I often howl at the moon. Sometimes it's to communicate with my kin. Other times... I just enjoy terrifying everyone around me.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Strength isn't about barking the loudest. It's about making sure nobody dares bark back.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Respect has to be earned. Fear is much quicker.",
        ],
      },
      {
        type: 'info',
        roll: [
          "People say the pain from my burns never truly goes away. Sounds like a useful reminder.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 14,
        width: 40,
        height: 64,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 32,
        cooldown: 4,
      },
    },
  },
  umbreon: {
    species: 'Umbreon',
    types: ['dark'],
    ribbons: ['cool', 'beauty'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "When agitated, this Pokémon protects itself by spraying poisonous sweat from its pores.",
      silver: "When darkness falls, the rings on the body begin to glow, striking fear in the hearts of anyone nearby.",
      crystal: "On the night of a full moon, or when it gets excited, the ring patterns on its body glow yellow.",
      ruby: "Umbreon evolved as a result of exposure to the moon's waves. It hides silently in darkness and waits for its foes to make a move. The rings on its body glow when it leaps to attack.",
      firered: "When darkness falls, the rings on its body begin to glow, striking fear in the hearts of anyone nearby.",
      diamond: "The light of the moon changed Eevee's genetic structure. It lurks in darkness for prey.",
      heartgold: "When agitated, this Pokémon protects itself by spraying poisonous sweat from its pores.",
      black: "When exposed to the moon's aura, the rings on its body glow faintly and it gains a mysterious power.",
      x: "The light of the moon changed Eevee's genetic structure. It lurks in darkness for prey.",
      alphasapphire: "Umbreon evolved as a result of exposure to the moon's waves. It hides silently in darkness and waits for its foes to make a move. The rings on its body glow when it leaps to attack.",
      moon: "With its black fur, it blends into the darkness. It bides its time, and when prey appears, this Pokémon goes for its throat, and then eats it.",
      letsgoeevee: "When this Pokémon becomes angry, its pores secrete a poisonous sweat, which it sprays at its opponent's eyes.",
      sword: "",
      brilliantdiamond: "The light of the moon changed Eevee's genetic structure. It lurks in the darkness, waiting for prey.",
      violet: "When darkness falls, the rings on the body begin to glow, striking fear in the hearts of anyone nearby.",
    },
    opinion: [
      "The first time I tried to get Umbreon, I got Espeon by accident and kept it on my team instead. I don't think I ever tried to have an Umbreon join my team after that first attempt, but I really like its design.",
      "Its rings and the way they glow at night are a nice touch, while Umbreon's shape is rather graceful.",
    ],
    credits: [{ author: 'Morei', url: 'https://bsky.app/profile/murpia57.bsky.social' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh... hello. I didn't notice you there. Feel free to stay. It's a peaceful night tonight.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Night isn't lonely. It's simply quieter.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Eclipses have always fascinated me. They remind me of the glow of my rings. Do you see the resemblance?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I was going to say the moon looks beautiful tonight... but doesn't it always?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Silence doesn't bother me. Quite the opposite, actually.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The moon always looks different... even when it doesn't seem to.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 14,
        width: 24,
        height: 48,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 32,
        cooldown: 4,
      },
    },
  },
  absol: {
    species: 'Absol',
    types: ['dark'],
    ribbons: ['cool', 'beauty'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Every time Absol appears before people, it is followed by a disaster such as an earthquake or a tidal wave. As a result, it came to be known as the disaster Pokémon.",
      firered: "It appears when it senses an impending natural disaster. As a result, it was mistaken as a doom-bringer.",
      diamond: "It senses coming disasters and appears before people only to warn them of impending danger.",
      heartgold: "It has the ability to foretell natural disasters. Its life span is over a hundred years.",
      black: "Rumored to sense disasters with its horn, it became a target. It fled deep into the mountains.",
      x: "It senses coming disasters and appears before people only to warn them of impending danger.",
      alphasapphire: "Absol has the ability to foretell the coming of natural disasters. It lives in a harsh, rugged mountain environment. This Pokémon very rarely ventures down from the mountains.",
      moon: "Although it's said to bring disaster, in actuality, this Pokémon possesses a calm disposition and warns people of any crises that loom.",
      letsgoeevee: "",
      sword: "Swift as the wind, Absol races through fields and mountains. Its curved, bow-like horn is acutely sensitive to the warning signs of natural disasters.",
      brilliantdiamond: "It senses coming disasters and appears before people only to warn them of impending danger.",
      violet: "",
    },
    opinion: [
      "Poor guy, getting blamed for everything...",
      "I like Absol's design. Usually I don't like color splits like that (half-white/half-something-else hair) but this one is done in a way that feels right to me. Also, I love both of its Mega Evolutions with their angel/demon themes.",
    ],
    credits: [{ author: 'Deeshura', url: 'https://bsky.app/profile/deeshura.bsky.social' }, { author: 'Top_Kec', url: '@topkec.bsky.social' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "...You're not afraid of me? That's... unusual. Welcome, then.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I don't predict disasters because I want to. I simply happen to see them.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I'd rather be blamed than watch someone get hurt without warning them.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Every now and then, someone actually listens. Those moments make the rest worthwhile.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Not every storm can be stopped. Sometimes all you can do is prepare for it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Loneliness isn't something you get used to. You simply learn to live with it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "...You should check on your friends later.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 2,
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
};
