const FIGHTING_POKEMON = {
  lucario: {
    species: 'Lucario',
    types: ['fighting', 'steel'],
    ribbons: ['cool'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "",
      firered: "",
      diamond: "It has the ability to sense the auras of all things. It understands human speech.",
      heartgold: "It's said that no foe can remain invisible to Lucario, since it can detect auras. Even foes it could not otherwise see.",
      black: "A well-trained one can sense auras to identify and take in the feelings of creatures over half a mile away.",
      x: "By catching the aura emanating from others, it can read their thoughts and movements.",
      alphasapphire: "By reading the auras of all things, it can tell how others are feeling from over half a mile away.",
      moon: "They can detect the species of a living being—and its emotions—from over half a mile away. They control auras and hunt their prey in packs.",
      letsgoeevee: "",
      sword: "It controls waves known as auras, which are powerful enough to pulverize huge rocks. It uses these waves to take down its prey.",
      brilliantdiamond: "It has the ability to sense the auras of all things. It understands human speech.",
      violet: "A well-trained one can use its aura to identify and take in the feelings of creatures over half a mile away.",
    },
    opinion: [
      "The design looks neat, with the Anubis references (jackal head, spiritual shenanigans). I loved getting its statue in the original Pokémon Mystery Dungeon before Lucario had appeared in any other games (I think).",
      "I also like Riolu. It gives me the same impression as many first-stage Fighting-types: trying to look tough but looking cute instead."
    ],
    credits: [ { author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }, { author: 'Deeshura', url: 'https://bsky.app/profile/deeshura.bsky.social' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "I sensed you coming, and I see no ill will in your heart. Care for a chat?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Some answers only come after you've stopped looking for them.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Your aura changes with your emotions. It's fascinating how often people don't notice.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Not every battle is meant to be won. Some are meant to teach.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Some burdens become lighter the moment you stop carrying them alone.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "I rarely judge others by appearances. Their aura tells me far more.",
        ]
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 32,
        height: 56,
        cooldown: 6,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 32,
        cooldown: 4,
      },
    },
  },
  mienshao: {
    species: 'Mienshao',
    types: ['fighting'],
    ribbons: ['beauty'],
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
      black: "It wields the fur on its arms like a whip. Its arm attacks come with such rapidity that they cannot even be seen.",
      x: "It wields the fur on its arms like a whip. Its arm attacks come with such rapidity that they cannot even be seen.",
      alphasapphire: "Using the long fur on its arms like whips, it launches into combo attacks that, once started, no one can stop.",
      moon: "",
      letsgoeevee: "",
      sword: "When Mienshao comes across a truly challenging opponent, it will lighten itself by biting off the fur on its arms.",
      brilliantdiamond: "",
      violet: "Using the long fur on its arms like whips, it launches into combo attacks that, once started, no one can stop.",
    },
    opinion: [
      "I don't have much to say, but I like Mienshao's fluid movements. They make it look like an elegant fighter. Also, it's a nice break from all the Fighting-types that look too human for my taste."
    ],
    credits: [{ author: 'baronessfaron', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome, dear. Have you come for some training?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Strength isn't incompatible with elegance. I'm living proof of that.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Anyone can throw a punch. Not everyone can make it beautiful.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Discipline is choosing the future you want over today's comfort.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Confidence isn't arrogance, it's preparation.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "Don't compare yourself to others. Compare yourself to the person you were yesterday.",
        ]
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
  pancham: {
    species: 'Pancham',
    types: ['fighting'],
    ribbons: ['cute', 'cool'],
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
      x: "It does its best to be taken seriously by its enemies, but its glare is not sufficiently intimidating. Chewing on a leaf is its trademark.",
      alphasapphire: "It does its level best to glare and pull a scary face, but it can't help grinning if anyone pats its head.",
      moon: "There's no point to the leaf in its mouth, aside from an effort to look cool. It's mischievous, so it's not well suited to inexperienced Trainers.",
      letsgoeevee: "",
      sword: "It chooses a Pangoro as its master and then imitates its master's actions. This is how it learns to battle and hunt for prey.",
      brilliantdiamond: "",
      violet: "",
    },
    opinion: [
      "Oh gosh, I love Pancham's little face and their Pokédex entries commenting on it. They just try so hard to look cool and intimidating! According to those same entries, they'd be a handful to raise, though.",
      "Pangoro is cool too, but can't compete with its pre-evolution for me.",
    ],
    credits: [{ author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }, { author: 'baronessfaron', url: ''}],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hey, you! What are you doing in MY territory?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You'd better not forget who's boss around here. Heh.",
        ]
      },
      {
        type: 'info',
        roll: [
          "One day I'm gonna be as cool as Pangoro. Just you wait!"
        ]
      },
      {
        type: 'regular',
        roll: [
          "Everyone keeps saying I'm cute. Seriously?! What's so cute about me?!"
        ]
      },
      {
        type: 'regular',
        roll: [
          "You wanna arm wrestle? ...Actually, never mind. My arm's kinda sore today.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "I practice my scary face every morning. ...It's harder than it looks.",
        ]
      },
      {
        type: 'regular',
        roll: [
          "When I become really strong, everyone will finally stop pinching my cheeks.",
        ]
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 24,
        height: 40,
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