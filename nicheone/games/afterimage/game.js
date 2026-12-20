import { fitGameCanvas } from '/Lochan-web/nicheone/scripts/game-canvas.js?v=android-1';

(() => {
  const canvas = document.querySelector("#arena");
  const ctx = canvas.getContext("2d", { alpha: false });
  const startButton = document.querySelector("#start");
  const pauseButton = document.querySelector("#pause");
  const roster = document.querySelector("#roster");
  const overlay = document.querySelector("#overlay");
  const message = document.querySelector("#match-message");
  const clock = document.querySelector("#clock");
  const playerName = document.querySelector("#player-name");
  const cpuName = document.querySelector("#cpu-name");
  const playerHealth = document.querySelector("#player-health");
  const cpuHealth = document.querySelector("#cpu-health");
  if (!ctx) {
    startButton.disabled = true;
    message.textContent = "Canvas is required to play.";
    return;
  }

  const WIDTH = canvas.width;
  const baseHeight = canvas.height;
  const portrait = matchMedia("(max-width: 540px) and (orientation: portrait)");
  let arenaHeight = baseHeight;
  let floor = 354;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)");
  const fighters = {
    akari: { name: "Akari", accent: "#ff7898", coat: "#9b315c", trim: "#ffe2a0", hair: "#452445", speed: 300, reach: 78, damage: 10, recovery: 0.29, special: 16 },
    ren: { name: "Ren", accent: "#68e4eb", coat: "#286f89", trim: "#c8fbef", hair: "#284661", speed: 252, reach: 108, damage: 12, recovery: 0.36, special: 18 },
    goro: { name: "Goro", accent: "#ffd17e", coat: "#a45435", trim: "#fff2bd", hair: "#38253b", speed: 212, reach: 91, damage: 17, recovery: 0.53, special: 22 },
  };
  const keys = new Map([
    ["KeyA", "left"], ["ArrowLeft", "left"], ["KeyD", "right"], ["ArrowRight", "right"],
    ["KeyW", "jump"], ["ArrowUp", "jump"], ["KeyJ", "strike"], ["KeyK", "guard"], ["KeyL", "special"],
  ]);
  const held = new Map();
  const queued = new Set();
  const tapActions = new Set(["jump", "strike", "special"]);
  const shots = [];
  const sparks = [];
  const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
  const stage = document.createElement("canvas");
  stage.width = WIDTH;
  const scenery = stage.getContext("2d", { alpha: false });
  let state = "select";
  let player;
  let cpu;
  let seconds = 60;
  let frame = 0;
  let lastTime = 0;
  let age = 0;
  let cpuWait = 0;
  let cpuDefense = 0;
  let shake = 0;

  function paintStage() {
    const skylineOffset = floor - 354;
    const sunY = 140 + Math.round(skylineOffset * 0.5);
    const sky = scenery.createLinearGradient(0, 0, 0, floor);
    sky.addColorStop(0, "#17142d");
    sky.addColorStop(0.65, "#4e294d");
    sky.addColorStop(1, "#8a4469");
    scenery.fillStyle = sky;
    scenery.fillRect(0, 0, WIDTH, arenaHeight);
    scenery.fillStyle = "#f5a987";
    scenery.beginPath();
    scenery.arc(690, sunY, 103, 0, Math.PI * 2);
    scenery.fill();
    scenery.save();
    scenery.clip();
    scenery.fillStyle = "#ad5976";
    for (let y = 15; y <= 110; y += 11) scenery.fillRect(570, sunY + y, 250, 3 + (y - 15) / 16);
    scenery.restore();

    for (let layer = 0; layer < 2; layer += 1) {
      for (let i = 0; i < 20; i += 1) {
        const x = i * 52 - layer * 21;
        const w = 32 + (i * 13) % 31;
        const y = 181 + Math.round(skylineOffset * 0.78) + layer * 43 + (i * 47 + layer * 33) % 88;
        scenery.fillStyle = layer ? "#21172f" : "#482b4c";
        scenery.fillRect(x, y, w, floor - y);
        scenery.fillRect(x + 9, y - 9, 12, 9);
        scenery.fillStyle = layer ? "#b26381" : "#85526f";
        for (let row = y + 12; row < floor - 15; row += 13) {
          for (let column = x + 8; column < x + w - 6; column += 11) {
            if ((row + column + i) % 5 < 2) scenery.fillRect(column, row, 4, 3);
          }
        }
      }
    }
    scenery.fillStyle = "#30233c";
    scenery.fillRect(0, floor, WIDTH, arenaHeight - floor);
    scenery.fillStyle = "#e180a5";
    scenery.fillRect(0, floor, WIDTH, 3);
    scenery.strokeStyle = "#6d415f";
    scenery.beginPath();
    for (const offset of [17, 40, 71]) {
      const y = floor + offset;
      scenery.moveTo(0, y);
      scenery.lineTo(WIDTH, y);
    }
    for (let i = -6; i <= 6; i += 1) {
      scenery.moveTo(480 + i * 70, floor);
      scenery.lineTo(480 + i * 123, arenaHeight);
    }
    scenery.stroke();
  }

  function fitArena() {
    const height = portrait.matches ? 624 : baseHeight;
    const heightChanged = arenaHeight !== height;
    canvas.style.aspectRatio = `${WIDTH} / ${height}`;
    const resized = fitGameCanvas(canvas, ctx, WIDTH, height);
    if (!resized && !heightChanged && player) return;

    arenaHeight = height;
    floor = arenaHeight - 86;
    if (heightChanged) sparks.length = 0;
    stage.width = canvas.width;
    stage.height = canvas.height;
    scenery.setTransform(stage.width / WIDTH, 0, 0, stage.height / arenaHeight, 0, 0);
    paintStage();
    if (player) render();
  }

  function createFighter(style, x, face) {
    return { style, x, face, y: 0, vy: 0, health: 100, attack: null, cooldown: 0, specialDelay: 0, stun: 0, block: false, walking: false };
  }

  function chooseMatch() {
    const key = roster.querySelector("input:checked").value;
    const rival = { akari: "ren", ren: "goro", goro: "akari" }[key];
    player = createFighter(fighters[key], 265, 1);
    cpu = createFighter(fighters[rival], 695, -1);
    playerName.textContent = player.style.name;
    cpuName.textContent = cpu.style.name + " · CPU";
    seconds = 60;
    age = 0;
    shake = 0;
    cpuWait = 0.4;
    cpuDefense = 0;
    shots.length = sparks.length = 0;
    syncHud();
    render();
  }

  function syncHud() {
    if (playerHealth.value !== player.health) playerHealth.value = player.health;
    if (cpuHealth.value !== cpu.health) cpuHealth.value = cpu.health;
    const remaining = String(Math.ceil(seconds)).padStart(2, "0");
    if (clock.textContent !== remaining) clock.textContent = remaining;
  }

  function clearInputs() {
    held.clear();
    queued.clear();
    document.querySelectorAll("[data-held]").forEach(button => button.removeAttribute("data-held"));
  }

  function pressInput(source, action) {
    held.set(source, action);
    if (tapActions.has(action)) queued.add(action);
  }

  function setState(next, title, action) {
    state = next;
    const running = state === "playing";
    pauseButton.disabled = !running;
    roster.disabled = running || state === "paused";
    overlay.hidden = running;
    if (running) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
      canvas.focus({ preventScroll: true });
    } else {
      cancelAnimationFrame(frame);
      clearInputs();
      message.textContent = title;
      startButton.textContent = action;
      if (state !== "select" && !document.hidden) startButton.focus({ preventScroll: true });
    }
  }

  function pause() {
    if (state === "playing") setState("paused", "Paused", "Resume");
  }

  function beginAttack(fighter, type) {
    if (fighter.cooldown > 0 || fighter.stun > 0 || fighter.block || fighter.attack) return;
    const special = type === "special";
    if (special && fighter.specialDelay > 0) return;
    const windup = special ? 0.26 : 0.11;
    fighter.attack = { special, elapsed: 0, windup, fired: false };
    fighter.cooldown = special ? 0.78 : windup + fighter.style.recovery;
    if (special) fighter.specialDelay = 2;
  }

  function hit(target, power, direction, color) {
    const defended = target.block && target.face === -direction;
    target.health = Math.max(0, target.health - (defended ? Math.max(1, Math.floor(power * 0.18)) : power));
    target.stun = defended ? 0.08 : 0.18;
    if (!defended) target.attack = null;
    target.x = clamp(target.x + direction * (defended ? 8 : 22), 48, WIDTH - 48);
    shake = REDUCED.matches ? 0 : (defended ? 2 : 5);
    const count = REDUCED.matches ? 3 : 12;
    for (let i = 0; i < count; i += 1) {
      const angle = i * Math.PI * 2 / count;
      sparks.push({ x: target.x, y: floor - target.y - 58, vx: Math.cos(angle) * (90 + i * 9), vy: Math.sin(angle) * 145, age: 0, color: defended ? "#68e4eb" : color });
    }
  }

  function updateFighter(fighter, rival, move, guarding, dt) {
    fighter.face = fighter.x < rival.x ? 1 : -1;
    fighter.cooldown = Math.max(0, fighter.cooldown - dt);
    fighter.specialDelay = Math.max(0, fighter.specialDelay - dt);
    fighter.stun = Math.max(0, fighter.stun - dt);
    fighter.block = guarding && fighter.y === 0 && !fighter.attack && fighter.stun === 0;
    fighter.walking = Boolean(move && !fighter.block && !fighter.attack && !fighter.stun);
    if (fighter.walking) {
      const next = fighter.x + move * fighter.style.speed * dt;
      fighter.x = fighter.face === 1 ? clamp(next, 48, rival.x - 46) : clamp(next, rival.x + 46, WIDTH - 48);
    }
    if (fighter.y > 0 || fighter.vy > 0) {
      fighter.y = Math.max(0, fighter.y + fighter.vy * dt);
      fighter.vy = fighter.y ? fighter.vy - 1550 * dt : 0;
    }

    const attack = fighter.attack;
    if (!attack) return;
    attack.elapsed += dt;
    if (!attack.fired && attack.elapsed >= attack.windup) {
      attack.fired = true;
      if (attack.special) {
        shots.push({ owner: fighter, target: rival, x: fighter.x + fighter.face * 43, y: fighter.y + 61, direction: fighter.face });
      } else if (Math.abs(fighter.x - rival.x) <= fighter.style.reach && Math.abs(fighter.y - rival.y) < 75) {
        hit(rival, fighter.style.damage, fighter.face, fighter.style.accent);
      }
    }
    if (attack.elapsed >= attack.windup + 0.17) fighter.attack = null;
  }

  function tick(now) {
    if (state !== "playing") return;
    const dt = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;
    age += dt;
    seconds = Math.max(0, seconds - dt);
    shake = Math.max(0, shake - dt * 30);
    const input = new Set([...held.values(), ...queued]);
    queued.clear();
    if (input.has("jump") && !player.y && !player.stun && !player.attack && !input.has("guard")) player.vy = 610;
    if (!input.has("guard") && input.has("special")) beginAttack(player, "special");
    if (!input.has("guard") && input.has("strike")) beginAttack(player, "strike");
    updateFighter(player, cpu, Number(input.has("right")) - Number(input.has("left")), input.has("guard"), dt);

    const gap = Math.abs(player.x - cpu.x);
    cpuWait -= dt;
    cpuDefense = Math.max(0, cpuDefense - dt);
    if (cpuWait <= 0 && !cpu.attack && !cpu.stun) {
      cpu.block = false;
      if (gap <= cpu.style.reach + 10 && player.attack && Math.random() < 0.32) cpuDefense = 0.24;
      else if (gap <= cpu.style.reach) beginAttack(cpu, "strike");
      else if (gap > 170 && Math.random() < 0.38) beginAttack(cpu, "special");
      cpuWait = 0.21 + Math.random() * 0.38;
    }
    const cpuMove = gap > cpu.style.reach - 12 ? Math.sign(player.x - cpu.x) : 0;
    updateFighter(cpu, player, cpuMove, cpuDefense > 0, dt);

    for (let i = shots.length - 1; i >= 0; i -= 1) {
      const shot = shots[i];
      shot.x += shot.direction * 505 * dt;
      if (Math.abs(shot.x - shot.target.x) < 29 && Math.abs(shot.y - shot.target.y - 58) < 42) {
        hit(shot.target, shot.owner.style.special, shot.direction, shot.owner.style.accent);
        shots.splice(i, 1);
      } else if (shot.x < -40 || shot.x > WIDTH + 40) shots.splice(i, 1);
    }
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const spark = sparks[i];
      spark.age += dt;
      spark.x += spark.vx * dt;
      spark.y += spark.vy * dt;
      if (spark.age > 0.28) sparks.splice(i, 1);
    }
    syncHud();
    render();

    if (player.health <= 0 || cpu.health <= 0 || seconds <= 0) {
      const result = player.health === cpu.health ? "Draw" : player.health > cpu.health ? "You win" : "CPU wins";
      setState("finished", result, "Rematch");
      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function shape(fill, points) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.closePath();
    ctx.fill();
  }

  function drawFighter(fighter) {
    const { style, attack } = fighter;
    const step = fighter.walking && !REDUCED.matches ? Math.sin(age * 19) * 13 : 0;
    const extension = attack?.fired ? 31 : attack ? -10 : 0;
    const lean = fighter.stun ? -8 : fighter.block ? -3 : extension / 4;
    const hip = style === fighters.goro ? 25 : 19;
    ctx.fillStyle = "#100c1d90";
    ctx.beginPath();
    ctx.ellipse(fighter.x, floor + 2, 34 - fighter.y / 12, 7, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.save();
    ctx.translate(Math.round(fighter.x), Math.round(floor - fighter.y));
    ctx.scale(fighter.face, 1);
    shape("#171325", [-hip,-57, hip,-57,23+step,-11,34+step,-1,1+step,-1,-7,-32,-14-step,-1,-38-step,-1,-36-step,-10]);
    shape(style.coat, [-hip,-57, -5,-54,-9,-29,-20-step,-6,-29-step,-6]);
    shape(style.accent, [1,-51,17,-53,20+step,-12,10+step,-9]);
    shape("#171325", [-29,-96,30+lean,-94,hip+4,-51,-hip-5,-51]);
    shape(style.coat, [-22,-91,24+lean,-90,17,-57,-17,-57]);
    shape(style.accent, [-17,-89,1,-90,8,-57,-16,-61]);
    shape(style.trim, [-17,-64,17,-63,18,-58,-17,-58]);
    shape(style.trim, [3+lean,-98,16+lean,-94,9,-74,1,-82]);
    shape(style.accent, [-19,-89,-47-(step/3),-99,-29,-79,-52,-71,-20,-73]);
    shape("#171325", [8,-91,27,-88,40+extension,-80,48+extension,-72,39+extension,-65,25+extension,-69,8,-78]);
    shape(style.coat, [14,-86,25,-84,38+extension,-76,34+extension,-70,13,-77]);
    shape(style.trim, [37+extension,-78,46+extension,-76,47+extension,-70,37+extension,-68]);
    shape("#171325", [-17+lean,-135,17+lean,-134,22+lean,-108,12+lean,-94,-10+lean,-100]);
    shape("#f3b28f", [-8+lean,-127,14+lean,-126,17+lean,-108,9+lean,-101,-6+lean,-105]);
    const crown = style === fighters.ren
      ? [-21,-120,-16,-137,-3,-145,13,-143,23,-135,18,-124,3,-119,5,-129,-7,-125,-10,-111]
      : style === fighters.goro
        ? [-21,-120,-20,-137,-12,-144,15,-144,22,-135,20,-123,8,-125,-8,-118,-12,-108]
        : [-22,-116,-19,-133,-24,-142,-9,-139,-3,-152,7,-141,21,-145,23,-133,14,-119,14,-130,2,-120,-2,-130,-12,-113];
    ctx.save();
    ctx.translate(lean, 0);
    shape(style.hair, crown);
    ctx.fillStyle = "#fff2cb";
    ctx.fillRect(8, -115, 9, 3);
    ctx.fillStyle = style.accent;
    ctx.fillRect(13, -115, 3, 3);
    ctx.restore();
    if (fighter.block) {
      ctx.strokeStyle = "#68e4eb";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(13, -70, 58, -1.1, 1.1);
      ctx.stroke();
    } else if (attack) {
      ctx.strokeStyle = style.accent;
      ctx.lineWidth = attack.fired ? 5 : 2;
      ctx.beginPath();
      ctx.ellipse(attack.fired ? 46 : 25, -76, attack.fired ? 42 : 20, 29, -0.42, -1.3, 1.45);
      ctx.stroke();
    }
    ctx.restore();
  }

  function render() {
    ctx.drawImage(stage, 0, 0, WIDTH, arenaHeight);
    ctx.save();
    if (shake) ctx.translate(Math.sin(age * 128) * shake, 0);
    drawFighter(player);
    drawFighter(cpu);
    for (const shot of shots) {
      const y = floor - shot.y;
      shape(shot.owner.style.accent, [shot.x + shot.direction * 17,y, shot.x,y-10, shot.x-shot.direction*42,y, shot.x,y+10]);
      shape("#fff2cb", [shot.x+shot.direction*10,y, shot.x,y-4, shot.x-shot.direction*22,y, shot.x,y+4]);
    }
    for (const spark of sparks) {
      ctx.globalAlpha = 1 - spark.age / 0.28;
      ctx.fillStyle = spark.color;
      ctx.fillRect(spark.x, spark.y, 5, 3);
    }
    ctx.restore();
  }

  document.addEventListener("keydown", event => {
    if (event.code === "Escape") {
      if (state === "playing") pause();
      else if (state === "paused") setState("playing");
      return;
    }
    if (state !== "playing" || event.ctrlKey || event.metaKey || event.altKey || !keys.has(event.code)) return;
    event.preventDefault();
    pressInput(event.code, keys.get(event.code));
  });
  document.addEventListener("keyup", event => held.delete(event.code));
  window.addEventListener("blur", pause);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  for (const button of document.querySelectorAll("[data-input]")) {
    button.addEventListener("pointerdown", event => {
      if (state !== "playing") return;
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      pressInput(event.pointerId, button.dataset.input);
      button.setAttribute("data-held", "");
    });
    const release = event => {
      held.delete(event.pointerId);
      button.removeAttribute("data-held");
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
    button.addEventListener("keydown", event => {
      if (state !== "playing" || !["Space", "Enter"].includes(event.code)) return;
      pressInput(event.code, button.dataset.input);
    });
    button.addEventListener("blur", () => {
      if (held.get("Space") === button.dataset.input) held.delete("Space");
      if (held.get("Enter") === button.dataset.input) held.delete("Enter");
    });
  }
  roster.addEventListener("change", () => {
    chooseMatch();
    if (state === "finished") setState("select", "Choose your fighter", "Fight");
  });
  pauseButton.addEventListener("click", pause);
  startButton.addEventListener("click", () => {
    if (state !== "paused") chooseMatch();
    setState("playing");
  });
  portrait.addEventListener("change", fitArena);
  new ResizeObserver(fitArena).observe(canvas);
  window.addEventListener("resize", fitArena);
  fitArena();
  chooseMatch();
  startButton.textContent = "Fight";
  startButton.disabled = false;
})();
