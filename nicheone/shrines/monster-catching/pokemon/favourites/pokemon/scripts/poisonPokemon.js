const POISON_POKEMON = {
  nidorina: {
    species: 'Nidorina',
    types: ['poison'],
    ribbons: ['beauty', 'tough'],
    dexEntries: {
      blue: "The female's horn develops slowly. Prefers physical attacks such as clawing and biting.",
      yellow: "When resting deep in its burrow, its thorns always retract. This is proof that it is relaxed.",
      gold: "When feeding its young, it first chews and tenderizes the food, then spits it out for the offspring.",
      silver: "It has a calm and caring nature. Because its horn grows slowly, it prefers not to fight.",
      crystal: "It has a docile nature. If it is threatened with attack, it raises the barbs that are all over its body.",
      ruby: "When Nidorina are with their friends or family, they keep their barbs tucked away to prevent hurting each other. This Pokémon appears to become nervous if separated from the others.",
      firered: "The female has a gentle temperament. It emits ultrasonic cries that have the power to befuddle foes.",
      diamond: "When it senses danger, it raises all the barbs on its body. These barbs grow slower than Nidorino's.",
      heartgold: "When feeding its young, it first chews the food into a paste, then spits it out for the offspring.",
      black: "When it senses danger, it raises all the barbs on its body. These barbs grow slower than Nidorino's.",
      x: "The female has a gentle temperament. It emits ultrasonic cries that have the power to befuddle foes.",
      alphasapphire: "When Nidorina are with their friends or family, they keep their barbs tucked away to prevent hurting each other. This Pokémon appears to become nervous if separated from the others.",
      moon: "",
      letsgoeevee: "When resting deep in its burrow, its barbs always retract. This is proof that it is relaxed.",
      sword: "The horn on its head has atrophied. It's thought that this happens so Nidorina's children won't get poked while their mother is feeding them.",
      brilliantdiamond: "When it senses danger, it raises all the barbs on its body. These barbs grow more slowly than Nidorino's.",
      violet: "",
    },
    opinion: [
      "I really like her whole evolution line. Nidoran is really cute, Nidorina is halfway between cute and tough, and Nidoqueen looks really tough! But she still keeps her grace while being an absolute unit of a Pokémon.",
      "Their protective side is a nice touch, in my opinion. Especially Nidoqueen, who could fold anyone but would rather not get into pointless fights.",
      "I decided to feature Nidorina here because there aren't many cases where I prefer the second stage of a three-stage evolution line.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! A visitor? Welcome to the Poison Swamp! Feel free to look around, but watch your step. Some of us are taking a nap...and they might poison you if you touch them.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "It's nice when everyone gets along. Peaceful days like this are worth protecting.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Don't let my size fool you. If my friends are in trouble, I won't back down.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Careful with my spikes. I usually keep them retracted because I'd rather avoid fights, but they're still highly poisonous when they come out.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Have you met the others yet? They're friendlier than they look... well, most of them.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some people from your world say my design could be based on a rabbit and a rhinoceros. Is that a good thing?",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 24,
        height: 40,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 40,
        cooldown: 4,
      },
    },
  },
  wooper_paldea: {
    species: 'Wooper (Paldea)',
    types: ['poison', 'ground'],
    ribbons: ['cute', 'smart'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "",
      firered: "",
      diamond: "",
      heartgold: "",
      black: "",
      x: "",
      alphasapphire: "",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "",
      violet: "It's dangerous for Wooper to travel alone. They line up in groups of three or four and help each other as they walk around the wetlands.",
    },
    opinion: [
      "I love the original Wooper, so of course I love the Paldean one too!",
      "Besides finding it cute, I like the ecological aspect of some of its Pokédex entries, which explains how it had to adapt to a new environment.",
      "I also like Clodsire, but Wooper wins the contest for a spot in the Friend Area.",
    ],
    credits: [{ author: 'JFain', url: '' }, { author: 'Uni', url: 'https://github.com/ArianaCastro01' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi! Oh, wait... don't touch me! I almost forgot. I'm poisonous. Sorry!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I love splashing in squishy mud! The muddier it gets, the happier I am!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Someone told me to be careful... but I forgot who it was and what I was supposed to be careful about.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Oops! Did I splash mud everywhere again? Hehe...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I wish we could all enjoy mud baths together!... But it seems not everyone likes getting muddy.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You're standing really close... Are you sure that's a good idea?",
        ],
      },
      {
        type: 'info',
        roll: [
          "Someone told me that my ancestors used to live in the water. Can you believe that? Mud is clearly the best option!",
        ],
      },
      {
        type: 'info',
        roll: [
          "Oh I just remembered! My body is coated with a poisonous film. It helps keep me hydrated, you know?",
        ],
      },
      {
        type: 'info',
        roll: [
          "I wish Clodsire were here... riding on his back is great to travel through swamps. Not that I can't... it's just a lot slower.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 2,
        width: 24,
        height: 32,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 24,
        cooldown: 4,
      },
    },
  },
  gulpin: {
    species: 'Gulpin',
    types: ['poison'],
    ribbons: ['cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Virtually all of Gulpin's body is its stomach. As a result, it can swallow something its own size. This Pokémon's stomach contains a special fluid that digests anything.",
      firered: "There is nothing its stomach can't digest. While it is digesting, vile, overpowering gases are expelled.",
      diamond: "Almost all its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows.",
      heartgold: "It has a small heart and brain. Its stomach comprises most of its body, with enzymes to dissolve anything.",
      black: "Almost all its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows.",
      x: "It has a small heart and brain. Its stomach comprises most of its body, with enzymes to dissolve anything.",
      alphasapphire: "Most of Gulpin's body is made up of its stomach—its heart and brain are very small in comparison. This Pokémon's stomach contains special enzymes that dissolve anything.",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "Almost all its body is its stomach. Its harsh digestive juices quickly dissolve anything it swallows.",
      violet: "It has a small heart and brain. Its stomach comprises most of its body, with enzymes to dissolve anything.",
    },
    opinion: [
      "I just like Gulpin's roundness, with its sleepy face and puckered lips. I didn't like it quite as much when it put my Pokémon to sleep, but hey, still cute."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh... hello. Sorry, I was just thinking about what to eat next. Welcome!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "A nice meal, a comfy spot, and a long nap... that's all I really need.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some people say I can digest almost anything. I'm not planning to test that, though.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I'm not always eating, you know? Sometimes I stop to take a nap... yaaawn...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The others seem to be busy doing... things. I think I'll stay here for a while.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you brought snacks, I'd be happy to help you carry them... in my stomach.",
        ],
      },
      {
        type: 'info',
        roll: [
          "If I keep my mouth open, it's usually because I'm ready to eat again. But not always. Sometimes I'm just yawning.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 2,
        width: 32,
        height: 32,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 24,
        cooldown: 4,
      },
    },
  },
};
