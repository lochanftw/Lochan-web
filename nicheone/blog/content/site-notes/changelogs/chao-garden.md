# Tiny Chao Garden Changelog

These entries detail any updates I do for the <a href="/Lochan-web/nicheone/games/chao-garden" target="_blank">Tiny Chao Garden</a>. If you want to check how it works and what I plan on adding, check the blog entry <a href="/Lochan-web/nicheone/blog/site-notes/todos/chao-garden" target="_blank">here</a>.

## Date: 27/08/2025

I started working on the rock-paper-scissors minigame. I have the necessary sprites to implement it, so it's a start. The first thing I'm aiming for is being able to draw that game while stopping the rest of the chao garden. Just for efficiency, because there are enough renders happening as it is. After that I'll start to implement the actual game.

## Date: 24/08/2025

Small update today to reduce the size of the fruit as your chao eats it. It seems easier than it is, because I had to both reduce the size and redraw it in a new position closer to chao based on its new size. Otherwise it ends up looking like the chao is eating air <img alt="Laughing emoji" title="lol" src="/Lochan-web/nicheone/assets/common/emojis/laugh.png" height="16" />

It still needs some tweaks to make it more precise but I'm leaving it as it is until I have more interactive items. I don't want to code something super complex only to realize that it doesn't work for toys.

Other than that, I made minor fixes on the cursor. It wasn't showing the pointing hand on the menus and it blinked between styles in some areas.

## Date: 21/08/2025

Now buying fruit finally looks like feeding! Or almost. The chao animation is there and fruit shows next to them, but it doesn't get smaller as they eat. I'll do that some other day. I haven't been able to find the game's SFX yet either.

## Date: 20/08/2025

I've added the Tiny Chao Garden music. To be honest, the hardest part was finding the tune, because I kept getting versions that were similar but not quite there. Maybe there were different ones and I just didn't know? I haven't been able to find the SFX though. I keep getting all the other effects in the game (rings, damage, etc.) but not the chao ones... <img alt="Crying emoji" title="crying" src="/Lochan-web/nicheone/assets/common/emojis/crying.png" height="16" />

## Date: 17/08/2025

After today's update, the game can be considered "playable". There are a lot of missing animations, which makes it kind of weird as you need to rely on the stats changing to see the results of your actions, but still! Here's what it does:

- Every day you log in, you get a bonus of 500 rings. This isn't to force anyone to visit every day though. I just wanted to be sure that people wouldn't be stuck without rings, since they're necessary for food. This bonus might come in handy in the future, since some items are expensive and I'm not sure how much rings I'll give with minigames.
- Every minute, you get 20 rings. This way you shouldn't get stuck until next day if you just want to chill there and fiddle with it. Once I add minigames to get rings, I'll remove this increment.
- Every three minutes, the Belly stat decreases by one point so you can feed the chao again.
- Every five minutes, the Mood stat decreases by one point. Right now this isn't very relevant other than just being nice to keep them happy!
- The shop only allows you to buy fruit if the Belly stat isn't maxed out. Don't overfeed them! It also prevents spending rings too fast.
- All of the above gets saved, so you should be able to continue your game so long as you use the same browser (non-incognito) and don't delete your localstorage data.

## Date: 16/08/2025

It's finally possible to buy food for the chao! When you buy something from the shop, it's "automatically fed" to the chao. The animation is not there yet, but if you have the stats menu open, you'll see they change <img alt="Proud emoji" title="proud" src="/Lochan-web/nicheone/assets/common/emojis/proud.png" height="16" />

The stats and rings update regardless of whether you have the stats menu open or not, don't worry. Also, how they change depends on what fruit you buy.

## Date: 15/08/2025

Add the stats menu to the right side of the screen. They show the name, chao age, stats and rings. But the current values are hardcoded just to test it looked good.

The next update will implement changing the stats and rings when buying stuff from the shop. The chao name will have to wait as that UI looked like a pain lol I'll probably just use something simpler to at least let you change it.

## Date: 14/08/2025

This was just a small update to add a title screen to the landing page. I patched up something similar to the original game. I should probably work on a title screen for the <a href="/Lochan-web/nicheone/games/animal-crossing" target="_blank">Animal Crossing</a> game too... <img alt="Embarrassed emoji" title="embarrassed" src="/Lochan-web/nicheone/assets/common/emojis/embarrassed.png" height="16" />

## Date: 13/08/2025

Added the shop menu to the left side of the screen with all the items that used to exist in the original Tiny Chao Garden.

The seven fruits (or nuts, whatever) are always there for purchase. They don't do anything yet, but eventually they'll be used for feeding the chao and raising their stats.

The toys an eggs rotate randomly between the available ones every time the game loads. This will likely change so they only change once per day. It won't be possible to buy them for a good while, as I want to focus first on basic chao care/stats.
