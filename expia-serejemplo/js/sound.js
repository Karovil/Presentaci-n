/* ==========================================================================
   EXPIA · SER EJEMPLO — MÚSICA (estilo tráiler)
   Se genera en vivo con Web Audio: no hay archivos de audio, ni licencias,
   ni conexión necesaria.

   Dramaturgia:
   · El problema (Cinco minutos → Vista aislada): suspenso. Dron grave, latido,
     tic-tac de reloj, golpes con el título e impacto al entrar al radar.
   · La solución (Qué es EXPIA → Lo que sigue): calma. El reloj se
     apaga y entra una progresión cálida en modo mayor con un arpegio suave.
   · Cierre: una subida y un gran acorde mayor, luminoso: la organización
     está a salvo.
   Tecla M: silenciar / activar.
   ========================================================================== */
SX.sound = (() => {
  let ac = null, master, bus, noiseBuf, on = true;
  let drone = null, riser = null, calm = null, sched = null;
  let tickLevel = 0, heart = false, nextTick = 0, nextBeat = 0, tickN = 0;
  let mode = null;
  const VOL = 0.9;

  const AC = window.AudioContext || window.webkitAudioContext;
  const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  function init() {
    if (ac || !AC) return !!ac;
    ac = new AC();
    // Solo un limitador final: conserva la dinámica y evita saturación
    const lim = ac.createDynamicsCompressor();
    lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.15;
    master = ac.createGain();
    master.gain.value = on ? VOL : 0;
    master.connect(lim); lim.connect(ac.destination);

    // Reverberación generada (sala grande)
    const verb = ac.createConvolver();
    verb.buffer = impulse(4, 2.6);
    const wet = ac.createGain(); wet.gain.value = 0.3;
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
  /* Apagado suave (evita chasquidos) */
  const fade = (param, t, sec) => { param.cancelScheduledValues(t); param.setValueAtTime(param.value, t); param.setTargetAtTime(0.0001, t, sec / 4); };
  const noise = () => { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s; };
  function warmth(k) {
    const c = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); }
    const w = ac.createWaveShaper(); w.curve = c; w.oversample = '4x'; return w;
  }

  /* =================== SUSPENSO =================== */
  function droneStart(t) {
    if (drone) return;
    const g = ac.createGain(); g.gain.value = 0;
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 110; f.Q.value = 2.5;
    const lfo = ac.createOscillator(), lg = ac.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 30; lfo.connect(lg); lg.connect(f.frequency);
    const oscs = [[55, 'sawtooth', 0.8], [55.3, 'sawtooth', 0.8], [82.6, 'triangle', 0.5], [27.5, 'sine', 1.4]].map(([fr, ty, v]) => {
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
    fade(d.g.gain, t, sec);
    d.oscs.forEach((o) => o.stop(t + sec + 0.5));
  }

  function tick(t, hi) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = hi ? 1900 : 1500;
    o.connect(g); g.connect(master);
    env(g, t, tickLevel, 0.003, 0.06);
    o.start(t); o.stop(t + 0.08);
  }
  function kick(t, v) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.18);
    o.connect(g); g.connect(master);
    env(g, t, v, 0.008, 0.42);
    o.start(t); o.stop(t + 0.5);
  }

  function braam(t, level = 1, dur = 5) {
    const g = ac.createGain(), f = ac.createBiquadFilter(), ws = warmth(1.6);
    f.type = 'lowpass'; f.Q.value = 1;
    f.frequency.setValueAtTime(160, t);
    f.frequency.linearRampToValueAtTime(950, t + 0.2);
    f.frequency.exponentialRampToValueAtTime(220, t + dur);
    const pre = ac.createGain(); pre.gain.value = 0.35;
    [55, 55.5, 82.4, 110, 110.6].forEach((fr) => {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr;
      o.connect(pre); o.start(t); o.stop(t + dur + 0.2);
    });
    pre.connect(ws); ws.connect(f); f.connect(g); g.connect(bus);
    env(g, t, 0.22 * level, 0.05, dur);
    const s = ac.createOscillator(), sg = ac.createGain();
    s.frequency.setValueAtTime(65, t); s.frequency.exponentialRampToValueAtTime(32, t + 1.2);
    s.connect(sg); sg.connect(master);
    env(sg, t, 0.75 * level, 0.012, 1.8);
    s.start(t); s.stop(t + 2);
  }
  function impact(t, level = 1) {
    braam(t, level, 6);
    const n = noise(), g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(150, t + 1.2);
    n.connect(f); f.connect(g); g.connect(bus);
    env(g, t, 0.18 * level, 0.01, 1.4);
    n.start(t); n.stop(t + 1.5);
  }
  function riserStart(t, dur, peak = 0.22) {
    riserStop(t);
    const n = noise(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'bandpass'; f.Q.value = 6;
    f.frequency.setValueAtTime(250, t); f.frequency.exponentialRampToValueAtTime(4200, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + dur);
    const o = ac.createOscillator(), og = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(880, t + dur);
    og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.04, t + dur);
    n.connect(f); f.connect(g); g.connect(bus); o.connect(og); og.connect(bus);
    n.start(t); o.start(t);
    // Si nadie avanza, la subida se sostiene y se apaga sola
    g.gain.setTargetAtTime(0.0001, t + dur + 3, 1);
    og.gain.setTargetAtTime(0.0001, t + dur + 3, 1);
    n.stop(t + dur + 9); o.stop(t + dur + 9);
    riser = { g, og, n, o };
    return riser;
  }
  function riserStop(t) {
    if (!riser) return;
    const r = riser; riser = null;
    fade(r.g.gain, t, 0.25); fade(r.og.gain, t, 0.25);
    try { r.n.stop(t + 0.4); r.o.stop(t + 0.4); } catch (e) { /* ya detenido */ }
  }

  /* =================== CALMA: la solución =================== */
  // La mayor → Fa# menor → Re mayor → Mi mayor (progresión cálida y abierta)
  const CHORDS = [
    [45, 52, 57, 61, 64],
    [42, 49, 54, 57, 61],
    [38, 45, 50, 54, 57],
    [40, 47, 52, 56, 59],
  ];
  const CHORD_LEN = 4.8;

  function pad(t, notes, len, peak) {
    const g = ac.createGain(), f = ac.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 1100; f.Q.value = 0.5;
    notes.forEach((m, i) => {
      [-5, 5].forEach((det) => {
        const o = ac.createOscillator();
        o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.value = hz(m); o.detune.value = det;
        o.connect(f); o.start(t); o.stop(t + len + 3.5);
      });
    });
    f.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 1.6);
    g.gain.setValueAtTime(peak, t + len);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 3.2);
    return g;
  }
  function pluck(t, m, v) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = hz(m);
    o2.type = 'sine'; o2.frequency.value = hz(m + 12); // brillo suave
    const g2 = ac.createGain(); g2.gain.value = 0.25;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(bus);
    env(g, t, v, 0.01, 1.8);
    o.start(t); o2.start(t); o.stop(t + 1.9); o2.stop(t + 1.9);
  }
  function calmStart(t) {
    if (calm) return;
    calm = { next: t, i: 0, level: 1, gains: [] };
  }
  function calmStop(t, sec) {
    if (!calm) return;
    calm.gains.forEach((g) => fade(g.gain, t, sec));
    calm = null;
  }
  function calmSchedule(ahead) {
    if (!calm) return;
    while (calm.next < ahead) {
      const t = calm.next, ch = CHORDS[calm.i % CHORDS.length];
      const g = pad(t, ch, CHORD_LEN, 0.035);
      calm.gains.push(g);
      if (calm.gains.length > 3) calm.gains.shift();
      // Arpegio suave: notas del acorde una octava arriba
      const arp = [ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[3] + 12];
      for (let k = 0; k < 8; k++) pluck(t + 0.6 + k * 0.55, arp[k % 4], k === 0 ? 0.024 : 0.014);
      calm.next += CHORD_LEN;
      calm.i++;
    }
  }

  /* =================== FINAL: la organización, a salvo =================== */
  function finale(t, hitAt) {
    // Subida luminosa hacia el golpe
    const r = riserStart(t, hitAt - t, 0.14);
    riser = null;
    r.g.gain.cancelScheduledValues(hitAt); r.g.gain.setValueAtTime(0.14, hitAt); r.g.gain.setTargetAtTime(0.0001, hitAt, 0.05);
    r.og.gain.cancelScheduledValues(hitAt); r.og.gain.setValueAtTime(0.04, hitAt); r.og.gain.setTargetAtTime(0.0001, hitAt, 0.05);
    // Pad que crece por debajo (Re mayor → resuelve en La mayor)
    pad(t, [38, 50, 54, 57, 62], hitAt - t - 0.3, 0.05);

    // Golpe: timbal grave
    const s = ac.createOscillator(), sg = ac.createGain();
    s.frequency.setValueAtTime(75, hitAt); s.frequency.exponentialRampToValueAtTime(40, hitAt + 0.9);
    s.connect(sg); sg.connect(master);
    env(sg, hitAt, 0.45, 0.015, 2.6);
    s.start(hitAt); s.stop(hitAt + 2.5);
    const n = noise(), ng = ac.createGain(), nf = ac.createBiquadFilter();
    nf.type = 'lowpass'; nf.frequency.setValueAtTime(2500, hitAt); nf.frequency.exponentialRampToValueAtTime(200, hitAt + 1);
    n.connect(nf); nf.connect(ng); ng.connect(bus);
    env(ng, hitAt, 0.05, 0.005, 1.2);
    n.start(hitAt); n.stop(hitAt + 1.3);

    // Acorde de metales en La mayor, amplio y luminoso
    const dur = 10;
    const g = ac.createGain(), f = ac.createBiquadFilter(), ws = warmth(1.2);
    f.type = 'lowpass'; f.Q.value = 0.7;
    f.frequency.setValueAtTime(300, hitAt);
    f.frequency.linearRampToValueAtTime(2600, hitAt + 0.35);
    f.frequency.exponentialRampToValueAtTime(700, hitAt + dur);
    const pre = ac.createGain(); pre.gain.value = 0.18;
    [33, 45, 52, 57, 61, 64, 69].forEach((m) => {
      [-6, 6].forEach((det) => {
        const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = det;
        o.connect(pre); o.start(hitAt); o.stop(hitAt + dur + 0.3);
      });
    });
    pre.connect(ws); ws.connect(f); f.connect(g); g.connect(bus);
    g.gain.setValueAtTime(0.0001, hitAt);
    g.gain.linearRampToValueAtTime(0.26, hitAt + 0.08);
    g.gain.setTargetAtTime(0.15, hitAt + 0.3, 1.4);
    g.gain.setTargetAtTime(0.0001, hitAt + 5, 1.6);

    // Brillo: campanas altas que se abren después del golpe
    [76, 81, 85, 88].forEach((m, i) => pluck(hitAt + 0.5 + i * 0.32, m, 0.035));
    pad(hitAt + 0.4, [57, 64, 69, 73, 76], 4, 0.035);
  }

  /* ---------- Reloj de eventos ---------- */
  function scheduler() {
    const t = ac.currentTime, ahead = t + 0.3;
    if (tickLevel > 0.001) {
      if (nextTick < t) nextTick = t + 0.05;
      while (nextTick < ahead) { tick(nextTick, tickN++ % 2 === 0); nextTick += 1; }
    }
    if (heart) {
      if (nextBeat < t) nextBeat = t + 0.1;
      while (nextBeat < ahead) { kick(nextBeat, 0.6); kick(nextBeat + 0.24, 0.36); nextBeat += 1.45; }
    }
    calmSchedule(ahead);
  }

  /* ---------- Por escena ---------- */
  const PART1 = ['world', 'money', 'maze', 'ai', 'noise'];
  const SOLUTION = ['what', 'agents', 'done', 'expia', 'next'];
  function scene(id) {
    if (!init()) return;
    if (ac.state === 'suspended') ac.resume();
    if (!sched) sched = setInterval(scheduler, 80);
    const t = ac.currentTime + 0.03;
    const prev = mode;
    mode = id;
    if (id === prev) return;

    if (id === 'hook') {
      riserStop(t); calmStop(t, 1);
      droneStart(t);
      droneTo(t, 0.22, 140, 0.1);
      droneTo(t + 0.1, 0.22, 650, 14);
      tickLevel = 0.08; heart = true;
      braam(t + 0.4, 0.8);        // "Tenemos 5 minutos."
      braam(t + 1.9, 1);          // "Un atacante necesita menos."
      riserStart(t + 7, 8);
      return;
    }
    riserStop(t);
    heart = false;

    if (PART1.includes(id)) {
      calmStop(t, 1.5);
      droneStart(t);
      if (prev === 'hook' || prev === null) impact(t, 1);
      else if (PART1.includes(prev)) kick(t, 0.4);
      droneTo(t, 0.055, 240, 2.5);  // fondo bajo para hablar encima
      tickLevel = 0.035;
    } else if (SOLUTION.includes(id)) {
      droneStop(t, 3);
      tickLevel = 0;
      calmStart(t + (PART1.includes(prev) ? 0.6 : 0));
    } else if (id === 'close') {
      droneStop(t, 1); calmStop(t, 1.5);
      tickLevel = 0;
      finale(t, t + 3.4);         // golpe con "Hagamos de nuestra organización el ejemplo."
    }
  }

  /* El atacante encuentra la ruta: golpe grave y un tono disonante breve */
  function cue() {
    if (!ac || mode !== 'maze') return;
    const t = ac.currentTime + 0.02;
    kick(t, 0.5);
    [[220, 0], [233.1, 0]].forEach(([fr]) => {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
      o.type = 'sawtooth'; o.frequency.value = fr; f.type = 'lowpass'; f.frequency.value = 900;
      o.connect(f); f.connect(g); g.connect(bus);
      env(g, t, 0.035, 0.02, 1.6);
      o.start(t); o.stop(t + 1.7);
    });
  }

  function toggle() {
    on = !on;
    if (ac) master.gain.setTargetAtTime(on ? VOL : 0, ac.currentTime, 0.08);
    document.body.classList.toggle('is-muted', !on);
    return on;
  }

  // Los navegadores solo permiten sonido tras una interacción
  const wake = () => { if (ac && ac.state === 'suspended') ac.resume(); };
  addEventListener('pointerdown', wake);
  addEventListener('keydown', wake);

  return { scene, cue, toggle, get on() { return on; } };
})();
