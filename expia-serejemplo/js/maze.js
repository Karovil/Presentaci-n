/* ==========================================================================
   EXPIA · SER EJEMPLO — EL LABERINTO
   Cómo ve un atacante nuestra superficie de exposición: un laberinto que
   cambia. Desde cada entrada (portal web, VPN, correo, proveedor, API) lanza
   sondas que avanzan, chocan con callejones sin salida y retroceden, hasta
   que una encuentra el camino al core. Luego el laberinto cambia (se abren
   y cierran puertas) y la búsqueda empieza otra vez.
   ========================================================================== */
SX.maze = (() => {
  const N = 17;                       // celdas por lado
  const CORE = { r: 8, c: 8 };
  const ENTRIES = [
    { side: 'top',    i: 3,  l: 'Portal web' },
    { side: 'left',   i: 4,  l: 'VPN' },
    { side: 'left',   i: 12, l: 'Correo' },
    { side: 'bottom', i: 11, l: 'Proveedor' },
    { side: 'right',  i: 6,  l: 'API expuesta' },
    { side: 'top',    i: 13, l: 'Nube' },
  ];
  const COL = { wall: [150, 170, 215], red: [255, 69, 88], cyan: [94, 226, 255], yellow: [255, 209, 102], ink: [226, 232, 244] };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

  let el, cv, ctx, eyes = [], W = 0, H = 0, dpr = 1;
  let X0 = 0, Y0 = 0, S = 0;          // origen y tamaño de celda
  let right, down;                    // muros: right[r][c] = muro al este · down[r][c] = muro al sur
  let shifted = [];                   // muros que acaban de cambiar (para el destello)
  let probes = [], dead, path = null, foundT = 0, phase = 'build', phaseT = 0, t0 = 0, raf = 0, on = false;
  let built = 0;

  const key = (r, c) => r * N + c;
  const rand = (a) => a[(Math.random() * a.length) | 0];

  /* ---------- Generación ---------- */
  function generate() {
    right = Array.from({ length: N }, () => Array(N).fill(true));
    down = Array.from({ length: N }, () => Array(N).fill(true));
    const seen = new Set([key(CORE.r, CORE.c)]);
    const stack = [[CORE.r, CORE.c]];
    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      const nb = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !seen.has(key(a, b)));
      if (!nb.length) { stack.pop(); continue; }
      const [a, b] = rand(nb);
      open(r, c, a, b);
      seen.add(key(a, b));
      stack.push([a, b]);
    }
    // Algunos atajos: un laberinto real tiene más de un camino
    for (let k = 0; k < N * N * 0.07; k++) {
      const r = (Math.random() * (N - 1)) | 0, c = (Math.random() * (N - 1)) | 0;
      if (Math.random() < 0.5) right[r][c] = false; else down[r][c] = false;
    }
  }
  function open(r, c, a, b) {
    if (a === r) right[r][Math.min(c, b)] = false;
    else down[Math.min(r, a)][c] = false;
  }
  function wallBetween(r, c, a, b) {
    if (a < 0 || b < 0 || a >= N || b >= N) return true;
    return a === r ? right[r][Math.min(c, b)] : down[Math.min(r, a)][c];
  }
  function neighbors(r, c) {
    return [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].filter(([a, b]) => !wallBetween(r, c, a, b));
  }
  function entryCell(e) {
    if (e.side === 'top') return [0, e.i];
    if (e.side === 'bottom') return [N - 1, e.i];
    if (e.side === 'left') return [e.i, 0];
    return [e.i, N - 1];
  }
  function reachable(from) {
    const q = [from], seen = new Set([key(...from)]);
    while (q.length) {
      const [r, c] = q.shift();
      if (r === CORE.r && c === CORE.c) return true;
      for (const n of neighbors(r, c)) if (!seen.has(key(...n))) { seen.add(key(...n)); q.push(n); }
    }
    return false;
  }

  /* El laberinto cambia: se abren y cierran puertas */
  function shift() {
    for (let tries = 0; tries < 20; tries++) {
      const changes = [];
      for (let k = 0; k < 22; k++) {
        const r = (Math.random() * (N - 1)) | 0, c = (Math.random() * (N - 1)) | 0, h = Math.random() < 0.5;
        const was = h ? right[r][c] : down[r][c];
        changes.push({ r, c, h, was });
        if (h) right[r][c] = !was; else down[r][c] = !was;
      }
      if (ENTRIES.some((e) => reachable(entryCell(e)))) {
        shifted = changes.map((x) => ({ ...x, t: performance.now() }));
        return;
      }
      changes.reverse().forEach((x) => { if (x.h) right[x.r][x.c] = x.was; else down[x.r][x.c] = x.was; });
    }
  }

  /* ---------- Sondas del atacante ---------- */
  function launch() {
    dead = new Set();
    path = null;
    const order = ENTRIES.map((e, i) => i).sort(() => Math.random() - 0.5).slice(0, 4);
    probes = order.map((ei, k) => {
      const start = entryCell(ENTRIES[ei]);
      return { ei, stack: [start], seen: new Set([key(...start)]), trail: [start], next: performance.now() + 300 + k * 450, done: false, speed: 0.07 + Math.random() * 0.03 };
    });
  }
  function stepProbe(p, now) {
    if (p.done || now < p.next) return;
    p.next = now + p.speed * 1000;
    const [r, c] = p.stack[p.stack.length - 1];
    if (r === CORE.r && c === CORE.c) { found(p); return; }
    let nb = neighbors(r, c).filter((n) => !p.seen.has(key(...n)));
    if (!nb.length) {
      dead.add(key(r, c));          // callejón sin salida
      p.stack.pop();
      if (!p.stack.length) p.done = true;
      return;
    }
    // Avanza con algo de intuición hacia el centro (un atacante no busca a ciegas)
    nb.sort((a, b) => (Math.abs(a[0] - CORE.r) + Math.abs(a[1] - CORE.c)) - (Math.abs(b[0] - CORE.r) + Math.abs(b[1] - CORE.c)));
    const n = Math.random() < 0.62 ? nb[0] : rand(nb);
    p.seen.add(key(...n));
    p.stack.push(n);
    p.trail.push(n);
  }
  function found(p) {
    path = { ei: p.ei, cells: p.stack.slice(), t: performance.now() };
    probes.forEach((q) => { q.done = true; });
    phase = 'found'; phaseT = performance.now();
    if (SX.sound && SX.sound.cue) SX.sound.cue();
  }

  /* ---------- Geometría ---------- */
  function layout() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = el.clientWidth; H = el.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const narrow = W < 860;
    const size = narrow ? Math.min(W - 150, H * 0.44) : Math.min(H * 0.68, W * 0.42);
    S = size / N;
    X0 = (narrow ? W / 2 : W * 0.63) - size / 2;
    Y0 = (narrow ? H * 0.68 : H * 0.5) - size / 2;
  }
  const cx = (c) => X0 + (c + 0.5) * S;
  const cy = (r) => Y0 + (r + 0.5) * S;

  function entryGeo(e) {
    const [r, c] = entryCell(e);
    if (e.side === 'top') return { x: cx(c), y: Y0, ox: 0, oy: -1 };
    if (e.side === 'bottom') return { x: cx(c), y: Y0 + N * S, ox: 0, oy: 1 };
    if (e.side === 'left') return { x: X0, y: cy(r), ox: -1, oy: 0 };
    return { x: X0 + N * S, y: cy(r), ox: 1, oy: 0 };
  }
  const isEntryGap = (side, i) => ENTRIES.some((e) => e.side === side && e.i === i);

  /* ---------- Dibujo ---------- */
  function frame(now) {
    if (!on) return;
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // Fases: construir → buscar → ruta encontrada → el laberinto cambia → buscar…
    built = Math.min(1, t / 1.6);
    if (phase === 'build' && t > 1.4) { phase = 'search'; launch(); }
    if (phase === 'search') {
      probes.forEach((p) => stepProbe(p, now));
      if (probes.every((p) => p.done) && !path) { shift(); launch(); }
    }
    if (phase === 'found' && now - phaseT > 3200) { phase = 'shift'; phaseT = now; shift(); }
    if (phase === 'shift' && now - phaseT > 1300) { phase = 'search'; launch(); }

    const size = N * S, scan = built * size;

    // Retícula tenue
    ctx.fillStyle = rgba(COL.wall, 0.12);
    for (let r = 0; r <= N; r++) for (let c = 0; c <= N; c++) {
      if (r * S > scan + 2) continue;
      ctx.fillRect(X0 + c * S - 0.75, Y0 + r * S - 0.75, 1.5, 1.5);
    }

    // Celdas descartadas (callejones)
    if (dead && phase !== 'shift') {
      ctx.fillStyle = rgba(COL.wall, 0.05);
      dead.forEach((k) => { const r = (k / N) | 0, c = k % N; ctx.fillRect(X0 + c * S + 2, Y0 + r * S + 2, S - 4, S - 4); });
    }

    // Rastros de las sondas
    const fadeAll = phase === 'shift' ? Math.max(0, 1 - (now - phaseT) / 600) : phase === 'found' ? 0.4 : 1;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    probes.forEach((p) => {
      ctx.strokeStyle = rgba(COL.red, 0.22 * fadeAll);
      ctx.lineWidth = Math.max(1.5, S * 0.12);
      ctx.beginPath();
      const g = entryGeo(ENTRIES[p.ei]);
      ctx.moveTo(g.x + g.ox * S * 0.6, g.y + g.oy * S * 0.6);
      p.trail.forEach(([r, c]) => ctx.lineTo(cx(c), cy(r)));
      ctx.stroke();
      // Camino activo de la sonda
      ctx.strokeStyle = rgba(COL.red, 0.55 * fadeAll);
      ctx.lineWidth = Math.max(1.5, S * 0.1);
      ctx.beginPath();
      ctx.moveTo(g.x + g.ox * S * 0.6, g.y + g.oy * S * 0.6);
      p.stack.forEach(([r, c]) => ctx.lineTo(cx(c), cy(r)));
      ctx.stroke();
      // Cabeza
      if (!p.done && p.stack.length) {
        const [r, c] = p.stack[p.stack.length - 1];
        const gl = ctx.createRadialGradient(cx(c), cy(r), 0, cx(c), cy(r), S * 0.9);
        gl.addColorStop(0, rgba(COL.red, 0.6)); gl.addColorStop(1, rgba(COL.red, 0));
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx(c), cy(r), S * 0.9, 0, 7); ctx.fill();
        ctx.fillStyle = '#ff6a78'; ctx.beginPath(); ctx.arc(cx(c), cy(r), Math.max(2, S * 0.1), 0, 7); ctx.fill();
      }
    });

    // Muros
    ctx.lineCap = 'square';
    ctx.lineWidth = Math.max(1.2, S * 0.07);
    ctx.strokeStyle = rgba(COL.wall, 0.42);
    ctx.beginPath();
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const x = X0 + c * S, y = Y0 + r * S;
      if (y > Y0 + scan) continue;
      if (c < N - 1 && right[r][c]) { ctx.moveTo(x + S, y); ctx.lineTo(x + S, y + S); }
      if (r < N - 1 && down[r][c]) { ctx.moveTo(x, y + S); ctx.lineTo(x + S, y + S); }
    }
    // Borde exterior con las entradas abiertas
    for (let i = 0; i < N; i++) {
      const a = X0 + i * S, b = Y0 + i * S;
      if (!isEntryGap('top', i)) { ctx.moveTo(a, Y0); ctx.lineTo(a + S, Y0); }
      if (built > 0.98) {
        if (!isEntryGap('bottom', i)) { ctx.moveTo(a, Y0 + size); ctx.lineTo(a + S, Y0 + size); }
      }
      if (b < Y0 + scan) {
        if (!isEntryGap('left', i)) { ctx.moveTo(X0, b); ctx.lineTo(X0, b + S); }
        if (!isEntryGap('right', i)) { ctx.moveTo(X0 + size, b); ctx.lineTo(X0 + size, b + S); }
      }
    }
    ctx.stroke();

    // Muros que cambian: destello
    shifted = shifted.filter((m) => now - m.t < 1800);
    shifted.forEach((m) => {
      const k = 1 - (now - m.t) / 1800;
      const x = X0 + m.c * S, y = Y0 + m.r * S;
      ctx.strokeStyle = rgba(m.was ? COL.yellow : COL.cyan, 0.9 * k);
      ctx.lineWidth = Math.max(1.5, S * 0.1);
      ctx.beginPath();
      if (m.h) { ctx.moveTo(x + S, y); ctx.lineTo(x + S, y + S); } else { ctx.moveTo(x, y + S); ctx.lineTo(x + S, y + S); }
      ctx.stroke();
    });

    // Línea de escaneo durante la construcción
    if (built < 1) {
      ctx.fillStyle = rgba(COL.cyan, 0.5);
      ctx.fillRect(X0 - 10, Y0 + scan, size + 20, 1);
    }

    // Ruta encontrada
    if (path) {
      const k = Math.min(1, (now - path.t) / 700);
      const g = entryGeo(ENTRIES[path.ei]);
      const pts = [[g.x + g.ox * S * 0.6, g.y + g.oy * S * 0.6], ...path.cells.map(([r, c]) => [cx(c), cy(r)])];
      const fade = phase === 'shift' ? Math.max(0, 1 - (now - phaseT) / 600) : 1;
      ctx.lineCap = 'round';
      ctx.shadowColor = rgba(COL.red, 0.9); ctx.shadowBlur = 16;
      ctx.strokeStyle = rgba(COL.red, 0.95 * fade);
      ctx.lineWidth = Math.max(2.5, S * 0.16);
      ctx.beginPath();
      const n = Math.max(2, Math.floor(pts.length * k));
      pts.slice(0, n).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.shadowBlur = 0;
      // Pulso que recorre la ruta
      if (k >= 1 && fade > 0) {
        const f = ((now - path.t) / 1400) % 1, idx = f * (pts.length - 1), i = Math.floor(idx), u = idx - i;
        const [x1, y1] = pts[i], [x2, y2] = pts[Math.min(pts.length - 1, i + 1)];
        const px = x1 + (x2 - x1) * u, py = y1 + (y2 - y1) * u;
        const gl = ctx.createRadialGradient(px, py, 0, px, py, S * 1.2);
        gl.addColorStop(0, rgba([255, 200, 205], 0.9 * fade)); gl.addColorStop(1, rgba(COL.red, 0));
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(px, py, S * 1.2, 0, 7); ctx.fill();
      }
    }

    // Core
    const hit = path && phase === 'found' ? 1 : 0;
    const ccx = cx(CORE.c), ccy = cy(CORE.r), pul = (now / 900) % 1;
    const cc = hit ? COL.red : COL.ink;
    ctx.fillStyle = '#05070b';
    ctx.fillRect(ccx - S * 0.42, ccy - S * 0.42, S * 0.84, S * 0.84);
    ctx.strokeStyle = rgba(cc, 0.95 * built); ctx.lineWidth = 1.6;
    ctx.strokeRect(ccx - S * 0.42, ccy - S * 0.42, S * 0.84, S * 0.84);
    ctx.fillStyle = rgba(cc, built);
    ctx.fillRect(ccx - S * 0.14, ccy - S * 0.14, S * 0.28, S * 0.28);
    ctx.strokeStyle = rgba(cc, (1 - pul) * (hit ? 0.9 : 0.35) * built);
    ctx.beginPath(); ctx.arc(ccx, ccy, S * (0.6 + pul * (hit ? 2.2 : 1)), 0, 7); ctx.stroke();
    ctx.font = `500 ${Math.max(10, S * 0.34)}px "IBM Plex Mono", monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const lbl = hit ? 'CORE · ALCANZADO' : 'CORE', tw = ctx.measureText(lbl).width, fs = Math.max(10, S * 0.34);
    ctx.fillStyle = 'rgba(5,7,11,0.92)';
    ctx.fillRect(ccx - tw / 2 - 6, ccy - S * 0.75 - fs, tw + 12, fs + 6);
    ctx.fillStyle = rgba(cc, built);
    ctx.fillText(lbl, ccx, ccy - S * 0.75);

    // Entradas
    ctx.font = `400 ${Math.max(9, Math.min(12, S * 0.3))}px "IBM Plex Mono", monospace`;
    ENTRIES.forEach((e, i) => {
      const g = entryGeo(e);
      const active = probes.some((p) => p.ei === i && !p.done) || (path && path.ei === i);
      const c = path && path.ei === i ? COL.red : active ? [255, 140, 150] : COL.wall;
      const a = built * (active ? 1 : 0.55);
      const lx = g.x + g.ox * S * 0.9, ly = g.y + g.oy * S * 0.9;
      ctx.fillStyle = rgba(c, a);
      ctx.beginPath(); ctx.arc(lx, ly, 3, 0, 7); ctx.fill();
      ctx.textAlign = g.ox < 0 ? 'right' : g.ox > 0 ? 'left' : 'center';
      ctx.textBaseline = 'middle';
      const tx = lx + g.ox * 10, ty = ly + g.oy * 14;
      ctx.fillText(e.l.toUpperCase(), tx, ty);
    });
    ctx.textBaseline = 'alphabetic';

    // La mirada del atacante: un haz tenue hacia la sonda que va adelante
    if (eyes.length && !(W < 860)) {
      const lead = path ? null : probes.filter((p) => !p.done).sort((a, b) => b.stack.length - a.stack.length)[0];
      let tx, ty;
      if (lead) { const [r, c] = lead.stack[lead.stack.length - 1]; tx = cx(c); ty = cy(r); }
      else { tx = ccx; ty = ccy; }
      const er = el.getBoundingClientRect();
      eyes.forEach((eye) => {
        const b = eye.getBoundingClientRect();
        const ex = b.left + b.width / 2 - er.left, ey = b.top + b.height / 2 - er.top;
        const gr = ctx.createLinearGradient(ex, ey, tx, ty);
        gr.addColorStop(0, rgba(COL.red, 0.22)); gr.addColorStop(1, rgba(COL.red, 0));
        ctx.strokeStyle = gr; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(tx, ty); ctx.stroke();
      });
    }
  }

  function start(section) {
    el = section;
    cv = el.querySelector('canvas.maze');
    ctx = cv.getContext('2d');
    eyes = [...el.querySelectorAll('.hacker__eye')];
    generate();
    layout();
    probes = []; path = null; dead = new Set(); shifted = [];
    phase = 'build'; t0 = performance.now();
    on = true;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(frame);
  }
  function stop() { on = false; cancelAnimationFrame(raf); }
  addEventListener('resize', () => { if (on) layout(); });

  return { start, stop };
})();
