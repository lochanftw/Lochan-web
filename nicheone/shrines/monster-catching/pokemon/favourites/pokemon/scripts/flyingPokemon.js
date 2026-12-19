const FLYING_POKEMON = {
  swablu: {
    species: 'Swablu',
    types: ['normal', 'flying'],
    ribbons: ['friendship', 'cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Swablu has light and fluffy wings that are like cottony clouds. This Pokémon is not frightened of people. It lands on the heads of people and sits there like a cotton-fluff hat.",
      firered: "It constantly grooms its cotton-like wings. It takes a shower to clean itself if it becomes dirty.",
      diamond: "Its wings are like cotton tufts. If it perches on someone's head, it looks like a cotton hat.",
      heartgold: "Its wings bring cottony clouds to mind. It grooms with springwater and loves to sit on heads.",
      black: "It can't relax if it or its surroundings are not clean. It wipes off dirt with its wings.",
      x: "For some reason, it likes to land on people's heads softly and act like it's a hat.",
      alphasapphire: "Swablu loves to make things clean. If it spots something dirty, it will wipe and polish it with its cottony wings. If its wings become dirty, this Pokémon finds a stream and showers itself.",
      moon: "",
      letsgoeevee: "",
      sword: "Its cottony wings are full of air, making them light and fluffy to the touch. Swablu takes diligent care of its wings.",
      brilliantdiamond: "Its wings are like cotton tufts. If it perches on someone's head, it looks like a cotton hat.",
      violet: "It can't relax if it or its surroundings are not clean. It wipes off dirt with its wings.",
    },
    opinion: [
      "Swablu is one of my all-time favourites. They look so soft and huggable, and I also love the idea that they like sitting on people's heads.",
      "I like having one on my team whenever it's available."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! Hello! I didn't notice you coming. I was watching the clouds...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I wonder where they go after disappearing over the horizon. You know, the clouds.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes I land on people's heads because they're warm and comfy. I hope they don't mind.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Every cloud looks like something if you stare at it long enough.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like windy days. They do half the flying for me.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The sky changes into so many colors... Do you think mine will change too?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I wonder if the clouds taste like my feathers...",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 9,
        width: 32,
        height: 40,
        cooldown: 0,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 24,
        cooldown: 4,
      },
    },
  },
  altaria: {
    species: 'Altaria',
    types: ['dragon', 'flying'],
    ribbons: ['friendship', 'cute', 'beauty'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Altaria dances and wheels through the sky among billowing, cotton-like clouds. By singing melodies in its crystal-clear voice, this Pokémon makes its listeners experience dreamy wonderment.",
      firered: "If you hear a beautiful melody trilling deep among mountains far from people, it is Altaria's humming.",
      diamond: "It looks like a fluffy cloud when it is in flight. It hums with its soprano voice.",
      heartgold: "It flies gracefully through the sky. Its melodic humming makes you feel like you're in a dream.",
      black: "If it bonds with a person, it will gently envelop the friend with its soft wings, then hum.",
      x: "It flies gracefully through the sky. Its melodic humming makes you feel like you're in a dream.",
      alphasapphire: "Altaria sings in a gorgeous soprano. Its wings are like cotton clouds. This Pokémon catches updrafts with its buoyant wings and soars way up into the wild blue yonder.",
      moon: "",
      letsgoeevee: "",
      sword: "As it flies in a calm and relaxed manner, Altaria performs a humming song that would enrapture any audience.",
      brilliantdiamond: "",
      violet: "On sunny days, it flies freely through the sky and blends into the clouds. It sings in a beautiful soprano.",
    },
    opinion: [
      "While Swablu looks lovely to hug, Altaria looks like it gives the softest hugs.",
      "The design looks both cute and elegant to me. Not a big fan of the Mega Evolution, though. A bit too fluffy for my taste."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh, a visitor! Perfect timing! I was just about to start singing. I could use an audience.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The sky can be awfully quiet. I like filling that silence with my singing.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes I hum without realizing it. Before I know it, everyone else is humming too.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you ever wonder what it feels like to sleep on a cloud, try sleeping on my wings!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I don't think every song needs lyrics. Sometimes a melody says enough.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If my singing brightens someone's day, then it's a wonderful day.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 14,
        width: 48,
        height: 64,
        cooldown: 0,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 32,
        cooldown: 4,
      },
    },
  },
  chatot: {
    species: 'Chatot',
    types: ['normal', 'flying'],
    ribbons: ['smart', 'cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "",
      firered: "",
      diamond: "It can learn and speak human words. If they gather, they all learn the same saying.",
      heartgold: "It mimics the cries of other Pokémon to trick them into thinking it's one of them. This way they won't attack it.",
      black: "Its tongue is just like a human's. As a result, it can cleverly mimic human speech.",
      x: "It mimics the cries of other Pokémon to trick them into thinking it's one of them. This way they won't attack it.",
      alphasapphire: "It can learn and speak human words. If they gather, they all learn the same saying.",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "They can learn and speak human words. If they gather, they all learn the same saying.",
      violet: "",
    },
    opinion: [
      "I really like the musical theme behind Chatot's design (note head, metronome tail).",
      "I also love how its eyes squint a little. It really reminds me of real-life parrots. They walk up to you, offer you their heads for a pet, and then, the moment you reach out, they try to peck your fingers.",
      "Special mention goes to the Diamond/Pearl feature where you could use the console's microphone to record something for Chatot to repeat as its cry and when using Chatter. It's such a nice touch!"
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Gust', url: 'https://twitter.com/Estelaris__' }, { author: 'JFain', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh. A visitor. Fine! But I hope you aren't here for any shady business!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I can imitate almost any voice, yours included. Don't make me prove it!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I don't repeat people's words, I quote them.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "People only pay attention to my voice, but what about my hearing? My imitations wouldn't be nearly as good without it!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Don't you dare mimic me! Yours is a mockery. Mine... only sometimes is.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I'm not bossy! You want to see bossy!? Out!!",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 8,
        width: 32,
        height: 48,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 32,
        cooldown: 4,
      },
    },
  },
};