const ROCK_POKEMON = {
  omanyte: {
    species: 'Omanyte',
    types: ['rock', 'water'],
    ribbons: ['smart'],
    dexEntries: {
      blue: "Although long extinct, in rare cases, it can be genetically resurrected from fossils.",
      yellow: "An ancient Pokémon that was recovered from a fossil. It swims by cleverly twisting its 10 tentacles about.",
      gold: "Revived from an ancient fossil, this Pokémon uses air stored in its shell to sink and rise in water.",
      silver: "This Pokémon from ancient times is said to have navigated the sea by adeptly twisting its 10 tentacles.",
      crystal: "In prehistoric times, it swam on the sea floor, eating plankton. Its fossils are sometimes found.",
      ruby: "Omanyte is one of the ancient and long-since-extinct Pokémon that have been regenerated from fossils by people. If attacked by an enemy, it withdraws itself inside its hard shell.",
      firered: "A prehistoric Pokémon that lived in the primordial sea, it swims by twisting its 10 tentacles about.",
      diamond: "A Pokémon that was resurrected from a fossil using modern science. It swam in ancient seas.",
      heartgold: "Revived from an ancient fossil, this Pokémon uses air stored in its shell to sink and rise in water.",
      black: "A Pokémon that was resurrected from a fossil using modern science. It swam in ancient seas.",
      x: "A prehistoric Pokémon that lived in the primordial sea, it swims by twisting its 10 tentacles about.",
      alphasapphire: "Omanyte is one of the ancient and long-since-extinct Pokémon that have been regenerated from fossils by people. If attacked by an enemy, it withdraws itself inside its hard shell.",
      moon: "",
      letsgoeevee: "An ancient Pokémon that was recovered from a fossil. It swam by cleverly twisting its 10 tentacles about.",
      sword: "Because some Omanyte manage to escape after being restored or are released into the wild by people, this species is becoming a problem.",
      brilliantdiamond: "",
      violet: "It's a Pokémon that was resurrected from a fossil using modern science. It swam in ancient seas.",
    },
    opinion: [
      "As a kid, I was more of a Kabuto girl. It was always a tough choice though, because I like pretty much every fossil introduced for one reason or another.",
      "By the way, I quite enjoyed writing Omanyte's dialogues. Slightly cranky and old characters are always fun."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Frostdrop1', url: '' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Ah, a visitor. It's always nice to meet someone who appreciates history... even if they don't realize they're looking at it.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Everyone seems to be in such a hurry these days. The world isn't going anywhere.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I've seen many things change over the years. Some for the better... some, I'm still not convinced about.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Young Pokémon are always chasing the next exciting thing. I prefer taking my time.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "They say old habits die hard. Personally, I don't see any reason they should.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some scientists say my species went extinct millions of years ago. I disagree.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Don't mistake me for some kind of octopus! I have ten tentacles, not just eight. Oh, and the shell.",
        ],
      },
      {
        type: 'info',
        roll: [
          "My shell does much more than just keep me safe. It also helps me float. And it looks pretty stylish, if you ask me.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Back in my day, we had all the good stuff. Not like this modern science, bringing fossils back to life. What's the point of that anyway?",
        ],
      },
      {
        type: 'info',
        roll: [
          "People often ask me for words of wisdom. I don't have much to say, but they keep asking anyway.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I usually live on the seafloor. I'm only visiting an old friend here.",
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
  kabuto: {
    species: 'Kabuto',
    types: ['rock', 'water'],
    ribbons: ['cool', 'smart'],
    dexEntries: {
      blue: "A Pokémon that was resurrected from a fossil found in what was once the ocean floor eons ago.",
      yellow: "A Pokémon that was recovered from a fossil. It uses the eyes on its back while hiding on the sea floor.",
      gold: "On rare occasions, some have been found as fossils which they became while hiding on the ocean floor.",
      silver: "This Pokémon lived in ancient times. On rare occasions, it has been discovered as a living fossil.",
      crystal: "Three hundred million years ago, it hid on the sea floor. It also has eyes on its back that glow.",
      ruby: "Kabuto is a Pokémon that has been regenerated from a fossil. However, in extremely rare cases, living examples have been discovered. The Pokémon has not changed at all for 300 million years.",
      firered: "This Pokémon was regenerated from the fossil of an ancient creature. It protects itself with a hard shell.",
      diamond: "It is thought to have inhabited beaches 300 million years ago. It is protected by a stiff shell.",
      heartgold: "On rare occasions, some have been found as fossils which they became while hiding on the ocean floor.",
      black: "It is thought to have inhabited beaches 300 million years ago. It is protected by a stiff shell.",
      x: "It is thought to have inhabited beaches 300 million years ago. It is protected by a stiff shell.",
      alphasapphire: "Kabuto is a Pokémon that has been regenerated from a fossil. However, in extremely rare cases, living examples have been discovered. The Pokémon has not changed at all for 300 million years.",
      moon: "",
      letsgoeevee: "A Pokémon that was recovered from a fossil. It used the eyes on its back while hiding on the seafloor.",
      sword: "This species is almost entirely extinct. Kabuto molt every three days, making their shells harder and harder.",
      brilliantdiamond: "It is thought to have inhabited beaches 300 million years ago. It is protected by a sturdy shell.",
      violet: "",
    },
    opinion: [
      "I used to pick Kabuto over Omanyte just because of their respective evolutions. Kabutops looked way cooler with the scythes.",
      "That said, I prefer Kabuto over Kabutops because the little eyes on top looked silly to me. I thought they were fake ones, but apparently they're not."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Frostdrop1', url: '' }, { author: 'Gã€œ', url: 'https://bsky.app/profile/justtr4sh.pmd.social' }, { author: 'anomalocaris', url: 'https://twitter.com/radiodonta_lord' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "Oh! Huh? Were you talking to me? Sorry... I got distracted. Welcome!",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes I get so busy thinking that I forget what I was thinking about.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Everyone else seems to notice things much sooner than I do. I usually catch up eventually.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I don't usually stray far from the sea, but today I'm visiting a friend who lives here.",
        ],
      },
      {
        type: 'info',
        roll: [
          "If you ever see me lying on my back, please flip me over. It's not a nap... I just can't get back up.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Sometimes it takes me a while to notice that things have changed. Like the passage of time... or how species evolve.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Have you ever heard the expression \"having eyes in the back of your head\"? Well... I actually do! It's pretty handy.",
        ],
      },
      {
        type: 'info',
        roll: [
          "I shed my shell every few days. It's like getting a haircut... except the new one grows back even tougher. Mammals can't compete with that!",
        ],
      },
      {
        type: 'info',
        roll: [
          "People say my species has barely changed over millions of years. If something already works, why change it?",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 3,
        width: 24,
        height: 24,
        cooldown: 4,
      },
      sleep: {
        frames: 2,
        width: 24,
        height: 16,
        cooldown: 4,
      },
    },
  },
  aerodactyl: {
    species: 'Aerodactyl',
    types: ['rock', 'flying'],
    ribbons: ['tough'],
    dexEntries: {
      blue: "A ferocious, prehistoric Pokémon that goes for the enemy's throat with its serrated saw-like fangs.",
      yellow: "A savage Pokémon that died out in ancient times. It was resurrected using DNA taken from amber.",
      gold: "A vicious Pokémon from the distant past, it appears to have flown by spreading its wings and gliding.",
      silver: "This vicious Pokémon is said to have flown in ancient skies while shrieking high-pitched cries.",
      crystal: "In prehistoric times, this Pokémon flew freely and fearlessly through the skies.",
      ruby: "Aerodactyl is a Pokémon from the age of dinosaurs. It was regenerated from genetic material extracted from amber. It is imagined to have been the king of the skies in ancient times.",
      firered: "It was regenerated from a dinosaur's genetic matter that was found in amber. It flies with high-pitched cries.",
      diamond: "A Pokémon that roamed the skies in the dinosaur era. Its teeth are like saw blades.",
      heartgold: "A vicious Pokémon from the distant past, it appears to have flown by spreading its wings and gliding.",
      black: "A Pokémon that roamed the skies in the dinosaur era. Its teeth are like saw blades.",
      x: "It was regenerated from a dinosaur's genetic matter that was found in amber. It flies with high-pitched cries.",
      alphasapphire: "Aerodactyl is a Pokémon from the age of dinosaurs. It was regenerated from genetic material extracted from amber. It is imagined to have been the king of the skies in ancient times.",
      moon: "In ancient times, it ruled the skies. A widely accepted theory is that it went extinct due to a large meteor impact.",
      letsgoeevee: "A savage Pokémon that died out in ancient times. It was resurrected using DNA taken from amber.",
      sword: "This is a ferocious Pokémon from ancient times. Apparently even modern technology is incapable of producing a perfectly restored specimen.",
      brilliantdiamond: "It's a Pokémon that roamed the skies in the dinosaur era. Its teeth are like saw blades.",
      violet: "",
    },
    opinion: [
      "I didn't remember its Pokédex entries being so aggressive, huh. All I recall was that, as a kid, I thought Aerodactyl looked cool.",
      "Back then, I wished it had an evolution. It sort of does now with its Mega Evolution. A bit too spiky for me, but I like the Pokédex description saying that the regular Aerodactyl is an imperfect version (due to the resurrection process) while the Mega Evolution is the original form."
    ],
    credits: [{ author: 'Chunsoft', url: 'https://www.spike-chunsoft.com/' }, { author: 'Caitemis', url: 'https://caitemis-art.tumblr.com/' }],
    dialogues: [
      {
        type: 'introduction',
        roll: [
          "...You're braver than most. Fine. Stay if you want. Hopefully, for your sake, it won't be a short-lived visit.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Don't mistake silence for kindness... or hostility. Sometimes I just don't feel like talking.",
        ],
      },
      {
        type: 'regular',
        roll: [
          "I may look intimidating, but that's only because I actually am dangerous.",
        ],
      },
      {
        type: 'info',
        roll: [
          "You know why I build my nests in the mountains? Peace and quiet.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Some say I walk slowly. Why would I, when I can just fly?",
        ],
      },
      {
        type: 'regular',
        roll: [
          "Flying above the clouds is much quieter than listening to everyone down here.",
        ],
      },
      {
        type: 'info',
        roll: [
          "Humans call me a prehistoric predator. Heh. Prey is much easier to catch when it doesn't see you coming.",
        ],
      },
    ],
    animation: {
      idle: {
        frames: 8,
        width: 40,
        height: 64,
        cooldown: 0,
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