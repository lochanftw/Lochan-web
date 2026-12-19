const DRAGON_POKEMON = {
  dragonair: {
    species: 'Dragonair',
    types: ['dragon'],
    ribbons: ['beauty'],
    dexEntries: {
      blue: "A mystical Pokémon that exudes a gentle aura. Has the ability to change climate conditions.",
      yellow: "According to a witness, its body was surrounded by a strange aura that gave it a mystical look.",
      gold: "They say that if it emits an aura from its whole body, the weather will begin to change instantly.",
      silver: "Its crystalline orbs appear to give this Pokémon the power to freely control the weather.",
      crystal: "It is called the divine Pokémon. When its entire body brightens slightly, the weather changes.",
      ruby: "Dragonair stores an enormous amount of energy inside its body. It is said to alter weather conditions in its vicinity by discharging energy from the crystals on its neck and tail.",
      firered: "It is said to live in seas and lakes. Even though it has no wings, it has been seen flying occasionally.",
      diamond: "If its body takes on an aura, the weather changes instantly. It is said to live in seas and lakes.",
      heartgold: "They say that if it emits an aura from its whole body, the weather will begin to change instantly.",
      black: "If its body takes on an aura, the weather changes instantly. It is said to live in seas and lakes.",
      x: "Its crystalline orbs appear to give this Pokémon the power to freely control the weather.",
      alphasapphire: "Dragonair stores an enormous amount of energy inside its body. It is said to alter weather conditions in its vicinity by discharging energy from the crystals on its neck and tail.",
      moon: "From time immemorial, it has been venerated by agricultural peoples as an entity able to control the weather.",
      letsgoeevee: "According to a witness, its body was surrounded by a strange aura that gave it a mystical look.",
      sword: "This Pokémon lives in pristine oceans and lakes. It can control the weather, and it uses this power to fly into the sky, riding on the wind.",
      brilliantdiamond: "If its body takes on an aura, the weather changes instantly. It is said to live in seas and lakes.",
      violet: "It is called the divine Pokémon. When its entire body brightens slightly, the weather changes.",
    },
    opinion: [
      "Dragonair's form is graceful, but it's the little details that make the design look as graceful as it does. The wings, the orbs... so good.",
      "Dratini looks cute, but I'm not a big fan of Dragonite. It's not that the design is bad, it's just too different for me.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Emmuffin', url: 'https://twitter.com/Ernmuffin' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Welcome. Please don't mistake my silence for coldness. I simply enjoy peaceful company.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I like soaring through the skies. It brings me peace of mind and time to reflect.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Many creatures fear silence. I think that's because it's when they finally hear themselves.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The silence of the night. The stillness of a lake. Some kinds of beauty are rarely appreciated.",
        ],
      },
      {
        type: 'info',
        roll: [
          "While it's true I can alter the weather, I rarely do so. With great power comes great responsibility.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Some people chase storms. I prefer watching them pass.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "There's no need to hurry. The world has been here long before us, and it will remain long after.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 7,
        width: 48,
        height: 56,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 48,
        cooldown: 4,
      },
    },
  },
  gible: {
    species: 'Gible',
    types: ['dragon', 'ground'],
    ribbons: ['cute', 'tough', 'friendship'],
    dexEntries: {
      blue: "",
      yellow: "",
      gold: "",
      silver: "",
      crystal: "",
      ruby: "",
      firered: "",
      diamond: "It nests in small, horizontal holes in cave walls. It pounces to catch prey that stray too close.",
      heartgold: "It nests in horizontal holes warmed by geothermal heat. Foes who get too close can expect to be pounced on and bitten.",
      black: "It attacks using its huge mouth. While its attacks are powerful, it hurts itself out of clumsiness, too.",
      x: "It nests in horizontal holes warmed by geothermal heat. Foes who get too close can expect to be pounced on and bitten.",
      alphasapphire: "It nests in small, horizontal holes in cave walls. It pounces to catch prey that stray too close.",
      moon: "It skulks in caves, and when prey or an enemy passes by, it leaps out and chomps them. The force of its attack sometimes chips its teeth.",
      letsgoeevee: "",
      sword: "Gible prefers to stay in narrow holes in the sides of caves heated by geothermal energy. This way, Gible can stay warm even during a blizzard.",
      brilliantdiamond: "It nests in small, horizontal holes in cave walls. It pounces to catch prey that stray too close.",
      violet: "It nests in horizontal holes warmed by geothermal heat. Foes who get too close can expect to be pounced on and bitten.",
    },
    opinion: [
      "Gible was the first \"real dragon\" I ever had. Sure, Altaria was also on my Ruby team, but I mean one of those classic three-stage, hard-to-raise Dragon-types.",
      "I didn't get Gible because of its strength though. I just liked how it looked: 90% mouth.",
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'JFain', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! A visitor! Wanna see something awesome? I dug a tunnel! ...I forgot where it comes out though.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Don't underestimate me because of my size! I can still bite your ankles. And I bite real hard.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Hey! Check out this hole I dug! It's pretty warm in there. Isn't that cool?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you don't know what something is, bite it first. Then figure it out later.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "One day I'm gonna be the coolest dragon ever! Just wait!",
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
  hydreigon: {
    species: 'Hydreigon',
    types: ['dark', 'dragon'],
    ribbons: ['cool', 'tough', 'friendship'],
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
      black: "This brutal Pokémon travels the skies on its six wings. Anything that moves seems like a foe to it, triggering its attack.",
      x: "The heads on their arms do not have brains. They use all three heads to consume and destroy everything.",
      alphasapphire: "It responds to movement by attacking. This scary, three-headed Pokémon devours everything in its path!",
      moon: "",
      letsgoeevee: "",
      sword: "There are a slew of stories about villages that were destroyed by Hydreigon. It bites anything that moves.",
      brilliantdiamond: "",
      violet: "It's said that Hydreigon grew ferocious because people in times long past loathed it, considering it to be evil incarnate and attacking it relentlessly.",
    },
    opinion: [
      "The pre-evolutions look kinda silly (not a bad thing to me), but Hydreigon looks metal. I feel like the design would be better with four legs, but it's still good. I had one on my team, and it was a pain to raise haha.",
    ],
    credits: [{ author: 'baronessfaron', url: '' }, { author: 'JustAGunk', url: '<@1377429093997477928>' }, { author: 'Top_Kec', url: '@topkec.bsky.social' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Who are you? ...Stay if you want, but I'd recommend staying out of my sight. Otherwise, it'll be a very short visit.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I may be destructive, but at least I have a reason. Unlike your kind.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "They say all creatures have a survival instinct. Not you, apparently.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I don't enjoy senseless destruction. I just don't hesitate when it's necessary.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "The three of us rarely agree. Fortunately, today we all agree you're not worth attacking.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "If you're still standing here, perhaps you've got more courage than I first thought.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 6,
        width: 48,
        height: 72,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 40,
        height: 24,
        cooldown: 4,
      },
    },
  },
};
