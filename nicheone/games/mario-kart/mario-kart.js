import { fitGameCanvas } from '/Lochan-web/nicheone/scripts/game-canvas.js?v=android-1';

(() => {
  const BEST_KEY = 'nicheone-mk-best-ms-v1';
  const DRIVERS = [
    { id: 'mario', name: 'Mario', trait: 'All-Round', maxSpeed: 340, grip: 1.0, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/mario.webp', accent: '#EF4444' },
    { id: 'luigi', name: 'Luigi', trait: 'Pro Grip', maxSpeed: 335, grip: 1.15, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/luigi.webp', accent: '#22C55E' },
    { id: 'yoshi', name: 'Yoshi', trait: 'Fast Accel', maxSpeed: 332, grip: 1.18, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/yoshi.webp', accent: '#10B981' },
    { id: 'toad', name: 'Toad', trait: 'Nimble Steer', maxSpeed: 325, grip: 1.25, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/toad.webp', accent: '#3B82F6' },
    { id: 'peach', name: 'Peach', trait: 'Smooth Drift', maxSpeed: 336, grip: 1.12, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/peach.webp', accent: '#EC4899' },
    { id: 'bowser', name: 'Bowser', trait: 'Top Speed', maxSpeed: 360, grip: 0.88, img: '/Lochan-web/nicheone/assets/shrines/mario-kart/bowser.webp', accent: '#F97316' },
  ];

  const ITEM_SRCS = {
    banana: '/Lochan-web/nicheone/assets/shrines/mario-kart/banana.webp',
    redShell: '/Lochan-web/nicheone/assets/shrines/mario-kart/redShell.webp',
    spinyShell: '/Lochan-web/nicheone/assets/shrines/mario-kart/spinyShell.webp',
    mushroom: '/Lochan-web/nicheone/assets/shrines/mario-kart/mushroom.webp',
    star: '/Lochan-web/nicheone/assets/shrines/mario-kart/star.webp',
  };

  const sprites = {};
  const keys = {};
  let canvas, ctx;
  let skyGradient;
  let trackVisible = true;
  const trackWidth = 500;
  let trackHeight = 288;
  let horizon = 94;
  let audioEnabled = true;
  let audioCtx = null;

  let state = {
    phase: 'menu', // menu | countdown | racing | finish
    selectedDriverId: 'mario',
    countdownTimer: 0,
    lastCountdownBeep: 4,
    raceMs: 0,
    lap: 1,
    totalLaps: 3,
    lapLength: 2600,
    distance: 0,
    curve: 0,
    curveTarget: 0,
    curveTimer: 0,
    playerX: 0, // -1 .. +1 across road width
    speed: 0,
    boostTimer: 0,
    starTimer: 0,
    spinTimer: 0,
    heldItem: 'mushroom',
    coins: 0,
    score: 0,
    entities: [],
    rivals: [],
    spawnDist: 280,
    lastTick: 0,
    rafId: null,
  };

  function playTone (freq, dur, type = 'square', vol = 0.05) {
    if (!audioEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch {}
  }

  async function preloadAssets () {
    DRIVERS.forEach((d) => {
      const img = new Image();
      img.src = d.img;
      sprites[`driver_${d.id}`] = img;
    });
    Object.entries(ITEM_SRCS).forEach(([k, src]) => {
      const img = new Image();
      img.src = src;
      sprites[k] = img;
    });
    const start = document.getElementById('mk-start-btn');
    try {
      await Promise.all(Object.values(sprites).map(img => img.decode()));
      render();
      start.textContent = 'Start Race!';
      start.addEventListener('click', startRace);
    } catch {
      start.textContent = 'Retry loading';
      start.addEventListener('click', () => location.reload());
    }
    start.disabled = false;
  }

  function renderDriverSelect () {
    const grid = document.getElementById('mk-driver-grid');
    if (!grid) return;
    grid.innerHTML = '';
    DRIVERS.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mk-driver-card${state.selectedDriverId === d.id ? ' selected' : ''}`;
      btn.dataset.driver = d.id;
      btn.innerHTML = `
        <img src="${d.img}" alt="${d.name}" />
        <span class="mk-driver-meta">
          <span class="mk-driver-name">${d.name}</span>
          <span class="mk-driver-stat">${d.trait}</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        state.selectedDriverId = d.id;
        renderDriverSelect();
        render();
        playTone(660, 0.06, 'triangle');
      });
      grid.appendChild(btn);
    });
  }

  function formatMs (ms) {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    const tenths = Math.floor((ms % 1000) / 100);
    return `${min}:${String(sec).padStart(2, '0')}.${tenths}`;
  }

  function resetRaceState () {
    state.raceMs = 0;
    state.lap = 1;
    state.distance = 0;
    state.curve = 0;
    state.curveTarget = 0;
    state.curveTimer = 1.8;
    state.playerX = 0;
    state.speed = 0;
    state.boostTimer = 0;
    state.starTimer = 0;
    state.spinTimer = 0;
    state.heldItem = 'mushroom';
    state.coins = 0;
    state.score = 0;
    state.entities = [];
    state.spawnDist = 300;
    state.lastCountdownBeep = 4;

    const otherDrivers = DRIVERS.filter((d) => d.id !== state.selectedDriverId).slice(0, 3);
    state.rivals = otherDrivers.map((d, idx) => ({
      id: d.id,
      name: d.name,
      lane: (idx - 1) * 0.45,
      targetLane: (idx - 1) * 0.45,
      relDist: 160 + idx * 180,
      baseSpeed: 245 + idx * 14,
      imgKey: `driver_${d.id}`,
    }));
  }

  function startRace () {
    resetRaceState();
    state.phase = 'countdown';
    state.countdownTimer = 2.6;
    document.getElementById('mk-menu-overlay')?.classList.add('hidden');
    document.getElementById('mk-finish-overlay')?.classList.add('hidden');
    playTone(523, 0.09);
    resumeRaceLoop();
  }

  function backToMenu () {
    state.phase = 'menu';
    stopRaceLoop();
    document.getElementById('mk-finish-overlay')?.classList.add('hidden');
    document.getElementById('mk-menu-overlay')?.classList.remove('hidden', 'mk-ready');
    document.querySelector('.mk-driver-card.selected')?.focus({ preventScroll: true });
    render();
  }

  function useHeldItem () {
    if (state.phase !== 'racing' || !state.heldItem) return;
    if (state.heldItem === 'mushroom') {
      state.boostTimer = 2.0;
      playTone(784, 0.14, 'sawtooth', 0.06);
      setTimeout(() => playTone(1046, 0.18, 'triangle', 0.06), 70);
    } else if (state.heldItem === 'star') {
      state.starTimer = 4.2;
      state.boostTimer = Math.max(state.boostTimer, 2.2);
      playTone(988, 0.1, 'square');
      setTimeout(() => playTone(1319, 0.2, 'square'), 80);
    }
    state.heldItem = null;
  }

  function spawnEntity () {
    const roll = Math.random();
    let kind = 'banana';
    if (roll < 0.34) kind = 'coin';
    else if (roll < 0.46) kind = 'mushroom';
    else if (roll < 0.51) kind = 'star';
    else if (roll < 0.72) kind = 'banana';
    else if (roll < 0.90) kind = 'redShell';
    else kind = 'spinyShell';

    state.entities.push({
      kind,
      lane: (Math.random() - 0.5) * 1.56,
      vx: kind === 'redShell' ? (Math.random() > 0.5 ? 0.35 : -0.35) : 0,
      z: 950,
    });
  }

  function finishRace () {
    state.phase = 'finish';
    let bestMs = Number(localStorage.getItem(BEST_KEY) || 0);
    if (!bestMs || state.raceMs < bestMs) {
      bestMs = Math.round(state.raceMs);
      localStorage.setItem(BEST_KEY, String(bestMs));
    }
    const aheadCount = state.rivals.filter((r) => r.relDist > 60).length;
    const place = `${aheadCount + 1}${aheadCount === 0 ? 'st' : aheadCount === 1 ? 'nd' : aheadCount === 2 ? 'rd' : 'th'}`;

    document.getElementById('mk-finish-place').innerText = place;
    document.getElementById('mk-finish-time').innerText = formatMs(state.raceMs);
    document.getElementById('mk-finish-score').innerText = String(state.score);
    document.getElementById('mk-finish-best').innerText = `Best Time: ${formatMs(bestMs)} · Coins: ${state.coins}`;
    document.getElementById('mk-finish-overlay')?.classList.remove('hidden');
    playTone(784, 0.1);
    setTimeout(() => playTone(1046, 0.25), 110);
  }

  function update (dt) {
    if (state.phase === 'countdown') {
      state.countdownTimer -= dt;
      const ceilNum = Math.ceil(state.countdownTimer);
      if (ceilNum < state.lastCountdownBeep && ceilNum >= 1) {
        state.lastCountdownBeep = ceilNum;
        playTone(440, 0.08);
      }
      if (state.countdownTimer <= 0) {
        state.phase = 'racing';
        state.speed = 180;
        playTone(880, 0.22);
      }
      return;
    }

    if (state.phase !== 'racing') return;

    const driver = DRIVERS.find((d) => d.id === state.selectedDriverId) || DRIVERS[0];
    state.raceMs += dt * 1000;

    if (state.boostTimer > 0) state.boostTimer = Math.max(0, state.boostTimer - dt);
    if (state.starTimer > 0) state.starTimer = Math.max(0, state.starTimer - dt);
    if (state.spinTimer > 0) state.spinTimer = Math.max(0, state.spinTimer - dt);

    // Steering & Road Curvature
    const steerLeft = keys['arrowleft'] || keys['a'];
    const steerRight = keys['arrowright'] || keys['d'];
    const accel = keys['arrowup'] || keys['w'] || (!keys['arrowdown'] && !keys['s']);
    const brake = keys['arrowdown'] || keys['s'];

    const coinBonus = Math.min(35, state.coins * 3);
    const boostAdd = state.boostTimer > 0 || state.starTimer > 0 ? 150 : 0;
    const offRoadPenalty = Math.abs(state.playerX) > 0.96 && state.starTimer <= 0 && state.boostTimer <= 0 ? 0.56 : 1;
    const targetTop = (driver.maxSpeed + coinBonus + boostAdd) * offRoadPenalty;

    if (state.spinTimer > 0) {
      state.speed = Math.max(70, state.speed - 280 * dt);
    } else if (brake) {
      state.speed = Math.max(90, state.speed - 260 * dt);
    } else if (accel) {
      const rate = state.boostTimer > 0 ? 480 : 210;
      if (state.speed < targetTop) state.speed = Math.min(targetTop, state.speed + rate * dt);
      else state.speed = Math.max(targetTop, state.speed - 170 * dt);
    }

    const steerRate = 1.65 * driver.grip * (state.speed / 260);
    if (steerLeft) state.playerX -= steerRate * dt;
    if (steerRight) state.playerX += steerRate * dt;
    // Centrifugal curve drift
    state.playerX -= state.curve * (state.speed / 350) * 0.42 * dt;
    state.playerX = Math.max(-1.35, Math.min(1.35, state.playerX));

    // Gentle track bends
    state.curveTimer -= dt;
    if (state.curveTimer <= 0) {
      state.curveTimer = 2.2 + Math.random() * 2.2;
      state.curveTarget = (Math.random() - 0.5) * 1.1;
    }
    state.curve += (state.curveTarget - state.curve) * Math.min(1, dt * 1.8);

    const stepDist = state.speed * dt;
    state.distance += stepDist;
    state.score += Math.round(stepDist * 0.12);

    // Spawn ahead items/obstacles
    state.spawnDist -= stepDist;
    if (state.spawnDist <= 0) {
      spawnEntity();
      state.spawnDist = Math.max(125, 220 - state.lap * 25 + Math.random() * 90);
    }

    // Move & collide entities
    const remaining = [];
    for (const ent of state.entities) {
      ent.z -= stepDist * 1.05;
      if (ent.vx) {
        ent.lane += ent.vx * dt;
        if (ent.lane > 0.85 || ent.lane < -0.85) ent.vx *= -1;
      }
      if (ent.z <= 85 && ent.z >= 10 && Math.abs(ent.lane - state.playerX) < 0.27) {
        if (ent.kind === 'coin') {
          state.coins += 1;
          state.score += 150;
          playTone(988, 0.06);
          setTimeout(() => playTone(1319, 0.1, 'square', 0.04), 50);
        } else if (ent.kind === 'mushroom') {
          if (!state.heldItem) state.heldItem = 'mushroom';
          else state.boostTimer = 1.8;
          state.score += 120;
          playTone(784, 0.12, 'triangle');
        } else if (ent.kind === 'star') {
          state.heldItem = 'star';
          state.score += 250;
          playTone(1046, 0.14);
        } else {
          // Hazard
          if (state.starTimer > 0) {
            state.score += 200;
            playTone(660, 0.08);
          } else if (state.spinTimer <= 0) {
            state.spinTimer = 0.65;
            state.speed *= 0.45;
            playTone(196, 0.18, 'sawtooth', 0.06);
          }
        }
        continue;
      }
      if (ent.z > -40) remaining.push(ent);
    }
    state.entities = remaining;

    // Rival karts advance along road
    state.rivals.forEach((r, idx) => {
      const rivalSpeed = r.baseSpeed + Math.sin(state.raceMs * 0.002 + idx) * 28;
      r.relDist += (rivalSpeed - state.speed) * dt;
      if (Math.abs(r.lane - r.targetLane) < 0.05) {
        r.targetLane = (Math.random() - 0.5) * 1.2;
      }
      r.lane += (r.targetLane - r.lane) * Math.min(1, dt * 1.5);
      // Wrap rival relative distance smoothly within visible race pack
      if (r.relDist < -220) r.relDist = 780;
      if (r.relDist > 920) r.relDist = 850;
      // Gentle bump if colliding with player
      if (Math.abs(r.relDist - 40) < 42 && Math.abs(r.lane - state.playerX) < 0.25) {
        const push = state.playerX < r.lane ? -0.14 : 0.14;
        state.playerX = Math.max(-1.2, Math.min(1.2, state.playerX + push));
        if (state.starTimer > 0) {
          r.relDist -= 140;
          state.score += 180;
        }
      }
    });

    // Lap progress check
    const newLap = Math.floor(state.distance / state.lapLength) + 1;
    if (newLap > state.lap) {
      if (newLap > state.totalLaps) {
        finishRace();
      } else {
        state.lap = newLap;
        playTone(659, 0.08);
        setTimeout(() => playTone(988, 0.18), 80);
      }
    }
  }

  function render () {
    const W = trackWidth;
    const H = trackHeight;

    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, W, horizon);

    // Distant hills
    const hillShift = -state.curve * 40;
    ctx.fillStyle = '#0F766E';
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (let x = -40; x <= W + 40; x += 50) {
      const y = horizon - 14 - Math.abs(Math.sin((x - hillShift) * 0.02)) * 20;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, horizon);
    ctx.closePath();
    ctx.fill();

    // Pseudo-3D Grass & Road Slices
    const roadBottomW = 410;
    const roadTopW = 68;
    const stripCount = 48;
    const sliceH = (H - horizon) / stripCount;
    const visibleDistance = 960;
    const lapDist = state.distance % state.lapLength;

    for (let i = 0; i < stripCount; i++) {
      const t0 = i / stripCount;
      const p = t0 * t0; // perspective curve
      const y = horizon + i * sliceH;
      // Move the 21 bands at the same speed as the scenery to avoid strobing.
      const stripe = Math.floor((state.distance / visibleDistance + 1 - t0) * 21) % 2 === 0;

      const roadW = roadTopW + (roadBottomW - roadTopW) * p;
      const curveOffset = state.curve * 75 * (1 - p) * (1 - p);
      const center = W / 2 - state.playerX * 145 * p + curveOffset;
      const xLeft = center - roadW / 2;

      // Draw only the exposed edges, with a small overlap to avoid seams.
      const rumbleW = Math.max(4, roadW * 0.065);
      const xRight = xLeft + roadW;
      ctx.fillStyle = stripe ? '#22C55E' : '#16A34A';
      if (xLeft > rumbleW) ctx.fillRect(0, y, xLeft - rumbleW + 1, sliceH + 1);
      if (xRight + rumbleW < W) ctx.fillRect(xRight + rumbleW - 1, y, W - xRight - rumbleW + 1, sliceH + 1);
      ctx.fillStyle = stripe ? '#EF4444' : '#FFFFFF';
      ctx.fillRect(xLeft - rumbleW, y, rumbleW + 1, sliceH + 1);
      ctx.fillRect(xRight - 1, y, rumbleW + 1, sliceH + 1);

      // Asphalt
      ctx.fillStyle = stripe ? '#334155' : '#3B495E';
      ctx.fillRect(xLeft, y, roadW, sliceH + 1);

      // Center lane dashes
      if (stripe) {
        ctx.fillStyle = '#F8FAFC';
        const dashW = Math.max(2, roadW * 0.025);
        ctx.fillRect(center - dashW / 2, y, dashW, sliceH + 1);
      }

      // Start/Finish checkered line near lap seam
      if (lapDist < 220 && t0 > 0.72 && t0 < 0.86) {
        ctx.fillStyle = (Math.floor(xLeft / 12) + i) % 2 === 0 ? '#FFFFFF' : '#0F172A';
        ctx.fillRect(xLeft, y, roadW, sliceH + 1);
      }
    }

    // Project road coordinates helper
    function projectZ (z) {
      const norm = Math.max(0.02, Math.min(1, 1 - z / visibleDistance));
      const p = norm * norm;
      const y = horizon + (H - horizon) * norm;
      const roadW = roadTopW + (roadBottomW - roadTopW) * p;
      const curveOffset = state.curve * 75 * (1 - p) * (1 - p);
      const center = W / 2 - state.playerX * 145 * p + curveOffset;
      return { y, roadW, center, p };
    }

    // Depth-sorted entities + rivals
    const drawables = [];
    state.entities.forEach((ent) => {
      if (ent.z > 20 && ent.z < 940) drawables.push({ kind: 'entity', z: ent.z, data: ent });
    });
    state.rivals.forEach((r) => {
      if (r.relDist > 15 && r.relDist < 920) drawables.push({ kind: 'rival', z: r.relDist, data: r });
    });
    drawables.sort((a, b) => b.z - a.z);

    drawables.forEach((obj) => {
      const proj = projectZ(obj.z);
      const scale = 0.25 + proj.p * 0.95;
      if (obj.kind === 'entity') {
        const ent = obj.data;
        const sx = proj.center + ent.lane * (proj.roadW * 0.44);
        const sy = proj.y;
        if (ent.kind === 'coin') {
          const r = 13 * scale;
          ctx.save();
          ctx.fillStyle = '#FACC15';
          ctx.strokeStyle = '#92400E';
          ctx.lineWidth = Math.max(1.5, 2.5 * scale);
          ctx.beginPath();
          ctx.ellipse(sx, sy - r, r * 0.72, r, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        } else {
          const img = sprites[ent.kind];
          const sz = 36 * scale;
          if (img?.naturalWidth) {
            ctx.drawImage(img, sx - sz / 2, sy - sz, sz, sz);
          }
        }
      } else {
        const r = obj.data;
        const sx = proj.center + r.lane * (proj.roadW * 0.44);
        const sy = proj.y;
        const sz = 52 * scale;
        const img = sprites[r.imgKey];
        if (img?.naturalWidth) {
          ctx.save();
          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.beginPath();
          ctx.ellipse(sx, sy, sz * 0.42, sz * 0.14, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.drawImage(img, sx - sz / 2, sy - sz * 0.95, sz, sz);
          ctx.restore();
        }
      }
    });

    // Player Kart at foreground bottom
    const playerImg = sprites[`driver_${state.selectedDriverId}`];
    const px = W / 2;
    const py = H - 36;
    const bob = state.speed > 20 ? Math.sin(state.raceMs * 0.04) * 2 : 0;
    const spinRot = state.spinTimer > 0 ? state.spinTimer * 18 : ((keys['arrowright'] || keys['d']) ? 0.08 : (keys['arrowleft'] || keys['a']) ? -0.08 : 0);

    ctx.save();
    ctx.translate(px, py + bob);
    ctx.rotate(spinRot);
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 14, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Turbo / Star aura
    if (state.starTimer > 0) {
      ctx.strokeStyle = `hsl(${(state.raceMs * 0.6) % 360}, 95%, 60%)`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -14, 34, 0, Math.PI * 2);
      ctx.stroke();
    } else if (state.boostTimer > 0) {
      ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.lineTo(14, 10);
      ctx.lineTo(0, 32 + Math.random() * 12);
      ctx.closePath();
      ctx.fill();
    }
    if (playerImg?.naturalWidth) {
      ctx.drawImage(playerImg, -30, -44, 60, 60);
    }
    ctx.restore();

    // Speed lines during turbo
    if (state.boostTimer > 0 || state.starTimer > 0) {
      ctx.strokeStyle = 'rgba(214, 255, 43, 0.38)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const lx = (i * 93 + (state.raceMs * 0.2) % 90) % W;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx + (lx < W / 2 ? -25 : 25), H);
        ctx.stroke();
      }
    }

    // HUD Bar (top left & progress)
    if (state.phase === 'racing' || state.phase === 'countdown') {
      ctx.fillStyle = 'rgba(6, 14, 46, 0.85)';
      ctx.fillRect(8, 6, 255, 36);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(8, 6, 255, 36);

      ctx.fillStyle = '#D6FF2B';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`LAP ${Math.min(state.lap, state.totalLaps)}/${state.totalLaps}`, 16, 22);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`${Math.round(state.speed * 0.55)} km/h  |  COINS ${state.coins}`, 82, 22);
      ctx.fillStyle = '#93C5FD';
      ctx.font = '11px monospace';
      ctx.fillText(`TIME ${formatMs(state.raceMs)}  |  PTS ${state.score}`, 16, 36);

      // Held item box
      ctx.fillStyle = 'rgba(6, 14, 46, 0.9)';
      ctx.fillRect(272, 6, 40, 36);
      ctx.strokeStyle = state.heldItem ? '#D6FF2B' : '#475569';
      ctx.strokeRect(272, 6, 40, 36);
      if (state.heldItem && sprites[state.heldItem]?.naturalWidth) {
        ctx.drawImage(sprites[state.heldItem], 278, 10, 28, 28);
      }

      if (state.phase === 'countdown') {
        const num = Math.max(1, Math.ceil(state.countdownTimer));
        ctx.fillStyle = 'rgba(6, 14, 46, 0.45)';
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#D6FF2B';
        ctx.strokeStyle = '#0D0E12';
        ctx.lineWidth = 5;
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeText(String(num), W / 2, H / 2 + 12);
        ctx.fillText(String(num), W / 2, H / 2 + 12);
        ctx.textAlign = 'left';
      }
    }
  }

  function loop (ts) {
    state.rafId = null;
    if (!state.lastTick) state.lastTick = ts;
    const dt = Math.min(0.05, (ts - state.lastTick) / 1000);
    state.lastTick = ts;
    update(dt);
    render();
    if (state.phase !== 'finish') state.rafId = window.requestAnimationFrame(loop);
  }

  function resumeRaceLoop () {
    if (state.rafId !== null || !trackVisible || document.hidden || (state.phase !== 'countdown' && state.phase !== 'racing')) return;
    state.lastTick = 0;
    state.rafId = window.requestAnimationFrame(loop);
  }

  function stopRaceLoop () {
    if (state.rafId !== null) window.cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }

  function init () {
    canvas = document.getElementById('mk-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    const fitTrack = () => {
      trackHeight = canvas.clientHeight || 288;
      // Older Android browsers return unzoomed bounds inside the mobile console.
      const zoom = parseFloat(getComputedStyle(canvas.closest('#switch-screen')).zoom) || 1;
      if (!fitGameCanvas(canvas, ctx, trackWidth, trackHeight, canvas.clientWidth * zoom) && skyGradient) return;
      horizon = Math.round(trackHeight * 94 / 288);
      skyGradient = ctx.createLinearGradient(0, 0, 0, horizon);
      skyGradient.addColorStop(0, '#1D4ED8');
      skyGradient.addColorStop(0.65, '#38BDF8');
      skyGradient.addColorStop(1, '#BAE6FD');
      render();
    };
    new ResizeObserver(fitTrack).observe(canvas);
    window.addEventListener('resize', fitTrack);
    fitTrack();
    preloadAssets();
    renderDriverSelect();
    new IntersectionObserver(([entry]) => {
      trackVisible = entry.isIntersecting;
      if (trackVisible) resumeRaceLoop();
      else stopRaceLoop();
    }).observe(canvas);

    const navKeys = new Set(['arrowleft', 'arrowright', 'arrowup', 'arrowdown', ' ']);
    window.addEventListener('keydown', (e) => {
      const k = e.key?.toLowerCase();
      if (!k) return;
      if (state.phase === 'racing' && navKeys.has(k)) e.preventDefault();
      keys[k] = true;
      if (k === ' ' || k === 'shift') useHeldItem();
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key?.toLowerCase();
      if (k) keys[k] = false;
    });

    document.getElementById('mk-restart-btn')?.addEventListener('click', startRace);
    document.getElementById('mk-menu-btn')?.addEventListener('click', backToMenu);
    document.getElementById('mk-driver-select')?.addEventListener('click', backToMenu);
    document.getElementById('mk-boost-btn')?.addEventListener('click', useHeldItem);
    document.getElementById('mk-sound-btn')?.addEventListener('click', (e) => {
      audioEnabled = !audioEnabled;
      e.target.innerText = audioEnabled ? 'SFX ON' : 'SFX OFF';
    });

    const bindHold = (id, keyName) => {
      const el = document.getElementById(id);
      if (!el) return;
      const release = () => { keys[keyName] = false; };
      el.addEventListener('pointerdown', event => {
        el.setPointerCapture(event.pointerId);
        keys[keyName] = true;
      });
      for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(type, release);
      window.addEventListener('blur', release);
    };
    bindHold('mk-left-btn', 'arrowleft');
    bindHold('mk-right-btn', 'arrowright');

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopRaceLoop();
      else resumeRaceLoop();
    });
  }

  window.MarioKartGame = {
    init,
    startRace,
    useHeldItem,
    getState: () => state,
    setKey: (k, v) => { keys[k] = v; },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

