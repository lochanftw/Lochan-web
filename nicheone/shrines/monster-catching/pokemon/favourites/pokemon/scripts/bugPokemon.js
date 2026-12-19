const BUG_POKEMON = {
  caterpie: {
    species: 'Caterpie',
    types: ['bug'],
    ribbons: ['cute'],
    dexEntries: {
      blue: "Its short feet are tipped with suction pads that enable it to tirelessly climb slopes and walls.",
      yellow: "If you touch the feeler on top of its head, it will release a horrible stink to protect itself.",
      gold: "For protection, it releases a horrible stench from the antenna on its head to drive away enemies.",
      silver: "Its feet have suction cups designed to stick to any surface. It tenaciously climbs trees to forage.",
      crystal: "It crawls into foliage where it camouflages itself among leaves that are the same color as its body.",
      ruby: "Caterpie has a voracious appetite. It can devour leaves bigger than its body right before your eyes. From its antenna, this Pokémon releases a terrifically strong odor.",
      firered: "It is covered with a green skin. When it grows, it sheds the skin, covers itself with silk, and becomes a cocoon.",
      diamond: "It releases a stench from its red antenna to repel enemies. It grows by molting repeatedly.",
      heartgold: "For protection, it releases a horrible stench from the antennae on its head to drive away enemies.",
      black: "It releases a stench from its red antenna to repel enemies. It grows by molting repeatedly.",
      x: "For protection, it releases a horrible stench from the antennae on its head to drive away enemies.",
      alphasapphire: "Caterpie has a voracious appetite. It can devour leaves bigger than its body right before your eyes. From its antenna, this Pokémon releases a terrifically strong odor.",
      moon: "It's easy to catch, and it grows quickly, making it one of the top recommendations for novice Pokémon Trainers.",
      letsgoeevee: "If you touch the feeler on top of its head, it will release a horrible stink to protect itself.",
      sword: "For protection, it releases a horrible stench from the antenna on its head to drive away enemies.",
      brilliantdiamond: "It releases a stench from its red antennae to repel enemies. It grows by molting repeatedly.",
      violet: "",
    },
    opinion: [
      "I like finding Caterpie look-alikes in real life. It always makes me smile. I remember being super happy as a kid because I found a lot of them in our school garden. The gardener was right there too, and he was probably not-so-happy.",
      "Anyways, Caterpie looks super cute with its big, beady eyes. And it's tiny. Perfection."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Frostdrop1', url: '' }, { author: 'baronessfaron', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! H-hi! You surprised me... Welcome! Um... please don't sneak up on me like that again.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I try to be brave! ...It works a little better on sunny days.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I climb to the top of a tree just to see how big the forest is!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Some birds think Caterpie make tasty snacks... so I try not to look too snack-shaped.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Maaaan... I could eat a leaf or two. Or a hundred. The forest is full of them, I'm sure nobody will notice!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Oh! I found a leaf with a funny shape earlier. I almost ate it before I remembered I wanted to keep it.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My feet are pretty neat! They let me cling tightly to almost any surface, but I can still let go whenever I want.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Woah! You startled me a little... hehe. Please be careful. Sometimes I give off a really awful smell when I get scared. I don't mean to... it just happens.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 10,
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
  shuckle: {
    species: 'Shuckle',
    types: ['bug', 'rock'],
    ribbons: ['smart', 'cute'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "The Berries it stores in its vase-like shell decompose and become a gooey liquid.",
      silver: "It stores Berries inside its shell. To avoid attacks, it hides beneath rocks and remains completely still.",
      crystal: "The fluid secreted by its toes carves holes in rocks for nesting and can be mixed with Berries to make a drink.",
      ruby: "Shuckle quietly hides itself under rocks, keeping its body concealed inside its hard shell while eating berries it has stored away. The berries mix with its body fluids to become a juice.",
      firered: "It stores Berries inside its shell. To avoid attacks, it hides beneath rocks and remains completely still.",
      diamond: "It stores berries in its shell. The berries eventually ferment to become delicious juices.",
      heartgold: "The berries it stores in its vase-like shell decompose and become a gooey liquid.",
      black: "It stores berries in its shell. The berries eventually ferment to become delicious juices.",
      x: "The berries stored in its jar-like shell eventually become a thick, pulpy juice.",
      alphasapphire: "Shuckle quietly hides itself under rocks, keeping its body concealed inside its hard shell while eating berries it has stored away. The berries mix with its body fluids to become a juice.",
      moon: "",
      letsgoeevee: "",
      sword: "It stores berries inside its shell. To avoid attacks, it hides beneath rocks and remains completely still.",
      brilliantdiamond: "It stores berries in its shell. The berries mix with its body fluids to become delicious juices.",
      violet: "",
    },
    opinion: [
      "There are no thoughts in Shuckle's head and its little silly face shows it.",
      "The berry juice mechanic from the second generation was completely unnecessary but a nice touch. I love when they add these little details that make the games reflect their own lore."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! Hello there... You're welcome to stay as long as you'd like. I certainly don't mind.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I was going to do something today... Hmm... It'll come back to me eventually.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The berries taste even better if you're patient enough to wait. Apparently... I'm very patient.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like listening to everyone else's stories. They're usually much more exciting than mine.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My shell is much tougher than it looks. It's surprisingly cozy, too.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I forget whether I already had lunch... so I just have another one.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I like storing berries inside my shell to eat them later. But sometimes I forget they're there... and they turn into juice. Oh well.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Did you know the juice I make is healthy and nutritious? I love sharing it with others.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes people wonder how I carry so many berries inside my shell. Honestly... so do I.",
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
        height: 24,
        cooldown: 4,
      },
    },
  },
  leavanny: {
    species: 'Leavanny',
    types: ['bug', 'grass'],
    ribbons: ['cute', 'beauty'],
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
      black: "Upon finding a small Pokémon, it weaves clothing for it from leaves, using the cutters on its arms and sticky silk.",
      x: "Upon finding a small Pokémon, it weaves clothing for it from leaves by using the sticky silk secreted from its mouth.",
      alphasapphire: "It keeps its eggs warm with heat from fermenting leaves. It also uses leaves to make warm wrappings for Sewaddle.",
      moon: "",
      letsgoeevee: "",
      sword: "",
      brilliantdiamond: "",
      violet: "It fashions clothing from woven leaves. Though gentle in disposition, it will show no mercy to foes who target young Pokémon.",
    },
    opinion: [
      "I like the entire evolution line, but I think Leavanny is the one I like the most. Sewaddle is super cute, Swadloon looks like it's going through an emo phase, and Leavanny comes out gracefully.",
      "I also love that Leavanny just goes around sewing clothes for random Pokémon."
    ],
    credits: [{ author: 'baronessfaron', url: '' }, { author: 'Gã€œ', url: 'https://bsky.app/profile/justtr4sh.pmd.social' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh, a newcomer! Come and join us for a while. Everyone is welcome here.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I always keep a few extra leaves nearby. You never know when someone might need a warm blanket.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Watching young Pokémon grow up is one of life's greatest joys.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "It's amazing what you can create with a little patience... and a few carefully stitched leaves.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I love sewing and never miss a chance to do it. If you ever need new clothes, I'd be happy to make them for you.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Nothing warms my heart more than seeing the little ones living happily together here.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I enjoy making clothes for others. Everyone deserves something made with love, just for them.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Little ones should be able to explore the world without worrying. That's what grown-ups are for.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 32,
        height: 64,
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
};
