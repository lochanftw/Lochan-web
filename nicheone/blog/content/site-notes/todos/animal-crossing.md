# Animal Crossing ToDos

These are the things I'll focus on for the game. I tried to break it down into versions so I can focus on having a decent base before switching to more complex parts. Otherwise I'll just keep leaving things half-baked lol

Each of the sections are broken down into specific parts of the game (sprites, sounds, conversations, etc.).

## Alpha Version

For the sprites:
- Different fruits, even if the trees are the same.
- Different types of flowers, aiming to have as many as the original games, even if not all the colors are there.
- A decent variety of NPCs, especially different species, even if not all of the characters are available.
- A basic version of the outside of a house. Maybe multiple ones, but at least one.

For the day loop:
- Having a day cycle where the time passes at a higher speed than real life, simulating the day cycle with slight changes in the game colors.
- Changing the day and month as time passes. Although it won't show in the game, the season will change based on the date.
- Having rain as the only weather effect. The probability of rain changes depending on the month.

For the audio:
- Different tracks play depending on the in-game hour.
- Different versions of the tracks play depending on the in-game weather.
- Minimal SFX when interacting with items.

For the UI:
- There's a menu to turn the sound on/off.
- There's a menu to check the credits.
- There's an inventory to check picked items, even if they can't be used yet and there are no limitations on how many items can be carried.

For the NPC conversations:
- They will be randomly chosen from a set of dialogues, meaning they will eventually repeat, but won't always be said in the same order. As I write more over time, it will become less noticeable that they repeat.
- They will vary depending on various NPC parameters: personality, species, hobbies, theme, friendship level and number of times spoken that day. Each NPC might have exclusive conversations. Also, each NPC will have three hobbies instead of one (as it's in real Animal Crossing games) to make it less repetitive.
- They will vary depending on various in-game parameters: current week day, month, season and weather.
- Some of them will have more complexity, with options to choose from that will lead to different responses. However, this will only have one level of depth. That is, no questions after questions.
- Some NPCs might make requests to the player. These will be simple requests such as asking for a specific fruit or flower.
- There will be basic phone calls available. These will just be a setup for future shopping functionalities.

For the game actions:
- It will be possible to move the character around the map.
- It will be possible to interact with other map elements to shake trees, pick items and talk to NPCs.
- Shaking trees will make the fruit drop. Picking fruit and/or flowers will remove them from the map, but they won't regrow until the game is refreshed.
- The NPCs will change. I haven't decided if they'll change on every page refresh or if it'll be every real-time day. This way it'll be possible to see more of them.
- The NPCs will be able to move on their own, even if the pathfinding isn't too perfect.
- The game will autosave basic information, such as the inventory, current date and information related to NPC interactions.

## Beta Version

For the sprites:
- Having water in the form of lakes and rivers.
- Having more tree types. At least pines, but possibly palm trees as well.
- Having more flower colors.
- Adding new NPCs and any missing species from the Alpha Version.
- Adding new house exteriors.
- Adding main building exteriors, such as the store and museum. It will likely not be all of the buildings and it will still not be possible to enter. These will just be there to make progress on that part.
- Adding sprites for watering and shoveling.
- Adding sprites for growing flowers.

For the day loop:
- Having the snow weather effect. This will only be available during winter.
- Having sprite variations to simulate different seasons (pink trees, white ground, etc.).
- Preventing the weather and daylight effects from affecting the UI elements.

For the audio:
- Playing different versions of the tracks when it's snowing.
- Being able to play K.K. Slider tracks, possibly in the form of a portable music player.
- Adding more SFX, likely focused on playing sounds when talking, walking and approaching water.
- Smoothing the transition between soundtracks that happens when the hour changes. I might even use a bell sound to do so.

For the UI:
- Improving the inventory UI to limit the amount of items that can be carried. This will be done after it becomes possible to sell items.
- The UI will become more cohesive, possibly with transitions, SFX and nicer colors.
- The UI controls (the tabs at the top, the clock, etc.) will hide while walking. I'll also improve them to make them more cohesive and relevant, such as changing the action icon depending on what the interaction is about (picking an item, talking, etc.).
- Stopping the time when the game is paused. Also very neat for chilling to a specific tune.

For the conversations:
- Some conversations will simulate quizzes by asking questions based on previous responses, leading to different outcomes.
- There will be new request types such as delivering things between NPCs and handling new item types depending on what's available at each stage of development.
- New conversation rolls will be added.
- All NPCs will have their own set of exclusive conversations to make them more unique. As we befriend them, we will get to know more about them. Reaching certain friendship levels will prompt them to make special gifts as well.

For the stores/museum:
- It will be possible to buy/sell things through the phone. This will be the way to go until at least one store is available.
- It will be possible to donate things to the museum through the phone, same as it happens with stores. Only fossils will be available in this version though.

For the game actions:
- It will be possible to plant and water flowers.
- Flowers and fruit will regrow on their own.
- Fossils will be diggable using the shovel.
- It will be possible to run. The animation will be the same, but the player will move faster. NPCs will move at walking speed.
- More game data will be saved, such as the money owned, the fossils collected, etc. Anything new added in this version.

## Version 1

This piece is still a WIP as it's hard to see so far into the future while being in the Alpha Version.

For the sprites:
- Improve the existing sprites. The previous versions focused on adding new things, even if they didn't look that good. No idea how this will go as I'm not a pixel artist.
- Improve the existing animations, such as the ones for running or picking items.
- Add emotions to be used during conversations.
- Add sprites for fish and bugs, as well as any other needed for catching them. Likely not all of the species.
- Adding sprites for growing trees.
- Add sprites for key NPCs (Isabelle, Tom Nook, Blathers, etc.). No idea who will be there though.
- Create the interior of houses and buildings. I don't have this very planned, but it'll probably be done using 2D icons of the furniture or hand-drawn interiors rather than pixel art (I just don't have that skill). Still, if I go with this, then it'll be presented similar to point-and-click or dating sims, where you have a background and can interact with things or talk to people (the NPCs around).
- A better/bigger map. Depending on how this version goes, I might need to create my own map editor to do so.

For the conversations:
- Key NPCs, such as Tom Nook, Isabelle and the like will have their own conversation rolls. They will also have special requests to progress in the game.
- Villagers will be able to make more complex requests. As in, the kind that take more time to fulfill, such as wanting to collect certain types of furniture, asking for specific bugs/fish, playing hide-and-seek, meeting at their house, etc. Depending on how this version goes, I might include multiple-NPC requests, which will be requests that send you to do different things for different villagers in the same go. Buuuut that might become Version 2.

For the stores/museum:
- It will be possible to enter the stores and the museum. As mentioned for the sprites, I don't have very clear how they'll look, but it won't be pixel art. The museum will be particularly tricky, but at least it'll be there to deliver things.
- More "stores" will be available in some form. If they don't have buildings, at least they'll be accessible through the phone, such as getting fortune readings, special Redd's offers, etc.
- Temporary visitors will come around as "stores", such as Kicks, Leif, etc.

For the game actions:
- It'll be possible to fish and catch bugs. Not sure how many of them will be available.
- It'll be possible to plant and cut trees.
- It'll be possible to find giroids. Not sure if I'll be able to make them look diferent or become placeable within houses. If so, they will have associated sounds.
- NPCs will have better movement logic, such as going to certain places at certain hours or interacting with one another. I'm not sure how far I'll be able to go on this part.
- There will be a story to play. I have something basic in mind, but haven't thought too much about it.
- There will be a character editor. However, it'll be more focused on creating an animal character rather than a human one. I might add humans later. I'm still deciding how customizable it'll be at the beginning, as it might be more entertaining to unlock different fur patterns as the game progresses.
- The save functionality will be adapted to all the new stuff, but I might also add a hard save. That way, if you want to play on a different device, it'll be possible to export your local data and import it somewhere else. Or cheat, I guess.

I don't have anything new in my mind for the day loop, audio and UI in this version.

## Future Versions

Lots of stuff will be left out from Version 1 even though, in theory, it'd be a full version. I'd just rather call it a day and leave smaller things out to be adding them little by little without feeling like I'm never going to finish a version:
- Improving sprites will always be a thing.
- Adding new sprites such as rocks, bushes, mushrooms, paths, etc. I might add stuff that isn't from Animal Crossing games as well, such as new flower/tree types.
- Adding all the NPCs as well as more conversations.
- Adding new actions such as breaking rocks, uprooting trees, etc.
- Being able to decorate houses. Which seems a basic thing to have, but not an easy one.
- Being able to customize your character more (different colors, patterns, clothes, etc.).
- Adding new minigames such as helping Brewster to prepare coffee for the villagers, creating constellations, seasonal events, etc.
- I had in mind creating different villages with different themes, but this would require lots of spriting, so no idea if I'll ever get to that.
