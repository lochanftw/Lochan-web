const ICE_POKEMON = {
  dewgong: {
    species: 'Dewgong',
    types: ['water', 'ice'],
    ribbons: ['beauty'],
    dexEntries: {
      blue: "Stores thermal energy in its body. Swims at a steady 8 knots even in intensely cold waters.",
      yellow: "Its entire body is a snowy-white. Unharmed by even intense cold, it swims powerfully in icy waters.",
      gold: "Its streamlined body has little drag in water. The colder the temperature, the friskier it gets.",
      silver: "It loves frigid seas with ice floes. It uses its long tail to change swimming direction quickly.",
      crystal: "It sleeps under shallow ocean waters during the day, then looks for food at night when it's cold.",
      ruby: "Dewgong loves to snooze on bitterly cold ice. The sight of this Pokémon sleeping on a glacier was mistakenly thought to be a mermaid by a mariner long ago.",
      firered: "Its body is covered with a pure white fur. The colder the weather, the more active it becomes.",
      diamond: "In snow, the pure white coat covering its body obscures it from predators.",
      heartgold: "Its streamlined body has little drag in water. The colder the temperature, the friskier it gets.",
      black: "In snow, the pure white coat covering its body obscures it from predators.",
      x: "Its body is covered with a pure white fur. The colder the weather, the more active it becomes.",
      alphasapphire: "Dewgong loves to snooze on bitterly cold ice. The sight of this Pokémon sleeping on a glacier was mistakenly thought to be a mermaid by a mariner long ago.",
      moon: "",
      letsgoeevee: "Its entire body is a snowy white. Unharmed by even intense cold, it swims powerfully in icy waters.",
      sword: "",
      brilliantdiamond: "In snow, the pure white coat covering its body obscures it from predators.",
      violet: "It stores thermal energy in its body to fend off the cold. It swims at eight knots even in frigid waters.",
    },
    opinion: [
      "Dewgong's design is simple but graceful, and I like that. I also like Seel with its silly face, but there's something special about the pure-white grace of  Dewgong."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Blanca', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hello! Coming for a swim? The water is lovely today!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "A sunny day, cool water, and good company... what more could I ask for?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I love gliding through the water. It almost feels like dancing.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Cool mornings while swimming in cool water are the best, don't you agree?",
        ],
      }, // TODO: review
      {
        type: 'regular',
        roll: [
          "Never feel embarrassed if you're not good at something. Enjoy the moment. The rest will come in due time.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The thing I like the most about my fur is that it's white like the moon in a clear sky. Oh, and it also keeps me warm.",
        ],
      }, // TODO: review
      {
        type: 'regular',
        roll: [
          "Swimming gives me a sense of freedom that few things can match. At least when you can do it gracefully.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like to think flying is pretty similar to swimming. But I prefer the way the light dances underwater.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 48,
        height: 40,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 24,
        cooldown: 4,
      },
    },
  },
  snorunt: {
    species: 'Snorunt',
    types: ['ice'],
    ribbons: ['cute', 'friendship'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Snorunt live in regions with heavy snowfall. In seasons without snow, such as spring and summer, this Pokémon steals away to live quietly among stalactites and stalagmites deep in caverns.",
      firered: "It is said that a home visited by a Snorunt will prosper. It can withstand cold of minus 150 degrees Fahrenheit.",
      diamond: "In the snow country, certain folklore says a house will prosper if a Snorunt lives there.",
      heartgold: "It's said that if they are seen at midnight, they'll cause heavy snow. They eat snow and ice to survive.",
      black: "It is said that several Snorunt gather under giant leaves and live together in harmony.",
      x: "It is said that several Snorunt gather under giant leaves and live together in harmony.",
      alphasapphire: "Snorunt survives by eating only snow and ice. Old folklore claims that a house visited by this Pokémon is sure to prosper for many generations to come.",
      moon: "It can only survive in cold areas. It bounces happily around, even in environments as cold as -150 degrees Fahrenheit.",
      letsgoeevee: "",
      sword: "It's said that if they are seen at midnight, they'll cause heavy snow. They eat snow and ice to survive.",
      brilliantdiamond: "In some snowy lands, certain folklore says a house will prosper if a Snorunt lives there.",
      violet: "It is said that a home visited by a Snorunt will prosper. It can withstand cold of -150 degrees Fahrenheit.",
    },
    opinion: [
      "I love their animation. Snorunt looks like a tiny person under a thick cloak, shivering and rubbing their hands together to warm them... even though they're an Ice-type. It's so cute.",
      "If you read its dialogues, the mosquitoes quote was written right after I got bitten by a mosquito for the THIRD time in less than an hour. And yes, during summer."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Caitemis', url: 'https://caitemis-art.tumblr.com/' }, { author: 'JFain', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome to...! Oh. You're not wearing a coat? Brr... I'm feeling cold just by looking at you.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You know? I wear a cloak made of straws but I don't actually need it. I just like the style.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some people say I bring good luck to houses. I think I'm the lucky one, because I get to eat the finest ice humans leave out thanks to that belief.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like camping with my friends just like everyone else. Minus the campfire part.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Cold weather isn't bad. You just need warmer clothes!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The best thing about winter? No mosquitoes.",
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
        height: 32,
        cooldown: 4,
      },
    },
  },
  spheal: {
    species: 'Spheal',
    types: ['ice', 'water'],
    ribbons: ['cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Spheal is much faster rolling than walking to get around. When groups of this Pokémon eat, they all clap at once to show their pleasure. Because of this, their mealtimes are noisy.",
      firered: "Its body is covered in fluffy fur. The fur keeps it from feeling cold while it is rolling on ice.",
      diamond: "It rolls across ice floes to reach shore because its body is poorly shaped for swimming.",
      heartgold: "It crosses the oceans by rolling itself on drifting ice. Fluffy fur keeps it warm when the temperature is below freezing.",
      black: "It crosses the oceans by rolling itself on drifting ice. Fluffy fur keeps it warm when the temperature is below freezing.",
      x: "They can't swim well yet, and they move much faster by rolling. When they're happy, they clap fins.",
      alphasapphire: "Spheal always travels by rolling around on its ball-like body. When the season for ice floes arrives, this Pokémon can be seen rolling about on ice and crossing the sea.",
      moon: "",
      letsgoeevee: "",
      sword: "This Pokémon's body is covered in blubber and impressively round. It's faster for Spheal to roll around than walk.",
      brilliantdiamond: "It rolls across ice floes to reach shore because its body is poorly shaped for swimming.",
      violet: "",
    },
    opinion: [
      "They look so round and cuddly... Also, I want a Spheal beach ball in real life. And I found out that's actually a thing while I was writing this text. For now, I'll have to make do with my Tomodachi Life one."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }, { author: 'JFain', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi! Wanna go for a roll? It's surprisingly fun!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Whenever life gets hard, I just roll with it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I'm not good at swimming but I don't sink either. It's fine to just stay afloat.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I've heard some people think we're noisy. We just have a lot to celebrate.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Once I met a really shy fellow who wouldn't talk to me. Turns out it was something called a \"beach ball\". Huh.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you're not good at something just roll with it and see where the current takes you... Did that sound wise?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The ocean always finds somewhere to go. I guess I'll do the same.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I tried thinking really hard once. I got sleepy instead.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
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
}