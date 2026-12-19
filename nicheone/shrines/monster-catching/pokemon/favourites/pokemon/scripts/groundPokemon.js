const GROUND_POKEMON = {
  sandshrew: {
    species: 'Sandshrew',
    types: ['ground'],
    ribbons: ['tough', 'cool'],
    dexEntries: {
      blue: "Burrows deep underground in arid locations far from water. It only emerges to hunt for food.",
      yellow: "Its body is dry. When it gets cold at night, its hide is said to become coated with a fine dew.",
      gold: "If it fell from a great height, this Pokémon could save itself by rolling into a ball and bouncing.",
      silver: "Disliking water, it lives in deep burrows in arid areas. It can roll itself instantly into a ball.",
      crystal: "It prefers dry, sandy places because it uses the sand to protect itself when threatened.",
      ruby: "Sandshrew's body is configured to absorb water without waste, enabling it to survive in an arid desert. This Pokémon curls up to protect itself from its enemies.",
      firered: "It burrows and lives underground. If threatened, it curls itself up into a ball for protection.",
      diamond: "To protect itself from attackers, it curls up into a ball. It lives in arid regions with minimal rainfall.",
      heartgold: "If it fell from a great height, this Pokémon could save itself by rolling into a ball and bouncing.",
      black: "To protect itself from attackers, it curls up into a ball. It lives in arid regions with minimal rainfall.",
      x: "It burrows and lives underground. If threatened, it curls itself up into a ball for protection.",
      alphasapphire: "Sandshrew has a very dry hide that is extremely tough. The Pokémon can roll into a ball that repels any attack. At night, it burrows into the desert sand to sleep.",
      moon: "It usually makes its home in deserts and arid zones, where rain does not fall. It digs holes to catch Bug-type Pokémon.",
      letsgoeevee: "Its body is dry. When it gets cold at night, its hide is said to become coated with a fine dew.",
      sword: "It loves to bathe in the grit of dry, sandy areas. By sand bathing, this Pokémon rids itself of dirt and moisture clinging to its body.",
      brilliantdiamond: "To protect itself from attackers, it curls up into a ball. It lives in arid regions with minimal rainfall.",
      violet: "No matter how high a place it falls from, this Pokémon can save itself by rolling in a ball and bouncing.",
    },
    opinion: [
      "I just like creatures that curl into a ball, that's it. Also, Sandslash looks pretty neat, with its thick spikes and claws.",
      "I've only had one in my team once, I think. Its name was definitely Sonic."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Vex', url: ''}, { author: 'ShyStarryRain', url: ''}, { author: 'Emboarger', url: ''}, { author: '3P1C', url: ''}],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh. Hello. I wasn't expecting company. You're welcome to stay... just don't collapse my tunnels.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Digging is relaxing. You always know where you're going: down.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Singing in the rain? If it were me, I would be screaming. I honestly don't understand why some people like it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You don't have to fill every silence with words. Quiet is nice too.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The best tunnels aren't the biggest ones. They're the ones that don't collapse.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you ever get lost underground, don't panic. Panicking never improves your sense of direction.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My hide is tough, but my belly is soft... and ticklish! Please don't touch it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I usually throw sand into my opponents' eyes to blind them. I've heard humans have a similar trick called \"pocket sand.\" Truly intelligent creatures.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I really enjoy sand baths. They keep my skin just the way I like it: nice and dry.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 32,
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
  cubone: {
    species: 'Cubone',
    types: ['ground'],
    ribbons: ['smart', 'tough'],
    dexEntries: {
      blue: "Because it never removes its skull helmet, no one has ever seen this Pokémon's real face.",
      yellow: "Wears the skull of its deceased mother. Its cries echo inside the skull and come out as a sad melody.",
      gold: "If it is sad or lonely, the skull it wears shakes, and emits a plaintive and mournful sound.",
      silver: "It always wears the skull of its dead mother, so no one has any idea what its hidden face looks like.",
      crystal: "It lost its mother after its birth. It wears its mother's skull, never revealing its true face.",
      ruby: "Cubone pines for the mother it will never see again. Seeing a likeness of its mother in the full moon, it cries. The stains on the skull the Pokémon wears are made by the tears it sheds.",
      firered: "It wears the skull of its dead mother on its head. When it becomes lonesome, it is said to cry loudly.",
      diamond: "When it thinks of its dead mother, it cries. Its crying makes the skull it wears rattle hollowly.",
      heartgold: "If it is sad or lonely, the skull it wears shakes and emits a plaintive and mournful sound.",
      black: "When it thinks of its dead mother, it cries. Its crying makes the skull it wears rattle hollowly.",
      x: "It wears the skull of its dead mother on its head. When it becomes lonesome, it is said to cry loudly.",
      alphasapphire: "Cubone pines for the mother it will never see again. Seeing a likeness of its mother in the full moon, it cries. The stains on the skull the Pokémon wears are made by the tears it sheds.",
      moon: "The skull it wears on its head is that of its dead mother. According to some, it will evolve when it comes to terms with the pain of her death.",
      letsgoeevee: "Wears the skull of its deceased mother. Its cries echo inside the skull and come out as a sad melody.",
      sword: "When the memory of its departed mother brings it to tears, its cries echo mournfully within the skull it wears on its head.",
      brilliantdiamond: "When it thinks of its dead mother, it cries. Its crying makes the skull it wears rattle hollowly.",
      violet: "",
    },
    opinion: [
      "Its dex entries are always so sad... but I think it was one of the first Pokémon that got me into various Pokémon fan theories and stuff. As well as creepypastas, fan-made games, and so on.",
      "That said, I prefer the alternative explanation of Cubone using the bones of ancient Pokémon to make armor and crude weapons. Much nicer.",
      "Oh, and the design is also neat, with the skull and all.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Felis-Licht', url: 'https://www.deviantart.com/felis-licht/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }, { author: 'Sceptile', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi... um... welcome. I don't usually talk to strangers, but... you seem nice.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like quiet places. It's easier to hear little things... like the wind or distant footsteps.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I may not say much, but I always notice when someone needs help.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "It's okay if you're not feeling your best today. Tomorrow might surprise you.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I just sit here and watch everyone else having fun. It makes me smile.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Do you ever look at the night sky? I like full moons, but they always make me feel a little emotional.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Life can get tough sometimes. When it does, try to think about how much stronger you'll become because of it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "...these bones? Oh, I found them a long time ago. I thought they'd make pretty neat armor!",
        ],
      },
      {
        type: 'info',
        roll: [
          "I like to keep my helmet on all the time. I think I once saw a human trying to take a picture of me for some kind of card... I hope they didn't catch me without it.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 32,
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
  phanpy: {
    species: 'Phanpy',
    types: ['ground'],
    ribbons: ['cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "It swings its long snout around playfully, but because it is so strong, that can be dangerous.",
      silver: "As a sign of affection, it bumps with its snout. However, it is so strong, it may send you flying.",
      crystal: "During the deserted morning hours, it comes ashore where it deftly uses its trunk to take a shower.",
      ruby: "For its nest, Phanpy digs a vertical pit in the ground at the edge of a river. It marks the area around its nest with its trunk to let the others know that the area has been claimed.",
      firered: "As a sign of affection, it bumps with its snout. However, it is so strong, it may send you flying.",
      diamond: "It is strong despite its compact size. It can easily pick up and carry an adult human on its back.",
      heartgold: "It swings its long snout around playfully, but because it is so strong, that can be dangerous.",
      black: "It is strong despite its compact size. It can easily pick up and carry an adult human on its back.",
      x: "As a sign of affection, it bumps with its snout. However, it is so strong, it may send you flying.",
      alphasapphire: "Phanpy uses its long nose to shower itself. When others gather around, they thoroughly douse each other with water. These Pokémon can be seen drying their soaking-wet bodies at the edge of water.",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "It is strong despite its compact size. It can easily pick up and carry an adult human on its back.",
      violet: "It is far stronger than it appears. If a Phanpy is swinging its trunk around and your arm gets hit by it, your arm bone will shatter.",
    },
    opinion: [
      "Look at that adorable little face! Phanpy looks like a playful kid. I can imagine it running at people like real baby elephants do when they fake attacks. It's an adorable mental image.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi!! Oh! A new face! Come on, come on! Let's go explore! ...Wait, where were we going again?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I found a really cool rock earlier! ...I forgot where I left it, though.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Running is fun! Rolling is fun too! Actually... most things are fun!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I always try to help! Sometimes I make a mess first... but then I help clean it up!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Everyone keeps telling me to slow down. But what if something exciting happens while I'm walking?",
        ],
      },
      {
        type: 'info',
        roll: [
          "Hey! Wanna have a ride on my back? I might be small, but I'm actually super strong!",
        ],
      },
      {
        type: 'info',
        roll: [
          "I like giving little head bumps to those I like... I try to be gentle, but it doesn't always work.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 32,
        height: 40,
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
  trapinch: {
    species: 'Trapinch',
    types: ['ground'],
    ribbons: ['smart'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "Trapinch's nest is a sloped, bowl-like pit dug in sand. This Pokémon patiently waits for prey to tumble down the pit. Its giant jaws have enough strength to crush even boulders.",
      firered: "It lives in arid deserts. It makes a sloping pit trap in sand where it patiently awaits prey.",
      diamond: "It makes a conical pit in desert sand and lies in wait at the bottom for prey to come tumbling down.",
      heartgold: "Its nest is a sloped, bowl-like pit in the desert. Once something has fallen in, there is no escape.",
      black: "It makes a conical pit in desert sand and lies in wait at the bottom for prey to come tumbling down.",
      x: "It lives in arid deserts. It makes a sloping pit trap in sand where it patiently awaits prey.",
      alphasapphire: "Trapinch is a patient hunter. It digs an inescapable pit in a desert and waits for its prey to come tumbling down. This Pokémon can go a whole week without access to any water.",
      moon: "As it digs through the sand, its giant jaws crush any rocks that obstruct its path. It builds a funnel-shaped nest.",
      letsgoeevee: "",
      sword: "Its nest is a sloped, bowl-like pit in the desert. Once something has fallen in, there is no escape.",
      brilliantdiamond: "It makes a conical pit in desert sand and lies in wait at the bottom for prey to come tumbling down.",
      violet: "As it digs through the sand, its giant jaws crush any rocks that obstruct its path. It builds a funnel-shaped nest.",
    },
    opinion: [
      "There's a very specific reason why I like this little guy: its evolution line.",
      "As a kid, I could understand the concept of Caterpie transforming into Butterfly and stuff like that. Other pokémon just grew bigger, like adult versions. But this one? I had no idea what was going on with them.",
      "I discovered antlions through Trapinch and, with that, I learned that real-life bugs could transform in many different ways. I still love them for that!",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'JFain', url: '' }, { author: 'Caitemis', url: 'https://caitemis-art.tumblr.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome. I was wondering when someone would drop by. Feel free to stay for a while.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Some things can't be rushed. Waiting isn't the same as doing nothing.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Never get too stressed waiting for something to happen. Everything will come in due time.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Living in the desert teaches you something important: wasting energy is rarely a good idea.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes everyone else seems in a hurry. I wonder what they're afraid of missing.",
        ],
      },
      {
        type: 'info',
        roll: [
          "When I grow up, I'll be able to fly! Just wait and see.",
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
        width: 32,
        height: 24,
        cooldown: 4,
      },
    },
  },
};
