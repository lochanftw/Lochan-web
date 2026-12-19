const GHOST_POKEMON = {
  
  gastly: {
    species: 'Gastly',
    types: ['ghost', 'poison'],
    ribbons: ['smart', 'friendship'],
    dexEntries: {
      blue: "Almost invisible, this gaseous Pokémon cloaks the target and puts it to sleep without notice.",
      yellow: "Said to appear in decrepit, deserted buildings. It has no real shape as it appears to be made of a gas.",
      gold: "With its gas-like body, it can sneak into any place it desires. However, it can be blown away by wind.",
      silver: "Its thin body is made of gas. It can envelop an opponent of any size and cause suffocation.",
      crystal: "It wraps its opponent in its gas-like body, slowly weakening its prey by poisoning it through the skin.",
      ruby: "Gastly is largely composed of gaseous matter. When exposed to a strong wind, the gaseous body quickly dwindles away. Groups of this Pokémon cluster under the eaves of houses to escape the ravages of wind.",
      firered: "A being that exists as a thin gas. It can topple an Indian elephant by enveloping the prey in two seconds.",
      diamond: "This Pokémon's body is 95% made up of gases, which are blown away by strong gusts of wind.",
      heartgold: "With its gas-like body, it can sneak into any place it desires. However, it can be blown away by wind.",
      black: "Born from gases, anyone would faint if engulfed by its gaseous body, which contains poison.",
      x: "Its body is made of gas. Despite lacking substance, it can envelop an opponent of any size and cause suffocation.",
      alphasapphire: "Gastly is largely composed of gaseous matter. When exposed to a strong wind, the gaseous body quickly dwindles away. Groups of this Pokémon cluster under the eaves of houses to escape the ravages of wind.",
      moon: "Although Gastly is barely visible, when it's near, a faint sweet smell lingers.",
      letsgoeevee: "Said to appear in decrepit, deserted buildings. It has no real shape, as it appears to be made of a gas.",
      sword: "Born from gases, anyone would faint if engulfed by its gaseous body, which contains poison.",
      brilliantdiamond: "This Pokémon's body is 95 percent made up of gases. The Pokémon can be blown away by strong gusts of wind.",
      violet: "Its body is made of gas. Despite lacking substance, it can envelop an opponent of any size and cause suffocation.",
    },
    opinion: [
      "While Gengar is my favourite from this evolutive line, I still love Gastly. I'm always eager to reach every game's location where it spawns because I know I'll find a buddy there. It always brings me joy when I catch one!",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'JFain', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hi! Oh! A new face! Don't worry, I only prank visitors... most of the time.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Boo!... Oh. You didn't even flinch. Tough crowd.",
        ],
      },
      {
        type: 'info',
        roll: [
          "People say I'm sweet. Or was it the scent of my poison? Huh. Want to help me figure it out?",
        ],
      },
      {
        type: 'info',
        roll: [
          "You know? I'm actually pretty cuddly. It's just that my hugs tend to suffocate people hehehe...",
        ],
      },
      {
        type: 'info',
        roll: [
          "I hate windy days. You would, too, if you were made of gas!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I scare myself by accident. Don't ask how.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I'm not all gas. I have a soul too, just like everyone else. Well... mine formed from someone else's. Hehehe...",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If I were white, do you think people would mistake me for a cloud? Bet it'd make scaring people so much easier!",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 48,
        height: 56,
        cooldown: 0,
      },
      sleep: {
        frames: 8,
        width: 24,
        height: 56,
        cooldown: 0,
      },
    },
  },
  haunter: {
    species: 'Haunter',
    types: ['ghost', 'poison'],
    ribbons: ['cool', 'friendship'],
    dexEntries: {
      blue: "Because of its ability to slip through block walls, it is said to be from another dimension.",
      yellow: "By licking, it saps the victim's life. It causes shaking that won't stop until the victim's demise.",
      gold: "In total darkness, where nothing is visible, Haunter lurks, silently stalking its next victim.",
      silver: "Its tongue is made of gas. If licked, its victim starts shaking constantly until death eventually comes.",
      crystal: "It hides in the dark, planning to take the life of the next living thing that wanders close by.",
      ruby: "Haunter is a dangerous Pokémon. If one beckons you while floating in darkness, you must never approach it. This Pokémon will try to lick you with its tongue and steal your life away.",
      firered: "If you get the feeling of being watched in darkness when nobody is around, Haunter is there.",
      diamond: "It can slip through any obstacle. It lurks inside walls to keep an eye on its foes.",
      heartgold: "In total darkness, where nothing is visible, Haunter lurks, silently stalking its next victim.",
      black: "It likes to lurk in the dark and tap shoulders with a gaseous hand. Its touch causes endless shuddering.",
      x: "If you get the feeling of being watched in darkness when nobody is around, Haunter is there.",
      alphasapphire: "Haunter is a dangerous Pokémon. If one beckons you while floating in darkness, you must never approach it. This Pokémon will try to lick you with its tongue and steal your life away.",
      moon: "It fears the light and revels in the dark. It may be on the verge of extinction in cities that stay brightly lit at night.",
      letsgoeevee: "By licking, it saps the victim's life. It causes shaking that won't stop until the victim's demise.",
      sword: "Its tongue is made of gas. If licked, its victim starts shaking constantly until death eventually comes.",
      brilliantdiamond: "It can slip through any obstacle. It lurks inside walls to keep an eye on its foes.",
      violet: "In total darkness, where nothing is visible, Haunter lurks, silently stalking its next victim.",
    },
    opinion: [
      "I think Haunter is the only Pokémon that sometimes accompanies me even though it's not fully evolved. It's a shame that its evolution behind trading. Not all games have glitches to exploit and I don't have anyone to trade with.",
      "Either way, I still love Haunter, so I'm 100% keeping one on my team even if it never becomes a Gengar.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'PhillipsYoung', url: 'https://twitter.com/PhilliYoung196' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Hehehe... Welcome! Don't worry, I only bite... if it makes the joke funnier.",
        ],
      },
      {
        type: 'introduction',
        roll: [
          "I've been practicing dramatic entrances. Want to see one? ...No? Too late!",
        ],
      },
      {
        type: 'introduction',
        roll: [
          "I don't prank people because I'm mean. I prank them because their reactions are priceless!",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some people say my licks give you the shivers. Others say they drain your life. Come here... let's find out who's right!",
        ],
      },
      {
        type: 'info',
        roll: [
          "I like phasing through walls to peek at people for no reason. ...Nah, that's a lie. I do it to scare them hehehe.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Can you lend me a hand? I think I've misplaced one of mine.",
        ],
      },
      {
        type: 'introduction',
        roll: [
          "You should always smile before scaring someone. It makes the whole experience much friendlier.",
        ],
      },
      {
        type: 'info',
        roll: [
          "People can be so rude. Sometimes I beckon them over and they just run away! Sure, I was planning to prank them... but that's still rude!",
        ],
      },
      {
        type: 'info',
        roll: [
          "My eyes can come off too, just like my hands. Look!... Wait, where did you go? Oh, right. I can't see without them.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Sometimes I like playing with puppets. Mine just happen to be alive. Hehehe... Want to join?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Cities have way too many lights nowadays! People should think more about the environment... and about me. I hate bright lights.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 4,
        width: 32,
        height: 56,
        cooldown: 0,
      },
      sleep: {
        frames: 6,
        width: 32,
        height: 56,
        cooldown: 0,
      },
    },
  },
  gengar: {
    species: 'Gengar',
    types: ['ghost', 'poison'],
    ribbons: ['cool', 'friendship'],
    dexEntries: {
      blue: 'Under a full moon, this Pokémon likes to mimic the shadows of people and laugh at their fright.',
      yellow: 'A Gengar is close by if you feel a sudden chill. It may be trying to lay a curse on you.',
      gold: 'It steals heat from its surroundings. If you feel a sudden chill, it is certain that a Gengar appeared.',
      silver: 'To steal the life of its target, it slips into the prey\'s shadow and silently waits for an opportunity.',
      crystal: 'Hiding in people\'s shadows at night, it absorbs their heat. The chill it causes makes the victims shake.',
      ruby: 'Sometimes, on a dark night, your shadow thrown by a streetlight will suddenly and startlingly overtake you. It is actually a Gengar running past you, pretending to be your shadow.',
      firered: 'It is said to emerge from darkness to steal the lives of those who become lost in mountains.',
      diamond: 'It hides in shadows. It is said that if Gengar is hiding, it cools the area by nearly 10 degrees F.',
      heartgold: 'It steals heat from its surroundings. If you feel a sudden chill, it is certain that a Gengar appeared.',
      black: 'The leer that floats in darkness belongs to a Gengar delighting in casting curses on people.',
      x: 'It hides in shadows. It is said that if Gengar is hiding, it cools the area by nearly 10 degrees Fahrenheit.',
      alphasapphire: 'Sometimes, on a dark night, your shadow thrown by a streetlight will suddenly and startlingly overtake you. It is actually a Gengar running past you, pretending to be your shadow.',
      moon: 'It apparently wishes for a traveling companion. Since it was once human itself, it tries to create one by taking the lives of other humans.',
      letsgoeevee: 'A Gengar is close by if you feel a sudden chill. It may be trying to lay a curse on you.',
      sword: 'On the night of a full moon, if shadows move on their own and laugh, it must be Gengar\'s doing.',
      brilliantdiamond: 'It hides in shadows. It is said that in rooms where Gengar is hiding, the temperature drops by nearly 10 degrees Fahrenheit.',
      violet: 'Hiding in people\'s shadows at night, it absorbs their heat. The chill it causes makes the victims shake.',
    },
    opinion: [
      "Gengar is my all-time favourite. It probably sounds mainstream, but I'm not changing my tastes to look cool. Too old for that.",
      "The main reason I grew to like Gengar is because the first time I got one, it felt magical. It was thanks to a glitch in Pokémon Yellow, so no wonder it felt so special lol",
      "I had no idea how it happened back then because I was a kid and the internet wasn't much of a thing, so I couldn't look it up either. If I recall correctly, it was a pretty high level, so it carried my team through the game, which was great for me because I was never into the battling aspect of the franchise.",
      "After that, I always tried to get a Gengar. It's not always possible because I need to trade Haunter and I like having the Gengar that evolves from the Haunter I caught, but I keep trying.",
      "I also have quite a bit of Gengar merchandise. It's the best part of liking something that lots of people like.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Huh? Who are you? Heh. I'm usually the one surprising others. Not bad, kid.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Relax. If I wanted to haunt you, you'd know by now.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Too bad you spotted me before I noticed you. I would've loved to give you a good ol' scare!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Where there's light, there are shadows for me to lurk in. I always try to stay positive hehehe...",
        ],
      },
      {
        type: 'info',
        roll: [
          "The worst part about hiding in people's shadows is when they step on you. But hey, their screams always give me a good chuckle. Worth it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "You know what's funny? Most people are already scared before I even do anything.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I love horror movies. They're a great source of inspiration for my illusions. Wanna see some?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Shadows make excellent hiding spots. People never think to look inside one.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some people don't like having me around, but I'd say the chills I give are pretty useful during summer hehehe...",
        ],
      },
      {
        type: 'info',
        roll: [
          "My tongue is insanely long. Makes me wonder... was I a Lickitung in a past life? ...Nah.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The best pranks are the ones where nobody gets hurt. Well... nobody too badly.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I wonder why everyone's so attached to their bodies. Sure, they're fun when I borrow them, but not THAT fun.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 8,
        width: 32,
        height: 40,
        cooldown: 8,
      },
      sleep: {
        frames: 2,
        width: 32,
        height: 40,
        cooldown: 8,
      },
    },
  },
};