(() => {
  'use strict';

  // --- Realistic Textures (loaded from assets/textures/) ---
  const TEX_URLS = {
    rock: 'assets/textures/rock.webp',
    teak: 'assets/textures/teak.webp',
    scales: 'assets/textures/scales.webp',
    waterNorm: 'assets/textures/waterNorm.webp',
    snoekSkin: 'assets/textures/snoekSkin.webp',
    yellowtailSkin: 'assets/textures/yellowtailSkin.webp',
    redRomanSkin: 'assets/textures/redRomanSkin.webp',
    galjoenSkin: 'assets/textures/galjoenSkin.webp',
    boatHull: 'assets/textures/boatHull.webp',
    cityFacade: 'assets/textures/cityFacade.webp',
    lighthouseMasonry: 'assets/textures/lighthouseMasonry.webp',
    capeFynbos: 'assets/textures/capeFynbos.webp',
    rodCarbon: 'assets/textures/rodCarbon.webp',
    rodCork: 'assets/textures/rodCork.webp',
    kbConcrete: 'assets/textures/kbConcrete.webp',
    kbCorrugated: 'assets/textures/kbCorrugated.webp',
    kbFishIce: 'assets/textures/kbFishIce.webp',
    kbChalkboard: 'assets/textures/kbChalkboard.webp',
    kbTimber: 'assets/textures/kbTimber.webp',
    tmCliffStrata: 'assets/textures/tmCliffStrata.webp',
    anglerJacket: 'assets/textures/anglerJacket.webp'
  };

  // --- Game Data: Authentic Cape Town Fish Species with Species-Matched Realistic Textures ---
  const SPECIES = [
    {
      id: 'hottentot', name: 'Hottentot', rarity: 'common', zones: ['inshore'],
      minW: 0.4, maxW: 1.9, pricePerKg: 75, fight: 0.65,
      skin: 'galjoenSkin', tint: 0xb7bf9f, finColor: 0x35302a, tailShape: 'fork',
      bodyScale: [1.02, 0.47, 0.2], tailSize: 0.34, swimFreq: 6.5,
      desc: 'Bronze-silver kelp reef bream common off Table Bay.'
    },
    {
      id: 'elf', name: 'Elf / Shad', rarity: 'common', zones: ['inshore', 'reef'],
      minW: 0.8, maxW: 3.4, pricePerKg: 88, fight: 0.9,
      skin: 'snoekSkin', tint: 0xd0ebf2, finColor: 0x9fb088, tailShape: 'fork',
      bodyScale: [1.18, 0.33, 0.16], tailSize: 0.38, swimFreq: 8.2,
      desc: 'Fast blue-green coastal predator with fierce headshakes.'
    },
    {
      id: 'snoek', name: 'Cape Snoek', rarity: 'uncommon', zones: ['inshore', 'reef'],
      minW: 2.2, maxW: 6.8, pricePerKg: 105, fight: 1.1,
      skin: 'snoekSkin', tint: 0xf4f9ff, finColor: 0x4c6278, tailShape: 'fork',
      bodyScale: [1.72, 0.22, 0.125], tailSize: 0.38, swimFreq: 9.0,
      desc: 'Iconic sleek silver blade-fish of the Cape winter run.'
    },
    {
      id: 'galjoen', name: 'Galjoen', rarity: 'uncommon', zones: ['inshore'],
      minW: 0.9, maxW: 3.8, pricePerKg: 138, fight: 1.18,
      skin: 'galjoenSkin', tint: 0xffffff, finColor: 0x3d362d, tailShape: 'round',
      bodyScale: [0.96, 0.49, 0.21], tailSize: 0.35, swimFreq: 6.8,
      desc: 'South Africa’s national fish, famous for stubborn surf runs.'
    },
    {
      id: 'red_roman', name: 'Red Roman', rarity: 'uncommon', zones: ['reef'],
      minW: 1.2, maxW: 4.1, pricePerKg: 145, fight: 1.05,
      skin: 'redRomanSkin', tint: 0xffffff, finColor: 0xd93829, tailShape: 'round',
      bodyScale: [1.02, 0.510, 0.22], tailSize: 0.36, swimFreq: 6.4,
      desc: 'Brilliant scarlet reef favourite lurking along False Bay drops.'
    },
    {
      id: 'steenbras', name: 'White Steenbras', rarity: 'rare', zones: ['inshore', 'reef'],
      minW: 2.6, maxW: 8.8, pricePerKg: 165, fight: 1.32,
      skin: 'galjoenSkin', tint: 0xe6edf2, finColor: 0x7a8a96, tailShape: 'fork',
      bodyScale: [1.18, 0.401, 0.19], tailSize: 0.37, swimFreq: 7.0,
      desc: 'Broad-shouldered barred silver trophy prized across the Cape.'
    },
    {
      id: 'geelbek', name: 'Geelbek', rarity: 'rare', zones: ['reef', 'deep'],
      minW: 3.5, maxW: 11.5, pricePerKg: 175, fight: 1.4,
      skin: 'snoekSkin', tint: 0xf7f7e6, finColor: 0x8b8a78, tailShape: 'emarginate',
      bodyScale: [1.34, 0.33, 0.17], tailSize: 0.39, swimFreq: 7.8,
      desc: 'Cape Salmon — gleaming silver with its signature golden mouth.'
    },
    {
      id: 'kob', name: 'Kob (Kabeljou)', rarity: 'rare', zones: ['reef', 'deep'],
      minW: 4.2, maxW: 17.5, pricePerKg: 168, fight: 1.5,
      skin: 'snoekSkin', tint: 0xd6d2c4, finColor: 0x7a735f, tailShape: 'round',
      bodyScale: [1.38, 0.35, 0.2], tailSize: 0.35, swimFreq: 6.6,
      desc: 'Heavy coastal powerhouse that hugs the bottom and pulls hard.'
    },
    {
      id: 'yellowtail', name: 'Yellowtail', rarity: 'epic', zones: ['reef', 'deep'],
      minW: 5.0, maxW: 16.5, pricePerKg: 215, fight: 1.72,
      skin: 'yellowtailSkin', tint: 0xffffff, finColor: 0xf2c12e, tailShape: 'crescent',
      bodyScale: [1.4, 0.31, 0.18], tailSize: 0.45, swimFreq: 9.8,
      desc: 'Golden-striped torpedo built for blistering offshore runs.'
    },
    {
      id: 'tuna', name: 'Yellowfin Tuna', rarity: 'epic', zones: ['deep'],
      minW: 13.0, maxW: 42.0, pricePerKg: 245, fight: 2.05,
      skin: 'yellowtailSkin', tint: 0xd2e4ff, finColor: 0xffd026, tailShape: 'crescent',
      bodyScale: [1.36, 0.42, 0.25], tailSize: 0.48, swimFreq: 10.6,
      desc: 'The ultimate Cape Point canyon prize. Relentless stamina!'
    }
  ];

  // --- Zones ---
  const ZONES = [
    { id: 'inshore', name: 'Table Bay Inshore', minBoat: 0, waterDeep: 0x0b3a4a, waterShallow: 0x18808a, desc: 'Calm kelp edges below Table Mountain.' },
    { id: 'reef', name: 'False Bay Reefs', minBoat: 1, waterDeep: 0x082e45, waterShallow: 0x126b82, desc: 'Rich rocky drops. Requires Hout Bay Ski Boat.' },
    { id: 'deep', name: 'Cape Point Deep', minBoat: 2, waterDeep: 0x061f38, waterShallow: 0x0b4c73, desc: 'Blue offshore canyon. Requires Cape Point Sportfisher.' }
  ];

  // --- Upgrades ---
  const GEAR = {
    rods: [
      { id: 0, name: 'Kalk Bay Fiberglass', price: 0, castBonus: 0, power: 1.0, color: 0x2f6b82, desc: 'Reliable starter rod. Max cast ~26 m.' },
      { id: 1, name: 'Carbon Inshore 10ft', price: 650, castBonus: 6, power: 1.25, color: 0x1f2937, desc: 'Crisp carbon flex. +6 m cast, +25% leverage.' },
      { id: 2, name: 'Offshore Jigging Pro', price: 2100, castBonus: 12, power: 1.55, color: 0xb91c1c, desc: 'Built for Yellowtail & Kob. +12 m cast, +55% power.' },
      { id: 3, name: 'Big Game Tuna Stick', price: 5800, castBonus: 18, power: 1.9, color: 0xd97706, desc: 'Heavy roller-guide beast. +18 m cast, +90% power.' }
    ],
    reels: [
      { id: 0, name: 'Harbour Spin 4000', price: 0, reelSpeed: 1.0, dragSmooth: 1.0, desc: 'Smooth basic drag for inshore species.' },
      { id: 1, name: 'Saltwater Shield 6000', price: 750, reelSpeed: 1.32, dragSmooth: 1.18, desc: '+32% retrieve speed, steadier drag.' },
      { id: 2, name: 'Lever Drag Offshore', price: 2400, reelSpeed: 1.68, dragSmooth: 1.38, desc: '+68% retrieve speed, cooler tension spikes.' },
      { id: 3, name: 'Gold Tiagra 50W', price: 6400, reelSpeed: 2.1, dragSmooth: 1.62, desc: 'Pro big-game winch. Tames raging tuna.' }
    ],
    lines: [
      { id: 0, name: '10 lb Clear Mono', price: 0, strength: 1.0, coolRate: 1.0, desc: 'Standard nylon line. Watch the red zone.' },
      { id: 1, name: '25 lb Cape Braid', price: 550, strength: 1.35, coolRate: 1.22, desc: '+35% snap strength, faster tension recovery.' },
      { id: 2, name: '50 lb Fluorocarbon', price: 1850, strength: 1.75, coolRate: 1.45, desc: 'Abrasion-proof reef leader. +75% strength.' },
      { id: 3, name: '80 lb Hollow Core', price: 4800, strength: 2.25, coolRate: 1.75, desc: 'Trophy-grade strength for Cape Point monsters.' }
    ],
    hooks: [
      { id: 0, name: '#4 Small Reef Hook', short: '#4', price: 0, minW: 0.3, maxW: 3.6, desc: 'Ideal for Hottentot, Galjoen, Elf & Red Roman. Big fish can spit it.' },
      { id: 1, name: '#1/0 All-Round Hook', short: '#1/0', price: 240, minW: 0.8, maxW: 9.2, desc: 'Versatile Cape hook for Snoek, Steenbras, Elf & Red Roman.' },
      { id: 2, name: '#4/0 Circle Hook', short: '#4/0', price: 680, minW: 2.2, maxW: 20.5, desc: 'Self-setting offshore hook for Geelbek, Kob, Yellowtail & big Snoek.' },
      { id: 3, name: '#8/0 Big Game Forged', short: '#8/0', price: 1850, minW: 4.8, maxW: 52.0, desc: 'Heavy forged steel for Cape Point Yellowtail & Yellowfin Tuna.' }
    ],
    baits: [
      { id: 0, name: 'Pilchard Strip', short: 'Pilchard', kind: 'Bait', price: 0, biteSpeed: 1.0, rareBonus: 0.0, sizeBonus: 1.0, targets: ['hottentot', 'elf', 'galjoen', 'steenbras', 'kob'], desc: 'Oily Cape bait. Best for Hottentot, Elf, Galjoen & Steenbras.' },
      { id: 1, name: 'White Mussel', short: 'Mussel', kind: 'Bait', price: 180, biteSpeed: 1.15, rareBonus: 0.08, sizeBonus: 1.05, targets: ['galjoen', 'hottentot', 'steenbras', 'red_roman'], desc: 'Classic kelp-bed bait. Prime for Galjoen, Steenbras & Red Roman.' },
      { id: 2, name: 'Snoek Spinner', short: 'Spinner', kind: 'Lure', price: 390, biteSpeed: 1.32, rareBonus: 0.16, sizeBonus: 1.12, targets: ['snoek', 'elf', 'yellowtail'], desc: 'Flashing metal spoon. Twitch to trigger vicious Snoek & Yellowtail hits.' },
      { id: 3, name: 'Squid Jig', short: 'Squid Jig', kind: 'Lure', price: 480, biteSpeed: 1.25, rareBonus: 0.20, sizeBonus: 1.14, targets: ['red_roman', 'geelbek', 'kob', 'snoek'], desc: 'Glow skirt lure built for False Bay reef drops & bottom hunters.' },
      { id: 4, name: 'Live Maasbanker', short: 'Maasbanker', kind: 'Bait', price: 1150, biteSpeed: 1.45, rareBonus: 0.30, sizeBonus: 1.24, targets: ['steenbras', 'geelbek', 'kob', 'yellowtail'], desc: 'Live baitfish for trophy Steenbras, Kob, Geelbek & Yellowtail.' },
      { id: 5, name: 'Silver Tuna Plug', short: 'Tuna Plug', kind: 'Lure', price: 2900, biteSpeed: 1.65, rareBonus: 0.48, sizeBonus: 1.36, targets: ['yellowtail', 'tuna', 'geelbek', 'snoek'], desc: 'High-action offshore plug engineered for Cape Point pelagics.' }
    ],
    boats: [
      { id: 0, name: 'Kalk Bay Skiff', price: 0, length: 5.8, width: 2.4, desc: 'Nimble starter teak-deck skiff. Table Bay Inshore.' },
      { id: 1, name: 'Hout Bay Ski Boat', price: 2500, length: 7.4, width: 2.9, desc: 'Twin-engine center console with T-top. Unlocks False Bay Reefs.' },
      { id: 2, name: 'Cape Point Sportfisher', price: 9500, length: 9.4, width: 3.6, desc: 'Offshore flybridge cruiser with outriggers. Unlocks Cape Point Deep!' }
    ]
  };

  // --- Player & Live Environment State ---
  const state = {
    money: 150,
    streak: 0,
    order: null,
    struck: null,
    livewell: [],
    catchLog: {},
    owned: { rods: [0], reels: [0], lines: [0], hooks: [0], baits: [0], boats: [0] },
    equipped: { rods: 0, reels: 0, lines: 0, hooks: 0, baits: 0, boats: 0 },
    castTwitchBoost: 0,
    zone: 'inshore',
    soundOn: true,
    graphicsPreset: 'high',
    graphicsShadows: true,
    graphicsBloom: true,
    started: false,
    phase: 'idle',
    pointerDown: false,
    castPower: 0,
    castDir: 1,
    castTime: 0,
    castStart: new THREE.Vector3(),
    castTarget: new THREE.Vector3(),
    lurePos: new THREE.Vector3(0, 0.2, 10),
    waitTimer: 0,
    biteTimer: 0,
    activeFish: null,
    activeFishDist: 0,
    activeFishAngle: 0,
    tension: 0,
    redZoneTime: 0,
    fishBurst: false,
    fishBurstTimer: 0,
    fishLeapTimer: 0,
    fishLeapProgress: 0,
    fishPrevPos: new THREE.Vector2(0, 14),
    fishVelSmooth: new THREE.Vector2(0, 0),
    fishDisturbStrength: 0,
    rodFlex: 0,
    activeModal: null,
    shopTab: 'rods',
    marketTab: 'livewell',
    pendingCatch: null,
    // Player walk position on boat deck (local coordinates)
    mode: 'fishing', // 'fishing' | 'driving'
    boatX: 0.0,
    boatZ: 0.0,
    boatHeading: 0.0, // radians, 0 faces +Z (Table Mountain)
    boatSpeed: 0.0,   // units/sec forward (+ forward, - reverse)
    boatTurnRate: 0.0,
    boatBank: 0.0,
    walkX: 0.0,
    walkZ: 0.45,
    walkBob: 0,
    joyX: 0,
    joyY: 0,
    keys: {},
    // Live Cape Town weather (verified fallback snapshot for Dec 21, 2026)
    deckWetness: 0.22,
    deckWaterLevel: 0.0,
    weather: {
      tempC: 21,
      windKmh: 15,
      windDirDeg: 145, // Cape Town SE "Cape Doctor" default
      cloudCover: 0.68,
      precip: 0,
      code: 2,
      live: false
    }
  };

  function saveState() {
    const H = globalThis.CapeFishingHelpers;
    const payload = {
      money: state.money,
      streak: state.streak,
      order: state.order,
      livewell: state.livewell,
      catchLog: state.catchLog,
      owned: state.owned,
      equipped: state.equipped,
      zone: state.zone,
      boatX: Math.round(state.boatX * 10) / 10,
      boatZ: Math.round(state.boatZ * 10) / 10,
      boatHeading: Math.round(state.boatHeading * 100) / 100,
      graphicsPreset: state.graphicsPreset,
      graphicsShadows: state.graphicsShadows,
      graphicsBloom: state.graphicsBloom
    };
    const ok = H ? H.saveSaveState(localStorage, 'cape_fishing_v2', payload) : false;
    if (!ok) {
      try { localStorage.setItem('cape_fishing_v2', JSON.stringify(payload)); } catch (e) {}
    }
    const st = document.getElementById('save-status');
    if (st) st.textContent = 'Progress saved locally';
  }
  function loadState() {
    try {
      const H = globalThis.CapeFishingHelpers;
      const d = H
        ? H.loadSaveState(localStorage, 'cape_fishing_v2', 'cape_angler_v1')
        : JSON.parse(localStorage.getItem('cape_fishing_v2') || localStorage.getItem('cape_angler_v1') || 'null');
      if (!d) return;
      if (typeof d.money === 'number') state.money = d.money;
      state.streak = d.streak || 0; state.order = d.order || null;
      if (Array.isArray(d.livewell)) state.livewell = d.livewell;
      if (d.catchLog) state.catchLog = d.catchLog;
      if (d.owned) Object.assign(state.owned, d.owned);
      if (d.equipped) Object.assign(state.equipped, d.equipped);
      if (!Array.isArray(state.owned.hooks)) state.owned.hooks = [0];
      if (typeof state.equipped.hooks !== 'number') state.equipped.hooks = 0;
      if (d.zone && ZONES.some(z => z.id === d.zone)) state.zone = d.zone;
      if (typeof d.boatX === 'number') state.boatX = THREE.MathUtils.clamp(d.boatX, -1600, 1200);
      if (typeof d.boatZ === 'number') state.boatZ = THREE.MathUtils.clamp(d.boatZ, -500, 1900);
      if (typeof d.boatHeading === 'number') state.boatHeading = d.boatHeading;
      if (['auto', 'low', 'medium', 'high', 'ultra'].includes(d.graphicsPreset)) state.graphicsPreset = d.graphicsPreset;
      if (typeof d.graphicsShadows === 'boolean') state.graphicsShadows = d.graphicsShadows;
      if (typeof d.graphicsBloom === 'boolean') state.graphicsBloom = d.graphicsBloom;
    } catch (e) {}
  }
  loadState();

  // --- Synthesized Web Audio ---
  let audioCtx = null, oceanGain = null, engineOsc = null, engineGain = null, lastClickTime = 0;
  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return;
    }
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const bufSize = audioCtx.sampleRate * 3;
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufSize; i++) {
        const w = Math.random() * 2 - 1;
        data[i] = (last + 0.02 * w) / 1.02;
        last = data[i];
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buf; noise.loop = true;
      const filt = audioCtx.createBiquadFilter();
      filt.type = 'lowpass'; filt.frequency.value = 380;
      oceanGain = audioCtx.createGain();
      oceanGain.gain.value = state.soundOn ? 0.14 : 0;
      noise.connect(filt); filt.connect(oceanGain); oceanGain.connect(audioCtx.destination);
      noise.start();
      // Outboard engine rumble (quiet until driving)
      engineOsc = audioCtx.createOscillator();
      engineOsc.type = 'sawtooth';
      engineOsc.frequency.value = 48;
      const engFilt = audioCtx.createBiquadFilter();
      engFilt.type = 'lowpass'; engFilt.frequency.value = 140;
      engineGain = audioCtx.createGain();
      engineGain.gain.value = 0;
      engineOsc.connect(engFilt); engFilt.connect(engineGain); engineGain.connect(audioCtx.destination);
      engineOsc.start();
    } catch (e) {}
  }
  function playTone(freq, dur, type = 'sine', vol = 0.14, freqEnd = null) {
    if (!audioCtx || !state.soundOn) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd !== null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  function playNoiseBurst(dur, filterFreq, vol = 0.22, q = 1.2) {
    if (!audioCtx || !state.soundOn) return;
    const n = Math.floor(audioCtx.sampleRate * dur);
    const buf = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource(); src.buffer = buf;
    const f = audioCtx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = filterFreq; f.Q.value = q;
    const g = audioCtx.createGain();
    const t = audioCtx.currentTime;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f); f.connect(g); g.connect(audioCtx.destination);
    src.start(t);
  }
  const sfx = {
    cast: () => { playNoiseBurst(0.28, 700, 0.16, 1.5); playTone(460, 0.22, 'triangle', 0.08, 160); },
    splash: (big = false) => { playNoiseBurst(big ? 0.55 : 0.32, big ? 420 : 620, big ? 0.3 : 0.18, 0.9); },
    bite: () => {
      playNoiseBurst(0.45, 500, 0.32, 0.8);
      playTone(520, 0.12, 'triangle', 0.16, 780);
      setTimeout(() => playTone(780, 0.2, 'triangle', 0.18, 1040), 110);
    },
    reelTick: (tension) => {
      const now = performance.now();
      const gap = Math.max(42, 115 - tension * 65);
      if (now - lastClickTime < gap) return;
      lastClickTime = now;
      playTone(1100 + tension * 950, 0.032, 'square', 0.025 + tension * 0.025);
    },
    snap: () => { playTone(480, 0.18, 'sawtooth', 0.2, 65); playNoiseBurst(0.18, 1800, 0.28, 1.8); },
    catchFanfare: () => {
      playTone(523, 0.15, 'triangle', 0.14);
      setTimeout(() => playTone(659, 0.15, 'triangle', 0.14), 100);
      setTimeout(() => playTone(784, 0.22, 'triangle', 0.16), 200);
      setTimeout(() => playTone(1046, 0.35, 'triangle', 0.16), 310);
    },
    cash: () => { playTone(987, 0.1, 'sine', 0.14); setTimeout(() => playTone(1318, 0.22, 'sine', 0.15), 85); }
  };

  // --- Cape Town Time of Day & Solar Position (UTC+2 SAST) ---
  function getCapeTownClock() {
    try {
      const fmt = new Intl.DateTimeFormat('en-ZA', {
        timeZone: 'Africa/Johannesburg', hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      const parts = fmt.formatToParts(new Date());
      const h = parseInt(parts.find(p => p.type === 'hour').value, 10);
      const m = parseInt(parts.find(p => p.type === 'minute').value, 10);
      return { h, m, hourFrac: h + m / 60, label: `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}` };
    } catch (e) {
      const d = new Date();
      return { h: d.getHours(), m: d.getMinutes(), hourFrac: d.getHours() + d.getMinutes() / 60, label: `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}` };
    }
  }

  function weatherIcon(code, isNight) {
    if (code >= 61 && code <= 67 || code >= 80 && code <= 82) return '🌧';
    if (code >= 51 && code <= 57) return '🌦';
    if (code >= 95) return '⛈';
    if (code === 3) return '☁️';
    if (code === 2) return isNight ? '☁️' : '⛅';
    if (code === 1) return isNight ? '🌙' : '🌤';
    return isNight ? '🌙' : '☀️';
  }

  // --- Three.js Setup ---
  const canvas = document.getElementById('game-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const basePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const qualityController = globalThis.CapeFishingHelpers
    ? globalThis.CapeFishingHelpers.createAdaptiveQualityController({
        minRatio: 1.0,
        maxRatio: basePixelRatio,
        initialRatio: basePixelRatio,
      })
    : null;
  renderer.setPixelRatio(basePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = state.graphicsShadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1.15;
  // Fine grain, bumps and roughness variation for every standard material
  if (renderer.capabilities.isWebGL2) THREE.MeshStandardMaterial.prototype.onBeforeCompile = function (sh) {
    sh.vertexShader = 'varying vec3 vObj;\n#ifdef BAKED\nattribute vec3 aObj;\n#endif\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef BAKED\nvObj = aObj;\n#else\nvObj = position;\n#endif');
    sh.fragmentShader = `varying vec3 vObj; float dH;
      float dHash(vec3 p) { p = fract(p * 0.3183099 + 0.1) * 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float dN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(dHash(i), dHash(i + vec3(1,0,0)), f.x), mix(dHash(i + vec3(0,1,0)), dHash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(dHash(i + vec3(0,0,1)), dHash(i + vec3(1,0,1)), f.x), mix(dHash(i + vec3(0,1,1)), dHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
    ` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float dFade = 1.0 - smoothstep(0.4, 1.4, length(fwidth(vObj * 60.0)));
        dH = mix(0.5, dN(vObj * 60.0) * 0.6 + dN(vObj * 190.0) * 0.4, dFade);
        diffuseColor.rgb *= 0.87 + 0.18 * dH + 0.08 * dN(vObj * 7.0);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * (0.75 + 0.5 * dN(vObj * 14.0)), 0.04, 1.0);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
        vec3 dR1 = cross(dpy, normal), dR2 = cross(normal, dpx);
        float det = dot(dpx, dR1), amp = 0.0022 * roughness;
        normal = normalize(abs(det) * normal - sign(det) * amp * (dFdx(dH) * dR1 + dFdy(dH) * dR2));`);
  };

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0xbad8eb, 0.0023);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.6, 14000);

  // Texture Loader
  const texLoader = new THREE.TextureLoader();
  function loadTex(url, rx = 1, ry = 1, isLinear = false, clamp = false) {
    const t = texLoader.load(url);
    t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    t.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.encoding = THREE.LinearEncoding;
    return t;
  }
  const TEX = {
    rock: loadTex(TEX_URLS.rock, 10, 4),
    teak: loadTex(TEX_URLS.teak, 2, 3),
    scales: loadTex(TEX_URLS.scales, 2, 1.2),
    waterNorm: loadTex(TEX_URLS.waterNorm, 18, 18, true),
    snoekSkin: loadTex(TEX_URLS.snoekSkin, 1, 1, false, true),
    yellowtailSkin: loadTex(TEX_URLS.yellowtailSkin, 1, 1, false, true),
    redRomanSkin: loadTex(TEX_URLS.redRomanSkin, 1, 1, false, true),
    galjoenSkin: loadTex(TEX_URLS.galjoenSkin, 1, 1, false, true),
    boatHull: loadTex(TEX_URLS.boatHull, 2, 2),
    cityFacade: loadTex(TEX_URLS.cityFacade, 1, 1),
    lighthouseMasonry: loadTex(TEX_URLS.lighthouseMasonry, 2, 1),
    capeFynbos: loadTex(TEX_URLS.capeFynbos, 12, 8),
    rodCarbon: loadTex(TEX_URLS.rodCarbon, 2, 10),
    rodCork: loadTex(TEX_URLS.rodCork, 2, 2),
    kbConcrete: loadTex(TEX_URLS.kbConcrete, 6, 4),
    kbCorrugated: loadTex(TEX_URLS.kbCorrugated, 3, 2),
    kbFishIce: loadTex(TEX_URLS.kbFishIce, 1, 1, false, true),
    kbChalkboard: loadTex(TEX_URLS.kbChalkboard, 1, 1, false, true),
    kbTimber: loadTex(TEX_URLS.kbTimber, 2, 2),
    tmCliffStrata: loadTex(TEX_URLS.tmCliffStrata, 1, 1),
    anglerJacket: loadTex(TEX_URLS.anglerJacket, 2, 2)
  };

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xe4f3ff, 0x2d6278, 1.1);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4dc, 2.15);
  sunLight.position.set(-55, 92, -40);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10; sunLight.shadow.camera.far = 230;
  sunLight.shadow.camera.left = -18; sunLight.shadow.camera.right = 18;
  sunLight.shadow.camera.top = 18; sunLight.shadow.camera.bottom = -18;
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.normalBias = 0.028;
  scene.add(sunLight);
  scene.add(sunLight.target);
  const currentSunDir = new THREE.Vector3(-0.3, 0.72, -0.4).normalize();

  const fillLight = new THREE.DirectionalLight(0xbadbf2, 0.36);
  fillLight.position.set(80, 35, 60);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe6bf, 0.45);
  rimLight.position.set(-60, 26, 75);
  scene.add(rimLight);

  // --- Volumetric Sunlight God-Rays (additive soft-feathered shafts angled along sunDir) ---
  const godRayGroup = new THREE.Group();
  const godRayMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(0xfff0cc) },
      uOpacity: { value: 0.075 },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity, uTime;
      varying vec2 vUv;
      void main() {
        float xFade = pow(max(0.0, sin(vUv.x * 3.14159265)), 2.2);
        float yFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
        float shimmer = 0.84 + 0.16 * sin(vUv.x * 9.0 + uTime * 0.42 + vUv.y * 3.0);
        float a = xFade * yFade * shimmer * uOpacity;
        gl_FragColor = vec4(uColor, a);
      }
    `
  });
  const raySpecs = [
    { x: -16, z: -26, w: 15, h: 74, ry: 0.22 },
    { x:   2, z: -18, w: 12, h: 68, ry: -0.14 },
    { x:  18, z: -28, w: 17, h: 78, ry: 0.31 },
    { x: -28, z: -48, w: 22, h: 92, ry: -0.08 },
    { x:  32, z: -56, w: 24, h: 95, ry: 0.16 },
    { x:  -6, z: -64, w: 20, h: 88, ry: 0.28 },
    { x:  10, z:  -4, w: 11, h: 60, ry: -0.22 }
  ];
  raySpecs.forEach(spec => {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), godRayMat);
    plane.position.set(spec.x, spec.h * 0.38, spec.z);
    plane.userData = { baseX: spec.x, baseZ: spec.z, ry: spec.ry, h: spec.h };
    godRayGroup.add(plane);
  });
  scene.add(godRayGroup);

  // --- Volumetric fBm Cloud Sky Dome Shader ---
  const skyGeo = new THREE.SphereGeometry(760, 64, 42);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uTopColor: { value: new THREE.Color(0x286aa8) },
      uMidColor: { value: new THREE.Color(0x82b8de) },
      uHorizonColor: { value: new THREE.Color(0xdcebf4) },
      uSunColor: { value: new THREE.Color(0xfff6e0) },
      uSunDir: { value: new THREE.Vector3(-0.3, 0.72, -0.4).normalize() },
      uCloudCover: { value: 0.65 },
      uCloudSpeed: { value: 0.015 },
      uCloudLit: { value: new THREE.Color(0xffffff) },
      uCloudShade: { value: new THREE.Color(0x7c97ad) }
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime, uCloudCover, uCloudSpeed;
      uniform vec3 uTopColor, uMidColor, uHorizonColor, uSunColor, uSunDir, uCloudLit, uCloudShade;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.03 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.24, h));
        sky = mix(sky, uTopColor, smoothstep(0.22, 0.88, h));

        // Sun disc & atmospheric halo
        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += uSunColor * pow(sunAmt, 16.0) * 0.28;
        sky += uSunColor * pow(sunAmt, 380.0) * 1.45;

        // Multi-layered volumetric-style fBm clouds above horizon
        if (d.y > 0.025) {
          vec2 uv = d.xz / (d.y + 0.16) * 1.15;
          vec2 wind1 = vec2(uTime * uCloudSpeed, uTime * uCloudSpeed * 0.45);
          vec2 wind2 = vec2(uTime * uCloudSpeed * 0.6, -uTime * uCloudSpeed * 0.25);

          float n1 = fbm(uv + wind1);
          float n2 = fbm(uv * 2.1 - wind2);
          float density = smoothstep(0.82 - uCloudCover * 0.52, 0.96 - uCloudCover * 0.18, n1 * 0.72 + n2 * 0.34);

          // Offset sample toward sun for cheap volumetric self-shadowing
          vec2 sunOff = uSunDir.xz * 0.12;
          float nSun = fbm(uv + wind1 + sunOff);
          float lit = clamp(0.45 + (n1 - nSun) * 2.4 + pow(sunAmt, 3.0) * 0.45, 0.0, 1.0);

          vec3 cCol = mix(uCloudShade, uCloudLit, lit);
          // Warm silver lining near sun
          cCol += uSunColor * pow(sunAmt, 6.0) * (1.0 - density * 0.5) * 0.32;
          float horizonFade = smoothstep(0.025, 0.22, d.y);
          sky = mix(sky, cCol, density * horizonFade * 0.88);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat); skyMesh.scale.setScalar(13); skyMesh.renderOrder = -10; scene.add(skyMesh);

  // --- Deep-Water Gerstner Wave Spectrum (6 waves, dispersion omega = sqrt(g*k), sum(Q) < 1) ---
  // Base Gerstner spread oriented around +Z (0° wind), rotated live by Open-Meteo wind_direction_10m
  const BASE_WAVE_DIRS = [
    [0.00, 1.00],   // dominant wind swell
    [0.34, 0.94],   // secondary windward cross-swell
    [-0.41, 0.91],  // opposing chop spread
    [0.64, 0.77],   // steep mid-frequency wave
    [-0.70, 0.71],  // short angled wind wave
    [0.18, 0.98]    // crisp capillary-carrier ripple
  ];
  const WAVES = [
    { dir: [0.00, 1.00], amp: 0.34, len: 34.0, steep: 0.20 },
    { dir: [0.34, 0.94], amp: 0.24, len: 22.0, steep: 0.17 },
    { dir: [-0.41, 0.91], amp: 0.16, len: 13.8, steep: 0.14 },
    { dir: [0.64, 0.77], amp: 0.10, len: 8.6, steep: 0.11 },
    { dir: [-0.70, 0.71], amp: 0.055, len: 5.2, steep: 0.07 },
    { dir: [0.18, 0.98], amp: 0.032, len: 3.1, steep: 0.04 }
  ];
  // Compute deep-water dispersion speeds: c = sqrt(g / k) -> omega = sqrt(g * k)
  for (const w of WAVES) {
    const k = (Math.PI * 2) / w.len;
    w.k = k;
    w.omega = Math.sqrt(9.81 * k);
  }
  let waveScale = 1.0;
  let windToX = 0.57, windToZ = -0.82; // downwind unit vector in scene XZ (+Z South / Table Mountain)
  let windRotCos = 1.0, windRotSin = 0.0;
  function windCompassLabel(deg) {
    const dirs = ['N','NE','E','SE','S','SW','W','NW'];
    return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
  }
  let oceanMatRef = null, wxMode = 0;
  function updateWindVectors() {
    const rad = ((state.weather.windDirDeg || 145) * Math.PI) / 180;
    // Meteorological wind_direction_10m = FROM direction. Scene: +Z South, -Z North, +X West, -X East
    windToX = Math.sin(rad);
    windToZ = Math.cos(rad);
    // Rotation mapping base +Z (0,1) -> (windToX, windToZ)
    windRotCos = windToZ;
    windRotSin = windToX;
    for (let i = 0; i < WAVES.length; i++) {
      const bx = BASE_WAVE_DIRS[i][0], bz = BASE_WAVE_DIRS[i][1];
      WAVES[i].dir[0] = bx * windRotCos + bz * windRotSin;
      WAVES[i].dir[1] = -bx * windRotSin + bz * windRotCos;
    }
    if (oceanMatRef && oceanMatRef.uniforms && oceanMatRef.uniforms.uWindRot) {
      oceanMatRef.uniforms.uWindRot.value.set(windRotCos, windRotSin);
      oceanMatRef.uniforms.uWindDir.value.set(windToX, windToZ);
      oceanMatRef.uniforms.uWindSpeed.value = state.weather.windKmh / 25.0;
    }
  }
  updateWindVectors();

  // CPU Gerstner height with 2-step fixed-point horizontal inversion for exact buoyancy matching
  function evalGerstnerDisp(x, z, t) {
    let dx = 0, dy = 0, dz = 0;
    for (let i = 0; i < WAVES.length; i++) {
      const w = WAVES[i];
      const amp = w.amp * waveScale;
      const Q = w.steep / (w.k * Math.max(0.001, amp) * WAVES.length);
      const phase = w.k * (w.dir[0] * x + w.dir[1] * z) - w.omega * t;
      const c = Math.cos(phase), s = Math.sin(phase);
      dx += Q * amp * w.dir[0] * c;
      dz += Q * amp * w.dir[1] * c;
      dy += amp * s;
    }
    return [dx, dy, dz];
  }
  function getWaveHeight(x, z, t) { return openWaveHeight(x, z, t) * (1 - 0.9 * (1 - THREE.MathUtils.smoothstep(Math.hypot(x + 288, z - 615), 330, 470))); }
  function openWaveHeight(x, z, t) {
    let sx = x, sz = z;
    for (let it = 0; it < 2; it++) {
      const d = evalGerstnerDisp(sx, sz, t);
      sx = x - d[0];
      sz = z - d[2];
    }
    return evalGerstnerDisp(sx, sz, t)[1];
  }

  // --- Variable-Density Boat-Centered Ocean Grid (~0.45m spacing near boat, stretching to 380m horizon!) ---
  const oceanSegs = 168;
  const oceanGeo = new THREE.PlaneGeometry(2, 2, oceanSegs, oceanSegs);
  oceanGeo.rotateX(-Math.PI / 2);
  {
    const op = oceanGeo.attributes.position;
    for (let i = 0; i < op.count; i++) {
      const ux = op.getX(i); // [-1, 1]
      const uz = op.getZ(i); // [-1, 1]
      const sx = Math.sign(ux) * (Math.abs(ux) * 53.0 + Math.pow(Math.abs(ux), 5.0) * 2600.0);
      const sz = Math.sign(uz) * (Math.abs(uz) * 53.0 + Math.pow(Math.abs(uz), 5.0) * 2600.0);
      op.setXYZ(i, sx, 0, sz);
    }
    oceanGeo.computeBoundingSphere();
  }

  // Persistent Kelvin wake trail buffer: 20 world nodes vec4(x, z, heading, speed)
  const MAX_WAKE_NODES = 20;
  const wakeNodes = Array.from({ length: MAX_WAKE_NODES }, () => new THREE.Vector4(0, 0, 0, 0));
  let wakeWriteIdx = 0, wakeTimer = 0;

  const oceanMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uWaveScale: { value: 1.0 },
      tPlanarRefl: { value: null },
      uReflStrength: { value: 0.0 },
      uWindRot: { value: new THREE.Vector2(1.0, 0.0) },
      uWindDir: { value: new THREE.Vector2(0.57, -0.82) },
      uWindSpeed: { value: 0.6 },
      uOceanOffset: { value: new THREE.Vector2(0, 0) },
      uSunDir: { value: sunLight.position.clone().normalize() },
      uSunColor: { value: new THREE.Color(0xfff4da) },
      uDeepColor: { value: new THREE.Color(0x05283a) },
      uShallowColor: { value: new THREE.Color(0x148c9a) },
      uSkyColor: { value: new THREE.Color(0xb8dbf2) },
      uFogColor: { value: new THREE.Color(0xbad8eb) },
      uFogDensity: { value: 0.0022 },
      uNormalMap: { value: TEX.waterNorm },
      uCloudCover: { value: 0.65 },
      uCloudSpeed: { value: 0.015 },
      uCloudLit: { value: new THREE.Color(0xffffff) },
      uCloudShade: { value: new THREE.Color(0x7c97ad) },
      uSkyTop: { value: new THREE.Color(0x2768a6) },
      uSkyHorizon: { value: new THREE.Color(0xd9eaf4) },
      uFishPos: { value: new THREE.Vector2(0, 14) },
      uFishVel: { value: new THREE.Vector2(0, 0) },
      uFishStrength: { value: 0.0 },
      uBoatPos: { value: new THREE.Vector2(0, 0) },
      uBoatHeading: { value: 0.0 },
      uBoatSpeed: { value: 0.0 },
      uBoatHalf: { value: new THREE.Vector2(1.15, 2.75) },
      uRipples: { value: Array.from({ length: 10 }, () => new THREE.Vector4(0, 0, -99, 0)) },
      uWakeNodes: { value: wakeNodes },
      uWakeHead: { value: 0 }
    },
    vertexShader: `
      uniform float uTime, uWaveScale, uFishStrength, uBoatHeading, uBoatSpeed, uWindSpeed;
      uniform vec2 uWindRot, uWindDir;
      vec2 rotWind(vec2 d) {
        return vec2(d.x * uWindRot.x + d.y * uWindRot.y, -d.x * uWindRot.y + d.y * uWindRot.x);
      }
      uniform vec2 uOceanOffset, uFishPos, uFishVel, uBoatPos, uBoatHalf;
      uniform vec4 uRipples[10];
      uniform vec4 uWakeNodes[20];
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vJacobianFoam;
      varying float vCrestHeight;
      varying float vWakeFoam;
      varying float vBowLip;
      varying float vSwellH;
      varying vec2 vSwellDispXZ;
      varying vec4 vClipPos;

      // Exact deep-water Gerstner wave with analytic tangent/binormal accumulation
      vec3 gerstner(vec2 p, vec2 d, float amp, float len, float steepQ, float distFade, inout vec3 tang, inout vec3 binorm) {
        float k = 6.2831853 / len;
        float omega = sqrt(9.81 * k);
        vec2 dn = normalize(d);
        float a = amp * uWaveScale * distFade;
        float Q = steepQ / (k * max(0.001, a) * 6.0);
        float f = k * dot(dn, p) - omega * uTime;
        float s = sin(f), c = cos(f);
        float WA = k * a;
        float QWA = Q * WA;
        tang += vec3(-Q * dn.x * dn.x * WA * s, dn.x * WA * c, -Q * dn.x * dn.y * WA * s);
        binorm += vec3(-Q * dn.x * dn.y * WA * s, dn.y * WA * c, -Q * dn.y * dn.y * WA * s);
        return vec3(Q * a * dn.x * c, a * s, Q * a * dn.y * c);
      }

      void main() {
        vec2 worldXZ = position.xz + uOceanOffset;
        float camDist = length(position.xz);
        // Smooth footprint attenuation prevents distant short waves from aliasing into spiky noise
        float fadeMid = 1.0 - smoothstep(45.0, 210.0, camDist);
        float fadeNear = 1.0 - smoothstep(18.0, 95.0, camDist);

        vec3 tang = vec3(1.0, 0.0, 0.0);
        vec3 binorm = vec3(0.0, 0.0, 1.0);
        vec3 disp = vec3(0.0);
        disp += gerstner(worldXZ, rotWind(vec2(0.00, 1.00)), 0.34, 34.0, 0.20, 1.0, tang, binorm);
        disp += gerstner(worldXZ, rotWind(vec2(0.34, 0.94)), 0.24, 22.0, 0.17, 1.0, tang, binorm);
        disp += gerstner(worldXZ, rotWind(vec2(-0.41, 0.91)), 0.16, 13.8, 0.14, 0.45 + 0.55 * fadeMid, tang, binorm);
        disp += gerstner(worldXZ, rotWind(vec2(0.64, 0.77)), 0.10, 8.6, 0.11, fadeMid, tang, binorm);
        disp += gerstner(worldXZ, rotWind(vec2(-0.70, 0.71)), 0.055, 5.2, 0.07, fadeNear, tang, binorm);
        disp += gerstner(worldXZ, rotWind(vec2(0.18, 0.98)), 0.032, 3.1, 0.04, fadeNear, tang, binorm);

        // Jacobian determinant measures horizontal surface compression -> real breaking crest foam!
        float J = tang.x * binorm.z - tang.z * binorm.x;
        float jFoam = clamp((0.68 - J) * 2.2, 0.0, 1.0);

        disp *= 1.0 - 0.9 * (1.0 - smoothstep(330.0, 470.0, distance(worldXZ, vec2(-288.0, 615.0))));
        vec3 wp = vec3(worldXZ.x, 0.0, worldXZ.y) + disp;
        float wakeVal = 0.0;
        float bowLip = 0.0;

        // --- Hull-Attached Analytic Bow Wave & Bernoulli Side Trough ---
        vec2 relB = wp.xz - uBoatPos;
        float cb = cos(uBoatHeading), sb = sin(uBoatHeading);
        // localB.y = +forward (bow), localB.x = +starboard
        vec2 localB = vec2(relB.x * cb - relB.y * sb, relB.x * sb + relB.y * cb);
        float absSpd = abs(uBoatSpeed);
        if (absSpd > 0.35) {
          float spdN = clamp(absSpd / 11.0, 0.0, 1.3);
          float stemZ = uBoatHalf.y * 0.92;
          float bowA = localB.y - stemZ;
          float sideC = abs(localB.x);
          // Heaped stagnation ridge directly ahead of the stem (x*x avoids GLSL pow(negative) NaN!)
          float ba = bowA / 1.15;
          float sc = sideC / max(0.3, uBoatHalf.x * 0.95);
          float bowHeap = exp(-(ba * ba) - (sc * sc)) * 0.30 * spdN;
          // Twin diverging shoulder crests peeling aft (~34 deg from centerline)
          float aftBow = max(0.0, -bowA);
          float armCenter = uBoatHalf.x * 0.45 + aftBow * 0.52;
          float shD = (sideC - armCenter) / (0.65 + aftBow * 0.08);
          float shoulderMask = smoothstep(-0.2, 0.8, aftBow) * exp(-aftBow * 0.16);
          float shoulderWave = exp(-(shD * shD)) * shoulderMask * 0.36 * spdN;
          // Bernoulli suction trough right alongside midships
          float lbY = localB.y / max(0.4, uBoatHalf.y * 0.68);
          float lbX = (sideC - uBoatHalf.x * 1.12) / 0.85;
          float sideTrough = exp(-(lbY * lbY) - (lbX * lbX)) * 0.16 * spdN;
          float bh = bowHeap + shoulderWave - sideTrough;
          wp.y += bh;
          bowLip = clamp((bowHeap * 2.8 + shoulderWave * 2.1) * spdN, 0.0, 1.0);
          wakeVal += bowLip * 0.85;
          tang.y += (bowHeap + shoulderWave) * 0.22 * (relB.x >= 0.0 ? 1.0 : -1.0);
          binorm.y += (bowHeap - sideTrough) * 0.18;
        }

        // --- Persistent Trailing Kelvin V-Wake (19.47 deg cusp arms + transverse stern wave + prop wash!) ---
        for (int i = 0; i < 20; i++) {
          vec4 wn = uWakeNodes[i];
          if (wn.w > 0.45) {
            vec2 toP = wp.xz - wn.xy;
            float dN = length(toP);
            if (dN < 16.0) {
              float ch = cos(wn.z), sh = sin(wn.z);
              vec2 fwd = vec2(sh, ch);
              vec2 rgt = vec2(ch, -sh);
              float along = -dot(toP, fwd);
              float perp = abs(dot(toP, rgt));
              float spdFac = clamp(wn.w / 11.0, 0.0, 1.2);
              float trailEnv = exp(-dN * 0.19) * spdFac;
              if (along > -1.0 && along < 15.0) {
                float cusp = 0.72 + max(0.0, along) * 0.36;
                float armD = (perp - cusp) / (0.62 + max(0.0, along) * 0.06);
                float arm = exp(-(armD * armD));
                float divWave = sin((perp - cusp) * 4.4 - uTime * 3.8) * 0.16 * arm * trailEnv;
                float insideV = 1.0 - smoothstep(cusp * 0.75, cusp * 1.15, perp);
                float transWave = sin(along * 2.1 - uTime * 4.2) * 0.075 * insideV * trailEnv;
                float washD = perp / max(0.3, uBoatHalf.x * 0.62 + max(0.0, along) * 0.05);
                float washMask = exp(-(washD * washD)) * exp(-max(0.0, along) * 0.13);
                wp.y += (divWave + transWave - washMask * 0.08 * spdFac) * 0.24;
                wakeVal += (arm * 0.24 + washMask * 0.36) * trailEnv;
              }
            }
          }
        }

        // --- Linear-Superposition Ripple Interference Accumulator (warped by ambient Gerstner swell!) ---
        float interfH = 0.0;
        vec2 interfGrad = vec2(0.0);
        // Domain-warp distance by ambient Gerstner orbital displacement so ripples bend across rolling waves
        vec2 swellWarp = disp.xz * 0.52 + vec2(sin(wp.z * 0.45 + uTime * 0.7), cos(wp.x * 0.42 - uTime * 0.6)) * 0.22;

        // --- Fighting Fish Dual-Source Coherent Dipole (Head + Thrashing Tail) Interference ---
        if (uFishStrength > 0.01) {
          float spd = length(uFishVel);
          vec2 dir = spd > 0.05 ? (uFishVel / spd) : vec2(cos(uTime * 1.3), sin(uTime * 1.3));
          vec2 side = vec2(-dir.y, dir.x);
          // Offset coherent sources simulate snout push + oscillating tail slap
          vec2 srcHead = uFishPos + dir * 0.48 + side * sin(uTime * 9.0) * 0.14;
          vec2 srcTail = uFishPos - dir * 0.62 - side * sin(uTime * 13.5) * 0.34;
          vec2 dH = (wp.xz - srcHead) - swellWarp;
          vec2 dT = (wp.xz - srcTail) - swellWarp;
          float rH = length(dH);
          float rT = length(dT);
          // Superpose signed wave heights (constructive crests + destructive calm nodal hyperbolas)
          float eH = exp(-rH * 0.36) * uFishStrength;
          float eT = exp(-rT * 0.32) * uFishStrength;
          float wH = sin(rH * 4.6 - uTime * 9.4 + disp.y * 2.1) * 0.12 * eH;
          float wT = sin(rT * 5.8 - uTime * 11.8 - disp.y * 1.8) * 0.15 * eT;
          interfH += wH + wT;
          vec2 dirH = rH > 0.001 ? dH / rH : vec2(1.0, 0.0);
          vec2 dirT = rT > 0.001 ? dT / rT : vec2(0.0, 1.0);
          interfGrad += dirH * (cos(rH * 4.6 - uTime * 9.4 + disp.y * 2.1) * 0.55 * eH)
                      + dirT * (cos(rT * 5.8 - uTime * 11.8 - disp.y * 1.8) * 0.72 * eT);
          // Directional V-wake trail behind surging fish
          if (spd > 0.05) {
            vec2 toFish = wp.xz - uFishPos;
            float along = dot(toFish, -dir);
            float perp = abs(dot(toFish, side));
            float vMask = smoothstep(0.0, 0.6, along) * exp(-along * 0.22) * exp(-abs(perp - along * 0.38) * 1.25);
            interfH += vMask * 0.12 * uFishStrength * sin(perp * 4.6 - uTime * 8.2 + along * 1.4 + disp.y * 1.5);
            wakeVal += vMask * uFishStrength * 0.72;
          }
          // Foam emerges strongly only at constructive superposition peaks!
          wakeVal += smoothstep(0.07, 0.22, abs(wH + wT)) * (eH + eT) * 0.85;
        }

        // --- Physical Dual-Regime Dispersive Impacts (Gravity + Capillary Wave Superposition) ---
        for (int i = 0; i < 10; i++) {
          vec4 rp = uRipples[i];
          if (rp.w > 0.01) {
            float age = uTime - rp.z;
            if (age > 0.0 && age < 4.8) {
              // Phase-warp ripple center subtly by ambient ocean swell so rings distort non-uniformly
              vec2 dVec = (wp.xz - rp.xy) - swellWarp * (0.45 + min(0.85, age * 0.28));
              float distR = length(dVec);
              float crD = distR / 1.32;
              float craterEnv = exp(-age * 3.8) * exp(-(crD * crD)) * rp.w;
              float crater = (-0.50 + smoothstep(0.08, 0.34, age) * 0.88) * craterEnv;

              // Gravity wave train (faster, longer wavelength)
              float wfG = age * 6.4;
              float spG = 1.7 + age * 0.88;
              float dG = (distR - wfG) / spG;
              float envG = exp(-(dG * dG)) * exp(-age * 0.74) * rp.w;
              float kG = 3.8 - min(1.5, age * 0.30);
              float hG = sin((distR - wfG) * kG + disp.y * 2.4) * 0.20 * envG;

              // Capillary ripple train (slower group envelope, sharper short wavelength)
              float wfC = age * 4.1;
              float spC = 1.15 + age * 0.62;
              float dC = (distR - wfC) / spC;
              float envC = exp(-(dC * dC)) * exp(-age * 0.96) * rp.w;
              float kC = 9.2 - min(2.2, age * 0.35);
              float hC = sin((distR - wfC) * kC - disp.y * 2.0) * 0.11 * envC;

              interfH += crater + hG + hC;
              vec2 rDir = distR > 0.001 ? dVec / distR : vec2(1.0, 0.0);
              float dHG = cos((distR - wfG) * kG + disp.y * 2.4) * kG * 0.20 * envG;
              float dHC = cos((distR - wfC) * kC - disp.y * 2.0) * kC * 0.11 * envC;
              interfGrad += rDir * (dHG + dHC) * 0.42;
              wakeVal += clamp(abs(craterEnv) * 1.1 + smoothstep(0.08, 0.24, abs(hG + hC)) * (envG + envC) * 0.62, 0.0, 1.0);
            }
          }
        }
        // Ambient wave constructive/destructive modulation before adding back to surface
        float swellMod = 0.65 + 0.55 * clamp(disp.y + 0.35, 0.0, 1.2);
        wp.y += interfH * swellMod;
        tang.y += interfGrad.x * swellMod;
        binorm.y += interfGrad.y * swellMod;

        // Exclude water crests directly inside the oriented boat hull footprint (prevents cockpit flooding/clipping)
        float zNorm = localB.y / max(0.5, uBoatHalf.y);
        float taper = mix(0.95, 0.25, smoothstep(-0.2, 1.0, zNorm));
        float xDist = abs(localB.x) / max(0.3, uBoatHalf.x * taper);
        float zDist = abs(zNorm);
        float hullMask = (1.0 - smoothstep(0.58, 1.02, xDist)) * (1.0 - smoothstep(0.70, 1.04, zDist));
        wp.y -= hullMask * 0.98;

        vWorldPos = wp;
        vec3 rawN = cross(binorm, tang);
        rawN.y = max(0.18, abs(rawN.y));
        vNormal = normalize(rawN);
        vJacobianFoam = jFoam;
        vCrestHeight = smoothstep(0.14, 0.65 * uWaveScale, disp.y);
        vWakeFoam = clamp(wakeVal, 0.0, 1.0);
        vBowLip = bowLip;
        vSwellH = disp.y;
        vSwellDispXZ = disp.xz;
        vClipPos = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        gl_Position = vClipPos;
      }
    `,
    fragmentShader: `
      uniform float uTime, uFogDensity, uCloudCover, uCloudSpeed, uFishStrength, uBoatHeading;
      uniform vec3 uSunDir, uSunColor, uDeepColor, uShallowColor, uSkyColor, uFogColor;
      uniform sampler2D tPlanarRefl;
      uniform float uReflStrength;
      varying vec4 vClipPos;
      uniform vec3 uCloudLit, uCloudShade, uSkyTop, uSkyHorizon;
      uniform vec2 uFishPos, uFishVel, uBoatPos, uBoatHalf;
      uniform sampler2D uNormalMap;
      uniform vec4 uRipples[10];
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vJacobianFoam;
      varying float vCrestHeight;
      varying float vWakeFoam;
      varying float vBowLip;
      varying float vSwellH;
      varying vec2 vSwellDispXZ;

      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2d(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x),
                   mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      vec3 sampleSkyReflection(vec3 reflDir) {
        vec3 rd = normalize(vec3(reflDir.x, abs(reflDir.y) + 0.004, reflDir.z));
        float h = clamp(rd.y, 0.0, 1.0);
        vec3 sky = mix(uSkyHorizon, uSkyColor, smoothstep(0.0, 0.25, h));
        sky = mix(sky, uSkyTop, smoothstep(0.22, 0.85, h));
        if (rd.y > 0.02) {
          vec2 cuv = rd.xz / (rd.y + 0.22) * 0.95 + vec2(uTime * uCloudSpeed, uTime * uCloudSpeed * 0.4);
          float c = n2d(cuv) * 0.65 + n2d(cuv * 2.15) * 0.35;
          float cd = smoothstep(0.78 - uCloudCover * 0.42, 0.95 - uCloudCover * 0.14, c);
          vec3 cCol = mix(uCloudShade, uCloudLit, smoothstep(0.25, 0.85, c));
          sky = mix(sky, cCol, cd * smoothstep(0.02, 0.22, rd.y) * 0.62);
        }
        float sunHalo = pow(max(dot(rd, uSunDir), 0.0), 28.0);
        float sunDisk = pow(max(dot(rd, uSunDir), 0.0), 240.0);
        sky += uSunColor * (sunHalo * 0.48 + sunDisk * 2.2);
        return sky;
      }

      void main() {
        float dist = length(cameraPosition - vWorldPos);
        // Smooth distance attenuation prevents far-field sparkle aliasing
        float detailFade = exp(-dist * 0.011) * 0.85 + 0.15;

        // Multi-octave rotated normal map sampling for crisp organic capillary ripples
        vec2 uv1 = vWorldPos.xz * 0.042 + vec2(uTime * 0.022, uTime * 0.012);
        vec2 uv2 = vec2(vWorldPos.x * 0.075 - vWorldPos.z * 0.048, vWorldPos.x * 0.048 + vWorldPos.z * 0.075) - vec2(uTime * 0.018, -uTime * 0.024);
        vec2 uv3 = vWorldPos.xz * 0.165 + vec2(-uTime * 0.014, uTime * 0.019);
        vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
        vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
        vec3 n3 = texture2D(uNormalMap, uv3).rgb * 2.0 - 1.0;

        // Per-pixel constructive/destructive wave interference (swell-warped gravity + capillary superposition!)
        vec2 microGrad = vec2(0.0);
        float etaSum = 0.0;
        float energySum = 0.0;
        // Organic domain warp driven by real Gerstner wave height + orbital advection + fBm turbulence
        float warpN = n2d(vWorldPos.xz * 0.62 + vec2(uTime * 0.22, -uTime * 0.18)) - 0.5;
        vec2 fWarp = vSwellDispXZ * 0.58 + vec2(warpN, -warpN * 0.85) * 0.95;

        if (uFishStrength > 0.01) {
          float fSpd = length(uFishVel);
          float dartMask = smoothstep(0.25, 2.8, fSpd);
          vec2 fishDir = fSpd > 0.08 ? (uFishVel / fSpd) : vec2(sin(uTime * 1.15), cos(uTime * 1.15));
          vec2 fishSide = vec2(-fishDir.y, fishDir.x);
          vec2 relF = (vWorldPos.xz - uFishPos) - fWarp * 0.65;
          float along = dot(relF, -fishDir); // positive behind the darting fish
          float across = dot(relF, fishSide);
          float boilN = n2d(vWorldPos.xz * 2.6 + vec2(uTime * 1.4, -uTime * 1.2)) * 0.58
                      + n2d(vWorldPos.xz * 5.4 - vec2(uTime * 2.0, uTime * 1.6)) * 0.42;

          // 1) Reverse Karman Vortex Street wake when darting (NO uniform concentric rings!)
          if (along > -0.7 && along < 11.5) {
            float trailFade = smoothstep(-0.6, 0.35, along) * exp(-max(0.0, along) * 0.24);
            float spreadW = 0.42 + max(0.0, along) * 0.28;
            float wakeEnv = trailFade * exp(-((across * across) / max(0.18, spreadW * spreadW))) * uFishStrength * dartMask;
            float vortexPhase = along * 2.85 - uTime * 7.5;
            float vortexSide = sin(vortexPhase) * (0.28 + max(0.0, along) * 0.08);
            float vortexCore = exp(-((across - vortexSide) * (across - vortexSide)) * 4.5) * wakeEnv;
            float vArm = exp(-abs(abs(across) - max(0.0, along) * 0.32) * 2.6) * trailFade * uFishStrength * dartMask;
            float wV = sin(abs(across) * 7.5 - along * 3.2 - uTime * 9.0 + vSwellH * 2.0 + warpN * 2.4);
            etaSum += (vortexCore * 0.95 + vArm * wV * 0.65);
            energySum += (vortexCore * 1.15 + vArm * 0.72) * (0.65 + boilN * 0.7);
            microGrad += fishSide * (sign(across + 0.0001) * vArm * 0.62 + (across - vortexSide) * vortexCore * 1.35)
                       - fishDir * ((boilN - 0.5) * wakeEnv * 0.85);
          }

          // 2) Localized chaotic surface boil around stationary/thrashing fish
          float dBoil = length(relF);
          float boilEnv = exp(-dBoil * 0.62) * uFishStrength * (1.0 - dartMask * 0.62);
          float phBoil = dBoil * 6.2 - uTime * 10.6 + vSwellH * 2.6 + warpN * 2.5;
          etaSum += sin(phBoil) * boilEnv * (0.45 + boilN * 0.55);
          energySum += boilEnv * (0.55 + boilN * 0.75);
          vec2 bDir = dBoil > 0.001 ? relF / dBoil : vec2(1.0, 0.0);
          microGrad += bDir * (cos(phBoil) * boilEnv * 0.42 + (boilN - 0.5) * boilEnv * 0.88);
        }

        for (int i = 0; i < 10; i++) {
          vec4 rp = uRipples[i];
          if (rp.w > 0.01) {
            float age = uTime - rp.z;
            if (age > 0.0 && age < 4.8) {
              // Each ripple warps with local ocean swell & fBm so overlapping rings form broken organic fringes
              vec2 df = (vWorldPos.xz - rp.xy) - fWarp * (0.48 + min(0.95, age * 0.30));
              float dl = length(df);
              vec2 rHat = dl > 0.001 ? df / dl : vec2(1.0, 0.0);
              // Gravity wave component (longer wavelength, faster group speed)
              float wfG = age * 6.4;
              float spG = 1.7 + age * 0.88;
              float dG = (dl - wfG) / spG;
              float envG = exp(-(dG * dG)) * exp(-age * 0.74) * rp.w;
              float kG = 4.6 - min(1.8, age * 0.32);
              float phG = (dl - wfG) * kG + vSwellH * 2.6 + warpN * 1.6;
              // Capillary wave component (shorter wavelength, slower group speed)
              float wfC = age * 4.1;
              float spC = 1.15 + age * 0.62;
              float dC = (dl - wfC) / spC;
              float envC = exp(-(dC * dC)) * exp(-age * 0.96) * rp.w;
              float kC = 10.6 - min(2.4, age * 0.40);
              float phC = (dl - wfC) * kC - vSwellH * 2.2 - warpN * 1.4;
              // Linear superposition: crests add constructively, crest+trough cancel destructively!
              etaSum += sin(phG) * envG * 0.68 + sin(phC) * envC * 0.42;
              energySum += envG * 0.45 + envC * 0.35;
              microGrad += rHat * (cos(phG) * envG * 0.44 + cos(phC) * envC * 0.38);
            }
          }
        }
        // Interference with ambient ocean swell phase -> breaks up concentric uniformity!
        float swellBias = clamp(0.65 + vSwellH * 1.2, 0.15, 1.45);
        microGrad *= swellBias;
        // Foam accumulates sharply ONLY at constructive interference antinodes (calm nodal lanes stay dark!)
        float constructPeaks = smoothstep(0.24, 0.88, abs(etaSum));
        float rippleFoam = clamp(constructPeaks * (0.45 + energySum * 0.85), 0.0, 1.15);

        // Restored sharper, glossy liquid multi-octave ripple detail (BioShock-inspired tactile surface!)
        vec2 texN = (n1.xy * 0.44 + n2.xy * 0.36 + n3.xy * 0.20 * detailFade) * (0.64 * (0.35 + 0.65 * detailFade));
        vec3 n = normalize(vec3(vNormal.x + texN.x + microGrad.x, max(0.18, vNormal.y), vNormal.z + texN.y + microGrad.y));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 reflDir = reflect(-viewDir, n);
        float ndv = clamp(dot(viewDir, n), 0.0, 1.0);
        float fresnel = 0.02 + 0.98 * pow(max(0.0, 1.0 - ndv), 4.5);

        // Deep dramatic Atlantic trough-to-crest contrast + luminous turquoise-emerald subsurface crest glow
        float sss = pow(max(dot(viewDir, -uSunDir + n * 0.56), 0.0), 2.8) * (0.36 + vCrestHeight * 1.15);
        vec3 sssTint = vec3(0.06, 0.58, 0.56);
        vec3 waterCol = mix(uDeepColor, uShallowColor, clamp(vCrestHeight * 0.62, 0.0, 1.0));
        waterCol += sssTint * sss * 0.62;

        vec3 skyRefl = sampleSkyReflection(reflDir);
        vec2 ndc = vClipPos.xy / max(0.001, vClipPos.w);
        vec2 reflUV = vec2(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
        // Distort mirrored reflection smoothly by wave normal
        reflUV += n.xz * vec2(0.045, 0.065) * clamp(1.0 - dist * 0.004, 0.25, 1.0);
        float inBounds = step(0.005, reflUV.x) * step(reflUV.x, 0.995) * step(0.005, reflUV.y) * step(reflUV.y, 0.995);
        vec3 planarCol = texture2D(tPlanarRefl, clamp(reflUV, 0.004, 0.996)).rgb;
        float planarMix = uReflStrength * inBounds * clamp(1.0 - dist * 0.0032, 0.2, 1.0) * 0.68;
        vec3 reflCol = mix(skyRefl, planarCol, planarMix);
        vec3 col = mix(waterCol, reflCol, clamp(fresnel * 0.88, 0.05, 0.92));

        // Crisp HDR solar glints picked up cleanly by the bloom pass
        vec3 halfVec = normalize(uSunDir + viewDir);
        float ndh = max(dot(n, halfVec), 0.0);
        float specSharp = pow(ndh, 420.0);
        float specMid = pow(ndh, 46.0);
        float specBroad = pow(ndh, 10.5);
        col += uSunColor * (specSharp * 3.4 + specMid * 0.44 + specBroad * 0.13);

        // Dual-layer scrolling cellular caustics (SAFE max(0.0) prevents NaN black patches!)
        float caust1 = n2d(vWorldPos.xz * 0.52 + vec2(uTime * 0.25, -uTime * 0.18));
        float caust2 = n2d(vWorldPos.xz * 0.78 - vec2(uTime * 0.21, uTime * 0.28));
        float caustRaw = max(0.0, 1.0 - abs(caust1 - caust2) * 2.0);
        float caustWeb = pow(caustRaw, 4.5) * detailFade;
        col += mix(uShallowColor, uSunColor, 0.30) * caustWeb * (0.16 + vCrestHeight * 0.24) * (1.0 - fresnel * 0.65);

        // High-contrast BioShock-style lacy cellular foam webbing on crests, Kelvin wakes & craters
        float fNoise = n2d(vWorldPos.xz * 1.15 + vec2(uTime * 0.08, -uTime * 0.06)) * 0.58
                     + n2d(vWorldPos.xz * 2.75 - vec2(uTime * 0.11, uTime * 0.09)) * 0.42;
        float lace = smoothstep(0.42, 0.82, fNoise + caustWeb * 0.32);
        float crestFoam = smoothstep(0.14, 0.82, vJacobianFoam * 0.95 + vCrestHeight * 0.52) * lace * 0.88;
        float wakeLace = smoothstep(0.16, 0.74, fNoise * 0.85 + 0.24);
        float disturbFoam = clamp(vWakeFoam * 1.05 + rippleFoam, 0.0, 1.35) * wakeLace;
        float foam = clamp(crestFoam + disturbFoam * 0.92 + vBowLip * 0.70, 0.0, 0.96);
        vec3 foamTint = mix(vec3(0.84, 0.95, 0.99), vec3(1.04, 1.02, 0.98), clamp(dot(uSunDir, vec3(0.0, 1.0, 0.0)) + 0.28, 0.0, 1.0));
        col = mix(col, foamTint, foam);

        // Real-time soft projected boat shadow & waterline contact AO across the waves
        vec2 sunProj = uSunDir.xz / max(0.32, uSunDir.y);
        float cH = cos(-uBoatHeading), sH = sin(-uBoatHeading);
        vec2 relAO = vWorldPos.xz - uBoatPos;
        vec2 locAO = vec2(relAO.x * cH - relAO.y * sH, relAO.x * sH + relAO.y * cH);
        float aoNorm = length(vec2(locAO.x / max(0.5, uBoatHalf.x * 1.48), locAO.y / max(0.8, uBoatHalf.y * 1.32)));
        float hullAO = (1.0 - smoothstep(0.65, 1.42, aoNorm)) * 0.42;

        vec2 shadowCenter = uBoatPos - sunProj * 1.65;
        vec2 relSh = vWorldPos.xz - shadowCenter;
        vec2 locSh = vec2(relSh.x * cH - relSh.y * sH, relSh.x * sH + relSh.y * cH);
        float shNorm = length(vec2(locSh.x / max(0.5, uBoatHalf.x * 1.68), locSh.y / max(0.8, uBoatHalf.y * 1.44)));
        float sunElevFade = smoothstep(0.05, 0.28, uSunDir.y);
        float boatShadow = (1.0 - smoothstep(0.48, 1.26, shNorm)) * 0.40 * sunElevFade;
        float shadowTotal = clamp(max(hullAO, boatShadow), 0.0, 0.56);
        col *= mix(vec3(1.0), vec3(0.42, 0.54, 0.66), shadowTotal);

        vec2 fr = vWorldPos.xz - uFishPos + fWarp * 0.25;
        float fsh = uShade.x * (1.0 - smoothstep(0.45, 1.35, length(vec2(dot(fr, uAxis) / uShade.y, dot(fr, vec2(-uAxis.y, uAxis.x)) / uShade.z))));
        col = mix(col, vec3(0.012, 0.045, 0.06), fsh);
        float still = (1.0 - smoothstep(330.0, 470.0, distance(vWorldPos.xz, vec2(-288.0, 615.0))));
        col = mix(col, col * vec3(0.2, 0.25, 0.3) + vec3(0.3, 0.36, 0.45) * pow(1.0 - max(dot(n, viewDir), 0.0), 4.0), still);
        float fogD = dist * uFogDensity;
        float fogAmt = 1.0 - exp(-(fogD * fogD));
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 1.0));
        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
      }
    `
  });
  oceanMatRef = oceanMat;
  Object.assign(oceanMat.uniforms, { uRain: { value: 0 }, uGust: { value: 0.5 }, uRipT: { value: 0 }, uShade: { value: new THREE.Vector3(0, 1, 0.3) }, uAxis: { value: new THREE.Vector2(1, 0) } });
  oceanMat.fragmentShader = `uniform float uRain, uGust, uRipT; uniform vec3 uShade; uniform vec2 uAxis;
    float rpH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float rpN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(rpH(i), rpH(i + vec2(1,0)), f.x), mix(rpH(i + vec2(0,1)), rpH(i + vec2(1,1)), f.x), f.y); }
  ` + oceanMat.fragmentShader.replace('vec3 viewDir = normalize(cameraPosition - vWorldPos);', `
    float near = 1.0 - smoothstep(10.0, 45.0, length(cameraPosition - vWorldPos));
    vec2 q = vWorldPos.xz * 3.2 + uRipT * vec2(0.9, 0.55);
    vec2 g = vec2(rpN(q + vec2(0.12, 0.0)) - rpN(q - vec2(0.12, 0.0)), rpN(q + vec2(0.0, 0.12)) - rpN(q - vec2(0.0, 0.12)));
    vec2 q2 = vWorldPos.xz * 8.0 - uRipT * vec2(1.3, -0.8);
    g += 0.6 * vec2(rpN(q2 + vec2(0.12, 0.0)) - rpN(q2 - vec2(0.12, 0.0)), rpN(q2 + vec2(0.0, 0.12)) - rpN(q2 - vec2(0.0, 0.12)));
    n.xz += g * near * (0.25 + 0.55 * uGust);
    if (uRain > 0.0) for (int k = 0; k < 2; k++) {
      vec2 c = vWorldPos.xz * 1.4 + float(k) * 0.53, id = floor(c);
      float ph = fract(uRipT * 1.2 + rpH(id)); vec2 d = fract(c) - 0.5 - (vec2(rpH(id + 3.1), rpH(id + 7.7)) - 0.5) * 0.3;
      float x = length(d) - ph * 0.35;
      n.xz += normalize(d + 0.0001) * sin(x * 70.0) * exp(-abs(x) * 28.0) * (1.0 - ph) * near * uRain * 0.9;
    }
    n = normalize(n);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);`);
  updateWindVectors();
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.frustumCulled = false;
  scene.add(oceanMesh);

  // --- GIS-Accurate Cape Town Massif (Table Bay Panorama) ---
  // Verified peak elevations (m):
  //   Table Mountain (Maclear's Beacon): 1,085 m | Devil's Peak: 1,000 m
  //   Lion's Head: 669 m | Signal Hill: 350 m | Kloof Nek saddle: 240 m | Twelve Apostles avg: 484 m
  // Scale: 1 scene unit ≈ 18.5 m vertical (1,085 m ≈ 58.6 units peak height; flat front face ~10 km total massif)
  function buildCapeTownGIS() {
    const group = new THREE.Group();
    // High-resolution GIS massif mesh (320 x 120 = 38,400 vertices — 3.2x denser!)
    // Verified proportions: Table Mountain summit 1,084.6 m (2 km flat table), Devil's Peak 1,000.5 m,
    // Lion's Head 669 m (5.2 km Devil's Peak -> Lion's Head span), Kloof Nek 240 m, Signal Hill 350 m.
    const w = 520, d = 175, segW = 560, segD = 260;
    const geo = new THREE.PlaneGeometry(w, d, segW, segD);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;

    // Seeded value noise + ridged fBm for authentic Cape sandstone crags & ravines
    function hash2(ix, iz) {
      const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
      return n - Math.floor(n);
    }
    function vnoise(x, z) {
      const ix = Math.floor(x), iz = Math.floor(z);
      const fx = x - ix, fz = z - iz;
      const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
      const a = hash2(ix, iz), b = hash2(ix + 1, iz);
      const c = hash2(ix, iz + 1), d2 = hash2(ix + 1, iz + 1);
      return a + (b - a) * ux + (c - a) * uz + (a - b - c + d2) * ux * uz;
    }
    function ridgedFbm(x, z, octaves = 4) {
      let sum = 0, amp = 0.5, freq = 1.0, norm = 0;
      for (let o = 0; o < octaves; o++) {
        const n = 1.0 - Math.abs(vnoise(x * freq, z * freq) * 2.0 - 1.0);
        sum += n * n * amp;
        norm += amp;
        freq *= 2.08;
        amp *= 0.48;
      }
      return sum / norm;
    }

    // Table Mountain seen from Table Bay. +x is screen LEFT (Devil's Peak), -x is RIGHT (Lion's Head).
    const sm = (a, b, v) => THREE.MathUtils.smoothstep(v, a, b);
    function noise(x, z) {
      const h = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
      const ix = Math.floor(x), iz = Math.floor(z), fx = sm(0, 1, x - ix), fz = sm(0, 1, z - iz);
      return (h(ix, iz) * (1 - fx) + h(ix + 1, iz) * fx) * (1 - fz) + (h(ix, iz + 1) * (1 - fx) + h(ix + 1, iz + 1) * fx) * fz;
    }
    const ridge = (x, z) => 1 - Math.abs(noise(x, z) * 2 - 1);
    const H = 44;
    function height(x, z) {
      const shore = sm(-87, -76, z), back = 1 - sm(38, 85, z);
      // cliff foot line: buttresses, ravines and the Platteklip Gorge notch
      const cz = -24 + noise(x * 0.07, 3) * 6 - ridge(x * 0.27, 7) * 1.4 - ridge(x * 0.8, 11) * 0.4
        + 3 * Math.exp(-Math.pow((x - 4 + noise(z * 0.2, 1) * 1.5) / 1.5, 2));
      const talus = 0.40 * H * Math.pow(THREE.MathUtils.clamp((z + 87) / (cz + 87), 0, 1), 2.1);
      let c = THREE.MathUtils.clamp((z - cz) / 9, 0, 1);
      c = Math.pow(c, 0.8) + 0.035 * Math.sin(c * Math.PI * 8);
      const side = sm(-62, -49, x + noise(z * 0.15, 5) * 3) * (1 - sm(43, 52, x + noise(z * 0.15, 9) * 3));
      const top = H - 1 - x * 0.07 + 2.2 * Math.exp(-Math.pow((x + 45) / 3.5, 2)) + noise(x * 0.11, z * 0.11) * 0.9 - 0.45;
      const fade = (1 - 0.82 * sm(80, 160, Math.abs(x))) * (1 - 0.6 * sm(50, 72, -x));
      let y = talus * fade + Math.max(0, top - talus) * c * side;
      // Devil's Peak: pointed rocky summit
      let r = Math.hypot(x - 92, (z + 4) / 1.25) * (0.88 + 0.24 * noise(x * 0.22, z * 0.22));
      y = Math.max(y, r < 6 ? 40 - r * 1.25 : 32.5 * Math.pow(Math.max(0, 1 - (r - 6) / 56), 1.35));
      // Lion's Head: rounded skirt with a sheer sandstone crown
      r = Math.hypot(x + 76, z + 18) * (0.92 + 0.16 * noise(x * 0.4, z * 0.4));
      // Signal Hill: long low ridge running towards the sea
      const t = THREE.MathUtils.clamp((-86 - x) / 46, 0, 1);
      y = Math.max(y, (7 - 3 * t) * Math.exp(-(Math.pow(x + 86 + 46 * t, 2) + Math.pow(z + 24 + 36 * t, 2)) / 120));
      y += (ridge(x * 0.33, z * 0.33) - 0.6) * 1.6 * sm(5, 22, y) * (1 - 0.8 * sm(H - 3, H, y) * side);
      return y * shore * back;
    }
    for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    const cols = segW + 1, aoArr = new Float32Array(pos.count).fill(1);
    for (let iz = 3; iz < segD - 2; iz++) for (let ix = 3; ix < segW - 2; ix++) {
      const i = iz * cols + ix;
      const avg = (pos.getY(i - 3) + pos.getY(i + 3) + pos.getY(i - 3 * cols) + pos.getY(i + 3 * cols)) / 4;
      aoArr[i] = THREE.MathUtils.clamp(1 - (avg - pos.getY(i)) * 0.22, 0.45, 1.08);
    }
    geo.setAttribute('aAO', new THREE.BufferAttribute(aoArr, 1));
    // Cable station on the right-hand (western) end of the plateau
    const station = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.3, 1.6), new THREE.MeshLambertMaterial({ color: 0xb9b3a6 }));
    station.position.set(-44, -1 + height(-44, -10) + 0.5, 238); group.add(station);
    const clothGeo = new THREE.PlaneGeometry(1, 1, 220, 50), cp = clothGeo.attributes.position, cuv = clothGeo.attributes.uv;
    for (let i = 0; i < cp.count; i++) {
      const u = cuv.getX(i), t = 1 - cuv.getY(i), x = -54 + u * 112;
      const z = 6 - t * 36, lip = Math.max(height(x, z), height(x, z + 4), 44 * (1 - THREE.MathUtils.smoothstep(t, 0.55, 1.0)));
      cp.setXYZ(i, x, -1 + lip + 1.2 + 3.6 * Math.sin(Math.PI * t) - 4 * t * t * t * t, 248 + z - 3 * t);
    }
    const sheet = new THREE.Mesh(clothGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uT: { value: 0 }, uAmt: { value: 0 }, uLight: { value: new THREE.Color(0xffffff) } },
      vertexShader: 'uniform float uT; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.y += sin(p.x * 0.19 + uT * 0.7) * 1.1 + sin(p.x * 0.47 - uT) * 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
      fragmentShader: `uniform float uT, uAmt; uniform vec3 uLight; varying vec2 vU;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ float t = 1.0 - vU.y; vec2 p = vec2(vU.x * 24.0, t * 5.0 - uT * 0.45);
          float c = n(p) * 0.55 + n(p * 2.3) * 0.3 + n(p * 5.1) * 0.15;
          float a = smoothstep(0.0, 0.18, t) * (1.0 - smoothstep(0.72, 1.05, t + (0.5 - c) * 0.6)) * smoothstep(0.0, 0.1, vU.x) * (1.0 - smoothstep(0.9, 1.0, vU.x));
          gl_FragColor = vec4(mix(vec3(0.72,0.76,0.82), vec3(0.98), c) * uLight, min(1.0, a * (0.4 + smoothstep(0.2, 0.65, c))) * uAmt); }` }));
    group.add(sheet); group.userData.sheet = sheet;

    const mtnMat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: sunLight.position.clone().normalize() },
        uSunColor: { value: new THREE.Color(0xfff4dc) },
        uFogColor: { value: new THREE.Color(0xbad8eb) },
        uFogDensity: { value: 0.00165 }
      },
      vertexShader: `
        attribute float aAO; varying vec3 vP, vN; varying float vAO;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vP = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); vAO = aAO;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `
        uniform vec3 uSunDir, uSunColor, uFogColor; uniform float uFogDensity;
        varying vec3 vP, vN; varying float vAO;
        float h(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n(vec3 p) {
          vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float fbm(vec3 p) { return n(p) * 0.55 + n(p * 2.13) * 0.3 + n(p * 4.41) * 0.15; }
        float relief(vec3 p) { return fbm(p * vec3(1.3, 0.22, 1.3)) * 0.9 + fbm(p * vec3(0.25, 1.7, 0.25)) * 0.55 + fbm(p * 2.6) * 0.25; }
        void main() {
          vec3 mp = (vP + vec3(227.0, 0.0, -763.0)) / 26.0;
          float e = 0.18, r = relief(mp);
          vec3 grad = vec3(relief(mp + vec3(e,0,0)) - r, relief(mp + vec3(0,e,0)) - r, relief(mp + vec3(0,0,e)) - r) / e;
          vec3 N = normalize(vN);
          float y = mp.y + 1.0, steep = 1.0 - smoothstep(0.45, 0.8, N.y);
          float rocky = max(steep, smoothstep(20.0, 30.0, y + fbm(mp * 0.3) * 9.0 - 4.0) * 0.55);
          vec3 bump = normalize(N - (grad - N * dot(grad, N)) * (0.25 + 0.55 * rocky));
          float beds = fbm(vec3(mp.x * 0.04, y * 1.15 + n(mp * 0.12) * 1.5, mp.z * 0.04));
          float joint = smoothstep(0.30, 0.48, fbm(mp * vec3(1.5, 0.14, 1.5)));
          vec3 rock = mix(vec3(0.34, 0.31, 0.28), vec3(0.62, 0.57, 0.49), smoothstep(0.3, 0.7, beds));
          rock = mix(rock, vec3(0.55, 0.40, 0.27), smoothstep(0.56, 0.75, fbm(mp * 0.16)) * 0.55);
          rock *= mix(0.62, 1.0, joint) * (0.85 + 0.3 * fbm(mp * 3.1));
          vec3 veg = mix(vec3(0.085, 0.13, 0.075), vec3(0.27, 0.29, 0.15), fbm(mp * 0.55));
          veg *= 0.75 + 0.5 * n(mp * 3.7);
          vec3 base = mix(veg, rock, clamp(rocky * (0.8 + 0.5 * fbm(mp * 0.9)), 0.0, 1.0));
          base *= 0.8 * mix(1.0, 0.55 + 0.9 * fbm(mp * 11.0), 1.0 - smoothstep(700.0, 3500.0, length(cameraPosition - vP)));
          float day = clamp(dot(uSunColor, vec3(0.333)), 0.2, 1.0);
          vec3 light = vec3(0.34, 0.41, 0.52) * vAO * day + uSunColor * max(dot(bump, uSunDir), 0.0) * 1.15 * (0.4 + 0.6 * vAO);
          vec3 col = base * light;
          float fd = length(cameraPosition - vP) * uFogDensity;
          col = mix(col, uFogColor, clamp(1.0 - exp(-fd * fd), 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }`
    });

    const mtn = new THREE.Mesh(geo, mtnMat);
    mtn.position.set(0, -1, 248);
    group.add(mtn);
    group.userData.mtnMat = mtnMat;

    // Soft wispy feathered "Tablecloth" cloud & drifting coastal sea-mist bands (no blobby spheres!)
    const wispTex = (() => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const ctx = c.getContext('2d');
      const puffs = [
        [256, 118, 92, 0.30], [186, 128, 76, 0.24], [326, 126, 78, 0.24],
        [136, 138, 56, 0.18], [378, 136, 58, 0.18], [228, 98, 62, 0.22],
        [288, 102, 60, 0.22], [256, 152, 68, 0.16], [198, 156, 50, 0.12],
        [314, 158, 52, 0.12], [160, 116, 48, 0.16], [352, 114, 48, 0.16]
      ];
      for (const [px, py, pr, pa] of puffs) {
        const g = ctx.createRadialGradient(px, py, pr * 0.08, px, py, pr);
        g.addColorStop(0.0, `rgba(255,252,248,${pa})`);
        g.addColorStop(0.55, `rgba(242,246,252,${pa * 0.45})`);
        g.addColorStop(1.0, 'rgba(230,238,248,0.0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
      }
      const t = new THREE.CanvasTexture(c); t.encoding = THREE.LinearEncoding; return t;
    })();
    const clothGroup = new THREE.Group();
    const clothMat = new THREE.SpriteMaterial({ map: wispTex, color: 0xf7f9fc, transparent: true, opacity: 0.34, depthWrite: false });
    const clothWarmMat = new THREE.SpriteMaterial({ map: wispTex, color: 0xffe9cf, transparent: true, opacity: 0.22, depthWrite: false });
    // Hug the flat front sandstone lip closely & spill asymmetrically in ragged tendrils!
    for (let i = 0; i < 22; i++) {
      const u = i / 21;
      const xPos = -58 + u * 114 + (Math.random() - 0.5) * 10;
      const isTendril = (i % 4 === 1) || (u > 0.58 && i % 2 === 0);
      const sp = new THREE.Sprite(i % 3 === 0 ? clothWarmMat : clothMat);
      if (isTendril) {
        // Cascading wisp spilling down the upper sandstone wall
        sp.scale.set(16 + Math.random() * 18, 13 + Math.random() * 9, 1);
        sp.position.set(xPos, 34 + Math.random() * 6, 222 + Math.random() * 6);
      } else {
        // Dense cap hugging the flat Table Mountain lip (zero floating gap!)
        sp.scale.set(24 + Math.random() * 24, 9 + Math.random() * 6, 1);
        sp.position.set(xPos, 43 + Math.random() * 2, 232 + Math.random() * 14);
      }
      clothGroup.add(sp);
    }
    // Low-lying drifting coastal sea-mist veil hugging Table Bay shoreline
    const seaMistGroup = new THREE.Group();
    const seaMistMat = new THREE.SpriteMaterial({ map: wispTex, color: 0xdcebf5, transparent: true, opacity: 0.19, depthWrite: false });
    for (let i = 0; i < 14; i++) {
      const sm = new THREE.Sprite(seaMistMat);
      sm.scale.set(62 + Math.random() * 38, 12 + Math.random() * 7, 1);
      sm.position.set(-140 + i * 22 + (Math.random() - 0.5) * 14, 3.6 + Math.random() * 3.8, 158 + Math.random() * 34);
      seaMistGroup.add(sm);
    }
    group.add(seaMistGroup);
    group.userData.seaMist = seaMistGroup;
    group.userData.tablecloth = clothGroup;
    group.userData.clothMat = clothMat;

    // Green Point / Mouille Point Red & White Striped Lighthouse
    const hGeo = new THREE.CylinderGeometry(6.2, 14.5, 3.2, 48, 4);
    const hp = hGeo.attributes.position;
    for (let i = 0; i < hp.count; i++) {
      const vx = hp.getX(i), vz = hp.getZ(i), vy = hp.getY(i);
      const cr = Math.sin(vx * 0.45) * Math.cos(vz * 0.38) * 1.1;
      hp.setX(i, vx + cr * 0.55);
      hp.setZ(i, vz + cr * 0.55);
      if (vy > 0) hp.setY(i, vy + Math.sin(vx * 0.35 + vz * 0.28) * 0.18);
    }
    hGeo.computeVertexNormals();
    const headland = new THREE.Mesh(
      hGeo,
      new THREE.MeshStandardMaterial({ map: TEX.rock, color: 0x5c5750, roughness: 0.94 })
    );
    headland.scale.set(1.0, 0.65, 1.35);
    headland.position.set(94, 0.25, 161);
    group.add(headland);

    const lh = new THREE.Group();
    lh.scale.setScalar(0.24);
    lh.position.set(94, 1.26, 159.5);
    const matW = new THREE.MeshStandardMaterial({ map: TEX.lighthouseMasonry, color: 0xfafaf6, roughness: 0.72 });
    const matR = new THREE.MeshStandardMaterial({ map: TEX.lighthouseMasonry, color: 0xc9382b, roughness: 0.68 });
    for (let s = 0; s < 5; s++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(2.0 - (s + 1) * 0.14, 2.0 - s * 0.14, 2.6, 48), s % 2 === 0 ? matW : matR);
      seg.position.y = 1.3 + s * 2.6;
      lh.add(seg);
    }
    const lanternMat = new THREE.MeshStandardMaterial({ color: 0xfff5c0, emissive: 0xffdf70, emissiveIntensity: 0.8 });
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 1.6, 40), lanternMat);
    lantern.position.y = 13.8;
    lh.add(lantern);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.4, 40), matR);
    roof.position.y = 15.2;
    lh.add(roof);
    group.add(lh);
    group.userData.lanternMat = lanternMat;

    // Low granite V&A Waterfront quay seawall anchoring the shoreline
    const quayMat = new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.90 });
    const quay = new THREE.Mesh(new THREE.BoxGeometry(182, 1.8, 12), quayMat);
    quay.position.set(12, 0.2, 164);
    group.add(quay);

    // Clustered Cape Town CBD skyline + flanking lower suburbs along the bowl
    const cityMat = new THREE.MeshStandardMaterial({ map: TEX.cityFacade, color: 0xf4f7fa, roughness: 0.56, metalness: 0.12 });
    const cityGlassMat = new THREE.MeshStandardMaterial({ map: TEX.cityFacade, color: 0xc2d4e2, roughness: 0.34, metalness: 0.35 });
    const winTex = lit => {
      const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
      g.fillStyle = lit ? '#000' : '#d8d6cf'; g.fillRect(0, 0, 64, 128);
      for (let y = 6; y < 124; y += 11) for (let x = 5; x < 60; x += 10) {
        g.fillStyle = lit ? (Math.random() < 0.38 ? '#ffd58a' : '#000') : (Math.random() < 0.2 ? '#8ea6b8' : '#3d4a57');
        g.fillRect(x, y, 6, 7);
      }
      return new THREE.CanvasTexture(c);
    };
    const day = winTex(false), night = winTex(true);
    [cityMat, cityGlassMat].forEach(m => { m.map = day; m.emissiveMap = night; m.emissive.set(0xffffff); m.emissiveIntensity = 0; });
    const house = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.8 }), 360);
    const hRoof = new THREE.InstancedMesh(new THREE.ConeGeometry(0.75, 1, 4), new THREE.MeshStandardMaterial({ roughness: 0.7 }), 360);
    const o = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < 360; i++) {
      const x = -92 + Math.random() * 170, z = 168 + Math.pow(Math.random(), 1.6) * 24;
      const y = -1 + height(x, z - 248), w = 0.6 + Math.random() * 0.8, h = 0.35 + Math.random() * 0.45;
      o.position.set(x, y + h / 2, z); o.rotation.set(0, 0, 0); o.scale.set(w, h, 0.8); o.updateMatrix(); house.setMatrixAt(i, o.matrix);
      house.setColorAt(i, col.setHex([0xe8e2d4, 0xf4f1ea, 0xd9b99b, 0xc9d3d6, 0xe3c7a0, 0xbfae9e][i % 6]));
      o.position.y = y + h + 0.14; o.rotation.set(0, Math.PI / 4, 0); o.scale.set(w * 0.9, 0.28, w * 0.9); o.updateMatrix(); hRoof.setMatrixAt(i, o.matrix);
      hRoof.setColorAt(i, col.setHex([0x8a3f30, 0x5c5f66, 0xa8553a, 0x4a4d52][i % 4]));
    }
    group.add(house, hRoof); group.userData.cityMats = [cityMat, cityGlassMat];
    for (let i = 0; i < 52; i++) {
      const xB = -54 + i * 2.75 + (Math.random() - 0.5) * 1.6;
      const cbdFactor = Math.exp(-Math.pow((xB - 8) / 24, 2)); // Taller towers clustered in CBD center
      const bh = (0.45 + cbdFactor * 1.45) + Math.random() * (0.85 + cbdFactor * 5.2);
      const bw = 1.4 + Math.random() * (2.1 - cbdFactor * 0.4);
      const bd = 1.8 + Math.random() * 1.6;
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), (cbdFactor > 0.45 && i % 2 === 0) ? cityGlassMat : cityMat);
      b.position.set(xB, bh * 0.5 + 0.35, 165.5 + Math.random() * 14);
      group.add(b);
    }
    return group;
  }
  const capeTown = buildCapeTownGIS();
  scene.add(capeTown);

  // --- Soaring Cape Seagulls ---
  const gulls = [];
  const gullMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) {
    const g = new THREE.Group();
    const lwGeo = new THREE.PlaneGeometry(0.68, 0.18); lwGeo.rotateX(-Math.PI / 2); lwGeo.translate(-0.34, 0, 0);
    const rwGeo = new THREE.PlaneGeometry(0.68, 0.18); rwGeo.rotateX(-Math.PI / 2); rwGeo.translate(0.34, 0, 0);
    const lw = new THREE.Mesh(lwGeo, gullMat), rw = new THREE.Mesh(rwGeo, gullMat);
    g.add(lw, rw);
    g.userData = {
      lw, rw, angle: Math.random() * Math.PI * 2, radius: 22 + Math.random() * 44,
      height: 14 + Math.random() * 16, speed: 0.24 + Math.random() * 0.22,
      centerZ: 38 + Math.random() * 44, flapPhase: Math.random() * 6.28
    };
    scene.add(g); gulls.push(g);
  }

  // --- Live Weather Rain System ---
  const RAIN_COUNT = 260;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(RAIN_COUNT * 6);
  for (let i = 0; i < RAIN_COUNT; i++) {
    const rx = (Math.random() - 0.5) * 60;
    const ry = Math.random() * 28;
    const rz = Math.random() * 55 - 10;
    rainPos[i * 6] = rx; rainPos[i * 6 + 1] = ry; rainPos[i * 6 + 2] = rz;
    rainPos[i * 6 + 3] = rx - 0.12; rainPos[i * 6 + 4] = ry - 1.1; rainPos[i * 6 + 5] = rz;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainLines = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xcbe8f8, transparent: true, opacity: 0.42 }));
  rainLines.visible = false;
  scene.add(rainLines);

  // --- Boat Builder (3 Realistic Upgrade Tiers) ---
  const boatContainer = new THREE.Group();
  scene.add(boatContainer);

  function createBoatMesh(tier) {
    const g = new THREE.Group();
    const propellers = [];

    // Deterministic pseudo-random helper for repeatable realistic ocean weathering
    let _bSeed = 9147 + tier * 313;
    const bRand = () => { _bSeed = (_bSeed * 16807) % 2147483647; return (_bSeed - 1) / 2147483646; };

    function makeCanvas(w, h) {
      const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
    }
    function cfgTex(canvas, rx = 1, ry = 1, isColor = true, clamp = false) {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      t.wrapT = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
      t.repeat.set(rx, ry);
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
      if (isColor && 'encoding' in t) t.encoding = THREE.sRGBEncoding;
      return t;
    }

    // --- 1024x1024 Weathered Caulked Teak Deck (albedo + bump + roughness) ---
    const tdC = makeCanvas(1024, 1024), tdX = tdC.getContext('2d');
    const tbC = makeCanvas(1024, 1024), tbX = tbC.getContext('2d');
    const trC = makeCanvas(1024, 1024), trX = trC.getContext('2d');
    tdX.fillStyle = '#8b6d4a'; tdX.fillRect(0, 0, 1024, 1024);
    tbX.fillStyle = '#cfcfcf'; tbX.fillRect(0, 0, 1024, 1024);
    trX.fillStyle = '#b8b8b8'; trX.fillRect(0, 0, 1024, 1024);
    const plankW = 64;
    for (let px = 0; px < 1024; px += plankW) {
      const baseR = 128 + Math.floor((bRand() - 0.5) * 34);
      const baseG = 98 + Math.floor((bRand() - 0.5) * 28);
      const baseB = 68 + Math.floor((bRand() - 0.5) * 24);
      tdX.fillStyle = `rgb(${baseR},${baseG},${baseB})`;
      tdX.fillRect(px + 5, 0, plankW - 5, 1024);
      if (bRand() > 0.45) {
        const gSilver = tdX.createLinearGradient(px, bRand() * 300, px, 700 + bRand() * 300);
        gSilver.addColorStop(0, 'rgba(155,152,146,0.22)');
        gSilver.addColorStop(0.5, 'rgba(130,126,118,0.04)');
        gSilver.addColorStop(1, 'rgba(165,160,150,0.24)');
        tdX.fillStyle = gSilver;
        tdX.fillRect(px + 5, 0, plankW - 5, 1024);
      }
      for (let gi = 0; gi < 42; gi++) {
        const gx = px + 6 + bRand() * (plankW - 10);
        const dark = bRand() > 0.4;
        tdX.strokeStyle = dark ? `rgba(52,36,20,${0.12 + bRand() * 0.22})` : `rgba(182,152,112,${0.09 + bRand() * 0.16})`;
        tdX.lineWidth = 0.7 + bRand() * 1.8;
        tdX.beginPath(); tdX.moveTo(gx, 0); tdX.bezierCurveTo(gx + (bRand()-0.5)*7, 340, gx + (bRand()-0.5)*7, 680, gx + (bRand()-0.5)*4, 1024); tdX.stroke();
        tbX.strokeStyle = dark ? `rgba(145,145,145,0.34)` : `rgba(225,225,225,0.28)`;
        tbX.lineWidth = tdX.lineWidth;
        tbX.beginPath(); tbX.moveTo(gx, 0); tbX.lineTo(gx + (bRand()-0.5)*4, 1024); tbX.stroke();
      }
      tdX.fillStyle = '#181818'; tdX.fillRect(px, 0, 5.5, 1024);
      tdX.fillStyle = 'rgba(20,20,20,0.25)'; tdX.fillRect(px + 5.5, 0, 2, 1024);
      tbX.fillStyle = '#141414'; tbX.fillRect(px, 0, 6, 1024);
      trX.fillStyle = '#505050'; trX.fillRect(px, 0, 6, 1024);
      const butt = ((px * 97 + 190) % 760) + 120;
      tdX.fillStyle = '#191919'; tdX.fillRect(px, butt, plankW, 4.5);
      tbX.fillStyle = '#151515'; tbX.fillRect(px, butt, plankW, 4.5);
      [px + 18, px + plankW - 16].forEach(bx => {
        tdX.fillStyle = `rgb(${baseR-24},${baseG-22},${baseB-18})`;
        tdX.beginPath(); tdX.arc(bx, butt - 15, 4.5, 0, Math.PI * 2); tdX.fill();
        tdX.strokeStyle = 'rgba(30,20,12,0.5)'; tdX.lineWidth = 1; tdX.stroke();
        tbX.fillStyle = '#8d8d8d'; tbX.beginPath(); tbX.arc(bx, butt - 15, 4.5, 0, Math.PI * 2); tbX.fill();
      });
    }
    for (let s = 0; s < 120; s++) {
      const sx = bRand() * 1024, sy = bRand() * 1024, sr = 18 + bRand() * 68;
      const salt = bRand() > 0.35;
      const rg = tdX.createRadialGradient(sx, sy, 2, sx, sy, sr);
      if (salt) {
        rg.addColorStop(0, `rgba(218,220,214,${0.04 + bRand() * 0.08})`);
        rg.addColorStop(1, 'rgba(218,220,214,0)');
        trX.fillStyle = `rgba(240,240,240,${0.08 + bRand() * 0.14})`;
        trX.beginPath(); trX.arc(sx, sy, sr * 0.7, 0, Math.PI * 2); trX.fill();
      } else {
        rg.addColorStop(0, `rgba(45,35,24,${0.05 + bRand() * 0.09})`);
        rg.addColorStop(1, 'rgba(45,35,24,0)');
      }
      tdX.fillStyle = rg; tdX.beginPath(); tdX.arc(sx, sy, sr, 0, Math.PI * 2); tdX.fill();
    }
    const teakMat = new THREE.MeshStandardMaterial({
      map: cfgTex(tdC, 2.2, 3.0, true, false),
      bumpMap: cfgTex(tbC, 2.2, 3.0, false, false),
      roughnessMap: cfgTex(trC, 2.2, 3.0, false, false),
      bumpScale: 0.026,
      roughness: 0.74,
      metalness: 0.03,
      side: THREE.DoubleSide
    });

    // --- 1024x1024 Weathered Marine Fiberglass Gelcoat (cabin/console/props) ---
    const fgC = makeCanvas(1024, 1024), fgX = fgC.getContext('2d');
    const fgB = makeCanvas(1024, 1024), fgBX = fgB.getContext('2d');
    const fgR = makeCanvas(1024, 1024), fgRX = fgR.getContext('2d');
    fgX.fillStyle = '#d3dadf'; fgX.fillRect(0, 0, 1024, 1024);
    fgBX.fillStyle = '#808080'; fgBX.fillRect(0, 0, 1024, 1024);
    fgRX.fillStyle = '#707070'; fgRX.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 240; i++) {
      const mx = bRand() * 1024, my = bRand() * 1024, mr = 24 + bRand() * 96;
      const g = fgX.createRadialGradient(mx, my, 2, mx, my, mr);
      const warm = bRand() > 0.5;
      g.addColorStop(0, warm ? `rgba(182,176,162,${0.05 + bRand()*0.07})` : `rgba(222,228,232,${0.06 + bRand()*0.08})`);
      g.addColorStop(1, 'rgba(200,206,210,0)');
      fgX.fillStyle = g; fgX.beginPath(); fgX.arc(mx, my, mr, 0, Math.PI * 2); fgX.fill();
      fgRX.fillStyle = warm ? 'rgba(195,195,195,0.22)' : 'rgba(95,95,95,0.16)';
      fgRX.beginPath(); fgRX.arc(mx, my, mr * 0.75, 0, Math.PI * 2); fgRX.fill();
    }
    for (let i = 0; i < 4200; i++) {
      const px = bRand() * 1024, py = bRand() * 1024, sz = 1 + bRand() * 2.2;
      const v = bRand() > 0.5 ? 240 : 180;
      fgBX.fillStyle = `rgba(${v},${v},${v},0.16)`; fgBX.fillRect(px, py, sz, sz);
    }
    for (let i = 0; i < 95; i++) {
      const sx = bRand() * 1024, sy = bRand() * 480, sh = 140 + bRand() * 520;
      const sw = 2 + bRand() * 10;
      const gr = fgX.createLinearGradient(sx, sy, sx, sy + sh);
      const rusty = bRand() > 0.78;
      gr.addColorStop(0, rusty ? 'rgba(130,86,48,0.22)' : 'rgba(128,136,142,0.20)');
      gr.addColorStop(0.5, rusty ? 'rgba(145,102,62,0.10)' : 'rgba(155,162,168,0.09)');
      gr.addColorStop(1, 'rgba(155,162,168,0)');
      fgX.fillStyle = gr; fgX.fillRect(sx, sy, sw, sh);
      fgRX.fillStyle = 'rgba(215,215,215,0.16)'; fgRX.fillRect(sx, sy, sw, sh * 0.8);
    }
    for (let i = 0; i < 55; i++) {
      const x1 = bRand() * 1024, y1 = bRand() * 1024;
      fgX.strokeStyle = `rgba(72,78,84,${0.06 + bRand()*0.12})`;
      fgX.lineWidth = 0.8 + bRand() * 2.2;
      fgX.beginPath(); fgX.moveTo(x1, y1); fgX.lineTo(x1 + 25 + bRand()*85, y1 + (bRand()-0.5)*14); fgX.stroke();
      fgBX.strokeStyle = 'rgba(40,40,40,0.32)'; fgBX.lineWidth = fgX.lineWidth;
      fgBX.beginPath(); fgBX.moveTo(x1, y1); fgBX.lineTo(x1 + 25 + bRand()*85, y1 + (bRand()-0.5)*14); fgBX.stroke();
    }
    const hullWhite = new THREE.MeshStandardMaterial({
      map: cfgTex(fgC, 1.5, 1.5, true, false),
      bumpMap: cfgTex(fgB, 1.5, 1.5, false, false),
      roughnessMap: cfgTex(fgR, 1.5, 1.5, false, false),
      bumpScale: 0.014,
      color: 0xf4f6f7,
      roughness: 0.56,
      metalness: 0.06,
      side: THREE.DoubleSide
    });

    // --- 1024x1024 Hull Topsides + Waterline Fouling / Anti-Foul Paint ---
    const hullBottomCol = tier === 0 ? 0x163f59 : tier === 1 ? 0x094e63 : 0x0d2136;
    const antiFoulHex = tier === 0 ? '#5c2620' : tier === 1 ? '#1e3f49' : '#2a2024';
    const hsC = makeCanvas(1024, 1024), hsX = hsC.getContext('2d');
    const hsB = makeCanvas(1024, 1024), hsBX = hsB.getContext('2d');
    const hsR = makeCanvas(1024, 1024), hsRX = hsR.getContext('2d');
    hsX.drawImage(fgC, 0, 0);
    hsBX.drawImage(fgB, 0, 0);
    hsRX.drawImage(fgR, 0, 0);
    const drawSideWeather = (isTop) => {
      const yEdge = isTop ? 0 : 1024;
      const dir = isTop ? 1 : -1;
      const gRub = hsX.createLinearGradient(0, yEdge, 0, yEdge + dir * 90);
      gRub.addColorStop(0, 'rgba(32,38,44,0.34)');
      gRub.addColorStop(0.35, 'rgba(92,98,104,0.16)');
      gRub.addColorStop(1, 'rgba(92,98,104,0)');
      hsX.fillStyle = gRub; hsX.fillRect(0, isTop ? 0 : 934, 1024, 90);
      for (let i = 0; i < 110; i++) {
        const dx = bRand() * 1024, dl = 55 + bRand() * 210, dw = 1.5 + bRand() * 5.5;
        const gd = hsX.createLinearGradient(dx, yEdge, dx, yEdge + dir * dl);
        const isRust = bRand() > 0.80;
        gd.addColorStop(0, isRust ? 'rgba(118,68,36,0.42)' : 'rgba(90,98,104,0.30)');
        gd.addColorStop(1, 'rgba(90,98,104,0)');
        hsX.fillStyle = gd;
        hsX.fillRect(dx, isTop ? 0 : 1024 - dl, dw, dl);
      }
      for (let i = 0; i < 28; i++) {
        const fx = bRand() * 900, fy = isTop ? (70 + bRand() * 130) : (824 + bRand() * 130);
        const fw = 35 + bRand() * 135;
        hsX.fillStyle = `rgba(38,42,46,${0.08 + bRand()*0.18})`;
        hsX.fillRect(fx, fy, fw, 2 + bRand() * 6);
        hsBX.fillStyle = 'rgba(30,30,30,0.42)'; hsBX.fillRect(fx, fy, fw, 2 + bRand() * 5);
        hsRX.fillStyle = 'rgba(225,225,225,0.48)'; hsRX.fillRect(fx, fy, fw, 3 + bRand() * 6);
      }
    };
    drawSideWeather(true);
    drawSideWeather(false);
    hsX.fillStyle = antiFoulHex;
    hsX.fillRect(0, 290, 1024, 444);
    for (let i = 0; i < 200; i++) {
      const bx = bRand() * 1024, by = 290 + bRand() * 444, br = 14 + bRand() * 48;
      hsX.fillStyle = bRand() > 0.5 ? 'rgba(24,20,18,0.18)' : 'rgba(92,102,88,0.14)';
      hsX.beginPath(); hsX.arc(bx, by, br, 0, Math.PI * 2); hsX.fill();
    }
    [290, 734].forEach(wlY => {
      const dir = wlY === 290 ? -1 : 1;
      const wg = hsX.createLinearGradient(0, wlY - dir * 28, 0, wlY + dir * 48);
      wg.addColorStop(0, 'rgba(38,52,28,0.72)');
      wg.addColorStop(0.45, 'rgba(72,78,44,0.48)');
      wg.addColorStop(0.75, 'rgba(182,188,176,0.28)');
      wg.addColorStop(1, 'rgba(182,188,176,0)');
      hsX.fillStyle = wg;
      hsX.fillRect(0, Math.min(wlY - dir * 28, wlY + dir * 48), 1024, 76);
      for (let i = 0; i < 520; i++) {
        const bx = bRand() * 1024, by = wlY + (bRand() - 0.5) * 38, r = 0.9 + bRand() * 2.5;
        hsX.fillStyle = bRand() > 0.35 ? 'rgba(210,214,204,0.68)' : 'rgba(54,68,36,0.62)';
        hsX.beginPath(); hsX.arc(bx, by, r, 0, Math.PI * 2); hsX.fill();
        hsBX.fillStyle = 'rgba(245,245,245,0.75)';
        hsBX.beginPath(); hsBX.arc(bx, by, r, 0, Math.PI * 2); hsBX.fill();
        hsRX.fillStyle = 'rgba(248,248,248,0.85)';
        hsRX.beginPath(); hsRX.arc(bx, by, r * 1.4, 0, Math.PI * 2); hsRX.fill();
      }
    });
    const hullSideMat = new THREE.MeshStandardMaterial({
      map: cfgTex(hsC, 2.0, 1.0, true, false),
      bumpMap: cfgTex(hsB, 2.0, 1.0, false, false),
      roughnessMap: cfgTex(hsR, 2.0, 1.0, false, false),
      bumpScale: 0.024,
      color: 0xffffff,
      roughness: 0.60,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    // --- 1024x1024 Dedicated Weathered Transom Texture (SAMSA Reg, Boat Name, Scupper Drips, Waterline) ---
    const tmC = makeCanvas(1024, 1024), tmX = tmC.getContext('2d');
    const tmB = makeCanvas(1024, 1024), tmBX = tmB.getContext('2d');
    const tmR = makeCanvas(1024, 1024), tmRX = tmR.getContext('2d');
    tmX.drawImage(fgC, 0, 0);
    tmBX.drawImage(fgB, 0, 0);
    tmRX.drawImage(fgR, 0, 0);
    tmX.strokeStyle = 'rgba(42,50,58,0.22)'; tmX.lineWidth = 14;
    tmX.strokeRect(48, 70, 928, 520);
    tmBX.strokeStyle = 'rgba(35,35,35,0.45)'; tmBX.lineWidth = 14;
    tmBX.strokeRect(48, 70, 928, 520);
    const stripeHex = tier === 0 ? '#184764' : tier === 1 ? '#0a5368' : '#0f273f';
    tmX.fillStyle = stripeHex; tmX.fillRect(0, 148, 1024, 46);
    tmX.fillStyle = '#c9302c'; tmX.fillRect(0, 198, 1024, 10);
    for (let i = 0; i < 160; i++) {
      const cx = bRand() * 1024, cy = 148 + bRand() * 62;
      tmX.fillStyle = `rgba(212,218,222,${0.12 + bRand() * 0.28})`;
      tmX.fillRect(cx, cy, 2 + bRand() * 9, 1 + bRand() * 4);
    }
    const boatNames = ['KALK BAY', 'SOUTHEASTER', 'ALBATROSS'];
    const boatRegs = ['TB 4182', 'TB 7034', 'TB 9218'];
    const homePorts = ['CAPE TOWN', 'TABLE BAY', 'CAPE POINT'];
    tmX.save();
    tmX.textAlign = 'center';
    tmX.fillStyle = 'rgba(18,32,46,0.88)';
    tmX.font = 'bold 48px "Georgia", serif';
    tmX.fillText(boatNames[tier], 255, 295);
    tmX.font = '700 32px "Segoe UI", sans-serif';
    tmX.fillText(boatRegs[tier], 770, 292);
    tmX.font = '600 20px "Segoe UI", sans-serif';
    tmX.fillStyle = 'rgba(34,48,60,0.72)';
    tmX.fillText(homePorts[tier], 255, 326);
    tmX.fillText('SAMSA · ZA', 770, 322);
    for (let i = 0; i < 40; i++) {
      tmX.fillStyle = `rgba(212,218,222,${0.15 + bRand()*0.25})`;
      tmX.fillRect(120 + bRand() * 780, 250 + bRand() * 88, 3 + bRand() * 14, 2 + bRand() * 5);
    }
    tmX.restore();
    tmX.fillStyle = antiFoulHex; tmX.fillRect(0, 650, 1024, 374);
    const tWlg = tmX.createLinearGradient(0, 608, 0, 695);
    tWlg.addColorStop(0, 'rgba(205,212,202,0)');
    tWlg.addColorStop(0.32, 'rgba(188,195,182,0.34)');
    tWlg.addColorStop(0.55, 'rgba(42,60,30,0.74)');
    tWlg.addColorStop(1, 'rgba(28,36,20,0.42)');
    tmX.fillStyle = tWlg; tmX.fillRect(0, 608, 1024, 87);
    [160, 220, 460, 512, 564, 804, 864].forEach(rx => {
      const rl = 120 + bRand() * 240;
      const rg = tmX.createLinearGradient(rx, 430, rx, 430 + rl);
      rg.addColorStop(0, 'rgba(98,54,28,0.46)');
      rg.addColorStop(0.5, 'rgba(116,74,42,0.22)');
      rg.addColorStop(1, 'rgba(116,74,42,0)');
      tmX.fillStyle = rg; tmX.fillRect(rx - 6, 430, 12 + bRand()*6, rl);
      tmRX.fillStyle = 'rgba(220,220,220,0.35)'; tmRX.fillRect(rx - 6, 430, 14, rl * 0.7);
    });
    for (let i = 0; i < 480; i++) {
      const bx = bRand() * 1024, by = 632 + (bRand() - 0.5) * 44, r = 1 + bRand() * 2.8;
      tmX.fillStyle = bRand() > 0.35 ? 'rgba(216,220,210,0.72)' : 'rgba(52,66,34,0.68)';
      tmX.beginPath(); tmX.arc(bx, by, r, 0, Math.PI * 2); tmX.fill();
      tmBX.fillStyle = 'rgba(248,248,248,0.8)';
      tmBX.beginPath(); tmBX.arc(bx, by, r, 0, Math.PI * 2); tmBX.fill();
      tmRX.fillStyle = 'rgba(245,245,245,0.88)';
      tmRX.beginPath(); tmRX.arc(bx, by, r * 1.4, 0, Math.PI * 2); tmRX.fill();
    }
    const transomMat = new THREE.MeshStandardMaterial({
      map: cfgTex(tmC, 1, 1, true, true),
      bumpMap: cfgTex(tmB, 1, 1, false, true),
      roughnessMap: cfgTex(tmR, 1, 1, false, true),
      bumpScale: 0.025,
      color: 0xffffff,
      roughness: 0.58,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    // --- 512x512 Stitched Weathered Marine Vinyl Cushions ---
    const vnC = makeCanvas(512, 512), vnX = vnC.getContext('2d');
    const vnB = makeCanvas(512, 512), vnBX = vnB.getContext('2d');
    vnX.fillStyle = '#ddd7c9'; vnX.fillRect(0, 0, 512, 512);
    vnBX.fillStyle = '#a8a8a8'; vnBX.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) {
      const pg = vnX.createLinearGradient(0, y, 0, y + 32);
      pg.addColorStop(0, 'rgba(92,84,72,0.34)');
      pg.addColorStop(0.25, 'rgba(248,244,234,0.22)');
      pg.addColorStop(0.75, 'rgba(222,216,200,0.05)');
      pg.addColorStop(1, 'rgba(84,76,64,0.38)');
      vnX.fillStyle = pg; vnX.fillRect(0, y, 512, 32);
      vnBX.fillStyle = '#303030'; vnBX.fillRect(0, y, 512, 3);
      vnX.strokeStyle = 'rgba(110,102,88,0.55)'; vnX.lineWidth = 1.2;
      vnX.setLineDash([4, 4]);
      vnX.beginPath(); vnX.moveTo(0, y + 5); vnX.lineTo(512, y + 5); vnX.stroke();
      vnX.setLineDash([]);
    }
    for (let i = 0; i < 2400; i++) {
      vnX.fillStyle = bRand() > 0.5 ? 'rgba(255,252,245,0.08)' : 'rgba(80,74,64,0.08)';
      vnX.fillRect(bRand()*512, bRand()*512, 2, 2);
    }
    const cushionMat = new THREE.MeshStandardMaterial({
      map: cfgTex(vnC, 1.5, 1.5, true, false),
      bumpMap: cfgTex(vnB, 1.5, 1.5, false, false),
      bumpScale: 0.018,
      roughness: 0.62,
      metalness: 0.02
    });

    // --- 512x512 Scuffed Marine Rub-Rail Rubber ---
    const rbC = makeCanvas(512, 512), rbX = rbC.getContext('2d');
    rbX.fillStyle = '#1b1f24'; rbX.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) {
      rbX.fillStyle = `rgba(92,98,104,${0.12 + bRand() * 0.25})`;
      rbX.fillRect(bRand()*512, bRand()*512, 20 + bRand()*80, 1 + bRand()*5);
    }
    const darkRubber = new THREE.MeshStandardMaterial({
      map: cfgTex(rbC, 4, 1, true, false),
      roughness: 0.86,
      metalness: 0.06
    });

    // --- 512x512 Detailed Outboard Cowling Livery Texture ---
    const hpLabels = ['115', '175', '250'];
    const owC = makeCanvas(512, 512), owX = owC.getContext('2d');
    const og = owX.createLinearGradient(0, 0, 0, 512);
    og.addColorStop(0, '#2a323c');
    og.addColorStop(0.45, '#191f26');
    og.addColorStop(1, '#14191f');
    owX.fillStyle = og; owX.fillRect(0, 0, 512, 512);
    owX.fillStyle = '#b92b27';
    owX.beginPath(); owX.moveTo(0, 210); owX.lineTo(512, 165); owX.lineTo(512, 198); owX.lineTo(0, 236); owX.closePath(); owX.fill();
    owX.fillStyle = '#c8d2dc';
    owX.beginPath(); owX.moveTo(0, 240); owX.lineTo(512, 202); owX.lineTo(512, 214); owX.lineTo(0, 250); owX.closePath(); owX.fill();
    owX.fillStyle = '#eef2f6'; owX.textAlign = 'center';
    owX.font = '800 54px "Segoe UI", sans-serif';
    owX.fillText(hpLabels[tier], 256, 305);
    owX.font = '700 18px "Segoe UI", sans-serif';
    owX.fillStyle = '#b4c2ce';
    owX.fillText('FOUR STROKE · OFFSHORE', 256, 332);
    for (let i = 0; i < 340; i++) {
      owX.fillStyle = `rgba(218,224,228,${0.04 + bRand() * 0.14})`;
      owX.beginPath(); owX.arc(bRand()*512, 240 + bRand()*272, 0.8 + bRand()*2.8, 0, Math.PI*2); owX.fill();
    }
    const cowlMat = new THREE.MeshStandardMaterial({
      map: cfgTex(owC, 1, 1, true, true),
      roughness: 0.34,
      metalness: 0.48
    });
    const cowlLowerMat = new THREE.MeshStandardMaterial({ color: 0x1c2228, roughness: 0.56, metalness: 0.38 });
    const hullStripeMat = new THREE.MeshStandardMaterial({ color: hullBottomCol, roughness: 0.38, metalness: 0.22 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd6dee6, roughness: 0.22, metalness: 0.72, emissive: 0x1b242e, emissiveIntensity: 0.08 });
    const zincMat = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, roughness: 0.72, metalness: 0.64 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xb69148, roughness: 0.42, metalness: 0.78 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x266580, transparent: true, opacity: 0.54, roughness: 0.06, metalness: 0.55 });
    const redAccent = new THREE.MeshStandardMaterial({ color: 0xc9302c, roughness: 0.38, metalness: 0.22 });

    const length = GEAR.boats[tier].length;
    const width = GEAR.boats[tier].width;
    const halfL = length * 0.5;
    const halfW = width * 0.5;

    // 1. High-Poly Lofted Deep-V Flared Hull (40 longitudinal stations x 20 profile points)
    const segZ = 40;
    const segU = 20;
    const positions = [];
    const uvs = [];
    const indices = [];

    function hullProfile(s, u) {
      // s: 0 stern (-halfL) -> 1 bow (+halfL)
      // u: -1 port gunwale -> 0 keel -> +1 starboard gunwale
      const z = -halfL + s * length;
      const beamEnv = s < 0.35
        ? 0.94 + Math.sin((s / 0.35) * Math.PI * 0.5) * 0.06
        : Math.pow(Math.max(0.0, 1.0 - Math.pow((s - 0.35) / 0.65, 1.92)), 0.72);
      const flare = 1.0 + Math.pow(s, 1.4) * 0.14;
      const beam = halfW * beamEnv * flare;

      const absU = Math.abs(u);
      const side = Math.sign(u);
      const deadrise = (0.36 + s * 0.58) * (tier === 2 ? 1.15 : 1.0);
      const sheerRise = Math.pow(s, 1.9) * (tier === 2 ? 0.56 : 0.38);
      const freeboard = (tier === 0 ? 0.78 : tier === 1 ? 0.92 : 1.08) + sheerRise;
      const keelY = -0.58 - (tier * 0.08) + Math.pow(s, 3.2) * 0.62;

      let x, y;
      if (absU < 0.76) {
        // Deep-V lower hull sweeping cleanly to crisp chine
        const t = absU / 0.76;
        x = side * beam * 0.88 * Math.pow(t, 0.95);
        y = keelY + Math.pow(t, 1.25) * deadrise;
      } else {
        // Flared topsides curving gracefully up to gunwale rim
        const t = (absU - 0.76) / 0.24;
        x = side * (beam * 0.88 + Math.sin(t * Math.PI * 0.5) * beam * 0.12);
        y = (keelY + deadrise) + t * (freeboard - (keelY + deadrise));
      }
      return [x, y, z];
    }

    for (let iz = 0; iz <= segZ; iz++) {
      const s = iz / segZ;
      for (let iu = 0; iu <= segU; iu++) {
        const u = -1 + (iu / segU) * 2;
        const [x, y, z] = hullProfile(s, u);
        positions.push(x, y, z);
        uvs.push(s * 2.5, (u + 1) * 0.5);
      }
    }
    const row = segU + 1;
    for (let iz = 0; iz < segZ; iz++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iz * row + iu;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }
    const hullGeo = new THREE.BufferGeometry();
    hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    hullGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    hullGeo.setIndex(indices);
    hullGeo.computeVertexNormals();
    const hullMesh = new THREE.Mesh(hullGeo, hullSideMat);
    hullMesh.castShadow = true; hullMesh.receiveShadow = true;
    g.add(hullMesh);

    // Closed recessed transom at stern with normalized [0..1] UVs for weathered SAMSA paint & waterline
    const tPts = [];
    let tMinX = Infinity, tMaxX = -Infinity, tMinY = Infinity, tMaxY = -Infinity;
    for (let iu = 0; iu <= segU; iu++) {
      const [x, y] = hullProfile(0, -1 + (iu / segU) * 2);
      tPts.push(new THREE.Vector2(x, y));
      if (x < tMinX) tMinX = x; if (x > tMaxX) tMaxX = x;
      if (y < tMinY) tMinY = y; if (y > tMaxY) tMaxY = y;
    }
    const transomShape = new THREE.Shape(tPts);
    const transomGeo = new THREE.ShapeGeometry(transomShape);
    const tPos = transomGeo.attributes.position;
    const tUv = transomGeo.attributes.uv;
    for (let i = 0; i < tPos.count; i++) {
      const u = (tPos.getX(i) - tMinX) / Math.max(0.01, tMaxX - tMinX);
      const v = (tPos.getY(i) - tMinY) / Math.max(0.01, tMaxY - tMinY);
      tUv.setXY(i, u, v);
    }
    tUv.needsUpdate = true;
    transomGeo.translate(0, 0, -halfL);
    const transom = new THREE.Mesh(transomGeo, transomMat);
    transom.castShadow = true; transom.receiveShadow = true;
    g.add(transom);

    // --- Detailed Stern / Rear Hardware (front-and-center in chase cam!) ---
    const sternDeckY = 0.56 + tier * 0.06;
    const sternTopY = (tier === 0 ? 0.78 : tier === 1 ? 0.92 : 1.08);
    const sternHalfW = (tMaxX - tMinX) * 0.5;
    const sternGroup = new THREE.Group();
    const transomCap = new THREE.Mesh(new THREE.BoxGeometry(sternHalfW * 1.94, 0.08, 0.24), hullWhite);
    transomCap.position.set(0, sternTopY + 0.01, -halfL + 0.06);
    transomCap.castShadow = true; transomCap.receiveShadow = true;
    sternGroup.add(transomCap);
    const mwW = tier === 0 ? 1.15 : 1.88;
    const mwBulk = new THREE.Mesh(new THREE.BoxGeometry(mwW, 0.34, 0.09), hullWhite);
    mwBulk.position.set(0, sternDeckY + 0.16, -halfL + 0.58);
    const mwFloor = new THREE.Mesh(new THREE.BoxGeometry(mwW, 0.06, 0.56), hullWhite);
    mwFloor.position.set(0, sternDeckY + 0.02, -halfL + 0.30);
    sternGroup.add(mwBulk, mwFloor);
    [-mwW * 0.36, mwW * 0.36].forEach(dx => {
      const mDrain = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 16), chromeMat);
      mDrain.rotation.x = Math.PI / 2; mDrain.position.set(dx, sternDeckY + 0.06, -halfL - 0.01);
      sternGroup.add(mDrain);
    });
    [-sternHalfW * 0.72, sternHalfW * 0.72].forEach(sx => {
      const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.028, 22), chromeMat);
      flange.rotation.x = Math.PI / 2; flange.position.set(sx, 0.28, -halfL - 0.008);
      const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.032, 20), darkRubber);
      flap.rotation.x = Math.PI / 2; flap.position.set(sx, 0.275, -halfL - 0.012);
      sternGroup.add(flange, flap);
    });
    const garboard = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.03, 18), brassMat);
    garboard.rotation.x = Math.PI / 2; garboard.position.set(0, -0.36, -halfL - 0.01);
    sternGroup.add(garboard);
    [-sternHalfW * 0.42, sternHalfW * 0.42].forEach(ax => {
      const anode = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.055, 0.03), zincMat);
      anode.position.set(ax, -0.18, -halfL - 0.012);
      sternGroup.add(anode);
    });
    [-sternHalfW * 0.62, sternHalfW * 0.62].forEach(tx => {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.30), chromeMat);
      tab.position.set(tx, -0.26, -halfL - 0.16); tab.rotation.x = 0.08;
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.04), chromeMat);
      hinge.position.set(tx, -0.24, -halfL - 0.015);
      const ram = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.32, 16), darkRubber);
      ram.position.set(tx, -0.09, -halfL - 0.12); ram.rotation.x = 0.56;
      const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 14), chromeMat);
      piston.position.set(tx, -0.17, -halfL - 0.17); piston.rotation.x = 0.56;
      sternGroup.add(tab, hinge, ram, piston);
    });
    const ladX = -sternHalfW * 0.68;
    const plat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.055, 0.36), hullWhite);
    plat.position.set(ladX, 0.06, -halfL - 0.18);
    const platPad = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.015, 0.30), darkRubber);
    platPad.position.set(ladX, 0.092, -halfL - 0.18);
    sternGroup.add(plat, platPad);
    [-0.16, 0.16].forEach(lx => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.68, 16), chromeMat);
      rail.position.set(ladX + lx, -0.22, -halfL - 0.33); rail.rotation.x = 0.08;
      sternGroup.add(rail);
    });
    [-0.08, -0.28, -0.48].forEach(ry => {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.024, 0.045), darkRubber);
      rung.position.set(ladX, ry, -halfL - 0.33 + (ry + 0.28) * 0.08);
      sternGroup.add(rung);
    });
    const stbdPlat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.32), hullWhite);
    stbdPlat.position.set(sternHalfW * 0.68, 0.06, -halfL - 0.16);
    const stbdPad = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.015, 0.26), darkRubber);
    stbdPad.position.set(sternHalfW * 0.68, 0.092, -halfL - 0.16);
    sternGroup.add(stbdPlat, stbdPad);
    [-sternHalfW * 0.80, sternHalfW * 0.80].forEach(cx => {
      const cleatBase = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.22), chromeMat);
      cleatBase.position.set(cx, sternTopY + 0.058, -halfL + 0.08);
      const cleatBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.032, 0.30), chromeMat);
      cleatBar.position.set(cx, sternTopY + 0.095, -halfL + 0.08);
      const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.38, 16), chromeMat);
      gr.rotation.z = Math.PI / 2; gr.position.set(cx * 0.72, sternTopY + 0.095, -halfL + 0.02);
      sternGroup.add(cleatBase, cleatBar, gr);
    });
    const sRodXs = tier === 0 ? [-0.62, 0.62] : [-0.88, -0.30, 0.30, 0.88];
    sRodXs.forEach(rx => {
      if (Math.abs(rx) > sternHalfW * 0.90) return;
      const rhTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.22, 18), chromeMat);
      rhTube.position.set(rx, sternTopY - 0.04, -halfL + 0.12); rhTube.rotation.x = -0.38;
      const rhRim = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.042, 0.018, 18), chromeMat);
      rhRim.position.set(rx, sternTopY + 0.055, -halfL + 0.08); rhRim.rotation.x = -0.38;
      const rhBore = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 14), darkRubber);
      rhBore.position.set(rx, sternTopY + 0.06, -halfL + 0.078); rhBore.rotation.x = -0.38;
      sternGroup.add(rhTube, rhRim, rhBore);
    });
    const sternHatchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.022, 0.50), darkRubber);
    sternHatchFrame.position.set(0, sternDeckY + 0.012, -halfL + 0.92);
    const sternHatchLid = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.026, 0.44), hullWhite);
    sternHatchLid.position.set(0, sternDeckY + 0.018, -halfL + 0.92);
    const sternHatchLatch = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.024, 16), chromeMat);
    sternHatchLatch.position.set(0, sternDeckY + 0.024, -halfL + 0.78);
    sternGroup.add(sternHatchFrame, sternHatchLid, sternHatchLatch);
    if (tier >= 1) {
      const uwMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 });
      [-sternHalfW * 0.48, sternHalfW * 0.48].forEach(ux => {
        const uw = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.022, 18), uwMat);
        uw.rotation.x = Math.PI / 2; uw.position.set(ux, -0.05, -halfL - 0.012);
        sternGroup.add(uw);
      });
    }
    const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.022, 18), chromeMat);
    fuelCap.position.set(sternHalfW * 0.88, sternTopY + 0.05, -halfL + 0.48);
    const bilgeOut = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 16), chromeMat);
    bilgeOut.rotation.z = Math.PI / 2; bilgeOut.position.set(sternHalfW * 0.96, 0.36, -halfL + 0.72);
    sternGroup.add(fuelCap, bilgeOut);
    g.add(sternGroup);

    // Accent boot-stripe ribbon hugging the hull topsides
    const stripePtsL = [], stripePtsR = [];
    for (let iz = 0; iz <= segZ; iz++) {
      const s = iz / segZ;
      const [xl, yl, zl] = hullProfile(s, -0.94);
      const [xr, yr, zr] = hullProfile(s, 0.94);
      stripePtsL.push(new THREE.Vector3(xl - 0.025, yl - 0.14, zl));
      stripePtsR.push(new THREE.Vector3(xr + 0.025, yr - 0.14, zr));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stripePtsL), 72, 0.065, 20, false), hullStripeMat));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(stripePtsR), 72, 0.065, 20, false), hullStripeMat));

    // Heavy rubber rub-rail + stainless trim following exact sheer line
    const rubL = [], rubR = [];
    for (let iz = 0; iz <= segZ; iz++) {
      const s = iz / segZ;
      const [xl, yl, zl] = hullProfile(s, -1.0);
      const [xr, yr, zr] = hullProfile(s, 1.0);
      rubL.push(new THREE.Vector3(xl, yl, zl));
      rubR.push(new THREE.Vector3(xr, yr, zr));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rubL), 84, 0.052, 20, false), darkRubber));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rubR), 84, 0.052, 20, false), darkRubber));

    // 2. Exact Hull-Matched Lofted Teak Deck (strictly inside sheer line, zero protrusion!)
    const deckY = 0.56 + tier * 0.06;
    const dPositions = [], dUvs = [], dIndices = [];
    const dSegZ = 36, dSegX = 10;
    for (let iz = 0; iz <= dSegZ; iz++) {
      const s = 0.02 + (iz / dSegZ) * 0.94;
      const [xl, , zl] = hullProfile(s, -0.84);
      const [xr, , zr] = hullProfile(s, 0.84);
      for (let ix = 0; ix <= dSegX; ix++) {
        const tx = ix / dSegX;
        const x = xl + (xr - xl) * tx;
        const z = zl + (zr - zl) * tx;
        dPositions.push(x * 0.92, deckY, z);
        dUvs.push(x * 0.45 + 0.5, z * 0.35 + 0.5);
      }
    }
    const dRow = dSegX + 1;
    for (let iz = 0; iz < dSegZ; iz++) {
      for (let ix = 0; ix < dSegX; ix++) {
        const a = iz * dRow + ix, b = a + 1, c = a + dRow, d = c + 1;
        dIndices.push(a, c, b, b, c, d);
      }
    }
    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(dPositions, 3));
    deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(dUvs, 2));
    deckGeo.setIndex(dIndices);
    deckGeo.computeVertexNormals();
    const deck = new THREE.Mesh(deckGeo, teakMat);
    deck.receiveShadow = true;
    g.add(deck);

    // Dynamic pooling, rippling & draining seawater film on the boat deck
    const deckWaterMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uWetness: { value: 0.22 },
        uWaterLevel: { value: 0.0 },
        uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() },
        uSlosh: { value: new THREE.Vector2(0, 0) }
      },
      vertexShader: `
        uniform float uTime, uWaterLevel;
        uniform vec2 uSlosh;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNorm;
        void main() {
          vUv = uv;
          vec3 p = position;
          // Gentle sloshing tilt driven by boat roll/pitch
          float sloshY = (p.x * uSlosh.x + p.z * uSlosh.y) * (0.015 + uWaterLevel * 0.032);
          float rip = sin(p.x * 16.0 + uTime * 5.2) * cos(p.z * 14.0 - uTime * 4.1) * 0.004 * (0.2 + uWaterLevel);
          p.y += sloshY + rip;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          vWorldPos = wp.xyz;
          vec3 locN = vec3(-cos(p.x * 16.0 + uTime * 5.2) * 0.045 * (0.25 + uWaterLevel), 1.0, sin(p.z * 14.0 - uTime * 4.1) * 0.045 * (0.25 + uWaterLevel));
          vNorm = normalize((modelMatrix * vec4(locN, 0.0)).xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime, uWetness, uWaterLevel;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vNorm;
        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                     mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          vec2 p = vUv * 5.0;
          float n1 = vnoise(p + vec2(uTime * 0.16, -uTime * 0.11));
          float n2 = vnoise(p * 2.1 - vec2(uTime * 0.22, uTime * 0.18));
          float puddle = smoothstep(0.55 - uWetness * 0.35 - uWaterLevel * 0.55, 0.72 - uWaterLevel * 0.45, n1 * 0.65 + n2 * 0.35);
          // Edge feathering so water collects organically inside gunwales & stern
          float edge = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
          float alpha = clamp((puddle * uWetness * 0.34 + uWaterLevel * 0.56) * edge, 0.0, 0.78);
          if (alpha < 0.015) discard;
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 N = normalize(vNorm + vec3((n2 - 0.5) * 0.12, 0.0, (n1 - 0.5) * 0.12));
          float fres = pow(max(0.0, 1.0 - max(0.0, dot(N, V))), 3.5);
          vec3 H = normalize(V + normalize(uSunDir));
          float spec = pow(max(0.0, dot(N, H)), 64.0);
          vec3 baseCol = mix(vec3(0.05, 0.18, 0.25), vec3(0.32, 0.56, 0.68), fres * 0.82);
          // Tiny bubbly foam edges where fresh splash hits the deck
          float foamEdge = smoothstep(0.32, 0.68, n2) * smoothstep(0.05, 0.35, uWaterLevel) * 0.22;
          vec3 col = baseCol + vec3(1.0, 0.96, 0.88) * spec * (0.45 + uWetness * 0.75) + vec3(0.88, 0.95, 1.0) * foamEdge;
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    const deckWaterMesh = new THREE.Mesh(deckGeo.clone(), deckWaterMat);
    deckWaterMesh.position.y = 0.012;
    g.add(deckWaterMesh);

    // Inner coaming bolster cushions along port & starboard gunwales
    const bolL = [], bolR = [];
    for (let iz = 2; iz <= segZ - 12; iz++) {
      const s = iz / segZ;
      const [xl, yl, zl] = hullProfile(s, -0.92);
      const [xr, yr, zr] = hullProfile(s, 0.92);
      bolL.push(new THREE.Vector3(xl * 0.9, yl - 0.14, zl));
      bolR.push(new THREE.Vector3(xr * 0.9, yr - 0.14, zr));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bolL), 56, 0.075, 20, false), cushionMat));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bolR), 56, 0.075, 20, false), cushionMat));

    // 3. Sculpted Stainless Bow Rail + Stanchions + Port/Starboard Nav Lights
    const railPts = [];
    for (let i = -8; i <= 8; i++) {
      const s = 0.42 + (1 - Math.abs(i) / 8) * 0.56;
      const side = i === 0 ? 0 : Math.sign(i) * 0.94;
      const [x, y, z] = hullProfile(s, side);
      railPts.push(new THREE.Vector3(x, y + 0.38, z));
    }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 72, 0.028, 20, false), chromeMat));
    for (let i = 0; i < railPts.length; i += 2) {
      const p = railPts[i];
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.4, 24), chromeMat);
      post.position.set(p.x, p.y - 0.2, p.z);
      g.add(post);
    }
    // Red Port & Green Starboard Nav Lights
    const [nlX, nlY, nlZ] = hullProfile(0.76, -0.98);
    const [nrX, nrY, nrZ] = hullProfile(0.76, 0.98);
    const navPort = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 18), new THREE.MeshBasicMaterial({ color: 0xff3b30 }));
    navPort.position.set(nlX, nlY + 0.06, nlZ);
    const navStbd = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 18), new THREE.MeshBasicMaterial({ color: 0x34c759 }));
    navStbd.position.set(nrX, nrY + 0.06, nrZ);
    g.add(navPort, navStbd);

    // Stainless deck cleats
    [[0.85, -0.92], [0.85, 0.92], [0.06, -0.92], [0.06, 0.92]].forEach(([cs, cu]) => {
      const [cx, cy, cz] = hullProfile(cs, cu);
      const cleat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.26), chromeMat);
      cleat.position.set(cx * 0.95, cy + 0.03, cz);
      g.add(cleat);
    });

    // 4. Rounded Marine Cooler / Fish Box
    const coolerGroup = new THREE.Group();
    coolerGroup.position.set(0, deckY + 0.24, -halfL * 0.56);
    const cBody = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.46, 0.56), hullWhite);
    cBody.castShadow = true; cBody.receiveShadow = true;
    const cLid = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.62), cushionMat);
    cLid.position.y = 0.25;
    coolerGroup.add(cBody, cLid);
    [-0.36, 0.36].forEach(lx => {
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.04), darkRubber);
      latch.position.set(lx, 0.2, 0.3); coolerGroup.add(latch);
    });
    g.add(coolerGroup);

    // 5. High-Detail Sculpted Marine Outboard Engine(s) (front-and-center when driving!)
    const engCount = tier === 0 ? 1 : 2;
    for (let e = 0; e < engCount; e++) {
      const ex = engCount === 1 ? 0 : (e === 0 ? -0.52 : 0.52);
      const eng = new THREE.Group();
      eng.position.set(ex, deckY + 0.12, -halfL - 0.18);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.12), cowlLowerMat);
      bracket.position.set(0, 0.02, 0.13);
      [-0.10, 0.10].forEach(bx => {
        [0.14, -0.10].forEach(by => {
          const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 6), chromeMat);
          bolt.rotation.x = Math.PI / 2; bolt.position.set(bx, by, 0.075);
          eng.add(bolt);
        });
      });
      [-0.10, 0.10].forEach(rx => {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.28, 16), cowlLowerMat);
        cyl.position.set(rx, -0.18, 0.07); cyl.rotation.x = -0.35;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.22, 14), chromeMat);
        rod.position.set(rx, -0.09, 0.04); rod.rotation.x = -0.35;
        eng.add(cyl, rod);
      });
      const hoseCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(ex >= 0 ? 0.14 : -0.14, 0.18, 0.08),
        new THREE.Vector3(ex >= 0 ? 0.20 : -0.20, 0.28, 0.26),
        new THREE.Vector3(ex >= 0 ? 0.16 : -0.16, 0.12, 0.48)
      ]);
      eng.add(new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 18, 0.032, 12, false), darkRubber));
      const cowlGeo = new THREE.SphereGeometry(0.32, 48, 36);
      cowlGeo.scale(0.84, 1.18, 1.32);
      const cowl = new THREE.Mesh(cowlGeo, cowlMat);
      cowl.position.set(0, 0.36, -0.10); cowl.castShadow = true;
      const panSeam = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.022, 16, 48), chromeMat);
      panSeam.rotation.x = Math.PI / 2; panSeam.scale.set(0.88, 1.28, 1); panSeam.position.set(0, 0.18, -0.10);
      const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.292, 0.018, 18, 48), redAccent);
      stripe.rotation.x = Math.PI / 2; stripe.scale.set(0.86, 1.26, 1); stripe.position.set(0, 0.34, -0.10);
      const ventBezel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.06), chromeMat);
      ventBezel.position.set(0, 0.56, -0.44); ventBezel.rotation.x = -0.32;
      for (let vl = 0; vl < 3; vl++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.018, 0.05), darkRubber);
        slat.position.set(0, 0.528 + vl * 0.032, -0.458 + vl * 0.008);
        slat.rotation.x = -0.32;
        eng.add(slat);
      }
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.045, 0.05), chromeMat);
      latch.position.set(0, 0.22, -0.46);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.088, 0.90, 28), cowlLowerMat);
      leg.scale.set(0.82, 1, 1.38); leg.position.set(0, -0.26, -0.07);
      const exRelief = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 12), darkRubber);
      exRelief.rotation.x = Math.PI / 2; exRelief.position.set(0, -0.16, -0.22);
      const cavPlate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.032, 0.46), cowlLowerMat);
      cavPlate.position.set(0, -0.62, -0.13);
      const trimFin = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.10, 0.08), zincMat);
      trimFin.position.set(0, -0.67, -0.30);
      const gearCase = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.068, 0.50, 28), cowlLowerMat);
      gearCase.rotation.x = Math.PI / 2; gearCase.position.set(0, -0.74, -0.16);
      const skeg = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.22, 0.22), cowlLowerMat);
      skeg.position.set(0, -0.86, -0.14);
      const prop = new THREE.Group();
      prop.position.set(0, -0.74, -0.44);
      prop.add(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.058, 0.14, 24), chromeMat).rotateX(Math.PI / 2));
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.21, 0.015), chromeMat);
        const a = (b / 3) * Math.PI * 2;
        blade.position.set(Math.sin(a) * 0.11, Math.cos(a) * 0.11, 0);
        blade.rotation.z = -a - 0.18; blade.rotation.x = 0.48;
        prop.add(blade);
      }
      propellers.push(prop);
      eng.add(bracket, cowl, panSeam, stripe, ventBezel, latch, leg, exRelief, cavPlate, trimFin, gearCase, skeg, prop);
      g.add(eng);
    }

    // 6. Helm Console, Steering Wheel, Throttle, GPS Screen & Superstructure
    const helm = new THREE.Group();
    const helmZ = tier === 0 ? -0.35 : tier === 1 ? -0.15 : -0.65;
    helm.position.set(0, deckY, helmZ);

    const cW = tier === 0 ? 0.96 : 1.24;
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(cW, 1.04, 0.90), hullWhite);
    consoleBox.position.y = 0.52; consoleBox.castShadow = true; consoleBox.receiveShadow = true;
    helm.add(consoleBox);

    // Beveled dark-slate marine instrument dash panel & recessed kick plate
    const dashMat = new THREE.MeshStandardMaterial({ color: 0x16222d, roughness: 0.42, metalness: 0.22 });
    const dashTop = new THREE.Mesh(new THREE.BoxGeometry(cW + 0.04, 0.06, 0.94), dashMat);
    dashTop.position.set(0, 1.05, 0); dashTop.castShadow = true; dashTop.receiveShadow = true;
    const dashFace = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.08, 0.32, 0.08), dashMat);
    dashFace.position.set(0, 0.89, -0.44); dashFace.rotation.x = -0.18;
    const kickPlate = new THREE.Mesh(new THREE.BoxGeometry(cW - 0.06, 0.14, 0.04), dashMat);
    kickPlate.position.set(0, 0.14, -0.45);
    helm.add(dashTop, dashFace, kickPlate);

    // Canvas-painted marine chartplotter / sonar display inside dark bezel
    const mfdCanvas = document.createElement('canvas');
    mfdCanvas.width = 256; mfdCanvas.height = 148;
    const mctx = mfdCanvas.getContext('2d');
    const mg = mctx.createLinearGradient(0, 0, 0, 148);
    mg.addColorStop(0, '#04253a'); mg.addColorStop(1, '#083b54');
    mctx.fillStyle = mg; mctx.fillRect(0, 0, 256, 148);
    mctx.strokeStyle = 'rgba(56,189,248,0.28)'; mctx.lineWidth = 1;
    for (let gx = 32; gx < 256; gx += 32) { mctx.beginPath(); mctx.moveTo(gx, 0); mctx.lineTo(gx, 148); mctx.stroke(); }
    for (let gy = 28; gy < 148; gy += 28) { mctx.beginPath(); mctx.moveTo(0, gy); mctx.lineTo(256, gy); mctx.stroke(); }
    mctx.strokeStyle = '#38bdf8'; mctx.lineWidth = 2; mctx.beginPath();
    for (let x = 0; x <= 256; x += 8) { const y = 104 + Math.sin(x * 0.045) * 14 + Math.cos(x * 0.11) * 5; if (x === 0) mctx.moveTo(x, y); else mctx.lineTo(x, y); }
    mctx.stroke();
    mctx.fillStyle = '#4ade80'; [[72, 66], [116, 54], [148, 72], [192, 58]].forEach(([bx, by]) => { mctx.beginPath(); mctx.arc(bx, by, 4, 0, Math.PI * 2); mctx.fill(); });
    mctx.fillStyle = '#e0f2fe'; mctx.font = 'bold 13px sans-serif'; mctx.fillText('DEPTH 18.4m', 10, 20);
    mctx.fillStyle = '#7dd3fc'; mctx.fillText('TABLE BAY', 172, 20);
    const mfdTex = new THREE.CanvasTexture(mfdCanvas);
    mfdTex.encoding = THREE.LinearEncoding;

    const gpsBezel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.05), new THREE.MeshStandardMaterial({ color: 0x0b1117, roughness: 0.35, metalness: 0.4 }));
    gpsBezel.position.set(-0.22, 0.96, -0.44); gpsBezel.rotation.x = -0.22;
    const gps = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 0.22), new THREE.MeshBasicMaterial({ map: mfdTex }));
    gps.position.set(0, 0, -0.027); gps.rotation.y = Math.PI;
    gpsBezel.add(gps);
    helm.add(gpsBezel);

    // Three circular analog marine gauges (RPM, Fuel, Trim) + toggle switch bank
    const gaugeRimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.20, metalness: 0.34, emissive: 0x25303d, emissiveIntensity: 0.14 });
    const gaugeFaceMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x0ea5e9, emissiveIntensity: 0.16, roughness: 0.3 });
    [-0.14, 0.0, 0.14].forEach(gx => {
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.025, 36), gaugeRimMat);
      rim.rotation.x = Math.PI / 2; rim.position.set(gx, 1.07, -0.39);
      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.028, 36), gaugeFaceMat);
      face.rotation.x = Math.PI / 2; face.position.set(gx, 1.07, -0.39);
      helm.add(rim, face);
    });
    for (let sw = 0; sw < 5; sw++) {
      const tog = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.036, 0.022), sw === 0 ? redAccent : gaugeRimMat);
      tog.position.set(-0.34 + sw * 0.048, 0.78, -0.48);
      helm.add(tog);
    }

    // Stainless grab rail curving over the console windshield
    const grabPts = [
      new THREE.Vector3(-cW * 0.46, 1.06, -0.18),
      new THREE.Vector3(-cW * 0.46, 1.48, 0.14),
      new THREE.Vector3(cW * 0.46, 1.48, 0.14),
      new THREE.Vector3(cW * 0.46, 1.06, -0.18)
    ];
    helm.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(grabPts), 60, 0.018, 20, false), chromeMat));

    // Console port-side access hatch door with dark recessed seam & chrome pull latch
    const hatchFrame = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.56, 0.54), dashMat);
    hatchFrame.position.set(-cW * 0.5 - 0.006, 0.44, 0.0);
    const hatchDoor = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.49, 0.47), hullWhite);
    hatchDoor.position.set(-cW * 0.5 - 0.010, 0.44, 0.0);
    const hatchLatch = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 0.044, 28), chromeMat);
    hatchLatch.rotation.z = Math.PI / 2; hatchLatch.position.set(-cW * 0.5 - 0.020, 0.44, -0.14);
    helm.add(hatchFrame, hatchDoor, hatchLatch);

    // Subtle glowing deck courtesy LEDs tucked cleanly beneath gunwale lip
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.82 });
    [-1, 1].forEach(side => {
      [-0.85, 0.55].forEach(lz => {
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.12), ledMat);
        led.position.set(side * (halfW * 0.88), deckY + 0.07, lz);
        g.add(led);
      });
    });

    // Four flush-mounted stainless gunwale rod holders with dark recessed bore
    const boreMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    [[-1, -0.95], [1, -0.95], [-1, 0.15], [1, 0.15]].forEach(([side, rz]) => {
      const rhGrp = new THREE.Group();
      const rh = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.026, 0.15, 28), chromeMat);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.016, 28), chromeMat);
      collar.position.y = 0.068;
      const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 24), boreMat);
      bore.position.y = 0.072;
      rhGrp.add(rh, collar, bore);
      rhGrp.position.set(side * (halfW * 0.89), deckY + 0.43, rz);
      rhGrp.rotation.z = -side * 0.22;
      rhGrp.rotation.x = -0.24;
      g.add(rhGrp);
    });

    // Coiled braided marine mooring rope on forward bow teak deck
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xd9cbb0, roughness: 0.90, metalness: 0.02 });
    const ropeGroup = new THREE.Group();
    ropeGroup.position.set(-0.34, deckY + 0.03, halfL * 0.58);
    for (let r = 0; r < 4; r++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.09 + r * 0.038, 0.017, 16, 44), ropeMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.y = r * 0.008;
      ropeGroup.add(coil);
    }
    g.add(ropeGroup);

    // Chrome 3-spoke steering wheel
    const wheel = new THREE.Group();
    wheel.position.set(0.22, 0.96, -0.56);
    wheel.rotation.x = 0.35;
    wheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 24, 64), chromeMat));
    for (let s = 0; s < 3; s++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 20), chromeMat);
      const a = (s / 3) * Math.PI * 2;
      sp.position.set(Math.sin(a) * 0.085, Math.cos(a) * 0.085, 0);
      sp.rotation.z = -a;
      wheel.add(sp);
    }
    helm.add(wheel);

    // Chrome throttle lever + red knob
    const thrShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 20), chromeMat);
    thrShaft.position.set(0.48, 1.09, -0.36); thrShaft.rotation.x = 0.28;
    const thrKnob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 24, 18), redAccent);
    thrKnob.position.set(0.48, 1.20, -0.32);
    helm.add(thrShaft, thrKnob);

    // Curved tinted windshield
    const ws = new THREE.Mesh(new THREE.BoxGeometry(tier === 0 ? 0.92 : 1.18, 0.42, 0.05), glassMat);
    ws.position.set(0, 1.25, 0.22); ws.rotation.x = -0.38;
    helm.add(ws);

    // Captain's leaning post / cushioned helm seat
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.44), cushionMat);
    seat.position.set(0, 0.72, -0.88);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.1), cushionMat);
    back.position.set(0, 0.98, -1.08);
    [-0.32, 0.32].forEach(sx => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 24), chromeMat);
      leg.position.set(sx, 0.36, -0.88); helm.add(leg);
    });
    helm.add(seat, back);
    g.add(helm);

    // Tier-specific Superstructures (T-Top Hardtop or Offshore Flybridge Cabin)
    if (tier === 1) {
      const tTop = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 2.35), hullStripeMat);
      tTop.position.set(0, deckY + 2.08, -0.25); tTop.castShadow = true;
      g.add(tTop);
      [[-0.64, 0.24], [0.64, 0.24], [-0.64, -0.86], [0.64, -0.86]].forEach(([px, pz]) => {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.08, 24), chromeMat);
        pipe.position.set(px, deckY + 1.04, pz); g.add(pipe);
      });
      // Rocket-launcher rod holders across back edge of T-top
      for (let r = -2; r <= 2; r++) {
        const rh = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.025, 0.3, 24), chromeMat);
        rh.position.set(r * 0.34, deckY + 2.22, -1.4); rh.rotation.x = -0.35;
        g.add(rh);
      }
      [-0.72, 0.72].forEach(lx => {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.09), darkRubber);
        pod.position.set(lx, deckY + 2.02, -1.42);
        const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.055), new THREE.MeshBasicMaterial({ color: 0xeef6ff }));
        lens.position.set(lx, deckY + 2.02, -1.468); lens.rotation.y = Math.PI;
        g.add(pod, lens);
      });
    } else if (tier === 2) {
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.38, 2.9), hullWhite);
      cabin.position.set(0, deckY + 0.69, -0.65); cabin.castShadow = true;
      g.add(cabin);
      const salonWin = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.56, 1.9), glassMat);
      salonWin.position.set(0, deckY + 0.96, -0.35); g.add(salonWin);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.48, 1.65), hullStripeMat);
      bridge.position.set(0, deckY + 1.62, -0.88); bridge.castShadow = true; g.add(bridge);
      const cDoor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.18, 0.06), hullWhite);
      cDoor.position.set(0, deckY + 0.62, -2.11);
      const cDoorWin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.08), glassMat);
      cDoorWin.position.set(0, deckY + 0.88, -2.11);
      const cDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.24, 0.04), darkRubber);
      cDoorFrame.position.set(0, deckY + 0.62, -2.105);
      g.add(cDoorFrame, cDoor, cDoorWin);
      [-0.52, 0.52].forEach(rx => {
        const cGrab = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.92, 14), chromeMat);
        cGrab.position.set(rx, deckY + 0.72, -2.16);
        g.add(cGrab);
      });
      [-0.78, 0.78].forEach(lx => {
        const pod = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.085, 0.09), darkRubber);
        pod.position.set(lx, deckY + 1.38, -2.12);
        const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.055), new THREE.MeshBasicMaterial({ color: 0xeef6ff }));
        lens.position.set(lx, deckY + 1.38, -2.168); lens.rotation.y = Math.PI;
        g.add(pod, lens);
      });
      // Radar Dome
      const radar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.16, 44), hullWhite);
      radar.position.set(0, deckY + 2.18, -0.88); g.add(radar);
      // Twin tapered offshore outriggers
      [-1.3, 1.3].forEach(side => {
        const out = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.06, 5.4, 24), chromeMat);
        out.position.set(side * 1.48, deckY + 2.6, -0.9);
        out.rotation.z = side > 0 ? -0.98 : 0.98; out.rotation.x = -0.28;
        g.add(out);
      });
    }

    // White stern anchor light mast
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, tier === 2 ? 2.6 : 1.45, 20), chromeMat);
    mast.position.set(0, deckY + (tier === 2 ? 2.1 : 1.35), -halfL + 0.25);
    g.add(mast);
    const mastGlow = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 16), new THREE.MeshBasicMaterial({ color: 0xfff8dc }));
    mastGlow.position.set(0, deckY + (tier === 2 ? 3.4 : 2.1), -halfL + 0.25);
    g.add(mastGlow);

    g.userData.propellers = propellers;
    g.userData.teakMat = teakMat;
    g.userData.hullWhite = hullWhite;
    g.userData.hullSideMat = hullSideMat;
    g.userData.transomMat = transomMat;
    g.userData.deckWaterMesh = deckWaterMesh;
    g.userData.deckWaterMat = deckWaterMat;
    g.userData.deckY = deckY;
    g.userData.halfL = halfL;
    g.userData.halfW = halfW;
    return g;
  }

  let boatMesh = createBoatMesh(state.equipped.boats);
  boatContainer.add(boatMesh);
  function rebuildBoat() {
    boatContainer.remove(boatMesh);
    boatMesh = createBoatMesh(state.equipped.boats);
    boatContainer.add(boatMesh);
    clampPlayerOnDeck();
  }

  function clampPlayerOnDeck() {
    const b = GEAR.boats[state.equipped.boats];
    const maxZ = b.length * 0.36;
    const minZ = -b.length * 0.35;
    state.walkZ = THREE.MathUtils.clamp(state.walkZ, minZ, maxZ);
    // Account for curved bow taper
    const normZ = Math.max(0, state.walkZ / (b.length * 0.42));
    const maxX = (b.width * 0.36) * (1.0 - normZ * 0.42);
    state.walkX = THREE.MathUtils.clamp(state.walkX, -maxX, maxX);
  }

  // --- High-Detail Textured Fishing Rod, Guides, Spinning Reel & Articulated Angler ---
  const rodPivot = new THREE.Group();
  rodPivot.position.set(0.55, 1.55, 0.4);
  boatContainer.add(rodPivot);

  const ROD_SEGS = 14;
  const rodBlankMat = new THREE.MeshStandardMaterial({
    map: TEX.rodCarbon,
    color: 0xffffff,
    roughness: 0.34,
    metalness: 0.22
  });
  const corkMat = new THREE.MeshStandardMaterial({ map: TEX.rodCork, roughness: 0.88, metalness: 0.02 });
  const reelSeatMat = new THREE.MeshStandardMaterial({ color: 0x262c34, roughness: 0.38, metalness: 0.32 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xe6be4c, roughness: 0.26, metalness: 0.45 });
  const guideMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.25, metalness: 0.45 });

  // Natural cork butt grip + black anodized reel seat + gold locking rings + cork foregrip
  const buttGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.38, 36), corkMat);
  buttGrip.rotation.x = Math.PI / 2; buttGrip.position.z = 0.05;
  const buttCap = new THREE.Mesh(new THREE.SphereGeometry(0.039, 28, 22), goldTrimMat);
  buttCap.position.z = -0.14;
  const reelSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.18, 36), reelSeatMat);
  reelSeat.rotation.x = Math.PI / 2; reelSeat.position.z = 0.32;
  const lockRing1 = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.025, 36), goldTrimMat);
  lockRing1.rotation.x = Math.PI / 2; lockRing1.position.z = 0.23;
  const lockRing2 = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.025, 36), goldTrimMat);
  lockRing2.rotation.x = Math.PI / 2; lockRing2.position.z = 0.41;
  const foreGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.033, 0.24, 36), corkMat);
  foreGrip.rotation.x = Math.PI / 2; foreGrip.position.z = 0.54;
  rodPivot.add(buttGrip, buttCap, reelSeat, lockRing1, lockRing2, foreGrip);

  // Detailed Spinning Reel (housing, gold spool, bail rotor, rotating crank handle!)
  const reelGroup = new THREE.Group();
  reelGroup.position.set(0, -0.095, 0.34);
  const reelStem = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.08, 0.045), reelSeatMat);
  reelStem.position.y = 0.055;
  const reelBody = new THREE.Mesh(new THREE.SphereGeometry(0.068, 40, 32), reelSeatMat);
  reelBody.scale.set(0.85, 0.92, 1.15);
  const reelSpool = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.082, 44), goldTrimMat);
  reelSpool.rotation.x = Math.PI / 2; reelSpool.position.z = 0.07;
  const reelBail = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.008, 20, 48, Math.PI * 1.15), guideMat);
  reelBail.position.set(0, 0, 0.075);
  const crankPivot = new THREE.Group();
  crankPivot.position.set(-0.062, -0.008, 0.0);
  const crankArm = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.095, 0.018), guideMat);
  crankArm.position.y = 0.048;
  const crankKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.055, 24), corkMat);
  crankKnob.rotation.z = Math.PI / 2; crankKnob.position.set(-0.028, 0.092, 0);
  crankPivot.add(crankArm, crankKnob);
  reelGroup.add(reelStem, reelBody, reelSpool, reelBail, crankPivot);
  rodPivot.add(reelGroup);

  // Reusable guide rings along the bending carbon blank
  const guideRings = [];
  for (let i = 0; i < 6; i++) {
    const r = 0.042 - i * 0.0055;
    const gr = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0055, 16, 32), guideMat);
    rodPivot.add(gr);
    guideRings.push(gr);
  }

  const rodTipWorld = new THREE.Vector3();
  const guidePtsLocal = [];
  let rodLineMesh = null;

  function updateRodVisual(flex) {
    const rCol = GEAR.rods[state.equipped.rods].color;
    // Blend subtle tier tint over real woven carbon fiber
    rodBlankMat.color.setHex(rCol).lerp(new THREE.Color(0xffffff), 0.75);
    const pts = [];
    for (let i = 0; i <= ROD_SEGS; i++) {
      const t = i / ROD_SEGS;
      const z = 0.62 + t * 2.85;
      const bend = Math.pow(t, 2.15) * flex * 1.55;
      const y = 0.02 + Math.sin(t * 0.42) * 1.05 - bend;
      pts.push(new THREE.Vector3(0, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    if (rodLineMesh) { rodLineMesh.geometry.dispose(); rodPivot.remove(rodLineMesh); }
    // Tapered high-res tube for realistic carbon rod silhouette
    rodLineMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.017, 20, false), rodBlankMat);
    rodPivot.add(rodLineMesh);

    // Position ceramic guide rings smoothly along the curved blank
    guidePtsLocal.length = 0;
    for (let i = 0; i < guideRings.length; i++) {
      const gt = 0.16 + (i / (guideRings.length - 1)) * 0.82;
      const gp = curve.getPoint(gt);
      guideRings[i].position.set(gp.x, gp.y - 0.036, gp.z);
      guidePtsLocal.push(gp);
    }

    rodTipWorld.copy(pts[pts.length - 1]);
    rodPivot.localToWorld(rodTipWorld);
  }
  updateRodVisual(0);

  // --- High-Poly Articulated Animated Angler Character ---
  function makeFace(skinHex, hairHex) {
    const g = new THREE.Group(), sm = THREE.MathUtils.smoothstep;
    const bump = (v, w) => Math.exp(-(v * v) / (w * w));
    const geo = new THREE.SphereGeometry(1, 144, 112), p = geo.attributes.position, cols = [];
    const skin = new THREE.Color(skinHex), hair = new THREE.Color(hairHex), lip = new THREE.Color(0x9a524a), red = new THREE.Color(0xb8604c);
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const f = sm(z, 0, 0.55), ax = Math.abs(x), t = THREE.MathUtils.clamp((0.15 - y) / 0.4, 0, 1);
      const lips = bump(x, 0.22) * (bump(y + 0.47, 0.035) + bump(y + 0.57, 0.04)) * f;
      const nose = bump(x, 0.08 + 0.06 * t) * (y > -0.24 ? (0.06 + 0.2 * t) * sm(0.3 - y, 0, 0.2) : 0.26 * bump(y + 0.24, 0.06));
      const dz = f * (nose + 0.09 * bump(x, 0.3) * bump(y + 0.8, 0.17) + 0.07 * bump(y - 0.23, 0.09) * bump(ax - 0.3, 0.3)
        - 0.14 * bump(ax - 0.36, 0.15) * bump(y - 0.07, 0.1) + 0.04 * bump(ax - 0.55, 0.2) * bump(y + 0.12, 0.15)
        + 0.045 * lips - 0.05 * bump(x, 0.24) * bump(y + 0.52, 0.018));
      p.setXYZ(i, x * (1 - 0.26 * sm(-y, 0.2, 0.95)) * 0.118, y * 0.145, (z + dz) * 0.128);
      const c = skin.clone().lerp(red, f * 0.35 * (bump(ax - 0.5, 0.2) * bump(y + 0.2, 0.18) + bump(x, 0.12) * bump(y + 0.22, 0.1)));
      const grain = Math.abs(Math.sin(i * 91.7));
      c.lerp(hair, sm(-y, 0.3, 0.55) * sm(z, -0.2, 0.3) * (0.35 + 0.5 * grain));
      c.lerp(hair, f * bump(y - 0.26, 0.045) * bump(ax - 0.36, 0.17) * 0.95);
      c.lerp(lip, Math.min(1, lips));
      cols.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    geo.computeVertexNormals();
    const head = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.58 }));
    head.castShadow = true; g.add(head);
    const ball = (r, col, x, y, z, rough, arc) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20, 0, Math.PI * 2, 0, arc || Math.PI), new THREE.MeshStandardMaterial({ color: col, roughness: rough }));
      m.position.set(x, y, z); g.add(m); return m;
    };
    [-1, 1].forEach(e => {
      ball(0.0145, 0xd9d4cc, e * 0.042, 0.01, 0.093, 0.2);
      ball(0.0068, 0x3b2616, e * 0.042, 0.01, 0.103, 0.05);
      ball(0.0158, skinHex, e * 0.042, 0.01, 0.093, 0.6, Math.PI * 0.36).rotation.x = 0.35;
      ball(0.022, skinHex, e * 0.113, 0.0, -0.005, 0.6).scale.set(0.45, 1.25, 0.85);
    });
    return g;
  }

  function createAnglerMesh() {
    const root = new THREE.Group();

    const jacketMat = new THREE.MeshStandardMaterial({ map: TEX.anglerJacket, color: 0xd6e6ee, roughness: 0.56, metalness: 0.12 });
    const vestMat = new THREE.MeshStandardMaterial({ map: TEX.anglerJacket, color: 0xe6901c, roughness: 0.60, metalness: 0.08 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x26323e, roughness: 0.78 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd8a882, roughness: 0.56 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x171a1d, roughness: 0.65 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x132a3e, roughness: 0.72 });
    const shadesMat = new THREE.MeshStandardMaterial({ color: 0x18222d, roughness: 0.18, metalness: 0.35 });

    function loft(rings, mat, fold, quilt) {
      const seg = 72, sub = 10, pos = [], idx = [];
      const spline = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      const n = rings.length, rows = (n - 1) * sub + 1;
      for (let i = 0; i < rows; i++) {
        const k = Math.min(n - 2, Math.floor(i / sub)), t = i / sub - k;
        const q = [0, 1, 2].map(c => spline(rings[Math.max(0, k - 1)][c], rings[k][c], rings[k + 1][c], rings[Math.min(n - 1, k + 2)][c], t));
        for (let j = 0; j < seg; j++) {
          const a = j / seg * Math.PI * 2;
          let m = 1 + (fold || 0) * Math.sin(q[0] * 95 + 2.5 * Math.sin(a * 3)) * Math.sin(a * 2 + q[0] * 21);
          if (quilt) m *= 0.965 + 0.05 * Math.pow(Math.abs(Math.sin(q[0] * 34)), 0.35) - 0.03 * Math.exp(-Math.pow(Math.cos(a - Math.PI / 2) * 14, 2));
          pos.push(Math.cos(a) * Math.max(0.001, q[1]) * m, q[0], Math.sin(a) * Math.max(0.001, q[2]) * m);
        }
      }
      for (let i = 0; i < rows - 1; i++) for (let j = 0; j < seg; j++) {
        const a = i * seg + j, b = a + seg, c = i * seg + (j + 1) % seg, d = c + seg;
        idx.push(a, b, c, b, d, c);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const mesh = new THREE.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true;
      return mesh;
    }
    function limb(rTop, rBot, len, mat) {
      const grp = new THREE.Group();
      const ring = (y, r) => [y, r, r];
      grp.add(loft([ring(-len - rBot * 0.9, 0), ring(-len - rBot * 0.5, rBot * 0.8), ring(-len, rBot), ring(-len * 0.68, (rTop + rBot) * 0.48),
        ring(-len * 0.3, rTop * 1.14), ring(0, rTop), ring(rTop * 0.55, rTop * 0.82), ring(rTop * 0.9, 0)], mat, mat.roughness > 0.6 ? 0.016 : 0));
      return grp;
    }

    // Legs (planted cleanly on deckY)
    const legL = limb(0.085, 0.068, 0.44, pantsMat); legL.position.set(0.14, 0.86, 0);
    const shinL = limb(0.066, 0.056, 0.42, pantsMat); shinL.position.y = -0.44;
    const soleMat = new THREE.MeshStandardMaterial({ color: 0x0d1014, roughness: 0.92 });
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0x1f2a36, roughness: 0.78 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x5c4636, roughness: 0.88 });

    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.08, 0.25), bootMat); bootL.position.set(0, -0.415, 0.06); bootL.castShadow = true;
    const soleL = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.025, 0.265), soleMat); soleL.position.set(0, -0.46, 0.06);
    shinL.add(bootL, soleL); legL.add(shinL);

    const legR = limb(0.085, 0.068, 0.44, pantsMat); legR.position.set(-0.14, 0.86, 0);
    const shinR = limb(0.066, 0.056, 0.42, pantsMat); shinR.position.y = -0.44;
    const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.08, 0.25), bootMat); bootR.position.set(0, -0.415, 0.06); bootR.castShadow = true;
    const soleR = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.025, 0.265), soleMat); soleR.position.set(0, -0.46, 0.06);
    shinR.add(bootR, soleR); legR.add(shinR);
    root.add(legL, legR);

    // Torso Pivot (damped spring lean & twist during fish fights!)
    const torsoPivot = new THREE.Group();
    torsoPivot.position.set(0, 0.88, 0);
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.192, 0.178, 0.18, 40, 4), pantsMat);
    hips.position.y = 0.05; hips.castShadow = true;
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.198, 0.198, 0.045, 40), strapMat);
    belt.position.y = 0.135;
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.224, 0.182, 0.48, 48, 10), jacketMat);
    chest.position.y = 0.36; chest.castShadow = true; chest.receiveShadow = true;
    const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.236, 0.198, 0.34, 48, 8), vestMat);
    vest.position.y = 0.36; vest.castShadow = true; vest.receiveShadow = true;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.046, 22, 52), jacketMat);
    collar.rotation.x = Math.PI / 2; collar.position.y = 0.61;
    // Life-jacket chest buckle straps
    [0.27, 0.40].forEach(sy => {
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.214 + (sy - 0.27) * 0.12, 0.014, 16, 48), strapMat);
      strap.rotation.x = Math.PI / 2; strap.position.y = sy; strap.scale.set(0.93, 0.8, 1);
      torsoPivot.add(strap);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.038, 0.032), strapMat);
      buckle.position.set(0, sy, 0.183);
      torsoPivot.add(buckle);
    });
    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.21, 40, 32), jacketMat);
    shoulders.scale.set(1.24, 0.56, 0.80); shoulders.position.y = 0.58; shoulders.castShadow = true;
    const jacket = loft([[0.08, 0.172, 0.135], [0.2, 0.168, 0.128], [0.34, 0.195, 0.148], [0.47, 0.232, 0.162], [0.56, 0.258, 0.138], [0.615, 0.2, 0.108], [0.655, 0.085, 0.075], [0.675, 0, 0]], jacketMat, 0.035);
    const seat = loft([[-0.08, 0, 0], [-0.05, 0.1, 0.08], [0.01, 0.162, 0.118], [0.09, 0.176, 0.132], [0.14, 0.178, 0.134]], pantsMat, 0.025);
    const jacketVest = loft([[0.19, 0.172, 0.135], [0.22, 0.188, 0.152], [0.36, 0.212, 0.172], [0.47, 0.232, 0.182], [0.535, 0.215, 0.158], [0.55, 0.19, 0.13]], vestMat, 0, true);
    belt.scale.set(0.93, 1, 0.72);
    torsoPivot.add(seat, belt, jacket, jacketVest, collar);
    collar.scale.set(0.72, 0.62, 0.9);

    // Sculpted Head, Ears, Nose, Beard/Stubble, Sunglasses & Baseball Cap
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.68, 0);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.074, 0.1, 32), skinMat);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.135, 48, 36), skinMat);
    skull.scale.set(0.92, 1.08, 0.98); skull.position.y = 0.13; skull.castShadow = true; skull.receiveShadow = true;
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.112, 32, 24), beardMat);
    jaw.scale.set(0.92, 0.62, 0.90); jaw.position.set(0, 0.075, 0.025);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.055, 20), skinMat);
    nose.rotation.x = Math.PI * 0.48; nose.position.set(0, 0.125, 0.145);
    [-1, 1].forEach(side => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.028, 20, 16), skinMat);
      ear.scale.set(0.55, 1.1, 0.7); ear.position.set(side * 0.124, 0.13, -0.01);
      headPivot.add(ear);
    });
    const shades = new THREE.Mesh(new THREE.BoxGeometry(0.195, 0.048, 0.085), shadesMat);
    shades.position.set(0, 0.155, 0.11);
    const capCrown = new THREE.Mesh(new THREE.SphereGeometry(0.144, 44, 28, 0, Math.PI * 2, 0, Math.PI * 0.56), capMat);
    capCrown.position.y = 0.155; capCrown.castShadow = true;
    const capBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.132, 0.02, 40), capMat);
    capBrim.scale.set(1.06, 1, 1.38); capBrim.position.set(0, 0.212, 0.125); capBrim.rotation.x = 0.12;
    headPivot.add(neck, shades, capCrown, capBrim);
    const face = makeFace(0xd8a882, 0x5c4636); face.position.y = 0.14; headPivot.add(face); shades.visible = false;
    capCrown.position.y = 0.2; capCrown.scale.set(0.92, 0.76, 0.98);
    torsoPivot.add(headPivot);

    // Articulated Left Arm with sleeve cuff & fingerless glove (grips foregrip)
    const armL = limb(0.064, 0.054, 0.28, jacketMat); armL.position.set(0.245, 0.56, 0.04);
    const foreL = limb(0.052, 0.044, 0.26, skinMat); foreL.position.y = -0.28;
    const cuffL = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.055, 0.05, 28), jacketMat); cuffL.position.y = -0.02;
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.050, 28, 22), gloveMat); handL.position.y = -0.26;
    handL.scale.set(0.85, 1.12, 0.68); foreL.add(cuffL, handL); armL.add(foreL);

    // Articulated Right Arm with sleeve cuff & fingerless glove (cranks reel!)
    const armR = limb(0.064, 0.054, 0.28, jacketMat); armR.position.set(-0.245, 0.56, 0.04);
    const foreR = limb(0.052, 0.044, 0.26, skinMat); foreR.position.y = -0.28;

    const cuffR = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.055, 0.05, 28), jacketMat); cuffR.position.y = -0.02;
    const handR = new THREE.Mesh(new THREE.SphereGeometry(0.050, 28, 22), gloveMat); handR.position.y = -0.26;
    foreR.add(cuffR, handR); armR.add(foreR);

    torsoPivot.add(armL, armR);
    root.add(torsoPivot);

    root.userData = {
      torsoPivot, headPivot, legL, shinL, legR, shinR, armL, foreL, armR, foreR,
      crankAngle: 0,
      leanSpring: 0, leanVel: 0,
      yawSpring: 0, yawVel: 0,
      kneeSpring: 0, kneeVel: 0,
      hipDropSpring: 0,
      pumpPhase: 0,
      castFollow: 0,
      jacketMat, vestMat
    };
    return root;
  }

  const anglerMesh = createAnglerMesh();
  boatContainer.add(anglerMesh);

  // --- Fishing Line ---
  const LINE_PTS = 24;
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(LINE_PTS * 3), 3));
  const fishingLine = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xe6f7ff, transparent: true, opacity: 0.82 }));
  fishingLine.frustumCulled = false;
  scene.add(fishingLine);
  let lineSprayTimer = 0;
  function updateFishingLine(show, slackAmt) {
    fishingLine.visible = show;
    if (!show) return;
    const arr = lineGeo.attributes.position.array;
    const windBow = Math.min(2.4, slackAmt * 0.55) * (0.28 + state.weather.windKmh * 0.032);
    const vibAmp = (state.phase === 'fighting' && state.tension > 0.42) ? (state.tension - 0.35) * 0.055 : 0.0;
    const tNow = performance.now() * 0.001;
    for (let i = 0; i < LINE_PTS; i++) {
      const t = i / (LINE_PTS - 1);
      const belly = Math.sin(t * Math.PI);
      const vib = vibAmp > 0 ? Math.sin(t * 6.0 + tNow * 17.0) * belly * vibAmp * 0.35 : 0.0;
      arr[i * 3] = rodTipWorld.x + (state.lurePos.x - rodTipWorld.x) * t + windToX * belly * windBow + vib;
      arr[i * 3 + 1] = rodTipWorld.y + (state.lurePos.y - rodTipWorld.y) * t - belly * slackAmt;
      arr[i * 3 + 2] = rodTipWorld.z + (state.lurePos.z - rodTipWorld.z) * t + windToZ * belly * windBow;
    }
    lineGeo.attributes.position.needsUpdate = true;
    // Taut line slicing through water sheds fine glistening droplets!
    if (state.phase === 'fighting' && state.tension > 0.35 && typeof emitInstSpray === 'function') {
      lineSprayTimer += 0.016;
      if (lineSprayTimer > 0.085) {
        lineSprayTimer = 0;
        const entryT = 0.72 + Math.random() * 0.2;
        const ex = rodTipWorld.x + (state.lurePos.x - rodTipWorld.x) * entryT;
        const ez = rodTipWorld.z + (state.lurePos.z - rodTipWorld.z) * entryT;
        const wy = getWaveHeight(ex, ez, elapsedTime);
        emitInstSpray(ex, wy + 0.05, ez, (Math.random() - 0.5) * 2.2, 1.8 + Math.random() * 1.9, (Math.random() - 0.5) * 2.2, 0.36 + Math.random() * 0.22, 0.055 + Math.random() * 0.045, 1.0);
      }
    }
  }

  // --- Lure / Bobber ---
  const lureGroup = new THREE.Group();
  lureGroup.add(
    new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.25 })),
    new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 })),
    (() => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 6), new THREE.MeshStandardMaterial({ color: 0xfacc15 })); s.position.y = 0.18; return s; })()
  );
  lureGroup.visible = false;
  scene.add(lureGroup);

  // --- BioShock-Style Shader Ripples + Feathered Sea-Spray Sprite System (NO 90s spheres or flat rings!) ---
  const ripples = [], splashes = [], mists = [], wakeFoam = [];
  let rippleWriteIdx = 0;

  // Generate soft feathered organic spray droplet/mist sprite texture once on offscreen canvas
  const sprayTex = (() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0.0, 'rgba(255,255,255,0.92)');
    g.addColorStop(0.32, 'rgba(232,248,255,0.58)');
    g.addColorStop(0.68, 'rgba(205,236,248,0.18)');
    g.addColorStop(1.0, 'rgba(200,235,248,0.0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    // Add organic speckled micro-droplet breakup so spray looks lacy & real
    for (let i = 0; i < 42; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = 10 + Math.random() * 44;
      ctx.fillStyle = `rgba(255,255,255,${(0.18 + Math.random() * 0.35).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(64 + Math.cos(ang) * rad, 64 + Math.sin(ang) * rad, 1.5 + Math.random() * 4.5, 0, Math.PI * 2); ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  })();

  const sprayMatBase = new THREE.SpriteMaterial({ map: sprayTex, color: 0xf4fbff, transparent: true, opacity: 0.72, depthWrite: false });
  const wakeGeo = new THREE.PlaneGeometry(1.0, 1.0); wakeGeo.rotateX(-Math.PI / 2);

  // Inject dispersive impact crater + wave packet straight into Ocean GLSL Shader
  function spawnRipple(x, z, scaleMax = 3.2) {
    (state.drops || (state.drops = [])).push([x, z, scaleMax]);
    const uArr = oceanMat.uniforms.uRipples.value;
    uArr[rippleWriteIdx].set(x, z, elapsedTime, Math.min(1.8, scaleMax * 0.28));
    rippleWriteIdx = (rippleWriteIdx + 1) % 10;
  }

  // --- 3D Sculpted Liquid Splash Crown Mesh (for casting impacts, strikes & fish breaches!) ---
  const splashCrowns = [];
  const crownGeoBase = (() => {
    const g = new THREE.CylinderGeometry(1.12, 0.62, 1.0, 28, 5, true);
    g.translate(0, 0.5, 0);
    const gp = g.attributes.position;
    for (let i = 0; i < gp.count; i++) {
      const y = gp.getY(i);
      const ang = Math.atan2(gp.getZ(i), gp.getX(i));
      const spike = 0.72 + 0.34 * Math.sin(ang * 9.0) + 0.18 * Math.sin(ang * 17.0 + 1.2);
      const radScale = 1.0 + y * y * 0.36 * (0.85 + 0.25 * Math.sin(ang * 9.0));
      gp.setXYZ(i, gp.getX(i) * radScale, y * (y > 0.4 ? spike : 1.0), gp.getZ(i) * radScale);
    }
    g.computeVertexNormals();
    return g;
  })();

  // --- GPU-Instanced Spray & Velocity-Stretched Droplet System (640 particles in 1 draw call!) ---
  const MAX_INST_SPRAY = 640;
  let instSprayCursor = 0;
  const instSprayGeo = new THREE.InstancedBufferGeometry();
  {
    const q = new THREE.PlaneGeometry(1, 1);
    instSprayGeo.index = q.index;
    instSprayGeo.attributes.position = q.attributes.position;
    instSprayGeo.attributes.uv = q.attributes.uv;
    instSprayGeo.instanceCount = MAX_INST_SPRAY;
    instSprayGeo.setAttribute('aStartPos', new THREE.InstancedBufferAttribute(new Float32Array(MAX_INST_SPRAY * 3), 3));
    instSprayGeo.setAttribute('aVel', new THREE.InstancedBufferAttribute(new Float32Array(MAX_INST_SPRAY * 3), 3));
    // aParams = (startTime, life, startScale, mode [0=eroded mist, 1=velocity-stretched droplet])
    const params = new Float32Array(MAX_INST_SPRAY * 4);
    for (let i = 0; i < MAX_INST_SPRAY; i++) params[i * 4] = -999.0;
    instSprayGeo.setAttribute('aParams', new THREE.InstancedBufferAttribute(params, 4));
  }
  const instSprayMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uWindDir: { value: new THREE.Vector2(0.57, -0.82) },
      uWindMs: { value: 4.2 },
      uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() },
      uSunColor: { value: new THREE.Color(0xfff4de) }
    },
    vertexShader: `
      attribute vec3 aStartPos;
      attribute vec3 aVel;
      attribute vec4 aParams;
      uniform float uTime, uWindMs;
      uniform vec2 uWindDir;
      varying vec2 vUv;
      varying float vAgeN;
      varying float vMode;
      varying vec3 vWorldPos;
      varying float vSpeed;
      void main() {
        vUv = uv;
        float startTime = aParams.x;
        float life = max(0.05, aParams.y);
        float startScale = aParams.z;
        float mode = aParams.w;
        float age = uTime - startTime;
        float ageN = age / life;
        vAgeN = ageN;
        vMode = mode;
        if (age < 0.0 || ageN > 1.0) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          vWorldPos = vec3(0.0);
          vSpeed = 0.0;
          return;
        }
        float grav = mode > 0.5 ? 14.5 : 2.1;
        float windDrag = mode > 0.5 ? 0.65 : 1.05;
        vec3 windAcc = vec3(uWindDir.x, 0.0, uWindDir.y) * uWindMs * windDrag;
        vec3 posW = aStartPos + aVel * age + 0.5 * (windAcc + vec3(0.0, -grav, 0.0)) * age * age;
        vec3 velW = aVel + (windAcc + vec3(0.0, -grav, 0.0)) * age;
        float spd = length(velW);
        vSpeed = spd;
        vWorldPos = posW;

        vec3 toCam = normalize(cameraPosition - posW);
        vec3 refUp = abs(toCam.y) > 0.96 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 right = normalize(cross(refUp, toCam));
        vec3 up = normalize(cross(toCam, right));

        if (mode > 0.5) {
          // Velocity-aligned droplet streak! Elongates along travel direction, rounder at apex
          vec3 vProj = velW - toCam * dot(velW, toCam);
          float vpLen = length(vProj);
          if (vpLen > 0.08) {
            up = vProj / vpLen;
            right = normalize(cross(up, toCam));
          }
          float stretch = 1.0 + clamp(spd * 0.28, 0.0, 3.6);
          float w = startScale * (1.0 - ageN * 0.35);
          float h = w * stretch;
          posW += right * (position.x * w) + up * (position.y * h);
        } else {
          // Expanding wind-sheared mist / spindrift card
          float sc = startScale * (1.0 + ageN * 1.15);
          posW += right * (position.x * sc * 1.25) + up * (position.y * sc * 0.78);
        }
        gl_Position = projectionMatrix * viewMatrix * vec4(posW, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir, uSunColor;
      varying vec2 vUv;
      varying float vAgeN;
      varying float vMode;
      varying vec3 vWorldPos;
      varying float vSpeed;
      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.12);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                   mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 uv = vUv - 0.5;
        float dist = length(uv) * 2.0;
        if (dist >= 0.98) discard;
        vec3 V = normalize(cameraPosition - vWorldPos);
        float sunElev = clamp(normalize(uSunDir).y * 2.2, 0.12, 1.0);
        float backLight = pow(max(0.0, dot(V, -normalize(uSunDir))), 2.8) * sunElev;
        vec3 baseCol = mix(vec3(0.55, 0.66, 0.74), vec3(0.86, 0.93, 0.97), sunElev);
        vec3 col = mix(baseCol, min(uSunColor, vec3(1.0)), 0.22 + backLight * 0.42);
        float fadeIn = smoothstep(0.0, 0.12, vAgeN);
        float fadeOut = 1.0 - vAgeN * vAgeN;

        if (vMode > 0.5) {
          float oval = length(vec2(uv.x * 2.55, uv.y * 2.05));
          float edgeMask = smoothstep(0.96, 0.22, oval);
          float alpha = edgeMask * fadeIn * (1.0 - vAgeN) * (0.68 + backLight * 0.20);
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col, alpha);
        } else {
          // Dual-scale noise erosion multiplied by a strict radial vignette so quad borders NEVER show!
          float n1 = vnoise(vUv * 4.5 + vec2(uTime * 0.35, -vAgeN * 1.4));
          float n2 = vnoise(vUv * 10.5 - vec2(uTime * 0.28, vAgeN * 2.2));
          float nMix = n1 * 0.62 + n2 * 0.38;
          float vignette = smoothstep(0.95, 0.28, dist);
          float erode = smoothstep(vAgeN * 0.68 + 0.12, vAgeN * 0.68 + 0.52, vignette * 0.78 + nMix * 0.42);
          float alpha = vignette * erode * fadeIn * fadeOut * 0.36;
          if (alpha < 0.015) discard;
          gl_FragColor = vec4(col, alpha);
        }
      }
    `
  });
  const instSprayMesh = new THREE.Mesh(instSprayGeo, instSprayMat);
  instSprayMesh.frustumCulled = false;
  instSprayMesh.renderOrder = 14;
  scene.add(instSprayMesh);

  function emitInstSpray(x, y, z, vx, vy, vz, life, scale, mode) {
    const idx = instSprayCursor;
    instSprayCursor = (instSprayCursor + 1) % MAX_INST_SPRAY;
    const pA = instSprayGeo.attributes.aStartPos;
    const vA = instSprayGeo.attributes.aVel;
    const pr = instSprayGeo.attributes.aParams;
    pA.setXYZ(idx, x, y, z);
    vA.setXYZ(idx, vx, vy, vz);
    pr.setXYZW(idx, elapsedTime, life, scale, mode);
    pA.needsUpdate = true;
    vA.needsUpdate = true;
    pr.needsUpdate = true;
  }

  // Dedicated Worthington jet geometry (tall slender central rebound plume)
  const worthingtonGeo = (() => {
    const g = new THREE.CylinderGeometry(0.06, 0.34, 1.0, 20, 10, true);
    g.translate(0, 0.5, 0);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const ang = Math.atan2(pos.getZ(i), pos.getX(i));
      const pinch = 1.0 - y * 0.38 + Math.sin(ang * 5.0 + y * 6.0) * 0.14 * y;
      pos.setX(i, pos.getX(i) * pinch);
      pos.setZ(i, pos.getZ(i) * pinch);
    }
    g.computeVertexNormals();
    return g;
  })();

  // Dual-scale noise-eroded, sunlit-backlit shader for 3D splash crowns & Worthington jets
  function createCrownSplashMat(isJet = false) {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uIsJet: { value: isJet ? 1.0 : 0.0 },
        uSunDir: { value: sunLight.position.clone().normalize() },
        uSunColor: { value: new THREE.Color(0xfff4de) }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNorm = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uProgress, uTime, uIsJet;
        uniform vec3 uSunDir, uSunColor;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 41.7);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                     mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        void main() {
          // Scroll stretched vertical noise upward as water tears into ligaments & droplets!
          vec2 st1 = vec2(vUv.x * 14.0, vUv.y * 3.8 - uProgress * 2.2 - uTime * 0.45);
          vec2 st2 = vec2(vUv.x * 28.0, vUv.y * 7.5 - uProgress * 3.4);
          float n = vnoise(st1) * 0.62 + vnoise(st2) * 0.38;
          // Scalloped finger breakup along top rim
          float rimMask = smoothstep(1.0, 0.35, vUv.y + (n - 0.5) * 0.48);
          float baseFade = smoothstep(0.0, 0.14, vUv.y);
          float erodeThresh = uProgress * (uIsJet > 0.5 ? 0.92 : 0.86);
          float sheet = smoothstep(erodeThresh, erodeThresh + 0.34, n * 0.95 + (1.0 - vUv.y) * 0.32);
          float alpha = sheet * rimMask * baseFade * (1.0 - uProgress * uProgress) * (uIsJet > 0.5 ? 0.82 : 0.88);
          if (alpha < 0.02) discard;

          vec3 V = normalize(cameraPosition - vWorldPos);
          float fres = pow(max(0.0, 1.0 - abs(dot(normalize(vWorldNorm), V))), 2.2);
          float backLight = pow(max(0.0, dot(V, -normalize(uSunDir))), 2.4);
          vec3 waterCol = mix(vec3(0.68, 0.88, 0.96), vec3(0.96, 0.99, 1.0), smoothstep(0.28, 0.82, n + vUv.y * 0.25));
          vec3 col = mix(waterCol, uSunColor * 1.18, fres * 0.42 + backLight * 0.52);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
  }

  function spawnSplashCrown(x, y, z, radius = 0.85, height = 1.25) {
    // 1. Primary scalloped crown cone with dual-scale noise erosion
    const mat = createCrownSplashMat(false);
    const m = new THREE.Mesh(crownGeoBase, mat);
    m.position.set(x, y - 0.06, z);
    m.rotation.y = Math.random() * Math.PI * 2;
    m.scale.set(radius * 0.45, 0.18, radius * 0.45);
    m.userData = { age: 0, life: 0.62, targetR: radius * 1.18, targetH: height, isShaderCrown: true };
    scene.add(m);
    splashCrowns.push(m);

    // 2. Delayed central Worthington jet (authentic rebound column!)
    const jetMat = createCrownSplashMat(true);
    const jet = new THREE.Mesh(worthingtonGeo, jetMat);
    jet.position.set(x, y - 0.08, z);
    jet.rotation.y = Math.random() * Math.PI * 2;
    jet.scale.set(radius * 0.34, 0.01, radius * 0.34);
    jet.userData = { age: -0.10, life: 0.64, targetR: radius * 0.38, targetH: height * 1.28, isShaderCrown: true };
    scene.add(jet);
    splashCrowns.push(jet);
  }

  function spawnMist(x, y, z, count = 4, spread = 1.6) {
    for (let i = 0; i < count; i++) {
      const sp = new THREE.Sprite(sprayMatBase.clone());
      sp.position.set(x + (Math.random() - 0.5) * spread, y + 0.18, z + (Math.random() - 0.5) * spread);
      sp.material.opacity = 0.36 + Math.random() * 0.22;
      const sc = 0.85 + Math.random() * 1.1;
      sp.scale.set(sc, sc * 0.85, 1);
      sp.userData = { vx: (Math.random() - 0.5) * 1.6, vy: 1.2 + Math.random() * 2.1, vz: (Math.random() - 0.5) * 1.6, age: 0, life: 0.75 + Math.random() * 0.55, startScale: sc, startOp: sp.material.opacity };
      scene.add(sp); mists.push(sp);
    }
  }

  // Feathered translucent spray plumes replacing hard solid spheres
  const dropGeo = new THREE.SphereGeometry(0.08, 6, 5); // kept minimal only for compatibility fallback
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.0 });
  // Glistening ballistic droplet burst for crisp high-speed sea spray arcs
  const sprayDropGeo = new THREE.SphereGeometry(0.048, 6, 5);
  const sprayDropMat = new THREE.MeshBasicMaterial({ color: 0xf0fbff, transparent: true, opacity: 0.88, depthWrite: false });
  function spawnDirectionalSpray(x, y, z, dirX, dirZ, count = 10, force = 6.2) {
    const dLen = Math.hypot(dirX, dirZ);
    const nx = dLen > 0.01 ? dirX / dLen : 0;
    const nz = dLen > 0.01 ? dirZ / dLen : 1;
    const burst = Math.min(28, Math.max(1, count * 2));
    for (let i = 0; i < burst; i++) {
      const spread = (Math.random() - 0.5) * 1.2;
      const sx = nx * Math.cos(spread) - nz * Math.sin(spread);
      const sz = nx * Math.sin(spread) + nz * Math.cos(spread);
      const spd = (0.45 + Math.random() * 0.9) * force;
      emitInstSpray(
        x + (Math.random() - 0.5) * 0.28,
        y + 0.08,
        z + (Math.random() - 0.5) * 0.28,
        sx * spd * 0.72 + (Math.random() - 0.5) * 1.1,
        spd * (0.58 + Math.random() * 0.62),
        sz * spd * 0.72 + (Math.random() - 0.5) * 1.1,
        0.48 + Math.random() * 0.42,
        0.075 + Math.random() * 0.085,
        1.0
      );
    }
  }

  // Wind-driven white spindrift mist plumes blown off wave crests
  function spawnCrestSpindrift(x, y, z, windSpeedMs, scaleMult = 1.0) {
    const spd = (1.6 + Math.random() * 2.0) * Math.max(0.45, windSpeedMs * 0.38);
    emitInstSpray(
      x + (Math.random() - 0.5) * 0.35,
      y + 0.03,
      z + (Math.random() - 0.5) * 0.35,
      windToX * spd + (Math.random() - 0.5) * 0.5,
      (0.42 + Math.random() * 0.58) * scaleMult,
      windToZ * spd + (Math.random() - 0.5) * 0.5,
      0.55 + Math.random() * 0.45,
      (0.32 + Math.random() * 0.36) * scaleMult,
      0.0
    );
  }
  let crestSprayTimer = 0, scupperDrainTimer = 0, deckSplashTimer = 0;

  function spawnSplash(x, y, z, count = 18, force = 6.5, allowRipple = true) {
    const plumes = Math.min(28, Math.max(6, Math.round(count * 0.95)));
    for (let i = 0; i < plumes; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.32 + Math.random() * 0.85) * force * 0.78;
      emitInstSpray(
        x + (Math.random() - 0.5) * 0.52,
        y + 0.10,
        z + (Math.random() - 0.5) * 0.52,
        Math.cos(ang) * spd * 0.56,
        spd * (0.72 + Math.random() * 0.58),
        Math.sin(ang) * spd * 0.56,
        0.52 + Math.random() * 0.48,
        0.42 + Math.random() * 0.62,
        0.0
      );
    }
    // Crisp sunlit ballistic spray droplets flung outward from impact/breach
    if (count >= 8) {
      const drops = Math.min(20, Math.round(count * 0.72));
      for (let d = 0; d < drops; d++) {
        const ang = Math.random() * Math.PI * 2;
        spawnDirectionalSpray(x, y, z, Math.cos(ang), Math.sin(ang), 1, force * (0.85 + Math.random() * 0.45));
      }
    }
    if (count >= 10) {
      spawnSplashCrown(x, y, z, count > 20 ? 1.55 : 0.96, count > 20 ? 2.15 : 1.32);
      spawnMist(x, y, z, count > 22 ? 4 : 2, count > 22 ? 1.2 : 0.7);
    }
    if (allowRipple) spawnRipple(x, z, count > 22 ? 6.8 : 4.2);
  }

  function spawnWakeFoam(x, z, heading, width, opacity = 0.52) {
    if (oceanMat.uniforms.uSimOn && oceanMat.uniforms.uSimOn.value > 0.5) return; // the simulation draws the trail
    const mat = new THREE.MeshBasicMaterial({ map: sprayTex, color: 0xecf9ff, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(wakeGeo, mat);
    mesh.position.set(x, getWaveHeight(x, z, elapsedTime) + 0.08, z);
    mesh.rotation.y = heading;
    mesh.scale.set(width * 1.35, 1, 2.1);
    mesh.userData = { age: 0, life: 2.6, startW: width * 1.35, startOp: opacity };
    scene.add(mesh); wakeFoam.push(mesh);
  }

  // Procedural translucent delicate fin-ray texture (shared across all species fins)
  const finRayTex = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    const bg = ctx.createRadialGradient(128, 128, 10, 128, 128, 190);
    bg.addColorStop(0, 'rgba(255,255,255,0.96)');
    bg.addColorStop(0.7, 'rgba(250,250,252,0.88)');
    bg.addColorStop(1, 'rgba(235,238,242,0.72)');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 256, 256);
    // Fine radiating cartilaginous fin rays
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    for (let i = 0; i < 36; i++) {
      ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.3;
      const a = (i / 35) * Math.PI * 0.52;
      ctx.beginPath(); ctx.moveTo(0, 256);
      ctx.lineTo(Math.cos(a) * 320, 256 - Math.sin(a) * 320);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    for (let i = 0; i < 36; i++) {
      ctx.lineWidth = 0.9;
      const a = (i / 35) * Math.PI * 0.52 + 0.014;
      ctx.beginPath(); ctx.moveTo(0, 256);
      ctx.lineTo(Math.cos(a) * 320, 256 - Math.sin(a) * 320);
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.LinearEncoding; return t;
  })();

  // --- High-Poly Anatomical 3D Fish Factory (84x56 sculpted body loft, photo-matched fins, jaw & operculum) ---
  const fishCache = {};
  function finRays(tail) {
    const key = 'fin' + tail; if (fishCache[key]) return fishCache[key];
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.fillStyle = 'rgba(255,255,255,0.58)'; g.fillRect(0, 0, 64, 64);
    g.fillStyle = 'rgba(120,120,120,1)'; g.fillRect(0, 0, tail ? 64 : 14, tail ? 14 : 64);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(tail ? 1 : 24, tail ? 24 : 1); return (fishCache[key] = t);
  }
  function fishSkin(sp, relief) {
    const key = sp.id + relief; if (fishCache[key]) return fishCache[key];
    // back, flank, belly, scale size
    const P = {
      hottentot: ['#3a332a', '#6e604a', '#a89a80', 1], elf: ['#24565c', '#a9c0c4', '#eef2f0', 0.6],
      snoek: ['#1c2e44', '#9fb0bc', '#e8ecee', 0.3], galjoen: ['#23211f', '#5a5752', '#a5a29a', 0.8],
      red_roman: ['#d4341c', '#ea5a22', '#ee8c58', 1], steenbras: ['#5d6a70', '#bcc5c6', '#eef0ec', 0.8],
      geelbek: ['#7a5c40', '#b7bcb8', '#f1f1ec', 0.7], kob: ['#4d5340', '#b39a7e', '#eeece6', 0.8],
      yellowtail: ['#163c4c', '#9db7bd', '#eef0ea', 0.35], tuna: ['#0b1a36', '#8799ab', '#e3e7ea', 0.3]
    }[sp.id];
    const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const oval = (x, y, rx, ry, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
    const line = (pts, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(pts[0], pts[1]); g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); g.stroke(); };
    if (relief) { g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); }
    else {
      const gr = g.createLinearGradient(0, 0, 0, H);
      [[0, P[0]], [0.22, P[0]], [0.52, P[1]], [0.8, P[2]]].forEach(a => gr.addColorStop(a[0], a[1]));
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      const id = sp.id;
      if (id === 'galjoen' || id === 'steenbras') for (let i = 0; i < 7; i++) {
        const x = 170 + i * 82;
        line([x, 0, x + 26, 200, x - 6, id === 'galjoen' ? 430 : 340], id === 'galjoen' ? 'rgba(12,11,10,.55)' : 'rgba(45,55,65,.28)', 38);
      }
      if (id === 'red_roman') {
        [30, 20, 10].forEach(k => oval(500, 140, 30 + k, 80 + k, 'rgba(255,238,226,.38)'));   // white saddle, crossing the lateral line
        line([715, 165, 690, 270, 722, 375], 'rgba(255,240,230,.9)', 24);                    // white bar on gill cover
        line([840, 70, 870, 130, 850, 200], '#3e6fd0', 11);
        for (let i = 0; i < 260; i++) oval(90 + rnd() * 560, 90 + rnd() * 300, 3, 3, 'rgba(230,238,245,.5)');
      }
      if (id === 'yellowtail' || id === 'tuna') line([40, 250, 520, 225, 940, 260], 'rgba(238,196,40,.85)', id === 'tuna' ? 20 : 30);
      if (id === 'tuna') for (let x = 180; x < 640; x += 34) for (let y = 310; y < 450; y += 20) oval(x + (y - 310) * 0.3, y, 3, 6, 'rgba(255,255,255,.45)');
      if (id === 'kob') for (let x = 130; x < 700; x += 36) oval(x, 222 - Math.sin((x - 130) / 570 * 3.14) * 34, 6, 5, 'rgba(245,248,240,.6)');
      if (id === 'geelbek') oval(975, 325, 75, 36, 'rgba(232,190,40,.85)');
      if (id === 'elf') oval(668, 285, 14, 22, 'rgba(30,70,110,.75)');
      if (id === 'geelbek') oval(660, 300, 14, 20, 'rgba(8,8,8,.9)');
      for (let i = 0; i < 2600; i++) oval(rnd() * W, rnd() * H * 0.6, 1 + rnd() * 3, 1 + rnd() * 3, `rgba(10,14,18,${rnd() * 0.22})`);
    }
    // overlapping scales, kept round on the stretched body
    const R = sp.bodyScale[1] * 0.075 * P[3], rx = Math.max(4, R * W / (2 * sp.bodyScale[0])), ry = Math.max(4, R * H / (2 * sp.bodyScale[1]));
    for (let col = 0, x = 40; x < 720; x += rx * 1.25, col++) for (let y = 20 + (col % 2) * ry; y < H - 20; y += ry * 2) {
      g.lineWidth = 2; g.strokeStyle = relief ? '#303030' : `rgba(0,0,0,${0.07 + P[3] * 0.09})`;
      g.beginPath(); g.ellipse(x, y, rx, ry, 0, 1.75, 4.55); g.stroke();
      g.strokeStyle = relief ? '#d0d0d0' : `rgba(255,255,255,${0.03 + rnd() * 0.11})`;
      g.beginPath(); g.ellipse(x + 3, y, rx, ry, 0, 2.2, 4.1); g.stroke();
    }
    const dark = relief ? '#202020' : 'rgba(10,15,20,.55)';
    line([60, 250, 380, 165, 700, 190], dark, 3);                    // lateral line
    line([720, 70, 625, 270, 745, 450], dark, 6);                    // gill cover
    line([790, 110, 725, 260, 800, 400], relief ? '#505050' : 'rgba(10,15,20,.25)', 3);
    line([1024, 278, 955, 292, 890, 325], dark, 6);                  // mouth
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return (fishCache[key] = t);
  }

  function createFishMesh(sp, sizeMult = 1.0) {
    const g = new THREE.Group();
    const [sx, sy, sz] = sp.bodyScale;
    const isSnoek = sp.id === 'snoek';
    const isRoman = sp.id === 'red_roman';
    const isGaljoen = sp.id === 'galjoen';
    const isBream = isRoman || isGaljoen || sp.id === 'hottentot' || sp.id === 'steenbras';
    const isPelagic = sp.id === 'yellowtail' || sp.id === 'tuna';

    // Museum-grade anatomical fusiform loft (84 x 56 = 9,408 triangles!)
    const bodyGeo = new THREE.SphereGeometry(1, 84, 56);
    const bp = bodyGeo.attributes.position;
    const uvs = bodyGeo.attributes.uv;
    for (let i = 0; i < bp.count; i++) {
      const bx = bp.getX(i); // +1 snout, -1 tail base
      let by = bp.getY(i);   // +1 dorsal, -1 belly
      let bz = bp.getZ(i);   // lateral flank

      let taperY, taperZ;
      if (isSnoek) {
        // Sleek elongated predator with realistic firm jaw snout (not needle-thin!)
        taperY = bx < 0
          ? Math.max(0.16, 1.0 - Math.pow(Math.abs(bx), 1.65) * 0.80)
          : Math.max(0.28, 1.0 - Math.pow(bx, 3.05) * 0.64);
        taperZ = bx < 0
          ? Math.max(0.18, 1.0 - Math.pow(Math.abs(bx), 1.55) * 0.78)
          : Math.max(0.24, 1.0 - Math.pow(bx, 2.85) * 0.68);
      } else if (isGaljoen) {
        // Deep oval surf bream with plump rounded flanks & small snub snout
        taperY = bx < 0
          ? Math.max(0.20, 1.0 - Math.pow(Math.abs(bx), 1.70) * 0.78)
          : Math.max(0.28, 1.0 - Math.pow(bx, 3.15) * 0.66);
        taperZ = bx < 0
          ? Math.max(0.20, 1.0 - Math.pow(Math.abs(bx), 1.65) * 0.76)
          : Math.max(0.26, 1.0 - Math.pow(bx, 2.85) * 0.68);
      } else if (isBream) {
        // Deep-bodied reef bream with steep rounded forehead (Red Roman profile)
        taperY = bx < 0
          ? Math.max(0.19, 1.0 - Math.pow(Math.abs(bx), 1.78) * 0.78)
          : Math.max(0.32, 1.0 - Math.pow(bx, 3.35) * 0.62);
        taperZ = bx < 0
          ? Math.max(0.19, 1.0 - Math.pow(Math.abs(bx), 1.68) * 0.76)
          : Math.max(0.26, 1.0 - Math.pow(bx, 3.00) * 0.66);
      } else {
        // Broad-shouldered hydrodynamic torpedo (Yellowtail / Tuna / Geelbek / Kob)
        taperY = bx < 0
          ? Math.max(0.13, 1.0 - Math.pow(Math.abs(bx), 1.62) * 0.84)
          : Math.max(0.30, 1.0 - Math.pow(bx, 3.25) * 0.62);
        taperZ = bx < 0
          ? Math.max(0.16, 1.0 - Math.pow(Math.abs(bx), 1.55) * 0.80)
          : Math.max(0.26, 1.0 - Math.pow(bx, 2.95) * 0.66);
      }

      // Sculpted gill operculum plate flare & lateral ridge
      const gillFlare = 1.0 + Math.exp(-Math.pow((bx - 0.42) / 0.13, 2)) * (isRoman ? 0.16 : 0.13);
      // Caudal peduncle lateral keel for fast pelagic swimmers
      const peduncleKeel = isPelagic ? Math.exp(-Math.pow((bx + 0.82) / 0.11, 2)) * (1.0 - Math.abs(by)) * 0.30 : 0.0;
      // Subtle dorsal curve & forehead brow
      const arch = Math.sin((bx + 1) * Math.PI * 0.5) * (isBream ? 0.12 : 0.07);
      const brow = (isRoman || isGaljoen) && bx > 0.34 && by > 0 ? Math.sin((bx - 0.34) * Math.PI * 1.45) * by * (isRoman ? 0.18 : 0.12) : 0.0;
      // Cape Snoek signature prominent lower-jaw underbite!
      const jawExt = (isSnoek && bx > 0.72 && by < 0.04) ? (bx - 0.72) * 0.16 : 0.0;

      // Sculpted eye socket recess so eyeballs seat realistically inside the skull
      const dxE = (bx - 0.63) / 0.09;
      const dyE = (by - 0.20) / 0.14;
      const eyeDip = Math.exp(-(dxE * dxE + dyE * dyE)) * (Math.abs(bz) > 0.2 ? 0.09 : 0.0);

      // Mouth cleft indentation right across snout front
      const mDy = (by + 0.10) / 0.08;
      const mouthGroove = (bx > 0.74) ? Math.exp(-(mDy * mDy)) * (bx - 0.74) * 0.22 : 0.0;

      if (sp.id === 'steenbras' && bx > 0.55) taperY *= 1 - (bx - 0.55) * 0.7;
      if (isRoman && by > 0) taperY *= 1 + 0.16 * Math.exp(-Math.pow((bx - 0.55) / 0.2, 2));
      const flankCurve = 0.85 + 0.18 * Math.max(0, 1.0 - by * by);
      bp.setXYZ(
        i,
        (bx + jawExt - mouthGroove) * sx,
        (by * taperY + arch + brow) * sy,
        bz * (taperZ * gillFlare * flankCurve + peduncleKeel - eyeDip) * (bx > 0.18 ? 1.03 : 0.84) * sz
      );
      uvs.setXY(i, THREE.MathUtils.clamp((bx + 1.0) * 0.5, 0.02, 0.98), THREE.MathUtils.clamp((by + 1.0) * 0.5, 0.02, 0.98));
    }
    bodyGeo.computeVertexNormals();
    const basePos = new Float32Array(bp.array);

    const bodyMat = new THREE.MeshStandardMaterial({ envMapIntensity: 1.8,
      map: fishSkin(sp, false),
      bumpMap: fishSkin(sp, true), bumpScale: 0.003,
      roughness: 0.27,
      metalness: 0.22
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);

    const finMat = new THREE.MeshStandardMaterial({
      map: finRayTex,
      color: sp.finColor,
      emissive: sp.finColor,
      emissiveIntensity: 0.28,
      roughness: 0.20,
      metalness: 0.16,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.90
    });

    // Sculpted mouth / lip seam on both sides for realistic close-up snout definition
    const lipMat = new THREE.MeshStandardMaterial({ color: isRoman ? 0xe58a48 : isSnoek ? 0x6c7c8c : 0x8d979e, roughness: 0.32, metalness: 0.18 });
    [-1, 1].forEach(side => {
      const mPts = [
        new THREE.Vector3(sx * (isSnoek ? 1.04 : 0.96), -sy * 0.06, side * sz * 0.08),
        new THREE.Vector3(sx * 0.84, -sy * 0.10, side * sz * 0.34),
        new THREE.Vector3(sx * 0.68, -sy * 0.18, side * sz * 0.50)
      ];
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mPts), 14, Math.max(0.011, sz * 0.055), 8, false), lipMat));
    });

    // Raised curved gill operculum plate rim on both sides
    [-1, 1].forEach(side => {
      const gillCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.44, sy * 0.38, side * sz * 0.72),
        new THREE.Vector3(sx * 0.34, sy * 0.04, side * sz * 0.98),
        new THREE.Vector3(sx * 0.40, -sy * 0.36, side * sz * 0.72)
      ]);
      const gillTube = new THREE.Mesh(new THREE.TubeGeometry(gillCurve, 18, Math.max(0.012, sz * 0.062), 10, false), bodyMat);
      gillTube.castShadow = true;
      g.add(gillTube);
    });

    finMat.map = finRays(false); finMat.transparent = true; finMat.opacity = 1; finMat.depthWrite = false; finMat.side = THREE.DoubleSide;
    // Species-accurate high-segment Caudal Tail
    const tailPivot = new THREE.Group();
    tailPivot.position.set(-sx * 0.91, 0, 0); tailPivot.name = 'tail';
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, sy * 0.14);
    if (sp.tailShape === 'emarginate') {
      const T = sp.tailSize; tailShape.lineTo(-T * 1.05, T * 0.85); tailShape.quadraticCurveTo(-T * 0.7, 0, -T * 1.05, -T * 0.85); tailShape.lineTo(0, -sy * 0.14);
    } else if (sp.tailShape === 'crescent') {
      tailShape.bezierCurveTo(-sp.tailSize * 0.45, sp.tailSize * 0.55, -sp.tailSize * 0.88, sp.tailSize * 1.18, -sp.tailSize * 1.26, sp.tailSize * 1.44);
      tailShape.quadraticCurveTo(-sp.tailSize * 0.46, 0, -sp.tailSize * 1.26, -sp.tailSize * 1.44);
      tailShape.bezierCurveTo(-sp.tailSize * 0.88, -sp.tailSize * 1.18, -sp.tailSize * 0.45, -sp.tailSize * 0.55, 0, -sy * 0.14);
    } else if (sp.tailShape === 'round' && !isGaljoen) {
      tailShape.bezierCurveTo(-sp.tailSize * 0.58, sp.tailSize * 0.76, -sp.tailSize * 1.06, sp.tailSize * 0.72, -sp.tailSize * 1.15, 0);
      tailShape.bezierCurveTo(-sp.tailSize * 1.06, -sp.tailSize * 0.72, -sp.tailSize * 0.58, -sp.tailSize * 0.76, 0, -sy * 0.14);
    } else {
      tailShape.bezierCurveTo(-sp.tailSize * 0.54, sp.tailSize * 0.58, -sp.tailSize * 1.02, sp.tailSize * 0.90, -sp.tailSize * 1.36, sp.tailSize * 1.06);
      tailShape.quadraticCurveTo(-sp.tailSize * 0.58, 0, -sp.tailSize * 1.36, -sp.tailSize * 1.06);
      tailShape.bezierCurveTo(-sp.tailSize * 1.02, -sp.tailSize * 0.90, -sp.tailSize * 0.54, -sp.tailSize * 0.58, 0, -sy * 0.14);
    }
    tailShape.closePath();
    const tailMat = finMat.clone(); tailMat.map = finRays(true);
    const tailMesh = new THREE.Mesh(new THREE.ShapeGeometry(tailShape, 32), tailMat);
    tailMesh.castShadow = true; tailMesh.receiveShadow = true;
    tailPivot.add(tailMesh);
    g.add(tailPivot);

    // Photo-matched Dorsal Fins per species!
    if (isSnoek) {
      // Iconic long sail-like spiny first dorsal running ~44% of the back + pointed rear dorsal!
      const dLongS = new THREE.Shape();
      dLongS.moveTo(-sx * 0.14, sy * 0.62);
      dLongS.bezierCurveTo(sx * 0.02, sy * 1.76, sx * 0.34, sy * 1.88, sx * 0.56, sy * 0.86);
      dLongS.lineTo(sx * 0.54, sy * 0.56);
      dLongS.closePath();
      const dsm = new THREE.Mesh(new THREE.ShapeGeometry(dLongS, 28), finMat);
      dsm.castShadow = true; g.add(dsm);

      const dRear = new THREE.Shape();
      dRear.moveTo(-sx * 0.44, sy * 0.50);
      dRear.lineTo(-sx * 0.30, sy * 1.24);
      dRear.lineTo(-sx * 0.20, sy * 0.62);
      dRear.closePath();
      const drm = new THREE.Mesh(new THREE.ShapeGeometry(dRear, 14), finMat);
      drm.castShadow = true; g.add(drm);
    } else if (isGaljoen) {
      // Galjoen: lower spiny crest transitioning into high peaked soft rear dorsal!
      const dGal = new THREE.Shape();
      dGal.moveTo(-sx * 0.64, sy * 0.46);
      dGal.lineTo(-sx * 0.40, sy * 1.28);
      dGal.bezierCurveTo(-sx * 0.18, sy * 0.88, sx * 0.14, sy * 1.04, sx * 0.40, sy * 0.76);
      dGal.lineTo(sx * 0.44, sy * 0.56);
      dGal.closePath();
      const dgm = new THREE.Mesh(new THREE.ShapeGeometry(dGal, 24), finMat);
      dgm.castShadow = true; g.add(dgm);
    } else if (isBream) {
      // Red Roman / Hottentot / Steenbras continuous scalloped dorsal crest
      const dLong = new THREE.Shape();
      dLong.moveTo(-sx * 0.62, sy * 0.48);
      dLong.bezierCurveTo(-sx * 0.38, sy * 1.34, sx * 0.14, sy * 1.52, sx * 0.48, sy * 0.96);
      dLong.lineTo(sx * 0.48, sy * 0.58);
      dLong.closePath();
      const dm = new THREE.Mesh(new THREE.ShapeGeometry(dLong, 26), finMat);
      dm.castShadow = true; g.add(dm);
    } else {
      // Yellowtail / Tuna sleek spiny dorsal + swept falcate second dorsal
      const d1 = new THREE.Shape();
      d1.moveTo(-sx * 0.08, sy * 0.68);
      d1.bezierCurveTo(sx * 0.08, sy * 1.58, sx * 0.28, sy * 1.48, sx * 0.42, sy * 0.82);
      d1.lineTo(sx * 0.42, sy * 0.58);
      d1.closePath();
      const d1m = new THREE.Mesh(new THREE.ShapeGeometry(d1, 20), finMat);
      d1m.castShadow = true; g.add(d1m);

      const d2 = new THREE.Shape();
      d2.moveTo(-sx * 0.48, sy * 0.48);
      d2.quadraticCurveTo(-sx * 0.30, sy * 1.12, -sx * 0.18, sy * 0.72);
      d2.lineTo(-sx * 0.14, sy * 0.56);
      d2.closePath();
      const d2m = new THREE.Mesh(new THREE.ShapeGeometry(d2, 16), finMat);
      d2m.castShadow = true; g.add(d2m);
    }

    // Authentic trailing dorsal & anal finlets on Snoek, Yellowtail & Yellowfin Tuna
    if (isSnoek || isPelagic) {
      const finletCount = isSnoek ? 6 : 5;
      for (let f = 0; f < finletCount; f++) {
        const u = f / (finletCount - 1);
        const fx = -sx * (0.50 + u * 0.33);
        const fyTop = sy * (0.47 - u * 0.27);
        const fl = new THREE.Shape();
        fl.moveTo(0, 0); fl.lineTo(-sx * 0.048, sy * 0.24); fl.lineTo(sx * 0.025, 0); fl.closePath();
        const topF = new THREE.Mesh(new THREE.ShapeGeometry(fl, 6), finMat);
        topF.position.set(fx, fyTop, 0); topF.castShadow = true;
        g.add(topF);
        const botF = new THREE.Mesh(new THREE.ShapeGeometry(fl, 6), finMat);
        botF.scale.y = -1; botF.position.set(fx, -fyTop * 0.88, 0); botF.castShadow = true;
        g.add(botF);
      }
    }

    // Curved Anal Fin (Galjoen gets matching peaked soft rear anal!)
    const aShape = new THREE.Shape();
    if (isGaljoen) {
      aShape.moveTo(-sx * 0.62, -sy * 0.42);
      aShape.lineTo(-sx * 0.38, -sy * 1.18);
      aShape.quadraticCurveTo(-sx * 0.24, -sy * 0.72, -sx * 0.14, -sy * 0.56);
    } else {
      aShape.moveTo(-sx * 0.56, -sy * 0.40);
      aShape.bezierCurveTo(-sx * 0.42, -sy * 0.96, -sx * 0.24, -sy * 0.88, -sx * 0.14, -sy * 0.54);
    }
    aShape.closePath();
    const am = new THREE.Mesh(new THREE.ShapeGeometry(aShape, 18), finMat);
    am.castShadow = true; g.add(am);

    // Swept Paired Pelvic Fins
    [-1, 1].forEach(side => {
      const pelvS = new THREE.Shape();
      pelvS.moveTo(0, 0);
      pelvS.quadraticCurveTo(-sx * 0.14, -sy * 0.40, -sx * 0.24, -sy * 0.56);
      pelvS.quadraticCurveTo(-sx * 0.06, -sy * 0.18, sx * 0.05, 0);
      pelvS.closePath();
      const pelv = new THREE.Mesh(new THREE.ShapeGeometry(pelvS, 12), finMat);
      pelv.rotation.x = side * 0.42;
      pelv.position.set(sx * 0.20, -sy * 0.52, side * sz * 0.32);
      pelv.castShadow = true;
      g.add(pelv);
    });

    // High-segment swept curved Pectoral Fin Blades
    const pFins = [];
    const pfLen = isPelagic ? sx * 0.46 : isRoman ? sx * 0.42 : sx * 0.30;
    const pfShape = new THREE.Shape();
    pfShape.moveTo(0, 0);
    pfShape.bezierCurveTo(-pfLen * 0.42, sy * 0.16, -pfLen * 0.88, -sy * 0.04, -pfLen, -sy * 0.24);
    pfShape.quadraticCurveTo(-pfLen * 0.45, -sy * 0.24, 0, -sy * 0.14);
    pfShape.closePath();
    const pfGeo = new THREE.ShapeGeometry(pfShape, 24);
    [-1, 1].forEach(side => {
      const pf = new THREE.Mesh(pfGeo, finMat);
      pf.position.set(sx * 0.36, -sy * 0.12, side * sz * 0.78);
      pf.rotation.y = side * -0.45;
      pf.rotation.x = side * 0.28;
      pf.castShadow = true;
      g.add(pf);
      pFins.push({ mesh: pf, side });
    });

    // Sculpted layered realistic eyes (dark socket + cyan/silver/gold iris + deep pupil + wet cornea dome)
    const socketMat = new THREE.MeshStandardMaterial({ color: 0x182026, roughness: 0.55, metalness: 0.1 });
    const irisColor = isRoman ? 0x3ec6ff : isSnoek ? 0xdde8ed : 0xead488;
    const irisMat = new THREE.MeshStandardMaterial({ color: irisColor, roughness: 0.14, metalness: 0.45 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x050709, roughness: 0.04, metalness: 0.22 });
    const corneaMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.02, metalness: 0.10, transparent: true, opacity: 0.28 });
    [-1, 1].forEach(side => {
      const ex = sx * 0.64, ey = sy * 0.20, ez = side * sz * 0.58;
      const socket = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 18), socketMat);
      socket.position.set(ex, ey, ez * 0.90);
      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.060, 24, 18), irisMat);
      iris.position.set(ex + 0.01, ey, ez * 0.98);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.036, 24, 18), pupilMat);
      pupil.position.set(ex + 0.02, ey, ez * 1.12);
      const cornea = new THREE.Mesh(new THREE.SphereGeometry(0.064, 24, 18), corneaMat);
      cornea.position.set(ex + 0.014, ey, ez * 1.03);
      g.add(socket, iris, pupil, cornea);
    });

    g.scale.setScalar(sizeMult);
    if (sp.id === 'snoek') for (let i = 0; i < 6; i++) [1, -1].forEach(dir => {
      const x = -sx * (0.56 + i * 0.062); let edge = 0;
      for (let k = 0; k < basePos.length; k += 3) if (Math.abs(basePos[k] - x) < sx * 0.03) edge = Math.max(edge, basePos[k + 1] * dir);
      const f = new THREE.Shape(); f.moveTo(x + sx * 0.022, dir * edge * 0.9); f.lineTo(x - sx * 0.035, dir * (edge + sy * 0.3)); f.lineTo(x - sx * 0.018, dir * edge * 0.9);
      g.add(new THREE.Mesh(new THREE.ShapeGeometry(f), finMat));
    });
    g.userData = { body, basePos, sx, tail: tailPivot, pFins, swimFreq: sp.swimFreq || 7.5, curYaw: 0 };
    return g;
  }

  // Distinct Fish Animation Modes: 'swim' | 'fight_burst' | 'fight_leap' | 'fight_rest' | 'caught'
  function animateFishSwimming(fishGroup, t, intensity = 1.0, mode = 'swim') {
    if (!fishGroup || !fishGroup.userData.body) return;
    const { body, basePos, sx, tail, pFins, swimFreq } = fishGroup.userData;
    const arr = body.geometry.attributes.position.array;

    let freq = swimFreq * (0.75 + intensity * 0.45);
    let ampBase = 0.068 * intensity * sx;
    let headShake = 0.0;
    let archY = 0.0;
    let gillPulse = 1.0;

    if (mode === 'fight_burst') {
      freq = swimFreq * 1.35;
      ampBase = 0.145 * sx;
      headShake = Math.sin(t * 9.0) * 0.025 * sx;
    } else if (mode === 'fight_leap') {
      freq = swimFreq * 1.45;
      ampBase = 0.17 * sx;
      archY = Math.sin(t * 6.0) * 0.06 * sx;
    } else if (mode === 'fight_rest') {
      freq = swimFreq * 0.75;
      ampBase = 0.055 * sx;
    } else if (mode === 'caught') {
      // Freshly-reeled-in realistic motion: occasional gentle tail flop + subtle gill breathing pulse
      const flopCycle = Math.max(0, Math.sin(t * 1.8));
      const flopBurst = Math.pow(flopCycle, 5.0);
      freq = 3.2 + flopBurst * 11.0;
      ampBase = (0.022 + flopBurst * 0.095) * sx;
      gillPulse = 1.0 + Math.sin(t * 2.6) * 0.045;
    }

    const ud = fishGroup.userData, step = Math.min(0.05, Math.max(0, t - (ud.lastT === undefined ? t : ud.lastT))); ud.lastT = t;
    ud.freqS = ud.freqS === undefined ? freq : ud.freqS + (freq - ud.freqS) * step * 4; ud.ampS = ud.ampS === undefined ? ampBase : ud.ampS + (ampBase - ud.ampS) * step * 4;
    ud.ph = (ud.ph || 0) + step * ud.freqS; ampBase = ud.ampS;
    const phase = ud.ph;
    let tailOffset = 0;

    for (let i = 0; i < arr.length; i += 3) {
      const x = basePos[i];
      const normX = THREE.MathUtils.clamp((sx - x) / (sx * 2.0), 0.0, 1.0); // 0 snout -> 1 tail
      const flex = Math.pow(normX, mode === 'fight_burst' ? 1.45 : 1.75);
      const wave = Math.sin(normX * 4.4 - phase) * ampBase * flex;
      const headW = (1.0 - normX) * headShake;
      const arch = Math.sin(normX * Math.PI) * archY;
      // Subtle gill breathing pulse near the operculum (normX ~ 0.18..0.38)
      const gillMask = Math.exp(-Math.pow((normX - 0.28) / 0.12, 2));
      const zScale = 1.0 + (gillPulse - 1.0) * gillMask;

      arr[i] = x;
      arr[i + 1] = basePos[i + 1] + arch;
      arr[i + 2] = basePos[i + 2] * zScale + wave + headW;
      if (normX > 0.94) tailOffset = wave;
    }
    body.geometry.attributes.position.needsUpdate = true;
    tail.position.z = tailOffset;
    tail.rotation.y = Math.sin(4.4 - phase - 0.5) * (mode === 'fight_burst' ? 0.68 : mode === 'caught' ? 0.24 : 0.42);
    pFins.forEach(p => {
      p.mesh.rotation.y = p.side * (-0.45 + Math.sin(phase * 0.65) * (mode === 'caught' ? 0.10 : 0.24));
      p.mesh.rotation.x = p.side * (mode === 'fight_burst' ? 0.42 : 0.28);
    });
  }

  let activeFishMesh = null;
  function clearActiveFishMesh() {
    if (activeFishMesh) {
      if (globalThis.CapeFishingHelpers) globalThis.CapeFishingHelpers.disposeObject3D(activeFishMesh);
      scene.remove(activeFishMesh);
      activeFishMesh = null;
    }
  }

  // --- Catch Preview Mini-Renderer ---
  let previewRenderer = null, previewScene = null, previewCam = null, previewFish = null;
  function showCatchPreview(sp, weight) {
    const host = document.getElementById('catch-preview');
    host.innerHTML = '';
    if (!previewRenderer) {
      previewRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      previewScene = new THREE.Scene();
      previewCam = new THREE.PerspectiveCamera(42, 360 / 195, 0.1, 20);
      previewCam.position.set(0, 0.28, 3.85);
      previewScene.add(new THREE.HemisphereLight(0xd9f2ff, 0x16415c, 1.25));
      const pl = new THREE.DirectionalLight(0xfff5e0, 1.85);
      pl.position.set(4, 5, 5);
      previewScene.add(pl);
    }
    const w = host.clientWidth || 350, h = host.clientHeight || 195;
    previewRenderer.setSize(w, h);
    previewCam.aspect = w / h; previewCam.updateProjectionMatrix();
    host.appendChild(previewRenderer.domElement);
    if (previewFish) {
      if (globalThis.CapeFishingHelpers) globalThis.CapeFishingHelpers.disposeObject3D(previewFish);
      previewScene.remove(previewFish);
    }
    const sz = Math.min(1.38, 0.96 + (weight / sp.maxW) * 0.36);
    previewFish = createFishMesh(sp, sz);
    previewScene.add(previewFish);
  }

  // --- Live Cape Town Weather Fetch (Open-Meteo keyless CORS API) ---
  async function fetchLiveCapeTownWeather() {
    if (wxMode) return;
    try {
      const url = 'https://api.open-meteo.com/v1/forecast?latitude=-33.9249&longitude=18.4241&current=temperature_2m,relative_humidity_2m,precipitation,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code&timezone=Africa%2FJohannesburg';
      const resp = await fetch(url, { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data && data.current) {
        state.weather.tempC = Math.round(data.current.temperature_2m);
        state.weather.windKmh = Math.round(data.current.wind_speed_10m);
        if (typeof data.current.wind_direction_10m === 'number') {
          state.weather.windDirDeg = Math.round(data.current.wind_direction_10m);
        }
        updateWindVectors();
        state.weather.cloudCover = THREE.MathUtils.clamp((data.current.cloud_cover ?? 50) / 100, 0.08, 0.98);
        state.weather.precip = data.current.precipitation || 0;
        state.weather.code = data.current.weather_code ?? 2;
        state.weather.live = true;
        state.weather.readAt = Date.now();
        state.weather.humidity = data.current.relative_humidity_2m;
        applyEnvironmentFromTimeAndWeather();
      }
    } catch (e) {
      // Keep verified Dec 21, 2026 Cape Town fallback silently
    }
  }

  // --- Apply Real Time-of-Day + Live Weather to Entire 3D Scene ---
  function applyEnvironmentFromTimeAndWeather() {
    const clk = getCapeTownClock();
    const h = clk.hourFrac; // 0..24 Cape Town SAST
    // Dec Cape Town sunrise ~05:31, sunset ~19:57
    const dayPhase = THREE.MathUtils.clamp((h - 5.5) / 14.5, 0, 1); // 0 sunrise, 0.5 noon, 1 sunset
    const isNight = h < 5.2 || h > 20.3;
    const sunElev = isNight ? -0.3 : Math.sin(dayPhase * Math.PI);
    const sunAz = (dayPhase - 0.5) * Math.PI * 1.15;

    const sunDir = new THREE.Vector3(
      Math.sin(sunAz) * Math.max(0.25, Math.cos(sunElev * 1.1)),
      Math.max(0.08, sunElev * 0.92),
      -Math.cos(sunAz) * 0.65
    ).normalize();
    currentSunDir.copy(sunDir);
    sunLight.target.position.set(state.boatX, 0, state.boatZ);
    sunLight.position.copy(sunDir).multiplyScalar(115).add(sunLight.target.position);

    // Sky palette shifts naturally with Cape Town time of day
    const isGolden = !isNight && sunElev < 0.34;
    const cloudDim = 1.0 - state.weather.cloudCover * 0.32;
    const rayAlpha = isNight ? 0.0 : THREE.MathUtils.clamp((0.055 + (1.0 - state.weather.cloudCover) * 0.055) * (isGolden ? 1.35 : 0.95), 0.0, 0.12);
    godRayMat.uniforms.uOpacity.value = rayAlpha;
    godRayMat.uniforms.uColor.value.copy(isGolden ? new THREE.Color(0xffd28c) : new THREE.Color(0xfff4d8));
    let topCol, midCol, horCol, sunCol, fogCol, cloudLit, cloudShade;
    if (isNight) {
      topCol = new THREE.Color(0x071324); midCol = new THREE.Color(0x11253f); horCol = new THREE.Color(0x1c3552);
      sunCol = new THREE.Color(0xb8d4f2); fogCol = new THREE.Color(0x182d47);
      cloudLit = new THREE.Color(0x4f6885); cloudShade = new THREE.Color(0x1c2c40);
      sunLight.intensity = 0.55; hemiLight.intensity = 0.45;
      capeTown.userData.lanternMat.emissiveIntensity = 2.4;
    } else if (isGolden) {
      topCol = new THREE.Color(0x284e82); midCol = new THREE.Color(0xc48b6c); horCol = new THREE.Color(0xf2be85);
      sunCol = new THREE.Color(0xffcf86); fogCol = new THREE.Color(0xdba886);
      cloudLit = new THREE.Color(0xffe0b2); cloudShade = new THREE.Color(0x7c6f82);
      sunLight.intensity = 1.3 * cloudDim; hemiLight.intensity = 0.62;
      capeTown.userData.lanternMat.emissiveIntensity = 1.5;
    } else {
      topCol = new THREE.Color(0x2768a6); midCol = new THREE.Color(0x82b7de); horCol = new THREE.Color(0xd9eaf4);
      sunCol = new THREE.Color(0xfff5e0); fogCol = new THREE.Color(0xbad8eb);
      cloudLit = new THREE.Color(0xfafdff); cloudShade = new THREE.Color(0x7c97ad);
      sunLight.intensity = 1.45 * cloudDim; hemiLight.intensity = 0.72;
      capeTown.userData.lanternMat.emissiveIntensity = 0.6;
    }

    skyMat.uniforms.uTopColor.value.copy(topCol);
    skyMat.uniforms.uMidColor.value.copy(midCol);
    skyMat.uniforms.uHorizonColor.value.copy(horCol);
    skyMat.uniforms.uSunColor.value.copy(sunCol);
    skyMat.uniforms.uSunDir.value.copy(sunDir);
    skyMat.uniforms.uCloudCover.value = state.weather.cloudCover;
    skyMat.uniforms.uCloudSpeed.value = 0.008 + state.weather.windKmh * 0.0009;
    skyMat.uniforms.uCloudLit.value.copy(cloudLit);
    skyMat.uniforms.uCloudShade.value.copy(cloudShade);

    sunLight.color.copy(sunCol);
    oceanMat.uniforms.uSunDir.value.copy(sunDir);
    oceanMat.uniforms.uSunColor.value.copy(sunCol);
    oceanMat.uniforms.uSkyColor.value.copy(horCol).lerp(midCol, 0.45);
    oceanMat.uniforms.uSkyTop.value.copy(topCol);
    oceanMat.uniforms.uSkyHorizon.value.copy(horCol);
    oceanMat.uniforms.uCloudCover.value = state.weather.cloudCover;
    oceanMat.uniforms.uCloudSpeed.value = 0.008 + state.weather.windKmh * 0.0009;
    oceanMat.uniforms.uCloudLit.value.copy(cloudLit);
    oceanMat.uniforms.uCloudShade.value.copy(cloudShade);
    oceanMat.uniforms.uFogColor.value.copy(fogCol);
    scene.fog.color.copy(fogCol);

    if (capeTown.userData.mtnMat) {
      capeTown.userData.mtnMat.uniforms.uSunDir.value.copy(sunDir);
      capeTown.userData.mtnMat.uniforms.uSunColor.value.copy(sunCol);
      capeTown.userData.mtnMat.uniforms.uFogColor.value.copy(fogCol);
    }

    // Wind scales wave height & rotates Gerstner wave propagation realistically
    updateWindVectors();
    waveScale = THREE.MathUtils.clamp(0.65 + (state.weather.windKmh / 28) * 0.75, 0.65, 1.55);
    oceanMat.uniforms.uWaveScale.value = waveScale;

    // Rain visibility
    rainLines.visible = state.weather.precip > 0.05 || (state.weather.code >= 51 && state.weather.code <= 82);

    // Update HUD pill with live wind compass direction
    document.getElementById('wx-icon').textContent = weatherIcon(state.weather.code, isNight);
    const fresh = state.weather.live && (wxMode || Date.now() - (state.weather.readAt || 0) < 45 * 60000);
    document.getElementById('wx-temp').textContent = wxMode ? `Preview ${state.weather.tempC}°C` : fresh ? `Live ${state.weather.tempC}°C` : state.weather.live ? `Old reading ${state.weather.tempC}°C` : `No live data (sample ${state.weather.tempC}°C)`;
    document.getElementById('wx-wind').textContent = `${windCompassLabel(state.weather.windDirDeg)} ${state.weather.windKmh} km/h`;
    document.getElementById('wx-time').textContent = clk.label;
  }

  // --- UI Helpers ---
  const elMoney = document.getElementById('hud-money');
  const elLivewell = document.getElementById('hud-livewell');
  const elZone = document.getElementById('hud-zone');
  const elPrompt = document.getElementById('prompt-pill');
  const elCastMeter = document.getElementById('cast-meter');
  const elCastFill = document.getElementById('cast-bar-fill');
  const elCastDist = document.getElementById('cast-dist-label');
  const elFightPanel = document.getElementById('fight-panel');
  const elFightFill = document.getElementById('fight-fill');
  const elFightPct = document.getElementById('fight-tension-pct');
  const elFightDist = document.getElementById('fight-dist');
  const elFightState = document.getElementById('fight-state');
  const elBiteOverlay = document.getElementById('bite-overlay');
  const elToast = document.getElementById('toast');

  function formatR(n) { return 'R ' + Math.round(n).toLocaleString('en-ZA'); }
  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg; elToast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => elToast.classList.remove('show'), 2300);
  }
  function updateHUD() {
    elMoney.textContent = formatR(state.money);
    elLivewell.textContent = state.livewell.length;
    const elMenuBadge = document.getElementById('menu-badge');
    if (elMenuBadge) {
      elMenuBadge.textContent = state.livewell.length;
      elMenuBadge.classList.toggle('has-items', state.livewell.length > 0);
    }
    const elRig = document.getElementById('hud-rig');
    if (elRig) { const hk = GEAR.hooks[state.equipped.hooks] || GEAR.hooks[0]; const bt = GEAR.baits[state.equipped.baits] || GEAR.baits[0]; elRig.textContent = `${hk.short} · ${bt.short}`; }
    const z = ZONES.find(x => x.id === state.zone) || ZONES[0];
    elZone.textContent = z.name;
    oceanMat.uniforms.uDeepColor.value.setHex(z.waterDeep);
    oceanMat.uniforms.uShallowColor.value.setHex(z.waterShallow);
    if (typeof spawnFishShoals === 'function') spawnFishShoals(state.boatX, state.boatZ);
  }

  // --- Dynamic World Fish Shoals & Marine Fish Finder Radar ---
  const RADAR_RANGE = 75; // meters
  const radarCanvas = document.getElementById('radar-canvas');
  const radarCtx = radarCanvas ? radarCanvas.getContext('2d') : null;
  const elRadarWrap = document.getElementById('fish-radar');
  const elRadarHdg = document.getElementById('radar-hdg');
  const elRadarDots = document.getElementById('radar-dots');
  const elRadarStatus = document.getElementById('radar-status');
  let radarSweep = 0;
  let fishShoals = [];

  function spawnFishShoals(centerX = 0, centerZ = 0) {
    fishShoals = [];
    const zoneCount = state.zone === 'deep' ? 7 : state.zone === 'reef' ? 6 : 5;
    for (let i = 0; i < zoneCount; i++) {
      // Spread shoals naturally around the bay (one close-ish, others requiring driving!)
      const ang = (i / zoneCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.7;
      const dist = i === 0 ? 18 + Math.random() * 14 : 36 + Math.random() * 98;
      const dotCount = 3 + Math.floor(Math.random() * 7); // 3 to 9 fish dots per shoal
      const dots = [];
      for (let d = 0; d < dotCount; d++) {
        dots.push({
          ox: (Math.random() - 0.5) * 14,
          oz: (Math.random() - 0.5) * 14,
          ph: Math.random() * Math.PI * 2,
          depth: Math.round(6 + Math.random() * 28)
        });
      }
      fishShoals.push({
        x: centerX + Math.sin(ang) * dist,
        z: centerZ + Math.cos(ang) * dist,
        vx: (Math.random() - 0.5) * 1.4,
        vz: (Math.random() - 0.5) * 1.4,
        radius: 14 + Math.random() * 10,
        dots
      });
    }
  }
  spawnFishShoals(0, 0);

  function countNearbyRadarDots(x, z, range = 34) {
    let total = 0;
    let closest = Infinity;
    for (const s of fishShoals) {
      for (const d of s.dots) {
        const dx = (s.x + d.ox) - x;
        const dz = (s.z + d.oz) - z;
        const dist = Math.hypot(dx, dz);
        if (dist < closest) closest = dist;
        if (dist <= range) total++;
      }
    }
    return { count: total, closest };
  }

  function updateFishShoalsAndRadar(dt) {
    // Drift fish shoals gently across the bay; recycle any that drift far away
    for (const s of fishShoals) {
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      if (Math.random() < dt * 0.25) {
        s.vx += (Math.random() - 0.5) * 0.45;
        s.vz += (Math.random() - 0.5) * 0.45;
        const sp = Math.hypot(s.vx, s.vz);
        if (sp > 2.2) { s.vx *= 2.2 / sp; s.vz *= 2.2 / sp; }
      }
      const distFromBoat = Math.hypot(s.x - state.boatX, s.z - state.boatZ);
      if (distFromBoat > 165) {
        const ang = Math.random() * Math.PI * 2;
        const d = 58 + Math.random() * 55;
        s.x = state.boatX + Math.sin(ang) * d;
        s.z = state.boatZ + Math.cos(ang) * d;
      }
    }

    if (!radarCtx || state.mode !== 'driving') return;
    radarSweep = (radarSweep + dt * 2.55) % (Math.PI * 2);
    const w = radarCanvas.width, h = radarCanvas.height;
    const cx = w / 2, cy = h / 2, R = w * 0.46;

    radarCtx.clearRect(0, 0, w, h);

    // Concentric range rings & crosshairs
    radarCtx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    radarCtx.lineWidth = 1;
    [0.33, 0.66, 1.0].forEach(f => {
      radarCtx.beginPath(); radarCtx.arc(cx, cy, R * f, 0, Math.PI * 2); radarCtx.stroke();
    });
    radarCtx.beginPath();
    radarCtx.moveTo(cx - R, cy); radarCtx.lineTo(cx + R, cy);
    radarCtx.moveTo(cx, cy - R); radarCtx.lineTo(cx, cy + R);
    radarCtx.stroke();

    // Sweeping sonar ping wedge
    radarCtx.save();
    radarCtx.translate(cx, cy);
    radarCtx.rotate(radarSweep);
    const grad = radarCtx.createLinearGradient(0, 0, R, 0);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.40)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
    radarCtx.fillStyle = grad;
    radarCtx.beginPath();
    radarCtx.moveTo(0, 0);
    radarCtx.arc(0, 0, R, -0.45, 0);
    radarCtx.closePath();
    radarCtx.fill();
    radarCtx.strokeStyle = 'rgba(125, 211, 252, 0.85)';
    radarCtx.lineWidth = 1.6;
    radarCtx.beginPath(); radarCtx.moveTo(0, 0); radarCtx.lineTo(R, 0); radarCtx.stroke();
    radarCtx.restore();

    // Rotate relative to boat heading so UP = straight ahead of the bow
    const cosH = Math.cos(state.boatHeading), sinH = Math.sin(state.boatHeading);
    let visibleDots = 0;
    for (const s of fishShoals) {
      for (const d of s.dots) {
        const wx = s.x + d.ox + Math.sin(elapsedTime * 0.7 + d.ph) * 1.4;
        const wz = s.z + d.oz + Math.cos(elapsedTime * 0.6 + d.ph) * 1.4;
        const dx = wx - state.boatX;
        const dz = wz - state.boatZ;
        // Local boat space: right = +x, forward = +z
        const locX = dx * cosH - dz * sinH;
        const locZ = dx * sinH + dz * cosH;
        const dist = Math.hypot(locX, locZ);
        if (dist <= RADAR_RANGE) {
          visibleDots++;
          const px = cx - (locX / RADAR_RANGE) * R;
          const py = cy - (locZ / RADAR_RANGE) * R;
          // Subtle radar ping pulse when sweep passes over dot
          const dotAng = (Math.atan2(py - cy, px - cx) + Math.PI * 2) % (Math.PI * 2);
          const angDiff = (radarSweep - dotAng + Math.PI * 2) % (Math.PI * 2);
          const pingGlow = angDiff < 1.3 ? 1.0 - angDiff / 1.3 : 0.28;
          const isClose = dist < 34;
          radarCtx.fillStyle = isClose
            ? `rgba(74, 222, 128, ${0.42 + pingGlow * 0.58})`
            : `rgba(56, 189, 248, ${0.32 + pingGlow * 0.62})`;
          radarCtx.beginPath();
          radarCtx.arc(px, py, isClose ? 3.8 : 2.8, 0, Math.PI * 2);
          radarCtx.fill();
        }
      }
    }

    // Center boat heading triangle
    radarCtx.fillStyle = '#f8fafc';
    radarCtx.beginPath();
    radarCtx.moveTo(cx, cy - 6);
    radarCtx.lineTo(cx - 4.5, cy + 5);
    radarCtx.lineTo(cx + 4.5, cy + 5);
    radarCtx.closePath();
    radarCtx.fill();

    // Update sonar telemetry badges
    const nearby = countNearbyRadarDots(state.boatX, state.boatZ, 36);
    const hdgDeg = ((Math.round(-state.boatHeading * 180 / Math.PI) % 360) + 360) % 360;
    if (elRadarHdg) elRadarHdg.textContent = `${String(hdgDeg).padStart(3, '0')}°`;
    if (elRadarDots) elRadarDots.textContent = `${nearby.count} dot${nearby.count === 1 ? '' : 's'} near`;
    if (elRadarStatus) {
      elRadarStatus.className = 'radar-status';
      if (nearby.count === 0) {
        elRadarStatus.textContent = 'NO TARGETS';
      } else if (nearby.count <= 2) {
        elRadarStatus.textContent = 'LIGHT'; elRadarStatus.classList.add('low');
      } else if (nearby.count <= 5) {
        elRadarStatus.textContent = 'ACTIVE'; elRadarStatus.classList.add('med');
      } else {
        elRadarStatus.textContent = 'DENSE SHOAL'; elRadarStatus.classList.add('high');
      }
    }
  }

  // --- Real-Life Cape Town Species Fight AI Profiles (sprint speed, endurance, leaps, lateral sweeps & headshakes) ---
  const FISH_AI = {
    hottentot: { style: 'Reef Darter',      sprintSpd: 0.95, sprintDur: [0.7, 1.3], restDur: [1.5, 2.3], lateral: 0.85, headShake: 0.70, jumpChance: 0.03, depthBias: 0.65, staminaDrain: 0.22, restRegen: 0.02 },
    elf:       { style: 'Acrobatic Leaper', sprintSpd: 1.38, sprintDur: [0.8, 1.5], restDur: [1.1, 1.9], lateral: 1.25, headShake: 1.65, jumpChance: 0.85, depthBias: 0.10, staminaDrain: 0.17, restRegen: 0.02 },
    snoek:     { style: 'Slash & Leap',     sprintSpd: 1.52, sprintDur: [1.0, 1.8], restDur: [1.1, 1.8], lateral: 1.32, headShake: 1.55, jumpChance: 0.72, depthBias: 0.15, staminaDrain: 0.14, restRegen: 0.025 },
    galjoen:   { style: 'Side-On Power',    sprintSpd: 1.24, sprintDur: [1.1, 1.9], restDur: [1.2, 2.0], lateral: 1.48, headShake: 1.10, jumpChance: 0.06, depthBias: 0.50, staminaDrain: 0.11, restRegen: 0.03 },
    red_roman: { style: 'Reef Diver',       sprintSpd: 1.18, sprintDur: [0.9, 1.5], restDur: [1.4, 2.2], lateral: 0.72, headShake: 0.85, jumpChance: 0.02, depthBias: 0.90, staminaDrain: 0.16, restRegen: 0.02 },
    steenbras: { style: 'Long Runner',      sprintSpd: 1.42, sprintDur: [1.6, 2.5], restDur: [1.2, 2.0], lateral: 1.08, headShake: 1.05, jumpChance: 0.22, depthBias: 0.35, staminaDrain: 0.10, restRegen: 0.035 },
    geelbek:   { style: 'Flash Cruiser',    sprintSpd: 1.48, sprintDur: [1.3, 2.2], restDur: [1.1, 1.8], lateral: 1.18, headShake: 1.28, jumpChance: 0.34, depthBias: 0.25, staminaDrain: 0.12, restRegen: 0.03 },
    kob:       { style: 'Heavy Bulldog',    sprintSpd: 1.18, sprintDur: [1.4, 2.4], restDur: [1.4, 2.2], lateral: 0.65, headShake: 1.38, jumpChance: 0.04, depthBias: 0.78, staminaDrain: 0.095, restRegen: 0.04 },
    yellowtail:{ style: 'Pelagic Sprinter', sprintSpd: 1.72, sprintDur: [1.8, 3.0], restDur: [0.9, 1.5], lateral: 1.22, headShake: 1.18, jumpChance: 0.14, depthBias: 0.40, staminaDrain: 0.085, restRegen: 0.05 },
    tuna:      { style: 'Deep Powerhouse',  sprintSpd: 1.65, sprintDur: [2.2, 3.6], restDur: [0.9, 1.4], lateral: 0.88, headShake: 1.05, jumpChance: 0.08, depthBias: 0.85, staminaDrain: 0.055, restRegen: 0.065 }
  };

  // --- Realistic Rig Matching + Sonar Shoal Density Roll Logic ---
  function rollCastOutcome() {
    const hook = GEAR.hooks[state.equipped.hooks] || GEAR.hooks[0];
    const bait = GEAR.baits[state.equipped.baits] || GEAR.baits[0];
    const pool = SPECIES.filter(s => s.zones.includes(state.zone));
    let bestMatchCount = 0;
    for (const sp of pool) {
      const baitMatch = bait.targets.includes(sp.id);
      const hookOverlap = sp.maxW >= hook.minW && sp.minW <= hook.maxW;
      if (baitMatch && hookOverlap) bestMatchCount += 1.0;
      else if (baitMatch || hookOverlap) bestMatchCount += 0.35;
    }
    const matchQuality = THREE.MathUtils.clamp(bestMatchCount / Math.max(1.2, pool.length * 0.55), 0.18, 1.0);
    const twitchBonus = state.castTwitchBoost * 0.20;
    const sonar = countNearbyRadarDots(state.lurePos.x, state.lurePos.z, 38);
    // Direct sonar coupling: 0 dots -> very low stray chance (~0.02-0.06); dense shoal -> up to 0.96!
    const sonarFactor = sonar.count === 0
      ? 0.04
      : THREE.MathUtils.clamp(0.28 + Math.min(sonar.count, 8) * 0.095, 0.28, 1.0);
    const biteChance = THREE.MathUtils.clamp((0.18 + matchQuality * 0.62 + twitchBonus) * sonarFactor, 0.02, 0.96);
    if (Math.random() > biteChance) {
      const reason = sonar.count === 0
        ? 'Dead water — switch to Drive mode and find green dots on the sonar!'
        : bestMatchCount < 0.8
          ? 'No takers on this rig — match hook size & bait to this spot.'
          : 'Quiet drift… try twitching your lure or driving closer to a denser shoal!';
      return { kind: 'miss', reason };
    }
    const fish = pickFishForZone();
    if (fish.weight > hook.maxW * 1.18) {
      return { kind: 'too_small_hook', fish };
    }
    if (fish.weight < hook.minW * 0.72) {
      return { kind: 'too_big_hook', fish };
    }
    return { kind: 'bite', fish };
  }

  function pickFishForZone() {
    const hook = GEAR.hooks[state.equipped.hooks] || GEAR.hooks[0];
    const bait = GEAR.baits[state.equipped.baits] || GEAR.baits[0];
    const pool = SPECIES.filter(s => s.zones.includes(state.zone));
    const weights = pool.map(sp => {
      const baitMatch = bait.targets.includes(sp.id) ? 3.2 : 0.7;
      const hookOverlap = (sp.maxW >= hook.minW && sp.minW <= hook.maxW) ? 2.4 : 0.55;
      let rarityW = 1.0;
      if (sp.rarity === 'common') rarityW = 3.2;
      else if (sp.rarity === 'uncommon') rarityW = 2.2 + bait.rareBonus * 1.5;
      else if (sp.rarity === 'rare') rarityW = 1.2 + bait.rareBonus * 2.4;
      else rarityW = 0.5 + bait.rareBonus * 3.0;
      return rarityW * baitMatch * hookOverlap;
    });
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum, chosen = pool[0];
    for (let i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { chosen = pool[i]; break; } }
    const rawW = chosen.minW + Math.pow(Math.random(), 1.32) * (chosen.maxW - chosen.minW);
    const weight = Math.round(Math.min(chosen.maxW * 1.15, rawW * (0.94 + Math.random() * 0.16) * bait.sizeBonus) * 10) / 10;
    return { species: chosen, weight, value: Math.round(weight * chosen.pricePerKg) };
  }

  // --- Input: Walk Pad Joystick + WASD + Tap/Hold to Cast/Reel ---
  const walkPad = document.getElementById('walk-pad');
  const walkKnob = document.getElementById('walk-knob');
  let joyActive = false, joyId = null;

  function updateJoy(clientX, clientY) {
    const rect = walkPad.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.34;
    let dx = clientX - cx, dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
    state.joyX = dx / maxR;
    state.joyY = dy / maxR;
    walkKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  }
  walkPad.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); initAudio();
    joyActive = true; joyId = e.pointerId;
    walkPad.classList.add('active');
    walkPad.setPointerCapture(e.pointerId);
    updateJoy(e.clientX, e.clientY);
  });
  walkPad.addEventListener('pointermove', (e) => {
    if (!joyActive || e.pointerId !== joyId) return;
    e.stopPropagation(); updateJoy(e.clientX, e.clientY);
  });
  const endJoy = (e) => {
    if (!joyActive || (e && e.pointerId !== joyId)) return;
    joyActive = false; state.joyX = 0; state.joyY = 0;
    walkPad.classList.remove('active');
    walkKnob.style.transform = 'translate(0, 0)';
  };
  walkPad.addEventListener('pointerup', endJoy);
  walkPad.addEventListener('pointercancel', endJoy);

  window.addEventListener('keydown', (e) => {
    state.keys[e.code] = true;
    if (e.code === 'KeyE' && !e.repeat && state.started && !state.activeModal) {
      toggleMode();
    }
    if (e.code === 'Space' && !e.repeat && state.started && !state.activeModal && state.mode === 'fishing') {
      e.preventDefault(); handlePressStart({ target: canvas });
    }
  });
  window.addEventListener('keyup', (e) => {
    state.keys[e.code] = false;
    if (e.code === 'Space') handlePressEnd();
  });

  function handlePressStart(e) {
    if (!state.started || state.activeModal || state.mode !== 'fishing') return;
    if (e.target && e.target.closest('button, .modal, .hud-top, .hud-menu, .hud-menu-backdrop, .walk-pad')) return;
    initAudio(); state.pointerDown = true;
    if (state.phase === 'idle') {
      state.phase = 'charging'; state.castPower = 0; state.castDir = 1;
      elCastMeter.classList.add('active'); elPrompt.classList.add('hidden');
    } else if (state.phase === 'waiting') {
      state.waitTimer = Math.max(0.2, state.waitTimer - 0.72);
      state.castTwitchBoost = Math.min(1.0, state.castTwitchBoost + 0.25);
      spawnRipple(state.lurePos.x, state.lurePos.z, 2.0);
      playTone(320, 0.08, 'sine', 0.05, 420);
    }
  }
  function handlePressEnd() {
    state.pointerDown = false;
    if (state.phase === 'charging') { elCastMeter.classList.remove('active'); startCast(); }
  }
  function boatLocalToWorld(lx, ly, lz, outVec) {
    const c = Math.cos(state.boatHeading), sn = Math.sin(state.boatHeading);
    outVec.set(
      state.boatX + lx * c + lz * sn,
      ly,
      state.boatZ - lx * sn + lz * c
    );
    return outVec;
  }

  function startCast() {
    const rod = GEAR.rods[state.equipped.rods];
    const dist = 10 + state.castPower * (20 + rod.castBonus);
    const spread = state.walkX * 1.4 + (Math.random() - 0.5) * 3.0;
    state.phase = 'casting'; state.castTime = 0;
    state.castStart.copy(rodTipWorld);
    boatLocalToWorld(spread, 0, Math.max(10, dist + state.walkZ * 0.4), state.castTarget);
    lureGroup.visible = true; lureGroup.position.copy(state.castStart);
    sfx.cast(); elPrompt.textContent = 'Casting...'; elPrompt.classList.remove('hidden');
  }
  canvas.addEventListener('pointerdown', handlePressStart);
  window.addEventListener('pointerup', handlePressEnd);
  window.addEventListener('pointercancel', handlePressEnd);

  // --- Bite Cutscene, Landing & Line Snap ---
  function triggerBiteScene() {
    if (!state.activeFish) state.activeFish = pickFishForZone();
    state.phase = 'bite_scene'; state.biteTimer = 0; state.struck = null; state.sweet = 0; state.fightT = 0; buzz([60,40,120]);
    const dxB = state.lurePos.x - state.boatX;
    const dzB = state.lurePos.z - state.boatZ;
    state.activeFishDist = Math.max(11, Math.hypot(dxB, dzB));
    state.activeFishAngle = Math.atan2(dxB, dzB);
    state.tension = 0.28; state.redZoneTime = 0;
    state.fishBurst = true; state.fishBurstTimer = 1.15; state.fishStamina = 1.0; state.fishMode = 'fight_burst';

    clearActiveFishMesh();
    const sp = state.activeFish.species;
    const sizeScale = Math.min(2.1, 0.88 + (state.activeFish.weight / sp.maxW) * 1.12);
    activeFishMesh = createFishMesh(sp, sizeScale);
    activeFishMesh.position.set(state.lurePos.x, -1.8, state.lurePos.z + 2.5);
    scene.add(activeFishMesh);

    elBiteOverlay.classList.add('active'); elPrompt.classList.add('hidden');
    sfx.bite();
    spawnSplash(state.lurePos.x, getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime), state.lurePos.z, 26, 7.5);
  }

  function landFish() {
    const caught = state.activeFish;
    clearActiveFishMesh(); lureGroup.visible = false;
    elFightPanel.classList.remove('active', 'danger');
    state.phase = 'showcase'; state.pendingCatch = caught;

    const tags = applyBonuses(caught);
    const prev = state.catchLog[caught.species.id];
    const isRecord = !prev || caught.weight > prev.maxW;
    if (!prev) state.catchLog[caught.species.id] = { count: 1, maxW: caught.weight };
    else { prev.count++; if (caught.weight > prev.maxW) prev.maxW = caught.weight; }
    saveState();

    document.getElementById('catch-rarity').textContent = caught.species.rarity;
    document.getElementById('catch-rarity').className = 'catch-rarity rarity-' + caught.species.rarity;
    document.getElementById('catch-name').textContent = caught.species.name;
    document.getElementById('catch-desc').textContent = (tags.length ? '★ ' + tags.join(' · ') + '. ' : '') + caught.species.desc;
    document.getElementById('catch-weight').textContent = caught.weight.toFixed(1) + ' kg';
    document.getElementById('catch-value').textContent = formatR(caught.value);
    document.getElementById('catch-record').textContent = isRecord ? 'NEW PB!' : prev.maxW.toFixed(1) + ' kg';
    openModal('catch-modal'); showCatchPreview(caught.species, caught.weight);
    sfx.catchFanfare(); updateHUD();
  }

  function snapLine() {
    state.streak = 0; buzz(300); saveState(); updateChip();
    sfx.snap(); clearActiveFishMesh(); lureGroup.visible = false;
    elFightPanel.classList.remove('active', 'danger');
    showToast('Line snapped! Ease off when tension hits red.');
    state.phase = 'idle'; state.rodFlex = 0; state.tension = 0;
    elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
    elPrompt.classList.remove('hidden');
  }

  // --- Modals ---
  function openModal(id) { if (typeof setHudMenuOpen === 'function') setHudMenuOpen(false); state.activeModal = id; document.getElementById(id).classList.add('open'); if (id === 'market-modal') document.body.classList.add('in-market'); }
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (state.activeModal === id) state.activeModal = null;
    if (id === 'market-modal') document.body.classList.remove('in-market');
    if (id === 'catch-modal' && state.phase === 'showcase') {
      state.phase = 'idle'; elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk'; elPrompt.classList.remove('hidden');
    }
  }
  document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.dataset.close)));

  function renderShop() {
    const body = document.getElementById('shop-body');
    const tab = state.shopTab; body.innerHTML = '';
    GEAR[tab].forEach(item => {
      const owned = state.owned[tab].includes(item.id);
      const eq = state.equipped[tab] === item.id;
      const card = document.createElement('div'); card.className = 'item-card' + (eq ? ' equipped' : '');
      const info = document.createElement('div'); info.className = 'item-info';
      info.innerHTML = `<h4>${item.name}</h4><p>${item.desc}</p>`;
      const btn = document.createElement('button');
      if (eq) { btn.className = 'buy-btn owned'; btn.textContent = 'Equipped'; }
      else if (owned) {
        btn.className = 'buy-btn secondary'; btn.textContent = 'Equip';
        btn.onclick = () => {
          state.equipped[tab] = item.id;
          if (tab === 'boats') rebuildBoat();
          updateRodVisual(0); saveState(); renderShop(); showToast(`Equipped ${item.name}`);
        };
      } else {
        btn.className = 'buy-btn'; btn.textContent = formatR(item.price); btn.disabled = state.money < item.price;
        btn.onclick = () => {
          if (state.money < item.price) return;
          state.money -= item.price; state.owned[tab].push(item.id); state.equipped[tab] = item.id;
          if (tab === 'boats') { rebuildBoat(); showToast(`Bought ${item.name}! Unlocked ${item.id === 1 ? 'False Bay Reefs' : 'Cape Point Deep'}`); }
          else showToast(`Bought ${item.name}`);
          sfx.cash(); updateRodVisual(0); saveState(); updateHUD(); renderShop();
        };
      }
      card.append(info, btn); body.appendChild(card);
    });
  }

  function renderMarket() {
    const body = document.getElementById('market-body'); body.innerHTML = '';
    if (state.marketTab === 'livewell') {
      const totalVal = state.livewell.reduce((s, f) => s + f.value, 0);
      const bar = document.createElement('div'); bar.className = 'sell-all-bar';
      bar.innerHTML = `<div><strong>${state.livewell.length} fish</strong> in livewell<br><span style="font-size:12px;color:#9ef2b8;">Total value: ${formatR(totalVal)}</span></div>`;
      const sellAll = document.createElement('button'); sellAll.className = 'buy-btn'; sellAll.textContent = 'Sell All'; sellAll.disabled = state.livewell.length === 0;
      sellAll.onclick = () => { state.money += totalVal; state.livewell = []; sfx.cash(); saveState(); updateHUD(); renderMarket(); showToast(`Sold catch for ${formatR(totalVal)}!`); };
      bar.appendChild(sellAll); body.appendChild(bar);
      if (state.livewell.length === 0) {
        const empty = document.createElement('p'); empty.style.cssText = 'color:#9fc4dc;font-size:13px;text-align:center;padding:24px 0;';
        empty.textContent = 'Your fish box is empty. Head out and cast!'; body.appendChild(empty);
      } else {
        state.livewell.forEach((f, idx) => {
          const card = document.createElement('div'); card.className = 'item-card';
          card.innerHTML = `<div class="item-info"><h4>${f.species.name} (${f.weight.toFixed(1)} kg)</h4><p>${f.species.rarity.toUpperCase()} · ${formatR(f.value)}</p></div>`;
          const b = document.createElement('button'); b.className = 'buy-btn'; b.textContent = 'Sell';
          b.onclick = () => { state.money += f.value; state.livewell.splice(idx, 1); sfx.cash(); saveState(); updateHUD(); renderMarket(); };
          card.appendChild(b); body.appendChild(card);
        });
      }
    } else if (state.marketTab === 'log') {
      SPECIES.forEach(sp => {
        const rec = state.catchLog[sp.id];
        const card = document.createElement('div'); card.className = 'item-card' + (rec ? ' equipped' : '');
        card.innerHTML = `<div class="item-info"><h4>${rec ? sp.name : '??? (' + sp.rarity + ')'}</h4><p>${rec ? `Caught: ${rec.count} · Best: ${rec.maxW.toFixed(1)} kg · ~${formatR(sp.pricePerKg)}/kg` : sp.desc}</p></div>`;
        body.appendChild(card);
      });
    } else {
      ZONES.forEach(z => {
        const unlocked = state.equipped.boats >= z.minBoat; const active = state.zone === z.id;
        const card = document.createElement('div'); card.className = 'item-card' + (active ? ' equipped' : '');
        card.innerHTML = `<div class="item-info"><h4>${z.name}</h4><p>${z.desc}</p></div>`;
        const b = document.createElement('button');
        if (active) { b.className = 'buy-btn owned'; b.textContent = 'Here'; }
        else if (unlocked) {
          b.className = 'buy-btn secondary'; b.textContent = 'Sail Here';
          b.onclick = () => { state.zone = z.id; saveState(); updateHUD(); renderMarket(); showToast(`Anchored at ${z.name}`); };
        } else { b.className = 'buy-btn'; b.disabled = true; b.textContent = 'Boat Req.'; }
        card.appendChild(b); body.appendChild(card);
      });
    }
  }

  document.getElementById('btn-shop').addEventListener('click', () => { initAudio(); renderShop(); openModal('shop-modal'); });
  // --- Verified Real-World Cape Town Fish Library Data (SAAMBR/ORI, SANBI, Two Oceans Aquarium, FishingBooker) ---
  const FISH_LIBRARY = {
    hottentot: {
      sci: 'Pachymetopon blochii',
      size: 'Common 22–38 cm · Max 54 cm (2.7 kg)',
      habitat: 'Kelp forests & rocky reefs to 55 m (Angola to Port Alfred; most abundant Port Nolloth to Cape Agulhas).',
      diet: 'Omnivorous: mainly algae plus amphipods, crabs, shrimps, worms, molluscs, urchins & redbait.',
      season: 'Year-round resident; feeding peaks on rising tides.',
      behavior: 'A plump, bronze-grey resident seabream with five rows of incisors. Travels in small shoals around Ecklonia kelp beds and subtidal reefs. When hooked, it darts sharply toward rocky cover and uses its deep body to resist being lifted.',
      sassi: 'green',
      sassiLabel: 'SASSI Green · Least Concern',
      regs: 'Min size 22 cm TL · Bag limit 10/day · No closed season.',
      sourceLabel: 'SAAMBR / ORI Fish Fact Sheet',
      sourceUrl: 'https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Hottentot-ZC-LB.pdf'
    },
    elf: {
      sci: 'Pomatomus saltatrix',
      size: 'Common 0.5–2 kg · Max 100 cm (10.3 kg)',
      habitat: 'Pelagic shoaler over sand & rock, surf zone down to 100 m.',
      diet: 'Voracious piscivore targeting anchovies, pilchards, crustaceans & squid.',
      season: 'Common in Cape waters summer–autumn (migrates toward KZN winter–spring).',
      behavior: 'Also called shad, tailor, or bluefish. Aggressive, razor-toothed predator that hunts in packs and attacks baitfish fiercely. Known for explosive surface strikes, rapid headshakes, and acrobatic leaps when hooked.',
      sassi: 'orange',
      sassiLabel: 'SASSI Orange (Cape) · Vulnerable (IUCN)',
      regs: 'Min size 30 cm TL · Bag limit 4/day · Closed season 1 Oct – 30 Nov.',
      sourceLabel: 'SAAMBR / ORI Elf Fact Sheet',
      sourceUrl: 'https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Elf-1.pdf'
    },
    snoek: {
      sci: 'Thyrsites atun',
      size: 'Common 2–6 kg · Up to ~120 cm',
      habitat: 'Cool mid-water coastal & offshore shelf off the West Coast, Hout Bay & False Bay.',
      diet: 'Fast-swimming predator chasing pilchard, anchovy & small pelagic fish.',
      season: 'Iconic Cape winter run (peak May–Aug), though shoals appear year-round.',
      behavior: 'Known as the “Barracuda of the South” for its elongated silver blade body, projecting lower jaw, and razor-sharp teeth. Strikes lures and bait aggressively at speed and leaps explosively out of the water when hooked.',
      sassi: 'green',
      sassiLabel: 'Iconic Cape Linefish',
      regs: 'Handle with care — extremely sharp teeth. Check current DFFE recreational limits.',
      sourceLabel: 'FishingBooker Cape Town Guide',
      sourceUrl: 'https://fishingbooker.com/blog/cape-town-fishing/'
    },
    galjoen: {
      sci: 'Dichistius capensis',
      size: 'Common 1–2 kg (35–45 cm) · SA record 6.5 kg',
      habitat: 'Turbulent white water over rock ledges & mixed sandy surf grounds.',
      diet: 'Brown mussels, redbait, barnacles & seaweed.',
      season: 'Open season 1 Mar – 14 Oct (peak winter storm swells).',
      behavior: 'South Africa’s national fish. Deep-bodied, flat-sided, and fiercely adapted to heavy foam and surge. Fights doggedly side-on to the angler, using breaking waves and rocky structure to wrench free.',
      sassi: 'red',
      sassiLabel: 'No Sale · Protected Season',
      regs: 'Min size 35 cm · Bag limit 2/day · Closed season 15 Oct – end Feb.',
      sourceLabel: 'Baitline Galjoen Guide',
      sourceUrl: 'https://baitline.co.za/fishing-guide/galjoen/'
    },
    red_roman: {
      sci: 'Chrysoblephus laticeps',
      size: 'Common 1–3.5 kg · Max ~50 cm',
      habitat: 'Resident shallow & mid-depth rocky reefs, notably across False Bay.',
      diet: 'Crabs, small octopus, molluscs, worms & reef invertebrates.',
      season: 'Caught best May–Oct along False Bay rocky drops.',
      behavior: 'Brilliant orange-red reef bream marked with bold white vertical saddle bars and a pale blue-rimmed eye. A territorial bottom dweller that strikes solidly and immediately dives hard back toward reef crevices.',
      sassi: 'orange',
      sassiLabel: 'Resident Reef Bream',
      regs: 'Slow-growing resident reef species — release undersized or extra fish promptly.',
      sourceLabel: 'Wikipedia · Chrysoblephus laticeps',
      sourceUrl: 'https://en.wikipedia.org/wiki/Chrysoblephus_laticeps'
    },
    steenbras: {
      sci: 'Lithognathus lithognathus',
      size: 'Common 2–6 kg · Historic >15 kg',
      habitat: 'Surf zone, sandy beaches & estuary flats.',
      diet: 'Uses its elongated snout to dig sand & mud for prawns, worms & shellfish.',
      season: 'Cooler water pushes and surf-zone runs; heavily depleted stock.',
      behavior: 'Recognized by its gleaming silver flanks, faint vertical bars, and long probing snout. Takes bait carefully before launching long, determined runs across shallow flats and surf gutters on light tackle.',
      sassi: 'red',
      sassiLabel: 'Collapsed Stock · Catch & Release Encouraged',
      regs: 'Min size 60 cm · Bag limit 1/day · No sale.',
      sourceLabel: 'Garden Route Fishing · White Steenbras',
      sourceUrl: 'https://gardenroutefishing.co.za/species/white-steenbras'
    },
    geelbek: {
      sci: 'Atractoscion aequidens',
      size: 'Typical ~90 cm · Max 130 cm (14.9–25 kg)',
      habitat: 'Shoals over sand, rocky reefs, wrecks & pinnacles at 15–200 m (Cape Point to Mozambique).',
      diet: 'Adults feed on sardines, mackerel & maasbanker; juveniles eat mysid shrimps & anchovies.',
      season: 'Migrates to KZN to spawn (Aug–Nov); returns to Western Cape in summer.',
      behavior: 'Also called Cape salmon for its streamlined iridescent blue-copper body and vivid yellow jaws and inner gill covers. Forms dense offshore schools and cruises powerfully over reefs and wrecks when hooked.',
      sassi: 'red',
      sassiLabel: 'SASSI Red · Near Threatened (IUCN)',
      regs: 'Min size 60 cm TL · Bag limit 2/day · No closed season.',
      sourceLabel: 'SAAMBR / ORI Geelbek Fact Sheet',
      sourceUrl: 'https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Sheet-Geelbek.pdf'
    },
    kob: {
      sci: 'Argyrosomus inodorus',
      size: 'Common 3–14 kg · Max 145 cm (36.3 kg)',
      habitat: 'Moderate to low-profile reefs 2–120 m in the SW Cape; juveniles in shallow sandy bays (5–10 m).',
      diet: 'Pelagic fish, shrimp & squid.',
      season: 'Inshore (<60 m) in summer; disperses deeper offshore in winter.',
      behavior: 'Silver kabeljou (mild meagre) can live up to 25 years in South Africa. A heavy, bulldog-style bottom fighter that relies on deep weight, slow stubborn thumps, and broad headshakes rather than leaps.',
      sassi: 'red',
      sassiLabel: 'SASSI Red · Vulnerable (IUCN)',
      regs: 'Min size 50 cm TL (boat/west of Agulhas) · Bag limit 5/day (max 1 over 110 cm).',
      sourceLabel: 'SAAMBR / ORI Silver Kob Fact Sheet',
      sourceUrl: 'https://saambr.org.za/wp-content/uploads/2023/03/ORI-Fish-Fact-Silver-Kob-ZC-LB.pdf'
    },
    yellowtail: {
      sci: 'Seriola lalandi',
      size: 'Common 5–16 kg · Fast schooling pelagic',
      habitat: 'Open coastal reefs, kelp points & offshore currents off Cape Point and False Bay.',
      diet: 'Schooling baitfish including pilchards, anchovies & squid.',
      season: 'Best during summer & warm Agulhas current pushes.',
      behavior: 'Known as the “Pride of Cape Town,” featuring a bold golden-yellow lateral stripe and deeply forked crescent tail. An explosive, high-speed pelagic sprinter that melts reel drags on long blistering horizontal runs.',
      sassi: 'green',
      sassiLabel: 'Pride of Cape Town · Sportfish',
      regs: 'Popular spinning, jigging, trolling & live-bait target; check current DFFE bag limits.',
      sourceLabel: 'Two Oceans Aquarium · Yellowtail',
      sourceUrl: 'https://www.aquarium.co.za/animals/giant-yellowtail-cape-yellowtail'
    },
    tuna: {
      sci: 'Thunnus albacares',
      size: 'Common 13–42+ kg offshore Cape Point',
      habitat: 'Deep offshore bluewater canyon off Cape Point along warm Agulhas current edges.',
      diet: 'Pilchards, mackerel, flying fish, squid & offshore crustaceans.',
      season: 'Nov–Jun when warm Agulhas water pushes closer to Cape Point.',
      behavior: 'Built for sustained high-speed endurance in open ocean. When hooked off the Canyon, yellowfin tuna turn broadside and make relentless, deep downward surges that test both drag and angler stamina.',
      sassi: 'orange',
      sassiLabel: 'Offshore Canyon Apex Pelagic',
      regs: 'Deep-water sportfisher prize; observe SA recreational tuna permit & bag limits.',
      sourceLabel: 'FishingBooker Cape Town Guide',
      sourceUrl: 'https://fishingbooker.com/blog/cape-town-fishing/'
    }
  };

  let libScene = null, libCam = null, libFish = null, libFishPivot = null;
  let libSelectedId = SPECIES[0].id;
  let libYaw = Math.PI * 0.16, libPitch = 0.08, libZoom = 3.2;
  let libDragging = false, libLastX = 0, libLastY = 0, libLastInteract = 0;
  let libInputBound = false, libTarget = null, libPixels = null, libImgData = null;

  function ensureLibViewer() {
    const host = document.getElementById('lib-stage');
    const c = document.getElementById('lib-canvas');
    if (!libScene) {
      libScene = new THREE.Scene();
      libScene.background = new THREE.Color(0x0b2a40);
      libCam = new THREE.PerspectiveCamera(38, 2.1, 0.1, 30);
      libScene.add(new THREE.HemisphereLight(0xe6f7ff, 0x16415c, 1.45));
      const key = new THREE.DirectionalLight(0xfff6e5, 2.05);
      key.position.set(4.5, 5.2, 5.5);
      libScene.add(key);
      const rim = new THREE.DirectionalLight(0x7be0ff, 1.25);
      rim.position.set(-4.5, 2.2, -3.5);
      libScene.add(rim);
      const bounce = new THREE.DirectionalLight(0x4a9ab8, 0.65);
      bounce.position.set(0, -4, 3);
      libScene.add(bounce);
      libFishPivot = new THREE.Group();
      libScene.add(libFishPivot);
    }
    if (!libInputBound && host) {
      libInputBound = true;
      host.addEventListener('pointerdown', (e) => {
        libDragging = true;
        libLastX = e.clientX;
        libLastY = e.clientY;
        libLastInteract = performance.now();
        try { host.setPointerCapture(e.pointerId); } catch (_) {}
      });
      host.addEventListener('pointermove', (e) => {
        if (!libDragging) return;
        const dx = e.clientX - libLastX;
        const dy = e.clientY - libLastY;
        libLastX = e.clientX;
        libLastY = e.clientY;
        libYaw += dx * 0.011;
        libPitch = THREE.MathUtils.clamp(libPitch + dy * 0.008, -0.58, 0.58);
        libLastInteract = performance.now();
      });
      const endDrag = () => { libDragging = false; libLastInteract = performance.now(); };
      host.addEventListener('pointerup', endDrag);
      host.addEventListener('pointercancel', endDrag);
      host.addEventListener('wheel', (e) => {
        e.preventDefault();
        libZoom = THREE.MathUtils.clamp(libZoom + e.deltaY * 0.0022, 1.8, 5.6);
        libLastInteract = performance.now();
      }, { passive: false });
    }
    if (host && c) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(240, Math.floor(host.clientWidth || 560));
      const h = Math.max(180, Math.floor(host.clientHeight || 268));
      const pw = Math.floor(w * dpr), ph = Math.floor(h * dpr);
      if (c.width !== pw || c.height !== ph) {
        c.width = pw;
        c.height = ph;
      }
      libCam.aspect = w / h;
      libCam.updateProjectionMatrix();
    }
  }

  function renderLibFishFrame(dt, elapsedTime) {
    if (!libScene || !libCam || !libFish || !libFishPivot) return;
    const host = document.getElementById('lib-stage');
    const c = document.getElementById('lib-canvas');
    if (!host || !c) return;
    const dpr = 1;
    const w = Math.max(240, Math.floor(host.clientWidth || 560));
    const h = Math.max(180, Math.floor(host.clientHeight || 268));
    const pw = Math.floor(w * dpr), ph = Math.floor(h * dpr);
    if (c.width !== pw || c.height !== ph) { c.width = pw; c.height = ph; }
    if (!libTarget || libTarget.width !== pw || libTarget.height !== ph) {
      if (libTarget) libTarget.dispose();
      libTarget = new THREE.WebGLRenderTarget(pw, ph, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat });
      libPixels = new Uint8Array(pw * ph * 4);
      libImgData = c.getContext('2d').createImageData(pw, ph);
    }

    if (!libDragging && (performance.now() - libLastInteract) > 1500) {
      libYaw += dt * 0.62;
    }
    libFishPivot.rotation.set(libPitch, libYaw, Math.sin(elapsedTime * 1.55) * 0.045);
    libCam.aspect = w / h;
    libCam.position.set(0, 0.12, libZoom);
    libCam.lookAt(0, 0, 0);
    libCam.updateProjectionMatrix();
    animateFishSwimming(libFish, elapsedTime, 0.72, 'caught');

    // Render on the MAIN WebGL renderer into an offscreen target (shares all textures, zero extra WebGL context!)
    const prevRT = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    renderer.autoClear = true;
    renderer.setRenderTarget(libTarget);
    renderer.clear();
    renderer.render(libScene, libCam);
    renderer.setRenderTarget(prevRT);
    renderer.autoClear = prevAutoClear;

    renderer.readRenderTargetPixels(libTarget, 0, 0, pw, ph, libPixels);
    const ctx = c.getContext('2d');
    const rowBytes = pw * 4;
    for (let y = 0; y < ph; y++) {
      const srcOff = (ph - 1 - y) * rowBytes;
      const dstOff = y * rowBytes;
      libImgData.data.set(libPixels.subarray(srcOff, srcOff + rowBytes), dstOff);
    }
    ctx.putImageData(libImgData, 0, 0);
  }

  function renderLibraryList() {
    const list = document.getElementById('lib-list');
    if (!list) return;
    list.innerHTML = '';
    SPECIES.forEach(sp => {
      const meta = FISH_LIBRARY[sp.id] || {};
      const rec = state.catchLog && state.catchLog[sp.id];
      const btn = document.createElement('button');
      btn.className = 'lib-item' + (sp.id === libSelectedId ? ' active' : '');
      btn.innerHTML = `
        <div class="lib-item-top">
          <span>${sp.name}</span>
          <span class="lib-dot ${sp.rarity}"></span>
        </div>
        <div class="lib-item-sci">${meta.sci || ''}</div>
        <div class="lib-item-meta">
          <span>${sp.rarity.toUpperCase()}</span>
          <span class="${rec ? 'lib-caught-tag' : 'lib-uncaught-tag'}">${rec ? `${rec.count}× · ${rec.maxW.toFixed(1)} kg` : 'Uncaught'}</span>
        </div>
      `;
      btn.addEventListener('click', () => selectLibrarySpecies(sp.id));
      list.appendChild(btn);
    });
  }

  function selectLibrarySpecies(id) {
    libSelectedId = id;
    const sp = SPECIES.find(s => s.id === id) || SPECIES[0];
    const meta = FISH_LIBRARY[sp.id] || {};
    const ai = FISH_AI[sp.id] || { style: 'Fighter', sprintSpd: 1.0, staminaDrain: 0.15, jumpChance: 0.1, lateral: 1.0, headShake: 1.0 };
    const rec = state.catchLog && state.catchLog[sp.id];

    renderLibraryList();
    ensureLibViewer();

    while (libFishPivot.children.length > 0) libFishPivot.remove(libFishPivot.children[0]);
    libFish = createFishMesh(sp, 1.0);
    libFishPivot.rotation.set(0, 0, 0);
    libFishPivot.add(libFish);
    libFish.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(libFish);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    libFish.position.sub(center);
    const radius = Math.max(size.x * 0.56, size.y * 0.95, size.z * 0.55, 0.65);
    const fitScale = 1.15 / radius;
    libFish.scale.setScalar(fitScale);
    libFish.position.multiplyScalar(fitScale);
    libYaw = Math.PI * 0.18;
    libPitch = 0.08;
    libZoom = 3.25;
    libLastInteract = 0;
    renderLibFishFrame(0, performance.now() * 0.001);

    const rarityColors = { common: '#9fd0e2', uncommon: '#6ee6b5', rare: '#7bbaff', epic: '#ffd166' };
    const badge = document.getElementById('lib-stage-rarity');
    badge.textContent = sp.rarity.toUpperCase();
    badge.style.color = rarityColors[sp.rarity] || '#fff';

    document.getElementById('lib-stage-rec').textContent = rec
      ? `Caught ${rec.count}× · Best ${rec.maxW.toFixed(2)} kg`
      : 'Not caught yet';
    document.getElementById('lib-name').textContent = sp.name;
    document.getElementById('lib-sci').textContent = meta.sci || '';
    document.getElementById('lib-style').textContent = ai.style;

    const zonesWrap = document.getElementById('lib-zones');
    zonesWrap.innerHTML = sp.zones.map(zId => {
      const z = ZONES.find(zz => zz.id === zId);
      return `<span class="lib-zone-chip">📍 ${z ? z.name : zId}</span>`;
    }).join('');

    const sprintPct = Math.round(THREE.MathUtils.clamp(((ai.sprintSpd - 0.8) / 1.0) * 100, 18, 100));
    const endurPct = Math.round(THREE.MathUtils.clamp(((0.24 - ai.staminaDrain) / 0.19) * 100, 15, 100));
    const leapPct = Math.round(THREE.MathUtils.clamp(ai.jumpChance * 100, 4, 100));
    const shakePct = Math.round(THREE.MathUtils.clamp((((ai.lateral + ai.headShake) * 0.5) - 0.5) / 1.05 * 100, 18, 100));

    document.getElementById('lib-bars').innerHTML = `
      <div class="lib-bar-row">
        <div class="lib-bar-label"><span>Sprint Speed</span><span>${sprintPct}%</span></div>
        <div class="lib-bar-track"><div class="lib-bar-fill" style="width:${sprintPct}%"></div></div>
      </div>
      <div class="lib-bar-row">
        <div class="lib-bar-label"><span>Stamina / Endurance</span><span>${endurPct}%</span></div>
        <div class="lib-bar-track"><div class="lib-bar-fill" style="width:${endurPct}%"></div></div>
      </div>
      <div class="lib-bar-row">
        <div class="lib-bar-label"><span>Aerial Leap Chance</span><span>${leapPct}%</span></div>
        <div class="lib-bar-track"><div class="lib-bar-fill warn" style="width:${leapPct}%"></div></div>
      </div>
      <div class="lib-bar-row">
        <div class="lib-bar-label"><span>Headshake & Surge</span><span>${shakePct}%</span></div>
        <div class="lib-bar-track"><div class="lib-bar-fill warn" style="width:${shakePct}%"></div></div>
      </div>
    `;

    const prefBaits = GEAR.baits.filter(b => b.targets.includes(sp.id)).map(b => b.name).join(', ') || 'General bait';
    document.getElementById('lib-facts').innerHTML = `
      <div class="lib-fact"><div class="lib-fact-k">Real-World Size</div><div class="lib-fact-v">${meta.size || `${sp.minW}–${sp.maxW} kg`}</div></div>
      <div class="lib-fact"><div class="lib-fact-k">Best Season</div><div class="lib-fact-v">${meta.season || 'Seasonal'}</div></div>
      <div class="lib-fact"><div class="lib-fact-k">Habitat & Depth</div><div class="lib-fact-v">${meta.habitat || 'Cape coastal waters'}</div></div>
      <div class="lib-fact"><div class="lib-fact-k">Diet</div><div class="lib-fact-v">${meta.diet || 'Marine prey'}</div></div>
      <div class="lib-fact" style="grid-column: 1 / -1;"><div class="lib-fact-k">Best In-Game Bait / Lure</div><div class="lib-fact-v">${prefBaits} · Market value: R${sp.pricePerKg}/kg</div></div>
    `;

    document.getElementById('lib-behavior').innerHTML = `<strong>Behavior & Fight:</strong> ${meta.behavior || sp.desc}`;
    document.getElementById('lib-reg').innerHTML = `
      <span class="lib-sassi ${meta.sassi || 'green'}">${meta.sassiLabel || 'SA Linefish'}</span>
      <span>${meta.regs || ''}</span>
    `;
    document.getElementById('lib-source').innerHTML = meta.sourceUrl
      ? `Source: <a href="${meta.sourceUrl}" target="_blank" rel="noopener noreferrer">${meta.sourceLabel}</a>`
      : '';
  }

  document.getElementById('btn-library').addEventListener('click', () => {
    initAudio();
    openModal('library-modal');
    requestAnimationFrame(() => selectLibrarySpecies(libSelectedId));
  });


  document.getElementById('btn-rig').addEventListener('click', () => { initAudio(); state.shopTab = 'baits'; document.querySelectorAll('#shop-tabs .tab-btn').forEach(x => x.classList.toggle('active', x.dataset.tab === 'baits')); renderShop(); openModal('shop-modal'); });
  document.getElementById('btn-market').addEventListener('click', () => { initAudio(); state.marketTab = 'livewell'; syncMarketTabs(); renderMarket(); openModal('market-modal'); });
  document.getElementById('btn-zone').addEventListener('click', () => { initAudio(); state.marketTab = 'zones'; syncMarketTabs(); renderMarket(); openModal('market-modal'); });
  const elBtnMode = document.getElementById('btn-mode');
  const elSpeedPill = document.getElementById('speed-pill');
  const elWalkHint = document.getElementById('walk-hint');

  function toggleMode() {
    initAudio();
    if (state.mode === 'fishing') {
      // Stow any active line cleanly before driving
      if (state.phase !== 'idle') {
        clearActiveFishMesh();
        lureGroup.visible = false;
        elFightPanel.classList.remove('active', 'danger');
        elCastMeter.classList.remove('active');
        elBiteOverlay.classList.remove('active');
        state.phase = 'idle';
        state.tension = 0;
        state.rodFlex = 0;
        showToast('Line stowed — Driving Mode');
      } else {
        showToast('Driving Mode — W/S Throttle, A/D Steer');
      }
      state.mode = 'driving';
      elBtnMode.textContent = '🎣 Fish';
      elBtnMode.classList.add('mode-active');
      elSpeedPill.classList.add('active');
      if (elRadarWrap) elRadarWrap.classList.add('active');
      elWalkHint.textContent = 'WASD / Drive';
      elPrompt.textContent = 'W/S Throttle · A/D Steer · E to Fish';
    } else {
      state.mode = 'fishing';
      elBtnMode.textContent = '🚤 Drive';
      elBtnMode.classList.remove('mode-active');
      elSpeedPill.classList.remove('active');
      if (elRadarWrap) elRadarWrap.classList.remove('active');
      elWalkHint.textContent = 'WASD / Walk';
      saveState();
      elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
      showToast('Fishing Mode — Position saved');
    }
  }
  elBtnMode.addEventListener('click', toggleMode);

  const elBtnMenu = document.getElementById('btn-menu');
  const elHudMenu = document.getElementById('hud-menu');
  const elHudMenuBackdrop = document.getElementById('hud-menu-backdrop');
  function setHudMenuOpen(open) {
    if (!elHudMenu || !elBtnMenu || !elHudMenuBackdrop) return;
    elHudMenu.classList.toggle('open', open);
    elHudMenuBackdrop.classList.toggle('open', open);
    elBtnMenu.classList.toggle('open', open);
    elBtnMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  elBtnMenu.addEventListener('pointerdown', e => e.stopPropagation());
  elBtnMenu.addEventListener('click', (e) => {
    e.stopPropagation(); initAudio();
    setHudMenuOpen(!elHudMenu.classList.contains('open'));
  });
  elHudMenu.addEventListener('pointerdown', e => e.stopPropagation());
  elHudMenuBackdrop.addEventListener('click', () => setHudMenuOpen(false));
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && elHudMenu.classList.contains('open')) setHudMenuOpen(false);
    if (e.code === 'KeyM' && state.started && !state.activeModal) setHudMenuOpen(!elHudMenu.classList.contains('open'));
  });

  document.getElementById('btn-sound').addEventListener('click', (e) => {
    state.soundOn = !state.soundOn;
    e.currentTarget.textContent = state.soundOn ? '🔊 Sound On' : '🔇 Muted';
    e.currentTarget.classList.toggle('active', state.soundOn);
    if (oceanGain) oceanGain.gain.value = state.soundOn ? 0.14 : 0;
    if (engineGain && !state.soundOn) engineGain.gain.value = 0;
  });
  function syncMarketTabs() { document.querySelectorAll('#market-tabs .tab-btn').forEach(b => b.classList.toggle('active', b.dataset.mtab === state.marketTab)); }
  document.querySelectorAll('#shop-tabs .tab-btn').forEach(b => b.addEventListener('click', () => {
    state.shopTab = b.dataset.tab; document.querySelectorAll('#shop-tabs .tab-btn').forEach(x => x.classList.toggle('active', x === b)); renderShop();
  }));
  document.querySelectorAll('#market-tabs .tab-btn').forEach(b => b.addEventListener('click', () => {
    state.marketTab = b.dataset.mtab; syncMarketTabs(); renderMarket();
  }));
  document.getElementById('btn-keep-fish').addEventListener('click', () => {
    if (state.pendingCatch) { state.livewell.push(state.pendingCatch); showToast(`Kept ${state.pendingCatch.species.name}`); state.pendingCatch = null; saveState(); updateHUD(); }
    closeModal('catch-modal');
  });
  document.getElementById('btn-sell-fish').addEventListener('click', () => {
    if (state.pendingCatch) { state.money += state.pendingCatch.value; sfx.cash(); showToast(`Sold for ${formatR(state.pendingCatch.value)}!`); state.pendingCatch = null; saveState(); updateHUD(); }
    closeModal('catch-modal');
  });
  function resetProgress() {
    try {
      localStorage.removeItem('cape_fishing_v2');
      localStorage.removeItem('cape_angler_v1');
    } catch (e) {}
    state.money = 150;
    state.livewell = [];
    state.catchLog = {};
    state.owned = { rods: [0], reels: [0], lines: [0], hooks: [0], baits: [0], boats: [0] };
    state.equipped = { rods: 0, reels: 0, lines: 0, hooks: 0, baits: 0, boats: 0 };
    state.zone = 'inshore';
    state.mode = 'fishing';
    state.phase = 'idle';
    state.boatX = 0; state.boatZ = 0; state.boatHeading = 0; state.boatSpeed = 0; state.boatBank = 0;
    state.walkX = 0; state.walkZ = 0.45;
    state.tension = 0; state.rodFlex = 0; state.pendingCatch = null;
    clearActiveFishMesh();
    lureGroup.visible = false;
    elFightPanel.classList.remove('active', 'danger');
    elCastMeter.classList.remove('active');
    elBiteOverlay.classList.remove('active');
    elBtnMode.textContent = '🚤 Drive';
    elBtnMode.classList.remove('mode-active');
    elSpeedPill.classList.remove('active');
    elWalkHint.textContent = 'WASD / Walk';
    elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
    elPrompt.classList.remove('hidden');
    rebuildBoat();
    updateRodVisual(0);
    updateHUD();
    renderShop();
    closeModal('reset-modal');
    closeModal('shop-modal');
    showToast('Progress reset! Back at Table Bay with R 150.');
  }

  document.getElementById('btn-reset-open').addEventListener('click', () => {
    openModal('reset-modal');
  });
  document.getElementById('btn-reset-cancel').addEventListener('click', () => {
    closeModal('reset-modal');
  });
  document.getElementById('btn-reset-confirm').addEventListener('click', resetProgress);

  document.getElementById('btn-start').addEventListener('click', () => {
    initAudio(); state.started = true; document.getElementById('start-screen').classList.add('hidden');
    showToast('Cape Fishing ready! Walk the deck or hold to cast.');
  });

  // --- Twin Curved Bow Spray Sheets (attached dynamically to the active boat's flared bow) ---
  function createBowSpraySheet(side) {
    const g = new THREE.PlaneGeometry(2.4, 1.35, 10, 6);
    const gp = g.attributes.position;
    for (let i = 0; i < gp.count; i++) {
      const u = (gp.getX(i) + 1.2) / 2.4; // 0 bow -> 1 aft
      const v = (gp.getY(i) + 0.675) / 1.35; // 0 water -> 1 crest
      // Arch outward and upward in a realistic peeling liquid curtain
      const outX = side * (u * 0.9 + v * 0.85 + v * v * 0.35);
      const liftY = v * (0.55 + Math.sin(u * Math.PI) * 0.85) - v * v * 0.25;
      const aftZ = -u * 2.2;
      gp.setXYZ(i, outX, liftY, aftZ);
    }
    g.computeVertexNormals();
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.5).normalize() }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime, uOpacity;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
        float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x), mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x), f.y); }
        void main() {
          if (uOpacity <= 0.01) discard;
          // Soft feathered edges on all 4 borders so sheet blends organically into ocean
          float uEdge = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.62, vUv.x);
          float vEdge = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.28, vUv.y);
          vec2 flow = vec2(vUv.x * 5.2 - uTime * 3.8, vUv.y * 4.4 - uTime * 1.4);
          float n = vn(flow) * 0.62 + vn(flow * 2.15 + 7.3) * 0.38;
          float wisps = smoothstep(0.24 + vUv.y * 0.34, 0.76 + vUv.y * 0.18, n + (1.0 - vUv.y) * 0.36);
          float alpha = uEdge * vEdge * wisps * uOpacity;
          if (alpha < 0.02) discard;
          float sunElev = clamp(normalize(uSunDir).y * 2.0, 0.18, 1.0);
          vec3 col = mix(vec3(0.62, 0.74, 0.82), vec3(0.92, 0.96, 0.99), sunElev);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    return new THREE.Mesh(g, mat);
  }
  const bowSprayL = createBowSpraySheet(-1);
  const bowSprayR = createBowSpraySheet(1);
  boatContainer.add(bowSprayL);
  boatContainer.add(bowSprayR);

  // --- Self-Contained HDR Bloom Post-Processing Pass (Zero External CDN Deps!) ---
  const dprNow = Math.min(window.devicePixelRatio || 1, 2);
  let rtW = Math.max(2, Math.floor(window.innerWidth * dprNow));
  let rtH = Math.max(2, Math.floor(window.innerHeight * dprNow));
  const rtParams = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat };
  let sceneRT = new THREE.WebGLRenderTarget(rtW, rtH, rtParams);
  let bloomRT_A = new THREE.WebGLRenderTarget(Math.max(2, Math.floor(rtW * 0.5)), Math.max(2, Math.floor(rtH * 0.5)), rtParams);
  let bloomRT_B = new THREE.WebGLRenderTarget(Math.max(2, Math.floor(rtW * 0.5)), Math.max(2, Math.floor(rtH * 0.5)), rtParams);

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postQuadGeo = new THREE.PlaneGeometry(2, 2);

  const brightPassMat = new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: null }, uThreshold: { value: 0.74 }, uKnee: { value: 0.24 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uThreshold, uKnee;
      varying vec2 vUv;
      void main() {
        vec3 col = texture2D(tDiffuse, vUv).rgb;
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float soft = clamp(lum - uThreshold + uKnee, 0.0, 2.0 * uKnee);
        soft = (soft * soft) / max(4.0 * uKnee, 0.0001);
        float contrib = max(soft, lum - uThreshold) / max(lum, 0.0001);
        gl_FragColor = vec4(col * max(contrib, 0.0), 1.0);
      }
    `,
    depthWrite: false, depthTest: false
  });

  const blurMat = new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2(1 / rtW, 0) } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform vec2 uDir;
      varying vec2 vUv;
      void main() {
        vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
        sum += texture2D(tDiffuse, vUv + uDir * 1.384615).rgb * 0.316216;
        sum += texture2D(tDiffuse, vUv - uDir * 1.384615).rgb * 0.316216;
        sum += texture2D(tDiffuse, vUv + uDir * 3.230769).rgb * 0.070270;
        sum += texture2D(tDiffuse, vUv - uDir * 3.230769).rgb * 0.070270;
        gl_FragColor = vec4(sum, 1.0);
      }
    `,
    depthWrite: false, depthTest: false
  });

  const compositeMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: null },
      tBloom: { value: null },
      uBloomStrength: { value: 0.30 },
      uExposure: { value: 1.06 },
      uTime: { value: 0 }, uOver: { value: 0 }, uStress: { value: 0 }, uTexel: { value: new THREE.Vector2(0.001, 0.001) }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tScene, tBloom;
      uniform float uBloomStrength, uExposure, uTime, uStress, uOver;
      uniform vec2 uTexel;
      varying vec2 vUv;
      void main() {
        vec2 d = vUv - 0.5;
        vec2 ca = d * dot(d, d) * (0.004 + uStress * 0.012);
        vec3 base = vec3(texture2D(tScene, vUv + ca).r, texture2D(tScene, vUv).g, texture2D(tScene, vUv - ca).b);
        vec3 near = (texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb
          + texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb) * 0.25;
        base = max(vec3(0.0), base + clamp(base - near, -0.08, 0.08) * 0.55);
        vec3 bloom = max(vec3(0.0), texture2D(tBloom, vUv).rgb);
        vec3 col = (base + bloom * uBloomStrength) * uExposure;
        // Soft shoulder highlight rolloff (preserves rich deep Atlantic shadows without washing out!)
        col = col / (vec3(1.0) + max(vec3(0.0), col - 0.72) * 0.42);
        // Subtle cinematic saturation lift & edge vignette
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(luma), col, 1.12);
        vec2 vc = vUv - 0.5;
        float vig = 1.0 - dot(vc, vc) * 0.16;
        col *= mix(vec3(0.96, 0.99, 1.05), vec3(1.05, 1.01, 0.95), smoothstep(0.15, 0.85, luma));
        col = mix(col, 1.0 - 0.22 * exp(-(col - 0.78) / 0.22), step(vec3(0.78), col));
        col = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))) * vec3(0.76, 0.8, 0.85), uOver);
        col *= 1.0 - dot(vc, vc) * uStress * 0.7;
        col.r += dot(vc, vc) * uStress * 0.25;
        col += (fract(sin(dot(vUv + fract(uTime), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.018;
        gl_FragColor = vec4(clamp(col * vig, 0.0, 1.0), 1.0);
      }
    `,
    depthWrite: false, depthTest: false
  });

  const postQuad = new THREE.Mesh(postQuadGeo, brightPassMat);
  postScene.add(postQuad);

  const GRAPHICS_PRESETS = {
    auto:   { label: 'Auto',  ratio: () => (qualityController ? qualityController.getRatio() : Math.min(window.devicePixelRatio || 1, 2)), shadows: true,  bloom: true },
    low:    { label: 'Low',   ratio: () => 1.0,                                               shadows: false, bloom: false },
    medium: { label: 'Med',   ratio: () => Math.min(window.devicePixelRatio || 1, 1.25),      shadows: true,  bloom: false },
    high:   { label: 'High',  ratio: () => Math.min(window.devicePixelRatio || 1, 2),         shadows: true,  bloom: true },
    ultra:  { label: 'Ultra', ratio: () => Math.min(window.devicePixelRatio || 1, 3),         shadows: true,  bloom: true },
  };
  let activePixelRatio = basePixelRatio;

  function applyRenderResolution(ratio) {
    const w = window.innerWidth, h = window.innerHeight;
    activePixelRatio = Math.max(0.75, Math.min(3, ratio));
    renderer.setPixelRatio(activePixelRatio);
    renderer.setSize(w, h);
    rtW = Math.max(2, Math.floor(w * activePixelRatio));
    rtH = Math.max(2, Math.floor(h * activePixelRatio));
    sceneRT.setSize(rtW, rtH);
    bloomRT_A.setSize(Math.max(2, Math.floor(rtW * 0.5)), Math.max(2, Math.floor(rtH * 0.5)));
    bloomRT_B.setSize(Math.max(2, Math.floor(rtW * 0.5)), Math.max(2, Math.floor(rtH * 0.5)));
    if (typeof compositeMat !== 'undefined' && compositeMat.uniforms && compositeMat.uniforms.uTexel) {
      compositeMat.uniforms.uTexel.value.set(1 / rtW, 1 / rtH);
    }
    const labelEl = document.getElementById('gfx-res-label');
    if (labelEl) {
      const p = GRAPHICS_PRESETS[state.graphicsPreset] || GRAPHICS_PRESETS.high;
      labelEl.textContent = `${p.label} · ${activePixelRatio.toFixed(activePixelRatio % 1 === 0 ? 0 : 2).replace(/\.?0+$/, '')}×`;
    }
  }

  function syncGraphicsUI() {
    document.querySelectorAll('#gfx-presets .menu-preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.gfx === state.graphicsPreset);
    });
    const shBtn = document.getElementById('btn-gfx-shadows');
    if (shBtn) {
      shBtn.classList.toggle('active', state.graphicsShadows);
      shBtn.textContent = state.graphicsShadows ? '🌤️ Shadows On' : '🌤️ Shadows Off';
    }
    const blBtn = document.getElementById('btn-gfx-bloom');
    if (blBtn) {
      blBtn.classList.toggle('active', state.graphicsBloom);
      blBtn.textContent = state.graphicsBloom ? '✨ Bloom On' : '✨ Bloom Off';
    }
  }

  function applyGraphicsSettings(presetOverride) {
    if (presetOverride && GRAPHICS_PRESETS[presetOverride]) {
      const preset = GRAPHICS_PRESETS[presetOverride];
      state.graphicsPreset = presetOverride;
      state.graphicsShadows = preset.shadows;
      state.graphicsBloom = preset.bloom;
    }
    const active = GRAPHICS_PRESETS[state.graphicsPreset] || GRAPHICS_PRESETS.high;
    renderer.shadowMap.enabled = state.graphicsShadows;
    renderer.shadowMap.needsUpdate = true;
    applyRenderResolution(active.ratio());
    syncGraphicsUI();
  }

  document.querySelectorAll('#gfx-presets .menu-preset-btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => e.stopPropagation());
    btn.addEventListener('click', () => {
      applyGraphicsSettings(btn.dataset.gfx);
      saveState();
    });
  });
  const btnGfxShadows = document.getElementById('btn-gfx-shadows');
  if (btnGfxShadows) {
    btnGfxShadows.addEventListener('pointerdown', (e) => e.stopPropagation());
    btnGfxShadows.addEventListener('click', () => {
      state.graphicsShadows = !state.graphicsShadows;
      applyGraphicsSettings();
      saveState();
    });
  }
  const btnGfxBloom = document.getElementById('btn-gfx-bloom');
  if (btnGfxBloom) {
    btnGfxBloom.addEventListener('pointerdown', (e) => e.stopPropagation());
    btnGfxBloom.addEventListener('click', () => {
      state.graphicsBloom = !state.graphicsBloom;
      applyGraphicsSettings();
      saveState();
    });
  }
  applyGraphicsSettings();

  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    marketCamera.aspect = w / h;
    marketCamera.updateProjectionMatrix();
    const active = GRAPHICS_PRESETS[state.graphicsPreset] || GRAPHICS_PRESETS.high;
    applyRenderResolution(active.ratio());
  });

  // =========================================================================
  // --- Photorealistic 3D Kalk Bay Harbour Fish Market Scene ---
  // =========================================================================
  const marketScene = new THREE.Scene();
  marketScene.fog = new THREE.FogExp2(0xd9c7b2, 0.0085);
  const marketCamera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 280);

  let marketYaw = 0, marketYawTarget = 0, marketDragging = false, marketLastX = 0;
  let marketFishmonger = null, marketTrawlers = [], marketGulls = [], marketWaterMat = null, marketBeacon = null;

  (function buildKalkBayMarketScene() {
    // Rich coastal golden-hour sky dome
    const mSkyGeo = new THREE.SphereGeometry(185, 32, 20);
    const mSkyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { uSunDir: { value: new THREE.Vector3(-0.66, 0.24, -0.71).normalize() } },
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uSunDir;
        varying vec3 vD;
        void main() {
          float h = clamp(vD.y, 0.0, 1.0);
          vec3 horiz = vec3(0.92, 0.78, 0.64);
          vec3 mid = vec3(0.38, 0.59, 0.80);
          vec3 top = vec3(0.12, 0.30, 0.58);
          vec3 col = mix(horiz, mid, smoothstep(0.0, 0.28, h));
          col = mix(col, top, smoothstep(0.24, 0.86, h));
          float sun = pow(max(dot(normalize(vD), uSunDir), 0.0), 18.0);
          float disk = pow(max(dot(normalize(vD), uSunDir), 0.0), 220.0);
          col += vec3(1.0, 0.86, 0.62) * (sun * 0.42 + disk * 1.45);
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    marketScene.add(new THREE.Mesh(mSkyGeo, mSkyMat));

    // Cinematic golden-hour lighting (calibrated to eliminate washed-out concrete & add crisp shadow depth!)
    const mHemi = new THREE.HemisphereLight(0xc2dcf2, 0x3b352f, 0.52);
    marketScene.add(mHemi);
    const mSun = new THREE.DirectionalLight(0xffdfb0, 1.2);
    mSun.position.set(-18, 12, -8);
    mSun.castShadow = true;
    mSun.shadow.mapSize.set(2048, 2048); mSun.shadow.bias = -0.0005; mSun.shadow.normalBias = 0.02;
    mSun.shadow.camera.near = 2; mSun.shadow.camera.far = 65;
    mSun.shadow.camera.left = -18; mSun.shadow.camera.right = 18;
    mSun.shadow.camera.top = 14; mSun.shadow.camera.bottom = -12;
    marketScene.add(mSun);
    const mFill = new THREE.DirectionalLight(0x7fb4dc, 0.46);
    mFill.position.set(10, 7, 14);
    marketScene.add(mFill);

    // Warm Edison pendant lights illuminating the fish table & fishmonger
    const lampL = new THREE.PointLight(0xffc978, 1.65, 10, 1.7);
    lampL.position.set(-2.35, 3.22, 0.48);
    marketScene.add(lampL);
    const lampR = new THREE.PointLight(0xffc978, 1.65, 10, 1.7);
    lampR.position.set(1.95, 3.22, 0.48);
    marketScene.add(lampR);

    // Rich photorealistic PBR materials
    const concreteMat = new THREE.MeshStandardMaterial({ map: TEX.kbConcrete, color: 0x8e9397, roughness: 0.78, metalness: 0.05 });
    const concreteDarkMat = new THREE.MeshStandardMaterial({ map: TEX.kbConcrete, color: 0x676d72, roughness: 0.62, metalness: 0.08 });
    const timberMat = new THREE.MeshStandardMaterial({ map: TEX.kbTimber, color: 0xd0d4d4, roughness: 0.86, metalness: 0.03 });
    const darkTimberMat = new THREE.MeshStandardMaterial({ map: TEX.teak, color: 0x634b35, roughness: 0.82, metalness: 0.04 });
    const roofMat = new THREE.MeshStandardMaterial({ map: TEX.kbCorrugated, color: 0xbac2c7, roughness: 0.48, metalness: 0.52, side: THREE.DoubleSide });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xb4bfc6, roughness: 0.28, metalness: 0.68 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29342, roughness: 0.30, metalness: 0.72 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.90, metalness: 0.05 });
    const crateBlueMat = new THREE.MeshStandardMaterial({ color: 0x175285, roughness: 0.46, metalness: 0.08 });
    const crateOrangeMat = new THREE.MeshStandardMaterial({ color: 0xb34f1b, roughness: 0.48, metalness: 0.06 });
    const ropeMat = new THREE.MeshStandardMaterial({ color: 0xa68b5e, roughness: 0.94, metalness: 0.0 });

    // 1. Weathered Wet Concrete Harbour Quay & Seawall
    const quayDeck = new THREE.Mesh(new THREE.BoxGeometry(40, 2.8, 12.6), concreteMat);
    quayDeck.position.set(0, -1.4, 1.45);
    quayDeck.receiveShadow = true;
    marketScene.add(quayDeck);

    // Subtle organic damp wet-sheen puddle film (no harsh circular edges!)
    const puddleTex = (() => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 118);
      g.addColorStop(0.0, 'rgba(30,42,48,0.42)');
      g.addColorStop(0.55, 'rgba(36,48,55,0.22)');
      g.addColorStop(1.0, 'rgba(36,48,55,0.0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      const t = new THREE.CanvasTexture(c); t.encoding = THREE.LinearEncoding; return t;
    })();
    const pudMat = new THREE.MeshStandardMaterial({ map: puddleTex, transparent: true, opacity: 0.72, roughness: 0.08, metalness: 0.35, depthWrite: false });
    [[-1.8, 2.35, 3.8, 1.9], [2.4, 2.1, 2.9, 1.5], [-0.2, 1.45, 2.5, 1.2]].forEach(([x, z, sx, sz]) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), pudMat);
      p.rotation.x = -Math.PI / 2; p.position.set(x, 0.009, z);
      marketScene.add(p);
    });

    // Quay coping curb along water edge
    const curb = new THREE.Mesh(new THREE.BoxGeometry(40, 0.24, 0.44), concreteDarkMat);
    curb.position.set(0, 0.12, -4.65); curb.receiveShadow = true; curb.castShadow = true;
    marketScene.add(curb);

    // Cast-iron mooring bollards + coiled hemp rope
    [-6.2, -11.2, 5.2, 10.4].forEach((bx, idx) => {
      const boll = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.10, 32), tireMat);
      base.position.y = 0.05; boll.add(base);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.56, 32), tireMat);
      post.position.y = 0.34; post.castShadow = true; boll.add(post);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.12, 32), tireMat);
      cap.position.y = 0.64; boll.add(cap);
      if (idx % 2 === 0) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 18, 40), ropeMat);
        coil.rotation.x = Math.PI / 2; coil.position.set(0.32, 0.05, 0.42); boll.add(coil);
        const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.036, 18, 40), ropeMat);
        wrap.rotation.x = Math.PI / 2; wrap.position.y = 0.32; boll.add(wrap);
      }
      boll.position.set(bx, 0, -4.1);
      marketScene.add(boll);
    });

    // Iconic Kalk Bay rubber tire fenders along quay face
    for (let tx = -12; tx <= 12; tx += 2.3) {
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.14, 18, 40), tireMat);
      tire.position.set(tx, -0.56, -4.92);
      marketScene.add(tire);
    }

    // 2. Sparkling False Bay Harbour Water
    const mWaterGeo = new THREE.PlaneGeometry(240, 220, 64, 64);
    mWaterGeo.rotateX(-Math.PI / 2);
    marketWaterMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: new THREE.Vector3(-0.66, 0.24, -0.71).normalize() },
        uNorm: { value: TEX.waterNorm }
      },
      vertexShader: `
        uniform float uTime;
        varying vec3 vWp;
        void main() {
          vec3 p = position;
          p.y += sin(p.x * 0.45 + uTime * 1.4) * 0.07 + cos(p.z * 0.52 - uTime * 1.1) * 0.06;
          vWp = (modelMatrix * vec4(p, 1.0)).xyz;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWp, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform sampler2D uNorm;
        varying vec3 vWp;
        void main() {
          vec2 uv1 = vWp.xz * 0.095 + vec2(uTime * 0.025, uTime * 0.014);
          vec2 uv2 = vWp.xz * 0.18 - vec2(uTime * 0.019, -uTime * 0.027);
          vec3 n1 = texture2D(uNorm, uv1).rgb * 2.0 - 1.0;
          vec3 n2 = texture2D(uNorm, uv2).rgb * 2.0 - 1.0;
          vec3 n = normalize(vec3((n1.x + n2.x) * 0.44, 1.0, (n1.y + n2.y) * 0.44));
          vec3 v = normalize(cameraPosition - vWp);
          float fres = 0.03 + 0.97 * pow(max(0.0, 1.0 - max(dot(v, n), 0.0)), 4.2);
          vec3 deep = vec3(0.02, 0.16, 0.23);
          vec3 sky = mix(vec3(0.86, 0.74, 0.62), vec3(0.24, 0.48, 0.72), 0.45);
          vec3 col = mix(deep, sky, fres * 0.84);
          vec3 h = normalize(uSunDir + v);
          col += vec3(1.0, 0.86, 0.62) * pow(max(dot(n, h), 0.0), 210.0) * 2.5;
          float d = length(cameraPosition - vWp);
          float fd = d * 0.0085;
          col = mix(col, vec3(0.84, 0.77, 0.68), clamp(1.0 - exp(-(fd * fd)), 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const mWater = new THREE.Mesh(mWaterGeo, marketWaterMat);
    mWater.position.set(0, -1.08, -108);
    marketScene.add(mWater);

    // 3. Kalk Bay Fish Market Stall Canopy (Timber frame + Corrugated Iron Roof + Wide Pendant Lamps)
    const stall = new THREE.Group();
    [[-3.25, -1.55], [3.25, -1.55], [-3.25, 1.45], [3.25, 1.45]].forEach(([px, pz]) => {
      const h = pz < 0 ? 3.55 : 4.08;
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.36), concreteDarkMat);
      plinth.position.set(px, 0.14, pz); stall.add(plinth);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.20, h, 0.20), timberMat);
      post.position.set(px, h * 0.5 + 0.24, pz);
      post.castShadow = true; post.receiveShadow = true;
      stall.add(post);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.11), darkTimberMat);
      brace.position.set(px + (px < 0 ? 0.30 : -0.30), h - 0.14, pz);
      brace.rotation.z = px < 0 ? -0.78 : 0.78;
      stall.add(brace);
    });

    const beamFront = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.22, 0.20), darkTimberMat);
    beamFront.position.set(0, 4.14, 1.45); beamFront.castShadow = true; stall.add(beamFront);
    const beamBack = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.22, 0.20), darkTimberMat);
    beamBack.position.set(0, 3.66, -1.55); beamBack.castShadow = true; stall.add(beamBack);
    [-3.25, -1.62, 0, 1.62, 3.25].forEach(rx => {
      const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 4.15), darkTimberMat);
      rafter.position.set(rx, 3.96, -0.05); rafter.rotation.x = 0.16; stall.add(rafter);
    });

    const roof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.08, 4.45), roofMat);
    roof.position.set(0, 4.08, -0.05); roof.rotation.x = 0.16;
    roof.castShadow = true; roof.receiveShadow = true;
    stall.add(roof);

    const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 7.65, 32, 1, false, 0, Math.PI), steelMat);
    gutter.rotation.z = Math.PI / 2; gutter.rotation.x = Math.PI;
    gutter.position.set(0, 3.68, -2.22); stall.add(gutter);

    // Pendant harbour lamps positioned cleanly outside the chalkboard lettering!
    [-2.35, 1.95].forEach(lx => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.56, 32), tireMat);
      cord.position.set(lx, 3.64, 0.48); stall.add(cord);
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.15, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x203b40, roughness: 0.42, metalness: 0.65, side: THREE.DoubleSide }));
      shade.position.set(lx, 3.32, 0.48); stall.add(shade);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.082, 32, 24), new THREE.MeshBasicMaterial({ color: 0xffe2a8 }));
      bulb.position.set(lx, 3.23, 0.48); stall.add(bulb);
    });

    // Mounted Photorealistic Kalk Bay Chalkboard Price Menu Sign (unobstructed!)
    const signFrame = new THREE.Mesh(new THREE.BoxGeometry(3.26, 1.84, 0.13), darkTimberMat);
    signFrame.position.set(-0.42, 2.86, -1.48); signFrame.castShadow = true; stall.add(signFrame);
    const signFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.08, 1.68),
      new THREE.MeshStandardMaterial({ map: TEX.kbChalkboard, roughness: 0.88, metalness: 0.02 })
    );
    signFace.position.set(-0.42, 2.86, -1.405); stall.add(signFace);

    // Hanging weathered brass spring dial fish scale
    const scaleGroup = new THREE.Group();
    const sChain = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.72, 32), steelMat);
    sChain.position.y = -0.36; scaleGroup.add(sChain);
    const sBody = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.095, 32), brassMat);
    sBody.rotation.x = Math.PI / 2; sBody.position.y = -0.82; scaleGroup.add(sBody);
    const sFace = new THREE.Mesh(new THREE.CircleGeometry(0.155, 22), new THREE.MeshBasicMaterial({ color: 0xf4efe4 }));
    sFace.position.set(0, -0.82, 0.052); scaleGroup.add(sFace);
    const sNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.115, 0.01), new THREE.MeshBasicMaterial({ color: 0xb81f1f }));
    sNeedle.position.set(0.03, -0.81, 0.06); sNeedle.rotation.z = -0.58; scaleGroup.add(sNeedle);
    const panHook = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.44, 32), steelMat);
    panHook.position.y = -1.22; scaleGroup.add(panHook);
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.20, 0.085, 32), steelMat);
    pan.position.y = -1.47; scaleGroup.add(pan);
    scaleGroup.position.set(-2.55, 3.62, 0.42);
    stall.add(scaleGroup);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.15, 0.18), timberMat);
    backWall.position.set(0, 0.58, -1.55); backWall.castShadow = true; backWall.receiveShadow = true;
    stall.add(backWall);
    marketScene.add(stall);

    // 4. Main Concrete & Stainless Fish-Selling Table (tilted tray displays glistening fish on ice clearly!)
    const table = new THREE.Group();
    [-1.48, 1.48].forEach(lx => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.88, 1.14), concreteDarkMat);
      leg.position.set(lx, 0.44, 0.25); leg.castShadow = true; leg.receiveShadow = true; table.add(leg);
    });
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.09, 0.92), concreteDarkMat);
    shelf.position.set(0, 0.28, 0.25); table.add(shelf);

    // Tilted display deck so the photorealistic fresh snoek & yellowtail on crushed ice face the viewer!
    const trayGroup = new THREE.Group();
    trayGroup.position.set(0, 0.96, 0.26);
    trayGroup.rotation.x = 0.24; // ~14 deg authentic fishmonger display slant!
    const trayBase = new THREE.Mesh(new THREE.BoxGeometry(3.68, 0.11, 1.56), steelMat);
    trayBase.castShadow = true; trayBase.receiveShadow = true; trayGroup.add(trayBase);
    [[0, 0.76, 3.68, 0.08], [0, -0.76, 3.68, 0.08]].forEach(([x, z, w, d]) => {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), steelMat);
      rim.position.set(x, 0.08, z); trayGroup.add(rim);
    });
    [-1.80, 1.80].forEach(x => {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 1.56), steelMat);
      rim.position.set(x, 0.08, 0); trayGroup.add(rim);
    });
    const iceBed = new THREE.Mesh(
      new THREE.PlaneGeometry(3.52, 1.44),
      new THREE.MeshStandardMaterial({ map: TEX.kbFishIce, roughness: 0.16, metalness: 0.20 })
    );
    iceBed.rotation.x = -Math.PI / 2;
    iceBed.position.set(0, 0.068, 0);
    iceBed.receiveShadow = true;
    trayGroup.add(iceBed);

    // Nestle 3 realistically scaled 3D fish partially recessed into the glistening crushed ice bed
    [{ id: 'yellowtail', x: -0.95, z: 0.16, ry: 0.15, sc: 0.44 },
     { id: 'red_roman', x: 0.22, z: -0.10, ry: -0.22, sc: 0.40 },
     { id: 'galjoen', x: 0.96, z: 0.18, ry: -0.15, sc: 0.38 }].forEach(def => {
      const sp = SPECIES.find(p => p.id === def.id) || SPECIES[0];
      const fm = createFishMesh(sp, def.sc);
      fm.position.set(def.x, 0.085, def.z);
      fm.rotation.set(Math.PI * 0.49, def.ry, 0);
      trayGroup.add(fm);
    });

    table.add(trayGroup);
    table.position.set(-0.55, 0, 0.18);
    marketScene.add(table);

    // Ribbed Commercial Fish Crates (realistic lip & slat ribs!)
    function makeFishCrate(x, y, z, ry, mat, withFish) {
      const cr = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.34, 0.56), mat);
      body.position.y = 0.17; body.castShadow = true; body.receiveShadow = true; cr.add(body);
      const lip = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.055, 0.62), mat);
      lip.position.y = 0.34; cr.add(lip);
      [-0.24, 0, 0.24].forEach(rx => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.585), mat);
        rib.position.set(rx, 0.16, 0); cr.add(rib);
      });
      if (withFish) {
        const inner = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.48), new THREE.MeshStandardMaterial({ map: TEX.kbFishIce, roughness: 0.18, metalness: 0.18 }));
        inner.rotation.x = -Math.PI / 2; inner.position.y = 0.372; cr.add(inner);
      }
      cr.position.set(x, y, z); cr.rotation.y = ry;
      marketScene.add(cr);
    }
    makeFishCrate(-2.95, 0, 0.55, 0.22, crateBlueMat, true);
    makeFishCrate(-2.92, 0.365, 0.52, -0.06, crateOrangeMat, true);
    makeFishCrate(-2.22, 0, 0.92, -0.24, crateBlueMat, true);
    makeFishCrate(2.45, 0, 0.52, -0.35, crateBlueMat, true);
    makeFishCrate(2.58, 0, -0.35, 0.14, crateOrangeMat, false);
    makeFishCrate(2.56, 0.365, -0.32, 0.38, crateBlueMat, true);

    // 5. High-Detail Sculpted Kalk Bay Fisherman standing beside the fish table!
    const fmGroup = new THREE.Group();
    const oilskinMat = new THREE.MeshStandardMaterial({ color: 0xdba018, roughness: 0.30, metalness: 0.08 });
    const navyWoolMat = new THREE.MeshStandardMaterial({ color: 0x1a314a, roughness: 0.90, metalness: 0.02 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x1b422c, roughness: 0.34, metalness: 0.06 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xab7551, roughness: 0.68, metalness: 0.02 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x3a2b22, roughness: 0.92 });
    const beanieMat = new THREE.MeshStandardMaterial({ color: 0x202830, roughness: 0.94 });
    const gloveMat = new THREE.MeshStandardMaterial({ color: 0xc9541f, roughness: 0.50, metalness: 0.04 });

    // Sculpted green rubber harbour gumboots with tread soles
    [-0.145, 0.145].forEach(lx => {
      const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.095, 0.42, 32), bootMat);
      boot.position.set(lx, 0.21, 0); boot.castShadow = true; fmGroup.add(boot);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.05, 0.30), tireMat);
      sole.position.set(lx, 0.025, 0.055); fmGroup.add(sole);
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.075, 32, 24), bootMat);
      toe.scale.set(0.95, 0.72, 1.45); toe.position.set(lx, 0.075, 0.11); fmGroup.add(toe);
      const trouser = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.092, 0.48, 32), navyWoolMat);
      trouser.position.set(lx, 0.62, 0); trouser.castShadow = true; fmGroup.add(trouser);
    });

    const torsoPiv = new THREE.Group();
    torsoPiv.position.set(0, 0.88, 0);
    fmGroup.add(torsoPiv);
    // Natural tapered fisherman torso & collar
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.205, 0.62, 32), navyWoolMat);
    chest.scale.set(1.16, 1, 0.80); chest.position.y = 0.30; chest.castShadow = true; torsoPiv.add(chest);
    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 24), navyWoolMat);
    shoulders.scale.set(1.32, 0.48, 0.78); shoulders.position.y = 0.56; torsoPiv.add(shoulders);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.032, 18, 40), navyWoolMat);
    collar.rotation.x = Math.PI / 2; collar.position.y = 0.64; torsoPiv.add(collar);

    // Draped waterproof yellow PVC oilskin apron & bib
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.275, 0.90, 32, 1, false, -Math.PI * 0.48, Math.PI * 0.96), oilskinMat);
    apron.scale.set(1.06, 1.0, 0.86);
    apron.position.set(0, 0.08, 0.04); apron.castShadow = true; torsoPiv.add(apron);
    const bib = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.04), oilskinMat);
    bib.position.set(0, 0.43, 0.19); bib.rotation.x = -0.06; torsoPiv.add(bib);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.11, 0.025), oilskinMat);
    pocket.position.set(0, 0.34, 0.215); torsoPiv.add(pocket);
    [-0.105, 0.105].forEach(sx => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.24, 0.026), oilskinMat);
      strap.position.set(sx, 0.57, 0.155); strap.rotation.x = -0.40; torsoPiv.add(strap);
    });

    // Sculpted weathered head, beard, eyes & wool harbour beanie
    const headPiv = new THREE.Group();
    headPiv.position.set(0, 0.68, 0.02);
    torsoPiv.add(headPiv);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.12, 32), skinMat);
    headPiv.add(neck);
    const face = makeFace(0xab7551, 0x3a2c22); face.position.y = 0.145; face.scale.setScalar(1.05); headPiv.add(face);
    const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.152, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.58), beanieMat);
    beanie.position.set(0, 0.214, -0.01); beanie.scale.set(0.9, 0.82, 0.94); beanie.rotation.x = -0.18; headPiv.add(beanie);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.136, 0.028, 18, 40), beanieMat);
    cuff.rotation.x = Math.PI / 2 - 0.18; cuff.position.set(0, 0.216, -0.01); cuff.scale.set(0.9, 0.92, 1); headPiv.add(cuff);

    // Articulated arms with natural bends & orange rubber work gloves
    const armL = new THREE.Group(); armL.position.set(-0.31, 0.54, 0);
    const uaL = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.32, 32), navyWoolMat);
    uaL.position.y = -0.14; armL.add(uaL);
    const faL = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.046, 0.30, 32), navyWoolMat);
    faL.position.set(0.02, -0.34, 0.11); faL.rotation.x = -0.82; armL.add(faL);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.052, 32, 24), gloveMat);
    handL.scale.set(0.95, 0.85, 1.25); handL.position.set(0.03, -0.44, 0.23); armL.add(handL);
    armL.rotation.set(-0.32, 0, -0.18); torsoPiv.add(armL);

    const armR = new THREE.Group(); armR.position.set(0.31, 0.54, 0);
    const uaR = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.32, 32), navyWoolMat);
    uaR.position.y = -0.14; armR.add(uaR);
    const faR = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.046, 0.30, 32), navyWoolMat);
    faR.position.set(-0.02, -0.35, 0.13); faR.rotation.x = -0.94; armR.add(faR);
    const handR = new THREE.Mesh(new THREE.SphereGeometry(0.052, 32, 24), gloveMat);
    handR.scale.set(0.95, 0.85, 1.25); handR.position.set(-0.04, -0.44, 0.26); armR.add(handR);
    armR.rotation.set(-0.42, 0, 0.14); torsoPiv.add(armR);

    fmGroup.position.set(1.62, 0, 0.05);
    fmGroup.rotation.y = -0.52;
    marketFishmonger = { group: fmGroup, torsoPiv, headPiv, armL, armR };
    marketScene.add(fmGroup);

    // 6. Smooth Lofted Painted Kalk Bay Wooden Fishing Trawlers moored behind quay!
    function buildHarbourTrawler(hullColor, trimColor, x, z, ry) {
      const tr = new THREE.Group();
      const hullM = new THREE.MeshStandardMaterial({ map: TEX.boatHull, color: hullColor, roughness: 0.58, metalness: 0.08, side: THREE.DoubleSide });
      const trimM = new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.65, metalness: 0.06 });
      const shape = new THREE.Shape();
      shape.moveTo(-1.35, -4.4);
      shape.lineTo(1.35, -4.4);
      shape.quadraticCurveTo(1.55, 1.2, 0.0, 5.2);
      shape.quadraticCurveTo(-1.55, 1.2, -1.35, -4.4);
      const extr = new THREE.ExtrudeGeometry(shape, { depth: 1.45, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.10, bevelSegments: 3 });
      extr.rotateX(-Math.PI / 2);
      const hMesh = new THREE.Mesh(extr, hullM);
      hMesh.position.y = -0.35; hMesh.castShadow = true; tr.add(hMesh);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.65, 2.55), trimM);
      cabin.position.set(0, 1.85, -0.6); cabin.castShadow = true; tr.add(cabin);
      const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.14, 2.85), trimM);
      cabinRoof.position.set(0, 2.72, -0.6); tr.add(cabinRoof);
      const win = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.58, 2.60), new THREE.MeshStandardMaterial({ color: 0x132633, roughness: 0.14, metalness: 0.58 }));
      win.position.set(0, 2.08, -0.6); tr.add(win);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.095, 5.6, 32), darkTimberMat);
      mast.position.set(0, 3.8, 1.65); tr.add(mast);
      const crossArm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 32), darkTimberMat);
      crossArm.rotation.z = Math.PI / 2; crossArm.position.set(0, 5.4, 1.65); tr.add(crossArm);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 18, 40), new THREE.MeshBasicMaterial({ color: 0xd93829 }));
      ring.rotation.y = Math.PI / 2; ring.position.set(0.99, 1.72, -0.6); tr.add(ring);
      tr.position.set(x, -0.92, z); tr.rotation.y = ry;
      marketScene.add(tr);
      return tr;
    }
    marketTrawlers.push(buildHarbourTrawler(0xc03a30, 0xf2ede2, -5.8, -9.8, 1.44));
    marketTrawlers.push(buildHarbourTrawler(0x215c94, 0xe8b535, 7.2, -13.2, -1.62));

    // 7. Kalk Bay Breakwater Pier & Red-and-White Striped Lighthouse
    const pier = new THREE.Mesh(new THREE.BoxGeometry(48, 2.2, 3.8), concreteDarkMat);
    pier.position.set(-16, -0.52, -28); pier.rotation.y = 0.24; marketScene.add(pier);
    const lhGroup = new THREE.Group();
    const lhTower = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.38, 8.2, 32), new THREE.MeshStandardMaterial({ map: TEX.lighthouseMasonry, roughness: 0.78 }));
    lhTower.position.y = 4.1; lhGroup.add(lhTower);
    const lhCap = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.55, 22), tireMat);
    lhCap.position.y = 8.4; lhGroup.add(lhCap);
    marketBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), new THREE.MeshBasicMaterial({ color: 0xffe6a6 }));
    marketBeacon.position.y = 8.95; lhGroup.add(marketBeacon);
    lhGroup.position.set(-34, 0.4, -32.5);
    marketScene.add(lhGroup);

    // 8. Steep False Bay Mountainside + Grounded Terraced Kalk Bay Victorian Cottages!
    function mtHeight(wx, wz) {
      const lx = wx - 16, lz = wz + 72;
      const ridge = (1.0 - (lz + 31) / 62) * 34.0;
      const bump = Math.sin(lx * 0.08) * 3.5 + Math.cos(lx * 0.19 + lz * 0.12) * 2.1;
      return Math.max(-0.5, ridge + bump - 0.5);
    }
    const mtGeo = new THREE.PlaneGeometry(180, 62, 68, 26);
    mtGeo.rotateX(-Math.PI / 2);
    const mp = mtGeo.attributes.position;
    for (let i = 0; i < mp.count; i++) {
      const wx = mp.getX(i) + 16, wz = mp.getZ(i) - 72;
      mp.setY(i, mtHeight(wx, wz));
    }
    mtGeo.computeVertexNormals();
    const mtMesh = new THREE.Mesh(mtGeo, new THREE.MeshStandardMaterial({ map: TEX.capeFynbos, color: 0x859079, roughness: 0.94 }));
    mtMesh.position.set(16, 0, -72);
    marketScene.add(mtMesh);

    // Grounded Victorian cottages with deep stone plinth foundations (zero floating/clipping!)
    const cottagePalette = [0xf2e8d5, 0xd9a880, 0xcf8576, 0x90aba6, 0xe8d489, 0xe4ddd2];
    for (let i = 0; i < 20; i++) {
      const row = Math.floor(i / 7);
      const col = i % 7;
      const cx = -30 + col * 11.2 + Math.sin(i * 2.7) * 2.0;
      const cz = -53 - row * 7.8;
      const groundY = mtHeight(cx, cz);
      const cw = 3.4 + (i % 3) * 0.7, ch = 2.6 + (i % 2) * 0.65, cd = 3.0;
      // Deep foundation wall seated firmly into the hillside
      const found = new THREE.Mesh(new THREE.BoxGeometry(cw + 0.2, 6.0, cd + 0.2), concreteDarkMat);
      found.position.set(cx, groundY - 2.6, cz);
      marketScene.add(found);
      const house = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, cd), new THREE.MeshStandardMaterial({ color: cottagePalette[i % cottagePalette.length], roughness: 0.85 }));
      house.position.set(cx, groundY + ch * 0.5 + 0.35, cz);
      marketScene.add(house);
      const rTop = new THREE.Mesh(new THREE.ConeGeometry(cw * 0.74, 1.45, 4), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0x874130 : 0x3d4b54, roughness: 0.80 }));
      rTop.rotation.y = Math.PI / 4; rTop.position.set(cx, groundY + ch + 1.04, cz);
      marketScene.add(rTop);
    }

    // 9. Animated Cape Seagulls gliding overhead
    for (let i = 0; i < 5; i++) {
      const g = new THREE.Group();
      const wingM = new THREE.MeshBasicMaterial({ color: 0xf4f7fa, side: THREE.DoubleSide });
      const wL = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.22), wingM);
      wL.position.x = -0.45; wL.rotation.x = Math.PI / 2; g.add(wL);
      const wR = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.22), wingM);
      wR.position.x = 0.45; wR.rotation.x = Math.PI / 2; g.add(wR);
      g.userData = { wL, wR, radius: 14 + i * 4.5, speed: 0.22 + i * 0.04, phase: i * 1.4, height: 9.5 + i * 1.8 };
      marketScene.add(g);
      marketGulls.push(g);
    }
  })();

  // Gentle drag-to-orbit look inside the Kalk Bay Fish Market view
  canvas.addEventListener('pointerdown', (e) => {
    if (state.activeModal === 'market-modal') {
      marketDragging = true; marketLastX = e.clientX;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (marketDragging && state.activeModal === 'market-modal') {
      marketYawTarget = THREE.MathUtils.clamp(marketYawTarget - (e.clientX - marketLastX) * 0.0055, -0.58, 0.58);
      marketLastX = e.clientX;
    }
  });
  window.addEventListener('pointerup', () => { marketDragging = false; });

  // --- Strike, streaks, market orders ---
  function buzz(p) { if (navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }
  function strike() { if (state.phase === 'bite_scene' && state.struck === null) { state.struck = state.biteTimer; buzz(40); playTone(520, 0.12, 'triangle', 0.14, 880); } }
  window.addEventListener('pointerdown', e => { if (e.target && e.target.closest('.hud-top, .hud-menu, .hud-menu-backdrop, .modal')) return; strike(); });
  window.addEventListener('keydown', e => { if (e.code === 'Space') strike(); });
  function loseFish(msg) {
    state.streak = 0; state.phase = 'idle'; state.tension = 0; state.rodFlex = 0;
    clearActiveFishMesh(); lureGroup.visible = false; saveState(); updateChip(); showToast(msg);
    elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk'; elPrompt.classList.remove('hidden');
  }
  const chip = document.getElementById('order-chip');
  const sweetMark = document.createElement('div');
  sweetMark.style.cssText = 'position:absolute;top:0;bottom:0;left:55%;width:30%;border:2px solid #86efac;box-sizing:border-box;pointer-events:none;z-index:2';
  document.querySelector('.fight-track').appendChild(sweetMark);
  function updateChip() {
    let o = state.order, sp = o && SPECIES.find(x => x.id === o.id);
    if (!sp || !sp.zones.includes(state.zone)) {
      const pool = SPECIES.filter(x => x.zones.includes(state.zone));
      sp = pool[Math.floor(Math.random() * pool.length)];
      const minW = Math.round((sp.minW + (sp.maxW - sp.minW) * 0.2) * 10) / 10;
      o = state.order = { id: sp.id, minW, bonus: Math.round(100 + sp.pricePerKg * minW) };
    }
    chip.textContent = `${sp.name} ${o.minW}+ kg · ${formatR(o.bonus)}` + (state.streak ? ` · 🔥${state.streak}` : '');
    const showOrder = state.started && !state.activeModal && state.mode === 'fishing' && state.phase === 'idle';
    chip.style.display = showOrder ? 'block' : 'none';
  }
  setInterval(updateChip, 500);
  function applyBonuses(c) {
    const tags = []; let mult = 1;
    const finesse = Math.min(0.3, (state.sweet || 0) / Math.max(1, state.fightT) * 0.5);
    if (finesse >= 0.05) { mult += finesse; tags.push(`Finesse +${Math.round(finesse * 100)}%`); }
    const st = Math.min(0.5, state.streak * 0.1);
    if (st) { mult += st; tags.push(`Streak +${Math.round(st * 100)}%`); }
    if (c.weight >= c.species.maxW * 0.8) { mult += 0.5; tags.push('Trophy +50%'); }
    c.value = Math.round(c.value * mult);
    const o = state.order;
    if (o && o.id === c.species.id && c.weight >= o.minW) { c.value += o.bonus; tags.push(`Order filled +${formatR(o.bonus)}`); state.order = null; }
    state.streak++; buzz([40,40,40,40,160]);
    return tags;
  }

  // --- Reflections, contact shadows, hands, cloth folds, hull foam ---
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return new THREE.CanvasTexture(c); }
  const sky = canvasTex(512, 256, g => {
    const gr = g.createLinearGradient(0, 0, 0, 256);
    [[0, '#2a4060'], [0.48, '#5f6a75'], [0.53, '#303435'], [1, '#17191a']].forEach(a => gr.addColorStop(a[0], a[1]));
    g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    const sun = g.createRadialGradient(150, 60, 0, 150, 60, 34); sun.addColorStop(0, '#d9c9a8'); sun.addColorStop(1, 'rgba(255,230,190,0)');
    g.fillStyle = sun; g.fillRect(100, 20, 100, 90);
  });
  sky.mapping = THREE.EquirectangularReflectionMapping;
  const envDay = new THREE.PMREMGenerator(renderer).fromEquirectangular(sky).texture;
  marketScene.environment = envDay;
  const soft = canvasTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.6)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  function contact(parent, x, y, z, w, d) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.name = 'contact'; parent.add(m);
  }
  contact(anglerMesh, 0, 0.015, 0, 0.9, 0.8);
  contact(marketScene, -0.55, 0.02, 0.18, 3.6, 1.6);
  contact(marketScene, 1.62, 0.02, 0.05, 1, 1);
  // fingers on every glove
  [anglerMesh, marketScene].forEach(root => {
    const hands = [];
    root.traverse(o => { const p = o.geometry && o.geometry.parameters; if (p && (p.radius === 0.05 || p.radius === 0.052)) hands.push(o); });
    hands.forEach(h => [-0.03, -0.01, 0.01, 0.03, 0.052].forEach((x, i) => {
      const f = new THREE.Group(), thumb = i === 4;
      const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.045, 12), h.material);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), h.material);
      tip.position.y = -0.0225; f.add(bone, tip);
      f.position.set(thumb ? 0.043 : x, thumb ? -0.015 : -0.052, 0.012); f.rotation.set(-0.45, 0, thumb ? 0.8 : 0); h.add(f);
    }));
    root.traverse(o => {
      const p = o.geometry && o.geometry.parameters;
      if (!p || o.geometry.type !== 'CylinderGeometry' || p.height < 0.2 || p.height > 0.6 || p.radiusTop < 0.045 || p.radiusTop > 0.11 || o.material.roughness < 0.6) return;
      const g = new THREE.CylinderGeometry(p.radiusTop, p.radiusBottom, p.height, 48, 32), a = g.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const y = a.getY(i), ang = Math.atan2(a.getZ(i), a.getX(i));
        const k = 1 + 0.07 * Math.sin(y * 85 + Math.sin(ang * 3) * 2.2) * Math.sin(ang * 2 + y * 17);
        a.setX(i, a.getX(i) * k); a.setZ(i, a.getZ(i) * k);
      }
      g.computeVertexNormals(); o.geometry = g;
    });
  });
  function shade(root) { root.traverse(o => { if (o.isMesh && o.material.isMeshStandardMaterial && !o.material.transparent) o.castShadow = o.receiveShadow = true; }); }
  shade(marketScene); shade(boatContainer); setInterval(() => shade(boatContainer), 2000);
  const foamTex = canvasTex(256, 256, g => {
    for (let i = 0; i < 1400; i++) {
      const a = Math.random() * 7, r = 88 + Math.pow(Math.random(), 2) * 36;
      g.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.5})`;
      g.beginPath(); g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 0.6 + Math.random() * 2.2, 0, 7); g.fill();
    }
  });
  const hull = new THREE.Box3();
  boatContainer.updateMatrixWorld(true);
  boatContainer.children.filter(o => o !== anglerMesh).forEach(o => hull.expandByObject(o));
  const size = hull.getSize(new THREE.Vector3());
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(size.x, 4) * 1.25, Math.min(size.z, 8) * 1.2), new THREE.MeshBasicMaterial({ map: foamTex, transparent: true, depthWrite: false }));
  foam.rotation.x = -Math.PI / 2; boatContainer.add(foam);

  // --- Weather preview: tap the weather pill ---
  const white = new THREE.Color(0xffffff);
  const WX = [null, { name: 'South-easter', live: true, humidity: 78, windKmh: 34, windDirDeg: 140, cloudCover: 0.2, precip: 0, code: 1 },
    { name: 'Winter rain', live: true, humidity: 92, windKmh: 30, windDirDeg: 315, cloudCover: 0.95, precip: 3, code: 63 },
    { name: 'Calm', live: true, humidity: 55, windKmh: 4, windDirDeg: 200, cloudCover: 0.1, precip: 0, code: 0 }];
  const pill = document.getElementById('hud-weather');
  pill.style.pointerEvents = 'auto'; pill.style.cursor = 'pointer';
  pill.addEventListener('pointerdown', e => e.stopPropagation());
  let real = null;
  pill.addEventListener('click', () => {
    if (!wxMode) real = Object.assign({ humidity: undefined, live: false }, state.weather);
    wxMode = (wxMode + 1) % WX.length;
    if (wxMode) { Object.assign(state.weather, WX[wxMode]); showToast('Weather preview: ' + WX[wxMode].name); }
    else { showToast('Weather: live'); Object.assign(state.weather, real); fetchLiveCapeTownWeather(); }
    applyEnvironmentFromTimeAndWeather();
  });

  // --- V&A Waterfront (approximate layout; +x is screen left when looking at the mountain) ---
  const harbour = new THREE.Group(); scene.add(harbour);
  const M = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r || 0.75 });
  function put(geo, mat, x, y, z, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); (parent || harbour).add(m); return m; }
  const box = (w, h, d, mat, x, y, z, p) => put(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p);
  const cyl = (a, b, h, mat, x, y, z, seg, p) => put(new THREE.CylinderGeometry(a, b, h, seg || 16), mat, x, y, z, p);
  const facade = (wall, arch) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = wall; g.fillRect(0, 0, 256, 128);
    for (let x = 8; x < 250; x += 31) [14, 52, 88].forEach((y, i) => {
      g.fillStyle = '#f4efe4'; g.fillRect(x - 2, y - 2, 22, 30); g.fillStyle = '#33475a'; g.fillRect(x, y, 18, i === 2 ? 40 : 26);
      if (arch) { g.beginPath(); g.arc(x + 9, y, 9, Math.PI, 0); g.fill(); }
    });
    return new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(c), roughness: 0.7 });
  };
  const stone = M(0x2e2b27, 1), pave = M(0x45423d, 1), timber = M(0x5a4332), hWhite = M(0xf1eee6), red = M(0xa8322a, 0.6), dark = M(0x2b2f33), steel = M(0xd9dde0, 0.4), concrete = M(0xb9b2a4, 0.9), glass = M(0x4d7590, 0.12);
  const P = (u, v) => [30 + 3.3 * (0.788 * (u - 450) + 0.616 * (v - 170)), 180 + 3.3 * (-0.616 * (u - 450) + 0.788 * (v - 170))];
  const lands = [
    [[12,62],[60,75],[130,118],[165,125],[230,100],[300,90],[352,82],[430,40],[455,22],[466,32],[440,55],[362,94],[340,112],[300,130],[285,150],[264,176],[246,188],[232,197],[226,211],[241,231],[228,241],[214,234],[204,222],[190,236],[200,254],[180,262],[165,250],[150,263],[150,284],[166,292],[158,301],[122,312],[116,332],[122,352],[150,348],[190,342],[202,364],[232,386],[260,402],[262,440],[12,440]],
    [[252,235],[300,231],[322,238],[318,251],[301,256],[297,298],[330,300],[340,284],[420,224],[472,252],[455,266],[380,320],[360,346],[332,394],[300,421],[262,440],[260,402],[234,372],[240,332],[262,318],[271,262]],
    [[12,440],[262,440],[300,421],[360,414],[430,412],[476,440],[546,500],[546,540],[12,540]]
  ].map(a => a.map(q => P(q[0], q[1])));
  lands.forEach(poly => {
    const shape = new THREE.Shape(poly.map(q => new THREE.Vector2(q[0], -q[1])));
    const land = put(new THREE.ExtrudeGeometry(shape, { depth: 2.7, bevelEnabled: false }), [pave, stone], 0, -1.7, 0); land.rotation.x = -Math.PI / 2;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length], n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12);
      for (let k = 0; k < n; k++) { cyl(0.18, 0.2, 2.4, timber, a[0] + (b[0] - a[0]) * k / n, -0.1, a[1] + (b[1] - a[1]) * k / n, 8);
        if (k % 2) put(new THREE.TorusGeometry(0.75, 0.3, 8, 16), M(0x111214, 0.9), a[0] + (b[0] - a[0]) * (k + 0.5) / n, 0.35, a[1] + (b[1] - a[1]) * (k + 0.5) / n).rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]); }
    });
  });
  const inside = (x, z) => lands.some(p => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; });
  const blocked = (x, z) => [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]].some(o => inside(x + o[0], z + o[1]));
  const group = (u, v, build, cx, cz) => { const n = harbour.children.length; build(); const g = new THREE.Group(); harbour.children.slice(n).forEach(o => { o.position.x -= cx; o.position.z -= cz; g.add(o); }); const q = P(u, v); g.position.set(q[0], 0, q[1]); harbour.add(g); return g; };
  // Victoria Wharf: gabled halls along one side of Victoria Basin, plus sheds opposite
  const halls = facade('#e8dcc4', true), sheds = facade('#b86a4a', false), roofRed = M(0x9b4433), roofGrey = M(0x67707a, 0.5);
  function hall(x, z, len, h, mat, roof) {
    box(7, h, len, mat, x, 1 + h / 2, z);
    const g = cyl(4.3, 4.3, len + 0.4, roof, x, 1 + h + 0.95, z, 3); g.rotation.x = -Math.PI / 2; g.scale.z = 0.45;
  }
  const along = (u, v, len, h, mat, roof, turn) => { const g = group(u, v, () => hall(0, 0, len, h, mat, roof), 0, 0); g.rotation.y = turn; g.scale.set(2.5, 3, 5.5); };
  // Victoria Wharf, Quay 4, craft workshop, IMAX, East Pier and city-side rows
  [[232,160],[212,178],[194,194]].forEach((q, i) => along(q[0], q[1], 13, i ? 4 : 5, halls, roofRed, 0.1));
  [[205,214],[170,190],[140,172],[120,150],[175,160]].forEach((q, i) => along(q[0], q[1], 9, 3 + i % 2, i % 2 ? sheds : halls, i % 2 ? roofGrey : roofRed, 0.9));
  [[90,262],[120,250],[100,330],[80,380],[150,400],[200,420],[380,295],[410,270],[430,252],[330,370],[350,430],[120,425]].forEach((q, i) => along(q[0], q[1], 10, 3 + i % 3, i % 2 ? sheds : halls, i % 2 ? roofGrey : roofRed, 0.9 - (i % 3) * 0.5));
  // Clock Tower: red octagonal Victorian tower by the cut, with four clock faces
  const ct = new THREE.Group(); ct.position.set(P(293, 244)[0], 1, P(293, 244)[1]); harbour.add(ct); ct.scale.setScalar(1.6);
  cyl(2.3, 2.5, 3.4, red, 0, 1.7, 0, 8, ct); cyl(2.1, 2.1, 3, red, 0, 5, 0, 8, ct); cyl(1.9, 1.9, 2.6, red, 0, 7.9, 0, 8, ct);
  [3.4, 6.5, 9.3].forEach(y => cyl(2.5, 2.5, 0.28, hWhite, 0, y, 0, 8, ct));
  cyl(0, 2.3, 3, dark, 0, 10.9, 0, 8, ct); cyl(0.05, 0.05, 1.4, dark, 0, 13, 0, 6, ct);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2, f = cyl(0.8, 0.8, 0.12, hWhite, Math.sin(a) * 1.86, 8, Math.cos(a) * 1.86, 24, ct);
    f.rotation.set(Math.PI / 2, 0, -a);
    const hand = box(0.09, 0.6, 0.05, dark, Math.sin(a) * 1.95, 8.2, Math.cos(a) * 1.95, ct); hand.rotation.y = a;
    [1.8, 5].forEach(y => { box(0.7, 1.4, 0.1, glass, Math.sin(a) * 2.2, y, Math.cos(a) * 2.2, ct).rotation.y = a; });
  }
  // Swing bridge across the cut to Alfred Basin (opens as you approach)
  const b0 = P(239, 233), b1 = P(252, 235), span = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), swing = Math.atan2(-(b1[1] - b0[1]), b1[0] - b0[0]);
  const bridge = new THREE.Group(); bridge.position.set(b0[0], 1.2, b0[1]); bridge.rotation.y = swing; harbour.add(bridge);
  bridge.scale.set(span / 10, 2, 2.5);
  box(10, 0.25, 2, steel, 5, 0, 0, bridge);
  for (let x = 0.3; x < 10; x += 1.2) [-0.95, 0.95].forEach(z => box(0.08, 0.8, 0.08, hWhite, x, 0.5, z, bridge));
  [-0.95, 0.95].forEach(z => box(9.8, 0.08, 0.08, hWhite, 5, 0.9, z, bridge));
  // Silo District: Zeitz MOCAA grain silos with faceted glass crown
  group(318, 300, () => {
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) cyl(1.35, 1.35, 11, concrete, 38 + j * 2.6, 6.5, 120 + i * 2.6);
  box(5.6, 17, 4, concrete, 39.3, 9.5, 137.5);
  for (let y = 7; y < 18; y += 2.2) for (let z = 136; z < 140; z += 1.9) put(new THREE.OctahedronGeometry(0.95), glass, 36.5, y, z).scale.set(0.5, 1.1, 1);
  for (let i = 0; i < 6; i++) put(new THREE.OctahedronGeometry(1.1), glass, 37, 12.6, 120 + i * 2.6).scale.set(0.8, 1.2, 1);
  }, 39.5, 128); const silo = harbour.children[harbour.children.length - 1]; silo.rotation.y = 0.6; silo.scale.setScalar(3.6);
  // Cape Wheel
  const wheel = new THREE.Group(); wheel.position.set(P(262, 128)[0], 26, P(262, 128)[1]); wheel.scale.setScalar(2.5); harbour.add(wheel);
  [-0.6, 0.6].forEach(z => put(new THREE.TorusGeometry(8, 0.14, 8, 72), hWhite, 0, 0, z, wheel));
  const cabins = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2;
    if (i < 12) box(0.08, 16, 0.08, steel, 0, 0, 0, wheel).rotation.z = a;
    cabins.push(box(0.9, 1, 1, glass, Math.cos(a) * 8, Math.sin(a) * 8, 0, wheel));
  }
  [-4, 4].forEach(x => { box(0.9, 27, 0.9, hWhite, wheel.position.x + x * 1.25, 13.5, wheel.position.z).rotation.z = x > 0 ? 0.38 : -0.38; });
  // Moored boats and seals
  [[262,205,0x1d4e89],[300,180,0xd8d8d0],[340,135,0xb23a2f],[330,232,0x2e6b4f],[232,262,0xd8a12a],[185,325,0x1d4e89]].forEach(b => {
    const q = P(b[0], b[1]); if (blocked(q[0], q[1])) return;
    group(b[0], b[1], () => { const hull = cyl(1, 1, 5, M(b[2], 0.4), 0, 0.25, 0, 12); hull.rotation.x = Math.PI / 2; hull.scale.z = 0.6; box(1.3, 1.1, 1.8, hWhite, 0, 1.3, -0.6); cyl(0.05, 0.05, 3, steel, 0, 2.5, 1.2, 6); }, 0, 0).scale.setScalar(2.6);
  });
  [[286,252],[284,262],[281,272]].forEach(q => group(q[0], q[1], () => {
    const seal = put(new THREE.SphereGeometry(0.45, 14, 10), M(0x4a3a30, 0.45), 0, 1.3, 0); seal.scale.set(1.5, 0.6, 0.8);
    put(new THREE.SphereGeometry(0.22, 12, 8), seal.material, 0.7, 1.55, 0);
  }, 0, 0));
  // Waterside stone offices and the grid-fronted silo tower (from the photo)
  const at = (u, v, turn, build) => { const g = group(u, v, build, 0, 0); g.rotation.y = turn; return g; };
  const offices = facade('#b3a084', false); offices.map.wrapS = offices.map.wrapT = THREE.RepeatWrapping; offices.map.repeat.set(2, 3);
  at(318, 280, 0.37, () => { box(22, 26, 105, offices, 0, 14, 0); box(23, 1, 107, stone, 0, 27.5, 0); box(14, 4, 40, offices, 0, 30, 10); });
  at(336, 303, 0.37, () => {
    box(24, 62, 24, M(0x26313b, 0.2), 0, 32, 0);
    for (let y = 8; y <= 63; y += 7) box(25, 0.8, 25, stone, 0, y, 0);
    for (let k = -12; k <= 12; k += 6) { box(0.8, 62, 25, stone, k, 32, 0); box(25, 62, 0.8, stone, 0, 32, k); }
  });
  // Sailing yachts with tall masts
  [[292,222],[268,215],[300,205],[245,215],[320,215],[222,205]].forEach((q, i) => { const w = P(q[0], q[1]); if (!blocked(w[0], w[1])) at(q[0], q[1], 0.37 + i * 0.2, () => {
    box(5, 2, 17, M(i % 2 ? 0x17202c : 0xe9e9e4, 0.3), 0, 0.8, 0); box(3.4, 1.4, 6, hWhite, 0, 2.5, -1);
    cyl(0.14, 0.2, 26, steel, 0, 14, 1, 6); box(0.12, 0.12, 8, steel, 0, 4, -3);
  }); });
  // Palms on the quays
  const bark = M(0x6b533c), frond = M(0x2f4a2c, 0.8);
  [[282,262],[280,275],[279,288],[292,300],[240,228],[225,215],[215,226],[300,262]].forEach(q => at(q[0], q[1], 0, () => {
    cyl(0.28, 0.42, 9, bark, 0, 5.4, 0, 7);
    for (let k = 0; k < 8; k++) { const leaf = put(new THREE.ConeGeometry(0.7, 5, 4), frond, Math.cos(k * 0.785) * 2.1, 9.6, Math.sin(k * 0.785) * 2.1); leaf.rotation.set(Math.sin(k * 0.785) * 1.9, 0, -Math.cos(k * 0.785) * 1.9); leaf.scale.z = 0.25; }
  }));
  harbour.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  let wide = false;
  const lens = document.getElementById('btn-lens');
  lens.addEventListener('pointerdown', e => e.stopPropagation());
  lens.addEventListener('click', () => {
    wide = !wide;
    lens.textContent = wide ? '📷 Lens 0.5×' : '📷 Lens 1×';
    lens.classList.toggle('active', wide);
  });

  // --- Greater Cape Town, traced from a south-up satellite screenshot (about 6.6 m per pixel) ---
  const tex = (size, draw, rx, ry) => { const t = canvasTex(size, size, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
  const speck = (g, n, size, cols) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 5, 1 + Math.random() * 5); } };
  const streets = new THREE.MeshStandardMaterial({ roughness: 1, map: tex(512, g => { g.fillStyle = '#6a6c60'; g.fillRect(0, 0, 512, 512); speck(g, 5000, 512, ['#8d8578', '#4f5a44', '#9a6e58', '#b4b0a6', '#55564f']); g.fillStyle = '#3b3d40'; for (let i = 0; i < 512; i += 64) { g.fillRect(i, 0, 7, 512); g.fillRect(0, i, 512, 7); } }, 1 / 500, 1 / 500) });
  const concrete2 = tex(256, g => { g.fillStyle = '#8b867c'; g.fillRect(0, 0, 256, 256); speck(g, 2600, 256, ['#77726a', '#9d988d', '#6b675f']); g.strokeStyle = '#55524b'; g.lineWidth = 2; for (let i = 0; i <= 256; i += 64) { g.strokeRect(i, 0, 64, 256); g.strokeRect(0, i, 256, 64); } }, 1 / 16, 1 / 16);
  pave.map = concrete2; pave.color.set(0x8a857c); stone.map = concrete2; stone.color.set(0x55514a); pave.needsUpdate = stone.needsUpdate = true;
  const ribs = tex(64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#9a9a9a'; for (let i = 0; i < 64; i += 8) g.fillRect(i, 0, 3, 64); }, 2, 1);
  capeTown.children.forEach(c => { c.visible = !!(c.material && (c.material.isShaderMaterial || (c.material.color && c.material.color.getHex() === 0xb9b3a6))); });
  const G = (u, v) => { const e = (610 - u) * 6.6, n = (v - 1700) * 6.6; return [-227 + 0.788 * e - 0.616 * n, 763 - 0.616 * e - 0.788 * n]; };
  function slab(px, mat, depth, top, solid) {
    const pts = px.map(q => G(q[0], q[1]));
    const m = put(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], -p[1]))), { depth, bevelEnabled: false }), mat, 0, top - depth, 0);
    m.rotation.x = -Math.PI / 2; if (solid) lands.push(pts);
  }
  // city ground and Atlantic coast
  slab([[-200,1700],[0,1640],[150,1525],[280,1495],[430,1500],[540,1545],[640,1570],[760,1620],[860,1650],[940,1600],[1030,1520],[1110,1420],[1179,1300],[1240,1100],[1200,850],[1000,600],[-200,600]], streets, 3, 0.5, true);
  // Duncan Dock: working quays with containers and gantry cranes
  const boxCol = [0x9b3b2f, 0x2f5d8a, 0x8a8d8f, 0x3f6b4f];
  [[[215,1545],[245,1525],[345,1635],[318,1655]], [[345,1515],[378,1505],[455,1600],[425,1625]], [[90,1590],[125,1570],[225,1700],[195,1715]]].forEach((q, n) => {
    slab(q, pave, 4, 2, true);
    const a = G((q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2), b = G((q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2), ang = Math.atan2(b[0] - a[0], b[1] - a[1]);
    for (let i = 0; i < 70; i++) {
      const t = 0.1 + Math.random() * 0.8, o = (Math.random() - 0.5) * 70;
      const c = box(6, 3 + 3 * Math.floor(Math.random() * 3), 14, new THREE.MeshStandardMaterial({ color: boxCol[(i + n) % 4], map: ribs, roughness: 0.55 }), a[0] + (b[0] - a[0]) * t + Math.cos(ang) * o, 4, a[1] + (b[1] - a[1]) * t - Math.sin(ang) * o); c.rotation.y = ang;
    }
    for (let i = 1; i < 4; i++) {
      const x = a[0] + (b[0] - a[0]) * i / 4, z = a[1] + (b[1] - a[1]) * i / 4, red = M(0xb5452f, 0.6);
      [-12, 12].forEach(d => box(2.5, 45, 2.5, red, x + d, 24, z)); box(30, 4, 5, red, x, 47, z); box(3, 3, 48, red, x, 50, z + 14).rotation.y = ang + 1.57;
    }
  });
  // buildings: CBD towers, City Bowl, Sea Point and the eastern suburbs  [u0, v0, u1, v1, count, minH, maxH]
  const zones = [[430,1400,720,1560,380,18,95], [430,1180,780,1400,900,6,14], [940,1330,1090,1540,350,9,36], [20,1200,380,1470,800,5,12], [760,1560,900,1630,120,8,20]];
  const windows = (cols, rows, lit) => tex(256, g => { g.fillStyle = lit ? '#000' : '#dcd8ce'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { g.fillStyle = lit ? (Math.random() < 0.35 ? '#ffd28a' : '#000') : ['#34495c', '#4d667c', '#2a3540'][Math.floor(Math.random() * 3)]; g.fillRect((x + 0.18) * 256 / cols, (y + 0.25) * 256 / rows, 0.64 * 256 / cols, 0.55 * 256 / rows); } }, 1, 1);
  const cityMats = [], dummy = new THREE.Object3D(), tint = new THREE.Color();
  [[0, 16, 5, 3], [16, 40, 6, 9], [40, 200, 8, 22]].forEach(cls => {
    const mat = new THREE.MeshStandardMaterial({ map: windows(cls[2], cls[3]), emissiveMap: windows(cls[2], cls[3], true), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.65 }), list = [];
    cityMats.push(mat);
    zones.forEach(q => { for (let i = 0; i < q[4]; i++) { const h = q[5] + Math.pow(Math.random(), 2.2) * (q[6] - q[5]); if (h >= cls[0] && h < cls[1] && Math.random() < 1) list.push([G(q[0] + Math.random() * (q[2] - q[0]), q[1] + Math.random() * (q[3] - q[1])), h]); } });
    const town = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length);
    list.forEach((it, k) => { dummy.position.set(it[0][0], it[1] / 2 + 0.4, it[0][1]); dummy.scale.set(12 + Math.random() * 16, it[1], 12 + Math.random() * 20); dummy.rotation.y = 0.37; dummy.updateMatrix(); town.setMatrixAt(k, dummy.matrix); town.setColorAt(k, tint.setHex([0xe8e2d4, 0xc9ced3, 0xd9b99b, 0x9fabb5, 0xf2efe8, 0xb09a86][k % 6])); });
    town.frustumCulled = false; harbour.add(town);
  });
  // Signal Hill and Lion's Head as textured terrain at their mapped positions
  const vnoise = (x, z) => { const h = (p, q) => { const n = Math.sin(p * 127.1 + q * 311.7) * 43758.5453; return n - Math.floor(n); }, i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
    return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
  const fb = (x, z) => vnoise(x, z) * 0.55 + vnoise(x * 2.3, z * 2.3) * 0.3 + vnoise(x * 5.1, z * 5.1) * 0.15;
  function peak(cx, cz, rx, rz, rot, profile) {
    const g = new THREE.PlaneGeometry(2, 2, 220, 220); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, cols = [], c = new THREE.Color(), rock = new THREE.Color(0x77695a), bush = new THREE.Color(0x26331f), dry = new THREE.Color(0x66603f);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) * rx, z = p.getZ(i) * rz, r = Math.hypot(p.getX(i), p.getZ(i)) * (0.82 + 0.36 * fb(x / 190, z / 190));
      p.setXYZ(i, x, r < 1 ? profile(r) + (fb(x / 55, z / 55) - 0.5) * 34 * (1 - r) : -4, z);
    }
    g.computeVertexNormals();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), steep = 1 - g.attributes.normal.getY(i);
      c.copy(bush).lerp(dry, THREE.MathUtils.smoothstep(fb(x / 80, z / 80), 0.35, 0.7)).lerp(rock, THREE.MathUtils.smoothstep(steep + (fb(x / 25, z / 9) - 0.5) * 0.3, 0.22, 0.45));
      c.multiplyScalar(0.36 + 0.3 * fb(x / 11, z / 11)); cols.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const m = put(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), cx, 0, cz); m.rotation.y = rot;
  }
  const h0 = G(915, 1360), h1 = G(995, 1540);
  peak((h0[0] + h1[0]) / 2, (h0[1] + h1[1]) / 2, 620, 1100, Math.atan2(h1[0] - h0[0], h1[1] - h0[1]), r => 250 * Math.pow(1 - r * r, 1.6));
  peak(-692, 5151, 1150, 1150, 0, r => r < 0.1 ? 669 - r * 500 : r < 0.17 ? 619 - (r - 0.1) * 2700 : 430 * Math.pow((1 - r) / 0.83, 1.5));
  // Cape Town Stadium and Green Point Lighthouse
  const sp = G(778, 1682);
  put(new THREE.CylinderGeometry(130, 105, 42, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfe3e6, roughness: 0.4, side: THREE.DoubleSide }), sp[0], 22, sp[1]);
  put(new THREE.TorusGeometry(108, 24, 8, 64), M(0xc4c9cd, 0.5), sp[0], 43, sp[1]).rotation.x = Math.PI / 2;
  const lh = G(922, 1614);
  for (let i = 0; i < 5; i++) cyl(4 - i * 0.3, 4.3 - i * 0.3, 4, i % 2 ? hWhite : red, lh[0], 3 + i * 4, lh[1]);

  // Detail cells: bollards, lamps, people, trees and rooftop plant appear within 350 m
  const cells = {}, lampMat = new THREE.MeshStandardMaterial({ color: 0xfff1c8, emissive: 0xffc870, emissiveIntensity: 0 });
  const kinds = [[new THREE.CylinderGeometry(0.22, 0.3, 0.7, 10), M(0x1c1d20, 0.5), 0.35], [new THREE.CylinderGeometry(0.08, 0.12, 5, 8), M(0x30343a, 0.5), 2.5], [new THREE.SphereGeometry(0.3, 12, 8), lampMat, 5.1],
    [new THREE.CylinderGeometry(0.2, 0.16, 1.25, 10), M(0xffffff, 0.8), 0.65], [new THREE.SphereGeometry(0.15, 10, 8), M(0xa9754f, 0.7), 1.45], [new THREE.CylinderGeometry(0.18, 0.26, 3, 7), M(0x5d4330, 0.9), 1.5], [new THREE.IcosahedronGeometry(2, 2), M(0x34502c, 0.95), 4]];
  const prop = (kind, x, z) => { const key = Math.floor(x / 250) + ',' + Math.floor(z / 250), c = cells[key] || (cells[key] = { x: (Math.floor(x / 250) + 0.5) * 250, z: (Math.floor(z / 250) + 0.5) * 250, items: kinds.map(() => []) }); c.items[kind].push([x, z]); };
  lands.slice(0, 3).forEach(poly => poly.forEach((a, i) => {
    const b = poly[(i + 1) % poly.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!len) return;
    let nx = -(b[1] - a[1]) / len, nz = (b[0] - a[0]) / len;
    if (!inside((a[0] + b[0]) / 2 + nx * 2, (a[1] + b[1]) / 2 + nz * 2)) { nx = -nx; nz = -nz; }
    for (let d = 4; d < len; d += 6) {
      const x = a[0] + (b[0] - a[0]) * d / len, z = a[1] + (b[1] - a[1]) * d / len;
      prop(0, x + nx * 0.8, z + nz * 0.8);
      if (d % 24 < 6) { prop(1, x + nx * 3, z + nz * 3); prop(2, x + nx * 3, z + nz * 3); }
      if (Math.random() < 0.35) { const k = 2 + Math.random() * 8, px = x + nx * k, pz = z + nz * k; prop(3, px, pz); prop(4, px, pz); }
      if (Math.random() < 0.18) { prop(5, x + nx * 11, z + nz * 11); prop(6, x + nx * 11, z + nz * 11); }
    }
  }));
  Object.values(cells).forEach(c => {
    c.group = new THREE.Group(); c.group.visible = false; harbour.add(c.group);
    c.items.forEach((list, k) => { if (!list.length) return; const m = new THREE.InstancedMesh(kinds[k][0], kinds[k][1], list.length);
      list.forEach((p, i) => { dummy.position.set(p[0], 1 + kinds[k][2], p[1]); dummy.scale.set(1, 1, 1); dummy.rotation.y = 0; dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (k === 3) m.setColorAt(i, tint.setHex([0x274b7a, 0x9c2f2a, 0xd9d4c5, 0x2f2f33, 0x3c6b4a][i % 5])); });
      m.frustumCulled = false; c.group.add(m); });
  });
  setInterval(() => Object.values(cells).forEach(c => { c.group.visible = Math.hypot(camera.position.x - c.x, camera.position.z - c.z) < 350; }), 400);
  // keep light and weather current
  setInterval(applyEnvironmentFromTimeAndWeather, 60000); setInterval(fetchLiveCapeTownWeather, 600000);
  setInterval(() => { if (!state.weather.readAt) fetchLiveCapeTownWeather(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { fetchLiveCapeTownWeather(); applyEnvironmentFromTimeAndWeather(); } });

  // --- Performance: batch static meshes, drop triangles that can never be seen ---
  function batch(root, skip) {
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), groups = {}, at = new THREE.Vector3();
    (function walk(o) {
      if (skip.includes(o)) return;
      const m = o.material, g = o.geometry;
      if (o.isMesh && !o.isInstancedMesh && o.visible && !Array.isArray(m) && m.isMeshStandardMaterial && !m.transparent && !m.vertexColors && g.attributes.position.count < 6000) {
        at.setFromMatrixPosition(o.matrixWorld);
        const key = [m.color.getHex(), m.roughness, m.metalness, m.map && m.map.uuid, m.emissive.getHex(), m.side, m.envMapIntensity, o.receiveShadow, o.castShadow, Math.floor(at.x / 450), Math.floor(at.z / 450)].join();
        (groups[key] || (groups[key] = [])).push(o);
      }
      o.children.forEach(walk);
    })(root);
    Object.values(groups).forEach(list => {
      if (list.length < 2) return;
      const P = [], N = [], U = [], O = [], I = [], v = new THREE.Vector3(), mat = new THREE.Matrix4(), nm = new THREE.Matrix3();
      list.forEach(o => {
        const g = o.geometry, p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, base = P.length / 3;
        mat.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(mat);
        for (let i = 0; i < p.count; i++) {
          O.push(p.getX(i), p.getY(i), p.getZ(i));
          v.fromBufferAttribute(p, i).applyMatrix4(mat); P.push(v.x, v.y, v.z);
          v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
          U.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
        }
        if (g.index) for (let i = 0; i < g.index.count; i++) I.push(base + g.index.getX(i)); else for (let i = 0; i < p.count; i++) I.push(base + i);
      });
      const g = new THREE.BufferGeometry();
      [['position', P, 3], ['normal', N, 3], ['uv', U, 2], ['aObj', O, 3]].forEach(a => g.setAttribute(a[0], new THREE.Float32BufferAttribute(a[1], a[2])));
      g.setIndex(I);
      const material = list[0].material.clone(); material.defines = Object.assign({}, material.defines, { BAKED: '' });
      const mesh = new THREE.Mesh(g, material); mesh.receiveShadow = list[0].receiveShadow; mesh.castShadow = list[0].castShadow; mesh.matrixAutoUpdate = false;
      root.add(mesh); list.forEach(o => { if (o.children.length) o.visible = true, o.geometry = new THREE.BufferGeometry(); else o.parent.remove(o); });
    });
  }
  batch(harbour, [wheel, bridge]); batch(bridge, []); batch(wheel, cabins);
  const hands = []; anglerMesh.traverse(o => { if (o.isMesh && o.geometry.parameters && o.geometry.parameters.radius === 0.05 && o.children.length) hands.push(o); });
  hands.forEach(h => { const fg = new THREE.Group(); h.children.slice().forEach(c => fg.add(c)); h.add(fg); batch(fg, []); });
  function trim(mesh, dead) {
    const g = mesh.geometry, p = g.attributes.position, idx = g.index.array, keep = [];
    for (let i = 0; i < idx.length; i += 3) if (![dead(p, idx[i]), dead(p, idx[i + 1]), dead(p, idx[i + 2])].every(Boolean)) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    g.setIndex(keep);
  }
  // mountain: fully underwater, or on the far side that faces away from the bay
  capeTown.children.forEach(c => { if (c.visible && c.material && c.material.uniforms && c.material.uniforms.uFogDensity) trim(c, (p, i) => p.getY(i) < 0.9 || p.getZ(i) > 45); });
  harbour.children.forEach(c => { if (c.isMesh && c.material.vertexColors) trim(c, (p, i) => p.getY(i) <= -3.9); });

  // --- Water simulation: a wave-equation grid that travels with the boat ---
  const SIM = { n: 256, size: 40, on: renderer.capabilities.isWebGL2 && renderer.extensions.has('EXT_color_buffer_float'), t: 0, centre: new THREE.Vector2(), prev: {} };
  const cell = SIM.size / SIM.n;
  const rtOpts = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, stencilBuffer: false };
  let simA = new THREE.WebGLRenderTarget(SIM.n, SIM.n, rtOpts), simB = simA.clone();
  const simMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: null }, uShift: { value: new THREE.Vector2() }, uCentre: { value: SIM.centre }, uSrc: { value: Array.from({ length: 16 }, () => new THREE.Vector4()) },
      uFoam: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uHull: { value: new THREE.Vector4() }, uHullSize: { value: new THREE.Vector2(3, 1.2) } },
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D uMap; uniform vec2 uShift, uCentre, uHullSize; uniform vec4 uSrc[16]; uniform vec4 uFoam[6]; uniform vec4 uHull; varying vec2 vU;
      float solid(vec2 uv) { vec2 r = uCentre + (uv - 0.5) * ${SIM.size.toFixed(1)} - uHull.xy; vec2 q = vec2(dot(r, uHull.zw), dot(r, vec2(-uHull.w, uHull.z))) / uHullSize; return step(dot(q, q), 1.0); }
      void main() {
        vec2 uv = vU + uShift; float e = ${(1 / SIM.n).toFixed(8)};
        vec2 c = texture2D(uMap, uv).rg;
        // the hull reflects: a neighbour inside it mirrors this cell
        float sum = 0.0; vec2 o[4]; o[0] = vec2(e, 0.0); o[1] = vec2(-e, 0.0); o[2] = vec2(0.0, e); o[3] = vec2(0.0, -e);
        for (int i = 0; i < 4; i++) sum += solid(vU + o[i]) > 0.5 ? c.r : texture2D(uMap, uv + o[i]).r;
        float h = c.r + (c.r - c.g) * 0.991 + 0.14 * (sum - 4.0 * c.r);
        vec2 w = uCentre + (vU - 0.5) * ${SIM.size.toFixed(1)};
        for (int i = 0; i < 16; i++) { vec4 s = uSrc[i]; if (s.w != 0.0) { vec2 d = w - s.xy; h += s.w * exp(-dot(d, d) / (s.z * s.z)); } }
        float edge = smoothstep(0.0, 0.08, vU.x) * smoothstep(0.0, 0.08, 1.0 - vU.x) * smoothstep(0.0, 0.08, vU.y) * smoothstep(0.0, 0.08, 1.0 - vU.y);
        h = clamp(h * 0.999 * mix(0.9, 1.0, edge), -0.6, 0.6) * (1.0 - solid(vU));
        float spread = 0.0; for (int i = 0; i < 4; i++) spread += texture2D(uMap, uv + o[i]).b;
        float foam = mix(texture2D(uMap, uv).b, spread * 0.25, 0.18) * 0.992;
        for (int i = 0; i < 6; i++) { vec4 s = uFoam[i]; if (s.w > 0.0) { vec2 d = w - s.xy; foam += s.w * exp(-dot(d, d) / (s.z * s.z)); } }
        gl_FragColor = vec4(h, c.r, min(foam, 1.0) * edge * (1.0 - solid(vU)), 1.0);
      }` });
  const simScene = new THREE.Scene(), simCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat));
  Object.assign(oceanMat.uniforms, { uSim: { value: simA.texture }, uSimC: { value: SIM.centre }, uSimOn: { value: SIM.on ? 1 : 0 } });
  if (SIM.on) {
    // Blend the 256x256 wave-equation simulation with restored vertex dipoles & Reverse Karman fish wake
    oceanMat.vertexShader = 'uniform float uSimOn;\n' + oceanMat.vertexShader;
    oceanMat.fragmentShader = 'uniform sampler2D uSim; uniform vec2 uSimC; uniform float uSimOn;\n' + oceanMat.fragmentShader
      .replace('vec3 viewDir = normalize(cameraPosition - vWorldPos);', `
        vec2 su = (vWorldPos.xz - uSimC) / ${SIM.size.toFixed(1)} + 0.5;
        float inside = smoothstep(0.0, 0.1, su.x) * smoothstep(0.0, 0.1, 1.0 - su.x) * smoothstep(0.0, 0.1, su.y) * smoothstep(0.0, 0.1, 1.0 - su.y);
        float se = ${(1 / SIM.n).toFixed(8)};
        vec2 slope = vec2(texture2D(uSim, su + vec2(se, 0.0)).r - texture2D(uSim, su - vec2(se, 0.0)).r, texture2D(uSim, su + vec2(0.0, se)).r - texture2D(uSim, su - vec2(0.0, se)).r) / ${(2 * cell).toFixed(5)};
        n = normalize(n + vec3(-slope.x, 0.0, -slope.y) * inside * 1.6);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);`)
      .replace('col = mix(col, foamTint, foam);', `foam *= 1.0 - 0.25 * uSimOn * inside;
        float trail = texture2D(uSim, su).b * inside;
        float froth = smoothstep(0.1, 0.9, trail * (0.35 + 1.3 * n2d(vWorldPos.xz * 3.1) * n2d(vWorldPos.xz * 7.3 + 4.0) * 2.0));
        col = mix(col, foamTint, max(foam, froth * 0.85));`);
    oceanMat.needsUpdate = true;
  }
  const later = [], bursts = [];
  function simUpdate(dt, time) {
    if (!SIM.on) { state.drops = []; return; }
    const src = [], add = (x, z, r, a) => { if (src.length < 16 && Math.abs(a) > 0.0004) src.push([x, z, r, a]); };
    // a body moving through water lifts it ahead and leaves a hollow behind
    const move = (key, x, z, r, a) => { const p = SIM.prev[key]; SIM.prev[key] = [x, z]; if (!p) return; const d = Math.hypot(x - p[0], z - p[1]); if (d > 0.004 && d < 3) { const k = a * Math.min(1, d / 0.08); add(x, z, r, k); add(p[0], p[1], r, -k); } };
    SIM.t += dt; const steps = Math.min(3, Math.floor(SIM.t * 60)); if (steps < 1) return; SIM.t = Math.min(SIM.t - steps / 60, 0.05);
    const h = state.boatHeading, fx = Math.sin(h), fz = Math.cos(h), bx = state.boatX, bz = state.boatZ, speed = Math.abs(state.boatSpeed || 0);
    // boat: bow and stern wake, and slow rings as the hull bobs
    move('bow', bx + fx * 2.8, bz + fz * 2.8, 0.55, Math.min(0.09, speed * 0.012));
    move('stern', bx - fx * 2.8, bz - fz * 2.8, 0.7, Math.min(0.08, speed * 0.01));
    const lift = getWaveHeight(bx, bz, time), vy = SIM.lift === undefined ? 0 : (lift - SIM.lift) / Math.max(dt, 0.016); SIM.lift = lift;
    for (const side of [-1, 1]) add(bx + fz * 1.5 * side, bz - fx * 1.5 * side, 0.5, THREE.MathUtils.clamp(vy, -0.6, 0.6) * 0.004);
    if (state.phase === 'fighting' && activeFishMesh) {
      const fu = activeFishMesh.userData, p = state.lurePos, near = THREE.MathUtils.clamp(1.25 - ((fu.depth || 1) - (fu.hh || 0.5)) * 0.45, 0.35, 1);
      const yaw = activeFishMesh.rotation.y, hx = Math.cos(yaw), hz = -Math.sin(yaw), beat = Math.sin(fu.ph || time * 8), half = fu.hl || 0.8, wild = state.fishBurst ? 1.5 : 1;
      if (!(state.fishLeapProgress > 0.05 && state.fishLeapProgress < 0.95)) {
        move('head', p.x + hx * half * 0.7, p.z + hz * half * 0.7, 0.4, 0.07 * near);
        add(p.x - hx * half - hz * beat * 0.35, p.z - hz * half + hx * beat * 0.35, 0.3, 0.016 * near * wild * beat);
      }
      // where the taut line cuts the surface
      move('line', p.x + (rodTipWorld.x - p.x) * 0.05, p.z + (rodTipWorld.z - p.z) * 0.05, 0.18, 0.015 + 0.04 * state.tension);
    } else if (lureGroup.visible) {
      const p = lureGroup.position; move('line', p.x, p.z, 0.22, 0.03); add(p.x, p.z, 0.2, Math.sin(time * 4.2) * 0.0025);
    }
    // splashes, followed by the droplets landing around them
    (state.drops || []).splice(0).forEach(d => {
      add(d[0], d[1], 0.25 + d[2] * 0.09, -Math.min(0.3, d[2] * 0.045));
      if (d[2] > 3 && bursts.length < 3) bursts.push([d[0], d[1], 0.3 + d[2] * 0.1, 0.35]);
      if (d[2] > 3) for (let i = 0; i < 9; i++) { const a = Math.random() * 6.3, r = 0.6 + Math.random() * d[2] * 0.4; later.push([time + 0.25 + Math.random() * 0.6, d[0] + Math.cos(a) * r, d[1] + Math.sin(a) * r]); }
    });
    for (let i = later.length - 1; i >= 0; i--) if (later[i][0] <= time) { add(later[i][1], later[i][2], 0.17, -0.035); later.splice(i, 1); }
    const u = simMat.uniforms, size = typeof foam !== 'undefined' ? foam.geometry.parameters : null;
    u.uHull.value.set(bx, bz, fx, fz); if (size) u.uHullSize.value.set(Math.min(3.4, size.height * 0.36), Math.min(1.4, size.width * 0.34));
    const froth = bursts.splice(0), way = Math.max(0, speed - 1.2);
    if (way > 0) {
      froth.push([bx - fx * 3.3, bz - fz * 3.3, 0.75, Math.min(0.16, way * 0.022)]);
      for (const side of [-1, 1]) froth.push([bx + fx * 1.6 + fz * 1.25 * side, bz + fz * 1.6 - fx * 1.25 * side, 0.35, Math.min(0.1, way * 0.012)]);
    }
    for (let k = 0; k < steps; k++) {
      u.uFoam.value.forEach((v, i) => { const q = froth[i]; if (q) v.set(q[0], q[1], q[2], q[3]); else v.set(0, 0, 1, 0); });
      // scroll the grid by whole cells so ripples stay where they are in the world
      const cx = Math.round(bx / cell) * cell, cz = Math.round(bz / cell) * cell;
      u.uShift.value.set((cx - SIM.centre.x) / SIM.size, (cz - SIM.centre.y) / SIM.size); SIM.centre.set(cx, cz);
      u.uSrc.value.forEach((v, i) => { const q = k === 0 && src[i]; if (q) v.set(q[0], q[1], q[2], q[3]); else v.set(0, 0, 1, 0); });
      u.uMap.value = simA.texture; renderer.setRenderTarget(simB); renderer.render(simScene, simCam);
      const t = simA; simA = simB; simB = t;
    }
    renderer.setRenderTarget(null); oceanMat.uniforms.uSim.value = simA.texture;
  }

  // --- Main Loop ---
  let lastTime = performance.now(), elapsedTime = 0, envTick = 0;
  const camTargetPos = new THREE.Vector3(), camTargetLook = new THREE.Vector3(), curLook = new THREE.Vector3(0, 5, 45);
  const playerWorld = new THREE.Vector3();

  // --- Half-Res Planar Water Reflection Render Target (mirrors Table Mountain, Boat & Sky!) ---
  const reflW = Math.max(256, Math.floor(window.innerWidth * 0.5));
  const reflH = Math.max(144, Math.floor(window.innerHeight * 0.5));
  const reflTarget = new THREE.WebGLRenderTarget(reflW, reflH, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const reflCam = new THREE.PerspectiveCamera();
  const reflTargetVec = new THREE.Vector3();
  const reflDirVec = new THREE.Vector3();
  oceanMat.uniforms.tPlanarRefl.value = reflTarget.texture;
  oceanMat.uniforms.uReflStrength.value = 1.0;

  // --- Screen-Space Camera Lens Water Droplets ---
  const lensDropsCanvas = document.getElementById('lens-drops');
  const lensCtx = lensDropsCanvas ? lensDropsCanvas.getContext('2d') : null;
  const lensDrops = [];
  function resizeLensCanvas() {
    if (!lensDropsCanvas) return;
    lensDropsCanvas.width = window.innerWidth;
    lensDropsCanvas.height = window.innerHeight;
  }
  resizeLensCanvas();
  window.addEventListener('resize', () => {
    resizeLensCanvas();
    reflTarget.setSize(Math.max(256, Math.floor(window.innerWidth * 0.5)), Math.max(144, Math.floor(window.innerHeight * 0.5)));
  });
  function spawnLensDrops(count = 4) {
    if (!lensDropsCanvas || lensDrops.length > 36) return;
    for (let i = 0; i < count; i++) {
      lensDrops.push({
        x: Math.random() * lensDropsCanvas.width,
        y: Math.random() * lensDropsCanvas.height * 0.78,
        r: 3.5 + Math.random() * 10.5,
        vy: 14 + Math.random() * 38,
        age: 0,
        life: 2.2 + Math.random() * 2.6
      });
    }
  }
  function updateAndDrawLensDrops(dt) {
    if (!lensCtx || !lensDropsCanvas) return;
    lensCtx.clearRect(0, 0, lensDropsCanvas.width, lensDropsCanvas.height);
    for (let i = lensDrops.length - 1; i >= 0; i--) {
      const d = lensDrops[i];
      d.age += dt;
      if (d.age >= d.life) { lensDrops.splice(i, 1); continue; }
      d.y += d.vy * dt * (d.age > 0.35 ? 1.0 : 0.15);
      const fade = d.age < 0.12 ? d.age / 0.12 : Math.max(0, 1.0 - (d.age - 0.5) / (d.life - 0.5));
      // Beaded refraction body
      const g = lensCtx.createRadialGradient(d.x - d.r * 0.25, d.y - d.r * 0.25, d.r * 0.1, d.x, d.y, d.r);
      g.addColorStop(0.0, `rgba(255,255,255,${0.26 * fade})`);
      g.addColorStop(0.65, `rgba(170,220,242,${0.12 * fade})`);
      g.addColorStop(0.92, `rgba(20,55,78,${0.22 * fade})`);
      g.addColorStop(1.0, `rgba(255,255,255,0)`);
      lensCtx.fillStyle = g;
      lensCtx.beginPath();
      lensCtx.ellipse(d.x, d.y, d.r * 0.88, d.r * 1.12, 0, 0, Math.PI * 2);
      lensCtx.fill();
      // Specular bottom-lip crescent glint
      lensCtx.strokeStyle = `rgba(255,255,255,${0.55 * fade})`;
      lensCtx.lineWidth = Math.max(1, d.r * 0.13);
      lensCtx.beginPath();
      lensCtx.arc(d.x, d.y + d.r * 0.1, d.r * 0.62, Math.PI * 0.2, Math.PI * 0.8);
      lensCtx.stroke();
    }
  }

  function animate(now) {
    requestAnimationFrame(animate);
    if (document.hidden) { lastTime = now; return; }
    const rawDtMs = now - lastTime;
    const dt = Math.min(0.05, rawDtMs / 1000);
    lastTime = now; elapsedTime += dt; envTick += dt;

    if (qualityController && state.started && state.graphicsPreset === 'auto') {
      const prevRatio = qualityController.getRatio();
      const nextRatio = qualityController.recordFrame(rawDtMs);
      if (nextRatio !== prevRatio) {
        applyRenderResolution(nextRatio);
      }
    }

    if (envTick > 30) { envTick = 0; applyEnvironmentFromTimeAndWeather(); }

    oceanMat.uniforms.uTime.value = elapsedTime;
    skyMat.uniforms.uTime.value = elapsedTime;

    // Boat Driving vs Deck Walking Input
    let inX = state.joyX, inY = -state.joyY;
    if (state.keys['KeyA'] || state.keys['ArrowLeft']) inX -= 1;
    if (state.keys['KeyD'] || state.keys['ArrowRight']) inX += 1;
    if (state.keys['KeyW'] || state.keys['ArrowUp']) inY += 1;
    if (state.keys['KeyS'] || state.keys['ArrowDown']) inY -= 1;

    if (state.started && !state.activeModal && state.mode === 'driving') {
      const maxSpd = state.equipped.boats === 2 ? 15.5 : state.equipped.boats === 1 ? 13.0 : 10.2;
      const throttle = THREE.MathUtils.clamp(inY, -1, 1);
      const steer = THREE.MathUtils.clamp(inX, -1, 1);
      if (Math.abs(throttle) > 0.05) {
        state.boatSpeed += throttle * (throttle > 0 ? 7.5 : 5.2) * dt;
      } else {
        state.boatSpeed *= Math.pow(0.28, dt); // realistic water drag
      }
      state.boatSpeed = THREE.MathUtils.clamp(state.boatSpeed, -maxSpd * 0.42, maxSpd);
      const steerEffect = THREE.MathUtils.clamp(Math.abs(state.boatSpeed) / 3.0, 0.25, 1.0) * (state.boatSpeed >= -0.2 ? 1 : -1);
      state.boatTurnRate = THREE.MathUtils.lerp(state.boatTurnRate, -steer * 1.15 * steerEffect, dt * 5.0);
      state.boatHeading += state.boatTurnRate * dt;
      state.boatBank = THREE.MathUtils.lerp(state.boatBank, -steer * Math.min(1, Math.abs(state.boatSpeed) / 8.0) * 0.14, dt * 5.5);

      const sinH = Math.sin(state.boatHeading), cosH = Math.cos(state.boatHeading);
      const nx = state.boatX + sinH * state.boatSpeed * dt;
      const nz = state.boatZ + cosH * state.boatSpeed * dt;
      // Keep inside navigable Table Bay ocean (clear of Table Mountain shoreline & far horizon)
      if (blocked(nx, nz) && !blocked(state.boatX, state.boatZ)) { state.boatSpeed *= -0.3; }
      else {
      state.boatX = THREE.MathUtils.clamp(nx, -1600, 1200);
      state.boatZ = THREE.MathUtils.clamp(nz, -500, 1900); }

      // Speed readout in knots (1 unit/s ≈ 1.94 kn scaled nicely for game feel)
      elSpeedPill.textContent = (Math.abs(state.boatSpeed) * 1.65).toFixed(1) + ' kn';

      // Spin stainless outboard propellers proportional to boat speed
      const absSpd = Math.abs(state.boatSpeed);
      if (boatMesh.userData && boatMesh.userData.propellers) {
        boatMesh.userData.propellers.forEach(p => { p.rotation.z += dt * (4 + state.boatSpeed * 2.8); });
      }
      // Persistent curved foam wake ribbon + prop roostertail + dual bow-spray fans!
      if (absSpd > 1.2) {
        const bInfo = GEAR.boats[state.equipped.boats];
        const bLen = bInfo.length;
        const bWid = bInfo.width;
        const sx = state.boatX - sinH * (bLen * 0.58);
        const sz = state.boatZ - cosH * (bLen * 0.58);
        if (Math.random() < dt * (10 + absSpd * 1.5)) {
          spawnWakeFoam(sx, sz, state.boatHeading, bWid * 0.65, Math.min(0.68, 0.25 + absSpd * 0.04));
        }
        if (absSpd > 2.6 && Math.random() < dt * (10 + absSpd * 2.0)) {
          const swy = getWaveHeight(sx, sz, elapsedTime);
          spawnDirectionalSpray(sx, swy, sz, -sinH, -cosH, 2, 1.6 + absSpd * 0.2);
          // Symmetrical dual bow-spray roostertails peeling off flared hull sides
          [-1, 1].forEach(side => {
            const bx = state.boatX + sinH * (bLen * 0.22) + cosH * (side * bWid * 0.48);
            const bz = state.boatZ + cosH * (bLen * 0.22) - sinH * (side * bWid * 0.48);
            const bwy = getWaveHeight(bx, bz, elapsedTime);
            spawnDirectionalSpray(bx, bwy, bz, cosH * side - sinH * 0.4, -sinH * side - cosH * 0.4, 2, 1.8 + absSpd * 0.22);
          });
        }
      }
      if (engineGain && engineOsc) {
        const spdNorm = absSpd / maxSpd;
        engineGain.gain.setTargetAtTime(state.soundOn ? 0.035 + spdNorm * 0.065 : 0, audioCtx.currentTime, 0.08);
        engineOsc.frequency.setTargetAtTime(46 + spdNorm * 95, audioCtx.currentTime, 0.08);
      }
    } else {
      // Gentle water drag to stop when in fishing mode
      state.boatSpeed *= Math.pow(0.18, dt);
      state.boatBank = THREE.MathUtils.lerp(state.boatBank, 0, dt * 4);
      if (engineGain && audioCtx) engineGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);

      // Walk Around Boat Deck (Fishing Mode)
      if (state.started && !state.activeModal && state.phase !== 'bite_scene') {
        let mx = inX, mz = inY;
        const mLen = Math.hypot(mx, mz);
        if (mLen > 0.05) {
          mx /= Math.max(1, mLen); mz /= Math.max(1, mLen);
          state.walkX -= mx * dt * 2.5;
          state.walkZ += mz * dt * 2.5;
          clampPlayerOnDeck();
          state.walkBob += dt * 9.5;
        }
      }
    }

    // Apply boat world position & heading + Buoyancy sampled at boat world coordinates
    const hCenter = getWaveHeight(state.boatX, state.boatZ, elapsedTime);
    const sinB = Math.sin(state.boatHeading), cosB = Math.cos(state.boatHeading);
    const hBow = getWaveHeight(state.boatX + sinB * 2.8, state.boatZ + cosB * 2.8, elapsedTime);
    const hStern = getWaveHeight(state.boatX - sinB * 2.8, state.boatZ - cosB * 2.8, elapsedTime);
    const hPort = getWaveHeight(state.boatX - cosB * 1.4, state.boatZ + sinB * 1.4, elapsedTime);
    const hStar = getWaveHeight(state.boatX + cosB * 1.4, state.boatZ - sinB * 1.4, elapsedTime);
    const planeTrim = Math.min(0.14, Math.max(-0.04, state.boatSpeed * 0.008));

    boatContainer.position.set(state.boatX, hCenter * 0.92 + 0.34, state.boatZ);
    boatContainer.rotation.y = state.boatHeading;
    const accelPitch = THREE.MathUtils.clamp(state.boatSpeed * 0.0085, -0.04, 0.09);
    boatContainer.rotation.x = THREE.MathUtils.lerp(boatContainer.rotation.x, (hStern - hBow) * 0.14 - planeTrim - accelPitch, dt * 5.2);
    boatContainer.rotation.z = THREE.MathUtils.lerp(boatContainer.rotation.z, (hPort - hStar) * 0.18 + state.boatBank * 1.18, dt * 5.5);

    // Clouds & gulls
    if (capeTown.userData.tablecloth) {
      capeTown.userData.tablecloth.position.x = Math.sin(elapsedTime * 0.04) * 6;
      capeTown.userData.tablecloth.position.y = Math.sin(elapsedTime * 0.18) * 0.45;
    }
    updateFishShoalsAndRadar(dt);
    if (capeTown.userData.seaMist) capeTown.userData.seaMist.position.x = Math.sin(elapsedTime * 0.032) * 14;
    gulls.forEach(g => {
      const u = g.userData; u.angle += u.speed * dt;
      g.position.set(Math.cos(u.angle) * u.radius, u.height + Math.sin(elapsedTime * 0.9 + u.flapPhase) * 1.1, u.centerZ + Math.sin(u.angle) * u.radius * 0.65);
      g.rotation.y = -u.angle;
      const flap = Math.sin(elapsedTime * 4.2 + u.flapPhase) * 0.45;
      u.lw.rotation.z = flap; u.rw.rotation.z = -flap;
    });

    // Live Rain Streaks Animation
    if (rainLines.visible) {
      const rp = rainGeo.attributes.position.array;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const idx = i * 6;
        rp[idx + 1] -= 28 * dt; rp[idx + 4] -= 28 * dt;
        if (rp[idx + 1] < 0) {
          const ry = 22 + Math.random() * 8;
          rp[idx + 1] = ry; rp[idx + 4] = ry - 1.1;
        }
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    // Phase logic
    simUpdate(dt, elapsedTime);
    const us = oceanMat.uniforms.uShade.value, hooked = state.phase === 'fighting' && activeFishMesh && activeFishMesh.userData.hh !== undefined;
    if (hooked) {
      const fu = activeFishMesh.userData, under = Math.max(0, fu.depth - fu.hh);
      us.set(state.fishLeapProgress > 0.08 && state.fishLeapProgress < 0.92 ? 0 : THREE.MathUtils.clamp(0.8 - under * 0.3, 0.4, 0.75), Math.max(0.45, fu.hl), Math.max(0.16, fu.hl * 0.32));
      oceanMat.uniforms.uAxis.value.set(Math.cos(activeFishMesh.rotation.y), -Math.sin(activeFishMesh.rotation.y));
    } else us.x = 0;
    const glow = THREE.MathUtils.clamp((0.6 - capeTown.userData.mtnMat.uniforms.uSunColor.value.g) * 4, 0, 1);
    cityMats.forEach(m => { m.emissiveIntensity = glow; }); lampMat.emissiveIntensity = glow * 1.5;
    const fov = wide ? THREE.MathUtils.clamp(2 * Math.atan(Math.tan(53 * Math.PI / 180) / camera.aspect) * 180 / Math.PI, 70, 110) : 58;
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    capeTown.scale.setScalar(26); capeTown.rotation.y = 21 * Math.PI / 180; capeTown.position.set(-227, 0, 763);
    capeTown.userData.mtnMat.uniforms.uFogDensity.value = (state.weather.code === 45 || state.weather.code === 48) ? 0.0006 : 0.00012;
    capeTown.userData.mtnMat.uniforms.uFogColor.value.setHex(0x748aa6).multiplyScalar(Math.max(0.25, capeTown.userData.mtnMat.uniforms.uSunColor.value.g));
    const haze = (state.weather.code === 45 || state.weather.code === 48) ? 0.0022 : state.weather.precip > 0.05 ? 0.0005 : 0.00011;
    scene.fog.density = haze; oceanMat.uniforms.uFogDensity.value = haze * 1.6;
    if (harbour.visible) {
      wheel.rotation.z += dt * 0.12; cabins.forEach(c => { c.rotation.z = -wheel.rotation.z; });
      const open = swing + (Math.hypot(state.boatX - (b0[0] + b1[0]) / 2, state.boatZ - (b0[1] + b1[1]) / 2) < 60 ? Math.PI / 2 : 0);
      bridge.rotation.y += (open - bridge.rotation.y) * Math.min(1, dt * 1.5);
    }
    const dusk = THREE.MathUtils.clamp((0.6 - capeTown.userData.mtnMat.uniforms.uSunColor.value.g) * 4, 0, 1);
    capeTown.userData.cityMats.forEach(m => { m.emissiveIntensity = dusk; });
    const w = state.weather, wet = w.precip > 0.05 || (w.code >= 51 && w.code <= 82), ou = oceanMat.uniforms;
    ou.uRain.value = wet ? 1 : 0; ou.uGust.value = Math.min(1.5, w.windKmh / 30); ou.uRipT.value = elapsedTime;
    const su = capeTown.userData.sheet.material.uniforms, se = w.windDirDeg >= 90 && w.windDirDeg <= 180;
    compositeMat.uniforms.uOver.value = wet ? 0.6 : THREE.MathUtils.clamp((w.cloudCover - 0.7) * 1.5, 0, 0.4);
    su.uT.value = elapsedTime * (0.6 + w.windKmh / 30); su.uLight.value.copy(capeTown.userData.mtnMat.uniforms.uSunColor.value).lerp(white, 0.4).multiplyScalar(1 - 0.68 * dusk);
    const cloth = w.live && w.windDirDeg >= 100 && w.windDirDeg <= 170 && !wet && w.precip === 0
      ? THREE.MathUtils.clamp((w.windKmh - 18) / 14, 0, 1) * THREE.MathUtils.clamp((w.humidity - 60) / 15, 0, 1) || 0 : 0;
    su.uAmt.value += (cloth - su.uAmt.value) * Math.min(1, dt * 0.8);
    capeTown.userData.sheet.visible = su.uAmt.value > 0.02;
    // spindrift torn off the water in strong wind
    for (let i = Math.floor(Math.max(0, w.windKmh - 18) * dt * 5 + Math.random()); i > 0 && w.windKmh > 18; i--) {
      const x = state.boatX + Math.random() * 36 - 18, z = state.boatZ + Math.random() * 34 - 4, d = ou.uWindDir.value, v = w.windKmh / 14;
      const y = getWaveHeight(x, z, elapsedTime) + 0.1;
      for (let k = 0; k < 5; k++) emitInstSpray(x + Math.random() - 0.5, y, z + Math.random() - 0.5, d.x * v * (0.6 + Math.random()), 0.5 + Math.random() * 1.1, d.y * v * (0.6 + Math.random()), 0.6 + Math.random() * 0.5, 0.07 + Math.random() * 0.1, 0);
    }
    const wantEnv = capeTown.userData.mtnMat.uniforms.uSunColor.value.g > 0.45 ? envDay : null;
    if (scene.environment !== wantEnv) scene.environment = wantEnv;
    const tail = activeFishMesh && activeFishMesh.getObjectByName('tail');
    if (tail) tail.rotation.y = Math.sin((activeFishMesh.userData.ph || 0) - 4.4) * 0.3;
    foam.position.y = 0.06 - boatContainer.position.y;
    foam.material.opacity = 0.4 + Math.sin(elapsedTime * 2.2) * 0.1;
    compositeMat.uniforms.uTime.value = elapsedTime % 10;
    compositeMat.uniforms.uTexel.value.set(1 / rtW, 1 / rtH);
    const stress = state.phase === 'fighting' ? Math.max(0, state.tension - 0.6) * 2.5 : 0;
    compositeMat.uniforms.uStress.value += (stress - compositeMat.uniforms.uStress.value) * Math.min(1, dt * 6);
    let targetFlex = 0, showLine = false, lineSlack = 0.6;
    if (state.phase === 'charging') {
      state.castPower += state.castDir * dt * 1.18;
      if (state.castPower >= 1) { state.castPower = 1; state.castDir = -1; }
      if (state.castPower <= 0) { state.castPower = 0; state.castDir = 1; }
      const rod = GEAR.rods[state.equipped.rods];
      elCastFill.style.width = (state.castPower * 100).toFixed(1) + '%';
      elCastDist.textContent = Math.round(10 + state.castPower * (20 + rod.castBonus)) + ' m';
      targetFlex = -0.35 * state.castPower; rodPivot.rotation.x = -0.45 * state.castPower;
    } else if (state.phase === 'casting') {
      rodPivot.rotation.x = THREE.MathUtils.lerp(rodPivot.rotation.x, 0.12, dt * 12);
      state.castTime += dt * 1.45;
      const t = Math.min(1, state.castTime);
      state.lurePos.lerpVectors(state.castStart, state.castTarget, t);
      state.lurePos.y += Math.sin(t * Math.PI) * 6.5;
      lureGroup.position.copy(state.lurePos);
      showLine = true; lineSlack = 1.6 * Math.sin(t * Math.PI);
      if (t >= 1) {
        const wy = getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime);
        state.lurePos.y = wy; spawnSplash(state.lurePos.x, wy, state.lurePos.z, 16, 4.5); sfx.splash(false);
        const bait = GEAR.baits[state.equipped.baits] || GEAR.baits[0];
        state.castTwitchBoost = 0;
        state.activeFish = null;
        state.waitTimer = (3.2 + Math.random() * 4.8) / bait.biteSpeed;
        if (state.castPower > 0.9) { state.waitTimer *= 0.6; showToast('Perfect cast! Faster bite'); }
        state.phase = 'waiting';
        elPrompt.textContent = `${bait.kind === 'Lure' ? 'Work your ' + bait.short : 'Soaking ' + bait.short} · tap to twitch!`;
      }
    } else if (state.phase === 'waiting') {
      rodPivot.rotation.x = THREE.MathUtils.lerp(rodPivot.rotation.x, 0.05, dt * 5);
      const wy = getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime);
      state.lurePos.y = wy; lureGroup.position.set(state.lurePos.x, wy, state.lurePos.z);
      lureGroup.rotation.z = Math.sin(elapsedTime * 2.5) * 0.14;
      showLine = true; lineSlack = 1.1; state.waitTimer -= dt;
      if (state.waitTimer < 1.2 && Math.random() < dt * 2.4) spawnRipple(state.lurePos.x + (Math.random() - 0.5) * 1.5, state.lurePos.z + (Math.random() - 0.5) * 1.5, 2.2);
      if (state.waitTimer <= 0) {
        const out = rollCastOutcome();
        if (out.kind === 'bite') {
          state.activeFish = out.fish;
          triggerBiteScene();
        } else if (out.kind === 'too_small_hook') {
          spawnSplash(state.lurePos.x, wy, state.lurePos.z, 22, 6.8);
          sfx.splash(true);
          state.phase = 'idle'; lureGroup.visible = false;
          elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
          showToast(`Heavy strike spit your ${(GEAR.hooks[state.equipped.hooks] || GEAR.hooks[0]).short} hook! Use a bigger hook.`);
        } else if (out.kind === 'too_big_hook') {
          spawnRipple(state.lurePos.x, state.lurePos.z, 3.0);
          state.phase = 'idle'; lureGroup.visible = false;
          elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
          showToast(`Small ${out.fish.species.name} nibbled & missed your ${(GEAR.hooks[state.equipped.hooks] || GEAR.hooks[0]).short} hook!`);
        } else {
          state.phase = 'idle'; lureGroup.visible = false;
          elPrompt.textContent = 'Hold to Cast · WASD / Joystick to Walk';
          showToast(out.reason);
        }
      }
    } else if (state.phase === 'bite_scene') {
      state.biteTimer += dt; showLine = true; lineSlack = 0.25; targetFlex = 0.65;
      const wy = getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime);
      const p = Math.min(1, state.biteTimer / 1.55);
      const leapY = wy + Math.sin(p * Math.PI) * 2.35 - 0.45;
      if (activeFishMesh) {
        activeFishMesh.position.set(state.lurePos.x + Math.sin(p * 6) * 0.45, leapY, state.lurePos.z + (1 - p) * 1.9);
        activeFishMesh.rotation.y = Math.PI * 0.5 + Math.sin(p * 9) * 0.35;
        activeFishMesh.rotation.z = Math.cos(p * Math.PI) * 0.6;
        animateFishSwimming(activeFishMesh, elapsedTime, 1.9, 'fight_leap');
        state.fishDisturbStrength = THREE.MathUtils.lerp(state.fishDisturbStrength, 1.35, dt * 8);
      }
      lureGroup.position.set(state.lurePos.x, wy - p * 0.3, state.lurePos.z);
      if (Math.random() < dt * 8) spawnSplash(state.lurePos.x, wy, state.lurePos.z, 3, 3.8);
      if (state.biteTimer >= 1.55) {
        elBiteOverlay.classList.remove('active');
        if (state.struck === null) { loseFish('Missed the strike! Tap as soon as the fish hits.'); }
        else {
        if (state.struck < 0.65) { state.fishStamina = 0.75; showToast('Perfect strike! Fish starts tired'); }
        state.phase = 'fighting';
        elFightPanel.classList.add('active');
        elPrompt.textContent = 'HOLD to reel · RELEASE when it jumps'; elPrompt.classList.remove('hidden');
        }
      }
    } else if (state.phase === 'fighting') {
      const rod = GEAR.rods[state.equipped.rods], reel = GEAR.reels[state.equipped.reels], line = GEAR.lines[state.equipped.lines];
      const fish = state.activeFish;
      const ai = FISH_AI[fish.species.id] || FISH_AI.steenbras;
      if (typeof state.fishStamina !== 'number') state.fishStamina = 1.0;
      const weightMult = 0.85 + (fish.weight / fish.species.maxW) * 0.35;
      const fatigueScale = 0.42 + 0.58 * state.fishStamina;
      const fightPow = fish.species.fight * weightMult * fatigueScale;

      // Real-life stamina curve: hard sprints & active rod pressure drain energy; slack lets pelagics recover!
      if (state.fishBurst) {
        state.fishStamina = Math.max(0.08, state.fishStamina - ai.staminaDrain * (state.pointerDown ? 1.32 : 0.85) * dt);
      } else {
        const deltaStam = state.pointerDown ? (-ai.staminaDrain * 0.38) : ai.restRegen;
        state.fishStamina = THREE.MathUtils.clamp(state.fishStamina + deltaStam * dt, 0.08, 1.0);
      }

      // Species-specific sprint / breather rhythm
      state.fishBurstTimer -= dt;
      if (state.fishBurstTimer <= 0) {
        state.fishBurst = !state.fishBurst;
        if (state.fishBurst) {
          const [dMin, dMax] = ai.sprintDur;
          state.fishBurstTimer = (dMin + Math.random() * (dMax - dMin)) * (0.65 + 0.45 * state.fishStamina);
          spawnSplash(state.lurePos.x, getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime), state.lurePos.z, 12, 4.8 * ai.sprintSpd * 0.78);
          sfx.splash(true);
        } else {
          const [rMin, rMax] = ai.restDur;
          state.fishBurstTimer = (rMin + Math.random() * (rMax - rMin)) * (1.28 - 0.35 * state.fishStamina);
        }
      }

      // Lateral zig-zag sweep intensity matched to real species (e.g., Galjoen/Yellowtail carve wide arcs; Red Roman/Kob dig down!)
      const sweepFreq = state.fishBurst ? (1.2 + ai.headShake * 0.65) : 0.95;
      const sweepAmp = (state.fishBurst ? 0.56 : 0.24) * ai.lateral * fatigueScale;
      state.activeFishAngle += Math.sin(elapsedTime * sweepFreq) * dt * sweepAmp;

      if (state.pointerDown) {
        const sprintResistance = state.fishBurst ? (fightPow * 1.98 * ai.sprintSpd * 0.72) : (fightPow * 0.42);
        const pullGain = (2.75 * reel.reelSpeed * rod.power) - sprintResistance;
        state.activeFishDist -= Math.max(-2.8, pullGain) * dt;
        const headShakePulse = state.fishBurst ? (1.0 + Math.max(0, Math.sin(elapsedTime * 11.0)) * 0.22 * ai.headShake) : 1.0;
        state.tension += ((0.32 + (state.fishBurst ? 0.50 * fightPow * headShakePulse : 0.13)) / (line.strength * reel.dragSmooth)) * dt;
        sfx.reelTick(state.tension);
      } else {
        state.tension -= 0.58 * line.coolRate * dt;
        state.activeFishDist += (state.fishBurst ? (fightPow * 1.68 * ai.sprintSpd * 0.72) : (fightPow * 0.22)) * dt;
      }
      const jumping = state.fishLeapProgress > 0.02;
      state.fightT += dt;
      if (jumping) {
        if (state.pointerDown) state.tension += 0.8 * dt;
        else state.fishStamina = Math.max(0.08, state.fishStamina - 0.12 * dt);
      } else if (state.pointerDown && state.tension > 0.55 && state.tension < 0.85) {
        state.sweet += dt; state.fishStamina = Math.max(0.08, state.fishStamina - 0.07 * dt);
      }
      state.tension = THREE.MathUtils.clamp(state.tension, 0.04, 1.0);
      state.activeFishDist = Math.min(54, state.activeFishDist);

      if (state.tension >= 0.96) {
        state.redZoneTime += dt; elFightPanel.classList.add('danger');
        if (state.redZoneTime >= 0.85) snapLine();
      } else {
        state.redZoneTime = Math.max(0, state.redZoneTime - dt * 1.6); elFightPanel.classList.remove('danger');
      }

      if (state.phase === 'fighting') {
        const fx = state.boatX + Math.sin(state.activeFishAngle) * state.activeFishDist;
        const fz = state.boatZ + Math.cos(state.activeFishAngle) * state.activeFishDist;
        const wy = getWaveHeight(fx, fz, elapsedTime);
        const ease = 1 - Math.exp(-dt * 7);
        state.lurePos.set(state.lurePos.x + (fx - state.lurePos.x) * ease, state.lurePos.y + (wy - 0.15 - state.lurePos.y) * ease, state.lurePos.z + (fz - state.lurePos.z) * ease); lureGroup.position.copy(state.lurePos);
        // Update live fish velocity for V-wake shader
        const vx = (fx - state.fishPrevPos.x) / Math.max(0.01, dt);
        const vz = (fz - state.fishPrevPos.y) / Math.max(0.01, dt);
        state.fishVelSmooth.lerp(new THREE.Vector2(vx, vz), dt * 6);
        state.fishPrevPos.set(fx, fz);

        // Occasional dramatic aerial leap during bursts!
        let leapOffset = 0;
        let swimMode = state.fishBurst ? 'fight_burst' : 'fight_rest';
        if (state.fishLeapProgress > 0) {
          state.fishLeapProgress += dt * 0.85;
          if (state.fishLeapProgress >= 1.0) {
            state.fishLeapProgress = 0;
            spawnSplash(fx, wy, fz, 24, 7.2);
            sfx.splash(true);
            state.fishDisturbStrength = 1.65;
          } else {
            leapOffset = 4 * state.fishLeapProgress * (1 - state.fishLeapProgress) * 2.7;
            swimMode = 'fight_leap';
          }
        } else if (state.fishBurst && Math.random() < dt * (0.48 * ai.jumpChance)) {
          state.fishLeapProgress = 0.01;
          spawnSplash(fx, wy, fz, 20, 6.6);
          sfx.splash(true);
        }
        state.fishMode = swimMode;

        const targetDisturb = leapOffset > 0.25 ? 1.0 : (state.fishBurst ? 1.45 : 1.15);
        state.ringT = (state.ringT || 0) - dt;
        if (state.ringT <= 0 && !(state.fishLeapProgress > 0)) { spawnRipple(state.lurePos.x, state.lurePos.z, state.fishBurst ? 2.6 : 1.8); state.ringT = state.fishBurst ? 0.55 : 0.9; }
        state.fishDisturbStrength = THREE.MathUtils.lerp(state.fishDisturbStrength, targetDisturb, dt * 2.5);

        if (activeFishMesh) {
          const swimDepth = state.fishBurst ? (0.04 + ai.depthBias * 0.24) : (0.36 + ai.depthBias * 0.42);
          const fu = activeFishMesh.userData;
          if (fu.hh === undefined) { fu.body.geometry.computeBoundingBox(); const sz = fu.body.geometry.boundingBox.getSize(new THREE.Vector3()).multiply(activeFishMesh.scale); fu.hh = sz.y * 0.58; fu.hl = sz.x / 2; }
          const dive = 0.5 + 0.34 * Math.sin(elapsedTime * 2.3) + 0.16 * Math.sin(elapsedTime * 5.1 + 1.0);
          const goal = fu.hh + 0.2 + dive * (state.fishBurst ? 0.95 : 0.6) + swimDepth * 0.25;
          fu.depth = fu.depth === undefined ? goal : fu.depth + (goal - fu.depth) * Math.min(1, dt * 4);
          if (leapOffset > 0) leapOffset *= (2.7 + fu.depth) / 2.7;
          fu.climb = (fu.climb || 0) + ((fu.lastDepth === undefined ? 0 : (fu.lastDepth - fu.depth) / Math.max(dt, 0.016)) - (fu.climb || 0)) * Math.min(1, dt * 6); fu.lastDepth = fu.depth;
          activeFishMesh.position.set(state.lurePos.x, wy - fu.depth + leapOffset, state.lurePos.z);
          // Local +X is snout: map world dir (dx, dz) -> yaw = atan2(-dz, dx)
          const reelingToward = !state.fishBurst || (state.pointerDown && state.fishBurst === false);
          const dirX = reelingToward ? (state.boatX - fx) : (fx - state.boatX);
          const dirZ = reelingToward ? (state.boatZ - fz) : (fz - state.boatZ);
          const targetYaw = Math.atan2(-dirZ, dirX) + Math.sin((fu.ph || 0) * 0.5) * (state.fishBurst ? 0.11 : 0.06);
          // Shortest-angle smooth turn so fish visibly whips around when surging away vs pulled toward boat!
          let diff = targetYaw - (activeFishMesh.userData.curYaw || 0);
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          activeFishMesh.userData.curYaw = (activeFishMesh.userData.curYaw || 0) + diff * Math.min(1, dt * 3.5);
          activeFishMesh.rotation.y = activeFishMesh.userData.curYaw;
          const pitch = state.fishLeapProgress > 0 ? Math.cos(state.fishLeapProgress * Math.PI) * 0.85 : THREE.MathUtils.clamp(fu.climb * 0.55, -0.6, 0.6);
          activeFishMesh.rotation.z += (pitch - activeFishMesh.rotation.z) * Math.min(1, dt * 8);
          animateFishSwimming(activeFishMesh, elapsedTime, state.fishBurst ? 1.95 : 0.95, swimMode);
          const fSpdNow = Math.hypot(vx, vz);
          if (leapOffset < 0.22 && (state.fishBurst || fSpdNow > 1.8)) {
            const tailHdg = Math.atan2(-vx, -vz);
            if (Math.random() < dt * 13) {
              spawnWakeFoam(fx, fz, tailHdg, state.fishBurst ? 0.68 : 0.44, state.fishBurst ? 0.62 : 0.36);
            }
            if (state.fishBurst && Math.random() < dt * 18) {
              // Directional roostertail spray peeled backward off thrashing caudal fin (allowRipple=false -> pure wake!)
              spawnDirectionalSpray(fx, wy, fz, -vx, -vz, 5, 5.4 + state.tension * 2.2);
              if (Math.random() < 0.35) spawnSplash(fx, wy, fz, 6, 4.4, false);
            }
          }
        }
        showLine = true; lineSlack = (1.0 - state.tension) * 0.55;
        // Keep rod high & braced upward (never dipping below gunwale even when fish is right beside the boat!)
        const closeLift = THREE.MathUtils.clamp((11.0 - state.activeFishDist) / 7.5, 0.0, 1.0);
        targetFlex = Math.min(0.68, 0.20 + state.tension * 0.52);
        const targetRodPitch = THREE.MathUtils.clamp(-0.22 - state.tension * 0.24 - closeLift * 0.28, -0.74, -0.10);
        rodPivot.rotation.x = THREE.MathUtils.lerp(rodPivot.rotation.x, targetRodPitch, dt * 8);
        const pct = Math.round(state.tension * 100);
        elFightFill.style.width = pct + '%'; elFightPct.textContent = pct + '%';
        const phaseTag = state.fishLeapProgress > 0.02 ? 'BREACHING!' : state.fishBurst ? (ai.style + ' · SPRINT') : (state.fishStamina < 0.28 ? 'TIRED — REEL!' : 'Recovering');
        elFightDist.textContent = `${Math.max(0, state.activeFishDist).toFixed(1)} m · ${phaseTag} · ${Math.round(state.fishStamina * 100)}% stam`;
        elFightState.textContent = state.tension > 0.85 ? '⚠️ EASE DRAG!' : state.fishBurst ? 'Hard Run!' : 'Tiring — Reel!';
        if (state.fishLeapProgress > 0.02) elFightState.textContent = 'JUMP! Let go!';
        else if (state.tension > 0.55 && state.tension < 0.85) elFightState.textContent = 'Sweet spot!';
        elFightState.style.color = state.tension > 0.85 ? '#ff8b8b' : state.fishBurst ? '#fde68a' : '#86efac';
        if (state.activeFishDist <= 3.6) landFish();
      }
    } else {
      rodPivot.rotation.x = THREE.MathUtils.lerp(rodPivot.rotation.x, -0.16, dt * 5);
    }

    state.rodFlex = THREE.MathUtils.lerp(state.rodFlex, targetFlex, dt * 10);
    updateRodVisual(state.rodFlex);

    // Position & Animate High-Poly Angler + Spinning Reel Crank Handle
    const curDeckY = 0.56 + state.equipped.boats * 0.06;
    const au = anglerMesh.userData;
    if (state.mode === 'driving') {
      const hz = state.equipped.boats === 0 ? -1.08 : state.equipped.boats === 1 ? -0.92 : -1.55;
      anglerMesh.position.set(0.18, curDeckY, hz);
      anglerMesh.rotation.y = 0;
      au.torsoPivot.rotation.x = THREE.MathUtils.lerp(au.torsoPivot.rotation.x, 0.12, dt * 6);
      au.armL.rotation.x = THREE.MathUtils.lerp(au.armL.rotation.x, -1.05, dt * 6);
      au.armR.rotation.x = THREE.MathUtils.lerp(au.armR.rotation.x, -1.05, dt * 6);
      au.foreL.rotation.x = -0.35; au.foreR.rotation.x = -0.35;
      au.legL.rotation.x = 0; au.legR.rotation.x = 0;
      rodPivot.position.set(0.68, curDeckY + 1.02, -0.3);
      rodPivot.rotation.x = -0.4;
    } else {
      anglerMesh.position.set(state.walkX, curDeckY, state.walkZ);
      anglerMesh.rotation.y = 0;
      // Rod tucked right against angler's hip & hands
      rodPivot.position.set(state.walkX + 0.16, curDeckY + 1.18, state.walkZ + 0.18);

      const isReeling = (state.phase === 'fighting' && state.pointerDown);
      const isFighting = state.phase === 'fighting';
      const isSurging = isFighting && state.fishMode === 'fight_burst';
      const isLeaping = isFighting && state.fishMode === 'fight_leap';

      // Relative bearing from angler to the hooked lure/fish in boat-local frame
      let lineLocalYaw = 0;
      if (isFighting || state.phase === 'bite_scene' || state.phase === 'waiting') {
        const dxW = state.lurePos.x - state.boatX;
        const dzW = state.lurePos.z - state.boatZ;
        const worldAng = Math.atan2(dxW, dzW);
        lineLocalYaw = THREE.MathUtils.clamp(Math.atan2(Math.sin(worldAng - state.boatHeading), Math.cos(worldAng - state.boatHeading)), -0.82, 0.82);
      }

      // Pumping heave rhythm while actively reeling in a heavy fish
      if (isReeling) au.pumpPhase += dt * (3.1 + state.tension * 1.4);
      const pumpWave = isReeling ? Math.sin(au.pumpPhase) * (0.09 + state.tension * 0.08) : 0;

      // Target torso lean (deep pull-back when fish surges/leaps, coiled windup when casting)
      let leanTarget = Math.sin(elapsedTime * 1.4) * 0.025;
      if (state.phase === 'charging') {
        leanTarget = -0.34 * state.castPower;
        au.castFollow = 0.24;
      } else if (state.phase === 'waiting' && au.castFollow > 0.01) {
        au.castFollow = THREE.MathUtils.lerp(au.castFollow, 0, dt * 5.2);
        leanTarget = au.castFollow;
      } else if (state.phase === 'bite_scene') {
        leanTarget = -0.32 + Math.sin(elapsedTime * 18.0) * 0.04;
      } else if (isFighting) {
        const surgeBoost = isSurging ? 0.22 : isLeaping ? 0.28 : 0.0;
        leanTarget = -(0.20 + state.tension * 0.34 + surgeBoost) + pumpWave;
      }

      // Damped harmonic spring physics for weighty realistic human momentum!
      const stiff = isFighting ? 38.0 : 24.0;
      const damp = isFighting ? 7.2 : 6.4;
      au.leanVel += ((leanTarget - au.leanSpring) * stiff - au.leanVel * damp) * dt;
      au.leanSpring += au.leanVel * dt;

      au.yawVel += ((lineLocalYaw * (isFighting ? 0.68 : 0.28) - au.yawSpring) * 28.0 - au.yawVel * 6.5) * dt;
      au.yawSpring += au.yawVel * dt;

      // High-tension muscular strain micro-tremor
      const strainShake = (isFighting && state.tension > 0.68)
        ? Math.sin(elapsedTime * 42.0) * (state.tension - 0.68) * 0.095
        : 0;

      au.torsoPivot.rotation.x = au.leanSpring + strainShake;
      au.torsoPivot.rotation.y = au.yawSpring;
      au.torsoPivot.rotation.z = isFighting ? (-au.yawSpring * 0.28 + Math.sin(elapsedTime * 9.0) * state.tension * 0.03) : 0;

      // Dynamic knee bracing & center-of-gravity hip drop under load
      const kneeTarget = isFighting
        ? (0.28 + state.tension * 0.26 + (isSurging || isLeaping ? 0.14 : 0))
        : state.phase === 'bite_scene' ? 0.34
        : Math.abs(Math.sin(state.walkBob)) * 0.12;
      au.kneeVel += ((kneeTarget - au.kneeSpring) * 32.0 - au.kneeVel * 7.0) * dt;
      au.kneeSpring += au.kneeVel * dt;

      const hipDrop = Math.max(0, (au.kneeSpring - 0.05) * 0.22);
      au.torsoPivot.position.y = 0.88 - hipDrop;
      au.legL.position.y = 0.86 - hipDrop;
      au.legR.position.y = 0.86 - hipDrop;
      au.legL.rotation.x = -au.kneeSpring * 1.12;
      au.shinL.rotation.x = au.kneeSpring * 1.52;
      au.legR.rotation.x = -au.kneeSpring * 0.78;
      au.shinR.rotation.x = au.kneeSpring * 1.18;

      // Left arm braces firmly forward onto the cork foregrip & absorbs fish headshakes
      const gripPull = isFighting ? (state.rodFlex * 0.34 + strainShake * 2.2) : 0;
      au.armL.rotation.x = THREE.MathUtils.lerp(au.armL.rotation.x, -1.08 + gripPull + pumpWave * 0.8, dt * 12);
      au.armL.rotation.z = THREE.MathUtils.lerp(au.armL.rotation.z, -0.28 + au.yawSpring * 0.18, dt * 10);
      au.foreL.rotation.x = THREE.MathUtils.lerp(au.foreL.rotation.x, isFighting ? -0.46 : -0.32, dt * 10);

      // Right arm cranks the spinning reel smoothly when reeling, or braces rod butt during heavy surges
      if (isReeling) {
        au.crankAngle += dt * (8.8 + state.tension * 5.2);
        crankPivot.rotation.x = au.crankAngle;
        au.armR.rotation.x = -0.94 + Math.sin(au.crankAngle) * 0.20 + pumpWave * 0.45;
        au.foreR.rotation.x = -0.60 + Math.cos(au.crankAngle) * 0.26;
      } else if (isSurging || isLeaping) {
        // Holding on tight against screaming drag!
        au.armR.rotation.x = THREE.MathUtils.lerp(au.armR.rotation.x, -1.16 + strainShake * 2.5, dt * 12);
        au.foreR.rotation.x = THREE.MathUtils.lerp(au.foreR.rotation.x, -0.72, dt * 10);
      } else {
        au.armR.rotation.x = THREE.MathUtils.lerp(au.armR.rotation.x, -0.92, dt * 8);
        au.foreR.rotation.x = THREE.MathUtils.lerp(au.foreR.rotation.x, -0.52, dt * 8);
      }

      // Head tracks the hooked fish line & tilts slightly into the wind/spray
      au.headPivot.rotation.y = THREE.MathUtils.lerp(au.headPivot.rotation.y, lineLocalYaw * 0.35, dt * 8);
      au.headPivot.rotation.x = THREE.MathUtils.lerp(au.headPivot.rotation.x, isFighting ? 0.14 + state.tension * 0.10 : 0.08, dt * 7);

      // Couple rod base recoil slightly with angler lean & heave
      rodPivot.position.y += -hipDrop * 0.65 + (isFighting ? pumpWave * 0.18 : 0);
    }
    updateFishingLine(showLine, lineSlack);

    // Recenter variable-density ocean grid smoothly beneath boat (snapped to 1.0m increments)
    const snapX = Math.round(state.boatX);
    const snapZ = Math.round(state.boatZ);
    oceanMesh.position.set(snapX, 0, snapZ);
    oceanMat.uniforms.uOceanOffset.value.set(snapX, snapZ);

    // Record persistent Kelvin wake trail nodes behind moving boat
    wakeTimer += dt;
    if (Math.abs(state.boatSpeed) > 0.75 && wakeTimer > 0.14) {
      wakeTimer = 0;
      const bLen = GEAR.boats[state.equipped.boats].length;
      const wx = state.boatX - Math.sin(state.boatHeading) * (bLen * 0.44);
      const wz = state.boatZ - Math.cos(state.boatHeading) * (bLen * 0.44);
      wakeNodes[wakeWriteIdx].set(wx, wz, state.boatHeading, Math.abs(state.boatSpeed));
      wakeWriteIdx = (wakeWriteIdx + 1) % MAX_WAKE_NODES;
    }
    // Slowly relax wake nodes so wakes dissipate realistically after the boat stops or turns
    for (let i = 0; i < MAX_WAKE_NODES; i++) {
      if (wakeNodes[i].w > 0.01) wakeNodes[i].w *= Math.pow(0.76, dt);
    }

    // Update attached twin curved bow-spray sheets dynamically with speed
    const curBoat = GEAR.boats[state.equipped.boats];
    const absBoatSpd = Math.abs(state.boatSpeed);
    const bowSprayAlpha = THREE.MathUtils.clamp((absBoatSpd - 1.8) / 8.5, 0.0, 0.72);
    bowSprayL.position.set(-curBoat.width * 0.42, 0.16, curBoat.length * 0.30);
    bowSprayR.position.set(curBoat.width * 0.42, 0.16, curBoat.length * 0.30);
    const bScale = 0.62 + bowSprayAlpha * 0.92 + Math.sin(elapsedTime * 13.0) * 0.06;
    bowSprayL.scale.set(bScale, bScale * 0.92, 0.80 + bowSprayAlpha * 0.54);
    bowSprayR.scale.set(bScale, bScale * 0.92, 0.80 + bowSprayAlpha * 0.54);
    bowSprayL.material.uniforms.uTime.value = elapsedTime;
    bowSprayR.material.uniforms.uTime.value = elapsedTime;
    bowSprayL.material.uniforms.uOpacity.value = bowSprayAlpha;
    bowSprayR.material.uniforms.uOpacity.value = bowSprayAlpha;
    bowSprayL.material.uniforms.uSunDir.value.copy(sunLight.position).normalize();
    bowSprayR.material.uniforms.uSunDir.value.copy(sunLight.position).normalize();

    // Sync live fish disturbance into Ocean Shader (boat wake is now handled physically by Kelvin trail!)
    if (state.phase === 'waiting') {
      state.fishDisturbStrength = THREE.MathUtils.lerp(state.fishDisturbStrength, 0.14, dt * 3);
      oceanMat.uniforms.uFishPos.value.set(state.lurePos.x, state.lurePos.z);
      oceanMat.uniforms.uFishVel.value.copy(state.fishVelSmooth);
    } else if (state.phase === 'fighting' || state.phase === 'bite_scene') {
      oceanMat.uniforms.uFishPos.value.set(state.lurePos.x, state.lurePos.z);
      oceanMat.uniforms.uFishVel.value.copy(state.fishVelSmooth);
    } else {
      state.fishDisturbStrength = THREE.MathUtils.lerp(state.fishDisturbStrength, 0.0, dt * 2.5);
    }
    oceanMat.uniforms.uFishStrength.value = state.fishDisturbStrength;
    oceanMat.uniforms.uBoatPos.value.set(state.boatX, state.boatZ);
    oceanMat.uniforms.uBoatHeading.value = state.boatHeading;
    oceanMat.uniforms.uBoatSpeed.value = state.boatSpeed;
    oceanMat.uniforms.uBoatHalf.value.set(curBoat.width * 0.44, curBoat.length * 0.46);

    // Keep real-time shadow frustum tightly centered on the moving boat, angler & nearby fish
    sunLight.target.position.set(state.boatX, 0, state.boatZ);
    sunLight.position.copy(currentSunDir).multiplyScalar(115).add(sunLight.target.position);

    // Gently angle & drift volumetric god-ray shafts along sun direction
    godRayMat.uniforms.uTime.value = elapsedTime;
    const tiltZ = -Math.atan2(currentSunDir.x, Math.max(0.2, currentSunDir.y)) * 0.72;
    godRayGroup.position.set(state.boatX, 0, state.boatZ);
    for (let i = 0; i < godRayGroup.children.length; i++) {
      const ray = godRayGroup.children[i];
      ray.rotation.y = ray.userData.ry + Math.sin(elapsedTime * 0.08 + i) * 0.05;
      ray.rotation.z = tiltZ;
      ray.position.x = ray.userData.baseX + Math.sin(elapsedTime * 0.14 + i * 1.3) * 2.2;
    }

    // Sync GPU-instanced spray uniforms every frame (1 draw call for 640 particles!)
    instSprayMat.uniforms.uTime.value = elapsedTime;
    instSprayMat.uniforms.uWindDir.value.set(windToX, windToZ);
    instSprayMat.uniforms.uWindMs.value = Math.max(1.2, state.weather.windKmh / 3.6);
    instSprayMat.uniforms.uSunDir.value.copy(sunLight.position).normalize();

    // Animate 3D Sculpted Liquid Splash Crowns & delayed Worthington Jets!
    for (let i = splashCrowns.length - 1; i >= 0; i--) {
      const c = splashCrowns[i];
      c.userData.age += dt;
      if (c.userData.age < 0) { c.visible = false; continue; }
      c.visible = true;
      const p = c.userData.age / c.userData.life;
      if (p >= 1) {
        scene.remove(c);
        c.material.dispose();
        splashCrowns.splice(i, 1);
      } else {
        const rise = Math.sin(Math.min(1, p * 1.12) * Math.PI);
        const flare = 0.45 + Math.pow(p, 0.65) * 1.45;
        c.scale.set(c.userData.targetR * flare, Math.max(0.08, c.userData.targetH * rise), c.userData.targetR * flare);
        if (c.userData.isShaderCrown && c.material.uniforms) {
          c.material.uniforms.uProgress.value = p;
          c.material.uniforms.uTime.value = elapsedTime;
          c.material.uniforms.uSunDir.value.copy(sunLight.position).normalize();
        } else {
          c.material.opacity = (1.0 - p) * (1.0 - p * 0.35) * 0.82;
        }
      }
    }

    // Ripples, splashes & spray mist
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i]; r.userData.age += dt; const p = r.userData.age / r.userData.life;
      if (p >= 1) { scene.remove(r); r.geometry.dispose(); r.material.dispose(); ripples.splice(i, 1); }
      else { r.scale.setScalar(1 + p * r.userData.scaleMax); r.material.opacity = (1 - p) * 0.65; }
    }
    // --- Live Wind-Driven Wave Crest Sea Spray ---
    const windMs = Math.max(1.2, state.weather.windKmh / 3.6);
    const windFactor = THREE.MathUtils.clamp(state.weather.windKmh / 22.0, 0.25, 2.1);
    crestSprayTimer += dt;
    const sprayInterval = Math.max(0.08, 0.24 / windFactor);
    if (crestSprayTimer >= sprayInterval) {
      crestSprayTimer = 0;
      const samples = state.weather.windKmh >= 18 ? 6 : 4;
      const crestThresh = 0.23 * waveScale;
      for (let s = 0; s < samples; s++) {
        const ang = Math.random() * Math.PI * 2;
        const rad = 4.5 + Math.random() * 36.0;
        const sx = state.boatX + Math.cos(ang) * rad;
        const sz = state.boatZ + Math.sin(ang) * rad;
        const hC = getWaveHeight(sx, sz, elapsedTime);
        if (hC > crestThresh) {
          const hUpwind = getWaveHeight(sx - windToX * 1.4, sz - windToZ * 1.4, elapsedTime);
          // Only burst spray on steep crests/lips
          if (hC - hUpwind > -0.02 || hC > crestThresh * 1.38) {
            spawnCrestSpindrift(sx, hC, sz, windMs, THREE.MathUtils.clamp((hC / crestThresh) * 0.72, 0.55, 1.35));
            if (rad < 26.0 && Math.random() < 0.65) {
              spawnDirectionalSpray(sx, hC + 0.06, sz, windToX, windToZ, 2, 2.6 + windFactor * 2.1);
            }
          }
        }
      }
    }

    // --- Realistic Boat Wetting, Deck Splashes, Puddle Sloshing & Scupper Drainage ---
    if (boatMesh && boatMesh.userData.teakMat) {
      const bm = boatMesh.userData;
      const cosH = Math.cos(state.boatHeading), sinH = Math.sin(state.boatHeading);
      const bowX = state.boatX + sinH * bm.halfL * 0.85;
      const bowZ = state.boatZ + cosH * bm.halfL * 0.85;
      const portX = state.boatX - cosH * bm.halfW * 0.92;
      const portZ = state.boatZ + sinH * bm.halfW * 0.92;
      const stbdX = state.boatX + cosH * bm.halfW * 0.92;
      const stbdZ = state.boatZ - sinH * bm.halfW * 0.92;
      const hBowW = getWaveHeight(bowX, bowZ, elapsedTime);
      const hPortW = getWaveHeight(portX, portZ, elapsedTime);
      const hStbdW = getWaveHeight(stbdX, stbdZ, elapsedTime);
      const boatY = boatContainer.position.y;
      const overBow = Math.max(0, hBowW - (boatY + 0.14));
      const overSide = Math.max(0, Math.max(hPortW, hStbdW) - (boatY + 0.18));
      const spdWet = Math.abs(state.boatSpeed) * 0.012 * windFactor;
      const rainWet = (state.weather.precip > 0.05 || (state.weather.code >= 51 && state.weather.code <= 82)) ? 0.08 : 0.0;

      // Incoming spray wets the deck and occasionally splashes water inside the boat
      const splashHit = (overBow * 0.85 + overSide * 0.72) * (0.65 + windFactor * 0.55);
      state.deckWetness = THREE.MathUtils.clamp(state.deckWetness + (splashHit * 0.6 + spdWet + rainWet + windFactor * 0.008) * dt - (0.018 * (1.0 - rainWet * 5.0)) * dt, 0.08, 1.0);
      state.deckWaterLevel = THREE.MathUtils.clamp(state.deckWaterLevel + (splashHit * 0.42 + spdWet * 0.4 + rainWet * 0.25) * dt, 0.0, 1.0);

      // Visible seawater splashing over the bow/gunwale into the cockpit
      deckSplashTimer += dt;
      if ((splashHit > 0.14 || (Math.abs(state.boatSpeed) > 5.0 && windFactor > 0.55)) && deckSplashTimer > 0.38) {
        deckSplashTimer = 0;
        const sideSign = hPortW > hStbdW ? -1 : 1;
        const sx = state.boatX + cosH * sideSign * bm.halfW * 0.78 + sinH * (Math.random() * 0.9);
        const sz = state.boatZ - sinH * sideSign * bm.halfW * 0.78 + cosH * (Math.random() * 0.9);
        const sy = boatY + bm.deckY + 0.22;
        spawnDirectionalSpray(sx, sy, sz, windToX - cosH * sideSign * 0.45, windToZ + sinH * sideSign * 0.45, 5, 3.1 + windFactor * 1.6);
        state.deckWetness = Math.min(1.0, state.deckWetness + 0.12);
        state.deckWaterLevel = Math.min(1.0, state.deckWaterLevel + 0.08);
        spawnLensDrops(3);
      }

      // Gravity draining through transom scuppers
      if (state.deckWaterLevel > 0.002) {
        const drainRate = 0.032 + state.deckWaterLevel * 0.11;
        state.deckWaterLevel = Math.max(0.0, state.deckWaterLevel - drainRate * dt);
        scupperDrainTimer += dt;
        if (state.deckWaterLevel > 0.05 && scupperDrainTimer > 0.16) {
          scupperDrainTimer = 0;
          for (const sgn of [-1, 1]) {
            const scX = state.boatX - sinH * (bm.halfL - 0.12) + cosH * sgn * (bm.halfW * 0.58);
            const scZ = state.boatZ - cosH * (bm.halfL - 0.12) - sinH * sgn * (bm.halfW * 0.58);
            const scY = boatY + bm.deckY - 0.02;
            spawnDirectionalSpray(scX, scY, scZ, -sinH, -cosH, 1, 1.3 + state.deckWaterLevel * 1.8);
          }
        }
      }

      // Apply authentic wet darkening & specular gloss sheen to teak deck and gelcoat hull
      const w = state.deckWetness;
      bm.teakMat.roughness = THREE.MathUtils.lerp(0.68, 0.14, w);
      bm.teakMat.bumpScale = THREE.MathUtils.lerp(0.018, 0.032, w);
      const tone = THREE.MathUtils.lerp(1.0, 0.62, w);
      bm.teakMat.color.setRGB(tone, tone * 0.96, tone * 0.91);
      if (bm.hullWhite) bm.hullWhite.roughness = THREE.MathUtils.lerp(0.56, 0.18, w);
      if (bm.hullSideMat) bm.hullSideMat.roughness = THREE.MathUtils.lerp(0.60, 0.20, w);
      if (bm.transomMat) bm.transomMat.roughness = THREE.MathUtils.lerp(0.58, 0.20, w);
      // Angler oilskin rain jacket & life vest darken and gloss when sprayed!
      if (anglerMesh && anglerMesh.userData.jacketMat) {
        const aj = anglerMesh.userData.jacketMat;
        aj.roughness = THREE.MathUtils.lerp(0.58, 0.18, w);
        const jt = THREE.MathUtils.lerp(1.0, 0.72, w);
        aj.color.setRGB(0.84 * jt, 0.90 * jt, 0.93 * jt);
      }

      // Update dynamic pooling deck water shader
      bm.deckWaterMat.uniforms.uTime.value = elapsedTime;
      bm.deckWaterMat.uniforms.uWetness.value = w;
      bm.deckWaterMat.uniforms.uWaterLevel.value = state.deckWaterLevel;
      bm.deckWaterMat.uniforms.uSunDir.value.copy(sunLight.position).normalize();
      bm.deckWaterMat.uniforms.uSlosh.value.set(Math.sin(boatContainer.rotation.z) * 10.0, Math.sin(boatContainer.rotation.x) * 10.0);
      bm.deckWaterMesh.position.y = 0.008 + state.deckWaterLevel * 0.034;
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const sp = splashes[i]; sp.userData.age += dt;
      if (sp.userData.isDroplet) {
        // Real wind pushes airborne salt-spray droplets downwind!
        sp.userData.vx += windToX * windMs * 0.85 * dt;
        sp.userData.vz += windToZ * windMs * 0.85 * dt;
        sp.userData.vy -= 14.5 * dt;
        sp.position.x += sp.userData.vx * dt;
        sp.position.y += sp.userData.vy * dt;
        sp.position.z += sp.userData.vz * dt;
        const pD = sp.userData.age / sp.userData.life;
        if (pD >= 1 || sp.position.y < -0.5) {
          scene.remove(sp); sp.material.dispose(); splashes.splice(i, 1);
        } else {
          sp.material.opacity = (1.0 - pD) * sp.userData.startOp;
          const stretch = 1.0 + Math.min(2.2, Math.abs(sp.userData.vy) * 0.22);
          sp.scale.set(sp.userData.startScale * 0.72, sp.userData.startScale * stretch, sp.userData.startScale * 0.72);
        }
        continue;
      }
      const p = sp.userData.age / sp.userData.life;
      if (p >= 1) {
        scene.remove(sp);
        if (sp.material && sp.material !== dropMat) sp.material.dispose();
        splashes.splice(i, 1);
      } else {
        if (sp.userData.isWindMist) {
          sp.userData.vx += windToX * windMs * 1.15 * dt;
          sp.userData.vz += windToZ * windMs * 1.15 * dt;
          sp.userData.vy -= 1.8 * dt;
        } else {
          sp.userData.vx += windToX * windMs * 0.52 * dt;
          sp.userData.vz += windToZ * windMs * 0.52 * dt;
          sp.userData.vy -= 12.5 * dt;
        }
        sp.position.x += sp.userData.vx * dt;
        sp.position.y += sp.userData.vy * dt;
        sp.position.z += sp.userData.vz * dt;
        if (sp.userData.isSprite) {
          if (sp.userData.isWindMist) {
            const sc = sp.userData.startScale * (1 + p * 1.85);
            sp.scale.set(sc * 1.65, sc * 0.78, 1);
            sp.material.opacity = sp.userData.startOp * (1 - p) * (1 - p * 0.25);
          } else {
            const sc = sp.userData.startScale * (1 + p * 1.45);
            sp.scale.set(sc, sc * 1.12, 1);
            sp.material.opacity = sp.userData.startOp * (1 - p) * (1 - p * 0.4);
          }
        }
      }
    }
    for (let i = mists.length - 1; i >= 0; i--) {
      const m = mists[i]; m.userData.age += dt; const p = m.userData.age / m.userData.life;
      if (p >= 1) { scene.remove(m); m.material.dispose(); mists.splice(i, 1); }
      else {
        m.position.x += m.userData.vx * dt;
        m.position.y += m.userData.vy * dt;
        m.position.z += m.userData.vz * dt;
        const sc = (m.userData.startScale || 0.9) * (1 + p * 2.1);
        m.scale.set(sc, sc * 0.85, 1);
        m.material.opacity = (m.userData.startOp || 0.36) * (1 - p);
      }
    }
    for (let i = wakeFoam.length - 1; i >= 0; i--) {
      const w = wakeFoam[i]; w.userData.age += dt; const p = w.userData.age / w.userData.life;
      if (p >= 1) { scene.remove(w); w.material.dispose(); wakeFoam.splice(i, 1); }
      else {
        w.position.y = getWaveHeight(w.position.x, w.position.z, elapsedTime) + 0.09;
        w.scale.set(w.userData.startW * (1 + p * 2.2), 1, 1.35 + p * 1.1);
        w.material.opacity = w.userData.startOp * (1 - p);
      }
    }

    // Camera Choreography (Driving chase cam + Deck walker fishing cam + Bite zoom!)
    playerWorld.set(state.walkX, 2.45 + Math.sin(state.walkBob) * 0.035, state.walkZ - 2.1);
    boatContainer.localToWorld(playerWorld);
    if (state.mode === 'driving') {
      const bLen = GEAR.boats[state.equipped.boats].length;
      const chasePos = new THREE.Vector3(0, 5.2, -(bLen * 1.15 + 4.8));
      boatContainer.localToWorld(chasePos);
      camTargetPos.copy(chasePos);
      const ahead = new THREE.Vector3(0, 1.4, 18.0);
      boatContainer.localToWorld(ahead);
      camTargetLook.copy(ahead);
    } else if (state.phase === 'bite_scene') {
      camTargetPos.set(state.lurePos.x + 5.0, 2.15, state.lurePos.z - 4.8);
      camTargetLook.set(state.lurePos.x, getWaveHeight(state.lurePos.x, state.lurePos.z, elapsedTime) + 0.5, state.lurePos.z);
    } else if (state.phase === 'fighting') {
      const fightCam = new THREE.Vector3(state.walkX + 0.85, 2.85, state.walkZ - 2.35);
      boatContainer.localToWorld(fightCam);
      camTargetPos.copy(fightCam);
      camTargetLook.set(
        THREE.MathUtils.lerp(state.boatX, state.lurePos.x, 0.65),
        0.35,
        THREE.MathUtils.lerp(state.boatZ, state.lurePos.z, 0.65)
      );
    } else if (!state.started) {
      camTargetPos.set(4.6 + Math.sin(elapsedTime * 0.2) * 1.4, 3.8, -6.8);
      camTargetLook.set(0, 1.8, 12);
    } else {
      const fishCam = new THREE.Vector3(state.walkX + 0.65, 2.75 + Math.sin(state.walkBob) * 0.03, state.walkZ - 1.95);
      boatContainer.localToWorld(fishCam);
      camTargetPos.copy(fishCam);
      const lookAhead = new THREE.Vector3(state.walkX * 1.2, 5.0, 46);
      boatContainer.localToWorld(lookAhead);
      camTargetLook.copy(lookAhead);
    }
    const camSpeed = state.phase === 'bite_scene' ? 5.6 : 4.2;
    camera.position.lerp(camTargetPos, dt * camSpeed);
    curLook.lerp(camTargetLook, dt * camSpeed);
    camera.lookAt(curLook);

    // Choose active 3D scene: Live Table Bay ocean OR Photorealistic Kalk Bay Harbour Fish Market!
    let activeScene = scene, activeCamera = camera;
    if (state.activeModal === 'market-modal') {
      activeScene = marketScene;
      activeCamera = marketCamera;
      if (marketWaterMat) marketWaterMat.uniforms.uTime.value = elapsedTime;
      marketYaw = THREE.MathUtils.lerp(marketYaw, marketYawTarget, dt * 6.0);
      const sway = Math.sin(elapsedTime * 0.35) * 0.25;
      marketCamera.position.set(Math.sin(marketYaw) * 6.8 + sway * 0.4 - 0.55, 2.38 + Math.sin(elapsedTime * 0.5) * 0.04, Math.cos(marketYaw) * 6.8 + 0.1);
      marketCamera.lookAt(0.45, 1.52, -0.35);
      // Animate fisherman breathing & gentle gesturing toward the iced fish table
      if (marketFishmonger) {
        const b = Math.sin(elapsedTime * 1.9);
        marketFishmonger.torsoPiv.position.y = 0.88 + b * 0.012;
        marketFishmonger.headPiv.rotation.y = Math.sin(elapsedTime * 0.7) * 0.16;
        marketFishmonger.armL.rotation.x = -0.28 + Math.sin(elapsedTime * 1.1) * 0.08;
        marketFishmonger.armR.rotation.x = -0.42 + Math.cos(elapsedTime * 0.9) * 0.07;
      }
      // Bob moored trawlers gently in Kalk Bay harbour
      marketTrawlers.forEach((tr, idx) => {
        tr.position.y = -0.82 + Math.sin(elapsedTime * 1.3 + idx * 1.7) * 0.07;
        tr.rotation.z = Math.sin(elapsedTime * 1.0 + idx * 2.1) * 0.032;
      });
      // Soft lighthouse beacon pulse
      if (marketBeacon) marketBeacon.scale.setScalar(0.85 + Math.pow(0.5 + 0.5 * Math.sin(elapsedTime * 2.4), 4.0) * 0.65);
      // Glide Cape seagulls overhead
      marketGulls.forEach(g => {
        const a = elapsedTime * g.userData.speed + g.userData.phase;
        g.position.set(Math.cos(a) * g.userData.radius, g.userData.height + Math.sin(a * 2.0) * 0.55, -24 + Math.sin(a) * g.userData.radius * 0.55);
        g.rotation.y = -a;
        const flap = Math.sin(elapsedTime * 5.2 + g.userData.phase) * 0.36;
        g.userData.wL.rotation.y = flap;
        g.userData.wR.rotation.y = -flap;
      });
    }

    // Render active scene into offscreen RT, extract bright HDR glints, dual-pass Gaussian blur, and composite with bloom!
    // Half-res mirrored planar reflection pass (reflects Table Mountain, clouds & boat hull!)
    if (activeScene === scene && activeCamera.position.y > 0.25) {
      reflCam.fov = activeCamera.fov;
      reflCam.aspect = activeCamera.aspect;
      reflCam.near = activeCamera.near;
      reflCam.far = activeCamera.far;
      reflCam.updateProjectionMatrix();
      activeCamera.getWorldDirection(reflDirVec);
      reflTargetVec.copy(activeCamera.position).add(reflDirVec);
      reflCam.position.set(activeCamera.position.x, -activeCamera.position.y, activeCamera.position.z);
      reflCam.up.set(0, 1, 0);
      reflCam.lookAt(reflTargetVec.x, -reflTargetVec.y, reflTargetVec.z);
      oceanMesh.visible = false;
      instSprayMesh.visible = false;
      // a fish under the surface casts no reflection; a jumping or landed fish does
      const sunk = activeFishMesh && activeFishMesh.visible && (state.phase === 'fighting' || state.phase === 'bite_scene') && activeFishMesh.position.y < state.lurePos.y + 0.15;
      if (sunk) activeFishMesh.visible = false;
      renderer.setRenderTarget(reflTarget);
      renderer.render(scene, reflCam);
      if (sunk) activeFishMesh.visible = true;
      oceanMesh.visible = true;
      instSprayMesh.visible = true;
      oceanMat.uniforms.uReflStrength.value = 1.0;
    } else {
      oceanMat.uniforms.uReflStrength.value = 0.0;
    }
    updateAndDrawLensDrops(dt);

    renderer.setRenderTarget(sceneRT);
    renderer.render(activeScene, activeCamera);

    if (state.graphicsBloom) {
      postQuad.material = brightPassMat;
      brightPassMat.uniforms.tDiffuse.value = sceneRT.texture;
      renderer.setRenderTarget(bloomRT_A);
      renderer.render(postScene, postCam);

      const bw = 1.0 / bloomRT_A.width, bh = 1.0 / bloomRT_A.height;
      postQuad.material = blurMat;
      // Wide separable Gaussian blur (2 ping-pong iterations for silky ocean glint halo)
      blurMat.uniforms.tDiffuse.value = bloomRT_A.texture;
      blurMat.uniforms.uDir.value.set(bw * 1.4, 0);
      renderer.setRenderTarget(bloomRT_B);
      renderer.render(postScene, postCam);

      blurMat.uniforms.tDiffuse.value = bloomRT_B.texture;
      blurMat.uniforms.uDir.value.set(0, bh * 1.4);
      renderer.setRenderTarget(bloomRT_A);
      renderer.render(postScene, postCam);

      blurMat.uniforms.tDiffuse.value = bloomRT_A.texture;
      blurMat.uniforms.uDir.value.set(bw * 2.6, 0);
      renderer.setRenderTarget(bloomRT_B);
      renderer.render(postScene, postCam);

      blurMat.uniforms.tDiffuse.value = bloomRT_B.texture;
      blurMat.uniforms.uDir.value.set(0, bh * 2.6);
      renderer.setRenderTarget(bloomRT_A);
      renderer.render(postScene, postCam);
      compositeMat.uniforms.uBloomStrength.value = 0.30;
    } else {
      compositeMat.uniforms.uBloomStrength.value = 0.0;
    }

    postQuad.material = compositeMat;
    compositeMat.uniforms.tScene.value = sceneRT.texture;
    compositeMat.uniforms.tBloom.value = bloomRT_A.texture;
    renderer.setRenderTarget(null);
    renderer.render(postScene, postCam);

    // Animate 3D catch showcase fish with real sinuous swimming wave!
    if (state.activeModal === 'catch-modal' && previewRenderer && previewFish) {
      previewFish.rotation.y += dt * 0.65;
      previewFish.rotation.z = Math.sin(elapsedTime * 1.8) * 0.08;
      animateFishSwimming(previewFish, elapsedTime, 0.7, 'caught');
      previewRenderer.render(previewScene, previewCam);
    }
    // Animate 3D Fish Library spinning model on shared WebGL renderer
    if (state.activeModal === 'library-modal' && libScene && libFish) {
      renderLibFishFrame(dt, elapsedTime);
    }
  }

  updateHUD();
  applyEnvironmentFromTimeAndWeather();
  fetchLiveCapeTownWeather();
  if (location.hash === '#market') {
    state.started = true;
    document.getElementById('start-screen').classList.add('hidden');
    state.marketTab = 'livewell'; syncMarketTabs(); renderMarket(); openModal('market-modal');
  }
  requestAnimationFrame(animate);
})();
