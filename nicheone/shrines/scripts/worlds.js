// Original illustrated routes, not canonical maps. Positions are percentages of each 3:2 scene.
// Each stop has a title, a short subject heading, a local illustration and a field entry.
export const worlds = {
  island: {
    title: 'Animal Crossing', region: 'Summer island', path: 'animal-crossing', mapPath: 'animal-crossing/map', color: '#7ff1b6',
    game: 'Pier fishing', goal: 'Cast your line. Wait for the float to sink, then reel in. Catch three fish before you miss three bites.',
    art: 'animal-crossing/icons', hub: [85, 48],
    links: [
      ['Play in town','/Lochan-web/nicheone/games/animal-crossing/','/Lochan-web/nicheone/assets/games/ac-leaf.png'],
      ['Radio','/Lochan-web/nicheone/shrines/animal-crossing/','/Lochan-web/nicheone/assets/shrines/animal-crossing/radio_button.png'],
      ['My island','/Lochan-web/nicheone/gallery/animal-crossing-nh/','/Lochan-web/nicheone/assets/shrines/animal-crossing/island_screenshots_button.png'],
      ['My sprites','/Lochan-web/nicheone/gallery/sprites/','/Lochan-web/nicheone/assets/shrines/animal-crossing/sprites_button.png']
    ],
    stops: [
      [18,75,'The pier','Fishing','palm-icon.png','In New Horizons the wooden pier has its own rare visitors. Tuna and blue marlin can turn up here in the right season. A fish can nudge the bait several times. Wait until the float goes underwater to reel it in.'],
      [27,24,'The museum','Collections','moon-icon.png','Blathers runs the island museum. Hand him a fossil and he can identify it before you decide whether to donate it. The long skeletons in the fossil hall come together one piece at a time, so two similar digs can fill very different gaps.'],
      [46,53,'The plaza','Live music','k.k.-slider-icon.png','A three-star island rating brings K.K. Slider to town. After his first show he usually returns on Saturdays. Ask for a song in the evening and take a recording home to play in your house.'],
      [71,76,'Fruit orchard','Gardening','orange-cosmos-icon.png','Every island starts with one native tree fruit. Plant a cherry, apple, orange, peach or pear from another island to grow a new variety. Coconuts need sand, which makes the beach a useful second orchard.'],
      [88,37,'Lighthouse','Island design','sun-icon.png','The lighthouse is an outdoor furnishing that costs Nook Miles. Place one on a headland to mark the route back from the beach. The island designer tools let you lay paths and reshape cliffs around it.']
    ]
  },
  digital: {
    title: 'Digimon', region: 'Digital world', path: 'virtual-pets/digimon', color: '#65e8ff',
    game: 'Signal echo', goal: 'Memorize the transmission. Repeat the directions in order as the signal grows from two to six steps.',
    art: 'digimon/partners', hub: [70,75],
    links: [
      ['Evolution lab','#tab-evos','agumon.png'],
      ['Hardware log','#tab-history','gabumon.png'],
      ['Photobooth','studio/','koromon.png'],
      ['My partners','partners/','patamon.png']
    ],
    stops: [
      [16,54,'Digi-Egg','Life cycle','koromon.png','The first Digital Monster devices begin with an egg. The baby that hatches needs frequent attention before it grows into its next form. Koromon is one of the early stages that can lead to Agumon.'],
      [20,18,'Care server','Virtual pets','agumon.png','On the original virtual pet, feeding, training and answering calls all shape a partner’s future. A care mistake is a missed need. Even two partners of the same species can grow into different adults.'],
      [51,47,'Relay tower','Digivolution','greymon.png','Agumon growing into Greymon is a familiar route from Digimon Adventure. In a virtual pet the path branches. The device version and the way you raise the Rookie determine which later forms are available.'],
      [83,21,'Crystal peaks','Attributes','garurumon.png','Vaccine, Data and Virus are common Digimon attributes. Many battle systems give Vaccine an edge over Virus, Virus over Data and Data over Vaccine. Species and evolution stage are separate from that triangle.'],
      [84,60,'Link terminal','Link battles','patamon.png','The original handhelds could connect for a battle. Each player brought the partner they had raised. The result gave those daily training sessions a purpose, and battle performance could affect later evolution.']
    ]
  },
  kanto: {
    title: 'Pokémon', region: 'Kanto trail', path: 'monster-catching/pokemon', color: '#ffdc54',
    game: 'Kanto quiz', goal: 'Read the field guide and test your memory. Pick the right answer at each of the five stops. Get all five for a perfect run.',
    art: 'pokemon/landing/pokemon-icons', hub: [29,18],
    links: [
      ['Region maps','maps/','../berry-icons/bluk.png'],
      ['Berry Garden','berry-garden/','../berry-icons/kee.png'],
      ['Friend Areas','friend-areas/','../berry-icons/sitrus.png'],
      ['Team Base','team-base/','../berry-icons/chesto.png'],
      ['Games','games/overview/','pikachu.png'],
      ['Favourites','favourites/pokemon/','eevee.png'],
      ['Trainer card','misc/trainer-card/','squirtle.png'],
      ['Themes & collection','#collection','skitty.png']
    ],
    stops: [
      [31,76,'Pallet Town','Starting point','bulbasaur.png','Professor Oak’s laboratory is the starting point in Pokémon Red and Blue. Choose Bulbasaur, Charmander or Squirtle before heading north on Route 1. In Pokémon Yellow, Pikachu takes on the role of your first partner.'],
      [16,42,'Viridian Forest','Early encounters','pikachu.png','Between Viridian City and Pewter City, a winding forest introduces Bug Catchers and early evolutions. In Red and Blue, a wild Pikachu is a rare find in the grass here.'],
      [42,45,'Pewter City','Boulder Badge','charmander.png','Brock leads the Rock-type Gym in Pewter City. His Geodude and Onix are both Rock and Ground types. Water and Grass attacks exploit both weaknesses, giving two of the original starters a head start.'],
      [65,24,'Cerulean City','Cascade Badge','psyduck.png','Misty’s Gym specializes in Water types. Her Staryu and Starmie are vulnerable to Electric and Grass attacks. North of the city, Nugget Bridge leads toward the cape and Bill’s cottage.'],
      [80,71,'Vermilion City','Thunder Badge','squirtle.png','The S.S. Anne docks at this harbor. In Red and Blue the captain gives you Cut, useful for getting past the tree by the Gym. Inside, Lt. Surge fields an Electric-type team.']
    ]
  },
  circuit: {
    title: 'Mario Kart', region: 'Riverside circuit', path: 'mario-kart', mapPath: 'mario-kart/map', color: '#ffda58',
    game: 'Lane shift', goal: 'Steer the blue racer through the gaps. Dodge twelve barriers with three lives. Use the left and right buttons or arrow keys.',
    art: 'mario-kart', hub: [49,45],
    links: [
      ['Race now','/Lochan-web/nicheone/games/mario-kart/','mario.png'],
      ['Grand Prix','#tab-garage','luigi.png'],
      ['Item box','#tab-items','mushroom.png'],
      ['Cups','#tab-cups','star.png']
    ],
    stops: [
      [45,32,'Starting grid','Rocket Start','mushroom.png','In Mario Kart 8 Deluxe, start holding the accelerator as the second light comes on. A well-timed Rocket Start carries you past slower starters. Hit the accelerator too soon and your engine stalls.'],
      [17,51,'Hairpin','Mini-Turbo','yoshi.png','Start a drift as you turn into the bend. The sparks change from blue to orange and then purple as you charge a longer boost. Release the drift as the road straightens. Smart Steering limits the final charge.'],
      [18,74,'Pit lane','Time Trials','star.png','Time Trials let you race against a recorded ghost. Watch where it starts turning and where it spends mushrooms. A quicker line through a single bend can matter more than a faster kart.'],
      [65,48,'River bridge','Item strategy','banana.png','A Double Item Box fills two empty slots at once. Items are used in order, so hanging on to a defensive banana can keep a second item out of reach. Hold it behind your kart to intercept a shell.'],
      [88,32,'Tunnel exit','Track economy','redShell.png','Coins raise your top speed up to the ten-coin limit. Getting hit can knock some loose. A line that picks up several coins on the first lap can pay off for the rest of the race.']
    ]
  },
  dojo: {
    title: 'Shadow Fight', region: 'Eclipse pass', path: 'shadow-fighter', color: '#ff9b72',
    game: 'Mirror guard', goal: 'Block from the direction shown before the guard meter runs out. Survive ten strikes. Three misses end the round.',
    art: 'shadow-fighter', hub: [25,74],
    links: [
      ['Dojo arena','#tab-dojo','ninja-sai.png'],
      ['Armory','#tab-arsenal','sai.png'],
      ['Demon seals','#tab-bosses','silhouette-hero.png']
    ],
    stops: [
      [14,73,'Outer gate','The story','silhouette-hero.png','Shadow Fight 2 opens with a warrior breaking the seal on the Gates of Shadows. Six demons escape and the warrior loses his physical form. His journey to reclaim the seals gives the silhouette fighting style a place in the story.'],
      [29,50,'Weapon smith','Reach','katana.jpg','A change of weapon changes the rhythm of a fight. A sword needs room to swing, while short blades work at close range. Watch the recovery after a missed strike to learn when it is safe to move again.'],
      [48,68,'Red bridge','Spacing','kusarigama.jpg','The kusarigama pairs a sickle with a weighted chain. Its long reach makes distance part of the attack. An opponent who slips inside the chain’s arc can force a switch to short kicks or throws.'],
      [79,55,'Training hall','Defense','sai.png','In Shadow Fight 2 a neutral stance can block ordinary blows. Attacking at the wrong moment opens the guard. Practice by watching the beginning of an attack and waiting for the recovery before countering.'],
      [71,21,'Mountain keep','The six seals','ninja-stance.png','Lynx, Hermit, Butcher, Wasp, Widow and Shogun each guard a seal. Their weapons and fighting styles call for different spacing. Collecting the seals brings Shadow back to the Gates.']
    ]
  },
  earth: {
    title: 'Dragon Ball Z', region: 'Earth tour', path: 'dragon-ball-z', color: '#ffb846',
    game: 'Ki control', goal: 'Stop the moving spark inside the gold zone. Land five charges before three misses. The target shrinks after each hit.',
    art: 'dragon-ball-z', hub: [71,18],
    links: [
      ['Scouter lab','#tab-scouter','goku-base-render.png'],
      ['Dragon Radar','#tab-radar','4_Star_Dragon_Ball_Edit.png'],
      ['Z-Fighters','#tab-roster','goku-ssj-render.png']
    ],
    stops: [
      [86,73,'Kame House','Turtle School','muten-roushi.jpg','Master Roshi lives in a little pink house on an island in the southern seas. Goku and Krillin come here to ask for training. The house later becomes a meeting point for friends scattered across Earth.'],
      [48,54,'Tournament ring','Tenkaichi Budokai','kuririn.jpg','The World Martial Arts Tournament takes place on Papaya Island. Preliminary fights narrow the field before the outdoor finals. A ring-out can end a match, so even a much stronger fighter has to watch the edge.'],
      [20,30,'West City','Capsule Corporation','bulma.jpg','Bulma’s family runs Capsule Corporation in West City. Its capsules shrink vehicles and even houses into pocket-sized objects. Bulma’s Dragon Radar turns the hunt for seven scattered balls into a journey with a direction.'],
      [16,72,'Wilderness','Survival training','gohan-son.png','After the battle with Raditz, Piccolo takes Gohan into the wilderness to prepare for the Saiyans. Gohan first has to survive alone. The uneasy partnership develops into one of the series’ closest friendships.'],
      [80,23,'The Lookout','Time Chamber','piccolo.jpg','High above Korin Tower lies the Lookout. Inside its Hyperbolic Time Chamber, a year passes during a single day outside. Goku and Gohan use the difference to train together before the Cell Games.']
    ]
  },
  city: {
    title: 'Avengers', region: 'Manhattan at night', path: 'marvel', color: '#88ccff',
    game: 'Grid rescue', goal: 'Restore the city grid. Tap a panel to switch it and its neighbors above, below and beside it. Light all nine panels in the fewest moves.',
    art: 'marvel', hub: [14,44],
    links: [
      ['Assemble squad','#tab-squad','iron-man.png'],
      ['Infinity Stones','#tab-stones','avengers-a.png']
    ],
    stops: [
      [55,35,'Stark Tower','The Avengers · 2012','iron-man.png','Tony Stark’s tower sits at the center of the Battle of New York. On its roof, Erik Selvig uses the Tesseract to open a portal above Manhattan. The invasion gives six very different heroes a common target.'],
      [23,27,'Bridge patrol','Street defense','captain-america.jpg','Captain America organizes the defense at street level. He directs the police to move civilians out of danger and gives the team a perimeter to hold. The plan keeps the fighting concentrated around the portal.'],
      [19,58,'Street level','Heavy response','hulk.png','Bruce Banner arrives in time to face a Chitauri Leviathan. One punch from the Hulk stops the enormous creature’s advance. The fight then spreads across the streets, rooftops and towers around the team.'],
      [56,62,'Central Park','Return to Asgard','thor.png','After the battle the team gathers in Central Park. Thor escorts Loki back to Asgard with the recovered Tesseract. The heroes go their separate ways, leaving the city to rebuild.'],
      [82,77,'Flight deck','S.H.I.E.L.D.','avengers-a.png','Before the battle, the team assembles aboard the Helicarrier, a flying command center. Its laboratories and detention area make it a mobile base. An attack on its engines forces the team to work together to keep it airborne.']
    ]
  }
}
