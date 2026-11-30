// ============================================================================
// NEON RUSH - Complete Game Engine
// A top-down 2D arcade racing game using Canvas API
// ============================================================================

// ============================================================================
// 1. CONFIGURATION & CONSTANTS
// ============================================================================

const CONFIG = {
    TRACK_WIDTH: 110,
    CAR_WIDTH: 20,
    CAR_LENGTH: 36,
    LAPS: 3,
    COUNTDOWN_TIME: 3,
    STARTING_MONEY: 5000,
    REWARDS: [2000, 1200, 800, 400],
    CAMERA_SMOOTH: 0.08,
    WORLD_SCALE: 1.0,
};

// ============================================================================
// 2. CAR DEFINITIONS
// ============================================================================

const CARS = [
    {
        id: 0, name: "SPARK",
        maxSpeed: 5.5, accel: 0.065, handling: 0.042,
        price: 0,
        colors: ["#00C8FF", "#FF3CAC", "#00FF88", "#FFD700", "#FF6B35"]
    },
    {
        id: 1, name: "VENOM",
        maxSpeed: 6.2, accel: 0.055, handling: 0.038,
        price: 3000,
        colors: ["#FF3CAC", "#00C8FF", "#8B5CF6", "#FF0000", "#FFFFFF"]
    },
    {
        id: 2, name: "PHANTOM",
        maxSpeed: 5.8, accel: 0.075, handling: 0.044,
        price: 5000,
        colors: ["#8B5CF6", "#00C8FF", "#FF3CAC", "#00FF88", "#FFD700"]
    },
    {
        id: 3, name: "THUNDER",
        maxSpeed: 7.0, accel: 0.05, handling: 0.034,
        price: 10000,
        colors: ["#FFD700", "#FF3CAC", "#00C8FF", "#FF6B35", "#FFFFFF"]
    },
    {
        id: 4, name: "ECLIPSE",
        maxSpeed: 6.5, accel: 0.07, handling: 0.046,
        price: 15000,
        colors: ["#FFFFFF", "#00C8FF", "#FF3CAC", "#8B5CF6", "#00FF88"]
    },
];

// ============================================================================
// 3. TRACK DEFINITIONS
// ============================================================================

const TRACKS = [
    {
        name: "NEON CITY",
        desc: "Circuito urbano noturno",
        waypoints: [
            { x: 400, y: 300 }, { x: 800, y: 300 }, { x: 1100, y: 300 }, { x: 1300, y: 400 },
            { x: 1400, y: 600 }, { x: 1400, y: 900 }, { x: 1300, y: 1100 }, { x: 1100, y: 1200 },
            { x: 800, y: 1200 }, { x: 600, y: 1300 }, { x: 400, y: 1200 }, { x: 250, y: 1050 },
            { x: 200, y: 850 }, { x: 200, y: 600 }, { x: 250, y: 400 }
        ],
        roadWidth: 120,
        laps: CONFIG.LAPS,
        theme: {
            ground: '#0a0f1a',
            road: '#1a1f2e',
            roadEdge: '#00C8FF',
            marking: '#283040',
            offroad: '#0d1220',
            decorColor: '#00C8FF',
            buildings: true
        }
    },
    {
        name: "DESERT RUN",
        desc: "Alta velocidade no deserto",
        waypoints: [
            { x: 400, y: 400 }, { x: 900, y: 300 }, { x: 1400, y: 300 }, { x: 1700, y: 400 },
            { x: 1850, y: 600 }, { x: 1850, y: 900 }, { x: 1700, y: 1100 }, { x: 1400, y: 1200 },
            { x: 1100, y: 1250 }, { x: 800, y: 1200 }, { x: 500, y: 1100 }, { x: 300, y: 900 },
            { x: 250, y: 650 }, { x: 300, y: 450 }
        ],
        roadWidth: 140,
        laps: CONFIG.LAPS,
        theme: {
            ground: '#1a150d',
            road: '#2a2318',
            roadEdge: '#FFD700',
            marking: '#3a3020',
            offroad: '#15100a',
            decorColor: '#FF6B35',
            buildings: false
        }
    },
    {
        name: "NIGHT CIRCUIT",
        desc: "Circuito técnico noturno",
        waypoints: [
            { x: 350, y: 500 }, { x: 550, y: 300 }, { x: 800, y: 250 }, { x: 1050, y: 300 },
            { x: 1200, y: 450 }, { x: 1150, y: 650 }, { x: 1300, y: 800 }, { x: 1500, y: 850 },
            { x: 1550, y: 1050 }, { x: 1400, y: 1200 }, { x: 1150, y: 1250 }, { x: 900, y: 1200 },
            { x: 750, y: 1050 }, { x: 600, y: 1150 }, { x: 400, y: 1100 }, { x: 250, y: 900 },
            { x: 200, y: 700 }
        ],
        roadWidth: 110,
        laps: CONFIG.LAPS,
        theme: {
            ground: '#0a0a14',
            road: '#181828',
            roadEdge: '#FF3CAC',
            marking: '#252540',
            offroad: '#08081a',
            decorColor: '#8B5CF6',
            buildings: true
        }
    }
];

// ============================================================================
// 4. GAME STATE
// ============================================================================

const gameState = {
    screen: 'menu',
    money: CONFIG.STARTING_MONEY,
    ownedCars: [0],
    selectedCar: 0,
    selectedColor: 0,
    carColors: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 },
    bestTimes: {},
    totalRaces: 0,
    totalWins: 0,
    // Runtime race state
    racing: false,
    paused: false,
    raceTime: 0,
    currentTrack: 0,
    // Championship
    champActive: false,
    champTrackIndex: 0,
    champPoints: 0,
    champResults: [],
};

// ============================================================================
// 5. SAVE / LOAD SYSTEM
// ============================================================================

const SAVE_KEY = 'neonrush_save';

function saveGame() {
    try {
        const data = {
            money: gameState.money,
            ownedCars: gameState.ownedCars,
            selectedCar: gameState.selectedCar,
            carColors: gameState.carColors,
            bestTimes: gameState.bestTimes,
            totalRaces: gameState.totalRaces,
            totalWins: gameState.totalWins,
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (e) {
        console.warn('Failed to save game:', e);
    }
}

function loadGame() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (data.money !== undefined) gameState.money = data.money;
        if (data.ownedCars) gameState.ownedCars = data.ownedCars;
        if (data.selectedCar !== undefined) gameState.selectedCar = data.selectedCar;
        if (data.carColors) gameState.carColors = data.carColors;
        if (data.bestTimes) gameState.bestTimes = data.bestTimes;
        if (data.totalRaces !== undefined) gameState.totalRaces = data.totalRaces;
        if (data.totalWins !== undefined) gameState.totalWins = data.totalWins;
    } catch (e) {
        console.warn('Failed to load game:', e);
    }
}

function resetProgress() {
    if (!confirm('Resetar todo o progresso? Isso não pode ser desfeito!')) return;
    localStorage.removeItem(SAVE_KEY);
    gameState.money = CONFIG.STARTING_MONEY;
    gameState.ownedCars = [0];
    gameState.selectedCar = 0;
    gameState.selectedColor = 0;
    gameState.carColors = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    gameState.bestTimes = {};
    gameState.totalRaces = 0;
    gameState.totalWins = 0;
    gameState.champActive = false;
    gameState.champTrackIndex = 0;
    gameState.champPoints = 0;
    gameState.champResults = [];
    updateMoneyDisplays();
    initSettings();
}

// ============================================================================
// 6. AUDIO ENGINE (Web Audio API)
// ============================================================================

let audioCtx = null;
let sfxEnabled = true;
let musicEnabled = true;
let vibrationEnabled = true;
let engineOsc = null;
let engineGain = null;
let engineRunning = false;

function ensureAudioContext() {
    if (!audioCtx) {
        try {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function playCountdownBeep(high) {
    if (!sfxEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = high ? 880 : 440;
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.25);
    } catch (e) { /* ignore audio errors */ }
}

function playNitroSound() {
    if (!sfxEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
        const bufferSize = ctx.sampleRate * 0.5;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 2000;
        filter.Q.value = 1.5;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start(ctx.currentTime);
    } catch (e) { /* ignore audio errors */ }
}

function playCollision() {
    if (!sfxEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
        const bufferSize = ctx.sampleRate * 0.1;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.15));
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 500;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start(ctx.currentTime);
    } catch (e) { /* ignore audio errors */ }

    // Vibration feedback
    if (vibrationEnabled && navigator.vibrate) {
        try { navigator.vibrate(50); } catch (e) { /* ignore */ }
    }
}

function playVictory() {
    if (!sfxEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
        const freqs = [523, 659, 784];
        freqs.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.15);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ctx.currentTime + i * 0.15);
            osc.stop(ctx.currentTime + i * 0.15 + 0.3);
        });
    } catch (e) { /* ignore audio errors */ }
}

function startEngineSound() {
    if (!sfxEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    if (engineRunning) stopEngineSound();
    try {
        engineOsc = ctx.createOscillator();
        engineGain = ctx.createGain();
        engineOsc.type = 'sawtooth';
        engineOsc.frequency.value = 80;
        engineGain.gain.value = 0.04;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 300;
        filter.Q.value = 2;
        engineOsc.connect(filter);
        filter.connect(engineGain);
        engineGain.connect(ctx.destination);
        engineOsc.start();
        engineRunning = true;
    } catch (e) {
        engineRunning = false;
    }
}

function updateEngineSound(speed, maxSpeed) {
    if (!engineRunning || !engineOsc) return;
    try {
        const freq = 80 + Math.abs(speed) * 15;
        engineOsc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.05);
    } catch (e) { /* ignore */ }
}

function stopEngineSound() {
    if (engineOsc) {
        try {
            engineOsc.stop();
        } catch (e) { /* ignore */ }
        engineOsc = null;
    }
    if (engineGain) {
        try {
            engineGain.disconnect();
        } catch (e) { /* ignore */ }
        engineGain = null;
    }
    engineRunning = false;
}

// ============================================================================
// 7. SCREEN MANAGEMENT
// ============================================================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    if (screen) screen.classList.add('active');
    gameState.screen = screenId.replace('-screen', '');

    updateMoneyDisplays();

    if (screenId === 'garage-screen') initGarage();
    if (screenId === 'track-select-screen') initTrackSelect();
    if (screenId === 'settings-screen') initSettings();
    if (screenId === 'championship-screen') initChampionship();
}

// ============================================================================
// 8. INPUT SYSTEM
// ============================================================================

const keys = {
    up: false,
    down: false,
    left: false,
    right: false,
    nitro: false,
    pause: false,
};

function setupInputListeners() {
    window.addEventListener('keydown', (e) => {
        switch (e.key) {
            case 'ArrowUp': case 'w': case 'W':
                keys.up = true; e.preventDefault(); break;
            case 'ArrowDown': case 's': case 'S':
                keys.down = true; e.preventDefault(); break;
            case 'ArrowLeft': case 'a': case 'A':
                keys.left = true; e.preventDefault(); break;
            case 'ArrowRight': case 'd': case 'D':
                keys.right = true; e.preventDefault(); break;
            case ' ':
                keys.nitro = true; e.preventDefault(); break;
            case 'Escape':
                if (gameState.screen === 'game') {
                    togglePause();
                }
                e.preventDefault();
                break;
        }
    });

    window.addEventListener('keyup', (e) => {
        switch (e.key) {
            case 'ArrowUp': case 'w': case 'W':
                keys.up = false; break;
            case 'ArrowDown': case 's': case 'S':
                keys.down = false; break;
            case 'ArrowLeft': case 'a': case 'A':
                keys.left = false; break;
            case 'ArrowRight': case 'd': case 'D':
                keys.right = false; break;
            case ' ':
                keys.nitro = false; break;
        }
    });
}

function setupMobileControls() {
    const controls = {
        'ctrl-left': 'left',
        'ctrl-right': 'right',
        'ctrl-accel': 'up',
        'ctrl-brake': 'down',
        'ctrl-nitro': 'nitro',
    };

    for (const [elemId, keyName] of Object.entries(controls)) {
        const el = document.getElementById(elemId);
        if (!el) continue;

        el.addEventListener('touchstart', (e) => {
            e.preventDefault();
            keys[keyName] = true;
            ensureAudioContext();
        }, { passive: false });

        el.addEventListener('touchend', (e) => {
            e.preventDefault();
            keys[keyName] = false;
        }, { passive: false });

        el.addEventListener('touchcancel', (e) => {
            keys[keyName] = false;
        });

        // Also handle mouse for desktop testing of mobile controls
        el.addEventListener('mousedown', (e) => {
            keys[keyName] = true;
            ensureAudioContext();
        });

        el.addEventListener('mouseup', (e) => {
            keys[keyName] = false;
        });

        el.addEventListener('mouseleave', (e) => {
            keys[keyName] = false;
        });
    }
}

// ============================================================================
// 9. PARTICLE SYSTEM
// ============================================================================

let particles = [];

function addParticle(x, y, vx, vy, color, size, life) {
    particles.push({
        x, y, vx, vy,
        life: life,
        maxLife: life,
        color: color,
        size: size,
    });
}

function updateParticles(dt60) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt60;
        p.y += p.vy * dt60;
        p.life -= dt60;
        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }
}

function renderParticles(ctx, camX, camY) {
    for (const p of particles) {
        const sx = p.x - camX;
        const sy = p.y - camY;

        // Skip off-screen
        if (sx < -20 || sx > ctx.canvas.width + 20 || sy < -20 || sy > ctx.canvas.height + 20) continue;

        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * alpha, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

function addCollisionParticles(x, y) {
    const colors = ['#FFD700', '#FF6B35', '#FFFFFF', '#FFA500'];
    for (let i = 0; i < 12; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        addParticle(
            x, y,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            colors[Math.floor(Math.random() * colors.length)],
            2 + Math.random() * 3,
            15 + Math.random() * 15
        );
    }
}

function spawnNitroParticles(car) {
    const rearX = car.x - Math.cos(car.angle) * CONFIG.CAR_LENGTH / 2;
    const rearY = car.y - Math.sin(car.angle) * CONFIG.CAR_LENGTH / 2;
    const colors = ['#00C8FF', '#00FFFF', '#4488FF', '#FFFFFF'];
    for (let i = 0; i < 3; i++) {
        const spread = (Math.random() - 0.5) * 1.5;
        addParticle(
            rearX + (Math.random() - 0.5) * 6,
            rearY + (Math.random() - 0.5) * 6,
            -Math.cos(car.angle) * (2 + Math.random() * 2) + spread,
            -Math.sin(car.angle) * (2 + Math.random() * 2) + spread,
            colors[Math.floor(Math.random() * colors.length)],
            2 + Math.random() * 3,
            10 + Math.random() * 10
        );
    }
}

function spawnSpeedParticles(car) {
    if (Math.random() > 0.3) return;
    const side = Math.random() > 0.5 ? 1 : -1;
    const perpAngle = car.angle + Math.PI / 2;
    const sx = car.x + Math.cos(perpAngle) * CONFIG.CAR_WIDTH / 2 * side;
    const sy = car.y + Math.sin(perpAngle) * CONFIG.CAR_WIDTH / 2 * side;
    addParticle(
        sx, sy,
        -Math.cos(car.angle) * 1.5 + (Math.random() - 0.5) * 0.5,
        -Math.sin(car.angle) * 1.5 + (Math.random() - 0.5) * 0.5,
        'rgba(255,255,255,0.4)',
        1 + Math.random(),
        8 + Math.random() * 8
    );
}

function spawnTireSmokeParticles(car) {
    if (Math.random() > 0.5) return;
    const rearX = car.x - Math.cos(car.angle) * CONFIG.CAR_LENGTH * 0.3;
    const rearY = car.y - Math.sin(car.angle) * CONFIG.CAR_LENGTH * 0.3;
    addParticle(
        rearX + (Math.random() - 0.5) * 8,
        rearY + (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        '#888888',
        3 + Math.random() * 3,
        12 + Math.random() * 10
    );
}

// ============================================================================
// 10. CAR CREATION
// ============================================================================

function createCar(x, y, angle, carDef, colorIndex, isPlayer, aiSpeedFactor, aiOffset) {
    return {
        x: x,
        y: y,
        angle: angle,
        speed: 0,
        carDef: carDef,
        colorIndex: Math.min(colorIndex, carDef.colors.length - 1),
        isPlayer: isPlayer,
        currentLap: 0,
        nextCheckpoint: 1,
        totalCheckpoints: 0,
        finished: false,
        finishTime: 0,
        nitro: 100,
        nitroActive: false,
        position: 1,
        aiTargetWP: 1,
        aiSpeedFactor: aiSpeedFactor || 1.0,
        aiOffset: aiOffset || 0,
        offroad: false,
        steerAngle: 0,
    };
}

// ============================================================================
// 11. PHYSICS UPDATE (Player)
// ============================================================================

function updatePlayerCar(car, dt60) {
    const def = car.carDef;
    let effectiveMaxSpeed = def.maxSpeed;

    // Nitro handling
    car.nitroActive = keys.nitro && car.nitro > 0;
    if (car.nitroActive) {
        effectiveMaxSpeed = def.maxSpeed * 1.4;
        car.speed += def.accel * 0.5 * dt60;
        car.nitro -= 0.8 * dt60;
        if (car.nitro <= 0) {
            car.nitro = 0;
            car.nitroActive = false;
        }
    } else {
        // Slow recharge
        car.nitro = Math.min(100, car.nitro + 0.15 * dt60);
    }

    // Acceleration / Braking
    if (keys.up) {
        car.speed += def.accel * dt60;
    }
    if (keys.down) {
        car.speed -= def.accel * 1.8 * dt60;
    }

    // Natural friction when coasting
    if (!keys.up && !keys.down) {
        car.speed *= (1 - 0.015 * dt60);
    }

    // Off-road penalty
    if (car.offroad) {
        car.speed *= (1 - 0.04 * dt60);
        effectiveMaxSpeed = Math.min(effectiveMaxSpeed, def.maxSpeed * 0.5);
    }

    // Clamp speed
    car.speed = Math.max(-def.maxSpeed * 0.3, Math.min(car.speed, effectiveMaxSpeed));

    // Very small speed → stop
    if (Math.abs(car.speed) < 0.01) car.speed = 0;

    // Steering
    let steerRate = def.handling * (0.3 + 0.7 * Math.min(1, Math.abs(car.speed) / (def.maxSpeed * 0.5)));

    // Reduce steering at very high speed for stability
    if (Math.abs(car.speed) > def.maxSpeed * 0.8) {
        steerRate *= 0.7;
    }

    let isSteering = false;
    if (keys.left) {
        car.angle -= steerRate * dt60;
        isSteering = true;
    }
    if (keys.right) {
        car.angle += steerRate * dt60;
        isSteering = true;
    }

    // Tire smoke when steering hard at speed
    if (isSteering && Math.abs(car.speed) > def.maxSpeed * 0.4) {
        spawnTireSmokeParticles(car);
    }

    // Update position
    car.x += Math.cos(car.angle) * car.speed * dt60;
    car.y += Math.sin(car.angle) * car.speed * dt60;
}

// ============================================================================
// 12. OFF-ROAD DETECTION
// ============================================================================

function distToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy;
    let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    const cx = ax + t * dx, cy = ay + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
}

function isOnRoad(px, py, track) {
    const wp = track.waypoints;
    let minDist = Infinity;
    for (let i = 0; i < wp.length; i++) {
        const j = (i + 1) % wp.length;
        const d = distToSegment(px, py, wp[i].x, wp[i].y, wp[j].x, wp[j].y);
        if (d < minDist) minDist = d;
    }
    return minDist <= track.roadWidth / 2;
}

// ============================================================================
// 13. COLLISION SYSTEM
// ============================================================================

function checkCarCollisions(cars) {
    for (let i = 0; i < cars.length; i++) {
        for (let j = i + 1; j < cars.length; j++) {
            const dx = cars[j].x - cars[i].x;
            const dy = cars[j].y - cars[i].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const minDist = CONFIG.CAR_LENGTH * 0.9;
            if (dist < minDist && dist > 0.001) {
                // Push apart
                const overlap = minDist - dist;
                const nx = dx / dist, ny = dy / dist;
                cars[i].x -= nx * overlap * 0.5;
                cars[i].y -= ny * overlap * 0.5;
                cars[j].x += nx * overlap * 0.5;
                cars[j].y += ny * overlap * 0.5;
                // Speed reduction
                cars[i].speed *= 0.85;
                cars[j].speed *= 0.85;
                // Effects
                addCollisionParticles(
                    (cars[i].x + cars[j].x) / 2,
                    (cars[i].y + cars[j].y) / 2
                );
                playCollision();
            }
        }
    }
}

// ============================================================================
// 14. LAP / CHECKPOINT SYSTEM
// ============================================================================

function updateCheckpoints(car, track) {
    const wp = track.waypoints;
    const target = wp[car.nextCheckpoint];
    const dx = target.x - car.x;
    const dy = target.y - car.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < track.roadWidth * 0.8) {
        car.totalCheckpoints++;
        const prevCheckpoint = car.nextCheckpoint;
        car.nextCheckpoint = (car.nextCheckpoint + 1) % wp.length;

        // Check lap completion — when wrapping from last back to 0
        if (car.nextCheckpoint === 0) {
            car.currentLap++;
            if (car.currentLap >= CONFIG.LAPS) {
                car.finished = true;
                car.finishTime = gameState.raceTime;
            }
        }
    }
}

// ============================================================================
// 15. POSITION CALCULATION
// ============================================================================

function calculatePositions(cars, track) {
    const sorted = [...cars].sort((a, b) => {
        if (a.finished && !b.finished) return -1;
        if (!a.finished && b.finished) return 1;
        if (a.finished && b.finished) return a.finishTime - b.finishTime;
        if (a.totalCheckpoints !== b.totalCheckpoints) return b.totalCheckpoints - a.totalCheckpoints;
        // Closer to next checkpoint = better
        const wa = track.waypoints[a.nextCheckpoint];
        const wb = track.waypoints[b.nextCheckpoint];
        const da = Math.sqrt((a.x - wa.x) ** 2 + (a.y - wa.y) ** 2);
        const db = Math.sqrt((b.x - wb.x) ** 2 + (b.y - wb.y) ** 2);
        return da - db;
    });
    sorted.forEach((car, i) => car.position = i + 1);
}

// ============================================================================
// 16. AI SYSTEM
// ============================================================================

function updateAI(car, track, dt60) {
    if (car.finished) {
        car.speed *= (1 - 0.03 * dt60);
        return;
    }

    const wp = track.waypoints;
    const target = wp[car.aiTargetWP];

    // Steer toward target with some offset
    const targetX = target.x + car.aiOffset;
    const targetY = target.y + car.aiOffset * 0.5;
    const dx = targetX - car.x;
    const dy = targetY - car.y;
    const targetAngle = Math.atan2(dy, dx);

    // Angle difference
    let angleDiff = targetAngle - car.angle;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

    // Steer
    const steerRate = car.carDef.handling * 0.9;
    if (angleDiff > 0.05) {
        car.angle += Math.min(steerRate * dt60, angleDiff);
    } else if (angleDiff < -0.05) {
        car.angle -= Math.min(steerRate * dt60, -angleDiff);
    }

    // Throttle control - slow down for sharp turns
    const nextIdx = (car.aiTargetWP + 1) % wp.length;
    const nextWP = wp[nextIdx];
    const nextDx = nextWP.x - target.x;
    const nextDy = nextWP.y - target.y;
    const nextAngle = Math.atan2(nextDy, nextDx);
    let turnSharpness = Math.abs(targetAngle - nextAngle);
    while (turnSharpness > Math.PI) turnSharpness = Math.PI * 2 - turnSharpness;

    const speedFactor = car.aiSpeedFactor;
    const targetSpeed = car.carDef.maxSpeed * speedFactor * (1 - turnSharpness * 0.2);

    if (car.speed < targetSpeed) {
        car.speed += car.carDef.accel * dt60;
    } else {
        car.speed *= (1 - 0.02 * dt60);
    }

    // Off-road penalty for AI too
    if (car.offroad) {
        car.speed *= (1 - 0.03 * dt60);
    }

    // Clamp AI speed
    car.speed = Math.max(0, Math.min(car.speed, car.carDef.maxSpeed * speedFactor));

    // Update position
    car.x += Math.cos(car.angle) * car.speed * dt60;
    car.y += Math.sin(car.angle) * car.speed * dt60;

    // Advance waypoint when close enough
    const distToTarget = Math.sqrt(dx * dx + dy * dy);
    if (distToTarget < track.roadWidth * 0.6) {
        car.aiTargetWP = (car.aiTargetWP + 1) % wp.length;
    }
}

// ============================================================================
// 17. CAMERA SYSTEM
// ============================================================================

const camera = { x: 0, y: 0 };

function updateCamera(playerCar, canvas) {
    const targetX = playerCar.x - canvas.width / 2;
    const targetY = playerCar.y - canvas.height / 2;
    camera.x += (targetX - camera.x) * CONFIG.CAMERA_SMOOTH;
    camera.y += (targetY - camera.y) * CONFIG.CAMERA_SMOOTH;
}

// ============================================================================
// 18. TRACK RENDERING
// ============================================================================

function renderTrack(ctx, track, camX, camY) {
    const wp = track.waypoints;
    const theme = track.theme;
    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;

    // Fill background
    ctx.fillStyle = theme.ground;
    ctx.fillRect(0, 0, cw, ch);

    // Draw off-road area (slightly different shade near the road)
    // This is subtle; skip for performance and just use ground

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Road glow / edge (wider, neon colored, low alpha)
    ctx.save();
    ctx.strokeStyle = theme.roadEdge;
    ctx.lineWidth = track.roadWidth + 10;
    ctx.globalAlpha = 0.15;
    ctx.beginPath();
    ctx.moveTo(wp[0].x - camX, wp[0].y - camY);
    for (let i = 1; i < wp.length; i++) {
        ctx.lineTo(wp[i].x - camX, wp[i].y - camY);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Road edge outline
    ctx.save();
    ctx.strokeStyle = theme.roadEdge;
    ctx.lineWidth = track.roadWidth + 4;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(wp[0].x - camX, wp[0].y - camY);
    for (let i = 1; i < wp.length; i++) {
        ctx.lineTo(wp[i].x - camX, wp[i].y - camY);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Road surface
    ctx.save();
    ctx.strokeStyle = theme.road;
    ctx.lineWidth = track.roadWidth;
    ctx.beginPath();
    ctx.moveTo(wp[0].x - camX, wp[0].y - camY);
    for (let i = 1; i < wp.length; i++) {
        ctx.lineTo(wp[i].x - camX, wp[i].y - camY);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Road edge lines (neon, thin) — draw slightly inset lines
    ctx.save();
    ctx.strokeStyle = theme.roadEdge;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.6;

    // We draw offset paths on each side
    const offsets = [track.roadWidth / 2 - 2, -(track.roadWidth / 2 - 2)];
    for (const offsetDist of offsets) {
        ctx.beginPath();
        for (let i = 0; i < wp.length; i++) {
            const prev = wp[(i - 1 + wp.length) % wp.length];
            const curr = wp[i];
            const next = wp[(i + 1) % wp.length];

            // Calculate normal at this waypoint (average of segment normals)
            const dx1 = curr.x - prev.x, dy1 = curr.y - prev.y;
            const dx2 = next.x - curr.x, dy2 = next.y - curr.y;
            const len1 = Math.sqrt(dx1 * dx1 + dy1 * dy1) || 1;
            const len2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1;
            const nx1 = -dy1 / len1, ny1 = dx1 / len1;
            const nx2 = -dy2 / len2, ny2 = dx2 / len2;
            const nx = (nx1 + nx2) / 2, ny = (ny1 + ny2) / 2;
            const nlen = Math.sqrt(nx * nx + ny * ny) || 1;

            const ox = curr.x + (nx / nlen) * offsetDist - camX;
            const oy = curr.y + (ny / nlen) * offsetDist - camY;

            if (i === 0) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
        }
        ctx.closePath();
        ctx.stroke();
    }
    ctx.restore();

    // Center dashes
    ctx.save();
    ctx.setLineDash([20, 20]);
    ctx.strokeStyle = theme.marking;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(wp[0].x - camX, wp[0].y - camY);
    for (let i = 1; i < wp.length; i++) {
        ctx.lineTo(wp[i].x - camX, wp[i].y - camY);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Start/finish line
    const startA = wp[0];
    const startB = wp[1];
    const startAngle = Math.atan2(startB.y - startA.y, startB.x - startA.x) + Math.PI / 2;
    const sx1 = startA.x + Math.cos(startAngle) * track.roadWidth / 2 - camX;
    const sy1 = startA.y + Math.sin(startAngle) * track.roadWidth / 2 - camY;
    const sx2 = startA.x - Math.cos(startAngle) * track.roadWidth / 2 - camX;
    const sy2 = startA.y - Math.sin(startAngle) * track.roadWidth / 2 - camY;

    // Checkered pattern
    ctx.save();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.setLineDash([8, 8]);
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(sx1, sy1);
    ctx.lineTo(sx2, sy2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Second row offset
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 6;
    ctx.setLineDash([8, 8]);
    ctx.lineDashOffset = 8;
    ctx.globalAlpha = 0.4;
    const offset = 8;
    const perpX = Math.cos(startAngle - Math.PI / 2) * offset;
    const perpY = Math.sin(startAngle - Math.PI / 2) * offset;
    ctx.beginPath();
    ctx.moveTo(sx1 + perpX, sy1 + perpY);
    ctx.lineTo(sx2 + perpX, sy2 + perpY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineDashOffset = 0;
    ctx.restore();
}

// ============================================================================
// 19. CAR RENDERING
// ============================================================================

function renderCar(ctx, car, camX, camY) {
    const sx = car.x - camX;
    const sy = car.y - camY;

    // Skip if off screen
    if (sx < -60 || sx > ctx.canvas.width + 60 || sy < -60 || sy > ctx.canvas.height + 60) return;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(car.angle);

    const w = CONFIG.CAR_WIDTH;
    const h = CONFIG.CAR_LENGTH;
    const color = car.carDef.colors[car.colorIndex || 0];

    // In rotated frame, +x = forward direction
    // Car body: h along x-axis (length), w along y-axis (width)

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(-h / 2 + 3, -w / 2 + 3, h, w);

    // Car body
    ctx.fillStyle = color;
    ctx.fillRect(-h / 2, -w / 2, h, w);

    // Body accent line
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(-h / 2 + h * 0.15, -w / 2 + 2, h * 0.7, 2);
    ctx.fillRect(-h / 2 + h * 0.15, w / 2 - 4, h * 0.7, 2);

    // Windshield (front part)
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(h / 2 - h * 0.32, -w / 2 + 3, h * 0.25, w - 6);

    // Rear window
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(-h / 2 + 4, -w / 2 + 4, h * 0.15, w - 8);

    // Headlights at front (x = h/2)
    ctx.fillStyle = '#FFFFCC';
    ctx.fillRect(h / 2 - 3, -w / 2, 3, 4);
    ctx.fillRect(h / 2 - 3, w / 2 - 4, 3, 4);

    // Headlight glow
    ctx.save();
    ctx.shadowColor = '#FFFFCC';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#FFFFEE';
    ctx.fillRect(h / 2 - 2, -w / 2 + 1, 2, 3);
    ctx.fillRect(h / 2 - 2, w / 2 - 4, 2, 3);
    ctx.restore();

    // Tail lights at rear (x = -h/2)
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(-h / 2, -w / 2, 3, 4);
    ctx.fillRect(-h / 2, w / 2 - 4, 3, 4);

    // Neon underglow (player only)
    if (car.isPlayer) {
        ctx.save();
        ctx.shadowColor = color;
        ctx.shadowBlur = 15;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.6;
        ctx.strokeRect(-h / 2 - 1, -w / 2 - 1, h + 2, w + 2);
        ctx.shadowBlur = 0;
        ctx.restore();
    }

    // Nitro flame behind (x = -h/2 going more negative)
    if (car.nitroActive && car.nitro > 0) {
        const flameLen = 10 + Math.random() * 8;
        ctx.save();
        ctx.globalAlpha = 0.8;

        // Outer flame
        ctx.fillStyle = '#00C8FF';
        ctx.beginPath();
        ctx.moveTo(-h / 2, -4);
        ctx.lineTo(-h / 2, 4);
        ctx.lineTo(-h / 2 - flameLen, 0);
        ctx.closePath();
        ctx.fill();

        // Inner flame
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.moveTo(-h / 2, -2);
        ctx.lineTo(-h / 2, 2);
        ctx.lineTo(-h / 2 - flameLen * 0.6, 0);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
    }

    ctx.restore();
}

// Render car for garage preview (larger, centered, nice angle)
function renderCarPreview(canvas, carDef, colorIndex) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const scale = 3.5;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 6); // Slight angle for style
    ctx.scale(scale, scale);

    const w = CONFIG.CAR_WIDTH;
    const h = CONFIG.CAR_LENGTH;
    const color = carDef.colors[colorIndex || 0];

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(-h / 2 + 2, -w / 2 + 2, h, w);

    // Body
    ctx.fillStyle = color;
    ctx.fillRect(-h / 2, -w / 2, h, w);

    // Body accent
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(-h / 2 + h * 0.15, -w / 2 + 1.5, h * 0.7, 1.5);
    ctx.fillRect(-h / 2 + h * 0.15, w / 2 - 3, h * 0.7, 1.5);

    // Windshield
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(h / 2 - h * 0.32, -w / 2 + 2, h * 0.25, w - 4);

    // Rear window
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(-h / 2 + 3, -w / 2 + 3, h * 0.15, w - 6);

    // Headlights
    ctx.fillStyle = '#FFFFCC';
    ctx.fillRect(h / 2 - 2, -w / 2, 2, 3);
    ctx.fillRect(h / 2 - 2, w / 2 - 3, 2, 3);

    // Tail lights
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(-h / 2, -w / 2, 2, 3);
    ctx.fillRect(-h / 2, w / 2 - 3, 2, 3);

    // Neon underglow
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.5;
    ctx.globalAlpha = 0.7;
    ctx.strokeRect(-h / 2 - 1, -w / 2 - 1, h + 2, w + 2);
    ctx.restore();

    ctx.restore();
}

// ============================================================================
// 20. MINIMAP RENDERING
// ============================================================================

function renderMinimap(track, cars) {
    const mc = document.getElementById('minimap');
    if (!mc) return;
    const mctx = mc.getContext('2d');
    const mw = mc.width, mh = mc.height;

    // Calculate track bounds
    const wp = track.waypoints;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of wp) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
    }

    const padding = 20;
    const trackW = maxX - minX;
    const trackH = maxY - minY;
    const scale = Math.min((mw - padding * 2) / trackW, (mh - padding * 2) / trackH);
    const offsetX = (mw - trackW * scale) / 2 - minX * scale;
    const offsetY = (mh - trackH * scale) / 2 - minY * scale;

    // Clear
    mctx.clearRect(0, 0, mw, mh);

    // Background
    mctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    mctx.fillRect(0, 0, mw, mh);

    // Track path
    mctx.strokeStyle = track.theme.roadEdge;
    mctx.lineWidth = 3;
    mctx.globalAlpha = 0.6;
    mctx.beginPath();
    mctx.moveTo(wp[0].x * scale + offsetX, wp[0].y * scale + offsetY);
    for (let i = 1; i < wp.length; i++) {
        mctx.lineTo(wp[i].x * scale + offsetX, wp[i].y * scale + offsetY);
    }
    mctx.closePath();
    mctx.stroke();
    mctx.globalAlpha = 1;

    // Car dots
    for (const car of cars) {
        const cx = car.x * scale + offsetX;
        const cy = car.y * scale + offsetY;
        const color = car.carDef.colors[car.colorIndex || 0];

        if (car.isPlayer) {
            // Player: bigger, brighter
            mctx.fillStyle = '#FFFFFF';
            mctx.beginPath();
            mctx.arc(cx, cy, 5, 0, Math.PI * 2);
            mctx.fill();
            mctx.fillStyle = color;
            mctx.beginPath();
            mctx.arc(cx, cy, 3, 0, Math.PI * 2);
            mctx.fill();
        } else {
            mctx.fillStyle = color;
            mctx.globalAlpha = 0.8;
            mctx.beginPath();
            mctx.arc(cx, cy, 3, 0, Math.PI * 2);
            mctx.fill();
            mctx.globalAlpha = 1;
        }
    }
}

// ============================================================================
// 21. HUD UPDATE
// ============================================================================

function updateHUD(playerCar) {
    const speedKmh = Math.round(Math.abs(playerCar.speed) * 30);
    const speedEl = document.getElementById('speed-value');
    if (speedEl) speedEl.textContent = speedKmh;

    const nitroEl = document.getElementById('nitro-fill');
    if (nitroEl) {
        nitroEl.style.width = Math.max(0, playerCar.nitro) + '%';
        if (playerCar.nitroActive && playerCar.nitro > 0) {
            nitroEl.classList.add('active');
        } else {
            nitroEl.classList.remove('active');
        }
    }

    const posEl = document.getElementById('position-value');
    if (posEl) posEl.textContent = playerCar.position;

    const lapEl = document.getElementById('lap-value');
    if (lapEl) lapEl.textContent = Math.min(playerCar.currentLap + 1, CONFIG.LAPS);

    // Timer
    const ms = gameState.raceTime;
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const tenths = Math.floor((ms % 1000) / 100);
    const timerEl = document.getElementById('timer-value');
    if (timerEl) {
        timerEl.textContent =
            String(mins).padStart(2, '0') + ':' +
            String(secs).padStart(2, '0') + '.' + tenths;
    }
}

// ============================================================================
// 22. GARAGE SYSTEM
// ============================================================================

let garageSelectedCar = 0;

function initGarage() {
    garageSelectedCar = gameState.selectedCar;
    renderGarageCarList();
    updateGaragePreview();
    updateGarageMoneyDisplay();
}

function renderGarageCarList() {
    const container = document.getElementById('car-list');
    if (!container) return;
    container.innerHTML = '';

    CARS.forEach((car, idx) => {
        const item = document.createElement('div');
        item.className = 'car-item';
        if (idx === garageSelectedCar) item.classList.add('selected');
        if (gameState.ownedCars.includes(idx)) item.classList.add('owned');

        const nameSpan = document.createElement('span');
        nameSpan.className = 'car-item-name';
        nameSpan.textContent = car.name;

        const priceSpan = document.createElement('span');
        priceSpan.className = 'car-item-price';
        if (gameState.ownedCars.includes(idx)) {
            priceSpan.textContent = '✓';
            priceSpan.style.color = '#00FF88';
        } else {
            priceSpan.textContent = car.price + ' CR';
        }

        item.appendChild(nameSpan);
        item.appendChild(priceSpan);

        item.addEventListener('click', () => {
            garageSelectedCar = idx;
            renderGarageCarList();
            updateGaragePreview();
            ensureAudioContext();
        });

        container.appendChild(item);
    });
}

function updateGaragePreview() {
    const car = CARS[garageSelectedCar];
    if (!car) return;

    // Name
    const nameEl = document.getElementById('car-detail-name');
    if (nameEl) nameEl.textContent = car.name;

    // Stats (normalize to max across all cars)
    const maxSpd = Math.max(...CARS.map(c => c.maxSpeed));
    const maxAcc = Math.max(...CARS.map(c => c.accel));
    const maxHnd = Math.max(...CARS.map(c => c.handling));

    const statSpeed = document.getElementById('stat-speed');
    const statAccel = document.getElementById('stat-accel');
    const statHandling = document.getElementById('stat-handling');
    if (statSpeed) statSpeed.style.width = (car.maxSpeed / maxSpd * 100) + '%';
    if (statAccel) statAccel.style.width = (car.accel / maxAcc * 100) + '%';
    if (statHandling) statHandling.style.width = (car.handling / maxHnd * 100) + '%';

    // Color picker
    const colorContainer = document.getElementById('color-picker');
    if (colorContainer) {
        colorContainer.innerHTML = '';
        const currentColorIdx = gameState.carColors[garageSelectedCar] || 0;

        car.colors.forEach((color, idx) => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            if (idx === currentColorIdx) swatch.classList.add('active');
            swatch.style.backgroundColor = color;
            swatch.addEventListener('click', () => {
                gameState.carColors[garageSelectedCar] = idx;
                saveGame();
                updateGaragePreview();
            });
            colorContainer.appendChild(swatch);
        });
    }

    // Preview canvas
    const previewCanvas = document.getElementById('car-preview-canvas');
    if (previewCanvas) {
        const colorIdx = gameState.carColors[garageSelectedCar] || 0;
        renderCarPreview(previewCanvas, car, colorIdx);
    }

    // Price / buttons
    const priceDisplay = document.getElementById('car-price-display');
    const btnBuy = document.getElementById('btn-buy');
    const btnSelect = document.getElementById('btn-select');

    const owned = gameState.ownedCars.includes(garageSelectedCar);
    const isSelected = gameState.selectedCar === garageSelectedCar;

    if (priceDisplay) {
        if (owned) {
            priceDisplay.textContent = isSelected ? 'SELECIONADO' : 'COMPRADO';
        } else {
            priceDisplay.textContent = car.price + ' CR';
        }
    }

    if (btnBuy) {
        btnBuy.style.display = owned ? 'none' : 'block';
        btnBuy.disabled = gameState.money < car.price;
        if (gameState.money < car.price) {
            btnBuy.textContent = 'SEM CRÉDITOS';
        } else {
            btnBuy.textContent = 'COMPRAR';
        }
    }

    if (btnSelect) {
        btnSelect.style.display = owned ? 'block' : 'none';
        btnSelect.disabled = isSelected;
        btnSelect.textContent = isSelected ? 'SELECIONADO' : 'SELECIONAR';
    }
}

function updateGarageMoneyDisplay() {
    const el = document.getElementById('garage-money');
    if (el) el.textContent = gameState.money;
}

function buySelectedCar() {
    const car = CARS[garageSelectedCar];
    if (!car) return;
    if (gameState.ownedCars.includes(garageSelectedCar)) return;
    if (gameState.money < car.price) return;

    gameState.money -= car.price;
    gameState.ownedCars.push(garageSelectedCar);
    saveGame();

    updateGaragePreview();
    renderGarageCarList();
    updateGarageMoneyDisplay();
    updateMoneyDisplays();
}

function selectCurrentCar() {
    if (!gameState.ownedCars.includes(garageSelectedCar)) return;
    gameState.selectedCar = garageSelectedCar;
    gameState.selectedColor = gameState.carColors[garageSelectedCar] || 0;
    saveGame();
    updateGaragePreview();
    renderGarageCarList();
}

// ============================================================================
// 23. TRACK SELECT
// ============================================================================

function initTrackSelect() {
    const container = document.getElementById('track-list');
    if (!container) return;
    container.innerHTML = '';

    TRACKS.forEach((track, idx) => {
        const card = document.createElement('div');
        card.className = 'track-card';

        const name = document.createElement('h3');
        name.textContent = track.name;
        name.style.color = track.theme.roadEdge;

        const desc = document.createElement('p');
        desc.textContent = track.desc;

        const best = document.createElement('p');
        best.className = 'track-best';
        if (gameState.bestTimes[idx] !== undefined) {
            best.textContent = 'Melhor: ' + formatTime(gameState.bestTimes[idx]);
            best.style.color = '#00FF88';
        } else {
            best.textContent = 'Sem tempo';
            best.style.opacity = '0.5';
        }

        const laps = document.createElement('p');
        laps.className = 'track-laps';
        laps.textContent = CONFIG.LAPS + ' voltas • ' + track.waypoints.length + ' curvas';
        laps.style.fontSize = '0.8em';
        laps.style.opacity = '0.6';

        card.appendChild(name);
        card.appendChild(desc);
        card.appendChild(best);
        card.appendChild(laps);

        // Neon border
        card.style.borderColor = track.theme.roadEdge;

        card.addEventListener('click', () => {
            ensureAudioContext();
            gameState.champActive = false;
            startRace(idx);
        });

        container.appendChild(card);
    });
}

// ============================================================================
// 24. CHAMPIONSHIP SYSTEM
// ============================================================================

function initChampionship() {
    const content = document.getElementById('champ-content');
    const tracksContainer = document.getElementById('champ-tracks');
    const resultsEl = document.getElementById('champ-results');
    const startBtn = document.getElementById('btn-start-champ');

    if (!tracksContainer) return;
    tracksContainer.innerHTML = '';

    TRACKS.forEach((track, idx) => {
        const item = document.createElement('div');
        item.className = 'track-card';
        item.style.borderColor = track.theme.roadEdge;
        item.style.cursor = 'default';

        const name = document.createElement('h3');
        name.textContent = (idx + 1) + '. ' + track.name;
        name.style.color = track.theme.roadEdge;

        const desc = document.createElement('p');
        desc.textContent = track.desc;

        item.appendChild(name);
        item.appendChild(desc);

        // If championship is active, show results for completed tracks
        if (gameState.champActive && idx < gameState.champTrackIndex) {
            const result = gameState.champResults[idx];
            if (result) {
                const resP = document.createElement('p');
                resP.textContent = result.position + 'º — ' + formatTime(result.time);
                resP.style.color = result.position === 1 ? '#00FF88' : '#FFD700';
                item.appendChild(resP);
            }
        } else if (gameState.champActive && idx === gameState.champTrackIndex) {
            const nextP = document.createElement('p');
            nextP.textContent = '► PRÓXIMA';
            nextP.style.color = '#FF3CAC';
            item.appendChild(nextP);
        }

        tracksContainer.appendChild(item);
    });

    // Show results summary if championship completed
    if (resultsEl) {
        if (gameState.champActive && gameState.champTrackIndex >= TRACKS.length) {
            resultsEl.style.display = 'block';
            resultsEl.innerHTML = '<h3 style="color:#FFD700">CAMPEONATO CONCLUÍDO!</h3>' +
                '<p>Pontos totais: ' + gameState.champPoints + '</p>';
            if (startBtn) startBtn.textContent = 'NOVO CAMPEONATO';
        } else if (gameState.champActive) {
            resultsEl.style.display = 'block';
            resultsEl.innerHTML = '<p>Pontos: ' + gameState.champPoints + '</p>';
        } else {
            resultsEl.style.display = 'none';
        }
    }

    if (startBtn) {
        startBtn.style.display = 'block';
    }
}

function startChampionship() {
    gameState.champActive = true;
    gameState.champTrackIndex = 0;
    gameState.champPoints = 0;
    gameState.champResults = [];
    ensureAudioContext();
    startRace(0);
}

function nextChampRace() {
    if (!gameState.champActive) return;

    const overlay = document.getElementById('results-overlay');
    if (overlay) overlay.style.display = 'none';

    if (gameState.champTrackIndex < TRACKS.length) {
        startRace(gameState.champTrackIndex);
    } else {
        // Championship complete
        showScreen('championship-screen');
    }
}

// Championship point values by position
const CHAMP_POINTS = [10, 6, 3, 1];

// ============================================================================
// 25. SETTINGS SYSTEM
// ============================================================================

function initSettings() {
    const sfxToggle = document.getElementById('toggle-sfx');
    const musicToggle = document.getElementById('toggle-music');
    const vibToggle = document.getElementById('toggle-vibration');

    if (sfxToggle) sfxToggle.textContent = sfxEnabled ? 'ON' : 'OFF';
    if (musicToggle) musicToggle.textContent = musicEnabled ? 'ON' : 'OFF';
    if (vibToggle) vibToggle.textContent = vibrationEnabled ? 'ON' : 'OFF';

    const statRaces = document.getElementById('stat-races');
    const statWins = document.getElementById('stat-wins');
    const statBest = document.getElementById('stat-best');

    if (statRaces) statRaces.textContent = gameState.totalRaces;
    if (statWins) statWins.textContent = gameState.totalWins;

    if (statBest) {
        // Show best time across all tracks
        let best = Infinity;
        for (const key in gameState.bestTimes) {
            if (gameState.bestTimes[key] < best) best = gameState.bestTimes[key];
        }
        statBest.textContent = best === Infinity ? '--:--.-' : formatTime(best);
    }
}

function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    const el = document.getElementById('toggle-sfx');
    if (el) el.textContent = sfxEnabled ? 'ON' : 'OFF';
    if (!sfxEnabled) stopEngineSound();
}

function toggleMusic() {
    musicEnabled = !musicEnabled;
    const el = document.getElementById('toggle-music');
    if (el) el.textContent = musicEnabled ? 'ON' : 'OFF';
}

function toggleVibration() {
    vibrationEnabled = !vibrationEnabled;
    const el = document.getElementById('toggle-vibration');
    if (el) el.textContent = vibrationEnabled ? 'ON' : 'OFF';
}

// ============================================================================
// 26. RACE INITIALIZATION
// ============================================================================

let raceCars = [];
let raceTrack = null;
let decorations = [];

function startRace(trackIndex) {
    const track = TRACKS[trackIndex];
    if (!track) return;

    gameState.currentTrack = trackIndex;
    gameState.racing = false;
    gameState.paused = false;
    gameState.raceTime = 0;

    particles = [];

    const startPos = track.waypoints[0];
    const startAngle = Math.atan2(
        track.waypoints[1].y - startPos.y,
        track.waypoints[1].x - startPos.x
    );

    // Staggered starting grid
    const perpAngle = startAngle + Math.PI / 2;
    const gridPositions = [
        { along: 0, side: -20 },    // 1st row left
        { along: 0, side: 20 },     // 1st row right
        { along: -50, side: -20 },  // 2nd row left
        { along: -50, side: 20 },   // 2nd row right
    ];

    // Choose AI car definitions (different from player)
    const playerCarId = gameState.selectedCar;
    const availableAIIds = [0, 1, 2, 3, 4].filter(id => id !== playerCarId);
    // Pick 3 AI cars
    const aiCarIds = [];
    for (let i = 0; i < 3; i++) {
        aiCarIds.push(availableAIIds[i % availableAIIds.length]);
    }

    const allCars = [];
    const aiSpeedFactors = [0.88, 0.92, 0.96];
    const aiOffsets = [-15, 0, 15];

    for (let i = 0; i < 4; i++) {
        const pos = gridPositions[i];
        const x = startPos.x + Math.cos(startAngle) * pos.along + Math.cos(perpAngle) * pos.side;
        const y = startPos.y + Math.sin(startAngle) * pos.along + Math.sin(perpAngle) * pos.side;
        const isPlayer = (i === 0);

        let carDef, colorIdx;
        if (isPlayer) {
            carDef = CARS[playerCarId];
            colorIdx = gameState.carColors[playerCarId] || 0;
        } else {
            const aiIdx = i - 1;
            carDef = CARS[aiCarIds[aiIdx]] || CARS[0];
            colorIdx = (aiIdx + 1) % carDef.colors.length;
        }

        allCars.push(createCar(
            x, y, startAngle,
            carDef, colorIdx, isPlayer,
            isPlayer ? 1.0 : aiSpeedFactors[i - 1],
            isPlayer ? 0 : aiOffsets[i - 1]
        ));
    }

    raceCars = allCars;
    raceTrack = track;
    decorations = generateDecorations(track);

    // Show game screen
    showScreen('game-screen');

    // Setup HUD
    const trackNameEl = document.getElementById('track-name-hud');
    if (trackNameEl) trackNameEl.textContent = track.name;
    const lapTotalEl = document.getElementById('lap-total');
    if (lapTotalEl) lapTotalEl.textContent = CONFIG.LAPS;

    // Hide overlays
    const pauseOverlay = document.getElementById('pause-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    const resultsOverlay = document.getElementById('results-overlay');
    if (resultsOverlay) resultsOverlay.style.display = 'none';

    // Resize canvas
    resizeCanvas();

    // Snap camera to player
    const canvas = document.getElementById('gameCanvas');
    if (canvas) {
        camera.x = allCars[0].x - canvas.width / 2;
        camera.y = allCars[0].y - canvas.height / 2;
    }

    // Start countdown
    startCountdown();
}

// ============================================================================
// 27. COUNTDOWN
// ============================================================================

let countdownInterval = null;

function startCountdown() {
    const overlay = document.getElementById('countdown-overlay');
    const text = document.getElementById('countdown-text');
    if (!overlay || !text) {
        gameState.racing = true;
        startEngineSound();
        return;
    }

    overlay.style.display = 'flex';
    gameState.racing = false;

    let count = CONFIG.COUNTDOWN_TIME;
    text.textContent = count;
    text.className = 'countdown-number';
    playCountdownBeep(false);

    if (countdownInterval) clearInterval(countdownInterval);

    countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            text.textContent = count;
            text.className = 'countdown-number';
            playCountdownBeep(false);
        } else if (count === 0) {
            text.textContent = 'GO!';
            text.className = 'countdown-number go';
            playCountdownBeep(true);
        } else {
            clearInterval(countdownInterval);
            countdownInterval = null;
            overlay.style.display = 'none';
            gameState.racing = true;
            startEngineSound();
        }
    }, 1000);
}

// ============================================================================
// 28. GAME LOOP
// ============================================================================

let lastTime = 0;
let raceEnded = false;

function gameLoop(timestamp) {
    requestAnimationFrame(gameLoop);

    if (!lastTime) lastTime = timestamp;
    const deltaTime = Math.min(timestamp - lastTime, 50); // Cap at 50ms (20fps min)
    lastTime = timestamp;
    const dt60 = deltaTime / 16.667; // Normalize to 60fps

    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Only run game logic when on game screen
    if (gameState.screen !== 'game') return;

    // Always render if on game screen (even when paused)
    if (raceCars.length > 0 && raceTrack) {
        // If paused or not racing, just render
        if (!gameState.racing || gameState.paused) {
            renderGame(ctx, canvas);
            renderMinimap(raceTrack, raceCars);
            return;
        }

        // Reset race ended flag for new race
        raceEnded = false;

        // ---- GAME LOGIC ----

        // Update race time
        gameState.raceTime += deltaTime;

        // Update player car
        const player = raceCars[0];
        if (!player.finished) {
            updatePlayerCar(player, dt60);
        } else {
            // Player finished — slow down
            player.speed *= (1 - 0.03 * dt60);
        }

        // Update AI cars
        for (let i = 1; i < raceCars.length; i++) {
            updateAI(raceCars[i], raceTrack, dt60);
        }

        // Check off-road for all
        for (const car of raceCars) {
            car.offroad = !isOnRoad(car.x, car.y, raceTrack);
        }

        // Check collisions
        checkCarCollisions(raceCars);

        // Update checkpoints
        for (const car of raceCars) {
            if (!car.finished) updateCheckpoints(car, raceTrack);
        }

        // Calculate positions
        calculatePositions(raceCars, raceTrack);

        // Update particles
        updateParticles(dt60);

        // Spawn particles
        if (player.nitroActive && player.nitro > 0) {
            spawnNitroParticles(player);
        }
        if (Math.abs(player.speed) > player.carDef.maxSpeed * 0.7) {
            spawnSpeedParticles(player);
        }

        // Update camera
        updateCamera(player, canvas);

        // Update engine sound frequency
        updateEngineSound(player.speed, player.carDef.maxSpeed);

        // Update HUD
        updateHUD(player);

        // ---- RENDER ----
        renderGame(ctx, canvas);
        renderMinimap(raceTrack, raceCars);

        // Check race end conditions
        if (player.finished && !raceEnded) {
            raceEnded = true;
            endRace();
        }

        // If all AI finished and player hasn't, force finish
        const allOthersFinished = raceCars.slice(1).every(c => c.finished);
        if (allOthersFinished && !player.finished) {
            // Give player more time — don't force end immediately
            // But if race has gone on too long (>5 min), force end
            if (gameState.raceTime > 300000) {
                player.finished = true;
                player.finishTime = gameState.raceTime;
                raceEnded = true;
                endRace();
            }
        }
    }
}

// ============================================================================
// 29. RENDER GAME
// ============================================================================

function renderGame(ctx, canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!raceTrack) return;

    // Render track
    renderTrack(ctx, raceTrack, camera.x, camera.y);

    // Render decorations
    renderDecorations(ctx, decorations, camera.x, camera.y);

    // Sort cars by y position for depth (subtle top-down ordering)
    const sortedCars = [...raceCars].sort((a, b) => a.y - b.y);

    // Render cars
    for (const car of sortedCars) {
        renderCar(ctx, car, camera.x, camera.y);
    }

    // Render particles on top
    renderParticles(ctx, camera.x, camera.y);
}

// ============================================================================
// 30. END RACE
// ============================================================================

function endRace() {
    gameState.racing = false;
    stopEngineSound();

    const player = raceCars[0];
    const position = player.position;
    const time = player.finishTime || gameState.raceTime;
    const reward = CONFIG.REWARDS[position - 1] || 200;

    // Update stats
    gameState.money += reward;
    gameState.totalRaces++;
    if (position === 1) gameState.totalWins++;

    // Best time
    const trackKey = gameState.currentTrack;
    if (gameState.bestTimes[trackKey] === undefined || time < gameState.bestTimes[trackKey]) {
        gameState.bestTimes[trackKey] = time;
    }

    // Championship tracking
    if (gameState.champActive) {
        const champPts = CHAMP_POINTS[position - 1] || 0;
        gameState.champPoints += champPts;
        gameState.champResults.push({
            trackIndex: gameState.currentTrack,
            position: position,
            time: time,
            points: champPts,
        });
        gameState.champTrackIndex++;
    }

    saveGame();

    // Show results overlay
    const overlay = document.getElementById('results-overlay');
    const titleEl = document.getElementById('result-title');
    const posEl = document.getElementById('result-position');
    const timeEl = document.getElementById('result-time');
    const rewardEl = document.getElementById('result-reward');
    const restartBtn = document.getElementById('btn-restart-result');
    const nextBtn = document.getElementById('btn-next-race');

    if (titleEl) {
        titleEl.textContent = position === 1 ? '🏆 VITÓRIA!' : 'RESULTADO';
        titleEl.className = position === 1 ? 'victory' : '';
    }
    if (posEl) posEl.textContent = position + 'º';
    if (timeEl) timeEl.textContent = formatTime(time);
    if (rewardEl) rewardEl.textContent = '+' + reward + ' CR';

    // Championship buttons
    if (gameState.champActive) {
        if (restartBtn) restartBtn.style.display = 'none';
        if (nextBtn) {
            if (gameState.champTrackIndex < TRACKS.length) {
                nextBtn.style.display = 'block';
                nextBtn.textContent = 'PRÓXIMA CORRIDA';
            } else {
                nextBtn.style.display = 'block';
                nextBtn.textContent = 'VER RESULTADO';
            }
        }
    } else {
        if (restartBtn) restartBtn.style.display = 'block';
        if (nextBtn) nextBtn.style.display = 'none';
    }

    if (overlay) overlay.style.display = 'flex';

    if (position === 1) playVictory();
}

// ============================================================================
// 31. RESIZE HANDLER
// ============================================================================

function resizeCanvas() {
    const canvas = document.getElementById('gameCanvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// ============================================================================
// 32. HELPER FUNCTIONS
// ============================================================================

function formatTime(ms) {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const tenths = Math.floor((ms % 1000) / 100);
    return String(mins).padStart(2, '0') + ':' +
        String(secs).padStart(2, '0') + '.' + tenths;
}

function updateMoneyDisplays() {
    const moneyEls = ['menu-money', 'garage-money'];
    moneyEls.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = gameState.money;
    });
    const winsEl = document.getElementById('menu-wins');
    if (winsEl) winsEl.textContent = gameState.totalWins;
    const racesEl = document.getElementById('menu-races');
    if (racesEl) racesEl.textContent = gameState.totalRaces;
}

function togglePause() {
    if (!gameState.racing && !gameState.paused) return;
    gameState.paused = !gameState.paused;
    const overlay = document.getElementById('pause-overlay');
    if (overlay) overlay.style.display = gameState.paused ? 'flex' : 'none';

    if (gameState.paused) {
        stopEngineSound();
    } else {
        if (sfxEnabled) startEngineSound();
    }
}

function restartRace() {
    const pauseOverlay = document.getElementById('pause-overlay');
    const resultsOverlay = document.getElementById('results-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    if (resultsOverlay) resultsOverlay.style.display = 'none';
    stopEngineSound();
    raceEnded = false;
    startRace(gameState.currentTrack);
}

function exitToMenu() {
    const pauseOverlay = document.getElementById('pause-overlay');
    const resultsOverlay = document.getElementById('results-overlay');
    if (pauseOverlay) pauseOverlay.style.display = 'none';
    if (resultsOverlay) resultsOverlay.style.display = 'none';
    gameState.racing = false;
    gameState.paused = false;
    gameState.champActive = false;
    raceEnded = false;
    stopEngineSound();
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
    const countdownOverlay = document.getElementById('countdown-overlay');
    if (countdownOverlay) countdownOverlay.style.display = 'none';
    showScreen('menu-screen');
}

// ============================================================================
// 33. DECORATIONS GENERATOR
// ============================================================================

function generateDecorations(track) {
    const decs = [];
    const wp = track.waypoints;

    // Seed-like random using a simple approach — just generate once
    for (let i = 0; i < wp.length; i++) {
        const j = (i + 1) % wp.length;
        const mx = (wp[i].x + wp[j].x) / 2;
        const my = (wp[i].y + wp[j].y) / 2;
        const segAngle = Math.atan2(wp[j].y - wp[i].y, wp[j].x - wp[i].x) + Math.PI / 2;

        // Place decorations on both sides of the road
        for (let side = -1; side <= 1; side += 2) {
            const dist = track.roadWidth * 0.7 + pseudoRandom(i * 100 + side * 50) * 100 + 30;
            const dx = mx + Math.cos(segAngle) * dist * side;
            const dy = my + Math.sin(segAngle) * dist * side;

            if (track.theme.buildings) {
                const bw = 30 + pseudoRandom(i * 200 + side * 70) * 40;
                const bh = 30 + pseudoRandom(i * 300 + side * 90) * 50;
                const colorOpts = ['#111827', '#0f172a', '#1e1b4b'];
                const colorIdx = Math.floor(pseudoRandom(i * 400 + side * 110) * 3);

                // Pre-generate window pattern
                const windows = [];
                for (let wx = -bw / 2 + 5; wx < bw / 2 - 5; wx += 10) {
                    for (let wy = -bh / 2 + 5; wy < bh / 2 - 5; wy += 10) {
                        if (pseudoRandom(i * 500 + wx * 7 + wy * 13 + side * 1000) > 0.4) {
                            windows.push({ ox: wx, oy: wy });
                        }
                    }
                }

                decs.push({
                    type: 'building',
                    x: dx, y: dy,
                    w: bw, h: bh,
                    color: colorOpts[colorIdx],
                    glow: track.theme.decorColor,
                    windows: windows,
                });
            } else {
                decs.push({
                    type: 'rock',
                    x: dx, y: dy,
                    r: 5 + pseudoRandom(i * 600 + side * 130) * 12,
                    color: '#3a3020',
                });
            }
        }

        // Additional random decorations
        if (pseudoRandom(i * 700) > 0.5) {
            const extraDist = track.roadWidth + 60 + pseudoRandom(i * 800) * 150;
            const extraAngle = pseudoRandom(i * 900) * Math.PI * 2;
            const ex = mx + Math.cos(extraAngle) * extraDist;
            const ey = my + Math.sin(extraAngle) * extraDist;

            if (track.theme.buildings) {
                const bw = 20 + pseudoRandom(i * 1000) * 30;
                const bh = 20 + pseudoRandom(i * 1100) * 40;
                const windows = [];
                for (let wx = -bw / 2 + 5; wx < bw / 2 - 5; wx += 10) {
                    for (let wy = -bh / 2 + 5; wy < bh / 2 - 5; wy += 10) {
                        if (pseudoRandom(i * 1200 + wx * 11 + wy * 17) > 0.45) {
                            windows.push({ ox: wx, oy: wy });
                        }
                    }
                }
                decs.push({
                    type: 'building',
                    x: ex, y: ey,
                    w: bw, h: bh,
                    color: '#111827',
                    glow: track.theme.decorColor,
                    windows: windows,
                });
            } else {
                decs.push({
                    type: 'rock',
                    x: ex, y: ey,
                    r: 4 + pseudoRandom(i * 1300) * 8,
                    color: '#2a2015',
                });
            }
        }

        // Extra scattered decorations for more density
        for (let k = 0; k < 2; k++) {
            const eDist = track.roadWidth * 1.2 + pseudoRandom(i * 1400 + k * 500) * 200;
            const eAngle = pseudoRandom(i * 1500 + k * 600) * Math.PI * 2;
            const ex2 = mx + Math.cos(eAngle) * eDist;
            const ey2 = my + Math.sin(eAngle) * eDist;

            if (track.theme.buildings) {
                const bw = 15 + pseudoRandom(i * 1600 + k * 700) * 25;
                const bh = 15 + pseudoRandom(i * 1700 + k * 800) * 35;
                const windows = [];
                for (let wx = -bw / 2 + 5; wx < bw / 2 - 5; wx += 10) {
                    for (let wy = -bh / 2 + 5; wy < bh / 2 - 5; wy += 10) {
                        if (pseudoRandom(i * 1800 + k * 900 + wx * 3 + wy * 5) > 0.5) {
                            windows.push({ ox: wx, oy: wy });
                        }
                    }
                }
                decs.push({
                    type: 'building',
                    x: ex2, y: ey2,
                    w: bw, h: bh,
                    color: ['#111827', '#0f172a', '#1e1b4b'][Math.floor(pseudoRandom(i * 1900 + k * 1000) * 3)],
                    glow: track.theme.decorColor,
                    windows: windows,
                });
            } else {
                // Desert: add some cacti (tall narrow rectangles) and rocks
                if (pseudoRandom(i * 2000 + k * 1100) > 0.6) {
                    decs.push({
                        type: 'cactus',
                        x: ex2, y: ey2,
                        h: 8 + pseudoRandom(i * 2100 + k * 1200) * 15,
                        color: '#2d4a1e',
                    });
                } else {
                    decs.push({
                        type: 'rock',
                        x: ex2, y: ey2,
                        r: 3 + pseudoRandom(i * 2200 + k * 1300) * 6,
                        color: '#3a3020',
                    });
                }
            }
        }
    }

    return decs;
}

// Deterministic pseudo-random based on seed value
function pseudoRandom(seed) {
    let x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
}

function renderDecorations(ctx, decs, camX, camY) {
    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;

    for (const d of decs) {
        const sx = d.x - camX;
        const sy = d.y - camY;

        // Frustum culling
        const margin = 120;
        if (sx < -margin || sx > cw + margin || sy < -margin || sy > ch + margin) continue;

        if (d.type === 'building') {
            // Building body
            ctx.fillStyle = d.color;
            ctx.fillRect(sx - d.w / 2, sy - d.h / 2, d.w, d.h);

            // Neon edge
            ctx.strokeStyle = d.glow;
            ctx.lineWidth = 1;
            ctx.globalAlpha = 0.35;
            ctx.strokeRect(sx - d.w / 2, sy - d.h / 2, d.w, d.h);
            ctx.globalAlpha = 1;

            // Pre-computed window lights
            if (d.windows && d.windows.length > 0) {
                ctx.fillStyle = d.glow;
                ctx.globalAlpha = 0.25;
                for (const win of d.windows) {
                    ctx.fillRect(sx + win.ox, sy + win.oy, 4, 4);
                }
                ctx.globalAlpha = 1;
            }
        } else if (d.type === 'cactus') {
            // Simple cactus shape
            ctx.fillStyle = d.color;
            ctx.fillRect(sx - 2, sy - d.h / 2, 4, d.h);
            // Arms
            ctx.fillRect(sx - 6, sy - d.h * 0.2, 4, 3);
            ctx.fillRect(sx - 6, sy - d.h * 0.2 - 5, 3, 5);
            ctx.fillRect(sx + 2, sy + d.h * 0.1, 5, 3);
            ctx.fillRect(sx + 5, sy + d.h * 0.1 - 4, 3, 4);
        } else {
            // Rock
            ctx.fillStyle = d.color;
            ctx.beginPath();
            ctx.arc(sx, sy, d.r, 0, Math.PI * 2);
            ctx.fill();

            // Slight highlight
            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            ctx.beginPath();
            ctx.arc(sx - d.r * 0.3, sy - d.r * 0.3, d.r * 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// ============================================================================
// 34. EVENT LISTENERS SETUP (DOMContentLoaded)
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Load saved game
    loadGame();

    // Detect touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
        document.body.classList.add('touch');
    }

    // --- Menu Buttons ---
    const btnPlay = document.getElementById('btn-play');
    if (btnPlay) btnPlay.addEventListener('click', () => {
        ensureAudioContext();
        showScreen('track-select-screen');
    });

    const btnGarage = document.getElementById('btn-garage');
    if (btnGarage) btnGarage.addEventListener('click', () => {
        ensureAudioContext();
        showScreen('garage-screen');
    });

    const btnChamp = document.getElementById('btn-championship');
    if (btnChamp) btnChamp.addEventListener('click', () => {
        ensureAudioContext();
        showScreen('championship-screen');
    });

    const btnSettings = document.getElementById('btn-settings');
    if (btnSettings) btnSettings.addEventListener('click', () => {
        ensureAudioContext();
        showScreen('settings-screen');
    });

    // --- Back Buttons ---
    const btnBackTracks = document.getElementById('btn-back-tracks');
    if (btnBackTracks) btnBackTracks.addEventListener('click', () => showScreen('menu-screen'));

    const btnBackGarage = document.getElementById('btn-back-garage');
    if (btnBackGarage) btnBackGarage.addEventListener('click', () => showScreen('menu-screen'));

    const btnBackChamp = document.getElementById('btn-back-champ');
    if (btnBackChamp) btnBackChamp.addEventListener('click', () => showScreen('menu-screen'));

    const btnBackSettings = document.getElementById('btn-back-settings');
    if (btnBackSettings) btnBackSettings.addEventListener('click', () => showScreen('menu-screen'));

    // --- Game / Pause Buttons ---
    const pauseBtn = document.getElementById('pause-btn');
    if (pauseBtn) pauseBtn.addEventListener('click', togglePause);

    const btnResume = document.getElementById('btn-resume');
    if (btnResume) btnResume.addEventListener('click', togglePause);

    const btnRestartPause = document.getElementById('btn-restart-pause');
    if (btnRestartPause) btnRestartPause.addEventListener('click', () => restartRace());

    const btnMenuPause = document.getElementById('btn-menu-pause');
    if (btnMenuPause) btnMenuPause.addEventListener('click', () => exitToMenu());

    const btnRestartResult = document.getElementById('btn-restart-result');
    if (btnRestartResult) btnRestartResult.addEventListener('click', () => restartRace());

    const btnMenuResult = document.getElementById('btn-menu-result');
    if (btnMenuResult) btnMenuResult.addEventListener('click', () => exitToMenu());

    const btnNextRace = document.getElementById('btn-next-race');
    if (btnNextRace) btnNextRace.addEventListener('click', () => nextChampRace());

    // --- Settings ---
    const toggleSfxBtn = document.getElementById('toggle-sfx');
    if (toggleSfxBtn) toggleSfxBtn.addEventListener('click', toggleSfx);

    const toggleMusicBtn = document.getElementById('toggle-music');
    if (toggleMusicBtn) toggleMusicBtn.addEventListener('click', toggleMusic);

    const toggleVibBtn = document.getElementById('toggle-vibration');
    if (toggleVibBtn) toggleVibBtn.addEventListener('click', toggleVibration);

    const btnReset = document.getElementById('btn-reset');
    if (btnReset) btnReset.addEventListener('click', resetProgress);

    // --- Garage ---
    const btnBuy = document.getElementById('btn-buy');
    if (btnBuy) btnBuy.addEventListener('click', buySelectedCar);

    const btnSelect = document.getElementById('btn-select');
    if (btnSelect) btnSelect.addEventListener('click', selectCurrentCar);

    // --- Championship ---
    const btnStartChamp = document.getElementById('btn-start-champ');
    if (btnStartChamp) btnStartChamp.addEventListener('click', startChampionship);

    // --- Input ---
    setupInputListeners();
    setupMobileControls();

    // --- Window resize ---
    window.addEventListener('resize', resizeCanvas);

    // --- Update initial displays ---
    updateMoneyDisplays();

    // --- Start the game loop ---
    lastTime = 0;
    requestAnimationFrame(gameLoop);
});

// ============================================================================
// END OF GAME ENGINE
// ============================================================================
