# Animal Crossing Changelog

These entries detail any updates I do for the [Animal Crossing game](/Lochan-web/nicheone/games/animal-crossing/). If you want to check what I have planned for the future, check the game's [ToDo list](/Lochan-web/nicheone/blog/site-notes/todos/animal-crossing).

## Date: 29/01/2026

I'm repeating myself here, but it's been months again! Three, to be precise. This time I have a more visual update though: Marlo, the first hamster villager! He also comes with some extras, here's the full thing:
- I've added Marlo to the game. This means creating more hamster villagers will be easier, as I have the template now. I gave him the hobbies "reading", "antiquities" and "walking". He has 11 conversation rolls, 5 farewells and 15 greetings, but it'll be hard to see all as they vary depending on the time, weather, etc.
- He might not be the most popular villager (I think) but he's a cranky one, which is also a new type of personality in the game. I kinda like him though, what with the mafia boss look. Either way, this opens a new set of dialog options. I hope I got the cranky feeling right and they don't have too many typos.
- He also comes with new conversation checks. His greetings take into account how many times the player has spoken to him during the day. Some greetings only happen in the first chat, while others (more whiny) happen when the player talks to him 4+ times. The value resets every in-game day at 5:00. This new check goes on top of the pre-existing ones BTW (weather, time of the day, hobbies, etc.).
- It's not fully there, but I've also started creating character-exclusive dialogues based on the friendship level. Marlo has four, they're just not visible yet. Right now, the friendship level increases when the player talks to the character for the first time in the day. The idea is to add more of these exclusive lines to make each villager more unique, but that will take time and needs more work.

Not sure what I'll do next, as I'm still cleaning up the code while also working on my shrines. I'd expect to complete a first version of the friendship-based dialogues. And improving the way to store saved data, because right now is a mess and it'll get worse once I start implementing requests. We'll see, bye!

(P.D. I just realized that the new dialogues don't use catchphrases. Blame the flu for that! I'll add them in a secret update later. And hopefully the "bugs" are gone cause Neocities was being funny not detecting some file updates.)

## Date: 29/11/2025

It's been months since my last update but my health wasn't in the mood for coding, so it is what it is. This update didn't add new content though. When I started coding this game, I just wanted to animate a sprite using an HTML canvas element. But it kept growing into becoming a mini game and I started to have lots of stuff I wanted to add. The problem? I had been writing the whole thing using JavaScript, which isn't exactly the best language for complex projects. Every time I had to add new functionalities, I had lots of issues with older ones breaking or not remembering how something was done. I also had to break down the code in separate script files to make it easier to read, meaning every update I did, I had to be very careful about each one, making sure they were imported in the page, etc.

So I decided to migrate the code to TypeScript for my own sanity. Then this TypeScript code, still written in separate files, gets bundled into a single file. And that file is what the page uses to run the game. Much cleaner for me to write and impossible to forget to update all my changes as it's just one file. There's still a lot of dirty code in there, but it's way better than before so now I can add more conversations, NPCs and stuff, even if I do so slowly. I can also start working on adding new things, following the <a href="/Lochan-web/nicheone/blog/site-notes/todos/animal-crossing" target="_blank">updated list of TODOs</a> for this game, yay! <img alt="Glad emoji" title="glad" src="/Lochan-web/nicheone/assets/common/emojis/glad.png" height="16" />

TL;DR: I've replaced the JavaScript code with TypeScript which makes it easier for me to add content in the future. And that took a lot of time because the code was a mess.

## Date: 28/08/2025

I've finally added a title screen for the game, yay! Well, the title is reused from a real AC game, but it's something. Also, I plan on adding more neighbors, to it's relevant in a way lol

Other than that I haven't made any noticeable changes because there are a few things going on behind the scenes:
- I've been creating a <a href="/Lochan-web/nicheone/games/chao-garden" target="_blank">Chao Garden game</a>, and that's taking time from this one. But it's actually helpful since I'm learning stuff about both pixel art and game UIs. Hopefully it'll help improving the appearance of this one, such as with the new title screen/button style.
- I'm cleaning up the code. I did the whole thing in raw JavaScript and it has grown into a monster where, every time I try to add something, I break a different thing. Using TypeScript should help, and it will also merge everything into a single script file, which makes it easier for updates.
- I'm deciding what I want to do for a beta version of this game. I'll probably go with randomly rotating neighbours, which means having more variety of sprites and dialogues. And also having randomized requests and movement. Something like having new neighbors visiting every day and interacting with them to raise their friendship. Having a story would require many more sprites, such as shops, special NPCs, etc.

## Date: 20/07/2025

Since the last big update, I've only been adding more dialogues and small things such as new fruits (lemons). These days have been pretty hectic for me, so I'm recovering my energy while slowly writing more content instead of coding <img alt="Smile emoji" title="smile" src="/Lochan-web/nicheone/assets/common/emojis/smile.png" height="16" />

In any case, I needed to have more variety of dialogues before making anything more complex with the characters, so it's fine. Next up, I plan on working on one of these three:
- Implementing friendship points that affect what conversations you get when interacting with villagers.
- Implementing randomized requests so it's possible to get them from any villager, not just Mitzi.
- Maaaaybe starting to plan the character creator. Yes, for customizing your own character instead of using Sydney.

But I probably won't start any of those for two weeks or so. Oh, I've also started a pixel art course. I don't think the improvements will be noticeable for a long time (if ever), but I still wanted to learn <img alt="Proud emoji" title="proud" src="/Lochan-web/nicheone/assets/common/emojis/proud.png" height="16" />

## Date: 09/07/2025 - 10/07/2025

Pathfinding algorithm for NPCs is here! Or sort of. I've implemented some basic pathfinding so now villagers can walk to given locations. They calculate the route as they go and can dodge map elements and other villagers. Maybe they don't pick the most efficient path, but they get there.

However, they can't dodge the player. And sometimes when a collision is detected for the player, the walking villagers also stop. That whole thing is a bit of a mess. I think there are some weird cases where they just walk into things if they're heading up.

So I'll have to improve it, but it's not bad for a first version. I'll add more on top of it at some point in the future <img alt="Glad emoji" title="glad" src="/Lochan-web/nicheone/assets/common/emojis/glad.png" height="16" />

## Date: 08/07/2025

I've added more checks for the conversations. Now they also depend on the current weather, the amount of times the player has talked to the character and the villager's hobbies.

It's only applied to Melba and Kiki, since coming up with dialogues takes me quite a bit of time. Maybe I should have a notebook near me at all times or something.

Anyways! There are 20 different greetings and 3 farewells for villagers with the "normal" personality. You can tell I put all of my energy at the beginning <img alt="Embarrassed emoji" title="embarrassed" src="/Lochan-web/nicheone/assets/common/emojis/embarrassed.png" height="16" />

Then for the regular conversations, there are a total of 8 new ones, but they depend on the villager hobbies and the weather. Melba is into gardening, decoration and art; Kiki is into nature, astrology and reading. I guess at some point I'll have some sort of unlockable character cards for these things.

## Date: 07/07/2025

It's a small update after the huge chunk of work done in the last one, but it's important to have it. I've added the pass of days and months. It's the first step to have seasons, events, different bugs/fish, etc. For now it has different chances of rain depending on the month.

The date shows in the top-right, above the clock. It eats too much space for my taste, but in the future I plan on hiding it while walking, so it should be fine.

## Date: 02/07/2025 - 06/07/2025

This is going to be a chunky entry, I can feel it. These days I've been implementing a new way to handle dialogues so they're "random". As in, picking a random one from the set I've written, not using AI to generate them or something like that.

Right now, the only character that has them is Biskit, but I'll eventually use them for all characters. At this point, what it does is:
- Chooses a random greeting conversation when first talking to the NPC.
- If the player wants to talk, it chooses a random conversation.
- If they want to leave, it chooses a random farewell.

That's the visible part. Behind the scenes, it has a bit more magic:
- First, it orders the conversations so the ones that played more recently are the last ones to be chosen. Just so there's no risk of the same one repeating twice in a row.
- Then, following that order, it picks which conversations can play based on their requirements.
- And from the ones that can play, chooses a random one from those that have the same priority. As in, the ones that haven't appeared for the longest.

That order should reduce repetitions as much as possible. Besides that, there are conversations that only appear when certain requirements are met. I have only implemented these:
- By villager personality. Such as lazy, peppy, etc.
- By time of the day. Such as early morning (5:00-7:59am), morning (8:00-10:59am), etc.

I have partially implemented other requirements:
- By weather (sunny, rainy).
- By the number times the player has spoken to the same NPC.
- By hobbies of the NPC (nature, education, fashion, etc.).

And I also have plans for adding conversations that only happen when the player has reached a certain level of friendship with a specific villager. For example, having a conversation that would only happen with Bob if we become close friends with him. And no other villagers would have the same. The idea is to give them a bit of background and make each of them especial.

Hopefully, all that would make conversations and characters more unique. Of course, it only works if there is a big set of conversations to pick from...which there isn't yet <img alt="Embarrassed emoji" title="embarrassed" src="/Lochan-web/nicheone/assets/common/emojis/embarrassed.png" height="16" />

I'll be adding more variety as I implement new features. I'm trying to avoid just copying the dialogues from existing games, and I definitely don't want to use AI to create generic conversations. So it'll take time, because I want them to have the silly feeling that some Animal Crossing conversations have.

For now, I did a mix of in-game dialogues + my own ideas. Biskit has 8 different greetings, 4 conversations and 4 farewells. Some of them only happen at certain times of the day, just in case you aren't getting them. By the time you read this, there might be more! <img alt="Proud emoji" title="proud" src="/Lochan-web/nicheone/assets/common/emojis/proud.png" height="16" />

## Date: 30/06/2025 - 01/07/2025

I've done a couple of small additions: a cherry tree and the first frog neighbor (Henry). Both of them mean that I can easily add more of their kind in the future.

Other than that, Henry is a pretty decent showcase of how I want the conversations to look in the future: a greeting and, if you choose to talk, the conversation keeps going. Pretty much the same as the real games. However, the dialogues for Henry are hardcoded, so if you choose to leave, you'll miss that specific dialogue.

My plan is to make the dialogues somewhat random. I'm starting with the greetings so they vary depending on the time of the day, the weather, the NPC personality and the amount of times you have spoken to them...and it has grown into a bit of a monster. It'll take me some time to get the greetings ready, possibly about a week if I don't melt into a puddle during the next heat wave or something <img alt="Nervous emoji" title="nervous" src="/Lochan-web/nicheone/assets/common/emojis/nervous.png" height="16" />

In the meantime, updates will be slow. Or maybe non-existent. But it's one of the things needed to have a demo in the future <img alt="Glad emoji" title="glad" src="/Lochan-web/nicheone/assets/common/emojis/glad.png" height="16" />

## Date: 29/06/2025

I've started to add weather effects to the game. For now it's only rain, and the animation/SFX aren't great, but the logic is there. It also plays the "rainy" version of melodies. Having the base logic will make it easier to add other effects, and the visual part will just require redrawing the rain sprite in the future.

For now, the logic has different chances of rain per month. If it's sunny, the chances are lower. They're higher if it's already raining, just so the weather is not changing every hour, which is when gets recalculated again.

There's no pass of time yet, so the game is perpetually stuck on January, but I'll get to that later. I'll also improve the weather calculations, but the current behavior will work fine.

## Date: 26/06/2025 - 28/06/2025

I've been doing some re-styling of the dialog boxes to be more Animal Crossing-like. Still sort of pixel-art, since otherwise they looked to jarring when compared to the sprites next to them. Unrelated to those, I added a couple of persimmon trees, but they're around the edges of the screen, so they're hard to spot.

I already have the PNG for the inventory, but haven't used it yet. It might take some time to do so, because I'd also like to add the bells and contextual menus, besides replacing the keyboard controls with mouse ones. It'll be easier to code and probably less tedious to use TBH.

Other than that, I've been bug hunting, but without fixing anything yet. So far I've found these:
- In conversations with options, like the one with Mitzi, it's possible to press F too fast, causing the text to mix with the next piece of conversation. Since I have to work on the conversations to use NPC personalities, this will wait.
- Sometimes the SFX play with a delay. I need to figure out when to preload the sounds. Especially because it'll be a pain once I add footsteps and talking SFX.
- Also for the dialog boxes, the background loads with a delay the first time. Same solution as above.
- The dialog name boxes don't adapt well for long names. It's not noticeable, but that's just because I sacrificed Tommy from the phone call conversations to Nook's Cranny <img alt="Crying emoji" title="crying" src="/Lochan-web/nicheone/assets/common/emojis/crying.png" height="16" />
- The talk button shows even if the player isn't facing the NPC in question. A side effect of adding NPC movement. I'll probably try to fix it once I add more movement patterns.
- The collision detection is a bit wonky at times. It never truly blocks the player but it's annoying. Not gonna lie, I might not fix this one in a veeery long time, because last time I tried, it took me days and it seems I failed <img alt="Shrug emoji" title="shrug" src="/Lochan-web/nicheone/assets/common/emojis/shrug.png" height="16" />

^ This list is basically for future me <img alt="Laugh emoji" title="laugh" src="/Lochan-web/nicheone/assets/common/emojis/laugh.png" height="16" />

## Date: 25/06/2025

Today I added the phone menu, which you can open by pressing `P`. For now it only has the option to call Nook's Cranny, although the buy/sell part is not there yet. But hey, I put a few conversation rolls that hopefully are funny enough to compensate. I know how to joke, I promise! <img alt="Nervous emoji" title="nervous" src="/Lochan-web/nicheone/assets/common/emojis/nervous.png" height="16" />

But seriously now. As I worked on that, I spotted a few small bugs that I fixed while adding the phone. And then I realized there was another one when talking with Mitzi if you press the action button too fast. An ugly side-effect of showing the text letter by letter I guess.

So I'll probably slow down a bit to fix anything I find and to think how I want to go about new features. I'm thinking on implementing the regrowth of flowers/fruits and start having more flexible conversations based on personalities, time of the day, etc.

Maybe it'll take a few days to notice anything new, but I'm on it! <img alt="Proud emoji" title="proud" src="/Lochan-web/nicheone/assets/common/emojis/proud.png" height="16" />

## Date: 24/06/2025

I've added all the music tracks that play for different hours when it's sunny. They're from Animal Crossing New Horizons, found [here](https://archive.org/details/acnr-soundtrack/Disc+1/02.+1200+AM+(Sunny).flac). If not in that exact page, then you can find it in one of the related links there.

Anyways! I compressed the tracks to see if they'd load faster. I hope they do, because there will be many more once I implement weather effects. They're uploaded to Dropbox to have them available, since the free plan of Neocities doesn't allow audio files <img alt="Shrug emoji" title="shrug" src="/Lochan-web/nicheone/assets/common/emojis/shrug.png" height="16" />

Once an hour completes and the next one starts, the code changes the track that is currently playing. Right now the music loop and change is a bit jarring, but decent enough. I'll eventually add something like a bell sound to at least make the hour change smoother.

Other than that, now the game remembers whether you had previously turned off the sounds or not. Sometimes is just annoying to have to turn them off every time. Of course, this only works if you've opened the game before in the same computer/browser without using an incognito window.

It also includes the bug fix for the infinite flowers that I mentioned on my previous entry. <img alt="Glad emoji" title="glad" src="/Lochan-web/nicheone/assets/common/emojis/glad.png" height="16" />

## Date: 19/06/2025 - 23/06/2025

It's almost impossible to code with this heat, but here we are, with new stuff! I've implemented the first version of the NPC movement, which is just looping between different positions.

Besides moving the NPC (Dotty in this case), I had to also update her hitbox and event position so that it would be possible to talk to her. And to stop her from moving while the conversation was taking place.

That has been a pain and caused the event for picking flowers to "break". It works, but the flower is not fully removed, so now you can keep picking invisible flowers I guess.

Anyways, I planned on reworking flowers and fruit so they would grow again, so it's not the end of the world if there's a bug there.

I also fixed a bug that permanently disabled events after having a conversation with any NPCs. So it's one bug in, one bug out <img alt="Laughing emoji" title="laugh" src="/Lochan-web/nicheone/assets/common/emojis/laugh.png" height="16" />

## Date: 13/06/2025 - 14/06/2025

First, I cleaned up the code associated to the pass of time. Just so I could put more code in that place and make the whole thing messy again haha

Other than that, I've changed the fonts inside the game to use the ones that *should* be from Animal Crossing New Horizons. At least they match better the game than the ones I used for the rest of the site.

I have also replaced the inventory icon on the bottom left with a tab on the top left. It still opens using the "I" key. Next to it, I've added a tab for the Menu (opens with "X"). For now it has pretty basic configs to turn on/off the sounds and a Credits page. I feel like I needed to start sharing where I'm getting stuff from.

## Date: 12/06/2025

I've added a clock at the top-right corner. Every real-time minute is equivalent to ten in-game minutes. I get the feeling that, being a browser-based game, it'd be annoying if time passes too slowly.

Associated to the clock, there's a "daylight effect" that changes the game's colors depending on the hour. I wanted to simulate the day/night cycle with it. There are a total of six states. Eventually I'll add more functionality related to this, such as music that matches the hour, the bugs available, etc.

## Date: 11/06/2025

I added sounds yesterday and...they didn't work. Or more like, they worked for a while and suddenly they stopped playing at all. Now I'm using Dropbox as recommended by <a href="https://neocities.org/site/matatabby" target="_blank">Matatabby</a>, and it works like a charm. Yay!

There's only one music track that gets looped, but hey, baby steps. And a couple of sound effects for picking items and shaking trees.

I also added a basic splash screen for the game. I'll eventually improve it, but for now I needed something to trigger the music, because without player interaction, the browser couldn't start the track.

## Date: 10/06/2025

Small update to adapt the conversations code to Neocities' limitations. Turns out I can't upload JSON files that have too much depth. As in, no objects that contain arrays that contain objects...and so on. So I had to break my conversations into smaller JSON files and handle them separately.

All that to say that Mitzi's conversation works again and it's possible to take a request from her. With that I can start adding new content, yay!

I also managed to add some basic sound effects. The hosting I'm using has lots of limitations, but for now it's enough to start.

## Date: 19/05/2025

This update was mostly for the [Home](/Lochan-web/nicheone/) page game and was another major update, even though it's not very visible. I refactored the whole code of the game so in the future I can extend it better.

The main thing is that I refactored the code that draws the game elements. The elements drawn (trees, flowers, etc.) used to be huge objects with the information to know what to draw, where, if it was collisionable, if it was interactive, etc. Now that has been broken into four maps:
- The images map. This one is to decide what to draw, where and how it's animated.
- The collisions map. This one is to define the hitboxes of any objects that have them so you can't walk through them.
- The events map. This one is to define the "hitboxes" of any events associated to an object. For example, the area inside which you can pick a flower.
- The NPCs map. This one is pretty much the same as the images map but only for NPCs. The reason is because they'll eventually become more complex as they get automated movement and other things.

Another big change is that the NPC conversations now are separated and simplified so it's easier to write new ones. I haven't changed the pre-existing dialogs, but with this update I'll be able to do it quickly, for more characters and with more variety.
- For some reason, this introduced a bug when talking to Bob. The little guy flickers when talking to him. No idea why, because he's the only one that does it and doesn't have anything different from the other NPCs.

I added a new type of animations, the "smooth" ones. The previous animations worked by frames. For example, the player has a spritesheet for all the different images that should show as she walks. Those are frames, and they were the only type of animation. With the smooth animations, I can do stuff like animating the falling fruit or picking items, even if the current version is not very polished. For example, when picking something, it always seems to be picked "from the left" because it shrinks in that direction.

Besides all that, there are some tweaks an additions. I included new flowers (pansies and dandelions), re-did the existing fruit sprites and added new ones (persimmons and cherries) even if they're not in the map yet. I added a small text near the "F" action button to tell what it will do because it was getting confusing to know whether it would pick an item, shake a tree or talk to someone.

Two sacrifices were made:
- The fruit doesn't regrow on trees anymore. I had to change how the whole thing was handled, so I will add it in a future update to also include the regrowth of flowers.
- Mitzi no longer gives an errand. The reason? Neocities says the file type (JSON) is not accepted. But it accepts every other JSON file. It's not the name of the file (`mitzi.json`), it's something about the content. There are no swear words or anything, so I'll have to figure it out some other day.

Oh, and if you had any previously saved inventory, it will be reset in this update. I started to use versioning so I can ensure the saved data is compatible. Doubt it's a great loss, but there is that.

## Date: 10/05/2025

For the [Home](/Lochan-web/nicheone/) page game, I've improved the pre-existing dialog questions. In the previous version, it wasn't possible to ask a question and then another one after it. With this new version, it's possible to have infinite depth in questions. This allows having stuff like quizzes, haggling, etc.

I also implemented requests. When talking to a villager, they can ask questions. Some of these questions can have a trigger associated. For example, as of writing this, Mitzi asks for some apples. If the request is accepted, the next time we talk to her she'll ask if we have the apples. If the request is rejected, the next time we talk to her she'll ask if we want to take her request.

Depending of the answer given to her, the code will save different trigger data in the localstorage and the next conversations will adapt based on what triggers are active.

Also, Mitzi is a new character added in this update to both the game and the [Gallery](/Lochan-web/nicheone/gallery) page. A new link was added to [Messy Corner](/Lochan-web/nicheone/toys).