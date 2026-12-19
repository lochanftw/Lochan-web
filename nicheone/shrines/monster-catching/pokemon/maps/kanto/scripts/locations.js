const LOCATIONS = {
  "pallet_town": {
    mapIndex: 0,
    name: "Pallet Town",
    shortDescription: "Shades of Your Journey Await!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "pallet_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/i3wergqhs8ur05z93ly15/04-Pallet-Town.mp3?rlkey=8mcxyhjidd7n6sxn2u3q06rbh&st=9k624v56&dl=0",
        notes: [
          "This is where our journey begins! And it's also where the franchise started. This was the starting town for the first set of games as well as the animated series. It really brings back memories.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "pallet_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/i3wergqhs8ur05z93ly15/04-Pallet-Town.mp3?rlkey=8mcxyhjidd7n6sxn2u3q06rbh&st=9k624v56&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.2 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.15 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.15 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.06 },
          { species: "slowpoke", probability: 0.06 },
          { species: "shellder", probability: 0.06 },
          { species: "staryu", probability: 0.06 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 13,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_1": {
    mapIndex: 0,
    name: "Route 1",
    shortDescription: "Pallet Town - Viridian City",
    previewDescriptions: ["Pallet Town - Viridian City"],
    tourismData: [
      {
        image: "route_1",
        music: "https://dl.dropboxusercontent.com/scl/fi/sl27ungazbpy4j1ncn4pl/12-Route-1.mp3?rlkey=hymio8bfu5d8460w660hemf80&st=qmb3kvjr&dl=0",
        notes: [
          "This is where we try to go before Professor Oak stops us... because we have no Pokémon yet. And whose fault is that? He wasn't waiting for us in his lab when we checked. Anyways, we return here after we get our first Pokémon. Me? I chose Charmander!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_1",
        music: "https://dl.dropboxusercontent.com/scl/fi/sl27ungazbpy4j1ncn4pl/12-Route-1.mp3?rlkey=hymio8bfu5d8460w660hemf80&st=qmb3kvjr&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.5 },
          { species: "rattata", probability: 0.5 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 11,
        width: 1,
        height: 2,
      },
    ],
  },
  "viridian_city": {
    mapIndex: 0,
    name: "Viridian City",
    shortDescription: "The Eternally Green Paradise.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "viridian_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=9ka67ajp&dl=0",
        notes: [
          "This city is where we find the eighth and last gym of our journey, led by Giovanni, the head of Team Rocket. How does he remain the gym leader if he's never present? Man, the standards are low.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "viridian_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=9ka67ajp&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "slowpoke", probability: 0.2 },
          { species: "magikarp", probability: 0.25 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.15 },
          { species: "poliwhirl", probability: 0.03 },
          { species: "goldeen", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 10,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_2": {
    mapIndex: 0,
    name: "Route 2",
    shortDescription: "Viridian City - Pewter City - Route 11",
    previewDescriptions: ["Viridian City - Pewter City - Route 11", "Viridian Forest", "Diglett's Cave"],
    tourismData: [
      {
        image: "route_2",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=ufj5hzxi&dl=0",
        notes: [
          "This route is connected with Route 11 through Diglett's Cave. It's our only way back after reaching the end of Route 4, which is a one-way-only route. Kanto's map had an interesting design that made you consider carefully if you wanted to proceed with your journey.",
        ],
      },
      {
        image: "route_2-viridian_forest",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        notes: [
          "Viridian Forest is such a nice place! As a kid, I used to have a love-hate relationship with it. I loved forests, but I hated the constant battles. When I played Pokémon Yellow, I got a Gengar in this forest due to a glitch. I didn't understand what happened back then, but it became my favourite Pokémon and it still is!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_2",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=ufj5hzxi&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.45 },
          { species: "rattata", probability: 0.45 },
          { species: "caterpie", probability: 0.05 },
          { species: "weedle", probability: 0.05 },
        ],
      },
      {
        image: "route_2-viridian_forest",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Viridian Forest", value: "viridian_forest" },
        pokemon: [
          { species: "caterpie", probability: 0.4 },
          { species: "metapod", probability: 0.05 },
          { species: "weedle", probability: 0.4 },
          { species: "kakuna", probability: 0.05 },
          { species: "pikachu", probability: 0.1 },
        ],
      },
      {
        image: "route_11-digletts_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Diglett's Cave", value: "digletts_cave" },
        pokemon: [
          { species: "diglett", probability: 0.95 },
          { species: "dugtrio", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 7,
        width: 1,
        height: 3,
      },
    ],
  },
  "pewter_city": {
    mapIndex: 0,
    name: "Pewter City",
    shortDescription: "A Stone Gray City.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "pewter_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "Here's where we find our first gym, led by Brock. Not a fan of the pervy jokes in the anime, but I liked how he cared for his siblings.",
          "This city also has a museum, which I love to visit even if it's simple. I didn't like it so much as a kid because you have to pay an entry ticket.",
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 6,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_3": {
    mapIndex: 0,
    name: "Route 3",
    shortDescription: "Pewter City - Route 4",
    previewDescriptions: ["Pewter City - Route 4"],
    tourismData: [
      {
        image: "route_3",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "There isn't much going on on this route. I remember I used to confuse it with Route 9 because both lead to a route that has a cave in it.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_3",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.3 },
          { species: "spearow", probability: 0.3 },
          { species: "nidoran_f", probability: 0.1 },
          { species: "nidoran_m", probability: 0.1 },
          { species: "jigglypuff", probability: 0.1 },
          { species: "mankey", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 6,
        width: 4,
        height: 1,
      },
    ],
  },
  "route_4": {
    mapIndex: 0,
    name: "Route 4",
    shortDescription: "Route 3 - Cerulean City",
    previewDescriptions: ["Route 3 - Cerulean City", "Mt. Moon"],
    tourismData: [
      {
        image: "route_4",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "This route is basically Mt. Moon and lots of Zubat haha. It always bothered me that there weren't enough Moon Stones in it for all the Pokémon that needed them. I used to spend a lot of time walking in circles to find a Clefairy because it's not possible to return for a good while after crossing Route 4.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_4-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.3 },
          { species: "spearow", probability: 0.3 },
          { species: "ekans", probability: 0.1 },
          { species: "sandshrew", probability: 0.1 },
          { species: "mankey", probability: 0.1 },
          { species: "bulbasaur", probability: 0.1 },
        ],
      },
      {
        image: "route_4-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.14 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
      {
        image: "route_4-mt_moon",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Mt. Moon", value: "mt_moon" },
        pokemon: [
          { species: "zubat", probability: 0.6 },
          { species: "geodude", probability: 0.3 },
          { species: "paras", probability: 0.08 },
          { species: "clefairy", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 9,
        y: 5,
        width: 6,
        height: 1,
      },
    ],
  },
  "cerulean_city": {
    mapIndex: 0,
    name: "Cerulean City",
    shortDescription: "A Mysterious Blue Aura Surrounds It.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "cerulean_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "The Bike Shop is here! We can't buy any because they're ridiculously expensive, but seeing the shop already means we're close to having one. This city also has the second gym, led by Misty. I always liked her Pokémon, her style and even her name!",
        ],
      },
      {
        image: "cerulean_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/y9abr9vmh6j2rw2pigo47/46-Rocket-Hideout.mp3?rlkey=3i1iep4i4m6qqm08qi7lkank4&st=swmmwomc&dl=0",
        notes: [
          "This is the last stop on our Kanto journey, yay! Or at least it should be, because the Pokémon in here are pretty tough. I used to find Cerulean Cave too confusing as a kid. Now, as an adult, it barely took me half an hour to figure the whole thing out.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "cerulean_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.14 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
      {
        image: "cerulean_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/y9abr9vmh6j2rw2pigo47/46-Rocket-Hideout.mp3?rlkey=3i1iep4i4m6qqm08qi7lkank4&st=swmmwomc&dl=0",
        area: { label: "Cerulean Cave", value: "cerulean_cave" },
        pokemon: [
          { species: "parasect", probability: 0.1 },
          { species: "magneton", probability: 0.1 },
          { species: "golbat", probability: 0.1 },
          { species: "primeape", probability: 0.05 },
          { species: "ditto", probability: 0.15 },
          { species: "machoke", probability: 0.05 },
          { species: "electrode", probability: 0.1 },
          { species: "kadabra", probability: 0.15 },
          { species: "lickitung", probability: 0.05 },
          { species: "geodude", probability: 0.05 },
          { species: "graveler", probability: 0.1 },
        ],
      },
      {
        image: "cerulean_cave-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/y9abr9vmh6j2rw2pigo47/46-Rocket-Hideout.mp3?rlkey=3i1iep4i4m6qqm08qi7lkank4&st=swmmwomc&dl=0",
        area: { label: "Cerulean Cave (water)", value: "cerulean_cave_water" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "golduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.2 },
          { species: "slowbro", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.05 },
          { species: "poliwag", probability: 0.1 },
          { species: "poliwhirl", probability: 0.1 },
          { species: "goldeen", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 5,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_5": {
    mapIndex: 0,
    name: "Route 5",
    shortDescription: "Cerulean City - Saffron City",
    previewDescriptions: ["Cerulean City - Saffron City", "Pokémon Day Care", "Underground Path"],
    tourismData: [
      {
        image: "route_5",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "The Pokémon Day Care sits on this route, although it's a bit different from the ones that appeared in later regions. You could leave a Pokémon and it'd level up, but it wasn't possible to leave a second one to get eggs.",
          "The first time we visit, we have to take the Underground Path to reach Route 6, since the guard at Saffron City's entrance is thirsty. And that means we can't pass. All four guards are thirsty BTW."
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_5",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.4 },
          { species: "meowth", probability: 0.3 },
          { species: "oddish", probability: 0.15 },
          { species: "bellsprout", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 6,
        width: 1,
        height: 2,
      },
    ],
  },
  "saffron_city": {
    mapIndex: 0,
    name: "Saffron City",
    shortDescription: "Shining Golden Land of Commerce",
    previewDescriptions: [],
    tourismData: [
      {
        image: "saffron_city-silph",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "When we first reach this city, we find it taken over by Team Rocket. Man, clearing the whole Silph Co. building was such a chore! Great for leveling up though, and we get a Lapras afterwards.",
        ],
      },
      {
        image: "saffron_city-gyms",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "Saffron City is, as far as I recall, the only place with two gyms in the franchise. One of them is no longer an official gym, though. The Fighting-type gym got bested by the Psychic-type one. Still, pretty alright dudes, as they let us choose between getting a Hitmonchan or a Hitmonlee. The Psychic gym, led by Sabrina, is where we get our fifth badge.",
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 8,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_6": {
    mapIndex: 0,
    name: "Route 6",
    shortDescription: "Saffron City - Vermillion City",
    previewDescriptions: ["Saffron City - Vermillion City", "Underground Path"],
    tourismData: [
      {
        image: "route_6",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "There isn't much to see on this route, but I feel like I've spent a lot of time on it. Huh. This is where we pop up after we cross the Underground Path.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_6",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.4 },
          { species: "meowth", probability: 0.3 },
          { species: "oddish", probability: 0.15 },
          { species: "bellsprout", probability: 0.15 },
        ],
      },
      {
        image: "route_6",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "slowpoke", probability: 0.2 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.15 },
          { species: "poliwhirl", probability: 0.08 },
          { species: "goldeen", probability: 0.15 },
          { species: "squirtle", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 9,
        width: 1,
        height: 2,
      },
    ],
  },
  "vermillion_city": {
    mapIndex: 0,
    name: "Vermillion City",
    shortDescription: "The Port of Exquisite Sunsets.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "vermillion_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/onjgopy674nvenlylkzib/35-Vermilion-City.mp3?rlkey=y5ehttj9vp66olqkaslnadbr5&st=2d1m6bh4&dl=0",
        notes: [
          "This is one of my favourite Kanto cities. But it's probably a childhood bias because it's where we get a bike voucher. We just have to listen to the Pokémon Fan Club chairman talking about his favourite Pokémon. The third gym is also in this city, led by Lt. Surge. Tough-looking guy.",
        ],
      },
      {
        image: "vermillion_city-ss_anne",
        music: "https://dl.dropboxusercontent.com/scl/fi/onjgopy674nvenlylkzib/35-Vermilion-City.mp3?rlkey=y5ehttj9vp66olqkaslnadbr5&st=2d1m6bh4&dl=0",
        notes: [
          "We can also board the S.S. Anne in this city using the ticket that Bill gave us back in Route 125. The first time we board, we can't actually go anywhere, and it departs without us. As a kid, I always thought I had somehow messed up.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "vermillion_city",
        music: "https://dl.dropboxusercontent.com/scl/fi/onjgopy674nvenlylkzib/35-Vermilion-City.mp3?rlkey=y5ehttj9vp66olqkaslnadbr5&st=2d1m6bh4&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.25 },
          { species: "magikarp", probability: 0.25 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.15 },
          { species: "horsea", probability: 0.09 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 11,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_7": {
    mapIndex: 0,
    name: "Route 7",
    shortDescription: "Saffron City - Celadon City",
    previewDescriptions: ["Saffron City - Celadon City", "Underground Path"],
    tourismData: [
      {
        image: "route_7",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "We pop up in this tiny route after crossing the Underground Path from Route 8. There isn't much in it, but I like it because it means I've made it to Celadon City.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_7",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.27 },
          { species: "meowth", probability: 0.28 },
          { species: "oddish", probability: 0.1 },
          { species: "bellsprout", probability: 0.1 },
          { species: "vulpix", probability: 0.1 },
          { species: "growlithe", probability: 0.1 },
          { species: "eevee", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 8,
        width: 2,
        height: 1,
      },
    ],
  },
  "celadon_city": {
    mapIndex: 0,
    name: "Celadon City",
    shortDescription: "The City of Rainbow Dreams.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "celadon_city-department_store",
        music: "https://dl.dropboxusercontent.com/scl/fi/l82vz3nteq6ec7ixjxln4/41-Celadon-City.mp3?rlkey=vnnhyfekiarn9muuwz37e69wl&st=9ps5fbw3&dl=0",
        notes: [
          "Celadon City is the perfect place if you like shopping. Or if you have Pokémon that need Evolution Stones, because you can find them at the Department Store. I just realized these are kind of like real-life crystals. Huh. Would a selenite be a Moon Stone? Ah, and don't forget about the gym, led by Erika and the fourth in the region.",
        ],
      },
      {
        image: "celadon_city-rocket_game_corner",
        music: "https://dl.dropboxusercontent.com/scl/fi/l82vz3nteq6ec7ixjxln4/41-Celadon-City.mp3?rlkey=vnnhyfekiarn9muuwz37e69wl&st=9ps5fbw3&dl=0",
        notes: [
          "This is the Rocket Game Corner... Team Rocket doesn't even bother hiding it, do they? This casino, besides being a great way of losing all your money, is how Team Rocket monetizes the Pokémon they steal. I didn't catch that part when I was a kid. Feels bad getting any of the prizes now.",
        ],
      },
      {
        image: "celadon_city-game_freak",
        music: "https://dl.dropboxusercontent.com/scl/fi/l82vz3nteq6ec7ixjxln4/41-Celadon-City.mp3?rlkey=vnnhyfekiarn9muuwz37e69wl&st=9ps5fbw3&dl=0",
        notes: [
          "You can find Game Freak's team inside Celadon Mansion. As a kid, I didn't realize who these guys were. I only cared about completing my Pokédex lol. Oh! You can also get an Eevee in here, which fits perfectly with all those freshly-bought Evolution Stones. And the Tea for those thirsty guards.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "celadon_city-department_store",
        music: "https://dl.dropboxusercontent.com/scl/fi/l82vz3nteq6ec7ixjxln4/41-Celadon-City.mp3?rlkey=vnnhyfekiarn9muuwz37e69wl&st=9ps5fbw3&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "psyduck", probability: 0.35 },
          { species: "slowpoke", probability: 0.35 },
          { species: "koffing", probability: 0.02 },
          { species: "grimer", probability: 0.02 },
          { species: "magikarp", probability: 0.26 },
        ],
      },
    ],
    positions: [
      {
        x: 12,
        y: 8,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_8": {
    mapIndex: 0,
    name: "Route 8",
    shortDescription: "Saffron City - Lavender Town",
    previewDescriptions: ["Saffron City - Lavender Town", "Underground Path"],
    tourismData: [
      {
        image: "route_8",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "I kinda like the design of this route. The fenced grass and flowers in the center, the fancy arrangement of the trainers... simple, but nice. The first time we visit, we have to take the Underground Path to reach Celadon City because the guard is still thirsty.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_8",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.25 },
          { species: "ekans", probability: 0.1 },
          { species: "sandshrew", probability: 0.1 },
          { species: "vulpix", probability: 0.15 },
          { species: "meowth", probability: 0.25 },
          { species: "growlithe", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 8,
        width: 3,
        height: 1,
      },
    ],
  },
  "lavender_town": {
    mapIndex: 0,
    name: "Lavender Town",
    shortDescription: "The Noble Purple Town.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "lavender_town",
        music: "https://dl.dropboxusercontent.com/scl/fi/1bien8qo1busb3uvdjktc/39-Lavender-Town.mp3?rlkey=w7i8gp6sjomxu9mjwv07i9y7u&st=cso6nuqf&dl=0",
        notes: [
          "The story about Cubone's mother in this place was just so sad... it even feels a bit misplaced in a game meant for a young audience. Although, to be fair, as a 5-year-old kid I think I missed the implications of that part. For some reason, I liked vibing here because of the music.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "lavender_town-pokemon_tower",
        music: "https://dl.dropboxusercontent.com/scl/fi/yr22ty86vibi32wjdiffu/40-Pok-mon-Tower.mp3?rlkey=zjnlc6pxlb9tz23ogm61ryer6&st=x7co4rzv&dl=0",
        area: { label: "Pokémon Tower", value: "pokemon_tower" },
        pokemon: [
          { species: "gastly", probability: 0.85 },
          { species: "haunter", probability: 0.05 },
          { species: "cubone", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 8,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_9": {
    mapIndex: 0,
    name: "Route 9",
    shortDescription: "Cerulean City - Route 10",
    previewDescriptions: ["Cerulean City - Route 10"],
    tourismData: [
      {
        image: "route_9",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "There isn't much on this route, but all its ledges make it feel a bit like a labyrinth. I used to dread this route as a kid because it led to Route 10 with its pitch-black Rock Tunnel.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_9",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.35 },
          { species: "spearow", probability: 0.35 },
          { species: "ekans", probability: 0.15 },
          { species: "sandshrew", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 5,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_10": {
    mapIndex: 0,
    name: "Route 10",
    shortDescription: "Route 9 - Lavender Town",
    previewDescriptions: ["Route 9 - Lavender Town", "Rock Tunnel", "Power Plant"],
    tourismData: [
      {
        image: "route_10",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        notes: [
          "The majority of this route is occupied by the Rock Tunnel, an extremely dark location for which we'll need the move Flash... or not. As a kid, I had crossed it so many times that I knew every twist and turn of it haha. As an adult, I walked next to the walls until I got it right.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_10",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.3 },
          { species: "ekans", probability: 0.15 },
          { species: "sandshrew", probability: 0.15 },
          { species: "voltorb", probability: 0.4 },
        ],
      },
      {
        image: "route_10-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=l7w0r71o&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.14 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
      {
        image: "route_10-rock_tunnel",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Rock Tunnel", value: "rock_tunnel" },
        pokemon: [
          { species: "geodude", probability: 0.3 },
          { species: "graveler", probability: 0.05 },
          { species: "zubat", probability: 0.3 },
          { species: "mankey", probability: 0.15 },
          { species: "machop", probability: 0.1 },
          { species: "onix", probability: 0.1 },
        ],
      },
      {
        image: "route_10-power_plant",
        music: "https://dl.dropboxusercontent.com/scl/fi/8zhbgchda5wgmjxjmmzw5/54-Pok-mon-Mansion.mp3?rlkey=qyh4b6fll287lphwa1z83agk0&st=r7zge8v6&dl=0",
        area: { label: "Power Plant", value: "power_plant" },
        pokemon: [
          { species: "pikachu", probability: 0.25 },
          { species: "magnemite", probability: 0.3 },
          { species: "magneton", probability: 0.05 },
          { species: "voltorb", probability: 0.3 },
          { species: "electrode", probability: 0.05 },
          { species: "electabuzz", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 5,
        width: 1,
        height: 3,
      },
    ],
  },
  "route_11": {
    mapIndex: 0,
    name: "Route 11",
    shortDescription: "Vermillion City - Route 12 - Route 2",
    previewDescriptions: ["Vermillion City - Route 12 - Route 2", "Diglett's Cave"],
    tourismData: [
      {
        image: "route_11",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "This is a good place for training, but it doesn't have much else going on besides that. I kinda like the way the path is laid out. They had to get creative with the paths back then because the technology couldn't do much more.",
        ],
      },
      {
        image: "route_11-digletts_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "There isn't much in this cave, besides connecting back to Route 2. I just really like the idea of a bunch of Diglett creating something so massive. Also, getting a Dugtrio here can help with Lt. Surge if you can't handle him.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_11",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.35 },
          { species: "ekans", probability: 0.2 },
          { species: "sandshrew", probability: 0.2 },
          { species: "drowzee", probability: 0.25 },
        ],
      },
      {
        image: "route_11-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.14 },
          { species: "horsea", probability: 0.15 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
      {
        image: "route_11-digletts_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Diglett's Cave", value: "digletts_cave" },
        pokemon: [
          { species: "diglett", probability: 0.95 },
          { species: "dugtrio", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 11,
        width: 3,
        height: 1,
      },
    ],
  },
  "route_12": {
    mapIndex: 0,
    name: "Route 12",
    shortDescription: "Route 11 - Lavender Town - Route 13",
    previewDescriptions: ["Route 11 - Lavender Town - Route 13", "Silence Bridge"],
    tourismData: [
      {
        image: "route_12",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "Aaaand this is the first route blocked by a sleeping Snorlax. Dude is so big that it overflows the tile. No wonder the path is blocked. We'll have to come back later with a PokéFlute.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_12-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.23 },
          { species: "oddish", probability: 0.2 },
          { species: "gloom", probability: 0.05 },
          { species: "venonat", probability: 0.2 },
          { species: "bellsprout", probability: 0.2 },
          { species: "weepinbell", probability: 0.05 },
          { species: "snorlax", probability: 0.02 },
          { species: "farfetchd", probability: 0.05 },
        ],
      },
      {
        image: "route_12",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.14 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 9,
        width: 1,
        height: 5,
      },
    ],
  },
  "route_13": {
    mapIndex: 0,
    name: "Route 13",
    shortDescription: "Route 12 - Route 14",
    previewDescriptions: ["Route 12 - Route 14"],
    tourismData: [
      {
        image: "route_13",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "This route is a bit of a labyrinth with all the fences in it. I quite like it and think it gives it a bit of personality given the technical limitations of the original games.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_13-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.2 },
          { species: "pidgeotto", probability: 0.05 },
          { species: "oddish", probability: 0.12 },
          { species: "gloom", probability: 0.05 },
          { species: "venonat", probability: 0.3 },
          { species: "bellsprout", probability: 0.13 },
          { species: "weepinbell", probability: 0.05 },
          { species: "ditto", probability: 0.05 },
          { species: "farfetchd", probability: 0.05 },
        ],
      },
      {
        image: "route_13-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.15 },
          { species: "horsea", probability: 0.14 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 17,
        y: 13,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_14": {
    mapIndex: 0,
    name: "Route 14",
    shortDescription: "Route 13 - Route 15",
    previewDescriptions: ["Route 13 - Route 15"],
    tourismData: [
      {
        image: "route_14",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "This route is very short, so there isn't much to say. I like the arrangement of these bikers, though.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_14-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.1 },
          { species: "pidgeotto", probability: 0.05 },
          { species: "oddish", probability: 0.15 },
          { species: "gloom", probability: 0.05 },
          { species: "venonat", probability: 0.3 },
          { species: "bellsprout", probability: 0.15 },
          { species: "weepinbell", probability: 0.05 },
          { species: "ditto", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 13,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_15": {
    mapIndex: 0,
    name: "Route 15",
    shortDescription: "Route 14 - Fuchsia City",
    previewDescriptions: ["Route 14 - Fuchsia City"],
    tourismData: [
      {
        image: "route_15",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        notes: [
          "After travelling through quite a few routes, this is the last one to reach Fuchsia City. Or you're about to start a long path if you're going the opposite way. I like the flower-grass combos here.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_15",
        music: "https://dl.dropboxusercontent.com/scl/fi/261v5269l2x5bf4wr8yso/38-Route-11.mp3?rlkey=8piuo3e52mbqeod8ucevtrf6e&st=nnkvakvg&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.2 },
          { species: "pidgeotto", probability: 0.05 },
          { species: "oddish", probability: 0.15 },
          { species: "gloom", probability: 0.05 },
          { species: "venonat", probability: 0.3 },
          { species: "bellsprout", probability: 0.15 },
          { species: "weepinbell", probability: 0.05 },
          { species: "ditto", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 14,
        y: 14,
        width: 2,
        height: 1,
      },
    ],
  },
  "fuchsia_city": {
    mapIndex: 0,
    name: "Fuchsia City",
    shortDescription: "Behold! It's Passion Pink!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "fuchsia_city-safari_zone_secret_house",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "There are quite a few things going on in this city, many of which revolve around the Safari Zone (Strength and Surf HMs). We also find our sixth gym in this city, led by Koga.",
        ],
      },
      {
        image: "fuchsia_city-zoo_1",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "As a kid, I loved the zoo in this city, so I'm just dumping here pictures of all the Pokémon in it. Enjoy!",
        ],
      },
      {
        image: "fuchsia_city-zoo_2",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "As a kid, I loved the zoo in this city, so I'm just dumping here pictures of all the Pokémon in it. Enjoy!",
        ],
      },
      {
        image: "fuchsia_city-zoo_3",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "As a kid, I loved the zoo in this city, so I'm just dumping here pictures of all the Pokémon in it. Enjoy!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "fuchsia_city-safari_zone_center_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Center (grass)", value: "center_grass" },
        pokemon: [
          { species: "nidoran_f", probability: 0.1 },
          { species: "nidorina", probability: 0.05 },
          { species: "nidoran_m", probability: 0.1 },
          { species: "nidorino", probability: 0.05 },
          { species: "parasect", probability: 0.05 },
          { species: "venonat", probability: 0.14 },
          { species: "exeggcute", probability: 0.18 },
          { species: "rhyhorn", probability: 0.18 },
          { species: "chansey", probability: 0.05 },
          { species: "scyther", probability: 0.05 },
          { species: "pinsir", probability: 0.05 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_center_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Center (water)", value: "center_water" },
        pokemon: [
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "magikarp", probability: 0.15 },
          { species: "poliwag", probability: 0.1 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.1 },
          { species: "dratini", probability: 0.14 },
          { species: "dragonair", probability: 0.01 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_1_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 1 (grass)", value: "area_1_grass" },
        pokemon: [
          { species: "nidoran_f", probability: 0.1 },
          { species: "nidorina", probability: 0.05 },
          { species: "nidoran_m", probability: 0.1 },
          { species: "nidorino", probability: 0.05 },
          { species: "paras", probability: 0.14 },
          { species: "parasect", probability: 0.05 },
          { species: "doduo", probability: 0.18 },
          { species: "exeggcute", probability: 0.18 },
          { species: "kangaskhan", probability: 0.05 },
          { species: "scyther", probability: 0.05 },
          { species: "pinsir", probability: 0.05 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_1_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 1 (water)", value: "area_1_water" },
        pokemon: [
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "magikarp", probability: 0.15 },
          { species: "poliwag", probability: 0.1 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.1 },
          { species: "dratini", probability: 0.14 },
          { species: "dragonair", probability: 0.01 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_2_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 2 (grass)", value: "area_2_grass" },
        pokemon: [
          { species: "nidoran_f", probability: 0.1 },
          { species: "nidorina", probability: 0.05 },
          { species: "nidoran_m", probability: 0.1 },
          { species: "nidorino", probability: 0.05 },
          { species: "paras", probability: 0.14 },
          { species: "venomoth", probability: 0.05 },
          { species: "exeggcute", probability: 0.18 },
          { species: "rhyhorn", probability: 0.18 },
          { species: "chansey", probability: 0.07 },
          { species: "tauros", probability: 0.08 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_2_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 2 (water)", value: "area_2_water" },
        pokemon: [
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "magikarp", probability: 0.15 },
          { species: "poliwag", probability: 0.1 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.1 },
          { species: "dratini", probability: 0.14 },
          { species: "dragonair", probability: 0.01 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_3_grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 3 (grass)", value: "area_3_grass" },
        pokemon: [
          { species: "nidoran_f", probability: 0.1 },
          { species: "nidorina", probability: 0.05 },
          { species: "nidoran_m", probability: 0.1 },
          { species: "nidorino", probability: 0.05 },
          { species: "venonat", probability: 0.14 },
          { species: "venomoth", probability: 0.05 },
          { species: "doduo", probability: 0.18 },
          { species: "exeggcute", probability: 0.18 },
          { species: "kangaskhan", probability: 0.07 },
          { species: "tauros", probability: 0.08 },
        ],
      },
      {
        image: "fuchsia_city-safari_zone_area_3_water",
        music: "https://dl.dropboxusercontent.com/scl/fi/416ncqp1c0jkemtta5262/33-Evolution.mp3?rlkey=qrzt1duwjzs1hlbzld6uefo0m&st=1cdamgmm&dl=0",
        area: { label: "Area 3 (water)", value: "area_3_water" },
        pokemon: [
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "magikarp", probability: 0.15 },
          { species: "poliwag", probability: 0.1 },
          { species: "goldeen", probability: 0.2 },
          { species: "seaking", probability: 0.1 },
          { species: "dratini", probability: 0.14 },
          { species: "dragonair", probability: 0.01 },
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 14,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_16": {
    mapIndex: 0,
    name: "Route 16",
    shortDescription: "Celadon City - Route 17",
    previewDescriptions: ["Celadon City - Route 17"],
    tourismData: [
      {
        image: "route_16",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "A short but interesting one, Route 16 is where we find our second Snorlax. Don't forget to bring a Pokémon that can use Cut so you can get the HM Fly!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_16-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.3 },
          { species: "raticate", probability: 0.05 },
          { species: "spearow", probability: 0.3 },
          { species: "doduo", probability: 0.32 },
          { species: "snorlax", probability: 0.03 },
        ],
      },
    ],
    positions: [
      {
        x: 8,
        y: 8,
        width: 4,
        height: 1,
      },
    ],
  },
  "route_17": {
    mapIndex: 0,
    name: "Route 17",
    shortDescription: "Route 16 - Route 18",
    previewDescriptions: ["Route 16 - Route 18", "Cycling Road"],
    tourismData: [
      {
        image: "route_17",
        music: "https://dl.dropboxusercontent.com/scl/fi/30hvxhi9poqpeoaf5xbrt/37-Cycling.mp3?rlkey=hdh19ul56nhdn63q0j3kcpim7&st=ar84jjix&dl=0",
        notes: [
          "To go through this route, we'll need a bike, as it's also the Cycling Road. I like the arrangement of the trainers in this photo, but it's a bit annoying to get through them. The whole path is full of bikers and no one seems to be cycling BTW.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_17-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/30hvxhi9poqpeoaf5xbrt/37-Cycling.mp3?rlkey=hdh19ul56nhdn63q0j3kcpim7&st=ar84jjix&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.05 },
          { species: "raticate", probability: 0.25 },
          { species: "spearow", probability: 0.3 },
          { species: "fearow", probability: 0.05 },
          { species: "doduo", probability: 0.35 },
        ],
      },
    ],
    positions: [
      {
        x: 8,
        y: 9,
        width: 1,
        height: 5,
      },
    ],
  },
  "route_18": {
    mapIndex: 0,
    name: "Route 18",
    shortDescription: "Route 17 - Fuchsia City",
    previewDescriptions: ["Route 17 - Fuchsia City"],
    tourismData: [
      {
        image: "route_18",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "There isn't much on this route, but I'm pretty sure I've used it for training in the past. Or for getting money. I just remember fighting the same trainer over and over again in the remake.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_18",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.05 },
          { species: "raticate", probability: 0.15 },
          { species: "spearow", probability: 0.3 },
          { species: "fearow", probability: 0.15 },
          { species: "doduo", probability: 0.35 },
        ],
      },
    ],
    positions: [
      {
        x: 8,
        y: 14,
        width: 5,
        height: 1,
      },
    ],
  },
  "route_19": {
    mapIndex: 0,
    name: "Route 19",
    shortDescription: "Fuchsia City - Route 20",
    previewDescriptions: ["Fuchsia City - Route 20"],
    tourismData: [
      {
        image: "route_19",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        notes: [
          "We start our journey through the seas on this route. This is a simple but nice beach south of Fuchsia City.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_19",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.1 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.12 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.12 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 13,
        y: 15,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_20": {
    mapIndex: 0,
    name: "Route 20",
    shortDescription: "Route 19 - Cinnabar Island",
    previewDescriptions: ["Route 19 - Cinnabar Island", "Seafoam Islands"],
    tourismData: [
      {
        image: "route_20",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        notes: [
          "I used to find water routes very tedious when I was a kid. Too many encounters. But I liked the puzzles in the Seafoam Islands, even if I constantly got lost.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_20",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.23 },
          { species: "magikarp", probability: 0.1 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.12 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.12 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "omanyte", probability: 0.02 },
          { species: "kabuto", probability: 0.05 },
        ],
      },
      {
        image: "route_20-seafoam_islands",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Seafoam Islands", value: "seafoam_islands" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "golduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.2 },
          { species: "slowbro", probability: 0.15 },
          { species: "zubat", probability: 0.1 },
          { species: "golbat", probability: 0.05 },
          { species: "seel", probability: 0.1 },
          { species: "dewgong", probability: 0.05 },
        ],
      },
      {
        image: "route_20-seafoam_islands",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Seafoam Islands (water)", value: "seafoam_islands_water" },
        pokemon: [
          { species: "psyduck", probability: 0.04 },
          { species: "golduck", probability: 0.01 },
          { species: "slowpoke", probability: 0.04 },
          { species: "slowbro", probability: 0.01 },
          { species: "seel", probability: 0.35 },
          { species: "dewgong", probability: 0.05 },
          { species: "krabby", probability: 0.19 },
          { species: "horsea", probability: 0.19 },
          { species: "magikarp", probability: 0.1 },
          { species: "gyarados", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 16,
        width: 7,
        height: 1,
      },
    ],
  },
  "cinnabar_island": {
    mapIndex: 0,
    name: "Cinnabar Island",
    shortDescription: "The Fiery Town of Burning Desire.",
    previewDescriptions: [],
    tourismData: [
      {
        image: "cinnabar_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/ivx92by1yhn7n5w4sqhos/53-Cinnabar-Island.mp3?rlkey=ah0cv2cllskazxy2pe3p5ipmz&st=umi9kh46&dl=0",
        notes: [
          "This island is our last stop before going back to Pallet Town, and it's also where we find the seventh gym, led by Blaine. Almost there!",
        ],
      },
      {
        image: "cinnabar_island-pokemon_mansion",
        music: "https://dl.dropboxusercontent.com/scl/fi/8zhbgchda5wgmjxjmmzw5/54-Pok-mon-Mansion.mp3?rlkey=qyh4b6fll287lphwa1z83agk0&st=r7zge8v6&dl=0",
        notes: [
          "I like the concept of the Pokémon Mansion. It's like one of those places in real life where nature has taken over after humans abandoned it. Also, as a kid, I liked the mysterious diary entries you could read inside.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "cinnabar_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/ivx92by1yhn7n5w4sqhos/53-Cinnabar-Island.mp3?rlkey=ah0cv2cllskazxy2pe3p5ipmz&st=umi9kh46&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.1 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.12 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.12 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.14 },
          { species: "slowpoke", probability: 0.14 },
          { species: "slowbro", probability: 0.02 },
        ],
      },
      {
        image: "cinnabar_island-pokemon_mansion",
        music: "https://dl.dropboxusercontent.com/scl/fi/8zhbgchda5wgmjxjmmzw5/54-Pok-mon-Mansion.mp3?rlkey=qyh4b6fll287lphwa1z83agk0&st=r7zge8v6&dl=0",
        area: { label: "Pokémon Mansion", value: "pokemon_mansion" },
        pokemon: [
          { species: "rattata", probability: 0.05 },
          { species: "raticate", probability: 0.1 },
          { species: "vulpix", probability: 0.13 },
          { species: "growlithe", probability: 0.12 },
          { species: "grimer", probability: 0.2 },
          { species: "muk", probability: 0.05 },
          { species: "koffing", probability: 0.2 },
          { species: "weezing", probability: 0.05 },
          { species: "ditto", probability: 0.05 },
          { species: "porygon", probability: 0.02 },
          { species: "mr._mime", probability: 0.03 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 16,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_21": {
    mapIndex: 0,
    name: "Route 21",
    shortDescription: "Cinnabar Island - Pallet Town",
    previewDescriptions: ["Cinnabar Island - Pallet Town"],
    tourismData: [
      {
        image: "route_21-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        notes: [
          "This route feels a bit optional, given that we can just fly. The Tangela on it aren't optional though. So many of them! Anyways, we're back home after a long trip through Kanto.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_21-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "tangela", probability: 1 },
        ],
      },
      {
        image: "route_21-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.23 },
          { species: "magikarp", probability: 0.1 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.12 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.12 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.15 },
          { species: "slowpoke", probability: 0.15 },
          { species: "omanyte", probability: 0.05 },
          { species: "kabuto", probability: 0.02 },
        ],
      },
    ],
    positions: [
      {
        x: 5,
        y: 14,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_22": {
    mapIndex: 0,
    name: "Route 22",
    shortDescription: "Viridian City - Route 23",
    previewDescriptions: ["Viridian City - Route 23", "Pokémon League Reception Gate"],
    tourismData: [
      {
        image: "route_22",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=ufj5hzxi&dl=0",
        notes: [
          "This route leads to the Pokémon League Reception Gate. We can't get past the next route unless we have obtained all the gym badges. As a kid, I liked to visit every time I obtained a new one just to see the gates opening one by one, like little achievements.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_22-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=ufj5hzxi&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "rattata", probability: 0.45 },
          { species: "spearow", probability: 0.1 },
          { species: "mankey", probability: 0.45 },
        ],
      },
      {
        image: "route_22-lake",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=ufj5hzxi&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "slowpoke", probability: 0.2 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.15 },
          { species: "poliwhirl", probability: 0.08 },
          { species: "goldeen", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 10,
        width: 2,
        height: 1,
      },
    ],
  },
  "route_23": {
    mapIndex: 0,
    name: "Route 23",
    shortDescription: "Route 22 - Indigo Plateau",
    previewDescriptions: ["Route 22 - Indigo Plateau", "Victory Road"],
    tourismData: [
      {
        image: "route_23-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/akk2c45qqnekkyvjdzhuw/68-Victory-Road.mp3?rlkey=hv4piwjw276ksjfdnurrbtxdh&st=zd2bt72a&dl=0",
        notes: [
          "I like the concept of this route serving as a lead-up to Indigo Plateau. First, the guards check each of your badges. Then there are the different moves required to cross it and, finally, Victory Road as the last challenge before facing the Elite Four. It's not too tedious, but it still makes each badge feel important.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_23-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/akk2c45qqnekkyvjdzhuw/68-Victory-Road.mp3?rlkey=hv4piwjw276ksjfdnurrbtxdh&st=zd2bt72a&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.05 },
          { species: "fearow", probability: 0.2 },
          { species: "ekans", probability: 0.2 },
          { species: "arbok", probability: 0.05 },
          { species: "sandshrew", probability: 0.2 },
          { species: "sandslash", probability: 0.05 },
          { species: "mankey", probability: 0.2 },
          { species: "primeape", probability: 0.05 },
        ],
      },
      {
        image: "route_23-river",
        music: "https://dl.dropboxusercontent.com/scl/fi/akk2c45qqnekkyvjdzhuw/68-Victory-Road.mp3?rlkey=hv4piwjw276ksjfdnurrbtxdh&st=zd2bt72a&dl=0",
        area: { label: "River", value: "river" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "slowpoke", probability: 0.2 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.15 },
          { species: "poliwhirl", probability: 0.08 },
          { species: "goldeen", probability: 0.15 },
        ],
      },
      {
        image: "route_23-victory_road",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Victory Road", value: "victory_road" },
        pokemon: [
          { species: "arbok", probability: 0.05 },
          { species: "sandslash", probability: 0.05 },
          { species: "zubat", probability: 0.1 },
          { species: "golbat", probability: 0.05 },
          { species: "primeape", probability: 0.05 },
          { species: "machop", probability: 0.12 },
          { species: "machoke", probability: 0.05 },
          { species: "geodude", probability: 0.15 },
          { species: "onix", probability: 0.3 },
          { species: "marowak", probability: 0.05 },
          { species: "aerodactyl", probability: 0.03 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 6,
        width: 1,
        height: 4,
      },
    ],
  },
  "indigo_plateau": {
    mapIndex: 0,
    name: "Indigo Plateau",
    shortDescription: "The Ultimate Goal of Trainers!",
    previewDescriptions: [],
    tourismData: [
      {
        image: "indigo_plateau",
        music: "https://dl.dropboxusercontent.com/scl/fi/akk2c45qqnekkyvjdzhuw/68-Victory-Road.mp3?rlkey=hv4piwjw276ksjfdnurrbtxdh&st=zd2bt72a&dl=0",
        notes: [
          "As the in-game description says, we've reached our final destination! It will be a huge challenge, but surely we'll be able to succeed, right?",
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 5,
        width: 1,
        height: 1,
      },
    ],
  },
  "route_24": {
    mapIndex: 0,
    name: "Route 24",
    shortDescription: "Cerulean City - Route 25",
    previewDescriptions: ["Cerulean City - Route 25", "Nugget Bridge"],
    tourismData: [
      {
        image: "route_24",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        notes: [
          "I will never understand the choices for the numbers of these routes. Our last one was Route 4 and, suddenly, we're on Route 24...",
          "This is an image of Nugget Bridge, where we have to fight five trainers only to have a Team Rocket grunt trying to enroll us to do crimes. Oh, what a joy. But we also get a nugget!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_24",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "caterpie", probability: 0.18 },
          { species: "metapod", probability: 0.02 },
          { species: "weedle", probability: 0.17 },
          { species: "kakuna", probability: 0.02 },
          { species: "pidgey", probability: 0.15 },
          { species: "oddish", probability: 0.13 },
          { species: "abra", probability: 0.15 },
          { species: "bellsprout", probability: 0.13 },
          { species: "bulbasaur", probability: 0.05 },
        ],
      },
      {
        image: "route_24",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.3 },
          { species: "magikarp", probability: 0.3 },
          { species: "gyarados", probability: 0.01 },
          { species: "krabby", probability: 0.14 },
          { species: "horsea", probability: 0.15 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 3,
        width: 1,
        height: 2,
      },
    ],
  },
  "route_25": {
    mapIndex: 0,
    name: "Route 25",
    shortDescription: "Cerulean City - Route 24",
    previewDescriptions: ["Cerulean City - Route 24", "Cerulean Cape", "Sea Cottage"],
    tourismData: [
      {
        image: "route_25-sea_cottage",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        notes: [
          "Here is where Bill lives. It seems like others think he's a weirdo... but he just loves Pokémon like everyone else in the game. Someone speculates it's envy, and that sounds about right. Anyway, we find him in a pinch because he turned himself into a Pokémon while doing some sort of experiment. As a reward for helping him, we receive an S.S. Anne ticket.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "route_25",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "caterpie", probability: 0.2 },
          { species: "metapod", probability: 0.02 },
          { species: "weedle", probability: 0.2 },
          { species: "kakuna", probability: 0.02 },
          { species: "pidgey", probability: 0.15 },
          { species: "oddish", probability: 0.13 },
          { species: "abra", probability: 0.15 },
          { species: "bellsprout", probability: 0.13 },
        ],
      },
      {
        image: "route_25-sea_cottage",
        music: "https://dl.dropboxusercontent.com/scl/fi/c57z5uf6xux2v44zlceyb/32-Route-24.mp3?rlkey=fn9v7eb58czlopdmry61qi0p9&st=dk2n6nd7&dl=0",
        area: { label: "Lakes", value: "lakes" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "slowpoke", probability: 0.2 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.15 },
          { species: "poliwhirl", probability: 0.08 },
          { species: "goldeen", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 3,
        width: 2,
        height: 1,
      },
    ],
  },
  "one_island": {
    mapIndex: 1,
    name: "One Island",
    shortDescription: "Friends Gather at Knot Island",
    previewDescriptions: [],
    tourismData: [
      {
        image: "one_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "Right after we earn our seventh badge, Bill shows up with a nice little surprise for us: a ferry to the Sevii Islands! One Island is the first one we visit, kicking off our little quest in this new location exclusive to the FireRed/LeafGreen games.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "one_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.15 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.15 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.15 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "shellder", probability: 0.07 },
          { species: "staryu", probability: 0.07 },
        ],
      },
    ],
    positions: [
      {
        x: 2,
        y: 10,
        width: 1,
        height: 1,
      },
    ],
  },
  "kindle_road": {
    mapIndex: 1,
    name: "Kindle Road",
    shortDescription: "Kindle Road",
    previewDescriptions: ["Kindle Road", "Mt. Ember"],
    tourismData: [
      {
        image: "mt_ember-spa",
        music: "https://dl.dropboxusercontent.com/scl/fi/65hunz8ou3ta8eezlbp94/31-Cerulean-City.mp3?rlkey=6evubkzsu6mghhr8gfxkp26jg&st=m9idqebk&dl=0",
        notes: [
          "This spa sits at the base of Mt. Ember. It seems Bruno likes to come here on occasion to recover from injuries, both his own and his Pokémon's. Get in the water if you need to recover too! The next photo contains a bit of a spoiler, so skip it if you want to avoid that.",
        ],
      },
      {
        image: "mt_ember",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        notes: [
          "Supposedly, Mt. Ember is an inactive volcano, yet flames can be seen at its peak at night. We find Moltres in this location, but I forgot to take a pic before capturing it. If you're playing a different version, it'll be in Victory Road instead, BTW.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "kindle_road-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.15 },
          { species: "fearow", probability: 0.1 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "geodude", probability: 0.1 },
          { species: "graveler", probability: 0.05 },
          { species: "ponyta", probability: 0.3 },
          { species: "rapidash", probability: 0.05 },
        ],
      },
      {
        image: "kindle_road-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.15 },
          { species: "tentacruel", probability: 0.1 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.03 },
          { species: "krabby", probability: 0.15 },
          { species: "kingler", probability: 0.05 },
          { species: "horsea", probability: 0.15 },
          { species: "seadra", probability: 0.05 },
          { species: "psyduck", probability: 0.06 },
          { species: "slowpoke", probability: 0.06 },
        ],
      },
      {
        image: "mt_ember-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Mt. Ember (grass)", value: "mt_ember_grass" },
        pokemon: [
          { species: "spearow", probability: 0.1 },
          { species: "fearow", probability: 0.2 },
          { species: "machop", probability: 0.1 },
          { species: "geodude", probability: 0.1 },
          { species: "graveler", probability: 0.05 },
          { species: "ponyta", probability: 0.3 },
          { species: "rapidash", probability: 0.05 },
          { species: "magmar", probability: 0.05 },
          { species: "charmander", probability: 0.05 },
        ],
      },
      {
        image: "mt_ember-cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Mt. Ember (cave)", value: "mt_ember_cave" },
        pokemon: [
          { species: "machop", probability: 0.2 },
          { species: "machoke", probability: 0.1 },
          { species: "hitmonlee", probability: 0.05 },
          { species: "hitmonchan", probability: 0.05 },
          { species: "geodude", probability: 0.2 },
          { species: "graveler", probability: 0.1 },
          { species: "slugma", probability: 0.25 },
          { species: "magcargo", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 3,
        y: 5,
        width: 1,
        height: 6,
      },
    ],
  },
  "treasure_beach": {
    mapIndex: 1,
    name: "Treasure Beach",
    shortDescription: "Treasure Beach",
    previewDescriptions: [],
    tourismData: [
      {
        image: "treasure_beach-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "The first time I visited the islands, I completely missed this beach. The currents are too strong to surf in most of these waters, so I simply assumed it wasn't possible to get here that way haha. There isn't much on this beach, but it's a great place to find items buried in the sand.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "treasure_beach-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.25 },
          { species: "fearow", probability: 0.2 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "tangela", probability: 0.3 },
        ],
      },
      {
        image: "treasure_beach-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.15 },
          { species: "tentacruel", probability: 0.1 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.03 },
          { species: "krabby", probability: 0.15 },
          { species: "kingler", probability: 0.05 },
          { species: "horsea", probability: 0.15 },
          { species: "seadra", probability: 0.05 },
          { species: "psyduck", probability: 0.06 },
          { species: "slowpoke", probability: 0.06 },
        ],
      },
    ],
    positions: [
      {
        x: 2,
        y: 11,
        width: 1,
        height: 2,
      },
    ],
  },
  "two_island": {
    mapIndex: 1,
    name: "Two Island",
    shortDescription: "Boon Island for Two",
    previewDescriptions: [],
    tourismData: [
      {
        image: "two_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "There isn't much to see in this little village, but the guy we were tasked with finding is here. He's too worried about his missing daughter, though, so that becomes our new priority.",
        ],
      },
    ],
    positions: [
      {
        x: 10,
        y: 11,
        width: 1,
        height: 1,
      },
    ],
  },
  "cape_brink": {
    mapIndex: 1,
    name: "Cape Brink",
    shortDescription: "Cape Brink",
    previewDescriptions: [],
    tourismData: [
      {
        image: "cape_brink",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "This is a teeny-tiny route. An old woman lives in a house at the top. Apparently, she pays a bit too much attention to people's Pokémon, but it turns out she's just trying to find one that can learn the ultimate techniques. Try visiting her with your starter!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "cape_brink-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.15 },
          { species: "fearow", probability: 0.1 },
          { species: "oddish", probability: 0.15 },
          { species: "gloom", probability: 0.05 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "golduck", probability: 0.05 },
          { species: "bellsprout", probability: 0.15 },
          { species: "weepinbell", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "slowbro", probability: 0.05 },
        ],
      },
      {
        image: "cape_brink",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "golduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.2 },
          { species: "slowbro", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.05 },
          { species: "goldeen", probability: 0.1 },
          { species: "poliwag", probability: 0.1 },
          { species: "poliwhirl", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 10,
        y: 9,
        width: 1,
        height: 2,
      },
    ],
  },
  "three_island": {
    mapIndex: 1,
    name: "Three Island",
    shortDescription: "Kin Island of Family Bonding",
    previewDescriptions: [],
    tourismData: [
      {
        image: "three_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/qftixi4zjqdbv1nusr6gu/15-Pewter-City.mp3?rlkey=p4lmneak868pfjznkzqqdvo7t&st=h4ao39b2&dl=0",
        notes: [
          "After his father asks us to look for his daughter, we arrive on this island only to find it overrun by Kanto bikers. That explains why the locals don't trust people from Kanto. After defeating them, the shopkeeper on Two Island (who's from Kanto) starts selling new items, now that people trust him enough to buy his stuff. Nice!",
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 14,
        width: 1,
        height: 1,
      },
    ],
  },
  "bond_bridge": {
    mapIndex: 1,
    name: "Bond Bridge",
    shortDescription: "Bond Bridge",
    previewDescriptions: ["Bond Bridge", "Berry Forest"],
    tourismData: [
      {
        image: "berry_forest-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        notes: [
          "The Berry Forest is located along this route. Maybe this is where Zigzagoon's Berry Garden is? Nah, couldn't be. Anyway, this is where we find Lostelle, being harassed by a nasty Hypno that is no match for us. The forest itself is a good place to visit if you need more berries, as new ones grow every day. I still prefer Hoenn's mechanic for growing our own trees, though.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "bond_bridge-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.2 },
          { species: "pidgeotto", probability: 0.1 },
          { species: "oddish", probability: 0.1 },
          { species: "gloom", probability: 0.1 },
          { species: "venonat", probability: 0.05 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "bellsprout", probability: 0.1 },
          { species: "weepinbell", probability: 0.1 },
          { species: "slowpoke", probability: 0.05 },
        ],
      },
      {
        image: "bond_bridge-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.15 },
          { species: "tentacruel", probability: 0.1 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.03 },
          { species: "krabby", probability: 0.15 },
          { species: "kingler", probability: 0.05 },
          { species: "horsea", probability: 0.15 },
          { species: "seadra", probability: 0.05 },
          { species: "psyduck", probability: 0.06 },
          { species: "slowpoke", probability: 0.06 },
        ],
      },
      {
        image: "berry_forest-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Berry Forest (grass)", value: "berry_forest_grass" },
        pokemon: [
          { species: "pidgey", probability: 0.05 },
          { species: "pidgeotto", probability: 0.1 },
          { species: "oddish", probability: 0.1 },
          { species: "gloom", probability: 0.1 },
          { species: "venonat", probability: 0.1 },
          { species: "venomoth", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "bellsprout", probability: 0.1 },
          { species: "weepinbell", probability: 0.1 },
          { species: "slowpoke", probability: 0.05 },
          { species: "drowzee", probability: 0.1 },
          { species: "hypno", probability: 0.05 },
          { species: "exeggcute", probability: 0.05 },
        ],
      },
      {
        image: "berry_forest-lake",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Berry Forest (lake)", value: "berry_forest_lake" },
        pokemon: [
          { species: "psyduck", probability: 0.2 },
          { species: "golduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.2 },
          { species: "slowbro", probability: 0.05 },
          { species: "magikarp", probability: 0.2 },
          { species: "gyarados", probability: 0.05 },
          { species: "goldeen", probability: 0.1 },
          { species: "seaking", probability: 0.05 },
          { species: "poliwag", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 14,
        width: 4,
        height: 1,
      },
    ],
  },
  "three_isle_port": {
    mapIndex: 1,
    name: "Three Isle Port",
    shortDescription: "Three Isle Port",
    previewDescriptions: ["Three Isle Port", "Three Isle Path"],
    tourismData: [
      {
        image: "three_isle_port",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        notes: [
          "They were no longer around by the time I took this photo, but this beach used to be full of troublemaking bikers. Other than that, make sure to pay a visit to the tunnel here after you beat the Pokémon League.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "three_isle_port-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/5th54lnkq1nnkme2cwyfv/28-Route-3.mp3?rlkey=t8izodaagge2on4tao2oed26l&st=72inc8ql&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "dunsparce", probability: 1 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 15,
        width: 2,
        height: 1,
      },
    ],
  },
  "four_island": {
    mapIndex: 2,
    name: "Four Island",
    shortDescription: "The Warm, Blue, Floe Island",
    previewDescriptions: ["Four Island", "Icefall Cave"],
    tourismData: [
      {
        image: "four_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/ugp7v5athek17jwmuh9oe/57-Sevii-Islands-Four-Five-Islands.mp3?rlkey=c5a9w5m1wxcsq9zi5mmnh9t02&st=c0lx0za2&dl=0",
        notes: [
          "This is Lorelei's hometown. According to one of the children there, every time she visits, she adds a plushie to her collection. How cute! We also find another Pokémon Day Care, but this time we can get eggs by leaving Pokémon there.",
        ],
      },
      {
        image: "icefall_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        notes: [
          "Icefall Cave is the only cold area in the entire archipelago. This is where Lorelei found her Lapras when she was a child. This time, she's instead confronting some Team Rocket grunts to protect her Lapras's friends.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "four_island-lake",
        music: "https://dl.dropboxusercontent.com/scl/fi/ugp7v5athek17jwmuh9oe/57-Sevii-Islands-Four-Five-Islands.mp3?rlkey=c5a9w5m1wxcsq9zi5mmnh9t02&st=c0lx0za2&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "wooper", probability: 0.25 },
          { species: "marill", probability: 0.25 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "magikarp", probability: 0.18 },
          { species: "gyarados", probability: 0.02 },
          { species: "poliwag", probability: 0.1 },
          { species: "poliwhirl", probability: 0.05 },
          { species: "goldeen", probability: 0.05 },
        ],
      },
      {
        image: "icefall_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Icefall Cave", value: "icefall_cave" },
        pokemon: [
          { species: "seel", probability: 0.1 },
          { species: "dewgong", probability: 0.12 },
          { species: "zubat", probability: 0.05 },
          { species: "golbat", probability: 0.15 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "swinub", probability: 0.35 },
          { species: "delibird", probability: 0.05 },
          { species: "sneasel", probability: 0.05 },
          { species: "jynx", probability: 0.03 },
        ],
      },
      {
        image: "icefall_cave-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Icefall Cave (water)", value: "icefall_cave_water" },
        pokemon: [
          { species: "seel", probability: 0.25 },
          { species: "dewgong", probability: 0.1 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "wooper", probability: 0.05 },
          { species: "marill", probability: 0.05 },
          { species: "magikarp", probability: 0.18 },
          { species: "gyarados", probability: 0.02 },
          { species: "goldeen", probability: 0.1 },
          { species: "poliwag", probability: 0.1 },
          { species: "poliwhirl", probability: 0.05 },
        ],
      },
      {
        image: "icefall_cave-water",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Icefall Cave (sea connection)", value: "icefall_cave_sea_connection" },
        pokemon: [
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "magikarp", probability: 0.18 },
          { species: "gyarados", probability: 0.02 },
          { species: "tentacool", probability: 0.15 },
          { species: "tentacruel", probability: 0.05 },
          { species: "lapras", probability: 0.02 },
          { species: "horsea", probability: 0.05 },
          { species: "seadra", probability: 0.1 },
          { species: "krabby", probability: 0.05 },
          { species: "kingler", probability: 0.1 },
          { species: "shellder", probability: 0.1 },
          { species: "staryu", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 4,
        y: 6,
        width: 1,
        height: 1,
      },
    ],
  },
  "five_island": {
    mapIndex: 2,
    name: "Five Island",
    shortDescription: "Chrono Island: Where Time Goes",
    previewDescriptions: [],
    tourismData: [
      {
        image: "five_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/ugp7v5athek17jwmuh9oe/57-Sevii-Islands-Four-Five-Islands.mp3?rlkey=c5a9w5m1wxcsq9zi5mmnh9t02&st=c0lx0za2&dl=0",
        notes: [
          "There isn't much going on in this little town, but we learn from its inhabitants that Team Rocket has built a warehouse in a nearby meadow that belongs to one of the local families. Rude!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "five_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/ugp7v5athek17jwmuh9oe/57-Sevii-Islands-Four-Five-Islands.mp3?rlkey=c5a9w5m1wxcsq9zi5mmnh9t02&st=c0lx0za2&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "shellder", probability: 0.07 },
          { species: "staryu", probability: 0.07 },
          { species: "hoppip", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 17,
        y: 13,
        width: 1,
        height: 1,
      },
    ],
  },
  "water_labyrinth": {
    mapIndex: 2,
    name: "Water Labyrinth",
    shortDescription: "Water Labyrinth",
    previewDescriptions: [],
    tourismData: [
      {
        image: "water_labyrinth",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "Do you like labyrinths? I do! It's not super hard, but the rocks in this water route form a little maze. If you complete it and have a Pokémon on your team that loves you dearly, the man in this pic will give you an egg.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "water_labyrinth",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.07 },
          { species: "remoraid", probability: 0.07 },
          { species: "hoppip", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 15,
        y: 12,
        width: 3,
        height: 1,
      },
    ],
  },
  "resort_gorgeous": {
    mapIndex: 2,
    name: "Resort Gorgeous",
    shortDescription: "Resort Gorgeous",
    previewDescriptions: ["Resort Gorgeous", "Lost Cave"],
    tourismData: [
      {
        image: "resort_gorgeous",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "Resort Gorgeous is an area that belongs to Lady Selphy who, to be honest, is incredibly self-centred. She isn't in her house the first time we visit because she got bored, went into Lost Cave and... got lost. After we rescue her, she'll ask us to show her different Pokémon, but if we take too long, she'll get disappointed and ask for a different one.",
        ],
      },
      {
        image: "resort_gorgeous-lost_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "Lost Cave sits east of Resort Gorgeous, and it's one of those mazes where you have to choose a direction and, if you get it wrong, you go back to the first room. I really like those types of mazes, but as a kid I remember not understanding a thing haha.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "resort_gorgeous",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.07 },
          { species: "remoraid", probability: 0.07 },
          { species: "hoppip", probability: 0.1 },
        ],
      },
      {
        image: "resort_gorgeous-lost_cave_inside",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Lost Cave", value: "lost_cave" },
        pokemon: [
          { species: "gastly", probability: 0.25 },
          { species: "haunter", probability: 0.25 },
          { species: "zubat", probability: 0.2 },
          { species: "golbat", probability: 0.2 },
          { species: "misdreavus", probability: 0.05 },
          { species: "murkrow", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 17,
        y: 11,
        width: 3,
        height: 1,
      },
    ],
  },
  "five_isle_meadow": {
    mapIndex: 2,
    name: "Five Isle Meadow",
    shortDescription: "Five Isle Meadow",
    previewDescriptions: [],
    tourismData: [
      {
        image: "five_isle_meadow-rocket_base",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "In this area, east of the island's town, sits the Team Rocket Warehouse. Apparently, they set up camp here after we defeated Giovanni. The bikers from Three Island? Yup, they're also Team Rocket associates. They all thought Giovanni's defeat was just a rumour we started until we defeated the ones inside this warehouse.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "five_isle_meadow-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "pidgey", probability: 0.15 },
          { species: "pidgeotto", probability: 0.15 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "sentret", probability: 0.28 },
          { species: "hoppip", probability: 0.15 },
          { species: "togepi", probability: 0.02 },
        ],
      },
      {
        image: "five_isle_meadow-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.07 },
          { species: "remoraid", probability: 0.07 },
          { species: "hoppip", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 18,
        y: 13,
        width: 1,
        height: 2,
      },
    ],
  },
  "memorial_pillar": {
    mapIndex: 2,
    name: "Memorial Pillar",
    shortDescription: "Memorial Pillar",
    previewDescriptions: [],
    tourismData: [
      {
        image: "memorial_pillar",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This stone monument was raised by the trainer you see in the photo in memory of his beloved Onix. It loved Lemonade, so it'd be nice if you left some as an offering.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "memorial_pillar-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "hoppip", probability: 1 },
        ],
      },
      {
        image: "memorial_pillar-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.02 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.02 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.07 },
          { species: "remoraid", probability: 0.07 },
          { species: "hoppip", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 14,
        width: 1,
        height: 3,
      },
    ],
  },
  "six_island": {
    mapIndex: 3,
    name: "Six Island",
    shortDescription: "Fortune Island of Aged Wisdom",
    previewDescriptions: [],
    tourismData: [
      {
        image: "six_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/nv25ar8njt5xwl9zc94wc/62-Sevii-Islands-Six-Seven-Islands.mp3?rlkey=18sql7y0sraygomlepvmbjb70&st=hf51i8rv&dl=0",
        notes: [
          "This island is where the mysteries begin. At least, archaeologically speaking. As a child, this island was the last hint that made me think the Sevii Islands were a reference to an archipelago in my country: seven main islands, a few smaller ones that are harder to travel to, and one of the main islands being a great place for stargazing (Six Island). They're unrelated, of course, but I thought there might be some inspiration, and it made me very happy.",
        ],
      },
    ],
    positions: [
      {
        x: 18,
        y: 7,
        width: 1,
        height: 1,
      },
    ],
  },
  "water_path": {
    mapIndex: 3,
    name: "Water Path",
    shortDescription: "Water Path",
    previewDescriptions: [],
    tourismData: [
      {
        image: "water_path",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This route, despite what its name might suggest, doesn't have that much water. Especially compared with the other islands. What it does have is a house where a woman will measure Heracross's horns, as it's her favourite Pokémon.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "water_path-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.1 },
          { species: "fearow", probability: 0.15 },
          { species: "oddish", probability: 0.1 },
          { species: "gloom", probability: 0.05 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "bellsprout", probability: 0.1 },
          { species: "weepinbell", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "sentret", probability: 0.2 },
        ],
      },
      {
        image: "water_path-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.04 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.04 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.1 },
          { species: "remoraid", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 19,
        y: 5,
        width: 1,
        height: 5,
      },
    ],
  },
  "green_path": {
    mapIndex: 3,
    name: "Green Path",
    shortDescription: "Green Path",
    previewDescriptions: ["Green Path", "Pattern Bush"],
    tourismData: [
      {
        image: "green_path-pattern_bush",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        notes: [
          "The most interesting part of this route is the Pattern Bush, a small forest where the grass grows in strange patterns. Plenty of Bug-type Pokémon live here!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "green_path-pattern_bush",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Pattern Bush", value: "pattern_bush" },
        pokemon: [
          { species: "caterpie", probability: 0.1 },
          { species: "metapod", probability: 0.1 },
          { species: "weedle", probability: 0.1 },
          { species: "kakuna", probability: 0.2 },
          { species: "ledyba", probability: 0.15 },
          { species: "spinarak", probability: 0.15 },
          { species: "heracross", probability: 0.2 },
        ],
      },
      {
        image: "green_path-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.04 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.04 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.1 },
          { species: "remoraid", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 5,
        width: 3,
        height: 1,
      },
    ],
  },
  "outcast_island": {
    mapIndex: 3,
    name: "Outcast Island",
    shortDescription: "Outcast Island",
    previewDescriptions: ["Outcast Island", "Altering Cave"],
    tourismData: [
      {
        image: "outcast_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This island in the middle of nowhere is where we find Altering Cave. Apparently, it was meant to be used for event Pokémon, but ended up featuring only Zubat.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "outcast_island-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.15 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.04 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.04 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.1 },
          { species: "remoraid", probability: 0.1 },
        ],
      },
      {
        image: "outcast_island-altering_cave",
        music: "https://dl.dropboxusercontent.com/scl/fi/5hjqtsg0p23i8z9jnajpb/30-Mt.-Moon.mp3?rlkey=5p2nz4cbwyowda2x8fg6gkpw5&st=dh0kmqpp&dl=0",
        area: { label: "Altering Cave", value: "altering_cave" },
        pokemon: [
          { species: "zubat", probability: 1 },
        ],
      },
    ],
    positions: [
      {
        x: 16,
        y: 5,
        width: 3,
        height: 1,
      },
    ],
    positions: [
      {
        x: 16,
        y: 2,
        width: 1,
        height: 3,
      },
    ],
  },
  "ruin_valley": {
    mapIndex: 3,
    name: "Ruin Valley",
    shortDescription: "Ruin Valley",
    previewDescriptions: ["Ruin Valley", "Dotted Hole"],
    tourismData: [
      {
        image: "ruin_valley-dotted_hole",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "Plenty of rare Pokémon in this area, at least for Kanto. Within these ruins, we find the Sapphire, a clear reference to Hoenn. The Ruby was in Mt. Ember, but I didn't have a good picture of it lol. Back in One Island, Celio needs both stones to allow trading with Hoenn. Shame the Sapphire gets stolen by the Team Rocket before we can do so. But thanks to that, we get the final password to access their warehouse back on Five Island.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "ruin_valley-grass",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.15 },
          { species: "fearow", probability: 0.1 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "natu", probability: 0.15 },
          { species: "marill", probability: 0.1 },
          { species: "yanma", probability: 0.1 },
          { species: "wooper", probability: 0.1 },
          { species: "wobbuffet", probability: 0.05 },
        ],
      },
      {
        image: "ruin_valley-dotted_hole",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Lake", value: "lake" },
        pokemon: [
          { species: "magikarp", probability: 0.18 },
          { species: "gyarados", probability: 0.02 },
          { species: "goldeen", probability: 0.2 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "poliwag", probability: 0.1 },
          { species: "poliwhirl", probability: 0.1 },
          { species: "marill", probability: 0.15 },
          { species: "wooper", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 17,
        y: 9,
        width: 2,
        height: 2,
      },
    ],
  },
  "seven_island": {
    mapIndex: 3,
    name: "Seven Island",
    shortDescription: "Quest Island of Infinity",
    previewDescriptions: [],
    tourismData: [
      {
        image: "seven_island",
        music: "https://dl.dropboxusercontent.com/scl/fi/nv25ar8njt5xwl9zc94wc/62-Sevii-Islands-Six-Seven-Islands.mp3?rlkey=18sql7y0sraygomlepvmbjb70&st=hf51i8rv&dl=0",
        notes: [
          "There isn't much going on in this town. It sits amid rugged wilderness, as most of the island remains untouched by humans.",
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 10,
        width: 1,
        height: 1,
      },
    ],
  },
  "trainer_tower": {
    mapIndex: 3,
    name: "Trainer Tower",
    shortDescription: "Trainer Tower",
    previewDescriptions: [],
    tourismData: [
      {
        image: "trainer_tower",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This tower is pretty much the only place in this installment where you can test your battling skills. I'm not a fan of this aspect of the franchise, but it's still interesting!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "trainer_tower",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.14 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.04 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.04 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.08 },
          { species: "remoraid", probability: 0.08 },
          { species: "mantine", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 8,
        width: 1,
        height: 2,
      },
    ],
  },
  "canyon_entrance": {
    mapIndex: 3,
    name: "Canyon Entrance",
    shortDescription: "Canyon Entrance",
    previewDescriptions: [],
    tourismData: [
      {
        image: "canyon_entrance",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This little area serves as the entrance to the much bigger Sevault Canyon. Time for you to warm up!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "canyon_entrance",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "spearow", probability: 0.15 },
          { species: "fearow", probability: 0.15 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "psyduck", probability: 0.05 },
          { species: "slowpoke", probability: 0.05 },
          { species: "sentret", probability: 0.3 },
          { species: "phanpy", probability: 0.15 },
        ],
      },
    ],
    positions: [
      {
        x: 6,
        y: 11,
        width: 1,
        height: 1,
      },
    ],
  },
  "sevault_canyon": {
    mapIndex: 3,
    name: "Sevault Canyon",
    shortDescription: "Sevault Canyon",
    previewDescriptions: [],
    tourismData: [
      {
        image: "sevault_canyon",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "Within this canyon, we find a mix of grassy and arid patches surrounded by rugged terrain. Don't miss the chance to solve the puzzle inside Tanoby Key, as doing so is necessary to fully unlock the Tanoby Ruins to the south.",
        ],
      },
    ],
    catchemallData: [
      {
        image: "sevault_canyon",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        area: { label: "Grass", value: "grass" },
        pokemon: [
          { species: "fearow", probability: 0.1 },
          { species: "meowth", probability: 0.1 },
          { species: "persian", probability: 0.05 },
          { species: "geodude", probability: 0.15 },
          { species: "graveler", probability: 0.05 },
          { species: "onix", probability: 0.05 },
          { species: "cubone", probability: 0.1 },
          { species: "marowak", probability: 0.1 },
          { species: "skarmory", probability: 0.05 },
          { species: "phanpy", probability: 0.2 },
          { species: "larvitar", probability: 0.05 },
        ],
      },
    ],
    positions: [
      {
        x: 7,
        y: 11,
        width: 1,
        height: 3,
      },
    ],
  },
  "tanoby_ruins": {
    mapIndex: 3,
    name: "Tanoby Ruins",
    shortDescription: "Tanoby Ruins",
    previewDescriptions: ["Tanoby Ruins", "Tanoby Chambers"],
    tourismData: [
      {
        image: "tanoby_ruins",
        music: "https://dl.dropboxusercontent.com/scl/fi/lqva1hibumgb8e6y8p777/61-Sevii-Islands.mp3?rlkey=f7i0r6mkalo4osoriz2ixnax6&st=ngjzlpsa&dl=0",
        notes: [
          "This area contains multiple mysterious chambers. If you've solved the Tanoby Key puzzle back at Sevault Canyon, it'll be a bit less mysterious what these are for. If you plan on catching Pokémon within these chambers, I recommend taking notes of what you find in each one!",
        ],
      },
    ],
    catchemallData: [
      {
        image: "tanoby_ruins-sea",
        music: "https://dl.dropboxusercontent.com/scl/fi/g40ytg5jx455txq2ev1e8/51-Surf.mp3?rlkey=02m3lo74gw2o0u587f5crigkk&st=kus19yxl&dl=0",
        area: { label: "Sea", value: "sea" },
        pokemon: [
          { species: "tentacool", probability: 0.14 },
          { species: "tentacruel", probability: 0.05 },
          { species: "magikarp", probability: 0.14 },
          { species: "gyarados", probability: 0.02 },
          { species: "krabby", probability: 0.14 },
          { species: "kingler", probability: 0.04 },
          { species: "horsea", probability: 0.14 },
          { species: "seadra", probability: 0.04 },
          { species: "psyduck", probability: 0.04 },
          { species: "slowpoke", probability: 0.04 },
          { species: "qwilfish", probability: 0.08 },
          { species: "remoraid", probability: 0.08 },
          { species: "mantine", probability: 0.05 },
        ],
      },
      {
        image: "tanoby_ruins-monean_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Monean Chamber)", value: "tanoby_ruins_monean_chamber" },
        pokemon: [
          { species: "unown_a", probability: 0.9 },
          { species: "unown_qm", probability: 0.1 },
        ],
      },
      {
        image: "tanoby_ruins-liptoo_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Liptoo Chamber)", value: "tanoby_ruins_liptoo_chamber" },
        pokemon: [
          { species: "unown_c", probability: 0.45 },
          { species: "unown_d", probability: 0.3 },
          { species: "unown_h", probability: 0.13 },
          { species: "unown_u", probability: 0.07 },
          { species: "unown_o", probability: 0.05 },
        ],
      },
      {
        image: "tanoby_ruins-weepth_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Weepth Chamber)", value: "tanoby_ruins_weepth_chamber" },
        pokemon: [
          { species: "unown_n", probability: 0.5 },
          { species: "unown_s", probability: 0.3 },
          { species: "unown_i", probability: 0.13 },
          { species: "unown_e", probability: 0.07 },
        ],
      },
      {
        image: "tanoby_ruins-dilford_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Dilford Chamber)", value: "tanoby_ruins_dilford_chamber" },
        pokemon: [
          { species: "unown_p", probability: 0.4 },
          { species: "unown_j", probability: 0.2 },
          { species: "unown_l", probability: 0.2 },
          { species: "unown_r", probability: 0.14 },
          { species: "unown_q", probability: 0.06 },
        ],
      },
      {
        image: "tanoby_ruins-scufib_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Scufib Chamber)", value: "tanoby_ruins_scufib_chamber" },
        pokemon: [
          { species: "unown_y", probability: 0.4 },
          { species: "unown_g", probability: 0.22 },
          { species: "unown_t", probability: 0.2 },
          { species: "unown_f", probability: 0.13 },
          { species: "unown_k", probability: 0.05 },
        ],
      },
      {
        image: "tanoby_ruins-rixy_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Rixy Chamber)", value: "tanoby_ruins_rixy_chamber" },
        pokemon: [
          { species: "unown_v", probability: 0.47 },
          { species: "unown_w", probability: 0.3 },
          { species: "unown_x", probability: 0.1 },
          { species: "unown_m", probability: 0.08 },
          { species: "unown_b", probability: 0.05 },
        ],
      },
      {
        image: "tanoby_ruins-viapois_chamber",
        music: "https://dl.dropboxusercontent.com/scl/fi/fr3o37t5twjhv5q67t0sl/19-Viridian-Forest.mp3?rlkey=0y73cwau7woffidynqw8jufct&st=4gblq8vz&dl=0",
        area: { label: "Tanoby Ruins (Viapois Chamber)", value: "tanoby_ruins_viapois_chamber" },
        pokemon: [
          { species: "unown_z", probability: 0.9 },
          { species: "unown_em", probability: 0.1 },
        ],
      },
    ],
    positions: [
      {
        x: 4,
        y: 14,
        width: 7,
        height: 1,
      },
    ],
  },
}