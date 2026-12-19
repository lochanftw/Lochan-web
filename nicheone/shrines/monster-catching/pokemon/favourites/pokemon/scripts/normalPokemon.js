const NORMAL_POKEMON = {
  meowth: {
    species: 'Meowth',
    types: ['normal'],
    ribbons: ['friendship', 'smart'],
    dexEntries: {
      blue: "Adores circular objects. Wanders the streets on a nightly basis to look for dropped loose change.",
      yellow: "Appears to be more active at night. It loves round and shiny things. It can't stop from picking them up.",
      gold: "It is fascinated by round objects. It can't stop playing with them until it tires and falls asleep.",
      silver: "It loves anything that shines. It especially adores coins that it picks up and secretly hoards.",
      crystal: "It loves things that sparkle. When it sees a shiny object, the gold coin on its head shines too.",
      ruby: "Meowth withdraws its sharp claws into its paws to slinkily sneak about without making any incriminating footsteps. For some reason, this Pokémon loves shiny coins that glitter with light.",
      firered: "All it does is sleep during the daytime. At night, it patrols its territory with its eyes aglow.",
      diamond: "It is nocturnal in nature. If it spots something shiny, its eyes glitter brightly.",
      heartgold: "It is fascinated by round objects. It can't stop playing with them until it tires and falls asleep.",
      black: "It is nocturnal in nature. If it spots something shiny, its eyes glitter brightly.",
      x: "It is nocturnal in nature. If it spots something shiny, its eyes glitter brightly.",
      alphasapphire: "Meowth withdraws its sharp claws into its paws to slinkily sneak about without making any incriminating footsteps. For some reason, this Pokémon loves shiny coins that glitter with light.",
      moon: "It loves shiny things. It often fights with Murkrow over prey they're both trying to catch.",
      letsgoeevee: "Appears to be more active at night. It loves round and shiny things. It can't stop itself from picking them up.",
      sword: "It loves to collect shiny things. If it's in a good mood, it might even let its Trainer have a look at its hoard of treasures.",
      brilliantdiamond: "It is nocturnal by nature. If it spots something shiny, its eyes glitter as brightly as the shiny object.",
      violet: "It loves things that sparkle. When it sees a shiny object, the gold coin on its head shines, too.",
    },
    opinion: [
      "Not gonna lie, he's one of my favourites simply because of the Team Rocket. Still, I like the concept of a lucky cat (the curled paws, the coin on its forehead). And the move Pay Day. That helped me quite a bit as a kid.",
      "I also like Persian because of its elegant look and the dynamic it had with Meowth in the anime.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Meowth, that's right! Oh, sorry, I was practicing. Are you new? Welcome!",
        ],
      },
      {
        type: 'info',
        roll: [
          "I've heard humans often carry coins. You wouldn't happen to have a few to spare, would you?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "There's a loose thread on your clothes. Mind if I play with it?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You should always land on your feet. And if you can't, make it look intentional.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you ever lose something valuable... it wasn't me.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I have a talent for finding shiny things. Out in the wild, never in anyone's pockets.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I practice talking like humans. I'm still waiting for my big break.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 32,
        height: 32,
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
  chansey: {
    species: 'Chansey',
    types: ['normal'],
    ribbons: ['cute'],
    dexEntries: {
      blue: "A rare and elusive Pokémon that is said to bring happiness to those who manage to get it.",
      yellow: "A gentle and kind-hearted Pokémon that shares its nutritious eggs if it sees an injured Pokémon.",
      gold: "It walks carefully to prevent its egg from breaking. However, it is extremely fast at running away.",
      silver: "Few in number and difficult to capture, it is said to bring happiness to the trainer who catches it.",
      crystal: "People try to catch it for its extremely nutritious eggs, but it rarely can be found.",
      ruby: "Chansey lays nutritionally excellent eggs on an everyday basis. The eggs are so delicious, they are easily and eagerly devoured by even those people who have lost their appetite.",
      firered: "It lays several eggs a day. The eggs are apparently rich in nutrients and extremely delicious.",
      diamond: "It is said to deliver happiness. Being compassionate, it shares its eggs with injured people.",
      heartgold: "It walks carefully to prevent its egg from breaking. However, it is extremely fast at running away.",
      black: "A kindly Pokémon that lays highly nutritious eggs and shares them with injured Pokémon or people.",
      x: "It is said to deliver happiness. Being compassionate, it shares its eggs with injured people.",
      alphasapphire: "Chansey lays nutritionally excellent eggs on an everyday basis. The eggs are so delicious, they are easily and eagerly devoured by even those people who have lost their appetite.",
      moon: "Not only are these Pokémon fast runners, they're also few in number, so anyone who finds one must be lucky indeed.",
      letsgoeevee: "A gentle and kindhearted Pokémon that shares its nutritious eggs if it sees an injured Pokémon.",
      sword: "The egg Chansey carries is not only delicious but also packed with nutrition. It's used as a high-class cooking ingredient.",
      brilliantdiamond: "It is said to deliver happiness. Being compassionate, it shares its eggs with injured people.",
      violet: "It walks carefully to prevent its egg from breaking. However, it is extremely fast at running away.",
    },
    opinion: [
      "I like the entire evolution line of Chansey. Super cute and also kind.",
      "The reason why I'm featuring Chansey here is because I was very happy when I finally managed to catch one. I was terrible at the Safari Zone game so it was super hard. Apparently it's not the only place where they appear...",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! Hello there, dear! I don't think we've met before, but I'm sure this will be the beginning of a lovely friendship.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Have you been getting enough rest? Don't forget to take care of yourself.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Everyone needs someone looking out for them from time to time.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Seeing everyone smile is the best part of my day.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "A warm meal and a kind word can heal more than people think.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you're ever feeling down, come and sit with me for a while.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I always carry an extra smile. They're easy to share.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 24,
        height: 40,
        cooldown: 6,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 32,
        cooldown: 6,
      },
    },
  },
  ditto: {
    species: 'Ditto',
    types: ['normal'],
    ribbons: ['friendship', 'cute'],
    dexEntries: {
      blue: "Capable of copying an enemy's genetic code to instantly transform itself into a duplicate of the enemy.",
      yellow: "When it spots an enemy, its body transfigures into an almost perfect copy of its opponent.",
      gold: "It can transform into anything. When it sleeps, it changes into a stone to avoid being attacked.",
      silver: "Its transformation ability is perfect. However, if made to laugh, it can't maintain its disguise.",
      crystal: "When it encounters another Ditto, it will move faster than normal to duplicate that opponent exactly.",
      ruby: "Ditto rearranges its cell structure to transform itself into other shapes. However, if it tries to transform itself into something by relying on its memory, this Pokémon manages to get details wrong.",
      firered: "It can freely recombine its own cellular structure to transform into other life-forms.",
      diamond: "It has the ability to reconstitute its entire cellular structure to transform into whatever it sees.",
      heartgold: "It can transform into anything. When it sleeps, it changes into a stone to avoid being attacked.",
      black: "It has the ability to reconstitute its entire cellular structure to transform into whatever it sees.",
      x: "It has the ability to reconstitute its entire cellular structure to transform into whatever it sees.",
      alphasapphire: "Ditto rearranges its cell structure to transform itself into other shapes. However, if it tries to transform itself into something by relying on its memory, this Pokémon manages to get details wrong.",
      moon: "With its astonishing capacity for metamorphosis, it can get along with anything. It does not get along well with its fellow Ditto.",
      letsgoeevee: "When it spots an enemy, its body transfigures into an almost-perfect copy of its opponent.",
      sword: "It can reconstitute its entire cellular structure to change into what it sees, but it returns to normal when it relaxes.",
      brilliantdiamond: "It has the ability to reconstitute its entire cellular structure to transform into whatever it sees.",
      violet: "It can freely recombine its own cellular structure to transform into other life-forms.",
    },
    opinion: [
      "I've never carried a Ditto in my team (I tried and it didn't convince me), but he's always around.",
      "Game-wise, it's great for getting eggs and completing the Pokédex. But besides that? I love that silly face and wobbliness. The whole thing about keeping that face after transforming is hilarious to me. Apparently that's only true for some Ditto...? Still funny.",
      "My boyfriend gifted me a Gengar plushie with a Ditto face, and I love it. I was NOT expecting the face when I turned it around."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi! I don't think we've met before, have we? Let me take a good look at your face... for reference.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I have a talent for remembering faces. Not so much for copying them...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If anyone ever asks whether you have a twin... don't worry about it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I transform perfectly. Other times... well, let's call it \"creative interpretation\".",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Do you think I look more like you now? ...Be honest.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I transformed into a mirror once. It was very confusing for everyone involved.",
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
        width: 32,
        height: 16,
        cooldown: 4,
      },
    },
  },
};