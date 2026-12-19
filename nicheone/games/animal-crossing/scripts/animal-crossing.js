"use strict";
var AnimalCrossing = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    ANIMATIONS: () => ANIMATIONS,
    COLLISION_SIZES: () => COLLISION_SIZES,
    COMPATIBLE_VERSIONS: () => COMPATIBLE_VERSIONS,
    CURRENT_VERSION: () => CURRENT_VERSION,
    DIALOGUE_VARIABLES: () => DIALOGUE_VARIABLES,
    DOWN: () => DOWN,
    EVENT_SIZES: () => EVENT_SIZES,
    FRAME_LIMIT: () => FRAME_LIMIT,
    GAME_SPRITES: () => GAME_SPRITES,
    IMAGE_SIZES: () => IMAGE_SIZES,
    KEY_PRESSES: () => KEY_PRESSES,
    LEFT: () => LEFT,
    MOVEMENT_SPEED: () => MOVEMENT_SPEED,
    MUSIC: () => MUSIC,
    RAW_BACKGROUND_MAP: () => RAW_BACKGROUND_MAP,
    RAW_COLLISIONS_MAP: () => RAW_COLLISIONS_MAP,
    RAW_NPCS_MAP: () => RAW_NPCS_MAP,
    RIGHT: () => RIGHT,
    SAVED_GAME_KEY: () => SAVED_GAME_KEY,
    SFX: () => SFX,
    UP: () => UP,
    WEATHER_MAPS: () => WEATHER_MAPS,
    animateSprites: () => animateSprites,
    backgroundMap: () => backgroundMap,
    backgroundMapParser: () => backgroundMapParser,
    callMuseum: () => callMuseum,
    callNooksCranny: () => callNooksCranny,
    closePhoneService: () => closePhoneService,
    openMuseumDonate: () => openMuseumDonate,
    openNookShop: () => openNookShop,
    resetGameSave: () => resetGameSave,
    toggleInventoryUI: () => toggleInventoryUI,
    toggleOptionsUI: () => toggleOptionsUI,
    togglePhoneUI: () => togglePhoneUI,
    canActionHappen: () => canActionHappen,
    canvas0: () => canvas0,
    canvas1: () => canvas1,
    canvas2: () => canvas2,
    canvas3: () => canvas3,
    collisionsMap: () => collisionsMap,
    collisionsMapParser: () => collisionsMapParser,
    continueConversation: () => continueConversation,
    conversationIndex: () => conversationIndex,
    ctx0: () => ctx0,
    ctx1: () => ctx1,
    ctx2: () => ctx2,
    ctx3: () => ctx3,
    currentDay: () => currentDay,
    currentDayTime: () => currentDayTime,
    currentMonth: () => currentMonth,
    currentSeason: () => currentSeason,
    currentWeather: () => currentWeather,
    currentWeekDay: () => currentWeekDay,
    debugCollisions: () => debugCollisions,
    debugEvents: () => debugEvents,
    debugImages: () => debugImages,
    drawGameElements: () => drawGameElements,
    drawNpcConversation: () => drawNpcConversation,
    drawUIButtons: () => drawUIButtons,
    eventsMap: () => eventsMap,
    eventsMapParser: () => eventsMapParser,
    finishConversation: () => finishConversation,
    frameCount: () => frameCount,
    fullNpcInteractions: () => fullNpcInteractions,
    gameData: () => gameData,
    gameLoop: () => gameLoop,
    getBackgroundMap: () => getBackgroundMap,
    getCollisionMap: () => getCollisionMap,
    getConversationById: () => getConversationById,
    getEvent: () => getEvent,
    getEventsMap: () => getEventsMap,
    getForegroundMap: () => getForegroundMap,
    getFullCharacterHitbox: () => getFullCharacterHitbox,
    getNpcsMap: () => getNpcsMap,
    getOppositePlayerDirection: () => getOppositePlayerDirection,
    getOrderedElements: () => getOrderedElements,
    getPrevTime: () => getPrevTime,
    getRenderedMap: () => getRenderedMap,
    getWeatherMap: () => getWeatherMap,
    globalConversations: () => globalConversations,
    handleActionKeyPresses: () => handleActionKeyPresses,
    handleConversationOptionSelected: () => handleConversationOptionSelected,
    handleDynamicConversation: () => handleDynamicConversation,
    handleInteraction: () => handleInteraction,
    handleInventoryNavigation: () => handleInventoryNavigation,
    handleMovementKeyPresses: () => handleMovementKeyPresses,
    handleNpcsMovements: () => handleNpcsMovements,
    handleOpenInventory: () => handleOpenInventory,
    handleOptionChoosing: () => handleOptionChoosing,
    handlePick: () => handlePick,
    handleRead: () => handleRead,
    handleShake: () => handleShake,
    handleTalk: () => handleTalk,
    handleUIKeyPresses: () => handleUIKeyPresses,
    imagesMap: () => imagesMap,
    imagesMapParser: () => imagesMapParser,
    increaseNpcTimesSpokenToday: () => increaseNpcTimesSpokenToday,
    initGame: () => initGame,
    interactionData: () => interactionData,
    isAudioActive: () => isAudioActive,
    isConversationOpen: () => isConversationOpen,
    isFallbackInteraction: () => isFallbackInteraction,
    isInteractionDelayActive: () => isInteractionDelayActive,
    isInventoryOpen: () => isInventoryOpen,
    isMenuOpen: () => isMenuOpen,
    isOptionsOpen: () => isOptionsOpen,
    isPhoneMenuOpen: () => isPhoneMenuOpen,
    isSplashScreenOpen: () => isSplashScreenOpen,
    loadGame: () => loadGame,
    loadGameElements: () => loadGameElements,
    mapHeight: () => mapHeight,
    mapWidth: () => mapWidth,
    npcDetails: () => npcDetails,
    npcsMap: () => npcsMap,
    npcsMapParser: () => npcsMapParser,
    parseConversations: () => parseConversations,
    parseNpcConversations: () => parseNpcConversations,
    parseNpcDetails: () => parseNpcDetails,
    playAmbienceSFX: () => playAmbienceSFX,
    playTrackPerHour: () => playTrackPerHour,
    playerGender: () => playerGender,
    rainMapParser: () => rainMapParser,
    renderDistanceX: () => renderDistanceX,
    renderDistanceY: () => renderDistanceY,
    replaceDialogueVariables: () => replaceDialogueVariables,
    resetTimesSpokenToday: () => resetTimesSpokenToday,
    saveGame: () => saveGame,
    scrollInventoryToFocusedItem: () => scrollInventoryToFocusedItem,
    setConversationIndex: () => setConversationIndex,
    setImagesMap: () => setImagesMap,
    setInteractionData: () => setInteractionData,
    setIsAudioActive: () => setIsAudioActive,
    setIsConversationOpen: () => setIsConversationOpen,
    setIsInteractionDelayActive: () => setIsInteractionDelayActive,
    setIsOptionsOpen: () => setIsOptionsOpen,
    setIsSplashScreenOpen: () => setIsSplashScreenOpen,
    setNpcsMap: () => setNpcsMap,
    showDialogLetterByLetter: () => showDialogLetterByLetter,
    showOptions: () => showOptions,
    toggleAudio: () => toggleAudio,
    toggleCredits: () => toggleCredits,
    toggleMenu: () => toggleMenu,
    togglePhoneMenu: () => togglePhoneMenu,
    updateClock: () => updateClock,
    updatePickedItem: () => updatePickedItem,
    updateShookElement: () => updateShookElement,
    validateRequirement: () => validateRequirement
  });

  // src/enums.ts
  var NpcSpecies = /* @__PURE__ */ ((NpcSpecies2) => {
    NpcSpecies2["cats"] = "cats";
    NpcSpecies2["dogs"] = "dogs";
    NpcSpecies2["frogs"] = "frogs";
    NpcSpecies2["hamsters"] = "hamsters";
    NpcSpecies2["koalas"] = "koalas";
    NpcSpecies2["rabbits"] = "rabbits";
    return NpcSpecies2;
  })(NpcSpecies || {});
  var NpcPersonalities = /* @__PURE__ */ ((NpcPersonalities2) => {
    NpcPersonalities2["cranky"] = "cranky";
    NpcPersonalities2["jock"] = "jock";
    NpcPersonalities2["lazy"] = "lazy";
    NpcPersonalities2["normal"] = "normal";
    NpcPersonalities2["peppy"] = "peppy";
    NpcPersonalities2["sisterly"] = "sisterly";
    NpcPersonalities2["smug"] = "smug";
    NpcPersonalities2["snooty"] = "snooty";
    return NpcPersonalities2;
  })(NpcPersonalities || {});
  var NpcNames = /* @__PURE__ */ ((NpcNames2) => {
    NpcNames2["bob"] = "bob";
    NpcNames2["lyman"] = "lyman";
    NpcNames2["mitzi/mitzi"] = "mitzi/mitzi";
    NpcNames2["timmy_phone"] = "timmy_phone";
    NpcNames2["blathers_phone"] = "blathers_phone";
    return NpcNames2;
  })(NpcNames || {});

  // src/constants.ts
  var FRAME_LIMIT = 15;
  var MOVEMENT_SPEED = 1;
  var COMPATIBLE_VERSIONS = ["0.1.2"];
  var CURRENT_VERSION = "0.1.2";
  var MUSIC = {
    ["sunny" /* sunny */]: {
      "00": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/hw1rx31kk286j3j1qrpc9/00.mp3?rlkey=h8vbnq7mh7mcl92nyk5i0zafy&st=qij06e97&dl=0"),
      "01": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/53jw99wajg30zhoty1j50/01.mp3?rlkey=8gd1doun37pp2003a20yz7vmn&st=o51dv3xa&dl=0"),
      "02": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/mfhtq420n3d45m5qcbx2e/02.mp3?rlkey=68f3s5n88ugfe4qrrr3b9i6mc&st=sf2rlrdr&dl=0"),
      "03": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/98tkzrys8ozb4hv0frpa4/03.mp3?rlkey=aiezuk6s9890ft8809n3j4d4q&st=waqee80s&dl=0"),
      "04": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/tymursn799uct51mpx12k/04.mp3?rlkey=3sg7a3lzwb8ezh171ka93nqm4&st=7gswash6&dl=0"),
      "05": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/lrmsvy1bojgfugms4ldtb/05.mp3?rlkey=jrp5pkz6s0nsdzvx75iv6vqk0&st=r45f7riu&dl=0"),
      "06": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/vo0e7lt5ppsv1mb52xs3q/06.mp3?rlkey=kbqqd5cka8cxjea5m57u057i8&st=x1u2cx39&dl=0"),
      "07": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/u2vy6shpv3yh0bdq2w3sm/07.mp3?rlkey=idvf5cjhr4lygjus4ewofschv&st=eowpcyie&dl=0"),
      "08": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/lyjwsjs18xaecl2bo6eig/08.mp3?rlkey=3mqefpq49nnlkwgv3w5wi3mbf&st=i6u8czmo&dl=0"),
      "09": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/u6x50wpfy4rgvkbvydxee/09.mp3?rlkey=jo7ji5ufh12tgnnarelqvc0ib&st=a3t5xzac&dl=0"),
      "10": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/vn0xezjrwlbc5lgxx6sul/10.mp3?rlkey=8e242hlntwjt61zp60idjxdr7&st=ydit467y&dl=0"),
      "11": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/vpvaixt5gf2wktyzcnvk8/11.mp3?rlkey=8gqseqhhqu35ynon9ivts2z0j&st=udfypggp&dl=0"),
      "12": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/k15s89lskfi5bwbposh3g/12.mp3?rlkey=4zmms01424599vh30xu3d5b9v&st=fsj1lfo1&dl=0"),
      "13": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/zvofryu0goh3gcpb2es1b/13.mp3?rlkey=b1g59wml5enb4si1rla26q73z&st=p8lzfsg8&dl=0"),
      "14": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/d6ahtctqjo93py50n660q/14.mp3?rlkey=p6n6wb00l8hq10uoit83rg99u&st=dmsz8mhy&dl=0"),
      "15": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/1ewuaethdk3pn1381yg7a/15.mp3?rlkey=h406bwy4o6pf7k9b6qasns5cv&st=3tvijeri&dl=0"),
      "16": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/svt5is89pukxfruetfq56/16.mp3?rlkey=5azua7evq1r4wwrssuuxkht9x&st=7zofn4hy&dl=0"),
      "17": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/2fec8glou1w3abbrgam6l/17.mp3?rlkey=6fqkus4skllpluyyrsfmqqsx2&st=qa02fqf1&dl=0"),
      "18": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/962sxvobjog49l2en050f/18.mp3?rlkey=y6wdb8qf1q08n5w0pwmyt84ns&st=xm5kdfr2&dl=0"),
      "19": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/da2vhpoa5fo3ojz8v4ieu/19.mp3?rlkey=ktha3ps9soqw78c3lrtnovc4h&st=hjx3ilw0&dl=0"),
      "20": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/25zp3hz01qsq3bd0x7y0a/20.mp3?rlkey=wuve03lvmh64fxac4tyn0yevm&st=67bvkosq&dl=0"),
      "21": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/xq1peuap8esju6tsgdukm/21.mp3?rlkey=k7d3yct27cc7788vssp98fgyu&st=2jge13ou&dl=0"),
      "22": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/21rihs2l39pqd9e0xl3rv/22.mp3?rlkey=nxhltg5yaddfy0aiym8y3725y&st=k9dlanx0&dl=0"),
      "23": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/nxaw46yjx1ymucgmdxtdn/23.mp3?rlkey=y6vdht1v7t8ro3ipc3d5hj0wz&st=d1nvkku0&dl=0")
    },
    ["rain" /* rain */]: {
      "00": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/xkqv2m7gguc77ohnje9ad/00.mp3?rlkey=shsyerq92p84zw9nrx7ogvn5y&st=xie91hx6&dl=0"),
      "01": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/n2puprvuzu1if08b6vt4i/01.mp3?rlkey=kzvyi6pacll54jqwfq55jv8cg&st=hnkoetws&dl=0"),
      "02": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/em2ao1lcyh2yli335nzo3/02.mp3?rlkey=pqex5plarh3qwjmh03n15fg9f&st=a2nnajx7&dl=0"),
      "03": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/d0zp76ye261d29r562tqq/03.mp3?rlkey=w4jyesa5n4qp4b4uvs5roi6ox&st=j55dyhtt&dl=0"),
      "04": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/yzgwztha52s4utwdma4as/04.mp3?rlkey=4ilgmujh6u0poj3210gnukzlr&st=4pejct34&dl=0"),
      "05": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/ohv730nnvz5ujhtvcptte/05.mp3?rlkey=fih6wers9lugsgsf3kiph8ki8&st=cw43kgmj&dl=0"),
      "06": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/rv498fzmbisz7hr0daks6/06.mp3?rlkey=v4nloezybytwtm8rjuuhqvuiw&st=4qtluboa&dl=0"),
      "07": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/1h804e2kjnw10ggfm674b/07.mp3?rlkey=4vc8w1rd5v29c19tt0rcqltmr&st=bf9v1tzu&dl=0"),
      "08": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/4qqyjb4vrmxpilutudbpi/08.mp3?rlkey=0so4lsnqu4da470ruxrxarasf&st=x7z9nx4t&dl=0"),
      "09": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/5lztb3ttktdgrena133r9/09.mp3?rlkey=9ofiuiw0d3vkcaqwuldhr3zuf&st=dqp3toud&dl=0"),
      "10": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/zxrebjoyqpalzdr1du6ka/10.mp3?rlkey=ra4yagz82zitck56kq96jfxq0&st=imv5fx5l&dl=0"),
      "11": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/qvzmi3gpsos0spaa1bei0/11.mp3?rlkey=njx9txmqxkqqdm1r460ii073r&st=o2jmo65q&dl=0"),
      "12": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/g7x26b79m2ngz9y8lmik6/12.mp3?rlkey=fljy3okrkf0ulx3d0gbcwqvaq&st=1bdzml4v&dl=0"),
      "13": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/nyein6zupk7svnakk3rrw/13.mp3?rlkey=djn6tjdelo6caddkevwb67wxa&st=w38vof0y&dl=0"),
      "14": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/pca8v6tcyxp5ky8q98xut/14.mp3?rlkey=mo3bq0ccujm0kan9a9martgd3&st=2bc4ua2t&dl=0"),
      "15": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/0l0o92nc23dqkn6grpmxx/15.mp3?rlkey=vedhkeigkaqlckwbqm0g6o461&st=soflmbxc&dl=0"),
      "16": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/lw4pgtpdxxlst4qb2mpxn/16.mp3?rlkey=qok3zjauoe50asqw88cvhj7fx&st=ahwnbl6o&dl=0"),
      "17": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/n06y9ba0gucda7s7ywgu9/17.mp3?rlkey=sde1ezvv9cgvgfukymfey7sj9&st=x0j894y4&dl=0"),
      "18": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/ilxxzbyrzmp1mcxbg7o6m/18.mp3?rlkey=lyup3vovgxw03zrpr0zyhaeuj&st=bz6daoxx&dl=0"),
      "19": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/wv6y13qhjrsbma848r6pr/19.mp3?rlkey=ga8ryrsk3aatzb4zsspj00frp&st=n3el7f4f&dl=0"),
      "20": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/5jxb3m4yf9ielgk05ho9o/20.mp3?rlkey=lnj089f7lty47yqgwo472ion7&st=gdzcqlpd&dl=0"),
      "21": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/hnq313pma4d1hvzk36oba/21.mp3?rlkey=l20ggt9t8wet4zau1jmv2go7r&st=f8einmuh&dl=0"),
      "22": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/2v70ofyl1qjfee6i5digw/22.mp3?rlkey=2l0a6xwg5wjtd1yy79r6yilkb&st=66o24ytj&dl=0"),
      "23": deferredAudio("https://dl.dropboxusercontent.com/scl/fi/f2ewvbcw4wye8ly0o40ux/23.mp3?rlkey=ebc63y39zkmppz2u2sqsj4mx7&st=po9h8vja&dl=0")
    }
  };
  var SFX = {
    itemPick: deferredAudio("https://dl.dropboxusercontent.com/scl/fi/o5r66vo6f1hcj1gu39l3p/pick_item.wav?rlkey=58xcgbfmwhdtus4jzfffbgxkn&st=dmctek2f&dl=0"),
    treeShake: deferredAudio("https://dl.dropboxusercontent.com/scl/fi/rr2t6rrorpm8uuze4y3vf/shake_tree.wav?rlkey=9p7m6m90xlc80qtmh05opq2m2&st=v3m5b3g1&dl=0"),
    rainCalm: deferredAudio("https://dl.dropboxusercontent.com/scl/fi/m8bbl8drpp6ol4g05y5hx/rain_calm.mp3?rlkey=vnmsdytmxbtqr8aptkx4x9ef8&st=l1sohcja&dl=0"),
    grassWind: deferredAudio("https://dl.dropboxusercontent.com/scl/fi/n4zxtbgnqdqpwvue32crb/grass_wind.mp3?rlkey=5b8ouiz4h4b5k1nfshd1qy19v&st=cib50h9n&dl=0")
  };
  var GAME_SPRITES = {
    tree: new Image(),
    apple: new Image(),
    cherry: new Image(),
    lemon: new Image(),
    orange: new Image(),
    peach: new Image(),
    persimmon: new Image(),
    picked: new Image(),
    house_kiki: new Image(),
    grass: new Image(),
    white_flowers_1: new Image(),
    white_flowers_2: new Image(),
    pink_flowers_1: new Image(),
    red_tulips: new Image(),
    white_tulips: new Image(),
    yellow_tulips: new Image(),
    red_pansies: new Image(),
    white_pansies: new Image(),
    yellow_pansies: new Image(),
    bloom_dandelions: new Image(),
    young_dandelions: new Image(),
    top_path: new Image(),
    v_path: new Image(),
    h_path: new Image(),
    tr_path: new Image(),
    tl_path: new Image(),
    br_path: new Image(),
    bl_path: new Image(),
    bob: new Image(),
    kiki: new Image(),
    sydney: new Image(),
    lyman: new Image(),
    melba: new Image(),
    dotty: new Image(),
    cookie: new Image(),
    mitzi: new Image(),
    henry: new Image(),
    biskit: new Image(),
    marlo: new Image(),
    coco: new Image(),
    timmy_phone: new Image(),
    blathers_phone: new Image(),
    inventory_icon: new Image(),
    rain_weather: new Image()
  };
  var isOptionsOpen = false;
  var conversationIndex = 0;
  var KEY_PRESSES = {};
  var isSplashScreenOpen = true;
  var fullNpcInteractions = {
    bob: {},
    lyman: {},
    "mitzi/mitzi": {},
    timmy_phone: {},
    blathers_phone: {}
  };
  var setIsOptionsOpen = (updatedIsOptionsOpen) => {
    isOptionsOpen = updatedIsOptionsOpen;
  };
  var setConversationIndex = (updatedConversationIndex) => {
    conversationIndex = updatedConversationIndex;
  };
  var setIsSplashScreenOpen = (updatedIsSplashScreenOpen) => {
    isSplashScreenOpen = updatedIsSplashScreenOpen;
  };

  // src/conversations/conversationData.ts
  var globalConversations = {
    greetings: [],
    common: [],
    exclusive: [],
    farewells: []
  };
  var parseConversations = async () => {
    for (const type of Object.keys(globalConversations)) {
      for (const personality of Object.keys(NpcPersonalities)) {
        const response = await fetch(`scripts/conversations/${type}/${personality}.json`);
        if (!response.ok) {
          throw new Error(`Error fetching ${personality} ${type} conversations. Error data: ${JSON.stringify(response)}`);
        }
        const rawConversations = await response.json();
        const parsedConversations = await Promise.all(rawConversations.map(async (rawConversation, rcId) => {
          const baseId = rcId + globalConversations[type].length;
          const conversation = rawConversation.conversation ? await Promise.all(rawConversation.conversation.map(async (c, cId) => {
            return await mapConversation(baseId.toString(), cId.toString(), c);
          })) : [];
          return {
            id: baseId.toString(),
            conversation,
            currentConversation: `${baseId}-0`,
            requires: rawConversation.requires,
            lastExecutedIndex: 0
          };
        }));
        globalConversations[type].push(...parsedConversations);
      }
    }
  };
  var parseNpcConversations = async () => {
    for (const name of Object.keys(NpcNames)) {
      try {
        const response = await fetch(`scripts/conversations/${name}.json`);
        if (!response.ok) {
          throw new Error(`Error fetching ${name}. Error data: ${JSON.stringify(response)}`);
        }
        const data = await response.json();
        const npcName = name.split("/")[0];
        const interactions = await Promise.all(data.map(async (i, iId) => {
          const mappedConversations = i.conversation ? await Promise.all(i.conversation.map(async (c, cId) => {
            return await mapConversation(iId, cId.toString(), c);
          })) : [];
          return {
            id: iId.toString(),
            currentConversation: `${iId}-0`,
            isAlreadyExecuted: false,
            conversation: mappedConversations,
            trigger: i.trigger
          };
        }));
        const npcInteractions = {
          currentInteractionId: "-1",
          interactions
        };
        fullNpcInteractions[npcName] = npcInteractions;
      } catch (error) {
        console.error(`Error mapping ${name}. Error data:`, error);
      }
    }
  };
  var mapConversation = async (parentId, childId, child) => {
    const { name, text, options, optionsFile, trigger } = child;
    const id = `${parentId}-${childId}`;
    if (optionsFile) {
      try {
        const response = await fetch(`scripts/conversations/${optionsFile}.json`);
        if (!response.ok) {
          throw new Error(`Error fetching ${optionsFile}. Error data: ${JSON.stringify(response)}`);
        }
        const separateOptions = await response.json();
        const mappedOptions = await Promise.all(
          separateOptions?.map(async (o, oId) => await mapOption(id, oId.toString(), o)) || void 0
        );
        return {
          id,
          name,
          text,
          options: mappedOptions,
          trigger
        };
      } catch (error) {
        console.error(`Error mapping ${optionsFile}. Error data:`, error);
      }
    } else {
      const mappedOptions = options ? await Promise.all(options.map(async (o, oId) => await mapOption(id, oId.toString(), o))) : void 0;
      return {
        id,
        name,
        text,
        options: mappedOptions,
        trigger
      };
    }
  };
  var mapOption = async (parentId, childId, child) => {
    const { label, value, conversation, missionData } = child;
    const id = `${parentId}-${childId}`;
    const pConversation = conversation ? await Promise.all(conversation.map(async (c, cId) => await mapConversation(id, cId.toString(), c))) : [];
    let successConversationId = "", errorConversationId = "";
    if (missionData) {
      try {
        const { successConversation, errorConversation } = missionData;
        let lastId = pConversation.length - 1;
        if (successConversation) {
          const pSuccessConversation = await Promise.all(
            successConversation.map(async (c, cId) => await mapConversation(id, (cId + lastId).toString(), c))
          );
          successConversationId = pSuccessConversation[0]?.id || "";
          pConversation.push(...pSuccessConversation);
        }
        lastId = pConversation.length - 1;
        if (errorConversation) {
          const pErrorConversation = await Promise.all(
            errorConversation.map(async (c, cId) => await mapConversation(id, (cId + lastId).toString(), c))
          );
          errorConversationId = pErrorConversation[0]?.id || "";
          pConversation.push(...pErrorConversation);
        }
      } catch (error) {
        const message = `Error mapping mission ${JSON.stringify(missionData)}. Error data: ${JSON.stringify(error)}`;
        console.error(message);
        throw new Error(message);
      }
    }
    return {
      id,
      label,
      value,
      conversation: pConversation,
      missionData: missionData ? { ...missionData, successConversationId, errorConversationId } : void 0
    };
  };

  // src/utils/gameState.ts
  var DEFAULT_GAME_DATA = {
    neighbourStates: [],
    date: {
      month: 0 /* january */,
      day: 1,
      hours: 7,
      minutes: 0,
      weekday: "Monday" /* monday */,
      weather: "sunny" /* sunny */
    },
    inventory: [],
    bells: 500,
    museumDonations: [],
    config: {
      isMusicActive: true,
      isSFXActive: true,
      version: "0.0.1"
    }
  };
  var SAVED_GAME_KEY = "animal-crossing-data";
  var gameData;
  var loadGame = () => {
    const rawGameData = localStorage.getItem(SAVED_GAME_KEY);
    const base = structuredClone(DEFAULT_GAME_DATA);
    if (rawGameData) {
      const parsed = JSON.parse(rawGameData);
      gameData = {
        ...base,
        ...parsed,
        bells: typeof parsed.bells === "number" ? parsed.bells : base.bells,
        museumDonations: Array.isArray(parsed.museumDonations) ? parsed.museumDonations : []
      };
    } else {
      gameData = base;
    }
  };
  var saveGame = () => {
    localStorage.setItem(SAVED_GAME_KEY, JSON.stringify(gameData));
  };

  // src/npcDetails/npcDetails.ts
  var npcDetails = [];
  var parseNpcDetails = async () => {
    for (const species of Object.keys(NpcSpecies)) {
      try {
        const response = await fetch(`scripts/npcDetails/${species}.json`);
        if (!response.ok) {
          throw new Error(`Error fetching ${species} data. Error data: ${JSON.stringify(response)}`);
        }
        const data = await response.json();
        data.forEach((e) => upsertNeighbourData(e));
        saveGame();
      } catch (error) {
        console.error(`Error mapping ${species}. Error data:`, error);
      }
    }
  };
  var increaseNpcTimesSpokenToday = (name) => {
    const updatedTimesSpokenToday = npcDetails.find((npc) => npc.name.toLowerCase() === name).timesSpokenToday + 1;
    npcDetails.find((npc) => npc.name.toLowerCase() === name).timesSpokenToday = updatedTimesSpokenToday;
    gameData.neighbourStates.find((npc) => npc.name.toLowerCase() === name).timesSpokenToday = updatedTimesSpokenToday;
    if (updatedTimesSpokenToday === 1) {
      increaseNpcFriendshipLevel(name);
    }
    saveGame();
  };
  var resetTimesSpokenToday = () => {
    npcDetails.forEach((npc) => {
      npc.timesSpokenToday = 0;
    });
    gameData.neighbourStates.forEach((npc) => {
      npc.timesSpokenToday = 0;
    });
    saveGame();
  };
  var increaseNpcFriendshipLevel = (name) => {
    const updatedFriendshipLevel = npcDetails.find((npc) => npc.name.toLowerCase() === name).friendshipLevel + 1;
    npcDetails.find((npc) => npc.name.toLowerCase() === name).friendshipLevel = updatedFriendshipLevel;
    gameData.neighbourStates.find((npc) => npc.name.toLowerCase() === name).friendshipLevel = updatedFriendshipLevel;
  };
  var upsertNeighbourData = (neighbour) => {
    const neighbourIndex = gameData.neighbourStates.findIndex((n) => n.name === neighbour.name);
    const formattedNpc = {
      ...neighbour,
      timesSpokenToday: 0,
      friendshipLevel: 0
    };
    if (neighbourIndex >= 0) {
      const oldNeighbourData = gameData.neighbourStates[neighbourIndex];
      formattedNpc.timesSpokenToday = oldNeighbourData.timesSpokenToday;
      formattedNpc.friendshipLevel = oldNeighbourData.friendshipLevel;
      gameData.neighbourStates[neighbourIndex] = formattedNpc;
    } else {
      gameData.neighbourStates.push(formattedNpc);
    }
    npcDetails.push(formattedNpc);
  };

  // src/initGame.ts
  var canvas0;
  var canvas1;
  var canvas2;
  var canvas3;
  var ctx0;
  var ctx1;
  var ctx2;
  var ctx3;
  var initGame = () => {
    const keyDownListener = (event) => {
      KEY_PRESSES[event.key?.toLowerCase()] = true;
    };
    window.addEventListener("keydown", keyDownListener);
    const keyUpListener = (event) => {
      KEY_PRESSES[event.key?.toLowerCase()] = false;
    };
    window.addEventListener("keyup", keyUpListener);
    const version = localStorage.getItem("version");
    if (!version || !COMPATIBLE_VERSIONS.includes(version)) {
      localStorage.removeItem("inventory");
      localStorage.removeItem("activeTriggers");
    }
    localStorage.setItem("version", CURRENT_VERSION);
    loadGame();
    parseConversations();
    parseNpcDetails();
    parseNpcConversations();
    canvas0 = document.getElementById("canvas-0");
    canvas1 = document.getElementById("canvas-1");
    canvas2 = document.getElementById("canvas-2");
    canvas3 = document.getElementById("canvas-3");
    ctx0 = canvas0.getContext("2d");
    ctx1 = canvas1.getContext("2d");
    ctx2 = canvas2.getContext("2d");
    ctx3 = canvas3.getContext("2d");
    ctx0.imageSmoothingEnabled = false;
    ctx1.imageSmoothingEnabled = false;
    ctx2.imageSmoothingEnabled = false;
    loadGameElements();
  };

  // src/menuFunctions.ts
  var isAudioActive = true;
  var isMenuOpen = false;
  var setIsAudioActive = (updatedIsAudioActive) => {
    isAudioActive = updatedIsAudioActive;
  };
  var toggleCredits = (isVisible) => {
    const credits = document.getElementById("credits");
    const optionsMenu = document.getElementById("options-menu");
    if (credits && optionsMenu) {
      credits.style.display = isVisible ? "flex" : "none";
      optionsMenu.style.display = isVisible ? "none" : "flex";
    }
  };
  var toggleAudio = () => {
    const audioStatus = document.getElementById("audio-status");
    if (audioStatus) {
      isAudioActive = !isAudioActive;
      audioStatus.innerText = isAudioActive ? "On" : "Off";
      const playlist = MUSIC[currentWeather === "snow" ? "rain" : currentWeather];
      Object.values(playlist).forEach((track) => {
        track.volume = isAudioActive ? 0.6 : 0;
      });
      Object.keys(SFX).forEach((key) => {
        SFX[key].volume = isAudioActive ? 0.6 : 0;
      });
      localStorage.setItem("isAudioActive", isAudioActive.toString());
    }
  };
  var toggleMenu = (isVisible) => {
    const optionsMenu = document.getElementById("options-menu");
    if (optionsMenu) {
      optionsMenu.style.display = isVisible ? "flex" : "none";
      isMenuOpen = isVisible;
    }
  };

  // src/timeFunctions.ts
  var currentDayTime = "early_morning" /* early_morning */;
  var currentDay = 1;
  var currentWeekDay = "Monday" /* monday */;
  var currentMonth = 0 /* january */;
  var currentWeather = "sunny" /* sunny */;
  var currentSeason = "winter" /* winter */;
  var DAYS_PER_MONTH = {
    long_months: [0, 2, 4, 6, 7, 9, 11],
    middle_months: [3, 5, 8, 10],
    short_months: [1]
  };
  var updateSeason = () => {
    if (currentMonth === 11 || currentMonth === 0 || currentMonth === 1) currentSeason = "winter";
    else if (currentMonth >= 2 && currentMonth <= 4) currentSeason = "spring";
    else if (currentMonth >= 5 && currentMonth <= 7) currentSeason = "summer";
    else currentSeason = "autumn";
  };
  var DAYTIME_OVERLAYS = {
    ["sunny" /* sunny */]: {
      ["early_morning" /* early_morning */]: "linear-gradient(35deg,rgba(91, 133, 181, 1) 0%, rgba(238, 174, 202, 1) 30%)",
      ["morning" /* morning */]: "linear-gradient(4deg,rgba(148, 187, 233, 1) 0%, rgba(231, 238, 174, 1) 70%)",
      ["noon" /* noon */]: "linear-gradient(344deg,rgba(148, 187, 233, 1) 0%, rgba(245, 241, 127, 1) 74%)",
      ["afternoon" /* afternoon */]: "linear-gradient(344deg,rgba(148, 187, 233, 1) 0%, rgba(245, 202, 127, 1) 50%)",
      ["evening" /* evening */]: "linear-gradient(344deg,rgb(136, 131, 232) 30%, rgba(245, 202, 127, 1) 90%)",
      ["early_night" /* early_night */]: "linear-gradient(344deg,rgba(114, 108, 224, 1) 34%, rgba(84, 119, 222, 1) 85%)",
      ["night" /* night */]: "linear-gradient(344deg,rgba(114, 108, 224, 1) 34%, rgba(84, 119, 222, 1) 85%)",
      ["late_night" /* late_night */]: "linear-gradient(344deg,rgba(114, 108, 224, 1) 34%, rgba(84, 119, 222, 1) 85%)"
    },
    ["rain" /* rain */]: {
      ["early_morning" /* early_morning */]: "linear-gradient(35deg,rgb(70, 105, 145) 0%, rgb(196, 141, 184) 30%)",
      ["morning" /* morning */]: "linear-gradient(4deg,rgb(121, 157, 198) 0%, rgb(149, 188, 129) 70%)",
      ["noon" /* noon */]: "linear-gradient(344deg,rgb(125, 160, 200) 0%, rgb(151, 196, 92) 74%)",
      ["afternoon" /* afternoon */]: "linear-gradient(344deg,rgb(123, 158, 198) 0%, rgb(120, 190, 127) 50%)",
      ["evening" /* evening */]: "linear-gradient(344deg,rgb(107, 103, 185) 30%, rgb(114, 200, 131) 90%)",
      ["early_night" /* early_night */]: "linear-gradient(344deg,rgb(96, 91, 183) 34%, rgb(72, 100, 186) 85%)",
      ["night" /* night */]: "linear-gradient(344deg,rgb(106, 101, 196) 34%, rgb(78, 103, 179) 85%)",
      ["late_night" /* late_night */]: "linear-gradient(344deg,rgb(106, 101, 193) 34%, rgb(83, 108, 181) 85%)"
    }
  };
  var RAIN_CHANCE_PER_MONTH = {
    [0 /* january */]: {
      sunny: 60,
      rain: 70
    },
    [1 /* february */]: {
      sunny: 50,
      rain: 70
    },
    [2 /* march */]: {
      sunny: 50,
      rain: 70
    },
    [3 /* april */]: {
      sunny: 50,
      rain: 60
    },
    [4 /* may */]: {
      sunny: 30,
      rain: 50
    },
    [5 /* june */]: {
      sunny: 20,
      rain: 40
    },
    [6 /* july */]: {
      sunny: 5,
      rain: 40
    },
    [7 /* august */]: {
      sunny: 5,
      rain: 40
    },
    [8 /* september */]: {
      sunny: 20,
      rain: 40
    },
    [9 /* october */]: {
      sunny: 40,
      rain: 50
    },
    [10 /* november */]: {
      sunny: 50,
      rain: 70
    },
    [11 /* december */]: {
      sunny: 60,
      rain: 80
    }
  };
  var updateWeekDay = () => {
    if (currentDay % 7 === 0) {
      currentWeekDay = "Sunday" /* sunday */;
    }
    if ((currentDay + 1) % 7 === 0) {
      currentWeekDay = "Saturday" /* saturday */;
    }
    if ((currentDay + 2) % 7 === 0) {
      currentWeekDay = "Friday" /* friday */;
    }
    if ((currentDay + 3) % 7 === 0) {
      currentWeekDay = "Thursday" /* thursday */;
    }
    if ((currentDay + 4) % 7 === 0) {
      currentWeekDay = "Wednesday" /* wednesday */;
    }
    if ((currentDay + 5) % 7 === 0) {
      currentWeekDay = "Tuesday" /* tuesday */;
    }
    if ((currentDay + 6) % 7 === 0) {
      currentWeekDay = "Monday" /* monday */;
    }
  };
  var updateDay = () => {
    if (DAYS_PER_MONTH.long_months.includes(currentMonth)) {
      if (currentDay < 31) {
        currentDay += 1;
      } else {
        currentDay = 1;
        currentMonth = currentMonth === 11 /* december */ ? 0 /* january */ : currentMonth + 1;
      }
    } else if (DAYS_PER_MONTH.middle_months.includes(currentMonth)) {
      if (currentDay < 30) {
        currentDay += 1;
      } else {
        currentDay = 1;
        currentMonth = currentMonth === 11 /* december */ ? 0 /* january */ : currentMonth + 1;
      }
    } else {
      if (currentDay < 28) {
        currentDay += 1;
      } else {
        currentDay = 1;
        currentMonth = currentMonth === 11 /* december */ ? 0 /* january */ : currentMonth + 1;
      }
    }
  };
  var updateDate = () => {
    updateDay();
    updateWeekDay();
    updateSeason();
    showDate();
  };
  var showDate = () => {
    const formattedDate = document.getElementById("formatted-date");
    if (formattedDate) {
      formattedDate.innerHTML = `${currentWeekDay.substring(0, 3)}, ${String(currentDay).padStart(2, "0")}/${String(currentMonth + 1).padStart(2, "0")}`;
    }
  };
  var applyDaytimeEffect = (hoursText) => {
    const hours = hoursText.innerText ? parseInt(hoursText.innerText) : 0;
    const weatherOverlayKey = currentWeather === "snow" ? "rain" : currentWeather;
    if (hours >= 5 && hours < 8) {
      currentDayTime = "early_morning" /* early_morning */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["early_morning" /* early_morning */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.25";
    }
    if (hours >= 8 && hours < 11) {
      currentDayTime = "morning" /* morning */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["morning" /* morning */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.25";
    }
    if (hours >= 11 && hours < 14) {
      currentDayTime = "noon" /* noon */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["noon" /* noon */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.25";
    }
    if (hours >= 14 && hours < 17) {
      currentDayTime = "afternoon" /* afternoon */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["afternoon" /* afternoon */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.15" : "0.2";
    }
    if (hours >= 17 && hours < 20) {
      currentDayTime = "evening" /* evening */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["evening" /* evening */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.3";
    }
    if (hours >= 20 && hours < 23) {
      currentDayTime = "early_night" /* early_night */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["early_night" /* early_night */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.3";
    }
    if (hours >= 23 && hours < 24 || hours >= 0 && hours < 2) {
      currentDayTime = "night" /* night */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["night" /* night */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.3" : "0.4";
    }
    if (hours >= 2 && hours < 5) {
      currentDayTime = "late_night" /* late_night */;
      canvas3.style.background = DAYTIME_OVERLAYS[weatherOverlayKey]["late_night" /* late_night */];
      canvas3.style.opacity = currentWeather === "sunny" /* sunny */ ? "0.2" : "0.3";
    }
  };
  var playTrackPerHour = (hoursText) => {
    const hours = hoursText.innerText;
    const activeWeatherKey = currentWeather === "snow" ? "rain" : currentWeather;
    Object.keys(MUSIC).forEach((key) => {
      const weather = key;
      Object.keys(MUSIC[weather]).forEach((trackName) => {
        const track = MUSIC[weather][trackName];
        if (track.duration > 0 && !track.paused) {
          if (trackName !== hours || weather !== activeWeatherKey) {
            track.pause();
            track.currentTime = 0;
          }
        } else {
          if (trackName === hours && weather === activeWeatherKey) {
            track.loop = true;
            track.volume = isAudioActive ? 0.6 : 0;
            track.play().catch(() => {});
          }
        }
      });
    });
  };
  var playAmbienceSFX = () => {
    if (currentWeather === "rain" /* rain */ && !(SFX.rainCalm.duration > 0 && !SFX.rainCalm.paused)) {
      SFX.grassWind.pause();
      SFX.grassWind.currentTime = 0;
      SFX.rainCalm.loop = true;
      SFX.rainCalm.volume = isAudioActive ? 0.2 : 0;
      SFX.rainCalm.play().catch(() => {});
    }
    if ((currentWeather === "sunny" /* sunny */ || currentWeather === "snow") && !(SFX.grassWind.duration > 0 && !SFX.grassWind.paused)) {
      SFX.rainCalm.pause();
      SFX.rainCalm.currentTime = 0;
      SFX.grassWind.loop = true;
      SFX.grassWind.volume = isAudioActive ? 0.2 : 0;
      SFX.grassWind.play().catch(() => {});
    }
  };
  var getPrevWeather = () => {
    currentWeather = localStorage.getItem("weather") || "sunny" /* sunny */;
  };
  var updateWeather = () => {
    const lookupWeather = currentWeather === "snow" ? "rain" : currentWeather;
    const rainChance = RAIN_CHANCE_PER_MONTH[currentMonth]?.[lookupWeather] ?? 20;
    const precip = !!rainChance && Math.random() <= rainChance / 100;
    if (precip) {
      currentWeather = currentSeason === "winter" ? "snow" : "rain";
    } else {
      currentWeather = "sunny" /* sunny */;
    }
    localStorage.setItem("weather", currentWeather);
  };
  var getPrevTime = () => {
    const rawPrevTime = localStorage.getItem("ac_time");
    const prevTime = rawPrevTime ? JSON.parse(rawPrevTime) : { hours: "07", minutes: "00", day: "01", month: "00", weekday: "Monday" };
    const {
      minutes,
      hours,
      day = "01",
      month = "00",
      weekday = "Monday"
    } = prevTime;
    const hoursText = document.getElementById("hours");
    const minutesText = document.getElementById("minutes");
    if (hoursText && minutesText) {
      minutesText.innerText = String(minutes).padStart(2, "0");
      hoursText.innerText = String(hours).padStart(2, "0");
      currentWeekDay = weekday;
      currentDay = parseInt(day, 10) || 1;
      currentMonth = Math.max(0, Math.min(11, parseInt(month, 10) || 0));
      updateSeason();
      showDate();
      getPrevWeather();
      applyDaytimeEffect(hoursText);
    }
  };
  var regrowFruits = () => {
    imagesMapParser();
  };
  var updateClock = () => {
    if (isSplashScreenOpen || isMenuOpen || isPhoneMenuOpen || isConversationOpen || isInventoryOpen || isPhoneServiceOpen) {
      return;
    }
    const hoursText = document.getElementById("hours");
    const minutesText = document.getElementById("minutes");
    if (hoursText && minutesText) {
      let minutes = minutesText.innerText ? parseInt(minutesText.innerText, 10) : 0;
      let hours = hoursText.innerText ? parseInt(hoursText.innerText, 10) : 0;
      let stringMinutes = String(minutes).padStart(2, "0");
      if (minutes < 50) {
        minutes += 10;
        stringMinutes = String(minutes).padStart(2, "0");
        minutesText.innerText = stringMinutes;
      } else {
        minutes = 0;
        stringMinutes = "00";
        hours = hours === 23 ? 0 : hours + 1;
        minutesText.innerText = stringMinutes;
        hoursText.innerText = String(hours).padStart(2, "0");
        updateWeather();
        playAmbienceSFX();
      }
      if (hours === 5 && stringMinutes === "00") {
        updateDate();
        resetTimesSpokenToday();
        regrowFruits();
      }
      localStorage.setItem(
        "ac_time",
        JSON.stringify({
          hours,
          minutes,
          weekday: currentWeekDay,
          day: currentDay,
          month: currentMonth
        })
      );
      applyDaytimeEffect(hoursText);
      playTrackPerHour(hoursText);
    }
  };

  // src/helperFunctions.ts
  var getOrderedElements = (fullElements) => {
    const childrenElements = [];
    fullElements.forEach((e) => {
      if (e.children) {
        e.children.forEach((c) => childrenElements.push(c));
      }
    });
    return [...fullElements, ...childrenElements].sort((a, b) => a.yE - b.yE);
  };
  var getRenderedMap = (mapData) => {
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return mapData;
    }
    const renderStartX = (player.xReal || 0) - renderDistanceX * 2;
    const renderEndX = (player.xReal || 0) + renderDistanceX * 2;
    const renderStartY = (player.yReal || 0) - renderDistanceY * 2;
    const renderEndY = (player.yReal || 0) + renderDistanceY * 2;
    return mapData.filter(
      (e) => e.xE >= renderStartX && e.yE >= renderStartY && e.xS <= renderEndX && e.yS <= renderEndY
    );
  };
  var debugImages = () => {
    getForegroundMap().forEach((e) => {
      ctx1.beginPath();
      ctx2.font = "16px Arial";
      ctx2.fillStyle = "#FFDE59";
      ctx2.fillText(e.id, e.xS, e.yS);
    });
  };
  var debugCollisions = () => {
    const playerData = npcsMap.find((npc) => npc.isPlayer);
    if (playerData) {
      getCollisionMap(playerData).forEach((e) => {
        ctx2.beginPath();
        ctx2.rect(e.xS, e.yS, COLLISION_SIZES[e.type].width, COLLISION_SIZES[e.type].height);
        ctx2.stroke();
        ctx2.font = "16px Arial";
        ctx2.fillStyle = "#E4080A";
        ctx2.fillText(e.id, e.xS, e.yS);
      });
      const playerCollision = getFullCharacterHitbox(playerData.name);
      const playerDirection = playerData.animation.direction;
      const data = playerCollision[playerDirection];
      ctx2.beginPath();
      ctx2.rect(Number(data?.xS), Number(data?.yS), Number(data?.xE) - Number(data?.xS), Number(data?.yE) - Number(data?.yS));
      ctx2.stroke();
    }
  };
  var debugEvents = () => {
    getEventsMap().forEach((e) => {
      ctx2.beginPath();
      ctx2.rect(e.xS, e.yS, EVENT_SIZES[e.type].width, EVENT_SIZES[e.type].height);
      ctx2.stroke();
      ctx2.font = "16px Arial";
      ctx2.fillStyle = "#CC6CE7";
      ctx2.fillText(e.id, e.xS + 20, e.yS);
    });
    const playerData = npcsMap.find((npc) => npc.isPlayer);
    if (playerData) {
      const playerCollision = getFullCharacterHitbox(playerData.name);
      const playerDirection = playerData.animation.direction;
      const data = playerCollision[playerDirection];
      ctx2.beginPath();
      ctx1.rect(Number(data?.xS), Number(data?.yS), Number(data?.xE) - Number(data?.xS), Number(data?.yE) - Number(data?.yS));
      ctx1.stroke();
    }
  };
  var updatePickedItem = (e) => {
    if (e.id === interactionData.associatedId) {
      const rawInventory = localStorage.getItem("inventory");
      const inventory = rawInventory ? JSON.parse(rawInventory) : [];
      const itemIndex = inventory.findIndex((item) => item.name === interactionData.name);
      if (itemIndex >= 0) {
        inventory[itemIndex].amount += 1;
      } else {
        inventory.push({
          name: interactionData.name,
          src: `/Lochan-web/nicheone/assets/games/ac-game/items/${interactionData.name}.png`,
          amount: 1
        });
      }
      localStorage.setItem("inventory", JSON.stringify(inventory));
      return {
        ...e,
        animation: ANIMATIONS["pickItem"]
      };
    } else {
      return e;
    }
  };
  var updateShookElement = (e) => {
    const associatedData = imagesMap.find((i) => i.id === interactionData.associatedId);
    const updatedChildren = associatedData?.children?.map((c) => {
      const { id, yS, yE } = c;
      const finalYS = id.includes("-0") ? yS + 115 : yS + 70;
      const finalYE = id.includes("-0") ? yE + 115 : yE + 70;
      return {
        ...c,
        animation: !e.isDisabled ? {
          ...ANIMATIONS["fruitDrop"],
          finalYS,
          finalYE
        } : ANIMATIONS["none"]
      };
    });
    return { ...e, isDisabled: true, animation: ANIMATIONS["treeShake"], children: updatedChildren };
  };
  var scrollInventoryToFocusedItem = () => {
    const container = document.getElementById("inventory-container");
    if (container) {
      const activeItems = container.getElementsByClassName("active");
      if (activeItems) {
        container.scrollTo({
          top: activeItems[0]?.offsetTop - 24,
          behavior: "smooth"
        });
      }
    }
  };
  var typingInterval = null;
  var typingDestination = null;
  var typingMessage = "";
  var isTyping = () => typingInterval !== null;
  var skipTyping = () => {
    if (typingInterval) {
      clearInterval(typingInterval);
      typingInterval = null;
      if (typingDestination) typingDestination.innerHTML = typingMessage;
      setIsInteractionDelayActive(false);
    }
  };
  var showDialogLetterByLetter = (destination, message, speed) => {
    if (typingInterval) {
      clearInterval(typingInterval);
      typingInterval = null;
    }
    typingDestination = destination;
    typingMessage = message;
    let i = 0;
    typingInterval = setInterval(() => {
      destination.innerHTML += message.charAt(i);
      i++;
      if (i >= message.length) {
        clearInterval(typingInterval);
        typingInterval = null;
        setTimeout(() => {
          setIsInteractionDelayActive(false);
        }, 100);
      }
    }, speed);
  };
  var getFullCharacterHitbox = (name) => {
    const character = npcsMap.find((npc) => npc.name === name);
    if (character) {
      return {
        [0 /* down */]: {
          xS: character.xS + 8,
          xE: character.xE - 8,
          yS: character.yE - COLLISION_SIZES.koala_character.height,
          yE: character.yE
        },
        [1 /* up */]: {
          xS: character.xS + 8,
          xE: character.xE - 8,
          yS: character.yE - COLLISION_SIZES.koala_character.height,
          yE: character.yE
        },
        [2 /* left */]: {
          xS: character.xS + 8,
          xE: character.xE - 8,
          yS: character.yE - COLLISION_SIZES.koala_character.height,
          yE: character.yE
        },
        [3 /* right */]: {
          xS: character.xS + 8,
          xE: character.xE - 8,
          yS: character.yE - COLLISION_SIZES.koala_character.height,
          yE: character.yE
        }
      };
    }
    return {
      [0 /* down */]: { xS: 0, xE: 0, yS: 0, yE: 0 },
      [1 /* up */]: { xS: 0, xE: 0, yS: 0, yE: 0 },
      [2 /* left */]: { xS: 0, xE: 0, yS: 0, yE: 0 },
      [3 /* right */]: { xS: 0, xE: 0, yS: 0, yE: 0 }
    };
  };
  var canActionHappen = (action) => {
    switch (action) {
      case "toggle_inventory":
        return !isInteractionDelayActive && !isConversationOpen && !isPhoneMenuOpen && !isPhoneServiceOpen && !isMenuOpen && !isSplashScreenOpen;
      case "toggle_phone_menu":
        return !isInteractionDelayActive && !isConversationOpen && !isInventoryOpen && !isPhoneServiceOpen && !isMenuOpen && !isSplashScreenOpen;
      case "toggle_options_menu":
        return !isInteractionDelayActive && !isConversationOpen && !isInventoryOpen && !isPhoneMenuOpen && !isPhoneServiceOpen && !isSplashScreenOpen;
      case "navigate_inventory":
        return !isInteractionDelayActive && isInventoryOpen;
      case "interaction":
        return !isInteractionDelayActive && !isInventoryOpen && !isPhoneMenuOpen && !isPhoneServiceOpen && !isMenuOpen && !isSplashScreenOpen;
      case "navigate_options":
        return isOptionsOpen && !isInteractionDelayActive;
      default:
        return false;
    }
  };
  var replaceDialogueVariables = (text, npcData) => {
    let cleanText = text;
    Object.entries(DIALOGUE_VARIABLES).forEach(([key, value]) => {
      if (key === "playerName") {
        cleanText = cleanText.replace(new RegExp(value, "g"), "Sydney");
      }
      if (key === "npcName") {
        cleanText = cleanText.replace(new RegExp(value, "g"), npcData.name);
      }
      if (key === "catchphrase") {
        cleanText = cleanText.replace(new RegExp(value, "g"), npcData.catchphrase);
      }
    });
    return cleanText;
  };
  var compareValues = (condition, value, comparisonType) => {
    switch (comparisonType) {
      case "equals":
        return condition === value;
      case "includes":
        if (typeof condition === "string") {
          return value.includes(condition);
        } else if (typeof condition !== "number") {
          return condition.includes(value);
        } else {
          return false;
        }
      case "greaterOrEquals":
        return condition >= value;
      case "lowerOrEquals":
        return condition <= value;
      default:
        return false;
    }
  };
  var validateRequirement = (requirement, npcData) => {
    const { condition, comparison, value } = requirement;
    const { personality, timesSpokenToday, friendshipLevel, hobbies } = npcData;
    switch (condition) {
      case "currentDayTime":
        return compareValues(currentDayTime, value, comparison);
      case "currentWeekDay":
        return compareValues(currentWeekDay, value, comparison);
      case "currentDay":
        return compareValues(currentDay.toString(), value, comparison);
      case "currentMonth":
        return compareValues(currentMonth.toString(), value, comparison);
      case "currentSeason":
        return compareValues(currentSeason, value, comparison);
      case "currentWeather":
        return compareValues(currentWeather, value, comparison);
      case "personality":
        return compareValues(personality, value, comparison);
      case "npcName":
        return compareValues(npcData.name.toLowerCase(), String(value).toLowerCase(), comparison);
      case "hobbies":
        return compareValues(hobbies, value, comparison);
      case "timesSpokenToday":
        return compareValues(timesSpokenToday, value, comparison);
      case "friendshipLevel":
        return compareValues(friendshipLevel, value, comparison);
      case "playerGender":
        return compareValues(playerGender, value, comparison);
    }
  };

  // src/maps/backgroundMap.ts
  var RAW_BACKGROUND_MAP = [
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "grass"],
    ["grass", "grass", "grass", "grass", "tl_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "tr_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "bl_path", "h_path", "h_path", "h_path", "h_path", "tr_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "bl_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "tr_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "v_path", "grass", "grass", "white_flowers_2", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "bl_path", "h_path", "h_path", "h_path", "h_path", "tr_path", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "white_flowers_2", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "pink_flowers_1", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "tl_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "br_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "white_flowers_2", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "tl_path", "br_path", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "tl_path", "br_path", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "tl_path", "h_path", "h_path", "h_path", "br_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_2", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "v_path", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "v_path", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "v_path", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_2", "grass", "grass", "grass", "grass"],
    ["grass", "white_flowers_2", "grass", "bl_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "h_path", "br_path", "grass", "grass", "white_flowers_2", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "pink_flowers_1", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_2", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "white_flowers_2", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "white_flowers_1", "white_flowers_2", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "white_flowers_2", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "white_flowers_2", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "pink_flowers_1", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"],
    ["grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass", "grass"]
  ];
  var backgroundMap = [];
  var backgroundLayer;
  var backgroundSprites;
  var lastBackgroundX;
  var lastBackgroundY;
  var backgroundMapParser = () => {
    backgroundLayer = undefined;
    lastBackgroundX = lastBackgroundY = undefined;
    backgroundSprites = [...new Set(RAW_BACKGROUND_MAP.flat())].map((name) => GAME_SPRITES[name]);
    backgroundMap = RAW_BACKGROUND_MAP.map(
      (row, y) => row.map((type, x) => ({
        id: `${x}-${y}`,
        name: type,
        type: "tile",
        xS: x * IMAGE_SIZES.tile.width,
        xE: x * (IMAGE_SIZES.tile.width * 2),
        yS: y * IMAGE_SIZES.tile.height,
        yE: y * (IMAGE_SIZES.tile.height * 2),
        animation: ANIMATIONS["none"]
      }))
    );
  };
  var getBackgroundMap = () => {
    const renderedMap = getRenderedMap(backgroundMap.flat(1));
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return backgroundMap.flat(1);
    }
    return renderedMap.map((e) => ({
      ...e,
      xS: e.xS - (player.xReal || 0),
      yS: e.yS - (player.yReal || 0),
      xE: e.xE - (player.xReal || 0),
      yE: e.yE - (player.yReal || 0)
    }));
  };

  // src/maps/collisionsMap.ts
  var RAW_COLLISIONS_MAP = [
    { name: "tree", type: "tree", x: 54, y: 143 },
    { name: "tree", type: "tree", x: 70, y: 191 },
    { name: "tree", type: "tree", x: 342, y: 191 },
    { name: "tree", type: "tree", x: 406, y: 79 },
    { name: "tree", type: "tree", x: 406, y: 239 },
    { name: "tree", type: "tree", x: 502, y: 111 },
    { name: "tree", type: "tree", x: 790, y: 127 },
    { name: "tree", type: "tree", x: 838, y: 159 },
    { name: "tree", type: "tree", x: 54, y: 351 },
    { name: "tree", type: "tree", x: 38, y: 463 },
    { name: "tree", type: "tree", x: 118, y: 399 },
    { name: "tree", type: "tree", x: 342, y: 447 },
    { name: "tree", type: "tree", x: 422, y: 521 },
    { name: "tree", type: "tree", x: 358, y: 543 },
    { name: "tree", type: "tree", x: 614, y: 287 },
    { name: "tree", type: "tree", x: 550, y: 399 },
    { name: "tree", type: "tree", x: 598, y: 463 },
    { name: "tree", type: "tree", x: 918, y: 319 },
    { name: "tree", type: "tree", x: 854, y: 383 },
    { name: "tree", type: "tree", x: 982, y: 511 },
    { name: "tree", type: "tree", x: 822, y: 543 },
    { name: "tree", type: "tree", x: 150, y: 639 },
    { name: "tree", type: "tree", x: 438, y: 671 },
    { name: "tree", type: "tree", x: 118, y: 799 },
    { name: "tree", type: "tree", x: 88, y: 847 },
    { name: "tree", type: "tree", x: 214, y: 847 },
    { name: "tree", type: "tree", x: 77, y: 991 },
    { name: "tree", type: "tree", x: 214, y: 975 },
    { name: "tree", type: "tree", x: 342, y: 927 },
    { name: "tree", type: "tree", x: 438, y: 997 },
    { name: "tree", type: "tree", x: 502, y: 831 },
    { name: "tree", type: "tree", x: 534, y: 783 },
    { name: "tree", type: "tree", x: 598, y: 959 },
    { name: "tree", type: "tree", x: 646, y: 895 },
    { name: "tree", type: "tree", x: 774, y: 719 },
    { name: "tree", type: "tree", x: 822, y: 767 },
    { name: "tree", type: "tree", x: 854, y: 1055 },
    { name: "tree", type: "tree", x: 966, y: 975 },
    { name: "house", type: "house", x: 228, y: 610 },
    { name: "lyman", type: "koala_character", x: 720, y: 124 },
    { name: "melba", type: "koala_character", x: 740, y: 394 },
    { name: "bob", type: "cat_character", x: 274, y: 204 },
    { name: "kiki", type: "cat_character", x: 354, y: 684 },
    { name: "dotty", type: "rabbit_character", x: 160, y: 465 },
    { name: "cookie", type: "dog_character", x: 642, y: 650 },
    { name: "mitzi", type: "cat_character", x: 642, y: 524 },
    { name: "henry", type: "frog_character", x: 64, y: 554 },
    { name: "biskit", type: "dog_character", x: 418, y: 748 },
    { name: "marlo", type: "hamster_character", x: 192, y: 748 },
    { name: "coco", type: "rabbit_character", x: 528, y: 312 }
  ];
  var COLLISION_SIZES = {
    house: { width: 123, height: 60 },
    tree: { width: 43, height: 22 },
    cat_character: { width: 31, height: 14 },
    dog_character: { width: 37, height: 14 },
    koala_character: { width: 45, height: 14 },
    rabbit_character: { width: 35, height: 14 },
    frog_character: { width: 35, height: 14 },
    hamster_character: { width: 35, height: 14 }
  };
  var collisionsMap = [];
  var collisionsMapParser = () => {
    collisionsMap = RAW_COLLISIONS_MAP.map((collision, id) => {
      const { name, type, x, y } = collision;
      return {
        id: id.toString(),
        name,
        type,
        xS: x,
        xE: x + COLLISION_SIZES[type].width,
        yS: y,
        yE: y + COLLISION_SIZES[type].height
      };
    });
  };
  var getCollisionMap = (character) => {
    collisionsMapParser();
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    const isPlayer = character.isPlayer && player;
    const baseCollisions = collisionsMap.map((e) => ({
      ...e,
      xS: isPlayer ? e.xS - (player.xReal || 0) : e.xS,
      yS: isPlayer ? e.yS - (player.yReal || 0) : e.yS,
      xE: isPlayer ? e.xE - (player.xReal || 0) : e.xE,
      yE: isPlayer ? e.yE - (player.yReal || 0) : e.yE
    }));
    return character.isPlayer ? baseCollisions : baseCollisions.filter((c) => c.name !== character.name);
  };

  // src/maps/imagesMap.ts
  var RAW_IMAGES_MAP = [
    { name: "tree", type: "tree", x: 32, y: 48, animation: "treeIdle", children: [{ name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 48, y: 96, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 320, y: 96, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 384, y: -16, animation: "treeIdle", children: [{ name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 384, y: 144, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 480, y: 16, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 768, y: 32, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 816, y: 64, animation: "treeIdle", children: [{ name: "cherry", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "cherry", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "cherry", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 32, y: 256, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 16, y: 368, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 96, y: 304, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 320, y: 352, animation: "treeIdle", children: [{ name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 400, y: 426, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 336, y: 448, animation: "treeIdle", children: [{ name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 592, y: 192, animation: "treeIdle", children: [{ name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "lemon", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 528, y: 304, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 576, y: 368, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 896, y: 224, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 832, y: 288, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 960, y: 416, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 800, y: 448, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 128, y: 544, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 416, y: 576, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 96, y: 704, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 64, y: 752, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 192, y: 752, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 32, y: 896, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 192, y: 880, animation: "treeIdle", children: [{ name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "persimmon", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 320, y: 832, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 416, y: 992, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 480, y: 736, animation: "treeIdle", children: [{ name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "orange", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 512, y: 688, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 576, y: 864, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 624, y: 800, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 752, y: 624, animation: "treeIdle", children: [{ name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "apple", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 800, y: 672, animation: "treeIdle", children: [{ name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }, { name: "peach", type: "item", animation: "fruitIdle", eventType: "pick" }] },
    { name: "tree", type: "tree", x: 832, y: 960, animation: "treeIdle" },
    { name: "tree", type: "tree", x: 944, y: 880, animation: "treeIdle" },
    { name: "house_kiki", type: "house", x: 224, y: 544, animation: "housesIdle" },
    { name: "bloom_dandelions", type: "tile", x: 64, y: 32, animation: "flowersIdle" },
    { name: "young_dandelions", type: "tile", x: 96, y: 32, animation: "flowersIdle" },
    { name: "bloom_dandelions", type: "tile", x: 128, y: 64, animation: "flowersIdle" },
    { name: "red_pansies", type: "tile", x: 512, y: 224, animation: "flowersIdle" },
    { name: "white_pansies", type: "tile", x: 544, y: 256, animation: "flowersIdle" },
    { name: "red_tulips", type: "tile", x: 192, y: 384, animation: "flowersIdle" },
    { name: "red_tulips", type: "tile", x: 224, y: 416, animation: "flowersIdle" },
    { name: "yellow_tulips", type: "tile", x: 448, y: 96, animation: "flowersIdle" },
    { name: "red_tulips", type: "tile", x: 416, y: 320, animation: "flowersIdle" },
    { name: "red_tulips", type: "tile", x: 416, y: 352, animation: "flowersIdle" },
    { name: "yellow_tulips", type: "tile", x: 384, y: 352, animation: "flowersIdle" },
    { name: "red_tulips", type: "tile", x: 640, y: 544, animation: "flowersIdle" },
    { name: "white_tulips", type: "tile", x: 608, y: 608, animation: "flowersIdle" },
    { name: "yellow_tulips", type: "tile", x: 672, y: 576, animation: "flowersIdle" },
    { name: "white_tulips", type: "tile", x: 672, y: 384, animation: "flowersIdle" },
    { name: "white_tulips", type: "tile", x: 704, y: 416, animation: "flowersIdle" },
    { name: "red_pansies", type: "tile", x: 224, y: 736, animation: "flowersIdle" },
    { name: "yellow_pansies", type: "tile", x: 256, y: 736, animation: "flowersIdle" },
    { name: "white_pansies", type: "tile", x: 320, y: 768, animation: "flowersIdle" }
  ];
  var IMAGE_SIZES = {
    house: { width: 130, height: 126 },
    inventory_icon: { width: 68, height: 52 },
    item: { width: 18, height: 18 },
    tile: { width: 32, height: 32 },
    tree: { width: 90, height: 129 },
    cat_character: { width: 35, height: 56 },
    dog_character: { width: 41, height: 54 },
    koala_character: { width: 51, height: 56 },
    rabbit_character: { width: 35, height: 61 },
    frog_character: { width: 35, height: 50 },
    hamster_character: { width: 35, height: 51 }
  };
  var FRUIT_OFFSETS = [
    { x: 36, y: 16 },
    { x: 16, y: 45 },
    { x: 56, y: 45 }
  ];
  var imagesMap = [];
  var imagesMapParser = () => {
    imagesMap = RAW_IMAGES_MAP.map((image, id) => {
      const { name, type, x, y, animation, children } = image;
      return {
        id: id.toString(),
        name,
        type,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: ANIMATIONS[animation],
        children: children?.map((c, cId) => {
          const cXS = x + FRUIT_OFFSETS[cId].x;
          const cYS = y + FRUIT_OFFSETS[cId].y;
          return {
            id: `${id}-${cId}`,
            name: c.name,
            type: c.type,
            xS: cXS,
            xE: cXS + IMAGE_SIZES[c.type].width,
            yS: cYS,
            yE: cYS + IMAGE_SIZES[c.type].height,
            animation: ANIMATIONS[c.animation]
          };
        })
      };
    });
  };
  var getForegroundMap = () => {
    const renderedMap = getRenderedMap(imagesMap);
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return renderedMap;
    }
    return renderedMap.map((e) => ({
      ...e,
      xS: e.xS - (player.xReal || 0),
      yS: e.yS - (player.yReal || 0),
      xE: e.xE - (player.xReal || 0),
      yE: e.yE - (player.yReal || 0),
      children: e.children?.map((c) => {
        return {
          ...c,
          xS: c.xS - (player.xReal || 0),
          yS: c.yS - (player.yReal || 0),
          xE: c.xE - (player.xReal || 0),
          yE: c.yE - (player.yReal || 0)
        };
      })
    }));
  };
  var setImagesMap = (updatedImagesMap) => {
    imagesMap = updatedImagesMap;
  };

  // src/maps/npcsMap.ts
  var RAW_NPCS_MAP = [
    { name: "lyman", type: "koala_character", x: 720, y: 80, animation: "idleRight" },
    { name: "melba", type: "koala_character", x: 736, y: 352, animation: "idleLeft" },
    { name: "bob", type: "cat_character", x: 272, y: 160, animation: "idleDown", movementType: "predictiveLoop", movementLoop: [{ x: 416, y: 688 }, { x: 688, y: 80 }, { x: 272, y: 160 }] },
    { name: "kiki", type: "cat_character", x: 352, y: 640, animation: "idleDown" },
    { name: "dotty", type: "rabbit_character", x: 160, y: 416, animation: "idleRight", movementType: "loop", movementLoop: [{ x: 160, y: 416 }, { x: 208, y: 416 }] },
    { name: "cookie", type: "dog_character", x: 640, y: 608, animation: "idleUp" },
    { name: "mitzi", type: "cat_character", x: 640, y: 480, animation: "idleDown" },
    { name: "sydney", type: "koala_character", x: 0, y: 0, animation: "idleDown", xReal: 0, yReal: 0, isPlayer: true },
    { name: "timmy_phone", type: "cat_character", x: -1e3, y: -1e3, animation: "idleDown", xReal: 0, yReal: 0 },
    { name: "blathers_phone", type: "cat_character", x: -1e3, y: -1e3, animation: "idleDown", xReal: 0, yReal: 0 },
    { name: "henry", type: "frog_character", x: 64, y: 512, animation: "idleDown" },
    { name: "biskit", type: "dog_character", x: 416, y: 704, animation: "idleUp" },
    { name: "marlo", type: "hamster_character", x: 190, y: 704, animation: "idleDown" },
    { name: "coco", type: "rabbit_character", x: 528, y: 270, animation: "idleDown" }
  ];
  var npcsMap = [];
  var npcsMapParser = (isInit) => {
    npcsMap = RAW_NPCS_MAP.map((npc, id) => {
      const { name, type, x, y, animation, isPlayer, movementType, movementLoop } = npc;
      const previousNpcData = npcsMap.find((npc2) => npc2.id === id.toString());
      return {
        id: id.toString(),
        name,
        type,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: isInit || !previousNpcData ? ANIMATIONS[animation] : previousNpcData.animation,
        movementData: isInit || !previousNpcData ? { type: movementType, currentIndex: 0, loop: movementLoop } : previousNpcData.movementData,
        isPlayer
      };
    });
  };
  var getNpcsMap = () => {
    npcsMapParser(false);
    const renderedMap = getRenderedMap(npcsMap);
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return renderedMap;
    }
    return renderedMap.map((e) => ({
      ...e,
      xS: e.isPlayer ? e.xS : e.xS - (player.xReal || 0),
      yS: e.isPlayer ? e.yS : e.yS - (player.yReal || 0),
      xE: e.isPlayer ? e.xE : e.xE - (player.xReal || 0),
      yE: e.isPlayer ? e.yE : e.yE - (player.yReal || 0)
    }));
  };
  var setNpcsMap = (updatedNpcsMap) => {
    npcsMap = updatedNpcsMap;
  };

  // src/maps/eventsMap.ts
  var RAW_EVENTS_MAP = [
    { name: "tree", type: "shake", trigger: "action", x: 54, y: 143 },
    { name: "tree", type: "shake", trigger: "action", x: 70, y: 191 },
    { name: "tree", type: "shake", trigger: "action", x: 342, y: 191 },
    { name: "tree", type: "shake", trigger: "action", x: 406, y: 79 },
    { name: "tree", type: "shake", trigger: "action", x: 406, y: 239 },
    { name: "tree", type: "shake", trigger: "action", x: 502, y: 111 },
    { name: "tree", type: "shake", trigger: "action", x: 790, y: 127 },
    { name: "tree", type: "shake", trigger: "action", x: 838, y: 159 },
    { name: "tree", type: "shake", trigger: "action", x: 54, y: 351 },
    { name: "tree", type: "shake", trigger: "action", x: 38, y: 463 },
    { name: "tree", type: "shake", trigger: "action", x: 118, y: 399 },
    { name: "tree", type: "shake", trigger: "action", x: 342, y: 447 },
    { name: "tree", type: "shake", trigger: "action", x: 422, y: 521 },
    { name: "tree", type: "shake", trigger: "action", x: 358, y: 543 },
    { name: "tree", type: "shake", trigger: "action", x: 614, y: 287 },
    { name: "tree", type: "shake", trigger: "action", x: 550, y: 399 },
    { name: "tree", type: "shake", trigger: "action", x: 598, y: 463 },
    { name: "tree", type: "shake", trigger: "action", x: 918, y: 319 },
    { name: "tree", type: "shake", trigger: "action", x: 854, y: 383 },
    { name: "tree", type: "shake", trigger: "action", x: 982, y: 511 },
    { name: "tree", type: "shake", trigger: "action", x: 822, y: 543 },
    { name: "tree", type: "shake", trigger: "action", x: 150, y: 639 },
    { name: "tree", type: "shake", trigger: "action", x: 438, y: 671 },
    { name: "tree", type: "shake", trigger: "action", x: 118, y: 799 },
    { name: "tree", type: "shake", trigger: "action", x: 88, y: 847 },
    { name: "tree", type: "shake", trigger: "action", x: 214, y: 847 },
    { name: "tree", type: "shake", trigger: "action", x: 77, y: 991 },
    { name: "tree", type: "shake", trigger: "action", x: 214, y: 975 },
    { name: "tree", type: "shake", trigger: "action", x: 342, y: 927 },
    { name: "tree", type: "shake", trigger: "action", x: 438, y: 997 },
    { name: "tree", type: "shake", trigger: "action", x: 502, y: 831 },
    { name: "tree", type: "shake", trigger: "action", x: 534, y: 783 },
    { name: "tree", type: "shake", trigger: "action", x: 598, y: 959 },
    { name: "tree", type: "shake", trigger: "action", x: 646, y: 895 },
    { name: "tree", type: "shake", trigger: "action", x: 774, y: 719 },
    { name: "tree", type: "shake", trigger: "action", x: 822, y: 767 },
    { name: "tree", type: "shake", trigger: "action", x: 854, y: 1055 },
    { name: "tree", type: "shake", trigger: "action", x: 966, y: 975 },
    { name: "house_kiki", type: "read", trigger: "action", x: 228, y: 610 },
    { name: "bloom_dandelions", type: "pick", trigger: "action", x: 67, y: 35 },
    { name: "young_dandelions", type: "pick", trigger: "action", x: 99, y: 35 },
    { name: "bloom_dandelions", type: "pick", trigger: "action", x: 131, y: 67 },
    { name: "red_pansies", type: "pick", trigger: "action", x: 515, y: 227 },
    { name: "white_pansies", type: "pick", trigger: "action", x: 547, y: 259 },
    { name: "red_tulips", type: "pick", trigger: "action", x: 195, y: 387 },
    { name: "red_tulips", type: "pick", trigger: "action", x: 227, y: 419 },
    { name: "yellow_tulips", type: "pick", trigger: "action", x: 451, y: 99 },
    { name: "red_tulips", type: "pick", trigger: "action", x: 419, y: 323 },
    { name: "red_tulips", type: "pick", trigger: "action", x: 419, y: 355 },
    { name: "yellow_tulips", type: "pick", trigger: "action", x: 387, y: 355 },
    { name: "red_tulips", type: "pick", trigger: "action", x: 643, y: 547 },
    { name: "white_tulips", type: "pick", trigger: "action", x: 611, y: 611 },
    { name: "yellow_tulips", type: "pick", trigger: "action", x: 675, y: 579 },
    { name: "white_tulips", type: "pick", trigger: "action", x: 675, y: 387 },
    { name: "white_tulips", type: "pick", trigger: "action", x: 707, y: 419 },
    { name: "red_pansies", type: "pick", trigger: "action", x: 227, y: 739 },
    { name: "yellow_pansies", type: "pick", trigger: "action", x: 259, y: 739 },
    { name: "white_pansies", type: "pick", trigger: "action", x: 323, y: 771 },
    { name: "lyman", type: "talk", trigger: "action", x: 720, y: 124 },
    { name: "melba", type: "greetings", trigger: "action", x: 740, y: 394 },
    { name: "bob", type: "talk", trigger: "action", x: 270, y: 204 },
    { name: "kiki", type: "greetings", trigger: "action", x: 350, y: 684 },
    { name: "dotty", type: "greetings", trigger: "action", x: 156, y: 465 },
    { name: "cookie", type: "greetings", trigger: "action", x: 638, y: 650 },
    { name: "mitzi", type: "talk", trigger: "action", x: 638, y: 524 },
    { name: "timmy_phone", type: "talk", trigger: "phone", x: -1e3, y: -1e3, isPhoneCall: true },
    { name: "blathers_phone", type: "talk", trigger: "phone", x: -1e3, y: -1e3, isPhoneCall: true },
    { name: "henry", type: "greetings", trigger: "action", x: 64, y: 554 },
    { name: "biskit", type: "greetings", trigger: "action", x: 418, y: 748 },
    { name: "marlo", type: "greetings", trigger: "action", x: 192, y: 748 },
    { name: "coco", type: "greetings", trigger: "action", x: 526, y: 312 }
  ];
  var EVENT_SIZES = {
    read: { width: 123, height: 60 },
    pick: { width: 26, height: 26 },
    shake: { width: 43, height: 22 },
    talk: { width: 45, height: 14 },
    greetings: { width: 45, height: 14 },
    exclusive: { width: 45, height: 14 }
  };
  var eventsMap = [];
  var eventsMapParser = () => {
    eventsMap = RAW_EVENTS_MAP.map((event, id) => {
      const { name, type, trigger, x, y } = event;
      return {
        id: id.toString(),
        name,
        type,
        trigger,
        xS: x,
        xE: x + EVENT_SIZES[type].width,
        yS: y,
        yE: y + EVENT_SIZES[type].height,
        associatedId: id.toString()
        // TODO: this will eventually safely match an image from imagesMap
      };
    });
  };
  var getEventsMap = () => {
    const renderedMap = getRenderedMap(eventsMap);
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return renderedMap;
    }
    return renderedMap.map((e) => ({
      ...e,
      xS: e.xS - (player.xReal || 0),
      yS: e.yS - (player.yReal || 0),
      xE: e.xE - (player.xReal || 0),
      yE: e.yE - (player.yReal || 0)
    }));
  };

  // src/maps/weatherMap.ts
  var RAW_RAIN_MAP = [];
  var WEATHER_MAPS = {
    sunny: [],
    rain: []
  };
  var rainMapParser = () => {
    [...Array(32).keys()].forEach((y) => {
      RAW_RAIN_MAP.push([]);
      [...Array(32).keys()].forEach((x) => {
        const type = "tile";
        const animation = "rainWeather";
        RAW_RAIN_MAP[y].push({
          id: `${y}-${x}`,
          name: "rain_weather",
          type,
          xS: x * IMAGE_SIZES[type].width,
          xE: x * IMAGE_SIZES[type].width + IMAGE_SIZES[type].width,
          yS: y * IMAGE_SIZES[type].height,
          yE: y * IMAGE_SIZES[type].height + IMAGE_SIZES[type].height,
          animation: { ...ANIMATIONS[animation], currentFrame: x % 2 ? 0 : 1 }
        });
      });
    });
    WEATHER_MAPS.rain = RAW_RAIN_MAP.flat(1);
  };
  var getWeatherMap = () => {
    const renderedMap = getRenderedMap(WEATHER_MAPS[currentWeather]);
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (!player) {
      return renderedMap;
    }
    return renderedMap.map((e) => ({
      ...e,
      xS: e.xS - (player.xReal || 0),
      yS: e.yS - (player.yReal || 0),
      xE: e.xE - (player.xReal || 0),
      yE: e.yE - (player.yReal || 0)
    }));
  };

  // src/animationFunctions.ts
  var DOWN = 0;
  var UP = 1;
  var LEFT = 2;
  var RIGHT = 3;
  var ANIMATIONS = {
    flowersIdle: { name: "flowersIdle", type: "frames", direction: DOWN, frames: [0, 0, 0, 1, 1, 1], currentFrame: 0 },
    fruitIdle: { name: "fruitIdle", type: "smooth", direction: DOWN, frames: [0], currentFrame: 0 },
    fruitDrop: { name: "fruitDrop", type: "smooth", direction: DOWN, frames: [0], currentFrame: 0 },
    pickItem: { name: "pickItem", type: "smooth", direction: DOWN, frames: [0], currentFrame: 0 },
    housesIdle: { name: "housesIdle", type: "frames", direction: DOWN, frames: [0, 0, 0, 1, 1, 1], currentFrame: 0 },
    none: { name: "none", type: "frames", direction: DOWN, frames: [0], currentFrame: 0 },
    treeIdle: { name: "treeIdle", type: "frames", direction: DOWN, frames: [0, 0, 0, 1, 1, 1], currentFrame: 0 },
    treeShake: { name: "treeShake", type: "frames", direction: DOWN, frames: [2, 2, 3, 3], currentFrame: 0, nextAnimation: "treeIdle" },
    idleDown: { name: "idleDown", type: "frames", direction: DOWN, frames: [0, 0, 3, 3], currentFrame: 0 },
    idleUp: { name: "idleUp", type: "frames", direction: UP, frames: [0, 0, 3, 3], currentFrame: 0 },
    idleLeft: { name: "idleLeft", type: "frames", direction: LEFT, frames: [0, 0, 3, 3], currentFrame: 0 },
    idleRight: { name: "idleRight", type: "frames", direction: RIGHT, frames: [0, 0, 3, 3], currentFrame: 0 },
    walkingDown: { name: "walkingDown", type: "frames", direction: DOWN, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingUp: { name: "walkingUp", type: "frames", direction: UP, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingLeft: { name: "walkingLeft", type: "frames", direction: LEFT, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingRight: { name: "walkingRight", type: "frames", direction: RIGHT, frames: [0, 1, 0, 2], currentFrame: 0 },
    talkingDown: { name: "talkingDown", type: "frames", direction: DOWN, frames: [0, 0, 4, 4], currentFrame: 0 },
    talkingUp: { name: "talkingUp", type: "frames", direction: UP, frames: [0, 0, 4, 4], currentFrame: 0 },
    talkingLeft: { name: "talkingLeft", type: "frames", direction: LEFT, frames: [0, 0, 4, 4], currentFrame: 0 },
    talkingRight: { name: "talkingRight", type: "frames", direction: RIGHT, frames: [0, 0, 4, 4], currentFrame: 0 },
    rainWeather: { name: "rainWeather", type: "frames", direction: DOWN, frames: [0, 1], currentFrame: 0 }
  };
  var handleFramesAnimation = (e) => {
    if (frameCount >= FRAME_LIMIT) {
      const isLastFrame = e.animation.currentFrame >= e.animation.frames.length - 1;
      if (isLastFrame && e.animation.nextAnimation) {
        return {
          ...e,
          animation: ANIMATIONS[e.animation.nextAnimation]
        };
      } else {
        const nextFrame = isLastFrame ? 0 : e.animation.currentFrame + 1;
        return {
          ...e,
          animation: {
            ...e.animation,
            currentFrame: nextFrame
          }
        };
      }
    } else {
      return e;
    }
  };
  var handleSmoothAnimation = (e) => {
    const finalYS = e.animation.finalYS || 0;
    const finalYE = e.animation.finalYE || 0;
    const fallingSpeed = e.id.includes("-0") ? 4 : 3;
    const scale = e.animation.scale !== void 0 ? e.animation.scale : 1;
    switch (e.animation.name) {
      case "fruitDrop":
        if (e.yS >= finalYS) {
          const { id, name, xS, xE } = e;
          const type = "pick";
          eventsMap.push({
            id,
            name,
            type,
            trigger: "action",
            xS,
            xE,
            yS: finalYS,
            yE: finalYS + EVENT_SIZES[type].height,
            associatedId: id
          });
        }
        return {
          ...e,
          yS: e.yS <= finalYS ? e.yS + fallingSpeed : finalYS,
          yE: e.yE <= finalYE ? e.yE + fallingSpeed : finalYE,
          animation: e.yS <= finalYS ? {
            ...e.animation,
            currentFrame: 0
          } : ANIMATIONS["none"]
        };
      case "fruitIdle":
        if (frameCount >= FRAME_LIMIT) {
          const bounce = 1;
          const isUp = e.animation.isUp === void 0 ? true : e.animation.isUp;
          const counter = e.animation.counter === void 0 || e.animation.counter === 1 ? 0 : e.animation.counter + 1;
          return {
            ...e,
            yS: isUp ? counter === 1 ? e.yS - bounce : e.yS : counter === 1 ? e.yS + bounce : e.yS,
            yE: isUp ? counter === 1 ? e.yE - bounce : e.yE : counter === 1 ? e.yE + bounce : e.yE,
            animation: {
              ...e.animation,
              isUp: counter === 1 ? !isUp : isUp,
              counter
            }
          };
        } else {
          return e;
        }
      case "pickItem":
        return {
          ...e,
          name: scale <= 0 ? "picked" : e.name,
          animation: scale <= 0 ? ANIMATIONS["none"] : { ...e.animation, scale: scale - 0.2 }
        };
      default:
        return e;
    }
  };
  var animateSprites = () => {
    setImagesMap(imagesMap.map((e) => {
      if (e.animation.type === "frames") {
        e.children = e.children?.map((c) => {
          if (c.animation.type === "frames") {
            return handleFramesAnimation(c);
          } else {
            return handleSmoothAnimation(c);
          }
        });
        return handleFramesAnimation(e);
      } else {
        e.children = e.children?.map((c) => {
          if (c.animation.type === "frames") {
            return handleFramesAnimation(c);
          } else {
            return handleSmoothAnimation(c);
          }
        });
        return handleSmoothAnimation(e);
      }
    }));
    setNpcsMap(npcsMap.map((e) => handleFramesAnimation(e)));
    if (WEATHER_MAPS[currentWeather]) {
      WEATHER_MAPS[currentWeather] = WEATHER_MAPS[currentWeather].map((e) => handleFramesAnimation(e));
    }
  };

  // src/gameLoop.ts
  var frameCount = 0;
  var townFrameInterval = 1000 / 60;
  var nextTownFrame = 0;
  var gameLoop = (timestamp) => {
    window.requestAnimationFrame(gameLoop);
    // Movement uses fixed increments. Keep the same pace on 60–144 Hz screens.
    if (timestamp + 0.5 < nextTownFrame) return;
    nextTownFrame += townFrameInterval;
    if (nextTownFrame <= timestamp) nextTownFrame = timestamp + townFrameInterval;

    frameCount++;
    ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
    if (!isConversationOpen && !isMenuOpen && !isPhoneMenuOpen && !isPhoneServiceOpen && !isSplashScreenOpen) {
      handleNpcsMovements();
    }
    handleMovementKeyPresses();
    handleUIKeyPresses();
    animateSprites();
    drawGameElements();
    drawUIButtons();
    if (frameCount >= FRAME_LIMIT) {
      frameCount = 0;
    }
  };

  // src/drawingFunctions.ts
  var mapHeight = 0;
  var mapWidth = 0;
  var renderDistanceX = 0;
  var renderDistanceY = 0;
  var loadGameElements = () => {
    let initialized = false;
    const onBobReady = () => {
      if (initialized) return;
      initialized = true;
      imagesMapParser();
      backgroundMapParser();
      npcsMapParser(true);
      collisionsMapParser();
      eventsMapParser();
      rainMapParser();
      const playerIndex = RAW_NPCS_MAP.findIndex((image) => image.isPlayer);
      const playerSize = IMAGE_SIZES["koala_character"];
      const tileSize = IMAGE_SIZES["tile"];
      RAW_NPCS_MAP[playerIndex].x = Math.round(canvas1.width / 2 - playerSize.width / 2);
      RAW_NPCS_MAP[playerIndex].y = Math.round(canvas1.height / 2 - playerSize.height / 2);
      RAW_NPCS_MAP[playerIndex].xReal = Math.round(canvas1.width / 2 - playerSize.width / 2);
      RAW_NPCS_MAP[playerIndex].yReal = Math.round(canvas1.height / 2 - playerSize.height / 2);
      renderDistanceX = 8 * tileSize.width;
      renderDistanceY = 5 * tileSize.height;
      mapWidth = (RAW_BACKGROUND_MAP[0].length - 1) * tileSize.width - (RAW_NPCS_MAP[playerIndex].xReal + renderDistanceX);
      mapHeight = (RAW_BACKGROUND_MAP.length - 1) * tileSize.height - (RAW_NPCS_MAP[playerIndex].yReal + renderDistanceY);
      window.requestAnimationFrame(gameLoop);
    };
    GAME_SPRITES.bob.onload = onBobReady;
    GAME_SPRITES.apple.src = "/Lochan-web/nicheone/assets/games/ac-game/items/apple.png";
    GAME_SPRITES.cherry.src = "/Lochan-web/nicheone/assets/games/ac-game/items/cherry.png";
    GAME_SPRITES.lemon.src = "/Lochan-web/nicheone/assets/games/ac-game/items/lemon.png";
    GAME_SPRITES.orange.src = "/Lochan-web/nicheone/assets/games/ac-game/items/orange.png";
    GAME_SPRITES.peach.src = "/Lochan-web/nicheone/assets/games/ac-game/items/peach.png";
    GAME_SPRITES.persimmon.src = "/Lochan-web/nicheone/assets/games/ac-game/items/persimmon.png";
    GAME_SPRITES.picked.src = "/Lochan-web/nicheone/assets/games/ac-game/items/picked.png";
    GAME_SPRITES.tree.src = "/Lochan-web/nicheone/assets/games/ac-game/trees/tree.png";
    GAME_SPRITES.house_kiki.src = "/Lochan-web/nicheone/assets/games/ac-game/houses/house_kiki.png";
    GAME_SPRITES.grass.src = "/Lochan-web/nicheone/assets/games/ac-game/background/grass.png";
    GAME_SPRITES.white_flowers_1.src = "/Lochan-web/nicheone/assets/games/ac-game/background/white_flowers_1.png";
    GAME_SPRITES.white_flowers_2.src = "/Lochan-web/nicheone/assets/games/ac-game/background/white_flowers_2.png";
    GAME_SPRITES.pink_flowers_1.src = "/Lochan-web/nicheone/assets/games/ac-game/background/pink_flowers_1.png";
    GAME_SPRITES.red_tulips.src = "/Lochan-web/nicheone/assets/games/ac-game/background/red_tulips.png";
    GAME_SPRITES.white_tulips.src = "/Lochan-web/nicheone/assets/games/ac-game/background/white_tulips.png";
    GAME_SPRITES.yellow_tulips.src = "/Lochan-web/nicheone/assets/games/ac-game/background/yellow_tulips.png";
    GAME_SPRITES.red_pansies.src = "/Lochan-web/nicheone/assets/games/ac-game/background/red_pansies.png";
    GAME_SPRITES.white_pansies.src = "/Lochan-web/nicheone/assets/games/ac-game/background/white_pansies.png";
    GAME_SPRITES.yellow_pansies.src = "/Lochan-web/nicheone/assets/games/ac-game/background/yellow_pansies.png";
    GAME_SPRITES.bloom_dandelions.src = "/Lochan-web/nicheone/assets/games/ac-game/background/bloom_dandelions.png";
    GAME_SPRITES.young_dandelions.src = "/Lochan-web/nicheone/assets/games/ac-game/background/young_dandelions.png";
    GAME_SPRITES.v_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/v_path.png";
    GAME_SPRITES.h_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/h_path.png";
    GAME_SPRITES.tr_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/tr_path.png";
    GAME_SPRITES.tl_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/tl_path.png";
    GAME_SPRITES.br_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/br_path.png";
    GAME_SPRITES.bl_path.src = "/Lochan-web/nicheone/assets/games/ac-game/background/bl_path.png";
    GAME_SPRITES.bob.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/bob.png";
    GAME_SPRITES.kiki.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/kiki.png";
    GAME_SPRITES.sydney.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/sydney.png";
    GAME_SPRITES.lyman.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/lyman.png";
    GAME_SPRITES.melba.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/melba.png";
    GAME_SPRITES.dotty.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/dotty.png";
    GAME_SPRITES.cookie.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/cookie.png";
    GAME_SPRITES.mitzi.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/mitzi.png";
    GAME_SPRITES.henry.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/henry.png";
    GAME_SPRITES.biskit.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/biskit.png";
    GAME_SPRITES.marlo.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/marlo.png";
    GAME_SPRITES.coco.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/coco.png";
    GAME_SPRITES.timmy_phone.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/bob.png";
    GAME_SPRITES.blathers_phone.src = "/Lochan-web/nicheone/assets/games/ac-game/npcs/bob.png";
    GAME_SPRITES.rain_weather.src = "/Lochan-web/nicheone/assets/games/ac-game/weather/rain.png";
    GAME_SPRITES.inventory_icon.src = "/Lochan-web/nicheone/assets/games/ac-game/icons/inventory_icon.png";
    if (GAME_SPRITES.bob.complete) {
      onBobReady();
    }
  };
  var drawElement = (ctx, element) => {
    const {
      name,
      type,
      xS,
      yS,
      animation: { direction = 0 /* down */, frames = [], currentFrame = 0, scale = 1 }
    } = element;
    const { width, height } = IMAGE_SIZES[type];
    const drawnWidth = width * scale;
    const drawnHeight = height * scale;
    if (xS + drawnWidth <= 0 || yS + drawnHeight <= 0 || xS >= ctx.canvas.width || yS >= ctx.canvas.height) return;
    try {
      ctx.drawImage(
        GAME_SPRITES[name],
        frames[currentFrame] * width,
        direction * height,
        width,
        height,
        xS,
        yS,
        drawnWidth,
        drawnHeight
      );
    } catch (error) {
      throw Error(`Canvas drawing error - Image data: ${JSON.stringify(element)} - Error data: ${JSON.stringify(error)}`);
    }
  };
  var drawInteractionButton = () => {
    ctx2.beginPath();
    ctx2.arc(448, 271, 15, 0, 2 * Math.PI);
    ctx2.fillStyle = "#fafafacc";
    ctx2.strokeStyle = "#333333";
    ctx2.fill();
    ctx2.stroke();
    ctx2.font = "16px Arial";
    ctx2.fillStyle = "#333333";
    ctx2.fillText("F", 444, 277);
    const interactionType = ["greetings", "common", "farewells", "exclusive"].includes(interactionData?.type) ? "talk" : interactionData?.type || "";
    const textSize = ctx2.measureText(interactionType);
    const textWidth = interactionType === "shake" ? textSize.width + 3 : textSize.width + 6;
    const capitalizedText = interactionType.charAt(0).toUpperCase() + interactionType.slice(1);
    ctx2.beginPath();
    ctx2.rect(453, 278, textWidth, 18);
    ctx2.fillStyle = "#fafafacc";
    ctx2.fill();
    ctx2.font = "14px Arial";
    ctx2.fillStyle = "#000000";
    ctx2.fillText(capitalizedText, 456, 291);
  };
  var drawUI = (isVisible) => {
    const datetime = document.getElementById("datetime");
    const menuTabs = document.getElementById("menu-tabs");
    if (datetime && menuTabs) {
      datetime.style.display = isVisible ? "flex" : "none";
      menuTabs.style.display = isVisible ? "flex" : "none";
    }
  };
  var drawUIButtons = () => {
    drawUI(!isConversationOpen && !isInteractionDelayActive);
    const playerData = npcsMap.find((npc) => npc.isPlayer);
    const isActionAllowed = (!isConversationOpen && playerData && getEvent(playerData.name)) || isFallbackInteraction;
    const isPhoneCall = interactionData?.trigger === "phone" && isConversationOpen;
    if ((isActionAllowed || isPhoneCall || isConversationOpen) && (canActionHappen("interaction") || isTyping())) {
      drawInteractionButton();
      handleActionKeyPresses();
    }
  };
  var drawBackgroundLayer = () => {
    if (!backgroundLayer) {
      if (!backgroundSprites.every((sprite) => sprite.naturalWidth)) {
        ctx0.clearRect(0, 0, canvas0.width, canvas0.height);
        getBackgroundMap().forEach((tile) => {
          if (GAME_SPRITES[tile.name].naturalWidth) drawElement(ctx0, tile);
        });
        return;
      }
      backgroundLayer = document.createElement("canvas");
      backgroundLayer.width = RAW_BACKGROUND_MAP[0].length * IMAGE_SIZES.tile.width;
      backgroundLayer.height = RAW_BACKGROUND_MAP.length * IMAGE_SIZES.tile.height;
      const layerContext = backgroundLayer.getContext("2d");
      layerContext.imageSmoothingEnabled = false;
      backgroundMap.forEach((row) => row.forEach((tile) => drawElement(layerContext, tile)));
    }
    const player = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    const x = Math.round(player?.xReal || 0);
    const y = Math.round(player?.yReal || 0);
    if (x === lastBackgroundX && y === lastBackgroundY) return;
    lastBackgroundX = x;
    lastBackgroundY = y;
    ctx0.clearRect(0, 0, canvas0.width, canvas0.height);
    ctx0.drawImage(backgroundLayer, -x, -y);
  };
  var drawGameElements = () => {
    drawBackgroundLayer();
    const orderedElements = getOrderedElements([
      ...getForegroundMap(),
      ...getNpcsMap()
    ]);
    orderedElements.forEach((e) => {
      drawElement(ctx1, e);
    });
    if (currentWeather === "snow") {
      ctx2.save();
      ctx2.fillStyle = "rgba(255, 255, 255, 0.85)";
      const t = Date.now() / 40;
      for (let i = 0; i < 40; i++) {
        const sx = (i * 53 + Math.sin(t / 15 + i) * 14) % canvas2.width;
        const sy = (i * 37 + t * (1 + (i % 3) * 0.35)) % canvas2.height;
        ctx2.fillRect(Math.round(sx), Math.round(sy), 3, 3);
      }
      ctx2.restore();
    } else if (WEATHER_MAPS[currentWeather]) {
      getWeatherMap().forEach((e) => {
        drawElement(ctx2, e);
      });
    }
  };
  var drawNpcConversation = (name) => {
    const npcIndex = npcsMap.findIndex((npc) => npc.name === name);
    const newNpcDirection = getOppositePlayerDirection();
    const newNpcAnimation = Object.keys(ANIMATIONS).find(
      (key) => key.includes("talking") && ANIMATIONS[key].direction === newNpcDirection
    );
    npcsMap[npcIndex].animation = ANIMATIONS[newNpcAnimation || "none"];
    drawElement(ctx1, npcsMap[npcIndex]);
    const player = npcsMap.find((npc) => npc.isPlayer);
    if (player && npcsMap[npcIndex].yE < player.yE) {
      drawElement(ctx1, player);
    }
  };

  // src/phoneMenuFunctions.ts
  var isPhoneMenuOpen = false;
  var isPhoneServiceOpen = false;
  var NOOK_SELL_PRICES = {
    apple: 100,
    cherry: 100,
    lemon: 100,
    orange: 100,
    peach: 100,
    persimmon: 120,
    bloom_dandelions: 40,
    young_dandelions: 40,
    red_pansies: 40,
    white_pansies: 40,
    yellow_pansies: 40,
    red_tulips: 40,
    white_tulips: 40,
    yellow_tulips: 40,
    leaf: 150
  };
  var NOOK_SHOP_CATALOG = [
    { name: "leaf", label: "Nook's Leaf Keepsake", price: 250 },
    { name: "apple", label: "Apple", price: 150 },
    { name: "peach", label: "Peach", price: 150 },
    { name: "cherry", label: "Cherry", price: 150 },
    { name: "orange", label: "Orange", price: 150 },
    { name: "lemon", label: "Lemon", price: 150 },
    { name: "persimmon", label: "Persimmon", price: 180 }
  ];
  var MUSEUM_CATALOG = [
    "apple", "cherry", "lemon", "orange", "peach", "persimmon",
    "bloom_dandelions", "young_dandelions", "red_pansies", "white_pansies",
    "yellow_pansies", "red_tulips", "white_tulips", "yellow_tulips"
  ];
  var toggleInventoryUI = () => {
    if (canActionHappen("toggle_inventory") || isInventoryOpen) {
      handleOpenInventory();
    }
  };
  var togglePhoneUI = () => {
    if (canActionHappen("toggle_phone_menu") || isPhoneMenuOpen) {
      togglePhoneMenu(!isPhoneMenuOpen);
    }
  };
  var toggleOptionsUI = () => {
    if (canActionHappen("toggle_options_menu") || isMenuOpen) {
      toggleMenu(!isMenuOpen);
    }
  };
  var togglePhoneMenu = (isVisible) => {
    const phoneMenu = document.getElementById("phone-menu");
    if (phoneMenu) {
      phoneMenu.style.display = isVisible ? "flex" : "none";
      isPhoneMenuOpen = isVisible;
    }
  };
  var closePhoneService = () => {
    isPhoneServiceOpen = false;
    const overlay = document.getElementById("phone-service-overlay");
    if (overlay) overlay.style.display = "none";
  };
  var getInventoryArray = () => {
    const raw = localStorage.getItem("inventory");
    return raw ? JSON.parse(raw) : [];
  };
  var saveInventoryArray = (inv) => {
    localStorage.setItem("inventory", JSON.stringify(inv));
  };
  var openNookShop = (note = "Timmy: Welcome to Nook's Cranny delivery! Sell your picked goods or buy items.") => {
    togglePhoneMenu(false);
    isPhoneServiceOpen = true;
    const overlay = document.getElementById("phone-service-overlay");
    const title = document.getElementById("phone-service-title");
    const status = document.getElementById("phone-service-status");
    const msg = document.getElementById("phone-service-message");
    const list = document.getElementById("phone-service-list");
    if (!overlay || !list) return;
    title.innerText = "Nook's Cranny";
    status.innerText = `Bells: ${gameData.bells}`;
    msg.innerText = note;
    list.innerHTML = "";

    const inv = getInventoryArray();
    if (inv.length > 0) {
      inv.forEach((item) => {
        const price = NOOK_SELL_PRICES[item.name] || 50;
        const row = document.createElement("div");
        row.className = "service-row";
        row.innerHTML = `<div><img src="${item.src}" width="18" alt="" /><span>${item.name.replace(/_/g, " ")} x${item.amount}</span></div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "service-action-btn";
        btn.innerText = `Sell 1 (+${price})`;
        btn.onclick = () => {
          const curInv = getInventoryArray();
          const idx = curInv.findIndex((x) => x.name === item.name);
          if (idx < 0) return;
          if (curInv[idx].amount <= 1) curInv.splice(idx, 1);
          else curInv[idx].amount -= 1;
          saveInventoryArray(curInv);
          gameData.bells += price;
          saveGame();
          SFX.itemPick.volume = isAudioActive ? 0.6 : 0;
          SFX.itemPick.play().catch(() => {});
          openNookShop(`Timmy: Sold 1 ${item.name.replace(/_/g, " ")} for ${price} Bells!`);
        };
        row.appendChild(btn);
        list.appendChild(row);
      });
    }

    NOOK_SHOP_CATALOG.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "service-row";
      row.innerHTML = `<div><img src="/Lochan-web/nicheone/assets/games/ac-game/items/${entry.name}.png" width="18" alt="" /><span>${entry.label}</span></div>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "service-action-btn";
      btn.innerText = `Buy (${entry.price})`;
      btn.disabled = gameData.bells < entry.price;
      btn.onclick = () => {
        if (gameData.bells < entry.price) return;
        gameData.bells -= entry.price;
        const curInv = getInventoryArray();
        const idx = curInv.findIndex((x) => x.name === entry.name);
        if (idx >= 0) curInv[idx].amount += 1;
        else curInv.push({ name: entry.name, src: `/Lochan-web/nicheone/assets/games/ac-game/items/${entry.name}.png`, amount: 1 });
        saveInventoryArray(curInv);
        saveGame();
        SFX.itemPick.volume = isAudioActive ? 0.6 : 0;
        SFX.itemPick.play().catch(() => {});
        openNookShop(`Timmy: Thank you! Delivered 1 ${entry.label} to your inventory!`);
      };
      row.appendChild(btn);
      list.appendChild(row);
    });
    overlay.style.display = "flex";
  };
  var openMuseumDonate = (note = "Blathers: Hoo! Select any specimen in your pocket to donate to the Museum!") => {
    togglePhoneMenu(false);
    isPhoneServiceOpen = true;
    const overlay = document.getElementById("phone-service-overlay");
    const title = document.getElementById("phone-service-title");
    const status = document.getElementById("phone-service-status");
    const msg = document.getElementById("phone-service-message");
    const list = document.getElementById("phone-service-list");
    if (!overlay || !list) return;
    title.innerText = "Town Museum";
    status.innerText = `Donated: ${gameData.museumDonations.length}/${MUSEUM_CATALOG.length}`;
    msg.innerText = note;
    list.innerHTML = "";

    const inv = getInventoryArray();
    MUSEUM_CATALOG.forEach((specimen) => {
      const donated = gameData.museumDonations.includes(specimen);
      const owned = inv.find((x) => x.name === specimen)?.amount || 0;
      const row = document.createElement("div");
      row.className = "service-row";
      row.innerHTML = `<div><img src="/Lochan-web/nicheone/assets/games/ac-game/items/${specimen}.png" width="18" alt="" /><span>${specimen.replace(/_/g, " ")}</span></div>`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "service-action-btn";
      btn.innerText = donated ? "Donated ✓" : owned > 0 ? "Donate" : "Need 1";
      btn.disabled = donated || owned <= 0;
      btn.onclick = () => {
        const curInv = getInventoryArray();
        const idx = curInv.findIndex((x) => x.name === specimen);
        if (idx < 0 || gameData.museumDonations.includes(specimen)) return;
        if (curInv[idx].amount <= 1) curInv.splice(idx, 1);
        else curInv[idx].amount -= 1;
        saveInventoryArray(curInv);
        gameData.museumDonations.push(specimen);
        saveGame();
        SFX.itemPick.volume = isAudioActive ? 0.6 : 0;
        SFX.itemPick.play().catch(() => {});
        openMuseumDonate(`Blathers: HOO! Splendid! ${specimen.replace(/_/g, " ")} is now on display!`);
      };
      row.appendChild(btn);
      list.appendChild(row);
    });
    overlay.style.display = "flex";
  };
  var resetGameSave = () => {
    localStorage.removeItem(SAVED_GAME_KEY);
    localStorage.removeItem("inventory");
    localStorage.removeItem("activeTriggers");
    localStorage.removeItem("ac_time");
    localStorage.removeItem("weather");
    window.location.reload();
  };
  var callNooksCranny = () => {
    setInteractionData(eventsMap.find((npc) => npc.name === "timmy_phone"));
    togglePhoneMenu(false);
    handleInteraction();
  };
  var callMuseum = () => {
    setInteractionData(eventsMap.find((npc) => npc.name === "blathers_phone"));
    togglePhoneMenu(false);
    handleInteraction();
  };

  // src/interactions/mapElementInteractionFunctions.ts
  var handlePick = () => {
    SFX.itemPick.volume = isAudioActive ? 0.6 : 0;
    SFX.itemPick.play().catch(() => {});
    setImagesMap(imagesMap.map((e) => {
      e.children = e.children?.map((c) => updatePickedItem(c));
      return updatePickedItem(e);
    }));
    const eventIndex = eventsMap.findIndex((event) => event.id === interactionData.id);
    if (eventIndex >= 0) eventsMap.splice(eventIndex, 1);
  };
  var handleShake = () => {
    SFX.treeShake.volume = isAudioActive ? 0.6 : 0;
    SFX.treeShake.play().catch(() => {});
    setImagesMap(imagesMap.map((e) => {
      if (e.id === interactionData.associatedId) {
        return updateShookElement(e);
      } else {
        return e;
      }
    }));
  };
  var handleRead = () => {
    const dialogContainer = document.getElementById("dialog-container");
    const dialogName = document.getElementById("dialog-name");
    const dialogText = document.getElementById("dialog-text");
    if (dialogContainer && dialogName && dialogText) {
      if (isConversationOpen) {
        setIsConversationOpen(false);
        dialogContainer.style.display = "none";
      } else {
        setIsConversationOpen(true);
        dialogContainer.style.display = "flex";
        dialogName.innerHTML = "Sydney";
        dialogText.innerHTML = "This is the first house! It's pretty basic visually and I can't even go in. But hey, baby steps. If I had to guess, it'll probably take forever to be able to enter these, because it must be hard to design its interior.";
      }
    }
  };

  // src/interactions/npcInteractionFunctions.ts
  var handleTalk = () => {
    const name = interactionData.name;
    drawNpcConversation(name);
    const npcInteractions = fullNpcInteractions[name].interactions;
    const cInteractionId = fullNpcInteractions[name].currentInteractionId;
    const cInteraction = getCurrentInteraction(npcInteractions, cInteractionId);
    if (cInteraction.isAlreadyExecuted) {
      fullNpcInteractions[name].interactions.find((i) => i.id === cInteraction.id).isAlreadyExecuted = false;
    }
    const cConversationId = cInteraction.currentConversation;
    const cConversation = getConversationById(cInteraction.conversation, cConversationId);
    if (cConversation) {
      continueInteraction(name, cInteraction.id, cConversation);
    } else {
      finishInteraction(name, cInteraction.id);
    }
  };
  var getCurrentInteraction = (interactions, id) => {
    const lastInteraction = interactions.find((i) => i.id === id);
    if (lastInteraction && !lastInteraction.isAlreadyExecuted) {
      return lastInteraction;
    }
    const interactionsWithTrigger = interactions.filter((i) => !!i.trigger);
    const rawActiveTriggers = localStorage.getItem("activeTriggers");
    const activeTriggers = rawActiveTriggers ? JSON.parse(rawActiveTriggers) : [];
    let triggeredInteraction;
    if (interactionsWithTrigger.length > 0 && activeTriggers.length > 0) {
      triggeredInteraction = interactionsWithTrigger.find((i) => activeTriggers.find((t) => t.name === i.trigger));
    }
    if (triggeredInteraction) {
      return triggeredInteraction;
    } else {
      const interactionsWithoutTrigger = interactions.filter((i) => !i.trigger);
      const nonExecutedInteraction = interactionsWithoutTrigger.find((i) => !i.isAlreadyExecuted);
      return nonExecutedInteraction ? nonExecutedInteraction : interactionsWithoutTrigger[interactionsWithoutTrigger.length - 1];
    }
  };
  var getConversationById = (conversations, id) => {
    let result;
    const rawActiveTriggers = localStorage.getItem("activeTriggers");
    const activeTriggers = rawActiveTriggers ? JSON.parse(rawActiveTriggers) : [];
    conversations.forEach((conversation) => {
      if (conversation.id === id && (!conversation.trigger || activeTriggers.find((t) => t.name === conversation.trigger))) {
        result = conversation;
      } else if (conversation.options) {
        conversation.options.forEach((option) => {
          if (option.id === id && (!option.trigger || activeTriggers.find((t) => t.name === option.trigger))) {
            result = option;
          } else {
            const match = getConversationById(option.conversation, id);
            if (match) {
              result = match;
            }
            ;
          }
        });
      }
    });
    return result;
  };
  var continueInteraction = (name, interactionId, conversation) => {
    const dialogContainer = document.getElementById("dialog-container");
    const dialogName = document.getElementById("dialog-name");
    const dialogText = document.getElementById("dialog-text");
    const optionsContainer = document.getElementById("options-container");
    if (dialogContainer && dialogName && dialogText && optionsContainer) {
      setIsConversationOpen(true);
      dialogContainer.style.display = "flex";
      dialogName.innerHTML = conversation.name;
      dialogText.innerHTML = "";
      showDialogLetterByLetter(dialogText, conversation.text, 20);
      if (conversation.options) {
        showOptions(conversation);
      } else {
        optionsContainer.style.display = "none";
      }
      const currentIds = conversation.id.split("-");
      const nextId = parseInt(currentIds[currentIds.length - 1]) + 1;
      currentIds[currentIds.length - 1] = nextId.toString();
      fullNpcInteractions[name].currentInteractionId = currentIds[0];
      fullNpcInteractions[name].interactions.find((i) => i.id === interactionId).currentConversation = currentIds.join("-");
    }
  };
  var finishInteraction = (name, interactionId) => {
    const dialogContainer = document.getElementById("dialog-container");
    const interaction = fullNpcInteractions[name].interactions.find((i) => i.id === interactionId);
    if (dialogContainer) {
      dialogContainer.style.display = "none";
    }
    setIsConversationOpen(false);
    fullNpcInteractions[name].interactions.find((i) => i.id === interactionId).isAlreadyExecuted = true;
    fullNpcInteractions[name].interactions.find((i) => i.id === interactionId).currentConversation = interaction.conversation[0].id;
    fullNpcInteractions[name].currentInteractionId = "-1";
    const npcIndex = npcsMap.findIndex((npc) => npc.name === name);
    const newAnimation = npcsMap[npcIndex].animation.name.replace("talking", "idle");
    npcsMap[npcIndex].animation = ANIMATIONS[newAnimation];
    setTimeout(() => {
      setIsInteractionDelayActive(false);
    }, 500);
  };
  var showOptions = (conversation) => {
    const optionsContainer = document.getElementById("options-container");
    if (optionsContainer) {
      while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
      }
      conversation.options.forEach((option, index) => {
        const optionElement = document.createElement("p");
        optionElement.id = option.id;
        optionElement.innerText = option.label;
        optionElement.className = index === 0 ? "option active" : "option";
        optionsContainer.appendChild(optionElement);
      });
      optionsContainer.style.display = "flex";
    }
  };
  var handleOptionChoosing = (action) => {
    setIsInteractionDelayActive(true);
    setTimeout(() => {
      setIsInteractionDelayActive(false);
    }, 300);
    const optionsContainer = document.getElementById("options-container");
    let focusedIndex = 0;
    let newIndex = 0;
    if (optionsContainer) {
      optionsContainer.childNodes.forEach((option, index) => {
        if (option.className.includes("active")) {
          focusedIndex = index;
        }
      });
      switch (action) {
        case "up":
          newIndex = focusedIndex > 0 ? focusedIndex - 1 : optionsContainer.childElementCount - 1;
          optionsContainer.childNodes.forEach((option, index) => {
            option.className = index === newIndex ? "option active" : "option";
          });
          break;
        case "down":
          newIndex = focusedIndex < optionsContainer.childElementCount - 1 ? focusedIndex + 1 : 0;
          optionsContainer.childNodes.forEach((option, index) => {
            option.className = index === newIndex ? "option active" : "option";
          });
          break;
        default:
          if (interactionData.type === "talk") {
            handleOptionSelected();
            handleInteraction();
          } else {
            handleConversationOptionSelected();
          }
          break;
      }
    }
  };
  var handleOptionSelected = () => {
    const name = interactionData.name;
    let optionId = "", interactionId = "";
    const optionsContainer = document.getElementById("options-container");
    if (optionsContainer) {
      optionsContainer.childNodes.forEach((option) => {
        if (option.className.includes("option active")) {
          optionId = option.id;
          interactionId = optionId.split("-")[0];
        }
      });
      const conversations = fullNpcInteractions[name].interactions.find((i) => i.id === interactionId).conversation;
      const optionData = getConversationById(conversations, optionId);
      const triggerConversationId = handleOptionTriggers(optionData);
      fullNpcInteractions[name].interactions.find((i) => i.id === interactionId).currentConversation = triggerConversationId || `${optionId}-0`;
    }
  };
  var handleOptionTriggers = (optionData) => {
    let triggerConversationId;
    if (optionData.missionData) {
      const newTrigger = optionData.missionData;
      const rawActiveTriggers = localStorage.getItem("activeTriggers");
      const activeTriggers = rawActiveTriggers ? JSON.parse(rawActiveTriggers) : [];
      if (!activeTriggers.find((t) => t.name === newTrigger.name)) {
        if (newTrigger.type !== "complete") {
          activeTriggers.push(newTrigger);
        } else {
          const triggersToComplete = activeTriggers.filter((t) => newTrigger.completes.includes(t.name));
          triggersToComplete.forEach((t) => {
            if (t.type === "delivery") {
              const rawInventory = localStorage.getItem("inventory");
              const inventory = rawInventory ? JSON.parse(rawInventory) : [];
              const inventoryItemIndex = inventory.findIndex((item) => item.name == t.item);
              const inventoryItem = inventory[inventoryItemIndex];
              const inventoryItemAmount = inventoryItem?.amount || 0;
              const amountNeeded = t.amount;
              if (inventoryItem && inventoryItemAmount >= amountNeeded) {
                if (inventoryItemAmount - amountNeeded === 0) {
                  const inventoryWithoutItem = inventory.filter((item) => item.name !== t.item);
                  localStorage.setItem("inventory", JSON.stringify(inventoryWithoutItem));
                } else {
                  inventory[inventoryItemIndex].amount = inventoryItemAmount - amountNeeded;
                  localStorage.setItem("inventory", JSON.stringify(inventory));
                }
                t.isCompleted = true;
                triggerConversationId = newTrigger.successConversationId;
                activeTriggers.push(newTrigger);
              } else {
                triggerConversationId = newTrigger.errorConversationId;
              }
            }
          });
        }
      }
      const nonExcludedTriggers = activeTriggers.filter((t) => !newTrigger.excludes.includes(t.name));
      const incompleteTriggers = nonExcludedTriggers.filter((t) => !t.isCompleted);
      localStorage.setItem("activeTriggers", JSON.stringify(incompleteTriggers));
    }
    return triggerConversationId;
  };

  // src/interactions/uiInteractionFunctions.ts
  var isInventoryOpen = false;
  var handleOpenInventory = () => {
    const inventoryContainer = document.getElementById("inventory-overlay");
    const bellsDisplay = document.getElementById("bells-display");
    if (bellsDisplay) bellsDisplay.innerText = `Bells: ${gameData?.bells ?? 0}`;
    const rawInventory = localStorage.getItem("inventory");
    const inventory = rawInventory ? JSON.parse(rawInventory) : [];
    const inventoryContent = document.getElementById("inventory-content");
    if (inventoryContainer && inventoryContent) {
      while (inventoryContent.firstChild) {
        inventoryContent.removeChild(inventoryContent.firstChild);
      }
      inventory.forEach((item, index) => {
        const { src, name, amount } = item;
        const row = document.createElement("tr");
        const itemDataCell = document.createElement("td");
        const itemAmountCell = document.createElement("td");
        const itemImg = document.createElement("img");
        const itemName = document.createTextNode(name.replace("_", " "));
        const itemAmount = document.createTextNode(amount.toString());
        itemImg.src = src;
        itemImg.alt = name;
        itemImg.width = 18;
        itemDataCell.appendChild(itemImg);
        itemDataCell.appendChild(itemName);
        itemAmountCell.appendChild(itemAmount);
        row.appendChild(itemDataCell);
        row.appendChild(itemAmountCell);
        row.className = index === 0 ? "active" : "";
        inventoryContent.appendChild(row);
      });
      if (isInventoryOpen) {
        isInventoryOpen = false;
        inventoryContainer.style.display = "none";
      } else {
        isInventoryOpen = true;
        inventoryContainer.style.display = "flex";
      }
    }
  };
  var handleInventoryNavigation = (action) => {
    setIsInteractionDelayActive(true);
    setTimeout(() => {
      setIsInteractionDelayActive(false);
    }, 200);
    const optionsContainer = document.getElementById("inventory-content");
    if (optionsContainer) {
      let focusedIndex = 0;
      let newIndex = 0;
      optionsContainer.childNodes.forEach((option, index) => {
        if (option.className.includes("active")) {
          focusedIndex = index;
        }
      });
      switch (action) {
        case "up":
          newIndex = focusedIndex > 0 ? focusedIndex - 1 : optionsContainer.childElementCount - 1;
          optionsContainer.childNodes.forEach((option, index) => {
            option.className = index === newIndex ? "active" : "";
          });
          scrollInventoryToFocusedItem();
          break;
        case "down":
          newIndex = focusedIndex < optionsContainer.childElementCount - 1 ? focusedIndex + 1 : 0;
          optionsContainer.childNodes.forEach((option, index) => {
            option.className = index === newIndex ? "active" : "";
          });
          scrollInventoryToFocusedItem();
          break;
      }
    }
  };

  // src/interactions/interactionFunctions.ts
  var interactionData;
  var isInteractionDelayActive = false;
  var isFallbackInteraction = false;
  var setInteractionData = (updatedInteractionData) => {
    interactionData = updatedInteractionData;
  };
  var setIsInteractionDelayActive = (isActive) => {
    isInteractionDelayActive = isActive;
  };
  var handleUIKeyPresses = () => {
    if (KEY_PRESSES.i && canActionHappen("toggle_inventory")) {
      interactionData = { type: "open_inventory" };
      handleInteraction();
    }
    if (KEY_PRESSES.p && canActionHappen("toggle_phone_menu")) {
      isInteractionDelayActive = true;
      setTimeout(() => {
        isInteractionDelayActive = false;
      }, 200);
      togglePhoneMenu(!isPhoneMenuOpen);
    }
    if (KEY_PRESSES.x && canActionHappen("toggle_options_menu")) {
      isInteractionDelayActive = true;
      setTimeout(() => {
        isInteractionDelayActive = false;
      }, 200);
      toggleMenu(!isMenuOpen);
    }
    if ((KEY_PRESSES.w || KEY_PRESSES.s) && canActionHappen("navigate_inventory")) {
      const action = KEY_PRESSES.w ? "up" : "down";
      handleInventoryNavigation(action);
    }
  };
  var handleActionKeyPresses = () => {
    const optionsContainer = document.getElementById("options-container");
    if (optionsContainer) {
      const isOptionsOpen2 = optionsContainer.style.display === "flex";
      const isActionAllowed = !isOptionsOpen2 && canActionHappen("interaction");
      if (KEY_PRESSES.f && isTyping()) {
        KEY_PRESSES.f = false;
        skipTyping();
        return;
      }
      if (KEY_PRESSES.f && isActionAllowed && !isInteractionDelayActive) {
        handleInteraction();
      }
      if ((KEY_PRESSES.w || KEY_PRESSES.s || KEY_PRESSES.f) && isOptionsOpen2 && !isInteractionDelayActive) {
        const action = KEY_PRESSES.w ? "up" : KEY_PRESSES.s ? "down" : "accept";
        handleOptionChoosing(action);
      }
    }
  };
  var handleUnknownInteraction = () => {
    const dialogContainer = document.getElementById("dialog-container");
    const dialogName = document.getElementById("dialog-name");
    const dialogText = document.getElementById("dialog-text");
    if (isConversationOpen) {
      setIsConversationOpen(false);
      isFallbackInteraction = false;
      if (dialogContainer) {
        dialogContainer.style.display = "none";
      }
    } else {
      setIsConversationOpen(true);
      isFallbackInteraction = true;
      if (dialogContainer && dialogName && dialogText) {
        dialogContainer.style.display = "flex";
        dialogName.innerHTML = "Sydney";
        dialogText.innerHTML = "I have no idea what this is. As in, the developer didn't account for this interaction so I have no idea what to say.";
      }
    }
  };
  var handleInteraction = () => {
    isInteractionDelayActive = true;
    if (!["talk", "greetings", "common", "farewells", "exclusive"].includes(interactionData.type)) {
      setTimeout(() => {
        isInteractionDelayActive = false;
      }, 500);
    }
    switch (interactionData.type) {
      case "shake":
        handleShake();
        break;
      case "pick":
        handlePick();
        break;
      case "read":
        handleRead();
        break;
      case "talk":
        handleTalk();
        break;
      case "open_inventory":
        handleOpenInventory();
        break;
      case "greetings":
      case "common":
      case "farewells":
      case "exclusive":
        handleDynamicConversation();
        break;
      default:
        handleUnknownInteraction();
        break;
    }
  };

  // src/interactions/conversationFunctions.ts
  var playerGender = "female";
  var DIALOGUE_VARIABLES = {
    playerName: "{{playerName}}",
    npcName: "{{npcName}}",
    catchphrase: "{{catchphrase}}"
  };
  var isConversationOpen = false;
  var ongoingConversationId;
  var setIsConversationOpen = (updatedIsConversationOpen) => {
    isConversationOpen = updatedIsConversationOpen;
  };
  var handleDynamicConversation = () => {
    const type = interactionData.type;
    let ongoingConversation;
    if (ongoingConversationId) {
      const conversationId = ongoingConversationId.split("-")[0];
      const conversations = globalConversations[type].find((c) => c.id === conversationId)?.conversation;
      ongoingConversation = getConversationById(conversations, ongoingConversationId);
    }
    if (ongoingConversationId && ongoingConversation) {
      continueConversation(type, ongoingConversationId.split("-")[0], ongoingConversation);
    } else if (ongoingConversationId && !ongoingConversation) {
      finishConversation(type);
    } else if (!ongoingConversationId) {
      const name = interactionData.name;
      const npcData = npcDetails.find((npc) => npc.name.toLowerCase() === name);
      if (npcData) {
        globalConversations[type] = globalConversations[type].sort((a, b) => a.lastExecutedIndex - b.lastExecutedIndex);
        let validConversations = globalConversations[type].filter(
          (c) => c.requires.map((r) => validateRequirement(r, npcData)).every((e) => !!e)
        );
        if (validConversations.length === 0) {
          validConversations = globalConversations[type].filter(
            (c) => c.requires.some((r) => r.condition === "personality" && validateRequirement(r, npcData))
          );
        }
        if (validConversations.length === 0) {
          validConversations = globalConversations[type];
        }
        if (validConversations.length === 0) {
          setIsInteractionDelayActive(false);
          return;
        }
        const samePriorityConversations = validConversations.filter(
          (c) => c.lastExecutedIndex === validConversations[validConversations.length - 1].lastExecutedIndex
        );
        const cInteraction = samePriorityConversations[Math.floor(Math.random() * samePriorityConversations.length)];
        globalConversations[type] = globalConversations[type].map(
          (c) => c.id === cInteraction.id ? { ...c, lastExecutedIndex: 0 } : { ...c, lastExecutedIndex: c.lastExecutedIndex + 1 }
        );
        drawNpcConversation(name);
        const cConversationId = cInteraction.currentConversation;
        const cConversation = getConversationById(cInteraction.conversation, cConversationId);
        continueConversation(type, cInteraction.id, cConversation);
      }
    }
  };
  var continueConversation = (type, interactionId, conversation) => {
    const dialogContainer = document.getElementById("dialog-container");
    const dialogName = document.getElementById("dialog-name");
    const dialogText = document.getElementById("dialog-text");
    const optionsContainer = document.getElementById("options-container");
    if (dialogContainer && dialogName && dialogText && optionsContainer) {
      isConversationOpen = true;
      dialogContainer.style.display = "flex";
      const npcData = npcDetails.find((npc) => npc.name.toLowerCase() === interactionData.name);
      if (npcData) {
        dialogName.innerHTML = replaceDialogueVariables(conversation.name, npcData);
        dialogText.innerHTML = "";
        showDialogLetterByLetter(dialogText, replaceDialogueVariables(conversation.text, npcData), 20);
        if (conversation.options) {
          showOptions(conversation);
        } else {
          optionsContainer.style.display = "none";
        }
        const currentIds = conversation.id.split("-");
        const nextId = parseInt(currentIds[currentIds.length - 1]) + 1;
        currentIds[currentIds.length - 1] = nextId.toString();
        ongoingConversationId = currentIds.join("-");
        globalConversations[type].find((c) => c.id === interactionId).currentConversation = ongoingConversationId;
      }
    }
  };
  var finishConversation = (type) => {
    const dialogContainer = document.getElementById("dialog-container");
    if (dialogContainer) {
      dialogContainer.style.display = "none";
    }
    isConversationOpen = false;
    const interactionId = ongoingConversationId.split("-")[0];
    globalConversations[type].find((c) => c.id === interactionId).currentConversation = `${interactionId}-0`;
    ongoingConversationId = "";
    eventsMap.find((e) => e.name === interactionData.name).type = "greetings";
    const npcIndex = npcsMap.findIndex((npc) => npc.name === interactionData.name);
    const newAnimation = npcsMap[npcIndex].animation.name.replace("talking", "idle");
    npcsMap[npcIndex].animation = ANIMATIONS[newAnimation];
    increaseNpcTimesSpokenToday(interactionData.name);
    setTimeout(() => {
      setIsInteractionDelayActive(false);
    }, 500);
  };
  var handleConversationOptionSelected = () => {
    let optionId = "", interactionId = "";
    const type = interactionData.type;
    const optionsContainer = document.getElementById("options-container");
    if (optionsContainer) {
      optionsContainer.childNodes.forEach((option) => {
        if (option.className.includes("option active")) {
          optionId = option.id;
          interactionId = optionId.split("-")[0];
        }
      });
    }
    const conversations = globalConversations[type].find((g) => g.id === interactionId).conversation;
    const optionData = getConversationById(conversations, optionId);
    if (optionData?.value === "talk") {
      const interactionId2 = ongoingConversationId.split("-")[0];
      globalConversations[type].find((c) => c.id === interactionId2).currentConversation = `${interactionId2}-0`;
      ongoingConversationId = "";
      const npcData = npcDetails.find((npc) => npc.name.toLowerCase() === interactionData.name);
      const matchingExclusive = npcData ? globalConversations.exclusive.filter((c) => c.requires.every((r) => validateRequirement(r, npcData))) : [];
      const nextType = matchingExclusive.length > 0 && Math.random() < 0.35 ? "exclusive" : "common";
      eventsMap.find((event) => event.name === interactionData.name).type = nextType;
      interactionData.type = nextType;
    } else if (optionData?.value === "leave") {
      const interactionId2 = ongoingConversationId.split("-")[0];
      globalConversations[type].find((c) => c.id === interactionId2).currentConversation = `${interactionId2}-0`;
      ongoingConversationId = "";
      eventsMap.find((event) => event.name === interactionData.name).type = "farewells";
      interactionData.type = "farewells";
    } else {
      ongoingConversationId = `${optionId}-0`;
    }
    handleInteraction();
  };

  // src/interactions/movementFunctions.ts
  var collisionData;
  var getEvent = (name) => {
    const fullCharacterHitbox = getFullCharacterHitbox(name);
    const direction = npcsMap.find((npc) => npc.name === name)?.animation.direction || 0 /* down */;
    const cHitbox = fullCharacterHitbox[direction];
    let isCollision = false;
    switch (direction) {
      case UP:
        getEventsMap().forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.xE >= e.xS && cHitbox.xS <= e.xE && cHitbox.yS - MOVEMENT_SPEED <= e.yE && cHitbox.yE - MOVEMENT_SPEED >= e.yS && !!e.type;
            if (isCollision) {
              setInteractionData(e);
            }
          }
        });
        break;
      case DOWN:
        getEventsMap().forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.xE >= e.xS && cHitbox.xS <= e.xE && cHitbox.yS + MOVEMENT_SPEED <= e.yE && cHitbox.yE + MOVEMENT_SPEED >= e.yS && !!e.type;
            if (isCollision) {
              setInteractionData(e);
            }
          }
        });
        break;
      case LEFT:
        getEventsMap().forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xS - MOVEMENT_SPEED <= e.xE && cHitbox.xE - MOVEMENT_SPEED >= e.xS && !!e.type;
            if (isCollision) {
              setInteractionData(e);
            }
          }
        });
        break;
      case RIGHT:
        getEventsMap().forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xE + MOVEMENT_SPEED >= e.xS && cHitbox.xS + MOVEMENT_SPEED <= e.xE && !!e.type;
            if (isCollision) {
              setInteractionData(e);
            }
          }
        });
        break;
    }
    return isCollision;
  };
  var getIsCollision = (deltaX, deltaY, direction, name) => {
    const fullHitbox = getFullCharacterHitbox(name);
    const cHitbox = fullHitbox[direction];
    let isCollision = false;
    let isInsideCanvas = false;
    const character = npcsMap.find((npc) => npc.name === name);
    if (character) {
      switch (direction) {
        case UP:
          getCollisionMap(character).forEach((e) => {
            if (!isCollision) {
              isCollision = cHitbox.xE > e.xS && cHitbox.xS < e.xE && cHitbox.yS + deltaY <= e.yE && cHitbox.yE + deltaY >= e.yS;
              collisionData = isCollision ? e : void 0;
            }
          });
          isInsideCanvas = character.yS + deltaY > 0;
          return character.isPlayer ? isCollision || !isInsideCanvas || collisionData?.name === character.name : isCollision;
        case DOWN:
          getCollisionMap(character).forEach((e) => {
            if (!isCollision) {
              isCollision = cHitbox.xE > e.xS && cHitbox.xS < e.xE && cHitbox.yS + deltaY <= e.yE && cHitbox.yE + deltaY >= e.yS;
              collisionData = isCollision ? e : void 0;
            }
          });
          isInsideCanvas = character.yE + deltaY < canvas1.height;
          return character.isPlayer ? isCollision || !isInsideCanvas || collisionData?.name === character.name : isCollision;
        case LEFT:
          getCollisionMap(character).forEach((e) => {
            if (!isCollision) {
              isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xS + deltaX <= e.xE && cHitbox.xS + deltaX >= e.xS;
              collisionData = isCollision ? e : void 0;
            }
          });
          isInsideCanvas = character.xS + deltaX > 0;
          return character.isPlayer ? isCollision || !isInsideCanvas || collisionData?.name === character.name : isCollision;
        case RIGHT:
          getCollisionMap(character).forEach((e) => {
            if (!isCollision) {
              isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xE + deltaX >= e.xS && cHitbox.xE + deltaX <= e.xE;
              collisionData = isCollision ? e : void 0;
            }
          });
          isInsideCanvas = character.xE + deltaX < canvas1.width;
          return character.isPlayer ? isCollision || !isInsideCanvas || collisionData?.name === character.name : isCollision;
      }
    }
  };
  var moveNpc = (deltaX, deltaY, direction, npcName) => {
    let animationPrefix = "walking";
    const npcImageIndex = RAW_NPCS_MAP.findIndex((npc) => npc.name === npcName);
    const npcCollisionIndex = RAW_COLLISIONS_MAP.findIndex((npc) => npc.name === npcName);
    const npcEventIndex = eventsMap.findIndex((npc) => npc.name === npcName);
    const playerData = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    if (playerData) {
      const isPlayerCollision = getIsCollision(deltaX, deltaY, UP, playerData.name) && direction === DOWN || getIsCollision(deltaX, deltaY, DOWN, playerData.name) && direction === UP || getIsCollision(deltaX, deltaY, LEFT, playerData.name) && direction === RIGHT || getIsCollision(deltaX, deltaY, RIGHT, playerData.name) && direction === LEFT;
      switch (direction) {
        case UP:
        case DOWN:
          if (!getIsCollision(deltaX, deltaY, direction, npcName) && !isPlayerCollision) {
            RAW_NPCS_MAP[npcImageIndex].y += deltaY;
            RAW_COLLISIONS_MAP[npcCollisionIndex].y += deltaY;
            eventsMap[npcEventIndex].yS += deltaY;
            eventsMap[npcEventIndex].yE += deltaY;
            animationPrefix = "walking";
          } else {
            animationPrefix = "idle";
          }
          break;
        case LEFT:
        case RIGHT:
          if (!getIsCollision(deltaX, deltaY, direction, npcName) && !isPlayerCollision) {
            RAW_NPCS_MAP[npcImageIndex].x += deltaX;
            RAW_COLLISIONS_MAP[npcCollisionIndex].x += deltaX;
            eventsMap[npcEventIndex].xS += deltaX;
            eventsMap[npcEventIndex].xE += deltaX;
            animationPrefix = "walking";
          } else {
            animationPrefix = "idle";
          }
          break;
      }
      const newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes(animationPrefix) && ANIMATIONS[key].direction === direction) || "idleDown";
      const currentAnimation = npcsMap.find((npc) => npc.name === npcName)?.animation.name;
      if (newAnimation !== currentAnimation) {
        npcsMap.find((npc) => npc.name === npcName).animation = ANIMATIONS[newAnimation];
      }
    }
  };
  var movePlayer = (deltaX, deltaY, direction) => {
    const playerData = RAW_NPCS_MAP.find((npc) => npc.isPlayer);
    const playerIndex = RAW_NPCS_MAP.findIndex((npc) => npc.isPlayer);
    const playerSize = IMAGE_SIZES[playerData?.type || "koalas" /* koalas */];
    if (playerData && RAW_NPCS_MAP[playerIndex].yReal !== void 0 && RAW_NPCS_MAP[playerIndex].xReal !== void 0) {
      switch (direction) {
        case UP:
        case DOWN:
          if (!getIsCollision(deltaX, deltaY, direction, playerData.name)) {
            RAW_NPCS_MAP[playerIndex].yReal += deltaY;
            if (RAW_NPCS_MAP[playerIndex].yReal < renderDistanceY - playerSize.height / 2 || RAW_NPCS_MAP[playerIndex].yReal + playerSize.height > mapHeight - renderDistanceY) {
              RAW_NPCS_MAP[playerIndex].y += deltaY;
            } else {
              RAW_NPCS_MAP[playerIndex].y = canvas1.height / 2 - playerSize.height / 2;
            }
          }
          break;
        case LEFT:
        case RIGHT:
          if (!getIsCollision(deltaX, deltaY, direction, playerData.name)) {
            RAW_NPCS_MAP[playerIndex].xReal += deltaX;
            if (RAW_NPCS_MAP[playerIndex].xReal < renderDistanceX - playerSize.width / 2 || RAW_NPCS_MAP[playerIndex].xReal + playerSize.width > mapWidth - renderDistanceX) {
              RAW_NPCS_MAP[playerIndex].x += deltaX;
            } else {
              RAW_NPCS_MAP[playerIndex].x = canvas1.width / 2 - playerSize.width / 2;
            }
          }
          break;
      }
    }
  };
  var handleNpcsMovements = () => {
    setNpcsMap(npcsMap.map((npc) => {
      const { name, movementData, xS: currentX, yS: currentY } = npc;
      if (movementData) {
        const { type, currentIndex, loop = [] } = movementData;
        if (type === "loop") {
          const { x: finalX, y: finalY } = loop[currentIndex];
          if (currentX === finalX && currentY === finalY && npc.movementData) {
            npc.movementData.currentIndex = currentIndex === loop.length - 1 ? 0 : currentIndex + 1;
          } else {
            const deltaX = currentX === finalX ? 0 : currentX < finalX ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            const deltaY = currentY === finalY ? 0 : currentY < finalY ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            const direction = currentX !== finalX ? deltaX > 0 ? RIGHT : LEFT : deltaY > 0 ? DOWN : UP;
            moveNpc(deltaX, deltaY, direction, npc.name);
          }
        } else if (type === "predictiveLoop") {
          const { x: finalX, y: finalY } = loop[currentIndex];
          if (Math.abs(currentX - finalX) <= MOVEMENT_SPEED && Math.abs(currentY - finalY) <= MOVEMENT_SPEED && npc.movementData) {
            npc.movementData.currentIndex = currentIndex === loop.length - 1 ? 0 : currentIndex + 1;
          } else {
            const xCollisionDistance = getCollisionDistance(currentX, finalX, "horizontal", name);
            const yCollisionDistance = getCollisionDistance(currentY, finalY, "vertical", name);
            let generalDirection;
            if (xCollisionDistance === void 0 && currentX !== finalX) {
              generalDirection = "horizontal";
            } else if (yCollisionDistance === void 0 && currentY !== finalY) {
              generalDirection = "vertical";
            } else if (yCollisionDistance !== void 0 && yCollisionDistance <= 2 && loop.length < 15) {
              return {
                ...npc,
                movementData: {
                  ...movementData,
                  loop: [
                    {
                      x: finalX - currentX > 0 ? currentX + COLLISION_SIZES.tree.width + COLLISION_SIZES.cat_character.width : currentX - COLLISION_SIZES.tree.width,
                      y: finalY
                    },
                    ...movementData?.loop || []
                  ]
                }
              };
            } else if (xCollisionDistance !== void 0 && xCollisionDistance <= 2 && loop.length < 15) {
              return {
                ...npc,
                movementData: {
                  ...movementData,
                  loop: [
                    {
                      y: finalY - currentY > 0 ? currentY + COLLISION_SIZES.tree.width + COLLISION_SIZES.cat_character.width : currentY - COLLISION_SIZES.tree.width,
                      x: finalX
                    },
                    ...movementData?.loop || []
                  ]
                }
              };
            } else if (xCollisionDistance !== void 0 && yCollisionDistance !== void 0) {
              generalDirection = xCollisionDistance >= yCollisionDistance ? "horizontal" : "vertical";
            }
            let deltaX = 0;
            let deltaY = 0;
            let direction = UP;
            if (generalDirection === "horizontal") {
              direction = currentX < finalX ? RIGHT : LEFT;
              deltaX = currentX < finalX ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            } else {
              direction = currentY < finalY ? DOWN : UP;
              deltaY = currentY < finalY ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            }
            moveNpc(deltaX, deltaY, direction, npc.name);
          }
        } else if (type === "collisionLoop") {
          const { x: finalX, y: finalY } = loop[currentIndex];
          if (currentX === finalX && currentY === finalY && npc.movementData) {
            npc.movementData.currentIndex = currentIndex === loop.length - 1 ? 0 : currentIndex + 1;
          } else {
            const xDistance = finalX - currentX;
            const yDistance = finalY - currentY;
            const movementAxis = Math.abs(xDistance) > Math.abs(yDistance) ? "horizontal" : "vertical";
            if (movementAxis === "horizontal") {
              const direction = xDistance > 0 ? RIGHT : LEFT;
              const delta = xDistance > 0 ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
              moveNpc(delta, 0, direction, npc.name);
            } else {
              const direction = yDistance > 0 ? DOWN : UP;
              const delta = yDistance > 0 ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
              moveNpc(0, delta, direction, npc.name);
            }
          }
        }
      }
      return npc;
    }));
  };
  var getCollisionDistance = (currentC, finalC, direction, name) => {
    const list = [];
    let collisionDistance;
    if (currentC < finalC) {
      for (let i = currentC; i <= finalC; i++) {
        list.push(i);
      }
    } else {
      for (let i = finalC; i <= currentC; i++) {
        list.push(i);
      }
    }
    if (direction === "horizontal") {
      const movementDirection = currentC < finalC ? RIGHT : LEFT;
      list.forEach((_, index) => {
        const delta = currentC < finalC ? index : -index;
        if (!collisionDistance && getIsCollision(delta, 0, movementDirection, name)) {
          collisionDistance = currentC < finalC ? list[index] - currentC : currentC - list[index];
        }
      });
    } else {
      const movementDirection = currentC < finalC ? DOWN : UP;
      list.forEach((_, index) => {
        const delta = currentC < finalC ? index : -index;
        if (!collisionDistance && getIsCollision(0, delta, movementDirection, name)) {
          collisionDistance = currentC < finalC ? list[index] - currentC : currentC - list[index];
        }
      });
    }
    return collisionDistance;
  };
  var handleMovementKeyPresses = () => {
    const playerIndex = npcsMap.findIndex((image) => image.isPlayer);
    const currentAnimation = npcsMap[playerIndex].animation.name;
    let newAnimation = "idleDown";
    if (!isConversationOpen && !isInventoryOpen && !isMenuOpen && !isPhoneMenuOpen && !isPhoneServiceOpen && !isSplashScreenOpen) {
      if (KEY_PRESSES.w || KEY_PRESSES.s || KEY_PRESSES.a || KEY_PRESSES.d) {
        if (KEY_PRESSES.w) {
          movePlayer(0, -MOVEMENT_SPEED, UP);
          newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes("walking") && ANIMATIONS[key].direction === UP) || "idleDown";
        } else if (KEY_PRESSES.s) {
          movePlayer(0, MOVEMENT_SPEED, DOWN);
          newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes("walking") && ANIMATIONS[key].direction === DOWN) || "idleDown";
        }
        if (KEY_PRESSES.a) {
          movePlayer(-MOVEMENT_SPEED, 0, LEFT);
          newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes("walking") && ANIMATIONS[key].direction === LEFT) || "idleDown";
        } else if (KEY_PRESSES.d) {
          movePlayer(MOVEMENT_SPEED, 0, RIGHT);
          newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes("walking") && ANIMATIONS[key].direction === RIGHT) || "idleDown";
        }
      } else {
        const currentDirection = npcsMap.find((npc) => npc.isPlayer)?.animation.direction;
        newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes("idle") && ANIMATIONS[key].direction === currentDirection) || "idleDown";
      }
      if (currentAnimation !== newAnimation) {
        npcsMap.find((npc) => npc.isPlayer).animation = ANIMATIONS[newAnimation];
      }
    }
  };
  var getOppositePlayerDirection = () => {
    const direction = npcsMap.find((npc) => npc.isPlayer)?.animation.direction;
    switch (direction) {
      case DOWN:
        return UP;
      case UP:
        return DOWN;
      case LEFT:
        return RIGHT;
      case RIGHT:
        return LEFT;
    }
  };
  return __toCommonJS(index_exports);
})();
//# sourceMappingURL=animal-crossing.js.map
