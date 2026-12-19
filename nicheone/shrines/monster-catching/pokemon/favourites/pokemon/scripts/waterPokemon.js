const WATER_POKEMON = {
  slowpoke: {
    species: 'Slowpoke',
    types: ['water', 'psychic'],
    ribbons: ['cute', 'smart'],
    dexEntries: {
      blue: "Incredibly slow and dopey. It takes 5 seconds for it to feel pain when under attack.",
      yellow: "Incredibly slow and sluggish. It is quite content to loll about without worrying about the time.",
      gold: "It lazes vacantly near water. If something bites its tail, it won't even notice for a whole day.",
      silver: "A sweet sap leaks from its tail's tip. Although not nutritious, the tail is pleasant to chew on.",
      crystal: "It is always so absent-minded that it won't react, even if its flavorful tail is bitten.",
      ruby: "Slowpoke uses its tail to catch prey by dipping it in water at the side of a river. However, this Pokémon often forgets what it's doing and often spends entire days just loafing at water's edge.",
      firered: "It is always vacantly lost in thought, but no one knows what it is thinking about. It is good at fishing with its tail.",
      diamond: "Although slow, it is skilled at fishing with its tail. It does not feel pain if its tail is bitten.",
      heartgold: "It lazes vacantly near water. If something bites its tail, it won't even notice for a whole day.",
      black: "Although slow, it is skilled at fishing with its tail. It does not feel pain if its tail is bitten.",
      x: "It is always vacantly lost in thought, but no one knows what it is thinking about. It is good at fishing with its tail.",
      alphasapphire: "Slowpoke uses its tail to catch prey by dipping it in water at the side of a river. However, this Pokémon often forgets what it's doing and often spends entire days just loafing at water's edge.",
      moon: "Alolan home cooking involves drying Slowpoke tails and then simmering them into a salty stew.",
      letsgoeevee: "Incredibly slow and sluggish. It is quite content to loll about without worrying about the time.",
      sword: "Slow-witted and oblivious, this Pokémon won't feel any pain if its tail gets eaten. It won't notice when its tail grows back, either.",
      brilliantdiamond: "Although slow, it is skilled at fishing with its tail. It does not feel pain if its tail is bitten.",
      violet: "It is always vacantly lost in thought, but no one knows what it is thinking about. It is good at fishing with its tail.",
    },
    opinion: [
      "Sloooooowwwww...poke! I find their slowness really cute and funny. No thoughts, head empty.",
      "I also love all the jokes the franchise makes around it. I think my favourite is the New Year Slowpoke in Pokémon GO from 2021. Every other Pokémon wore accessories for 2021... while Slowpoke wore some 2020 glasses. I still have it on my phone, just so I can stumble upon it when I least expect it. And, sometimes, to send it as a New Year's greeting lol",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Morei', url: 'https://bsky.app/profile/murpia57.bsky.social' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh... hello. Sorry, I didn't notice you were there. Actually... when did you get here?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes it's nice to just exist. Have you ever tried it? Yaaawn...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The water's nice today. ...I think. It probably was yesterday too.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If something's meant to happen, it'll still be there when I get around to it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes... sometimes I like to fish. Oh, wait. I'm doing that right now...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Happy New Year...! Did I get it right? If not, at some point it'll be New Year again, so it's fine. Yaaaawn...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "There are two types of problems... the ones you can fix, and the ones you can't... And there's no point in worrying about either of them.",
        ],
      },
      {
        type: 'info',
        roll: [
          "People say my tail tastes delicious. One of these days I'll remember to try it...",
        ],
      },
      {
        type: 'info',
        roll: [
          "I just noticed my tail is gone... Oh well, it'll grow back again, eventually.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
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
  lapras: {
    species: 'Lapras',
    types: ['water', 'ice'],
    ribbons: ['beauty', 'smart'],
    dexEntries: {
      blue: "A Pokémon that has been overhunted almost to extinction. It can ferry people across the water.",
      yellow: "A gentle soul that can read the minds of people. It can ferry people across the sea on its back.",
      gold: "They have gentle hearts. Because they rarely fight, many have been caught. Their number has dwindled.",
      silver: "It ferries people across the sea on its back. It may sing an enchanting cry if it is in a good mood.",
      crystal: "This gentle Pokémon loves to give people rides and provides a very comfortable way to get around.",
      ruby: "People have driven Lapras almost to the point of extinction. In the evenings, this Pokémon is said to sing plaintively as it seeks what few others of its kind still remain.",
      firered: "Its high intelligence enables it to understand human speech. It likes to ferry people on its back.",
      diamond: "It loves crossing the sea with people and Pokémon on its back. It understands human speech.",
      heartgold: "They have gentle hearts. Because they rarely fight, many have been caught. Their number has dwindled.",
      black: "It loves crossing the sea with people and Pokémon on its back. It understands human speech.",
      x: "They have gentle hearts. Because they rarely fight, many have been caught. Their number has dwindled.",
      alphasapphire: "People have driven Lapras almost to the point of extinction. In the evenings, this Pokémon is said to sing plaintively as it seeks what few others of its kind still remain.",
      moon: "These Pokémon were once near extinction due to poaching. Following protective regulations, there is now an overabundance of them.",
      letsgoeevee: "A gentle soul that can understand human speech. It can ferry people across the sea on its back.",
      sword: "A smart and kindhearted Pokémon, it glides across the surface of the sea while its beautiful song echoes around it.",
      brilliantdiamond: "It loves crossing the sea with people and Pokémon on its back. It understands human speech.",
      violet: "Able to understand human speech and very intelligent, it loves to swim in the sea with people on its back.",
    },
    opinion: [
      "They are so elegant... I wish it were possible to ride on a creature like that. I also like that its Pokédex entries took a positive turn over time, going from almost extinct to overabundant.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'C_Pariah', url: '<@322382592202637322>' }, { author: 'silverfox88', url: 'https://twitter.com/realsilverfox88' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome... It may take me some time to trust someone, but everyone deserves a chance.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Not everyone who approaches means well... but I refuse to believe kindness is rare.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I enjoy helping others reach their destination. It makes the journey feel meaningful.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The sea is full of treasures, but not all of them are made of gold.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you ever feel like a drop in the ocean, remember the ocean itself wouldn't exist without you.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I may not have many friendships, but each one is worth a million.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 48,
        height: 56,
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
  totodile: {
    species: 'Totodile',
    types: ['water'],
    ribbons: ['cute', 'tough', 'friendship'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "Its well-developed jaws are powerful and capable of crushing anything. Even its trainer must be careful.",
      silver: "It is small but rough and tough. It won't hesitate to take a bite out of anything that moves.",
      crystal: "This rough critter chomps at any moving object it sees. Turning your back on it is not recommended.",
      ruby: "Despite the smallness of its body, Totodile's jaws are very powerful. While the Pokémon may think it is just playfully nipping, its bite has enough power to cause serious injury.",
      firered: "It is small but rough and tough. It won't hesitate to take a bite out of anything that moves.",
      diamond: "It has the habit of biting anything with its developed jaws. Even its Trainer needs to be careful.",
      heartgold: "Its powerful, well-developed jaws are capable of crushing anything. Even its Trainer must be careful.",
      black: "It has the habit of biting anything with its developed jaws. Even its Trainer needs to be careful<.",
      x: "It is small but rough and tough. It won't hesitate to take a bite out of anything that moves.",
      alphasapphire: "Despite the smallness of its body, Totodile's jaws are very powerful. While the Pokémon may think it is just playfully nipping, its bite has enough power to cause serious injury.",
      moon: "It has a habit of biting everything with its well-developed jaws. Even its Trainer needs to be careful.",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "",
      violet: "This rough critter chomps at any moving object it sees. Turning your back on it is not recommended.",
    },
    opinion: [
      "While Totodile wasn't my chosen starter in the second generation, that's just because all three looked great to me. It was a tough decision.",
      "I also love Totodile's attitude towards everything: giving a tentative but powerful bite lol It just looks so cute.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh, hi! Are you new here? Can I give you a nibble?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like nibbling on things... and on people. Not everyone likes it, but I don't think it's that bad. Do you?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Oh! Wanna play a game? It's called tug-of-war. No one has ever beaten me at it! Well, except Feraligatr... But he said I was impressive!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like making big splashes! They're way more fun than little ones!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you're smiling, then today was a good day! Gimme a big, toothy smile!",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes I get so excited that I forget how strong my jaws are... But that's just because we're having fun, right?",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 7,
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
