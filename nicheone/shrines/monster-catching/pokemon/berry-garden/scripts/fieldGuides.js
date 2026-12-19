const FIELD_GUIDES = {
  berrygarden: {
    name: "Berry Garden",
    description: [
      "Welcome to the Berry Garden!",
      "For the past few months I've been creating this game in my Pokémon shrine, playing around with a variety of mechanics introduced by the franchise. While the main piece of the game is the Berry Garden, the Maps and Friend Areas serve as complements to it.",
      "Within the Berry Garden you'll be able to grow berries in real time, collect new species and use them for several purposes.",
      "The Friend Areas, once unlocked, will allow you to have your own collection of Pokémon. If you only want to check them, they have a Demo mode.",
      "Last but not least, the Maps will let you visit the different regions of the Pokémon world so you can discover them and see which Pokémon can be found in each route. You can just do some tourism but, if you're also playing with the Berry Garden, you will be able to get Pokémon to join your team as well.",
      "These are slow-paced games. They focus on collecting berries and Pokémon while enjoying the music and taking a trip down memory lane. If that's your thing, I hope you like them!",
    ],
  },
  berries: {
    name: "Berries",
    description: [
      "Berries are small, delicious fruits beloved by all Pokémon. In most cases they're found in the wild, but they can also be cultivated.",
      "Different types of berries are obtained through different means. Your garden helper might find some of them. Others can be obtained through mutations. And a few can only be received as a reward if you prove to be good at gardening.",
      "They have multiple uses beyond being edible: curing ailments, crafting, serving as pigments... Being so versatile, they can sell for quite a bit, especially if they are rare ones.",
      "Make sure to obtain a variety of them and to keep a good amount in your Bag. You never know when they'll be useful!"
    ],
  },
  planting: {
    name: "Planting",
    description: [
      "The best way to increase the amount of berries you have is by replanting some. If you have any in your Bag, you'll be able to do so. It's easy!",
      "First, start by selecting an empty plot. You can do so by clicking on it or using the keyboard to navigate through the plots (WASD and Enter keys). That will let you pick a berry from your Bag. If you plant different types next to each other you might find a surprise when harvesting, so try experimenting with them.",
      "After planting the berry, a little bump will appear in the soil. It'll be dry, though, so you'll have to water it. Select that dry plot again and you'll be able to do so. Did you notice how the colour changed? That will tell you which plots need to be watered and which ones are fine. You won't be able to water a plot that isn't dry.",
      "Watering your berries will surely increase your yield. And who knows? It might even give you high quality berries one of these days!",
      "Once you're done with planting and watering, all that's left to do is wait. Berries can take hours or even days to grow, so make sure to come back regularly to see how they're doing."
    ],
  },
  harvesting: {
    name: "Harvesting",
    description: [
      "Once your berries are fully grown, you'll be able to harvest them by selecting the trees.",
      "To do so, you can either click on a tree or use the keyboard to navigate through the plots (WASD and Enter keys).",
      "After selecting a tree, a dialogue box will show you how many you can harvest as well as any other nice surprises. The yield will depend on many factors, such as whether you watered the plant or not, any mulches used, or the berries planted around the one you're harvesting.",
      "Make sure not to leave your trees waiting for too long or most of their berries will drop and be lost. It won't happen for at least a full day... but it's an unpleasant surprise if it does.",
    ],
  },
  encyclopedia: {
    name: "Berry Encyclopedia",
    description: [
      "In the Berry Encyclopedia you can read all sorts of data about the berries you've collected so far.",
      "New berry entries will be unlocked as soon as you obtain new species. To start with, you will be able to see their image, name, description and rarity. The rarity is especially interesting here. Berries with a higher rarity will sell for higher prices and they'll work better when trying to get Pokémon to join your team.",
      "Below that you'll see the Characteristics of the berry, which include its flavour and the Pokémon types that like it (Grass, Bug, Rock, etc.). The types of Pokémon depend on the flavour so, if you're already familiar with berries, you might be able to guess which ones you need for a specific type. Besides that, the rarer the berry, the more types that will like it.",
      "The last panel contains information about its Growth. That is, how long it takes to grow (since planting time), how long it takes for the soil to dry again, and the yield. It will also include statistics about how many you've planted or how you've been able to obtain that berry.",
      "The Growth section will have multiple pieces of information locked when you discover a berry for the first time. As you keep planting it or finding new ways to obtain it, those pieces will be unlocked.",
      "Wouldn't it be nice to have a complete Berry Encyclopedia? At the very least, you're sure to get something for trying!",
    ],
  },
  gardenhelper: {
    name: "Garden Helper",
    description: [
      "Your garden helper Pokémon is someone always present in the garden to support you.",
      "Once per day, they will give you a berry if you talk to them. You can do so by clicking on them or using the keyboard (H and Enter to show the next dialogue). The species they can find varies depending on the type of your helper Pokémon (Fire, Water, Bug, etc.). Most new berries are obtained this way, so make sure to talk to your helper every day you visit the garden.",
      "While some berries can be found by any Pokémon type (Oran, Leppa, etc.), others are exclusive to specific ones (Wacan, Passho, etc.). Make sure to try different types of helpers and be patient if they don't find an exclusive berry on their first day.",
      "Some Pokémon might have two types. In that case, the type that counts for the Berry Garden is the first one. For example, Zubat would be considered a Poison-type because its types are Poison/Flying. There are a couple of exceptions to this rule: Normal/Flying and Normal/Fairy. For those specific combinations, the type taken into account is the second, given how rare it is to find Pokémon that have Flying or Fairy as their first type.",
      "Zigzagoon will always be there for you if there's no one else, so don't worry if that happens. After all, it'll take a while before new Pokémon join your team.",
      "And who knows? They might find new ways to assist you in the future!",
    ],
  },
  shop: {
    name: "Kecleon's Shop",
    description: [
      "Kecleon's Shop is a great place for buying and selling all sorts of items. And they're always trying to expand their variety of items, so make sure you check it frequently.",
      "To visit the Shop, click on it or use the keyboard (T). Its menus can be navigated with the mouse or with the WASD, Enter and Escape keys. When buying and selling, the amount can be changed with the AD keys. Finally, the sections can be navigated with the QE keys.",
      "Before you can buy anything, you'll need to earn some money first. You can do so by selling items (mainly berries) in the shop. Open the Sell menu and select the item you want to sell. Then, choose the amount with the +/- buttons next to it and sell it.",
      "Be careful when selling berries though. If you sell too many, you won't have enough for planting, so you'll have to buy some or wait for your garden helper to give you new ones. Buying berries costs much more than what they sell for, so you want to keep an eye out for that.",
      "Once you have money, you'll be able to buy things. Open the Buy menu and follow the same steps you did when selling. If you've run out of a specific type of berry, you can buy it in the shop. All the species you've unlocked so far will be available for purchase... they'll be pricey though!",
      "Enjoy your shopping!",
    ],
  },
  mulches: {
    name: "Mulches",
    description: [
      "Mulches can be applied to berries in order to increase their yield, growth speed, chances of mutation, etc. They can be bought at Kecleon's Shop.",
      "If you have any mulches in your Bag, all you have to do is click on a plot that has a berry planted on it and select the mulch you want to use. A plot can only be mulched once, so choose wisely.",
      "Overall, there are four groups of mulches based on their effect: Boost/Turbo, Rich, Wonder/Miracle and Sticky. Some of them will unlock as you discover new berries, so make sure to check every now and then.",
      "Boost and Turbo mulches start speeding up the growth of berries from the moment they're applied. They have different levels of rarity. When applying one of these mulches, make sure the rarity of the mulch is equal to or higher than the rarity of the berry. If it's lower, it won't have an effect. If it's higher, it won't work extra well; you've just wasted extra money!",
      "Rich mulches increase the yield of berries. However, they won't compensate for any lack of watering, so make sure you water your berries at least once if you want to get the highest possible yield. They also have different rarities, which work the same way as Boost/Turbo mulches.",
      "Wonder and Miracle mulches increase the chances of getting mutations from your planted berries. They will only have an effect if you apply them to a berry that can produce a mutation. For example, an Oran berry that has been planted next to a Pecha.",
      "Lastly, the Sticky mulch ensures berries don't fall to the ground, no matter how much time passes. Use this mulch if you're going to be out for a few days and don't want to lose any berries.",
      "Happy mulching!",
    ],
  },
  mutations: {
    name: "Mutations",
    description: [
      "Sometimes, planting certain berries together within the same group of three plots might result in new species growing from any of the trees. This is known as a mutation.",
      "It's hard to know what combinations will result in a mutation. Your best bet is always mixing species rather than having them neatly separated. At worst, you'll have a colourful garden. And at best, a new type of berry.",
      "Every now and then, Zigzagoon will also give you hints about new mutations you can obtain with your berries. You'll have to excuse her though; she tends to remember only one berry at a time!",
      "Even if you plant the right combination of species together, mutations won't always happen. If you're certain that a specific combination should produce a mutation but you're not getting lucky, consider using a Wonder or Miracle mulch to increase the chances of it happening.",
      "If you want to get started, you can try some beginner-friendly mixes, such as Pecha with Oran or Chesto with Persim. Good luck!"
    ],
  },
  friendareas: {
    name: "Friend Areas",
    description: [
      "Friend Areas are special locations designed specifically to house Pokémon in them.",
      "If you want new Pokémon to join your team, you will have to unlock the Friend Area they require beforehand. To do so, visit Kecleon's Shop and choose the one you want. You can only have one of each type, so they'll disappear from the shop as soon as you buy them.",
      "Once a Pokémon starts living in one of your Friend Areas, you'll be able to pay them a visit. Go to the <a href=\"/Lochan-web/nicheone/shrines/monster-catching/pokemon/friend-areas\" target=\"_blank\">Friend Areas</a> map and choose the area they live in. Once in there, you can click on any Pokémon to see what they have to say, ask them to help you in the garden or release them.",
      "Each Friend Area has a maximum capacity. If an area is full, no more Pokémon will be able to live in it. When this happens, you will have to choose someone living in that area and release them.",
      "Oh, and one last tip: if you want to know which Pokémon can live in an area before buying it, you can use their Demo mode. Go to the main page of the Friend Areas. At the top-right corner, use the dropdown to select the Demo mode. You'll be able to see all of them and check the lists of Pokémon that require it."
    ],
  },
  maps: {
    name: "Maps",
    description: [
      "The Maps will let you visit different regions from all over the world. In them, you'll be able to find new Pokémon and get them to join your team.",
      "First, go to the main <a href=\"/Lochan-web/nicheone/shrines/monster-catching/pokemon/maps\" target=\"_blank\">Maps</a> page and select a region (Hoenn, Kanto, etc.). Within it, you can either do some tourism or look around for Pokémon. If you're aiming for the latter, select the \"Catch 'Em All!\" mode and a location in the central map (e.g. Route 120).",
      "After doing so, an image of the location will appear next to the map. Below it, you'll have a list of areas where you can search (Grass, Sea, etc.). Make sure to check different locations but keep in mind that, after a few attempts in the same location, Pokémon will stop appearing and you'll have to return the next day to find more.",
      "The Encounters tab that appears under the location image is also interesting. It will show you all the Pokémon you've seen or befriended within the selected location, as well as the ones you haven't encountered yet.",
      "Can you find every Pokémon that appears in all the locations? What about getting everyone to join your team?"
    ],
  },
  befriending: {
    name: "Making Friends",
    description: [
      "It's time to start making friends! Now that you have Friend Areas and berries, you can visit the Maps and get new Pokémon to join your team.",
      "After selecting a location in the map and an area within it, you'll be able to look around for Pokémon. When you encounter one, you'll be able to see if it's possible for you to befriend them or not. If you have the right Friend Area and a berry they like, you can try your luck. Otherwise, you'll be told what you're missing, so you'll have to try again once you have those.",
      "Let's say you have everything necessary for the Pokémon you've encountered. To try to befriend them, you'll have to give them one of the berries you have in your Bag. Choose the one you'd like to use and see if you get lucky. If you do, they'll be waiting for you in their preferred Friend Area. If you don't... better luck next time!",
      "Berries of higher rarity will have higher chances of getting Pokémon to join you. On top of that, some Pokémon can be picky and it might be hard to get them to join you even if they liked the berry you gave them. This can be the case for evolved Pokémon or starters. You only have one chance per encounter, so don't be stingy when choosing what berry you give them!",
      "If the Pokémon you encounter is already present in one of your Friend Areas, a small tick will appear at the top-right corner of the image. Keep an eye on it if you want to avoid duplicates.",
      "Remember that different types of Pokémon can find new berry species once they become your garden helper, so make sure to have a variety of friends. Besides, the more, the merrier!"
    ],
  },
};
