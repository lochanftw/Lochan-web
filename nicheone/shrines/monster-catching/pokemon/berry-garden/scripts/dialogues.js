const ZIGZAGOON_DIALOGUES = {
  "firstvisit_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "Oh! Hello! Welcome to the Berry Garden!",
        action: 'nextdialogue-firstvisit_1',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "...",
        action: 'nextdialogue-firstvisit_1',
      },
      3: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Wait. Are you here for my \"help needed\" notice?",
        action: 'nextdialogue-firstvisit_1',
      },
      4: {
        pokemon: 'zigzagoon',
        expression: 'inspired',
        text: "Great! I've been super busy these days with the garden. I was starting to think nobody would answer my help request...",
        action: 'nextdialogue-firstvisit_1',
      },
      5: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "...but you came! Thanks!",
        action: 'nextdialogue-firstvisit_1',
      },
      6: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "About a couple of months ago I started working on this garden to grow berries in it.",
        action: 'nextdialogue-firstvisit_1',
      },
      7: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "They're delicious and very helpful for all kinds of ailments. They can also be used for many other purposes too!",
        action: 'nextdialogue-firstvisit_1',
      },
      8: {
        pokemon: 'zigzagoon',
        expression: 'worried',
        text: "Recently I've been hearing about Pokémon going mad and attacking others.",
        action: 'nextdialogue-firstvisit_1',
      },
      9: {
        pokemon: 'zigzagoon',
        expression: 'worried',
        text: "<span class=\"dialogue-item-name\">Rescue Teams</span> have been dispatched here and there to help, but the Guild doesn't have nearly enough members to cover all the requests.",
        action: 'nextdialogue-firstvisit_1',
      },
      10: {
        pokemon: 'zigzagoon',
        expression: 'determined',
        text: "I'm not the adventurous type, but I still wanted to help!",
        action: 'nextdialogue-firstvisit_1',
      },
      11: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "That's why I started this garden: to provide them with berries they can use in their travels. And maybe even get other Pokémon to join the Guild!",
        action: 'nextdialogue-firstvisit_1',
      },
      12: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "So how about we get started? It's easy! You harvest berries, plant them, water them, wait for them to grow aaaand repeat!",
        action: 'nextdialogue-firstvisit_1',
      },
      13: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "You can try it with those five trees I planted yesterday.",
        action: 'nextdialogue-firstvisit_1',
      },
      14: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Well, of course there's more to it, like selling them, using mulches, growing new species...",
        action: 'nextdialogue-firstvisit_1',
      },
      15: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "But don't worry! I'll write all the important stuff in the <span class=\"dialogue-item-name\">Field Guides</span> so you can check it later.",
        action: 'nextdialogue-firstvisit_1',
      },
      16: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: " Oh, and don't forget to visit the <span class=\"dialogue-item-name\">Shop</span>! Maybe <span class=\"dialogue-item-name\">Kecleon</span> will hurry knowing there are customers waiting haha. Well, talk to you later!",
        action: 'enddialogue-firstvisit_1',
        secondaryActions: 'activateflag-introduction,unlockguide-berrygarden,unlockguide-berries,unlockguide-planting,unlockguide-harvesting,unlockguide-encyclopedia,unlockguide-gardenhelper',
      },
    },
  },
  "visitshopreminder_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Have you visited <span class=\"dialogue-item-name\">Kecleon's Shop</span> already?",
        action: 'nextdialogue-visitshopreminder_1',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "It's right there, inside the big tree. I think you should drop by to say hi!",
        action: 'enddialogue-visitshopreminder_1',
      },
    },
  },
  "firstmutationavailable_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Have you ever heard about mutations?",
        action: 'nextdialogue-firstmutationavailable_1',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Recently I've been reading a book about berries and it mentions that new ones can grow when planting certain species together.",
        action: 'nextdialogue-firstmutationavailable_1',
      },
      3: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "Apparently it's rare, but it'd be cool if it happened here!",
        action: 'nextdialogue-firstmutationavailable_1',
      },
      3: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Why don't you try planting a <span class=\"dialogue-item-name\">Pecha</span> and an <span class=\"dialogue-item-name\">Oran</span> in the same group of plots?",
        action: 'nextdialogue-firstmutationavailable_1',
      },
      4: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Or maybe a <span class=\"dialogue-item-name\">Chesto</span> and a <span class=\"dialogue-item-name\">Persim</span>? I've heard those are a good combination too!",
        action: 'enddialogue-firstmutationavailable_1',
        secondaryActions: 'activateflag-firstmutationavailable,unlockguide-mutations',
      },
    },
  },
  "newmutationavailable_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Oh, you have a <span class=\"dialogue-item-name\">${parentBerry}</span> berry? I feel like I've read about a mutation that came from it.",
        action: 'nextdialogue-newmutationavailable_1',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "Maybe you should try planting it next to different types of berries.",
        action: 'enddialogue-newmutationavailable_1',
        secondaryActions: 'activateflag-newmutationavailable',
      },
    },
  },
  "giftwildplains_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Hi! Have you visited the shop already?",
        action: 'nextdialogue-giftwildplains_1',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "<span class=\"dialogue-item-name\">Katrina</span> has just returned and we can now buy <span class=\"dialogue-item-name\">Friend Areas</span>. Isn't that awesome?",
        action: 'nextdialogue-giftwildplains_1',
      },
      3: {
        pokemon: 'zigzagoon',
        expression: 'inspired',
        text: "Now we'll be able to visit different regions and make new friends!",
        action: 'nextdialogue-giftwildplains_1',
      },
      4: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "I bet if they try our berries they'll love to help us with the garden.",
        action: 'nextdialogue-giftwildplains_1',
      },
      5: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Who knows? Maybe if we get enough Pokémon to join us, we'll even be able to help <span class=\"dialogue-item-name\">Rescue Teams</span> more directly.",
        action: 'nextdialogue-giftwildplains_1',
      },
      6: {
        pokemon: 'zigzagoon',
        expression: 'happy',
        text: "One can only hope!",
        action: 'nextdialogue-giftwildplains_1',
      },
      7: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Oh, by the way. I thought this could be useful to achieve that. Let's check the <span class=\"dialogue-item-name\">Maps</span> and go somewhere!",
        action: 'enddialogue-giftwildplains_1',
        secondaryActions: 'activateflag-giftwildplains,unlockguide-maps,unlockguide-befriending,receivewildplains',
      },
    },
  },
  "z_1": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "We're having great weather today, don't you think? I bet our berries will grow beautifully!",
        action: 'enddialogue-z_1',
      },
    }
  },
  "z_2": {
    type: 'filler',
    conditions: [{ type: 'flag', condition: 'friendareasunlocked', value: true }],
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Do you think a Water-type Pokémon would be able to easily water the plants?",
        action: 'nextdialogue-z_2',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'inspired',
        text: "I've been thinking a lot lately about the potential of different types.",
        action: 'enddialogue-z_2',
      },
    }
  },
  "z_3": {
    type: 'filler',
    conditions: [{ type: 'flag', condition: 'shopopen', value: true }],
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Have you ever tried mulches? Kecleon says they do wonders to berries!",
        action: 'nextdialogue-z_3',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "Maybe we could use a Rich mulch to get more berries? Or a Sticky mulch to not lose any?",
        action: 'nextdialogue-z_3',
      },
      3: {
        pokemon: 'zigzagoon',
        expression: 'dizzy',
        text: "Argh! I can't decide!",
        action: 'enddialogue-z_3',
      },
    }
  },
  "z_4": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'inspired',
        text: "Sometimes I wonder what it would be like to go on an adventure!",
        action: 'nextdialogue-z_4',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "But then I remember how dangerous it is after the strange events that are driving Pokémon mad. Curiosity leaves immediately.",
        action: 'enddialogue-z_4',
      },
    }
  },
  "z_5": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "These three boxes?",
        action: 'nextdialogue-z_5',
      },
      2: {
        pokemon: 'zigzagoon',
        expression: 'normal',
        text: "I have plans for them, but I ain't telling you yet!",
        action: 'enddialogue-z_5',
      },
    }
  },
};

const HELPER_DIALOGUES = {
  "d_1": {
    type: 'daily',
    roll: {
      1: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Oh! There you are! I've found a berry while I was tending to the garden. Isn't it neat?",
        action: 'nextdialogue-d_1',
      },
      2: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Here, you can have it. I hope it grows into a beautiful tree!",
        action: 'enddialogue-d_1',
        secondaryActions: 'randomhelperberry',
      },
    }
  },
  "h_1": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'helper',
        expression: 'normal',
        text: "I'm so glad to be in this garden! I hope others join us in the future.",
        action: 'enddialogue-h_1',
      },
    }
  },
  "h_2": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Do you think the weather could affect the way berries grow?",
        action: 'nextdialogue-h_2',
      },
      2: {
        pokemon: 'helper',
        expression: 'normal',
        text: "I haven't noticed any changes yet.",
        action: 'enddialogue-h_2',
      },
    }
  },
  "h_3": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Hmm... I've been thinking how else I could help around here?",
        action: 'nextdialogue-h_3',
      },
      2: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Watering the plants? Ensuring no berries fall to the ground?",
        action: 'nextdialogue-h_3',
      },
      3: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Once I find what my strong suit is, I'll let you know!",
        action: 'enddialogue-h_3',
      },
    }
  },
  "h_4": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'helper',
        expression: 'normal',
        text: "Sometimes I wonder what living in a different Friend Area would be like.",
        action: 'enddialogue-h_4',
      },
    }
  },
};

const SHOP_DIALOGUES = {
  "s_1": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Have you tried using our mulches?",
        action: 'nextdialogue-s_1',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "They can make your berries grow faster or in larger quantities.",
        action: 'nextdialogue-s_1',
      },
      3: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "They even increase the chances of mutations! Worth a shot, right?",
        action: 'enddialogue-s_1',
      },
    }
  },
  "s_2": {
    type: 'filler',
    conditions: [{ type: 'flag', condition: 'friendareasunlocked', value: true }],
    roll: {
      1: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Make sure to stock a good variety of Friend Areas.",
        action: 'nextdialogue-s_2',
      },
      2: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "You wouldn't want to miss the chance of a rare Pokémon joining you, would you now?",
        action: 'enddialogue-s_2',
      },
    }
  },
  "s_3": {
    type: 'filler',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Why do I sell berries at four times the buy price?",
        action: 'nextdialogue-s_3',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Trade secret!",
        action: 'enddialogue-s_3',
      },
    }
  },
  "s_4": {
    type: 'filler',
    conditions: [{ type: 'flag', condition: 'friendareasunlocked', value: true }],
    roll: {
      1: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "I'm still working with the provider that prepares Friend Areas for us.",
        action: 'nextdialogue-s_4',
      },
      2: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "If all goes well, we might get some new stuff for your friend to live in!",
        action: 'enddialogue-s_4',
      },
    }
  },
  "s_5": {
    type: 'filler',
    conditions: [{ type: 'flag', condition: 'friendareasunlocked', value: true }],
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "We've been considering increasing our product variety, but we still need to investigate what possibilities are out there.",
        action: 'nextdialogue-s_5',
      },
      2: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "The possibilities are clear, he just can't decide.",
        action: 'nextdialogue-s_5',
      },
      3: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "...",
        action: 'enddialogue-s_5',
      },
    }
  },
  "shoplockedgreeting_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Welcome! Welcome! How may I help you?",
        action: 'nextdialogue-shoplockedgreeting_1',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "...",
        action: 'nextdialogue-shoplockedgreeting_1',
        secondaryActions: 'activateflag-shopvisited',
      },
      3: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "At least \"how may I help you\" as long as it's not by selling something.",
        action: 'nextdialogue-shoplockedgreeting_1',
      },
      4: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "I'm still getting everything ready. Why don't you come back tomorrow?",
        action: 'nextdialogue-shoplockedgreeting_1',
      },
      5: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "I'm sure you can grow some berries in the meantime!",
        action: 'nextdialogue-shoplockedgreeting_1',
      },
      6: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "You'll need money, and selling berries could be a good way to earn it!",
        action: 'nextdialogue-shoplockedgreeting_1',
      },
      7: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "See you then!",
        action: 'enddialogue-shoplockedgreeting_1',
        secondaryActions: 'activateflag-shopvisited',
      },
    },
  },
  "shopstilllocked_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Sorry! I'm still busy setting everything up.",
        action: 'nextdialogue-shopstilllocked_1',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Can you come back tomorrow?",
        action: 'enddialogue-shopstilllocked_1',
      },
    },
  },
  "shopunlockedgreeting_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Welcome! How may I help you?",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Oh, it's you! As you can see we're finally open.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      3: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Feel free to browse our wares to see if there's anything you like.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      4: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "We specialize in berries, buying them and also selling mulches you can use to improve their growth.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      5: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Or at least, that's our specialty so far.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      6: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "My sister has been contacting new providers and she said she's found THE THING.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      7: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Not sure what that thing will be, but I'm sure it'll be interesting. She's the adventurous one, and she has a keen eye for these things.",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      8: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "She'll be back in a couple of days. In the meantime, enjoy your shopping!",
        action: 'nextdialogue-shopunlockedgreeting_1',
      },
      9: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Oh, and make sure you don't sell all your berries! How else would you plant new trees?",
        action: 'enddialogue-shopunlockedgreeting_1',
        secondaryActions: 'activateflag-shopopen,unlockguide-shop,unlockguide-mulches',
      },
    },
  },
  "friendareasreminder_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Enjoying your shopping?",
        action: 'nextdialogue-friendareasreminder_1',
      },
      2: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "My sister will be back tomorrow, so you'll soon be enjoying it even more!",
        action: 'nextdialogue-friendareasreminder_1',
      },
      3: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Just make sure you save up money. If what I've heard is true, you're going to need it.",
        action: 'enddialogue-friendareasreminder_1',
        secondaryActions: 'activateflag-friendareasreminder',
      },
    },
  },
  "friendareasunlockedgreeting_1": {
    type: 'event',
    roll: {
      1: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Oh, there you are! Let me introduce you to-",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      2: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Hiya! Welcome to our shop!",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      3: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Oh, you're not new around here?",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      4: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "...yes, they're regulars in our shop. In fact, most of our berries are from them.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      5: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Anyway, as I was saying! Let me introduce you to my sister, Katrina! She came back with plenty of goods for you to check.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      6: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Pleased to meet ya! My brother probably told you already, but I just came back after getting a great deal with a new provider.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      7: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "The whole thing has been a mess but ended up being a success, so who cares!",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      8: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Point is, we now sell Friend Areas! We don't buy them back though. Gotta think of the Pokémon that might already be living in them.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      9: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "If you don't know what they are, they're these beautiful places created to perfectly meet the living requirements of different Pokémon.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      10: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Once you buy them you'll be able to go out, find some Pokémon and get them to live in them.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      11: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "But I'm pretty sure little <span class=\"dialogue-item-name\">Ziggy</span> already took some notes about all of this.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      12: {
        pokemon: 'kecleon',
        expression: 'normal',
        text: "Don't give nicknames to our customers, sis!",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      13: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Aw, come on! Don't be so stiff!",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      14: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "Oh, by the way, she left a little while ago. She had something for you, so you should go find her later.",
        action: 'nextdialogue-friendareasunlockedgreeting_1',
      },
      15: {
        pokemon: 'kecleon_purple',
        expression: 'normal',
        text: "For now, have a couple of <span class=\"dialogue-item-name\">Friend Areas</span> to get started and enjoy your shopping!",
        action: 'enddialogue-friendareasunlockedgreeting_1',
        secondaryActions: 'activateflag-friendareasunlocked,unlockguide-friendareas,receivefirstfriendareas',
      },
    },
  },
};

const DIALOGUES = {
  ...ZIGZAGOON_DIALOGUES,
  ...HELPER_DIALOGUES,
  ...SHOP_DIALOGUES,
};
