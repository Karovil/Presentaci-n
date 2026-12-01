/* ==========================================================================
   EXPIA · SER EJEMPLO — DE MUCHAS FUENTES A UN SOLO GRAFO
   Primera fase de "El camino al core" (basada en la escena 10 de /expia,
   el motor de automatización). Decenas de fuentes envían señales en sus
   propios colores; nueve compuertas las filtran, normalizan (todas pasan a
   un mismo formato), emparejan, enriquecen, relacionan, validan y fusionan.
   Al final los contextos convergen al centro y nace el grafo de ataque.
   ========================================================================== */
SX.pipe = (() => {
  const SOURCES = [
    'Vulnerabilidades', 'Línea base CIS', 'Excepciones', 'Firewall', 'GRC', 'Activos · CMDB',
    'Identidades', 'Directorio activo', 'Amenazas', 'Nube', 'EDR', 'Correo',
    'Proxy web', 'WAF', 'DNS', 'Certificados', 'Parches', 'Escaneo externo',
    'Código fuente', 'Contenedores', 'Proveedores', 'Bases de datos', 'Red', 'Aplicaciones',
  ];
  const STAGES = ['Recopilar', 'Filtrar', 'Normalizar', 'Emparejar', 'Enriquecer', 'Correlacionar', 'Validar', 'Deduplicar', 'Construir contexto'];
  const PALETTE = [[255, 138, 61], [255, 209, 102], [150, 128, 255], [94, 226, 255], [255, 69, 88], [61, 220, 151], [226, 232, 244]];
  const CYAN = [94, 226, 255], NORM = [200, 212, 236], GREEN = [61, 220, 151], RED = [255, 69, 88];
  const N = STAGES.length, LANES = 7, DURATION = 11.5;
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;
  const MONO = '"IBM Plex Mono", ui-monospace, monospace';

  let el, cv, ctx, W = 0, H = 0, dpr = 1, raf = 0, on = false;
  let parts = [], gates = [], ctxs = [], stats, t0 = 0, last = 0, phase = 'flow', mergeT = 0, done = null;
  let elIn, elDrop, elOut;
  // Geometría
  let SX0, SY0, SY1, G0, G1, MID, BAND, END;

  function layout() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = el.clientWidth; H = el.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const narrow = W < 860;
    SX0 = narrow ? 112 : Math.max(150, W * 0.13);
    SY0 = H * 0.25; SY1 = H * 0.8;
    G0 = SX0 + (narrow ? 30 : W * 0.08); G1 = W * (narrow ? 0.8 : 0.82);
    MID = (SY0 + SY1) / 2; BAND = (SY1 - SY0) * 0.42;
    END = W * (narrow ? 0.9 : 0.9);
  }
  const gx = (i) => G0 + (i / (N - 1)) * (G1 - G0);
  const srcY = (i) => SY0 + (i / (SOURCES.length - 1)) * (SY1 - SY0);
  const laneY = (l) => MID + (l - (LANES - 1) / 2) * (BAND * 2 / (LANES - 1)) * 0.75;

  function spawn() {
    const s = (Math.random() * SOURCES.length) | 0;
    parts.push({
      x: SX0 + 12, y: srcY(s) + (Math.random() - 0.5) * 6,
      c: PALETTE[s % PALETTE.length], s: 1.2 + Math.random() * 1.3,
      sp: W * (0.15 + Math.random() * 0.05), gate: -1, lane: (Math.random() * LANES) | 0,
      drop: Math.random() < 0.3, dup: Math.random() < 0.2, bad: Math.random() < 0.05,
      enriched: false, dead: 0, ph: Math.random() * 6.28, src: s,
    });
    stats.in++;
  }

  function cross(p, g) {
    gates[g].act = 1;
    switch (g) {
      case 1: if (p.drop) { p.dead = 0.001; stats.dropped++; } break;
      case 2: p.c = NORM; p.s = 1.7; break;                       // normalizar: un solo formato
      case 3: p.ty = laneY(p.lane); break;                       // emparejar con su activo
      case 4: p.enriched = true; break;
      case 6: p.c = p.bad ? RED : GREEN; if (p.bad) { p.dead = 0.001; stats.dropped++; } break;
      case 7: if (p.dup) { p.dead = 0.001; p.merge = true; stats.merged++; } p.c = [200, 222, 245]; break;
      case 8: p.toCtx = true; break;
    }
  }

  function frame(now) {
    if (!on) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    if (phase === 'flow' && t > DURATION) merge();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const shown = Math.min(N, Math.floor((t - 0.8) / 0.45) + 1);
    const mk = phase === 'merge' ? Math.min(1, (now - mergeT) / 1600) : 0;
    const alpha = 1 - mk;
    const srcIn = Math.min(1, t / 1.2);

    if (phase === 'flow') {
      const rate = 70 + Math.min(1, t / 3) * 90;
      let n = rate * dt + Math.random();
      while (n-- >= 1 && parts.length < 1100) spawn();
    }

    // Fuentes: muchas, cada una con su color
    ctx.font = `400 ${W < 860 ? 8 : 10}px ${MONO}`;
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    SOURCES.forEach((name, i) => {
      const y = srcY(i), c = PALETTE[i % PALETTE.length];
      const k = Math.max(0, Math.min(1, srcIn * 2 - i / SOURCES.length)) * alpha;
      ctx.fillStyle = rgba(c, 0.9 * k);
      ctx.beginPath(); ctx.arc(SX0 + 4, y, 2.4, 0, 7); ctx.fill();
      ctx.fillStyle = rgba([164, 175, 196], 0.9 * k);
      ctx.fillText(name.toUpperCase(), SX0 - 6, y);
    });

    // Compuertas
    gates.forEach((g, i) => {
      g.k += ((i < shown ? 1 : 0) - g.k) * Math.min(1, dt * 5);
      g.act *= 0.9;
      if (g.k < 0.01) return;
      const x = gx(i), top = MID - BAND - 22, bot = MID + BAND + 22;
      const a = (0.25 + g.act * 0.6) * g.k * alpha;
      ctx.strokeStyle = rgba([190, 205, 235], a);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, bot - (bot - top) * g.k); ctx.lineTo(x, bot); ctx.stroke();
      for (let m = 0; m < 9; m++) {
        const y = top + (bot - top) * (m / 8);
        ctx.fillStyle = rgba(CYAN, (0.15 + g.act * 0.6) * g.k * alpha);
        ctx.fillRect(x - 3, y - 0.5, 6, 1);
      }
      if (W < 860) return;
      const up = i % 2 === 0;
      ctx.textAlign = 'center';
      ctx.textBaseline = up ? 'bottom' : 'top';
      ctx.font = `400 9.5px ${MONO}`;
      ctx.fillStyle = rgba(CYAN, 0.7 * g.k * alpha);
      ctx.fillText(String(i + 1).padStart(2, '0'), x, up ? top - 22 : bot + 8);
      ctx.font = `500 10.5px ${MONO}`;
      ctx.fillStyle = rgba([226, 232, 244], 0.85 * g.k * alpha);
      ctx.fillText(STAGES[i].toUpperCase(), x, up ? top - 7 : bot + 22);
    });

    // Carriles tras "emparejar"
    if (shown > 3) {
      ctx.strokeStyle = rgba(CYAN, 0.07 * alpha);
      for (let l = 0; l < LANES; l++) { ctx.beginPath(); ctx.moveTo(gx(3), laneY(l)); ctx.lineTo(gx(8), laneY(l)); ctx.stroke(); }
    }

    // Señales
    const links = [];
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.dead) {
        p.dead += dt * 1.6;
        if (p.merge) p.y += ((p.ty ?? p.y) - p.y) * 0.1; else p.y += dt * 60;
        if (p.dead > 1) { parts.splice(i, 1); continue; }
      }
      p.x += p.sp * dt;
      const ng = p.gate + 1;
      if (ng < N && ng < shown && p.x >= gx(ng)) { p.gate = ng; cross(p, ng); }
      if (ng < N && ng >= shown && p.x >= gx(ng) - 4) p.x = gx(ng) - 4 - Math.random() * 30;
      // Antes de normalizar las señales se abren en abanico hacia la banda central
      if (p.gate < 2) p.y += ((MID + (p.y - MID) * 0.55) - p.y) * Math.min(1, dt * 1.2);
      if (p.ty !== undefined && !p.toCtx) p.y += (p.ty - p.y) * Math.min(1, dt * 4);
      if (p.toCtx) {
        p.y += (laneY(p.lane) - p.y) * Math.min(1, dt * 5);
        if (p.x >= END) { parts.splice(i, 1); ctxs[p.lane].mass = Math.min(1, ctxs[p.lane].mass + 0.01); stats.out++; continue; }
      }
      // En la fusión final todo converge al centro
      let x = p.x, y = p.y;
      if (mk > 0) { const e = mk * mk; x += (W / 2 - x) * e; y += (H / 2 - y) * e; }
      const a = (1 - (p.dead || 0)) * alpha;
      ctx.fillStyle = rgba(p.c, 0.9 * a);
      ctx.beginPath(); ctx.arc(x, y, p.s, 0, 7); ctx.fill();
      if (p.enriched && !p.dead) {
        const ang = now / 333 + p.ph;
        ctx.fillStyle = rgba(CYAN, 0.85 * a);
        ctx.fillRect(x + Math.cos(ang) * 5 - 1, y + Math.sin(ang) * 5 - 1, 2, 2);
      }
      if (p.gate >= 5 && !p.dead) links.push([x, y]);
    }
    // Correlacionar: enlaces entre señales cercanas
    ctx.strokeStyle = rgba(CYAN, 0.22 * alpha);
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    for (let i = 0; i < links.length; i++) {
      for (let j = i + 1; j < Math.min(links.length, i + 6); j++) {
        const A = links[i], B = links[j];
        if (Math.abs(A[0] - B[0]) < 40 && Math.abs(A[1] - B[1]) < 28) { ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); }
      }
    }
    ctx.stroke();

    // Contextos: pequeños grafos que crecen y, al final, convergen al centro
    if (shown >= N) {
      ctxs.forEach((c, l) => {
        let x = END + 26, y = laneY(l);
        if (mk > 0) { const e = mk; x += (W / 2 - x) * e; y += (H / 2 - y) * e; }
        const m = 0.25 + c.mass * 0.75, a = on ? (mk > 0 ? 1 - mk * 0.6 : 1) : 0;
        ctx.strokeStyle = rgba(CYAN, 0.6 * m * a);
        ctx.fillStyle = 'rgba(6,9,16,0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(x, y, 6 + c.mass * 5, 0, 7); ctx.fill(); ctx.stroke();
        for (let k = 0; k < 5; k++) {
          const ang = (k / 5) * 6.283 + now / 2500 + l, r = 14 + c.mass * 8;
          const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(px, py); ctx.stroke();
          ctx.fillStyle = rgba(CYAN, 0.8 * m * a);
          ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
          ctx.fillStyle = 'rgba(6,9,16,0.9)';
        }
      });
      if (W >= 860 && mk === 0) {
        ctx.font = `500 10.5px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillStyle = rgba(CYAN, 0.85);
        ctx.fillText('CONTEXTO', END + 26, MID + BAND + 30);
      }
    }
    // Destello al nacer el grafo
    if (mk > 0) {
      const g = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, 160);
      g.addColorStop(0, rgba(CYAN, 0.35 * Math.sin(mk * Math.PI)));
      g.addColorStop(1, rgba(CYAN, 0));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    // Contadores
    if (elIn && phase === 'flow') {
      const f = (n) => new Intl.NumberFormat('es-CO').format(Math.round(n));
      elIn.textContent = f(stats.in * 37);
      elDrop.textContent = f((stats.dropped + stats.merged) * 37);
      elOut.textContent = f(stats.out * 0.6);
    }
    if (phase === 'merge' && mk >= 1) { on = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); }
  }

  function merge() {
    if (phase !== 'flow') return;
    phase = 'merge'; mergeT = performance.now();
    if (done) setTimeout(done, 700);
  }

  function start(section, onDone) {
    el = section; done = onDone;
    cv = el.querySelector('canvas.pipe');
    ctx = cv.getContext('2d');
    elIn = el.querySelector('[data-pin]'); elDrop = el.querySelector('[data-pdrop]'); elOut = el.querySelector('[data-pout]');
    layout();
    parts = []; stats = { in: 0, out: 0, dropped: 0, merged: 0 };
    gates = STAGES.map(() => ({ k: 0, act: 0 }));
    ctxs = Array.from({ length: LANES }, () => ({ mass: 0 }));
    phase = 'flow'; t0 = last = performance.now();
    on = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }
  function stop() { on = false; phase = 'idle'; cancelAnimationFrame(raf); if (ctx) ctx.clearRect(0, 0, W, H); }
  addEventListener('resize', () => { if (on) layout(); });

  return { start, stop, skip: merge, get busy() { return on && phase === 'flow'; } };
})();
