/* ==========================================================================
   EXPIA · SER EJEMPLO — MÚSICA DE SUSPENSO (estilo tráiler)
   Se genera en vivo con Web Audio: no hay archivos de audio, ni licencias,
   ni conexión necesaria.

   Dramaturgia:
   · Inicio (Tres minutos): dron grave que se abre, latido, tic-tac de reloj,
     dos golpes "braam" con el título y una subida de tensión.
   · La banca, en la mira: impacto. Queda un fondo bajo con el reloj.
   · Qué es EXPIA: la tensión se resuelve en un acorde cálido.
   · Cierre: un último golpe y el reloj se detiene.
   Tecla M: silenciar / activar.
   ========================================================================== */
SX.sound = (() => {
  let ac = null, master, bus, noiseBuf, on = true;
  let drone = null, riser = null, sched = null;
  let tickLevel = 0, heart = false, nextTick = 0, nextBeat = 0, tickN = 0;
  let mode = null;

  const AC = window.AudioContext || window.webkitAudioContext;

  function init() {
    if (ac || !AC) return !!ac;
    ac = new AC();
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.3;
    master = ac.createGain();
    master.gain.value = on ? 0.9 : 0;
    master.connect(comp); comp.connect(ac.destination);

    // Reverberación generada (sala grande)
    const verb = ac.createConvolver();
    verb.buffer = impulse(4, 2.4);
    const wet = ac.createGain(); wet.gain.value = 0.32;
    verb.connect(wet); wet.connect(master);

    bus = ac.createGain();
    bus.connect(master); bus.connect(verb);

    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  function impulse(sec, decay) {
    const n = ac.sampleRate * sec, b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay);
    }
    return b;
  }

  const env = (g, t, peak, a, dur) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  };
  const noise = () => { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; };
  function distortion(k) {
    const c = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; c[i] = ((1 + k) * x) / (1 + k * Math.abs(x)); }
    const w = ac.createWaveShaper(); w.curve = c; return w;
  }

  /* ---------- Dron grave ---------- */
  function droneStart(t) {
    if (drone) return;
    const g = ac.createGain(); g.gain.value = 0;
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 110; f.Q.value = 7;
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 35; lfo.connect(lg); lg.connect(f.frequency);
    const oscs = [[55, 'sawtooth', 1], [55.35, 'sawtooth', 1], [82.6, 'sawtooth', 0.35], [27.5, 'sine', 1.6]].map(([fr, ty, v]) => {
      const o = ac.createOscillator(), og = ac.createGain();
      o.type = ty; o.frequency.value = fr; og.gain.value = v;
      o.connect(og); og.connect(ty === 'sine' ? g : f);
      o.start(t); return o;
    });
    f.connect(g); g.connect(bus); lfo.start(t);
    drone = { g, f, oscs: [...oscs, lfo] };
  }
  function droneTo(t, level, cutoff, sec) {
    if (!drone) return;
    const p = drone.g.gain, c = drone.f.frequency;
    p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(level, t + sec);
    c.cancelScheduledValues(t); c.setValueAtTime(c.value, t); c.linearRampToValueAtTime(cutoff, t + sec);
  }
  function droneStop(t, sec) {
    if (!drone) return;
    const d = drone; drone = null;
    d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(d.g.gain.value, t);
    d.g.gain.linearRampToValueAtTime(0, t + sec);
    d.oscs.forEach((o) => o.stop(t + sec + 0.1));
  }

  /* ---------- Reloj y latido ---------- */
  function tick(t, hi) {
    const o = ac.createOscillator(), g = ac.createGain(), hp = ac.createBiquadFilter();
    o.type = 'square'; o.frequency.value = hi ? 2300 : 1750;
    hp.type = 'highpass'; hp.frequency.value = 1200;
    o.connect(hp); hp.connect(g); g.connect(master);
    env(g, t, tickLevel, 0.002, 0.045);
    o.start(t); o.stop(t + 0.06);
  }
  function kick(t, v) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(36, t + 0.18);
    o.connect(g); g.connect(master);
    env(g, t, v, 0.005, 0.4);
    o.start(t); o.stop(t + 0.45);
  }
  function scheduler() {
    const t = ac.currentTime, ahead = t + 0.25;
    if (tickLevel > 0.001) {
      if (nextTick < t) nextTick = t + 0.05;
      while (nextTick < ahead) { tick(nextTick, tickN++ % 2 === 0); nextTick += 1; }
    }
    if (heart) {
      if (nextBeat < t) nextBeat = t + 0.1;
      while (nextBeat < ahead) { kick(nextBeat, 0.75); kick(nextBeat + 0.24, 0.45); nextBeat += 1.45; }
    }
  }

  /* ---------- Golpes y efectos ---------- */
  function braam(t, level = 1, dur = 5) {
    const g = ac.createGain(), f = ac.createBiquadFilter(), ws = distortion(6);
    f.type = 'lowpass'; f.Q.value = 2;
    f.frequency.setValueAtTime(180, t);
    f.frequency.linearRampToValueAtTime(1500, t + 0.18);
    f.frequency.exponentialRampToValueAtTime(260, t + dur);
    [55, 55.6, 82.4, 110, 110.8, 130.8].forEach((fr) => {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr;
      o.connect(ws); o.start(t); o.stop(t + dur + 0.1);
    });
    ws.connect(f); f.connect(g); g.connect(bus);
    env(g, t, 0.2 * level, 0.04, dur);
    // Golpe sub
    const s = ac.createOscillator(), sg = ac.createGain();
    s.frequency.setValueAtTime(70, t); s.frequency.exponentialRampToValueAtTime(30, t + 1.2);
    s.connect(sg); sg.connect(master);
    env(sg, t, 0.9 * level, 0.01, 1.8);
    s.start(t); s.stop(t + 1.9);
  }
  function impact(t, level = 1) {
    braam(t, level, 6);
    const n = noise(), g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(200, t + 1.4);
    n.connect(f); f.connect(g); g.connect(bus);
    env(g, t, 0.35 * level, 0.005, 1.6);
    n.start(t); n.stop(t + 1.7);
  }
  function riserStart(t, dur) {
    riserStop(t);
    const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'bandpass'; f.Q.value = 9;
    f.frequency.setValueAtTime(250, t); f.frequency.exponentialRampToValueAtTime(5200, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + dur);
    const o = ac.createOscillator(), og = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(900, t + dur);
    og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.06, t + dur);
    n.connect(f); f.connect(g); g.connect(bus); o.connect(og); og.connect(bus);
    n.start(t); o.start(t);
    // Si nadie avanza, la subida se sostiene unos segundos y se apaga sola
    g.gain.setValueAtTime(0.32, t + dur + 4); g.gain.linearRampToValueAtTime(0.0001, t + dur + 7);
    og.gain.setValueAtTime(0.06, t + dur + 4); og.gain.linearRampToValueAtTime(0.0001, t + dur + 7);
    n.stop(t + dur + 7.2); o.stop(t + dur + 7.2);
    riser = { g, og, n, o };
  }
  function riserStop(t) {
    if (!riser) return;
    const r = riser; riser = null;
    [r.g, r.og].forEach((g) => { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); });
    try { r.n.stop(t + 0.05); r.o.stop(t + 0.05); } catch (e) { /* ya detenido */ }
  }
  function resolve(t) {
    // Acorde cálido (La mayor), lento y abierto: la solución
    const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1400;
    [110, 138.6, 164.8, 220, 277.2, 329.6].forEach((fr, i) => {
      const o = ac.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = fr;
      o.detune.value = (Math.random() - 0.5) * 8;
      o.connect(f); o.start(t); o.stop(t + 11);
    });
    f.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.07, t + 2.5);
    g.gain.setValueAtTime(0.07, t + 5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 10.5);
  }

  /* ---------- Por escena ---------- */
  const PART1 = ['world', 'money', 'race', 'ai', 'noise'];
  function scene(id) {
    if (!init()) return;
    if (ac.state === 'suspended') ac.resume();
    if (!sched) sched = setInterval(scheduler, 80);
    const t = ac.currentTime + 0.03;
    const prev = mode;
    mode = id;

    if (id === 'hook') {
      riserStop(t);
      droneStart(t);
      droneTo(t, 0.24, 140, 0.1);
      droneTo(t + 0.1, 0.24, 700, 9);
      tickLevel = 0.11; heart = true;
      braam(t + 0.4, 0.8);        // "Tenemos 3 minutos."
      braam(t + 1.9, 1.1);        // "Un atacante necesita menos."
      riserStart(t + 4, 6);
      return;
    }
    riserStop(t);
    heart = false;
    if (PART1.includes(id)) {
      droneStart(t);
      if (prev === 'hook' || prev === null) impact(t, 1);
      else if (PART1.includes(prev)) kick(t, 0.5);
      droneTo(t, 0.055, 240, 2.5);  // fondo bajo para hablar encima
      tickLevel = 0.04;
    } else if (id === 'what') {
      droneStop(t, 3);
      tickLevel = 0;
      resolve(t + 0.2);
    } else if (id === 'agents' || id === 'expia') {
      droneStop(t, 2);
      tickLevel = 0;
    } else if (id === 'close') {
      droneStop(t, 1);
      tickLevel = 0;
      braam(t + 1.6, 0.7, 6);    // "Hagamos de nuestra organización el ejemplo."
    }
  }

  function toggle() {
    on = !on;
    if (ac) master.gain.setTargetAtTime(on ? 0.9 : 0, ac.currentTime, 0.08);
    document.body.classList.toggle('is-muted', !on);
    return on;
  }

  // Los navegadores solo permiten sonido tras una interacción
  const wake = () => { if (ac && ac.state === 'suspended') ac.resume(); };
  addEventListener('pointerdown', wake);
  addEventListener('keydown', wake);

  return { scene, toggle, get on() { return on; } };
})();
