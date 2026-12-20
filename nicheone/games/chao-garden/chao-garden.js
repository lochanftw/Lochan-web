"use strict";
var ChaoGarden = (() => {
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

  var index_exports = {};
  __export(index_exports, {
    AnimationCompletions: () => AnimationCompletions,
    AnimationPrefixes: () => AnimationPrefixes,
    CHAO_INTERACTION_EFFECTS: () => CHAO_INTERACTION_EFFECTS,
    COLLISION_SIZES: () => COLLISION_SIZES,
    COMPATIBLE_VERSIONS: () => COMPATIBLE_VERSIONS,
    CURRENT_VERSION: () => CURRENT_VERSION,
    ChaoAges: () => ChaoAges,
    ChaoTypes: () => ChaoTypes,
    DEFAULT_TRACK_ID: () => DEFAULT_TRACK_ID,
    Directions: () => Directions,
    FRAME_LIMIT: () => FRAME_LIMIT,
    GAME_SPRITES: () => GAME_SPRITES,
    IMAGE_SIZES: () => IMAGE_SIZES,
    ItemTypes: () => ItemTypes,
    KEY_PRESSES: () => KEY_PRESSES,
    MAP_HEIGHT: () => MAP_HEIGHT,
    MAP_WIDTH: () => MAP_WIDTH,
    MAX_STAT_LEVEL: () => MAX_STAT_LEVEL,
    MAX_STAT_POINTS: () => MAX_STAT_POINTS,
    MIN_STAT_LEVEL: () => MIN_STAT_LEVEL,
    MIN_STAT_POINTS: () => MIN_STAT_POINTS,
    MOVEMENT_SPEED: () => MOVEMENT_SPEED,
    MUSIC: () => MUSIC,
    MovementTypes: () => MovementTypes,
    RAW_BACKGROUND_MAP: () => RAW_BACKGROUND_MAP,
    RAW_CHAO_MAP: () => RAW_CHAO_MAP,
    RAW_COLLISIONS_MAP: () => RAW_COLLISIONS_MAP,
    RAW_IMAGES_MAP: () => RAW_IMAGES_MAP,
    RAW_ITEMS_MAP: () => RAW_ITEMS_MAP,
    RENDER_DISTANCE_X: () => RENDER_DISTANCE_X,
    RENDER_DISTANCE_Y: () => RENDER_DISTANCE_Y,
    SAVED_GAME_KEY: () => SAVED_GAME_KEY,
    addItem: () => addItem,
    backgroundMap: () => backgroundMap,
    backgroundMapParser: () => backgroundMapParser,
    bellyInterval: () => bellyInterval,
    canvas0: () => canvas0,
    canvas1: () => canvas1,
    chaoMap: () => chaoMap,
    chaoMapParser: () => chaoMapParser,
    closeMinigameMenu: () => closeMinigameMenu,
    closeNameModal: () => closeNameModal,
    collisionsMapParser: () => collisionsMapParser,
    confirmNameModal: () => confirmNameModal,
    ctx0: () => ctx0,
    ctx1: () => ctx1,
    decreaseBellyOvertime: () => decreaseBellyOvertime,
    decreaseMoodOvertime: () => decreaseMoodOvertime,
    drawElement: () => drawElement,
    drawGameElements: () => drawGameElements,
    exportSave: () => exportSave,
    frameCount: () => frameCount,
    gameData: () => gameData,
    gameLoop: () => gameLoop,
    getBackgroundMap: () => getBackgroundMap,
    getChaoMap: () => getChaoMap,
    getCollisionMap: () => getCollisionMap,
    getForegroundMap: () => getForegroundMap,
    getFullCharacterHitbox: () => getFullCharacterHitbox,
    getInteractedItemPostion: () => getInteractedItemPostion,
    getItemsMap: () => getItemsMap,
    getOrderedElements: () => getOrderedElements,
    handleChaoInteraction: () => handleChaoInteraction,
    handleChaoMovements: () => handleChaoMovements,
    hoverChao: () => hoverChao,
    imagesMapParser: () => imagesMapParser,
    importSave: () => importSave,
    increaseRingsOnDailyLogin: () => increaseRingsOnDailyLogin,
    increaseRingsOvertime: () => increaseRingsOvertime,
    initGame: () => initGame,
    isSplashScreenOpen: () => isSplashScreenOpen,
    itemsMap: () => itemsMap,
    itemsMapParser: () => itemsMapParser,
    loadGame: () => loadGame,
    loadGameElements: () => loadGameElements,
    markForRemoval: () => markForRemoval,
    moodInterval: () => moodInterval,
    onCanvasMouseDown: () => onCanvasMouseDown,
    onCanvasMouseUp: () => onCanvasMouseUp,
    openMinigameMenu: () => openMinigameMenu,
    openRenameModal: () => openRenameModal,
    pauseChao: () => pauseChao,
    petChao: () => petChao,
    setVirtualKey: () => setVirtualKey,
    triggerPetChao: () => triggerPetChao,
    playMusic: () => playMusic,
    playRpsRound: () => playRpsRound,
    preloadShop: () => preloadShop,
    preloadStats: () => preloadStats,
    releaseChao: () => releaseChao,
    resetSave: () => resetSave,
    saveGame: () => saveGame,
    setChaoMap: () => setChaoMap,
    setForegroundMap: () => setForegroundMap,
    setFrameCount: () => setFrameCount,
    setItemsMap: () => setItemsMap,
    showMinigameSelect: () => showMinigameSelect,
    showRings: () => showRings,
    startMemoryGame: () => startMemoryGame,
    startRpsGame: () => startRpsGame,
    toggleAudio: () => toggleAudio,
    toggleHelpModal: () => toggleHelpModal,
    toggleShop: () => toggleShop,
    toggleStats: () => toggleStats,
    updateStatBar: () => updateStatBar,
    updateStatLevel: () => updateStatLevel,
    uuidv4: () => uuidv4
  });

  // Enums
  var MovementTypes = {
    loop: "loop",
    predictiveLoop: "predictiveLoop"
  };
  var Directions = {
    down: 0,
    up: 1,
    left: 2,
    right: 3
  };
  var ChaoAges = {
    child: "child",
    adult: "adult"
  };
  var ChaoTypes = {
    amethyst: "amethyst",
    aquamarine: "aquamarine",
    emerald: "emerald",
    garnet: "garnet",
    gold: "gold",
    normal: "normal",
    onyx: "onyx",
    peridot: "peridot",
    ruby: "ruby",
    sapphire: "sapphire",
    silver: "silver",
    topaz: "topaz"
  };
  var CHAO_FILTERS = {
    normal: "none",
    gold: "sepia(1) saturate(3) hue-rotate(5deg) brightness(1.05)",
    silver: "grayscale(1) brightness(1.18)",
    ruby: "hue-rotate(140deg) saturate(1.8)",
    sapphire: "hue-rotate(20deg) saturate(1.8)",
    emerald: "hue-rotate(270deg) saturate(1.6)",
    amethyst: "hue-rotate(70deg) saturate(1.7)",
    aquamarine: "hue-rotate(330deg) saturate(1.4) brightness(1.05)",
    garnet: "hue-rotate(135deg) saturate(1.4) brightness(0.9)",
    onyx: "grayscale(1) brightness(0.55) contrast(1.25)",
    peridot: "hue-rotate(235deg) saturate(1.5) brightness(1.05)",
    topaz: "sepia(0.8) saturate(2.5) hue-rotate(355deg)"
  };
  var AnimationPrefixes = {
    walking: "walking",
    idle: "idle",
    eating: "eating",
    napping: "napping"
  };
  var AnimationCompletions = {
    walk: "walk",
    disappear: "disappear"
  };
  var ItemTypes = {
    fruit: "fruit",
    instrument: "instrument",
    duck: "duck",
    tv: "tv",
    egg: "egg"
  };

  // Game State
  var DEFAULT_CHAO_STATS = {
    mood: { name: "Mood", points: 5, color: "blue" },
    belly: { name: "Belly", points: 5, color: "blue" },
    swim: { name: "Swim", level: 0, points: 0, color: "orange" },
    fly: { name: "Fly", level: 0, points: 0, color: "orange" },
    run: { name: "Run", level: 0, points: 0, color: "orange" },
    power: { name: "Power", level: 0, points: 0, color: "orange" },
    stamina: { name: "Stamina", level: 0, points: 0, color: "orange" }
  };
  var createDefaultGameData = () => ({
    chao: [
      {
        id: "1",
        name: "Cheese",
        age: "child",
        type: "normal",
        stats: structuredClone(DEFAULT_CHAO_STATS)
      }
    ],
    rings: 1000,
    lastLoginDate: "2025-08-16",
    trackPlayingId: DEFAULT_TRACK_ID,
    ownedToys: [],
    placedItems: [],
    weeds: [],
    isAudioActive: true
  });
  var DEFAULT_GAME_DATA = createDefaultGameData();
  var SAVED_GAME_KEY = "chao-garden-data";
  var gameData;
  var loadGame = () => {
    const rawGameData = localStorage.getItem(SAVED_GAME_KEY);
    const base = createDefaultGameData();
    if (rawGameData) {
      const parsed = JSON.parse(rawGameData);
      gameData = {
        ...base,
        ...parsed,
        chao: Array.isArray(parsed.chao) && parsed.chao.length ? parsed.chao : base.chao,
        ownedToys: Array.isArray(parsed.ownedToys) ? parsed.ownedToys : [],
        placedItems: Array.isArray(parsed.placedItems) ? parsed.placedItems : [],
        weeds: Array.isArray(parsed.weeds) ? parsed.weeds : [],
        isAudioActive: parsed.isAudioActive !== undefined ? Boolean(parsed.isAudioActive) : true
      };
    } else {
      gameData = base;
    }
  };
  var saveGame = () => {
    localStorage.setItem(SAVED_GAME_KEY, JSON.stringify(gameData));
  };

  // Maps & Sizes
  var IMAGE_SIZES = {
    tile: { width: 32, height: 32 },
    bushes: { width: 208, height: 98 },
    lake: { width: 273, height: 139 },
    dirt_patch: { width: 162, height: 120 },
    chao: { width: 50, height: 62 },
    fruit: { width: 34, height: 34 },
    instrument: { width: 34, height: 34 },
    duck: { width: 34, height: 34 },
    tv: { width: 34, height: 34 },
    egg: { width: 34, height: 34 }
  };
  var RAW_IMAGES_MAP = [
    { id: "bushes", name: "bushes", type: "bushes", x: 0, y: 16, animation: "none" },
    { id: "dirt_patch", name: "dirt_patch", type: "dirt_patch", x: 350, y: 0, animation: "none" },
    { id: "lake", name: "lake", type: "lake", x: 0, y: 165, animation: "none" }
  ];
  var imagesMap = [];
  var imagesMapParser = () => {
    imagesMap = RAW_IMAGES_MAP.map((image) => {
      const { id, name, type, x, y, animation } = image;
      return {
        id,
        name,
        type,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: ANIMATIONS[animation]
      };
    });
  };
  var getForegroundMap = () => imagesMap;
  var setForegroundMap = (updatedImagesMap) => {
    imagesMap = updatedImagesMap;
  };

  // Constants
  var COMPATIBLE_VERSIONS = ["0.1.0", "0.2.0"];
  var CURRENT_VERSION = "0.2.0";
  var GAME_SPRITES = {
    grass: new Image(),
    bushes: new Image(),
    dirt_patch: new Image(),
    lake: new Image(),
    chao_normal: new Image(),
    fruit_orange: new Image(),
    fruit_blue: new Image(),
    fruit_pink: new Image(),
    fruit_green: new Image(),
    fruit_purple: new Image(),
    fruit_yellow: new Image(),
    fruit_red: new Image(),
    toy_duck: new Image(),
    toy_instrument: new Image(),
    toy_tv: new Image(),
    egg_amethyst: new Image(),
    egg_aquamarine: new Image(),
    egg_emerald: new Image(),
    egg_garnet: new Image(),
    egg_gold: new Image(),
    egg_normal: new Image(),
    egg_onyx: new Image(),
    egg_peridot: new Image(),
    egg_ruby: new Image(),
    egg_sapphire: new Image(),
    egg_silver: new Image(),
    egg_topaz: new Image()
  };
  var MAP_HEIGHT = 320;
  var MAP_WIDTH = 512;
  var RENDER_DISTANCE_X = IMAGE_SIZES["tile"].width * 8;
  var RENDER_DISTANCE_Y = IMAGE_SIZES["tile"].height * 5;
  var KEY_PRESSES = {};
  var isSplashScreenOpen = true;

  // Audio SFX (Web Audio retro synth)
  var audioCtx;
  var playSfx = (kind) => {
    if (!gameData?.isAudioActive) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, dur, delay = 0, type = "square", vol = 0.06) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(vol, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur);
      };
      if (kind === "pet") { tone(523, 0.08, 0); tone(659, 0.1, 0.08); }
      else if (kind === "eat") { tone(330, 0.06, 0); tone(440, 0.06, 0.08); tone(523, 0.08, 0.16); }
      else if (kind === "buy") { tone(660, 0.07, 0); tone(880, 0.12, 0.07); }
      else if (kind === "coin" || kind === "weed") { tone(988, 0.06, 0); tone(1319, 0.14, 0.06); }
      else if (kind === "toy") { tone(523, 0.08, 0, "triangle"); tone(659, 0.08, 0.09, "triangle"); tone(784, 0.12, 0.18, "triangle"); }
      else if (kind === "hatch" || kind === "win") { tone(523, 0.08, 0); tone(659, 0.08, 0.09); tone(784, 0.08, 0.18); tone(1046, 0.18, 0.27); }
      else if (kind === "lose") { tone(330, 0.12, 0, "sawtooth", 0.04); tone(247, 0.2, 0.12, "sawtooth", 0.04); }
    } catch {}
  };

  // Runtime flags & UI state
  var canvas0;
  var canvas1;
  var ctx0;
  var ctx1;
  var isMinigameOpen = false;
  var isModalOpen = false;
  var toastTimeout;
  var dialogueTimeout;
  var dragState = null;
  var chaoPauseUntil = 0;
  var walkTarget = null;
  var particles = [];
  var pendingHatchItemId = null;

  var spawnParticles = (cx, cy, symbol = "♥", color = "#FF4D8D", count = 5) => {
    for (let i = 0; i < count; i++) {
      particles.push({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy - Math.random() * 10,
        vy: -0.7 - Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.5,
        life: 1,
        symbol,
        color
      });
    }
  };

  var getCanvasCoords = (e) => {
    if (!canvas1 || typeof canvas1.getBoundingClientRect !== "function") {
      return { x: e.offsetX || 0, y: e.offsetY || 0 };
    }
    // Pointer offsets stay in local CSS pixels even on pre-128 Android zoom.
    if (e.target === canvas1 && canvas1.clientWidth && canvas1.clientHeight) {
      return { x: e.offsetX * canvas1.width / canvas1.clientWidth, y: e.offsetY * canvas1.height / canvas1.clientHeight };
    }
    const rect = canvas1.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: e.offsetX || 0, y: e.offsetY || 0 };
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas1.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas1.height
    };
  };
  var weedInterval;
  var behaviorInterval;
  var statBarIntervals = {};

  var showToast = (msg) => {
    const el = document.getElementById("chao-toast");
    if (!el) return;
    el.innerText = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.add("hidden"), 2600);
  };

  var showChaoBubble = (msg) => {
    const el = document.getElementById("chao-dialogue-bubble");
    const chao = chaoMap[0];
    if (!el || !chao) return;
    el.innerText = msg;
    el.style.left = `${Math.max(12, Math.min(390, chao.xS - 10))}px`;
    el.style.top = `${Math.max(16, chao.yS - 32)}px`;
    el.classList.remove("hidden");
    clearTimeout(dialogueTimeout);
    dialogueTimeout = setTimeout(() => el.classList.add("hidden"), 2200);
  };

  var initGame = () => {
    const NAV_KEYS = new Set(["arrowup", "arrowdown", "arrowleft", "arrowright", " "]);
    const keyDownListener = (event) => {
      const k = event.key?.toLowerCase();
      if (!k) return;
      const started = document.getElementById("splash-screen")?.style.display === "none";
      if (started && !isMinigameOpen && !isModalOpen && NAV_KEYS.has(k) && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault();
      }
      KEY_PRESSES[k] = true;
      if (started && !isMinigameOpen && !isModalOpen && (k === " " || k === "e") && document.activeElement?.tagName !== "INPUT") {
        triggerPetChao();
      }
    };
    window.addEventListener("keydown", keyDownListener);
    const keyUpListener = (event) => {
      const k = event.key?.toLowerCase();
      if (k) KEY_PRESSES[k] = false;
    };
    window.addEventListener("keyup", keyUpListener);
    const version = localStorage.getItem("cg-version");
    if (!version || !COMPATIBLE_VERSIONS.includes(version)) {
      localStorage.removeItem(SAVED_GAME_KEY);
    }
    localStorage.setItem("cg-version", CURRENT_VERSION);
    loadGame();
    syncAudioButton();
    preloadShop();
    preloadStats();
    increaseRingsOnDailyLogin();
    increaseRingsOvertime();
    decreaseMoodOvertime();
    decreaseBellyOvertime();
    startWeedSpawner();
    startChaoBehaviors();
    canvas0 = document.getElementById("canvas-0");
    canvas1 = document.getElementById("canvas-1");
    canvas1.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      canvas1.setPointerCapture(event.pointerId);
      onCanvasMouseDown(event);
    });
    canvas1.addEventListener("pointermove", event => {
      if (event.isPrimary) hoverChao(event);
    });
    canvas1.addEventListener("pointerup", event => {
      if (event.isPrimary) onCanvasMouseUp(event);
    });
    canvas1.addEventListener("lostpointercapture", event => {
      if (!event.isPrimary || !dragState) return;
      dragState.item.x = dragState.origX;
      dragState.item.y = dragState.origY;
      dragState = null;
    });
    ctx0 = canvas0.getContext("2d");
    ctx1 = canvas1.getContext("2d");
    ctx0.imageSmoothingEnabled = false;
    ctx1.imageSmoothingEnabled = false;
    loadGameElements();
  };

  // Chao Map
  var RAW_CHAO_MAP = [
    {
      id: "chao_normal",
      name: "chao_normal",
      type: "chao",
      x: 256,
      y: 160,
      animation: "walkingDown",
      movementType: "loop",
      movementLoop: [{ x: 256, y: 80 }, { x: 256, y: 140 }, { x: 350, y: 180 }, { x: 290, y: 230 }, { x: 250, y: 150 }]
    }
  ];
  var chaoMap = [];
  var chaoMapParser = (isInit) => {
    chaoMap = RAW_CHAO_MAP.map((chao) => {
      const { id, name, type, x, y, animation, movementType = "loop", movementLoop = [] } = chao;
      const existing = chaoMap.find((c) => c.id === id) || chaoMap[0];
      const shouldInit = isInit || !existing;
      return {
        id,
        name,
        type,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: shouldInit ? ANIMATIONS[animation] : existing.animation || ANIMATIONS["none"],
        movementData: shouldInit ? { type: movementType, currentIndex: 0, loop: movementLoop, isPaused: false } : existing.movementData
      };
    });
  };
  var getChaoMap = () => {
    chaoMapParser(false);
    return chaoMap;
  };
  var setChaoMap = (updatedChaoMap) => {
    chaoMap = updatedChaoMap;
  };

  // Collisions
  var COLLISION_SIZES = {
    chao: { width: 50, height: 52 },
    lake: { width: 200, height: 139 }
  };
  var RAW_COLLISIONS_MAP = [
    { id: "lake", name: "lake", type: "lake", x: 0, y: 165 },
    { id: "chao_normal", name: "chao_normal", type: "chao", x: 256, y: 160 }
  ];
  var collisionsMap = [];
  var collisionsMapParser = () => {
    collisionsMap = RAW_COLLISIONS_MAP.map((collision) => {
      const { id, name, type, x, y } = collision;
      return {
        id,
        name,
        type,
        xS: x,
        xE: x + COLLISION_SIZES[type].width,
        yS: y,
        yE: y + COLLISION_SIZES[type].height
      };
    });
  };
  var getCollisionMap = (chao) => {
    collisionsMapParser();
    return collisionsMap.filter((c) => c.name !== chao.name);
  };

  // Items Map (transient eating animations)
  var RAW_ITEMS_MAP = [];
  var itemsMap = [];
  var itemsMapParser = () => {
    itemsMap = RAW_ITEMS_MAP.map((image) => {
      const { id, name, type, x, y, animation } = image;
      return {
        id,
        name,
        type,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: ANIMATIONS[animation]
      };
    });
  };
  var getItemsMap = () => itemsMap;
  var setItemsMap = (updatedItemsMap) => {
    itemsMap = updatedItemsMap.filter((item) => item.animation.name !== "removed");
  };
  var addItem = (name, type) => {
    const { x, y } = getInteractedItemPostion();
    const id = uuidv4();
    RAW_ITEMS_MAP.push({ id, name, type, x, y, animation: "fruitBeingEaten" });
    itemsMapParser();
  };
  var getInteractedItemPostion = (scale = 1) => {
    const { animation, xS, xE, yS } = chaoMap[0];
    const { width, height } = IMAGE_SIZES["fruit"];
    const xOffset = (1 - scale) * width;
    const yOffset = (1 - scale) * height;
    const isLeft = animation.direction === 2 || animation.direction === 0;
    const x = isLeft ? xS - width + 20 + xOffset : xE - 18;
    const y = yS + 20 + yOffset;
    return { x, y };
  };
  var markForRemoval = (id) => {
    const idx = RAW_ITEMS_MAP.findIndex((item) => item.id === id);
    if (idx >= 0) RAW_ITEMS_MAP.splice(idx, 1);
    const item = itemsMap.find((item) => item.id === id);
    if (item) item.animation.name = "removed";
  };

  // Background Map
  var RAW_BACKGROUND_MAP = [];
  var backgroundMap = [];
  var backgroundMapParser = () => {
    RAW_BACKGROUND_MAP = [];
    [...Array(20).keys()].forEach((y) => {
      RAW_BACKGROUND_MAP.push([]);
      [...Array(32).keys()].forEach(() => {
        RAW_BACKGROUND_MAP[y].push("grass");
      });
    });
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
    ).flat(1);
  };
  var getBackgroundMap = () => backgroundMap;

  // Movement & Collisions
  var getIsCollision = (deltaX, deltaY, direction, id) => {
    const fullHitbox = getFullCharacterHitbox(id);
    const cHitbox = fullHitbox[direction];
    let isCollision = false;
    let isInsideCanvas = false;
    const character = chaoMap.find((chao) => chao.id === id) || chaoMap[0];
    switch (direction) {
      case 1:
        getCollisionMap(character).forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.xE > e.xS && cHitbox.xS < e.xE && cHitbox.yS + deltaY <= e.yE && cHitbox.yE + deltaY >= e.yS;
          }
        });
        isInsideCanvas = character.yS + deltaY > 24;
        return !isInsideCanvas || isCollision;
      case 0:
        getCollisionMap(character).forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.xE > e.xS && cHitbox.xS < e.xE && cHitbox.yS + deltaY <= e.yE && cHitbox.yE + deltaY >= e.yS;
          }
        });
        isInsideCanvas = character.yE + deltaY < canvas1.height - 8;
        return !isInsideCanvas || isCollision;
      case 2:
        getCollisionMap(character).forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xS + deltaX <= e.xE && cHitbox.xS + deltaX >= e.xS;
          }
        });
        isInsideCanvas = character.xS + deltaX > 8;
        return !isInsideCanvas || isCollision;
      case 3:
        getCollisionMap(character).forEach((e) => {
          if (!isCollision) {
            isCollision = cHitbox.yE > e.yS && cHitbox.yS < e.yE && cHitbox.xE + deltaX >= e.xS && cHitbox.xE + deltaX <= e.xE;
          }
        });
        isInsideCanvas = character.xE + deltaX < canvas1.width - 8;
        return !isInsideCanvas || isCollision;
    }
  };
  var getCollisionDistance = (currentC, finalC, direction, id) => {
    const list = [];
    let collisionDistance = 0;
    if (currentC < finalC) {
      for (let i = currentC; i <= finalC; i++) list.push(i);
    } else {
      for (let i = finalC; i <= currentC; i++) list.push(i);
    }
    if (direction === "horizontal") {
      const movementDirection = currentC < finalC ? 3 : 2;
      list.forEach((_, index) => {
        const delta = currentC < finalC ? index : -index;
        if (!collisionDistance && getIsCollision(delta, 0, movementDirection, id)) {
          collisionDistance = currentC < finalC ? list[index] - currentC : currentC - list[index];
        }
      });
    } else {
      const movementDirection = currentC < finalC ? 0 : 1;
      list.forEach((_, index) => {
        const delta = currentC < finalC ? index : -index;
        if (!collisionDistance && getIsCollision(0, delta, movementDirection, id)) {
          collisionDistance = currentC < finalC ? list[index] - currentC : currentC - list[index];
        }
      });
    }
    return collisionDistance;
  };
  var pickRandomWaypoint = () => {
    const x = 220 + Math.floor(Math.random() * 230);
    const y = 60 + Math.floor(Math.random() * 185);
    return { x, y };
  };
  var moveChao = (deltaX, deltaY, direction, id) => {
    let animationPrefix = "walking";
    const chaoImageIndex = RAW_CHAO_MAP.findIndex((chao) => chao.id === id);
    const chaoCollisionIndex = RAW_COLLISIONS_MAP.findIndex((chao) => chao.id === id);
    if (!getIsCollision(deltaX, deltaY, direction, id)) {
      RAW_CHAO_MAP[chaoImageIndex].x += deltaX;
      RAW_CHAO_MAP[chaoImageIndex].y += deltaY;
      RAW_COLLISIONS_MAP[chaoCollisionIndex].x += deltaX;
      RAW_COLLISIONS_MAP[chaoCollisionIndex].y += deltaY;
      animationPrefix = "walking";
    } else {
      // Blocked by lake/boundary: pick a fresh safe waypoint so Chao never gets stuck
      const chaoObj = chaoMap.find((c) => c.id === id) || chaoMap[0];
      if (chaoObj?.movementData?.loop) {
        chaoObj.movementData.loop[chaoObj.movementData.currentIndex] = pickRandomWaypoint();
      }
      animationPrefix = "idle";
    }
    const newAnimation = Object.keys(ANIMATIONS).find((key) => key.includes(animationPrefix) && ANIMATIONS[key].direction === direction) || "none";
    const currentAnimation = (chaoMap.find((chao) => chao.id === id) || chaoMap[0]).animation.name;
    if (newAnimation !== currentAnimation) {
      (chaoMap.find((chao) => chao.id === id) || chaoMap[0]).animation = ANIMATIONS[newAnimation];
    }
  };
  var handleKeyboardOrTargetMovement = () => {
    const chao = chaoMap[0];
    if (!chao) return false;
    const up = KEY_PRESSES["arrowup"] || KEY_PRESSES["w"];
    const down = KEY_PRESSES["arrowdown"] || KEY_PRESSES["s"];
    const left = KEY_PRESSES["arrowleft"] || KEY_PRESSES["a"];
    const right = KEY_PRESSES["arrowright"] || KEY_PRESSES["d"];

    if (up || down || left || right) {
      walkTarget = null;
      chaoPauseUntil = 0;
      const speed = 1.85;
      const dx = (right ? speed : 0) - (left ? speed : 0);
      const dy = (down ? speed : 0) - (up ? speed : 0);
      const direction = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 3 : 2) : (dy > 0 ? 0 : 1);
      // Try full move, then slide smoothly on separate axes if cornered
      if (dx && !getIsCollision(dx, 0, dx > 0 ? 3 : 2, chao.id)) {
        moveChao(dx, 0, direction, chao.id);
      }
      if (dy && !getIsCollision(0, dy, dy > 0 ? 0 : 1, chao.id)) {
        moveChao(0, dy, direction, chao.id);
      }
      setChaoMap(RAW_CHAO_MAP.map((raw, i) => {
        const cur = chaoMap[i] || chao;
        return {
          ...cur,
          xS: raw.x,
          xE: raw.x + IMAGE_SIZES[cur.type].width,
          yS: raw.y,
          yE: raw.y + IMAGE_SIZES[cur.type].height
        };
      }));
      return true;
    }

    if (walkTarget) {
      chaoPauseUntil = 0;
      const cx = chao.xS + IMAGE_SIZES.chao.width / 2;
      const cy = chao.yE - 10;
      const dx = walkTarget.x - cx;
      const dy = walkTarget.y - cy;
      if (Math.hypot(dx, dy) <= 6 || Date.now() - walkTarget.createdAt > 7000) {
        walkTarget = null;
        changeChaoAnimation(chao.id, "idle");
        return false;
      }
      const speed = 1.45;
      const stepX = Math.abs(dx) < 2 ? 0 : (dx > 0 ? Math.min(speed, dx) : Math.max(-speed, dx));
      const stepY = Math.abs(dy) < 2 ? 0 : (dy > 0 ? Math.min(speed, dy) : Math.max(-speed, dy));
      const direction = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 3 : 2) : (dy > 0 ? 0 : 1);
      if (stepX && !getIsCollision(stepX, 0, stepX > 0 ? 3 : 2, chao.id)) moveChao(stepX, 0, direction, chao.id);
      if (stepY && !getIsCollision(0, stepY, stepY > 0 ? 0 : 1, chao.id)) moveChao(0, stepY, direction, chao.id);
      setChaoMap(RAW_CHAO_MAP.map((raw, i) => {
        const cur = chaoMap[i] || chao;
        return {
          ...cur,
          xS: raw.x,
          xE: raw.x + IMAGE_SIZES[cur.type].width,
          yS: raw.y,
          yE: raw.y + IMAGE_SIZES[cur.type].height
        };
      }));
      return true;
    }
    return false;
  };
  var handleChaoMovements = () => {
    if (handleKeyboardOrTargetMovement()) return;
    if (Date.now() < chaoPauseUntil) return;
    setChaoMap(chaoMap.map((chao) => {
      const { id, movementData, xS: currentX, yS: currentY } = chao;
      if (movementData && !movementData.isPaused) {
        const { type, currentIndex, loop } = movementData;
        if (type === "loop" && chao.movementData) {
          const target = loop[currentIndex];
          const dx = target.x - currentX;
          const dy = target.y - currentY;
          if (Math.abs(dx) <= MOVEMENT_SPEED && Math.abs(dy) <= MOVEMENT_SPEED) {
            if (currentIndex === loop.length - 1) {
              loop[loop.length - 1] = pickRandomWaypoint();
            }
            chao.movementData.currentIndex = currentIndex === loop.length - 1 ? 0 : currentIndex + 1;
          } else {
            const deltaX = Math.abs(dx) <= MOVEMENT_SPEED ? 0 : dx > 0 ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            const deltaY = Math.abs(dy) <= MOVEMENT_SPEED ? 0 : dy > 0 ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            const direction = Math.abs(dx) > Math.abs(dy) ? (deltaX > 0 ? 3 : 2) : (deltaY > 0 ? 0 : 1);
            moveChao(deltaX, deltaY, direction, chao.id);
          }
        } else if (type === "predictiveLoop" && chao.movementData) {
          const { x: finalX, y: finalY } = loop[currentIndex];
          if (Math.abs(currentX - finalX) <= MOVEMENT_SPEED && Math.abs(currentY - finalY) <= MOVEMENT_SPEED) {
            chao.movementData.currentIndex = currentIndex === loop.length - 1 ? 0 : currentIndex + 1;
          } else {
            const xCollisionDistance = getCollisionDistance(currentX, finalX, "horizontal", id);
            const yCollisionDistance = getCollisionDistance(currentY, finalY, "vertical", id);
            let generalDirection;
            if (xCollisionDistance === void 0 && currentX !== finalX) {
              generalDirection = "horizontal";
            } else if (yCollisionDistance === void 0 && currentY !== finalY) {
              generalDirection = "vertical";
            } else if (yCollisionDistance && yCollisionDistance <= 2 && loop.length < 15) {
              return {
                ...chao,
                movementData: {
                  ...movementData,
                  loop: [
                    {
                      x: finalX - currentX > 0 ? currentX + COLLISION_SIZES.lake.width + COLLISION_SIZES.chao.width : currentX - COLLISION_SIZES.lake.width,
                      y: finalY
                    },
                    ...movementData.loop
                  ]
                }
              };
            } else if (xCollisionDistance && xCollisionDistance <= 2 && loop.length < 15) {
              return {
                ...chao,
                movementData: {
                  ...movementData,
                  loop: [
                    {
                      y: finalY - currentY > 0 ? currentY + COLLISION_SIZES.chao.width * 2 : currentY - COLLISION_SIZES.chao.width,
                      x: finalX
                    },
                    ...movementData.loop
                  ]
                }
              };
            } else {
              generalDirection = xCollisionDistance && yCollisionDistance && xCollisionDistance >= yCollisionDistance ? "horizontal" : "vertical";
            }
            let deltaX = 0;
            let deltaY = 0;
            let direction = 1;
            if (generalDirection === "horizontal") {
              direction = currentX < finalX ? 3 : 2;
              deltaX = currentX < finalX ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            } else {
              direction = currentY < finalY ? 0 : 1;
              deltaY = currentY < finalY ? MOVEMENT_SPEED : -MOVEMENT_SPEED;
            }
            moveChao(deltaX, deltaY, direction, chao.id);
          }
        }
      }
      return chao;
    }));
  };
  var pauseChao = (id, isPaused) => {
    const target = chaoMap.find((chao) => chao.id === id) || chaoMap[0];
    if (!target || !target.movementData) return;
    target.movementData.isPaused = isPaused;
    if (!isPaused) {
      changeChaoAnimation(id, "walking");
    }
  };

  // Game Loop
  var nextGardenFrame = 0;
  var gameLoop = (timestamp) => {
    window.requestAnimationFrame(gameLoop);
    // Movement and animation use fixed increments, even on 90/120 Hz displays.
    if (timestamp + 0.5 < nextGardenFrame) return;
    nextGardenFrame += 1000 / 60;
    if (nextGardenFrame <= timestamp) nextGardenFrame = timestamp + 1000 / 60;
    setFrameCount(frameCount + 1);
    ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
    if (!isMinigameOpen && !isModalOpen) {
      handleChaoMovements();
      animateSprites();
    }
    drawGameElements();
    if (frameCount >= FRAME_LIMIT) {
      setFrameCount(0);
    }
  };

  // Drawing
  var FRAME_LIMIT = 15;
  var MOVEMENT_SPEED = 0.5;
  var frameCount = 0;
  var loadGameElements = () => {
    const drawScene = () => {
      backgroundMapParser();
      getBackgroundMap().forEach((tile) => drawElement(ctx0, tile));
      imagesMapParser();
      chaoMapParser(true);
      drawGameElements();
    };
    GAME_SPRITES.grass.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/grass.png";
    GAME_SPRITES.bushes.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/bushes.png";
    GAME_SPRITES.dirt_patch.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/dirt_patch.png";
    GAME_SPRITES.lake.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/lake.png";
    GAME_SPRITES.fruit_orange.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_orange.png";
    GAME_SPRITES.fruit_blue.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_blue.png";
    GAME_SPRITES.fruit_pink.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_pink.png";
    GAME_SPRITES.fruit_green.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_green.png";
    GAME_SPRITES.fruit_purple.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_purple.png";
    GAME_SPRITES.fruit_yellow.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_yellow.png";
    GAME_SPRITES.fruit_red.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/fruit_red.png";
    GAME_SPRITES.toy_duck.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/toy_duck.png";
    GAME_SPRITES.toy_instrument.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/toy_instrument.png";
    GAME_SPRITES.toy_tv.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/toy_tv.png";
    GAME_SPRITES.egg_amethyst.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_amethyst.png";
    GAME_SPRITES.egg_aquamarine.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_aquamarine.png";
    GAME_SPRITES.egg_emerald.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_emerald.png";
    GAME_SPRITES.egg_garnet.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_garnet.png";
    GAME_SPRITES.egg_gold.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_gold.png";
    GAME_SPRITES.egg_normal.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_normal.png";
    GAME_SPRITES.egg_onyx.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_onyx.png";
    GAME_SPRITES.egg_peridot.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_peridot.png";
    GAME_SPRITES.egg_ruby.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_ruby.png";
    GAME_SPRITES.egg_sapphire.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_sapphire.png";
    GAME_SPRITES.egg_silver.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_silver.png";
    GAME_SPRITES.egg_topaz.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/items/egg_topaz.png";
    GAME_SPRITES.chao_normal.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/chao/normal.png";
    prepareGameScene(GAME_SPRITES, drawScene, gameLoop);
  };
  var drawElement = (ctx, element) => {
    const {
      name,
      type,
      xS,
      yS,
      animation: { direction, frames, currentFrame, scale = 1 }
    } = element;
    try {
      ctx.save();
      if (type === "chao") {
        const chaoType = gameData?.chao?.[0]?.type || "normal";
        ctx.filter = CHAO_FILTERS[chaoType] || "none";
      }
      ctx.drawImage(
        GAME_SPRITES[name],
        frames[currentFrame] * IMAGE_SIZES[type].width,
        direction * IMAGE_SIZES[type].height,
        IMAGE_SIZES[type].width,
        IMAGE_SIZES[type].height,
        xS,
        yS,
        IMAGE_SIZES[type].width * scale,
        IMAGE_SIZES[type].height * scale
      );
      if (type === "chao" && gameData?.chao?.[0]?.age === "adult") {
        // Subtle floating halo/star badge for Adult Chao
        ctx.filter = "none";
        ctx.strokeStyle = "#FFD700";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(xS + 25, yS + 4, 9, 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } catch (error) {
      throw Error(`Canvas drawing error - Image data: ${JSON.stringify(element)} - Error data: ${JSON.stringify(error)}`);
    }
  };
  var drawPlacedItemsAndWeeds = () => {
    const now = Date.now();
    // Draw walk destination indicator
    if (walkTarget) {
      const pulse = 8 + Math.sin(now / 120) * 3;
      ctx1.save();
      ctx1.strokeStyle = "#D6FF2B";
      ctx1.lineWidth = 2;
      ctx1.beginPath();
      ctx1.ellipse(walkTarget.x, walkTarget.y, pulse, pulse * 0.55, 0, 0, Math.PI * 2);
      ctx1.stroke();
      ctx1.restore();
    }
    // Draw rising interaction particles (hearts / stars)
    particles = particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.025;
      if (p.life <= 0) return false;
      ctx1.save();
      ctx1.globalAlpha = Math.max(0, p.life);
      ctx1.font = "bold 14px sans-serif";
      ctx1.fillStyle = p.color;
      ctx1.fillText(p.symbol, p.x, p.y);
      ctx1.restore();
      return true;
    });
    // Draw weeds
    (gameData?.weeds || []).forEach((w) => {
      ctx1.save();
      ctx1.fillStyle = "#2E7D32";
      ctx1.fillRect(w.x + 6, w.y + 8, 3, 10);
      ctx1.fillStyle = "#43A047";
      ctx1.fillRect(w.x + 2, w.y + 4, 4, 8);
      ctx1.fillRect(w.x + 10, w.y + 5, 4, 7);
      ctx1.fillStyle = "#7CB342";
      ctx1.fillRect(w.x + 5, w.y + 1, 5, 7);
      ctx1.restore();
    });
    // Draw placed toys and eggs
    (gameData?.placedItems || []).forEach((item) => {
      const sprite = GAME_SPRITES[item.name];
      if (!sprite || !sprite.complete) return;
      let drawY = item.y;
      if (item.name === "toy_duck" && item.x < 245 && item.y > 155) {
        drawY += Math.round(Math.sin(now / 350) * 2);
      }
      ctx1.drawImage(sprite, item.x, drawY, 34, 34);
      if (item.name.startsWith("egg_") && item.taps > 0) {
        ctx1.save();
        ctx1.strokeStyle = "#3E2723";
        ctx1.lineWidth = 1.5;
        ctx1.beginPath();
        ctx1.moveTo(item.x + 13, drawY + 12);
        ctx1.lineTo(item.x + 17, drawY + 17);
        if (item.taps >= 2) ctx1.lineTo(item.x + 21, drawY + 13);
        ctx1.stroke();
        ctx1.restore();
      }
    });
  };
  var drawGameElements = () => {
    const orderedForeground = getOrderedElements(getForegroundMap());
    orderedForeground.forEach((e) => {
      drawElement(ctx1, e);
    });
    drawPlacedItemsAndWeeds();
    getItemsMap().forEach((e) => {
      drawElement(ctx1, e);
    });
    getChaoMap().forEach((e) => {
      drawElement(ctx1, e);
    });
  };
  var setFrameCount = (count) => {
    frameCount = count;
  };

  // Animations
  var ANIMATIONS = {
    none: { name: "none", type: "frames", direction: 0, frames: [0], currentFrame: 0 },
    fruitBeingEaten: { name: "fruitBeingEaten", type: "scaledFrames", direction: 0, frames: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], currentFrame: 0, onFinish: "disappear" },
    idleDown: { name: "idleDown", type: "frames", direction: 0, frames: [0, 3], currentFrame: 0 },
    idleUp: { name: "idleUp", type: "frames", direction: 1, frames: [0, 3], currentFrame: 0 },
    idleLeft: { name: "idleLeft", type: "frames", direction: 2, frames: [0, 3], currentFrame: 0 },
    idleRight: { name: "idleRight", type: "frames", direction: 3, frames: [0, 3], currentFrame: 0 },
    nappingDown: { name: "nappingDown", type: "frames", direction: 0, frames: [4, 5], currentFrame: 0 },
    nappingUp: { name: "nappingUp", type: "frames", direction: 1, frames: [4, 5], currentFrame: 0 },
    nappingLeft: { name: "nappingLeft", type: "frames", direction: 2, frames: [4, 5], currentFrame: 0 },
    nappingRight: { name: "nappingRight", type: "frames", direction: 3, frames: [4, 5], currentFrame: 0 },
    walkingDown: { name: "walkingDown", type: "frames", direction: 0, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingUp: { name: "walkingUp", type: "frames", direction: 1, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingLeft: { name: "walkingLeft", type: "frames", direction: 2, frames: [0, 1, 0, 2], currentFrame: 0 },
    walkingRight: { name: "walkingRight", type: "frames", direction: 3, frames: [0, 1, 0, 2], currentFrame: 0 },
    eatingDown: { name: "eatingDown", type: "frames", direction: 2, frames: [6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6], currentFrame: 0, onFinish: "walk" },
    eatingUp: { name: "eatingUp", type: "frames", direction: 3, frames: [6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6], currentFrame: 0, onFinish: "walk" },
    eatingLeft: { name: "eatingLeft", type: "frames", direction: 2, frames: [6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6], currentFrame: 0, onFinish: "walk" },
    eatingRight: { name: "eatingRight", type: "frames", direction: 3, frames: [6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6, 7, 6, 6], currentFrame: 0, onFinish: "walk" }
  };
  var FINISH_ANIMATION_HANDLERS = {
    walk: (id) => pauseChao(id, false),
    disappear: (id) => markForRemoval(id)
  };
  var calculateScale = (type, currentFrame, frames) => {
    if (type === "scaledFrames") {
      const frame = currentFrame + 1;
      const stepSize = frames.length / 4;
      const decreaseDelta = 0.25;
      let currentStep;
      if (frame < stepSize) currentStep = 0;
      else if (frame < stepSize * 2) currentStep = 1;
      else if (frame < stepSize * 3) currentStep = 2;
      else if (frame < stepSize * 4) currentStep = 3;
      else currentStep = 4;
      return 1 - decreaseDelta * currentStep;
    }
    return 1;
  };
  var handleFramesAnimation = (e) => {
    if (frameCount >= FRAME_LIMIT) {
      const { type, xS, yS } = e;
      const { type: aType, frames, currentFrame, onFinish } = e.animation;
      const isLastFrame = currentFrame >= frames.length - 1;
      if (isLastFrame && onFinish) {
        FINISH_ANIMATION_HANDLERS[onFinish](e.id);
        return e;
      }
      const nextFrame = isLastFrame ? 0 : currentFrame + 1;
      const scale = calculateScale(aType, currentFrame, frames);
      const { x, y } = scale < 1 ? getInteractedItemPostion(scale) : { x: xS, y: yS };
      return {
        ...e,
        xS: x,
        xE: x + IMAGE_SIZES[type].width,
        yS: y,
        yE: y + IMAGE_SIZES[type].height,
        animation: {
          ...e.animation,
          scale,
          currentFrame: nextFrame
        }
      };
    }
    return e;
  };
  var animateSprites = () => {
    setForegroundMap(getForegroundMap().map(handleFramesAnimation));
    setItemsMap(itemsMap.map(handleFramesAnimation));
    setChaoMap(chaoMap.map(handleFramesAnimation));
  };
  var changeChaoAnimation = (id, newPrefix) => {
    const selectedChao = chaoMap.find((chao) => chao.id === id) || chaoMap[0];
    if (!selectedChao) return;
    const { animation } = selectedChao;
    Object.values(AnimationPrefixes).forEach((prefix) => {
      const animationName = animation.name;
      if (animationName.includes(prefix)) {
        const candidate = ANIMATIONS[animationName.replace(prefix, newPrefix)];
        if (candidate) selectedChao.animation = candidate;
      }
    });
  };

  // Chao Interactions & Growth
  var CHAO_INTERACTION_EFFECTS = {
    pet: { mood: 1 },
    eat_fruit_orange: { mood: 1, belly: 2, swim: 3, fly: -2, run: -2, power: 3, stamina: 1 },
    eat_fruit_blue: { belly: 1, swim: 2, fly: 5, run: -1, power: -1, stamina: 3 },
    eat_fruit_pink: { mood: 2, belly: 2, swim: 4, fly: -3, run: 4, power: -3, stamina: 2 },
    eat_fruit_green: { mood: -1, belly: 1, fly: -1, run: 3, power: 4, stamina: 2 },
    eat_fruit_purple: { mood: 1, belly: 2, swim: -2, fly: 3, run: 3, power: -2, stamina: 1 },
    eat_fruit_yellow: { mood: 2, belly: 2, swim: -3, fly: 4, run: -3, power: 4, stamina: 2 },
    eat_fruit_red: { mood: -3, swim: 3, fly: 1, run: 3, power: 2, stamina: -5 },
    play_toy_instrument: { mood: 2 },
    play_toy_duck: { mood: 2 },
    play_toy_tv: { mood: 2 }
  };
  var checkAdultEvolution = () => {
    const c = gameData?.chao?.[0];
    if (!c || c.age === "adult") return;
    const totalLv = (c.stats.swim.level || 0) + (c.stats.fly.level || 0) + (c.stats.run.level || 0) + (c.stats.power.level || 0) + (c.stats.stamina.level || 0);
    if (totalLv >= 5) {
      c.age = "adult";
      showNameAndAge(c.name, c.age);
      updateReleaseButton();
      playSfx("hatch");
      showChaoBubble("I evolved!");
      showToast(`${c.name} grew into an Adult Chao!`);
      saveGame();
    }
  };
  var updateChaoStats = (increments) => {
    const selectedChao = gameData?.chao[0];
    Object.entries(increments).forEach(([key, value]) => {
      const statName = key;
      const canLevel = selectedChao.stats[statName].level !== void 0;
      const currentLevel = selectedChao.stats[statName].level || 0;
      const currentStatPoints = selectedChao.stats[statName].points;
      const updatedStatPoints = currentStatPoints + value;
      if (updatedStatPoints < MIN_STAT_POINTS) {
        if (canLevel) {
          if (currentLevel > MIN_STAT_LEVEL) {
            selectedChao.stats[statName].points = MAX_STAT_POINTS + updatedStatPoints;
            updateStatBar(statName, value, true);
            selectedChao.stats[statName].level = currentLevel - 1;
            updateStatLevel(statName);
          } else if (selectedChao.stats[statName].points > MIN_STAT_POINTS) {
            updateStatBar(statName, -selectedChao.stats[statName].points, true);
            selectedChao.stats[statName].points = MIN_STAT_POINTS;
          }
        } else if (selectedChao.stats[statName].points > MIN_STAT_POINTS) {
          updateStatBar(statName, -selectedChao.stats[statName].points, true);
          selectedChao.stats[statName].points = MIN_STAT_POINTS;
        }
      } else if (updatedStatPoints >= MAX_STAT_POINTS) {
        if (canLevel) {
          if (currentLevel < MAX_STAT_LEVEL) {
            selectedChao.stats[statName].points = updatedStatPoints - MAX_STAT_POINTS;
            updateStatBar(statName, value, false);
            selectedChao.stats[statName].level = currentLevel + 1;
            updateStatLevel(statName);
          } else if (selectedChao.stats[statName].points < MAX_STAT_POINTS) {
            updateStatBar(statName, MAX_STAT_POINTS - selectedChao.stats[statName].points, false);
            selectedChao.stats[statName].points = MAX_STAT_POINTS;
          }
        } else if (selectedChao.stats[statName].points < MAX_STAT_POINTS) {
          updateStatBar(statName, MAX_STAT_POINTS - selectedChao.stats[statName].points, false);
          selectedChao.stats[statName].points = MAX_STAT_POINTS;
        }
      } else {
        const isDecreasing = selectedChao.stats[statName].points > updatedStatPoints;
        selectedChao.stats[statName].points = updatedStatPoints;
        if (value) {
          updateStatBar(statName, value, isDecreasing);
        }
      }
    });
    checkAdultEvolution();
  };

  // Canvas Pointer / Drag / Click Interactions
  var isPointInChao = (x, y) => {
    const list = getChaoMap();
    return list.find((c) => x >= c.xS && x <= c.xE && y >= c.yS && y <= c.yE);
  };
  var findPlacedItemAt = (x, y) => {
    const items = gameData?.placedItems || [];
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (x >= it.x && x <= it.x + 34 && y >= it.y && y <= it.y + 34) return it;
    }
    return null;
  };
  var findWeedAt = (x, y) => {
    const weeds = gameData?.weeds || [];
    for (let i = weeds.length - 1; i >= 0; i--) {
      const w = weeds[i];
      if (x >= w.x - 4 && x <= w.x + 20 && y >= w.y - 4 && y <= w.y + 22) return w;
    }
    return null;
  };
  var onCanvasMouseDown = (e) => {
    const { x, y } = getCanvasCoords(e);
    const item = findPlacedItemAt(x, y);
    if (item) {
      dragState = { item, startX: x, startY: y, origX: item.x, origY: item.y, moved: false };
      return;
    }
    const weed = findWeedAt(x, y);
    if (weed) {
      gameData.weeds = gameData.weeds.filter((w) => w.id !== weed.id);
      gameData.rings += 5;
      showRings(gameData.rings);
      saveGame();
      playSfx("weed");
      spawnParticles(weed.x + 8, weed.y, "+5", "#FACC15", 3);
      showToast("Pulled a weed! +5 Rings");
      return;
    }
    if (isPointInChao(x, y)) {
      triggerPetChao();
    } else {
      walkTarget = {
        x: Math.max(24, Math.min(MAP_WIDTH - 24, x)),
        y: Math.max(58, Math.min(MAP_HEIGHT - 22, y)),
        createdAt: Date.now()
      };
      spawnParticles(walkTarget.x, walkTarget.y, "✦", "#D6FF2B", 2);
      playSfx("coin");
    }
  };
  var onCanvasMouseUp = (e) => {
    if (!dragState) return;
    const { item, moved } = dragState;
    const { x, y } = getCanvasCoords(e);
    dragState = null;
    if (moved) {
      saveGame();
      // If dropped onto Chao, trigger interaction!
      if (item.name.startsWith("toy_") && isPointInChao(x, y)) {
        triggerToyPlay(item.name);
      } else if (item.name === "toy_duck" && item.x < 245 && item.y > 155) {
        showToast("Duck is floating on the lake!");
      }
      return;
    }
    // Single click on placed item
    if (item.name.startsWith("toy_")) {
      triggerToyPlay(item.name);
    } else if (item.name.startsWith("egg_")) {
      item.taps = (item.taps || 0) + 1;
      playSfx("pet");
      if (item.taps >= 3) {
        pendingHatchItemId = item.id;
        openNameModal("Hatch & Name your Chao", "");
      } else {
        showToast(`The egg wobbled! (${item.taps}/3 taps to hatch)`);
        saveGame();
      }
    }
  };
  var triggerToyPlay = (toyName) => {
    playSfx("toy");
    handleChaoInteraction(`play_${toyName}`);
    const chao = chaoMap[0];
    if (chao) spawnParticles(chao.xS + 25, chao.yS + 6, "♪", "#38BDF8", 4);
    const labels = {
      toy_duck: "Quack! ♪",
      toy_instrument: "La la la~ ♪",
      toy_tv: "Watching TV! ★"
    };
    showChaoBubble(labels[toyName] || "So fun!");
    saveGame();
  };
  var triggerPetChao = () => {
    const chao = chaoMap[0];
    playSfx("pet");
    handleChaoInteraction("pet");
    if (chao) spawnParticles(chao.xS + 25, chao.yS + 4, "♥", "#FF4D8D", 6);
    showChaoBubble("Happy! ♥");
    saveGame();
  };
  var petChao = (e) => {
    const { x, y } = getCanvasCoords(e);
    if (isPointInChao(x, y)) triggerPetChao();
  };
  var setVirtualKey = (keyName, isDown) => {
    KEY_PRESSES[keyName] = isDown;
  };
  var hoverChao = (e) => {
    const { x: hoveredX, y: hoveredY } = getCanvasCoords(e);
    if (dragState) {
      const dx = hoveredX - dragState.startX;
      const dy = hoveredY - dragState.startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragState.moved = true;
      dragState.item.x = Math.max(4, Math.min(MAP_WIDTH - 38, dragState.origX + dx));
      dragState.item.y = Math.max(4, Math.min(MAP_HEIGHT - 38, dragState.origY + dy));
      canvas1.style.cursor = 'url("/Lochan-web/nicheone/assets/games/chao-garden-game/ui/cursor_pet.png") 0 36, auto';
      return;
    }
    if (isPointInChao(hoveredX, hoveredY) || findPlacedItemAt(hoveredX, hoveredY) || findWeedAt(hoveredX, hoveredY)) {
      canvas1.style.cursor = 'url("/Lochan-web/nicheone/assets/games/chao-garden-game/ui/cursor_pet.png") 0 36, auto';
    } else {
      canvas1.style.cursor = 'url("/Lochan-web/nicheone/assets/games/chao-garden-game/ui/cursor_pointer.png") 0 36, auto';
    }
  };
  var handleChaoInteraction = (action) => {
    const increments = CHAO_INTERACTION_EFFECTS[action];
    const selectedChao = gameData?.chao[0];
    updateChaoStats(increments);
    showRings(gameData.rings);
    pauseChao(selectedChao.id, true);
    changeChaoAnimation(selectedChao.id, "eating");
  };

  // Stats Menu
  var MIN_STAT_LEVEL = 0;
  var MAX_STAT_LEVEL = 99;
  var MIN_STAT_POINTS = 0;
  var MAX_STAT_POINTS = 10;
  var isStatsOpen = false;
  var updateStatLevel = (statName) => {
    const statNameHtml = document.getElementById(`${statName}-stat-level`);
    if (statNameHtml) {
      statNameHtml.innerHTML = `Lv ${gameData?.chao[0].stats[statName].level}`;
      statNameHtml.className = "stat-level level-blink";
      setTimeout(() => {
        statNameHtml.className = "stat-level";
      }, 1000);
    }
  };
  var renderStatBarExact = (statName) => {
    const statBarHtml = document.getElementById(`${statName}-stat-bar`);
    const stat = gameData?.chao?.[0]?.stats?.[statName];
    if (!statBarHtml || !stat) return;
    const imgs = statBarHtml.querySelectorAll("img.filled-point, img.empty-point");
    imgs.forEach((img, idx) => {
      const isFilled = idx < stat.points;
      img.className = isFilled ? "filled-point" : "empty-point";
      img.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/ui/${isFilled ? `bar_${stat.color}` : "bar_grey"}.png`;
    });
  };
  var updateStatBar = (statName, points, isDecreasing) => {
    const statBarHtml = document.getElementById(`${statName}-stat-bar`);
    const canLevel = gameData?.chao[0].stats[statName].level !== void 0 && (isDecreasing && gameData?.chao[0].stats[statName].level > MIN_STAT_LEVEL || !isDecreasing && gameData?.chao[0].stats[statName].level < MAX_STAT_LEVEL);
    const preUpdateClass = isDecreasing ? "filled-point" : "empty-point";
    const updateClass = isDecreasing ? "empty-point" : "filled-point";
    const updateImage = isDecreasing ? "bar_grey" : `bar_${gameData?.chao[0].stats[statName].color}`;
    const preResetClass = isDecreasing ? "empty-point" : "filled-point";
    const resetClass = isDecreasing ? "filled-point" : "empty-point";
    const resetImage = isDecreasing ? `bar_${gameData?.chao[0].stats[statName].color}` : "bar_grey";
    if (statBarHtml) {
      if (statBarIntervals[statName]) {
        window.clearInterval(statBarIntervals[statName]);
      }
      let updatedPoints = 0;
      const repetition = setInterval(() => {
        const pointsToUpdate = statBarHtml.getElementsByClassName(preUpdateClass);
        if (pointsToUpdate.length > 0) {
          const updatePointIndex = points < 0 ? pointsToUpdate.length - 1 : 0;
          const pointToUpdate = pointsToUpdate.item(updatePointIndex);
          pointToUpdate.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/ui/${updateImage}.png`;
          pointToUpdate.className = updateClass;
          updatedPoints++;
        } else if (canLevel) {
          const resetPoints = Array.from(statBarHtml.getElementsByClassName(preResetClass));
          for (const resetPoint of resetPoints) {
            resetPoint.className = resetClass;
            resetPoint.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/ui/${resetImage}.png`;
          }
          updatedPoints++;
        } else {
          updatedPoints++;
        }
        if (isDecreasing && updatedPoints + points >= 0 || !isDecreasing && updatedPoints - points >= 0) {
          window.clearInterval(repetition);
          delete statBarIntervals[statName];
          setTimeout(() => renderStatBarExact(statName), 200);
        }
      }, 220);
      statBarIntervals[statName] = repetition;
    }
  };
  var showNameAndAge = (name, age) => {
    const chaoName = document.getElementById("chao-name");
    const chaoAge = document.getElementById("chao-age");
    if (chaoName && chaoAge) {
      chaoName.innerText = name;
      chaoAge.innerText = age.toUpperCase();
    }
  };
  var updateReleaseButton = () => {
    const btn = document.getElementById("release-chao-btn");
    if (!btn) return;
    const hasEggs = (gameData?.placedItems || []).some((it) => it.name.startsWith("egg_"));
    if (gameData?.chao?.[0]?.age === "adult" && hasEggs) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  };
  var showStats = (stats) => {
    const statsData = document.getElementById("stats-data");
    if (statsData) {
      statsData.innerHTML = "";
      Object.values(stats).forEach((stat) => {
        const { name, level, points, color } = stat;
        const statData = document.createElement("div");
        statData.className = "stat";
        const statInfo = document.createElement("div");
        statInfo.className = "stat-info";
        const statName = document.createElement("p");
        statName.className = "stat-name";
        statName.innerHTML = name;
        statInfo.appendChild(statName);
        if (level !== void 0) {
          const statLevel = document.createElement("p");
          statLevel.id = `${name.toLowerCase()}-stat-level`;
          statLevel.className = "stat-level";
          statLevel.innerHTML = `Lv ${level}`;
          statInfo.appendChild(statLevel);
        }
        statData.appendChild(statInfo);
        const statBar = document.createElement("div");
        statBar.id = `${name.toLowerCase()}-stat-bar`;
        statBar.className = "stat-bar";
        for (let i = 0; i < MAX_STAT_POINTS; i++) {
          const separator2 = document.createElement("img");
          separator2.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/ui/bar_divider.png";
          separator2.alt = "";
          statBar.appendChild(separator2);
          if (i < points) {
            const filled = document.createElement("img");
            filled.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/ui/bar_${color}.png`;
            filled.alt = "";
            filled.className = "filled-point";
            statBar.appendChild(filled);
          } else {
            const empty = document.createElement("img");
            empty.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/ui/bar_grey.png";
            empty.alt = "";
            empty.className = "empty-point";
            statBar.appendChild(empty);
          }
        }
        const separator = document.createElement("img");
        separator.src = "/Lochan-web/nicheone/assets/games/chao-garden-game/ui/bar_divider.png";
        separator.alt = "";
        statBar.appendChild(separator);
        statData.appendChild(statBar);
        statsData.appendChild(statData);
      });
    }
  };
  var showRings = (rings) => {
    const totalRings = document.getElementById("total-rings");
    if (totalRings) {
      totalRings.innerHTML = rings.toString();
    }
  };
  var preloadStats = () => {
    const rings = gameData.rings;
    showNameAndAge(gameData?.chao[0].name, gameData?.chao[0].age);
    showStats(gameData?.chao[0].stats);
    showRings(rings);
    updateReleaseButton();
  };
  var toggleStats = () => {
    isStatsOpen = !isStatsOpen;
    const shopMenu = document.getElementById("stats-menu");
    const shopIcon = document.getElementById("stats-icon");
    if (shopMenu && shopIcon) {
      shopMenu.className = !isStatsOpen ? "closed" : "open";
      shopIcon.className = !isStatsOpen ? "left" : "right";
    }
  };

  // Shop Menu
  var FRUIT_ITEMS = [
    { name: "fruit_orange", price: 30 },
    { name: "fruit_blue", price: 60 },
    { name: "fruit_pink", price: 55 },
    { name: "fruit_green", price: 50 },
    { name: "fruit_purple", price: 30 },
    { name: "fruit_yellow", price: 55 },
    { name: "fruit_red", price: 70 }
  ];
  var EGG_ITEMS = [
    { name: "egg_amethyst", price: 8000 },
    { name: "egg_aquamarine", price: 14000 },
    { name: "egg_emerald", price: 10000 },
    { name: "egg_garnet", price: 12000 },
    { name: "egg_gold", price: 1000 },
    { name: "egg_normal", price: 0 },
    { name: "egg_onyx", price: 20000 },
    { name: "egg_peridot", price: 16000 },
    { name: "egg_ruby", price: 5000 },
    { name: "egg_sapphire", price: 7000 },
    { name: "egg_silver", price: 500 },
    { name: "egg_topaz", price: 18000 }
  ];
  var TOY_ITEMS = [
    { name: "toy_duck", price: 2000 },
    { name: "toy_instrument", price: 1000 },
    { name: "toy_tv", price: 8000 }
  ];
  var isShopOpen = false;
  var buyItem = (item) => {
    const { name, price } = item;
    if (gameData.rings < price) {
      playSfx("lose");
      showToast(`Need ${price} Rings! Play minigames to earn more.`);
      return;
    }
    if (name.startsWith("fruit")) {
      if (gameData.chao[0].stats.belly.points >= MAX_STAT_POINTS) {
        showToast("Your Chao's belly is already full!");
      } else {
        gameData.rings -= price;
        playSfx("eat");
        handleChaoInteraction(`eat_${name}`);
        addItem(name, "fruit");
        toggleShop();
        saveGame();
      }
      return;
    }
    if (name.startsWith("toy_")) {
      if (gameData.ownedToys.includes(name)) {
        showToast("You already own this toy!");
        return;
      }
      gameData.rings -= price;
      gameData.ownedToys.push(name);
      const pos = name === "toy_duck" ? { x: 90, y: 215 } : name === "toy_instrument" ? { x: 310, y: 210 } : { x: 375, y: 125 };
      gameData.placedItems.push({ id: uuidv4(), name, x: pos.x, y: pos.y });
      showRings(gameData.rings);
      preloadShop();
      toggleShop();
      saveGame();
      playSfx("buy");
      showToast(`Bought ${name.replace("toy_", "")}! Drag or click it to play.`);
      return;
    }
    if (name.startsWith("egg_")) {
      if ((gameData.placedItems || []).filter((it) => it.name.startsWith("egg_")).length >= 3) {
        showToast("Garden already has 3 eggs! Hatch one first.");
        return;
      }
      gameData.rings -= price;
      const offset = (gameData.placedItems || []).filter((it) => it.name.startsWith("egg_")).length * 40;
      gameData.placedItems.push({ id: uuidv4(), name, x: 240 + offset, y: 240, taps: 0 });
      showRings(gameData.rings);
      updateReleaseButton();
      toggleShop();
      saveGame();
      playSfx("buy");
      showToast("Egg placed in garden! Tap it 3 times to hatch.");
    }
  };
  var addShopButton = (item) => {
    const shopMenu = document.getElementById("shop-menu");
    const shopButton = document.createElement("button");
    shopButton.className = "shop-button";
    shopButton.title = `${item.name.replace(/_/g, " ")} (${item.price} Rings)`;
    shopButton.addEventListener("click", () => buyItem(item));
    const itemImage = document.createElement("img");
    itemImage.alt = item.name;
    itemImage.width = 30;
    itemImage.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/items/${item.name}.png`;
    const itemPriceContainer = document.createElement("div");
    const itemPrice = document.createElement("p");
    itemPrice.innerHTML = item.price.toString();
    itemPriceContainer.appendChild(itemPrice);
    shopButton.appendChild(itemImage);
    shopButton.appendChild(itemPriceContainer);
    if (shopMenu) shopMenu.appendChild(shopButton);
  };
  var preloadShop = () => {
    const shopMenu = document.getElementById("shop-menu");
    if (shopMenu) shopMenu.innerHTML = "";
    FRUIT_ITEMS.forEach(addShopButton);
    const randomEgg = EGG_ITEMS[Math.floor(Math.random() * EGG_ITEMS.length)];
    addShopButton(randomEgg);
    const unownedToys = TOY_ITEMS.filter((t) => !(gameData?.ownedToys || []).includes(t.name));
    if (unownedToys.length > 0) {
      const randomToy = unownedToys[Math.floor(Math.random() * unownedToys.length)];
      addShopButton(randomToy);
    } else {
      const extraEgg = EGG_ITEMS[Math.floor(Math.random() * EGG_ITEMS.length)];
      addShopButton(extraEgg);
    }
  };
  var toggleShop = () => {
    isShopOpen = !isShopOpen;
    const shopMenu = document.getElementById("shop-menu");
    const shopIcon = document.getElementById("shop-icon");
    if (shopMenu && shopIcon) {
      shopMenu.className = !isShopOpen ? "closed" : "open";
      shopIcon.className = !isShopOpen ? "right" : "left";
    }
  };

  // Name / Hatch / Release Modals
  var openRenameModal = () => {
    pendingHatchItemId = null;
    openNameModal("Rename your Chao", gameData?.chao?.[0]?.name || "Cheese");
  };
  var openNameModal = (title, initialValue) => {
    isModalOpen = true;
    const overlay = document.getElementById("name-overlay");
    const titleEl = document.getElementById("name-modal-title");
    const input = document.getElementById("chao-name-input");
    if (titleEl) titleEl.innerText = title;
    if (input) {
      input.value = initialValue || "";
      setTimeout(() => input.focus(), 50);
    }
    if (overlay) overlay.classList.remove("hidden");
  };
  var closeNameModal = () => {
    isModalOpen = false;
    pendingHatchItemId = null;
    document.getElementById("name-overlay")?.classList.add("hidden");
  };
  var confirmNameModal = () => {
    const input = document.getElementById("chao-name-input");
    const cleanName = (input?.value || "").trim().slice(0, 12) || "Chao";
    if (pendingHatchItemId) {
      const eggIdx = gameData.placedItems.findIndex((it) => it.id === pendingHatchItemId);
      const egg = eggIdx >= 0 ? gameData.placedItems[eggIdx] : null;
      const newType = egg ? egg.name.replace("egg_", "") : "normal";
      if (eggIdx >= 0) gameData.placedItems.splice(eggIdx, 1);
      gameData.chao[0] = {
        id: "1",
        name: cleanName,
        age: "child",
        type: ChaoTypes[newType] || "normal",
        stats: structuredClone(DEFAULT_CHAO_STATS)
      };
      preloadStats();
      playSfx("hatch");
      showChaoBubble(`Hi, I'm ${cleanName}!`);
      showToast(`${cleanName} hatched from the ${newType} egg!`);
    } else {
      gameData.chao[0].name = cleanName;
      showNameAndAge(cleanName, gameData.chao[0].age);
      showToast(`Renamed Chao to ${cleanName}!`);
    }
    saveGame();
    closeNameModal();
  };
  var releaseChao = () => {
    const egg = (gameData?.placedItems || []).find((it) => it.name.startsWith("egg_"));
    if (!egg) {
      showToast("Buy an egg from the shop first!");
      return;
    }
    const oldName = gameData.chao[0].name;
    pendingHatchItemId = egg.id;
    openNameModal(`${oldName} left! Name new Chao`, "");
  };

  // Help & Save Data
  var toggleHelpModal = (visible) => {
    isModalOpen = visible;
    const el = document.getElementById("help-overlay");
    if (el) el.classList.toggle("hidden", !visible);
  };
  var exportSave = () => {
    const blob = new Blob([JSON.stringify(gameData, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chao-garden-save.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Save exported!");
  };
  var importSave = (event) => {
    const file = event.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.chao) || !parsed.chao[0]?.stats) throw new Error("Invalid save");
        localStorage.setItem(SAVED_GAME_KEY, JSON.stringify(parsed));
        loadGame();
        preloadStats();
        preloadShop();
        syncAudioButton();
        toggleHelpModal(false);
        showToast("Save imported!");
      } catch {
        showToast("Invalid save file!");
      }
    };
    reader.readAsText(file);
  };
  var resetSave = () => {
    localStorage.removeItem(SAVED_GAME_KEY);
    loadGame();
    saveGame();
    preloadStats();
    preloadShop();
    syncAudioButton();
    toggleHelpModal(false);
    showToast("Save data reset!");
  };

  // GBA Minigames (Rock-Paper-Scissors & Memory Chao)
  var rpsState = { player: 0, chao: 0, round: 1, done: false };
  var memoryState = { cards: [], flipped: [], matched: 0, moves: 0, locked: false };
  var openMinigameMenu = () => {
    isMinigameOpen = true;
    document.getElementById("minigame-overlay")?.classList.remove("hidden");
    showMinigameSelect();
  };
  var closeMinigameMenu = () => {
    isMinigameOpen = false;
    document.getElementById("minigame-overlay")?.classList.add("hidden");
  };
  var showMinigameSelect = () => {
    document.getElementById("minigame-title").innerText = "GBA Minigames";
    document.getElementById("minigame-menu-view")?.classList.remove("hidden");
    document.getElementById("minigame-rps-view")?.classList.add("hidden");
    document.getElementById("minigame-memory-view")?.classList.add("hidden");
  };
  var startRpsGame = () => {
    rpsState = { player: 0, chao: 0, round: 1, done: false };
    document.getElementById("minigame-title").innerText = "Rock-Paper-Scissors";
    document.getElementById("minigame-menu-view")?.classList.add("hidden");
    document.getElementById("minigame-memory-view")?.classList.add("hidden");
    document.getElementById("minigame-rps-view")?.classList.remove("hidden");
    document.getElementById("rps-chao-label").innerText = gameData?.chao?.[0]?.name || "Chao";
    document.getElementById("rps-player-pick").innerText = "❔";
    document.getElementById("rps-chao-pick").innerText = "❔";
    document.getElementById("rps-result").innerText = "Pick your move!";
    document.getElementById("rps-score").innerText = `You 0 - 0 ${gameData?.chao?.[0]?.name || "Chao"} (Round 1/3)`;
  };
  var playRpsRound = (playerMove) => {
    if (rpsState.done) return;
    const moves = ["rock", "paper", "scissors"];
    const icons = { rock: "✊", paper: "✋", scissors: "✌️" };
    const chaoMove = moves[Math.floor(Math.random() * 3)];
    document.getElementById("rps-player-pick").innerText = icons[playerMove];
    document.getElementById("rps-chao-pick").innerText = icons[chaoMove];

    let msg = "";
    if (playerMove === chaoMove) {
      msg = "Round draw!";
      playSfx("pet");
    } else if (
      (playerMove === "rock" && chaoMove === "scissors") ||
      (playerMove === "paper" && chaoMove === "rock") ||
      (playerMove === "scissors" && chaoMove === "paper")
    ) {
      rpsState.player++;
      msg = "You won this round!";
      playSfx("coin");
    } else {
      rpsState.chao++;
      msg = "Chao won this round!";
      playSfx("lose");
    }

    const chaoName = gameData?.chao?.[0]?.name || "Chao";
    if (rpsState.round >= 3 || rpsState.player === 2 || rpsState.chao === 2) {
      rpsState.done = true;
      if (rpsState.player > rpsState.chao) {
        gameData.rings += 100;
        showRings(gameData.rings);
        saveGame();
        playSfx("win");
        msg = "You won the match! +100 Rings!";
      } else if (rpsState.player === rpsState.chao) {
        gameData.rings += 25;
        showRings(gameData.rings);
        saveGame();
        playSfx("coin");
        msg = "It's a tie! +25 Rings!";
      } else {
        msg = `${chaoName} won! Try again!`;
      }
      document.getElementById("rps-score").innerText = `Final: You ${rpsState.player} - ${rpsState.chao} ${chaoName}`;
    } else {
      rpsState.round++;
      document.getElementById("rps-score").innerText = `You ${rpsState.player} - ${rpsState.chao} ${chaoName} (Round ${rpsState.round}/3)`;
    }
    document.getElementById("rps-result").innerText = msg;
  };
  var startMemoryGame = () => {
    const pool = ["fruit_orange", "fruit_blue", "fruit_pink", "toy_duck", "egg_gold", "egg_ruby"];
    const deck = [...pool, ...pool]
      .map((name) => ({ name, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map((entry, idx) => ({ id: idx, name: entry.name, matched: false }));
    memoryState = { cards: deck, flipped: [], matched: 0, moves: 0, locked: false };
    document.getElementById("minigame-title").innerText = "Memory Chao";
    document.getElementById("minigame-menu-view")?.classList.add("hidden");
    document.getElementById("minigame-rps-view")?.classList.add("hidden");
    document.getElementById("minigame-memory-view")?.classList.remove("hidden");
    renderMemoryGrid();
  };
  var renderMemoryGrid = () => {
    const grid = document.getElementById("memory-grid");
    const status = document.getElementById("memory-status");
    if (status) status.innerText = `Pairs: ${memoryState.matched}/6 | Moves: ${memoryState.moves}`;
    if (!grid) return;
    grid.innerHTML = "";
    memoryState.cards.forEach((card, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isOpen = card.matched || memoryState.flipped.includes(idx);
      btn.className = `memory-card${card.matched ? " matched" : isOpen ? " flipped" : ""}`;
      if (isOpen) {
        const img = document.createElement("img");
        img.src = `/Lochan-web/nicheone/assets/games/chao-garden-game/items/${card.name}.png`;
        img.alt = card.name;
        btn.appendChild(img);
      } else {
        btn.innerText = "?";
      }
      btn.onclick = () => flipMemoryCard(idx);
      grid.appendChild(btn);
    });
  };
  var flipMemoryCard = (idx) => {
    if (memoryState.locked) return;
    const card = memoryState.cards[idx];
    if (!card || card.matched || memoryState.flipped.includes(idx)) return;
    memoryState.flipped.push(idx);
    playSfx("pet");
    renderMemoryGrid();
    if (memoryState.flipped.length === 2) {
      memoryState.moves++;
      const [i1, i2] = memoryState.flipped;
      const c1 = memoryState.cards[i1];
      const c2 = memoryState.cards[i2];
      if (c1.name === c2.name) {
        c1.matched = true;
        c2.matched = true;
        memoryState.matched++;
        memoryState.flipped = [];
        playSfx("coin");
        renderMemoryGrid();
        if (memoryState.matched === 6) {
          gameData.rings += 150;
          showRings(gameData.rings);
          saveGame();
          playSfx("win");
          document.getElementById("memory-status").innerText = `Cleared in ${memoryState.moves} moves! +150 Rings!`;
        }
      } else {
        memoryState.locked = true;
        setTimeout(() => {
          memoryState.flipped = [];
          memoryState.locked = false;
          renderMemoryGrid();
        }, 650);
      }
    }
  };

  // Time Events, Weeds & Autonomous Behaviors
  var FALLBACK_START_DATE = "2025-08-16";
  var DAYS_TO_GET_RING_BONUS = 1;
  var RING_BONUS = 500;
  var RING_INCREASE = 20;
  var RING_INTERVAL_TIME = 60 * 1000;
  var BELLY_INTERVAL_TIME = 3 * 60 * 1000;
  var MOOD_INTERVAL_TIME = 5 * 60 * 1000;
  var moodInterval;
  var bellyInterval;
  var increaseRingsOvertime = () => {
    setInterval(() => {
      gameData.rings += RING_INCREASE;
      showRings(gameData.rings);
      saveGame();
    }, RING_INTERVAL_TIME);
  };
  var increaseRingsOnDailyLogin = () => {
    const lastLoginDate = new Date(gameData.lastLoginDate || FALLBACK_START_DATE);
    const currentDate = new Date();
    const diffInDays = (currentDate.getTime() - lastLoginDate.getTime()) / 1000 / 60 / 60 / 24;
    if (diffInDays >= DAYS_TO_GET_RING_BONUS) {
      gameData.rings += RING_BONUS;
      showRings(gameData.rings);
    }
    gameData.lastLoginDate = currentDate.toISOString().split("T")[0];
    saveGame();
  };
  var decreaseMoodOvertime = () => {
    moodInterval = setInterval(() => {
      const currentMood = gameData.chao[0].stats.mood.points;
      const penalty = (gameData.weeds || []).length >= 2 ? 2 : 1;
      if (currentMood > MIN_STAT_POINTS) {
        const drop = Math.min(currentMood, penalty);
        gameData.chao[0].stats.mood.points = currentMood - drop;
        updateStatBar("mood", -drop, true);
        saveGame();
      }
    }, MOOD_INTERVAL_TIME);
  };
  var decreaseBellyOvertime = () => {
    bellyInterval = setInterval(() => {
      const currentBelly = gameData.chao[0].stats.belly.points;
      if (currentBelly > MIN_STAT_POINTS) {
        gameData.chao[0].stats.belly.points = currentBelly - 1;
        updateStatBar("belly", -1, true);
        saveGame();
      }
    }, BELLY_INTERVAL_TIME);
  };
  var startWeedSpawner = () => {
    weedInterval = setInterval(() => {
      const hasStarted = document.getElementById("splash-screen")?.style.display === "none";
      if (!hasStarted || isMinigameOpen || isModalOpen) return;
      if ((gameData.weeds || []).length < 4 && Math.random() < 0.45) {
        gameData.weeds.push({
          id: uuidv4(),
          x: 225 + Math.floor(Math.random() * 250),
          y: 125 + Math.floor(Math.random() * 165)
        });
        saveGame();
      }
    }, 45000);
  };
  var startChaoBehaviors = () => {
    behaviorInterval = setInterval(() => {
      const hasStarted = document.getElementById("splash-screen")?.style.display === "none";
      if (!hasStarted || isMinigameOpen || isModalOpen) return;
      const chao = chaoMap[0];
      if (!chao || chao.movementData?.isPaused) return;
      const roll = Math.random();
      if (roll < 0.35) {
        chaoPauseUntil = Date.now() + 2600;
        changeChaoAnimation(chao.id, roll < 0.15 ? "napping" : "idle");
        const mood = gameData.chao[0].stats.mood.points;
        const belly = gameData.chao[0].stats.belly.points;
        if (belly <= 2) showChaoBubble("Hungry...");
        else if (mood >= 7) showChaoBubble(roll < 0.15 ? "Zzz~ ♥" : "Chao~ ♪");
        else if (roll < 0.15) showChaoBubble("Zzz...");
      }
    }, 9000);
  };

  // Utils
  var getOrderedElements = (fullElements) => fullElements.sort((a, b) => a.yE - b.yE);
  var getFullCharacterHitbox = (id) => {
    const character = chaoMap.find((chao) => chao.id === id) || chaoMap[0];
    const box = {
      xS: character.xS + 8,
      xE: character.xE - 8,
      yS: character.yE - COLLISION_SIZES.chao.height,
      yE: character.yE
    };
    return { 0: box, 1: box, 2: box, 3: box };
  };
  var uuidv4 = () => {
    return "10000000-1000-4000-8000-100000000000".replace(
      /[018]/g,
      (c) => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
    );
  };

  // Music
  var MUSIC = [
    {
      id: "tinyChaoGarden",
      name: "Tiny Chao Garden",
      track: deferredAudio("https://dl.dropboxusercontent.com/scl/fi/ev5vo13mb3i6la8xikit7/00.-Tiny-Chao-Garden.mp3?rlkey=w7e651g4sybx3v9voxphxui25&st=84u5luu1&dl=0")
    }
  ];
  var DEFAULT_TRACK_ID = "tinyChaoGarden";
  var syncAudioButton = () => {
    const btn = document.getElementById("audio-trigger");
    if (btn) btn.innerText = gameData?.isAudioActive !== false ? "🔊" : "🔇";
  };
  var toggleAudio = () => {
    gameData.isAudioActive = !gameData.isAudioActive;
    MUSIC.forEach((m) => {
      m.track.volume = gameData.isAudioActive ? 0.6 : 0;
    });
    syncAudioButton();
    saveGame();
  };
  var playMusic = (newTrackId) => {
    const selectedTrackId = newTrackId || gameData.trackPlayingId || DEFAULT_TRACK_ID;
    const selectedTrackData = MUSIC.find((track2) => track2.id === selectedTrackId);
    const track = selectedTrackData ? selectedTrackData.track : MUSIC[0].track;
    track.loop = true;
    track.volume = gameData?.isAudioActive !== false ? 0.6 : 0;
    track.play().catch(() => {});
    if (gameData.trackPlayingId !== selectedTrackId) {
      gameData.trackPlayingId = selectedTrackId;
      saveGame();
    }
  };

  return __toCommonJS(index_exports);
})();
