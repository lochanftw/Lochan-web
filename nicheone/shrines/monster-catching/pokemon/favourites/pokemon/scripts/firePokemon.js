const FIRE_POKEMON = {
  charizard: {
    species: 'Charizard',
    types: ['fire', 'flying'],
    ribbons: ['cool', 'friendship'],
    dexEntries: {
      blue: "Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.",
      yellow: "When expelling a blast of super hot fire, the red flame at the tip of its tail burns more intensely.",
      gold: "If Charizard becomes furious, the flame at the tip of its tail flares up in a whitish-blue color.",
      silver: "Breathing intense, hot flames, it can melt almost anything. Its breath inflicts terrible pain on enemies.",
      crystal: "It uses its wings to fly high. The temperature of its fire increases as it gains experience in battle.",
      ruby: "Charizard flies around the sky in search of powerful opponents. It breathes fire of such great heat that it melts anything. However, it never turns its fiery breath on any opponent weaker than itself.",
      firered: "Its wings can carry this Pokémon close to an altitude of 4,600 feet. It blows out fire at very high temperatures.",
      diamond: "It is said that Charizard's fire burns hotter if it has experienced harsh battles.",
      heartgold: "If Charizard becomes furious, the flame at the tip of its tail flares up in a light blue shade.",
      black: "It is said that Charizard's fire burns hotter if it has experienced harsh battles.",
      x: "When expelling a blast of superhot fire, the red flame at the tip of its tail burns more intensely.",
      alphasapphire: "Charizard flies around the sky in search of powerful opponents. It breathes fire of such great heat that it melts anything. However, it never turns its fiery breath on any opponent weaker than itself.",
      moon: "",
      letsgoeevee: "When this Pokémon expels a blast of superhot fire, the red flame at the tip of its tail burns more intensely.",
      sword: "It spits fire that is hot enough to melt boulders. It may cause forest fires by blowing flames.",
      brilliantdiamond: "It is said that Charizard's fire burns hotter if it has experienced harsh battles.",
      violet: "It uses its wings to fly sky-high. The more experience it gains in battle, the greater the temperature at which its flames burn.",
    },
    opinion: [
      "Charizard is my favourite starter from the first generation and one of my all-time favourites in that category. Back then I used to be more into Fire-type starters. Nowadays I prefer Grass-type ones.",
      "That said, I wish they stopped putting Charizard everywhere. It's getting a bit tiring, in my opinion. I like the Mega Charizard X's colour scheme though.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: '0palite', url: 'https://zeropalart.tumblr.com/' }, { author: 'Emboarger', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "You're welcome here. Just don't expect me to go easy on you.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Strength isn't something you're born with. You earn it every single day.",
        ],
      },
      {
        type: 'introduction',
        roll: [
          "Sometimes people mistake confidence for arrogance. I suppose that's their problem.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You should learn to pick your fights. Bullying the weak won't make you stronger!",
        ],
      },
      {
        type: 'info',
        roll: [
          "We all make mistakes. Like starting forest fires. But the important thing is owning up to them so we can improve.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My fire can melt almost anything, but I prefer to save it for worthy opponents. Don't worry, you don't seem to fall into that category... unless you'd like to prove me wrong.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 40,
        height: 48,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 48,
        cooldown: 4,
      },
    },
  },
  vulpix: {
    species: 'Vulpix',
    types: ['fire'],
    ribbons: ['cute', 'friendship'],
    dexEntries: {
      blue: "At the time of birth, it has just one tail. The tail splits from its tip as it grows older.",
      yellow: "Both its fur and its tails are beautiful. As it grows, the tails split and form more tails.",
      gold: "As it develops, its single white tail gains color and splits into six. It is quite warm and cuddly.",
      silver: "If it is attacked by an enemy that is stronger than itself, it feigns injury to fool the enemy and escapes.",
      crystal: "As its body grows larger, its six warm tails become more beautiful, with a more luxurious coat of fur.",
      ruby: "At the time of its birth, Vulpix has one white tail. The tail separates into six if this Pokémon receives plenty of love from its Trainer. The six tails become magnificently curled.",
      firered: "While young, it has six gorgeous tails. When it grows, several new tails are sprouted.",
      diamond: "It controls balls of fire. As it grows, its six tails split from their tips to make more tails.",
      heartgold: "As it develops, its single white tail gains color and splits into six. It is quite warm and cuddly.",
      black: "It controls balls of fire. As it grows, its six tails split from their tips to make more tails.",
      x: "When it is born, it has just one snow-white tail. The tail splits from its tip as it grows older.",
      alphasapphire: "Inside Vulpix's body burns a flame that never goes out. During the daytime, when the temperatures rise, this Pokémon releases flames from its mouth to prevent its body from growing too hot.",
      moon: "From its mouth spew flames that seem to resemble the spirits of the deceased. Some people mistakenly think this fire is a ghost.",
      letsgoeevee: "Both its fur and its tails are beautiful. As it grows, the tails split and form more tails.",
      sword: "While young, it has six gorgeous tails. When it grows, several new tails are sprouted.",
      brilliantdiamond: "It controls balls of fire. As it grows, its six tails split from their tips to make more tails.",
      violet: "As its body grows larger, its six warm tails become more beautiful, with a more luxurious coat of fur.",
    },
    opinion: [
      "Few Pokémon can match Vulpix in a cuteness contest for me. Part of that is because it's been around since the first generation. But also... it looks so soft and warm to cuddle!"
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! Hello! I don't think we've met before. I'm really happy you came!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Playing catch with your tails is extra fun when you have as many as I do!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "There are so many nice smells around here. I wonder where they all come from.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I love cuddling with my friends! The more, the warmer hehe",
        ],
      },
      {
        type: 'info',
        roll: [
          "Being strong must be nice, but sometimes intelligence works even better!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Do you think campfires get lonely after everyone goes home?",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes I like to check on my tails. You never know when a new one might grow!",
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
  ninetales: {
    species: 'Ninetales',
    types: ['fire'],
    ribbons: ['beauty', 'friendship'],
    dexEntries: {
      blue: "Very smart and very vengeful. Grabbing one of its many tails could result in a 1000-year curse.",
      yellow: "According to an enduring legend, 9 noble saints were united and reincarnated as this Pokémon.",
      gold: "Some legends claim that each of its nine tails has its own unique type of special mystical power.",
      silver: "Its nine beautiful tails are filled with a wondrous energy that could keep it alive for 1,000 years.",
      crystal: "It is said to live a thousand years, and each of its tails is loaded with supernatural powers.",
      ruby: "Ninetales casts a sinister light from its bright red eyes to gain total control over its foe's mind. This Pokémon is said to live for a thousand years.",
      firered: "It has nine long tails and fur that gleams gold. It is said to live for 1,000 years.",
      diamond: "Its nine tails are said to be imbued with a mystic power. It can live for a thousand years.",
      heartgold: "Some legends claim that each of its nine tails has its own unique type of special mystical power.",
      black: "Its nine tails are said to be imbued with a mystic power. It can live for a thousand years.",
      x: "It has nine long tails and fur that gleams gold. It is said to live for 1,000 years.",
      alphasapphire: "Legend has it that Ninetales came into being when nine wizards possessing sacred powers merged into one. This Pokémon is highly intelligent—it can understand human speech.",
      moon: "Said to live for a thousand years, this Pokémon uses its supernatural abilities to manipulate fire. It can burn its prey to a crisp as it pleases.",
      letsgoeevee: "According to an enduring legend, nine noble saints were united and reincarnated as this Pokémon.",
      sword: "It is said to live 1,000 years, and each of its tails is loaded with supernatural powers.",
      brilliantdiamond: "Its nine tails are said to be imbued with a mystic power. The Pokémon is said to live for 1,000 years.",
      violet: "It has nine long tails and fur that gleams gold. It is said to live for 1,000 years.",
    },
    opinion: [
      "Ninetales is so graceful even though its design is much simpler than some modern ones. I've loved its look since I was a kid.",
      "It appeared in an episode from the Pokémon series that I found very beautiful, even if it was kinda sad. Waiting for her trainer for centuries. And the part of not being able to leave due to her being bound to his Poké Ball... it took me a good while to get that concept out of my mind when I was a child.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'baronessfaron', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome. Not everyone finds their way here. Perhaps that means your visit was meant to be.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I've watched countless seasons come and go. Every one of them had something worth remembering.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "People often fear what they don't understand. I've grown used to that.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Many friendships have blossomed throughout my life. I still cherish their memories. Don't let the fear of loss keep you from opening your heart to others.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes we must be patient. Time often reveals what haste would destroy.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Choose your words and actions wisely. Some things can never be undone.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 14,
        width: 40,
        height: 40,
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
};
