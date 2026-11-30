/* ==========================================================================
   EXPIA · SER EJEMPLO — TEXTOS, DATOS Y GUION
   Audiencia: vicepresidentes. Lenguaje de negocio, sin tecnicismos.
   Foco: la exposición de la organización (la banca y el core bancario).

   Todo el texto visible está aquí. Para cambiar un mensaje, edita solo
   este archivo. `t` = segundos asignados a la escena en modo automático
   (la suma es 180). `notes` = lo que dice quien presenta.
   ========================================================================== */
window.SX = window.SX || {};

SX.total = 180;

SX.scenes = [
  {
    id: 'hook', type: 'hook', name: 'Tres minutos', t: 10,
    notes: 'Tenemos tres minutos. Un atacante necesita menos.',
  },
  {
    id: 'world', type: 'world', name: 'La banca, en la mira', t: 22,
    notes: 'Este es el radar de 2026 para la banca: JPMorgan, Visa y Mastercard en noviembre; BBVA y Nu aquí en Colombia; dieciséis entidades en Corea atacadas con inteligencia artificial. Un mismo patrón: la puerta estaba abierta.',
    events: [
      { a: -58, d: 0.64, c: 'red',    label: 'JPMorgan · Visa · Mastercard', sub: 'Datos de 16.000 clientes publicados · nov' },
      { a: -14, d: 0.86, c: 'orange', label: 'BBVA y Nu · Colombia',         sub: 'Datos de clientes expuestos · mar' },
      { a: 30,  d: 0.56, c: 'violet', label: 'Banca · Corea del Sur',        sub: '16 entidades atacadas con IA · oct' },
      { a: 70,  d: 0.80, c: 'red',    label: 'TruStage · EE. UU.',           sub: 'Servicios a cooperativas caídos por meses' },
      { a: 118, d: 0.66, c: 'yellow', label: 'KelpDAO',                      sub: 'USD 293 M robados en un ataque · abr' },
      { a: 160, d: 0.86, c: 'orange', label: 'River Bank & Trust',           sub: 'Sistemas secuestrados · jun' },
      { a: 206, d: 0.60, c: 'red',    label: 'Dos bancos · EE. UU.',          sub: 'Atacados a través de un proveedor · abr' },
      { a: 248, d: 0.80, c: 'violet', label: 'Colombia',                     sub: '+30 incidentes en la ola de mayo' },
    ],
    title: '2026: la banca, en la mira.',
    line: 'Bancos distintos. Países distintos. Un mismo patrón: <b>la puerta estaba abierta</b>.',
  },
  {
    id: 'money', type: 'stat', name: 'Lo que cuesta', t: 14,
    notes: 'Y dejar esa puerta abierta cuesta: más de seis millones de dólares por cada incidente de seguridad en una entidad financiera, y tres millones de rescate exigidos a la banca, más que a cualquier industria.',
    k: 'Sector financiero · 2026',
    prefix: 'USD', value: 6.29, dec: 2, unit: 'M',
    big: 'cuesta en promedio un incidente de seguridad en una entidad financiera.',
    sub: 'Solo el sector salud cuesta más. Y por liberar sus sistemas, a la banca le piden <b>USD 3 M</b>: más que a cualquier otra industria.',
    src: 'IBM Cost of a Data Breach 2026 · Sophos 2026',
    tone: 'orange',
  },
  {
    id: 'race', type: 'race', name: 'La carrera', t: 18,
    notes: 'Es una carrera, y muchas veces la perdemos antes de empezar: los atacantes usan una falla una semana antes de que exista la solución. Pasó con ARTEX, una herramienta de ataque con inteligencia artificial: la usaron desde agosto y la alerta del FBI llegó en noviembre. La solución llega después del ataque.',
    k: 'La carrera',
    att: { n: '7', u: 'días antes', l: 'de que exista la solución, los atacantes ya están usando la falla', src: 'Mandiant M-Trends 2026' },
    def: { n: '3', u: 'meses', l: 'usaron <b>ARTEX</b>, una herramienta de ataque con IA, antes de la alerta del FBI (agosto → noviembre)', src: 'FBI FLASH-20261113-001' },
    patch: 'Llega la solución',
    line: 'Muchas veces, <b>la solución llega después del ataque.</b>',
  },
  {
    id: 'ai', type: 'ai', name: 'El atacante ya automatizó', t: 16,
    notes: 'Y ya automatizaron: en octubre, un orquestador de inteligencia artificial dirigió a sus agentes contra más de doscientas organizaciones en catorce países, en once días. Ellos usan agentes. ¿Y nosotros?',
    stats: [
      { n: 200, pre: '+', l: 'organizaciones' },
      { n: 14,  l: 'países' },
      { n: 11,  l: 'días' },
    ],
    k: 'Octubre de 2026',
    big: 'Un orquestador de IA y sus agentes. Un solo ataque coordinado.',
    side: '<b>1 de cada 4</b> incidentes de seguridad ya usa inteligencia artificial',
    sideSrc: 'IBM 2026',
    src: 'CrowdStrike, nov 2026 · campaña con ARTEX',
    line: 'Ellos ya trabajan con agentes de IA. <b>¿Y nosotros?</b>',
  },
  {
    id: 'noise', type: 'noise', name: 'Vista aislada', t: 14,
    notes: 'Y nosotros vemos la organización por partes: las vulnerabilidades en una herramienta, los controles en otra, los accesos en otra. Cada una muestra su pedazo, pero nadie ve la exposición completa de la organización.',
    counts: [
      { n: 12, l: 'herramientas que no conversan' },
      { n: 8,  l: 'fuentes de exposición' },
      { n: 0,  l: 'vista consolidada' },
    ],
    big: 'Vemos el contexto de la organización <em>de forma aislada</em>.',
    line: 'Cada herramienta muestra su pedazo. Nadie ve <b>toda nuestra exposición</b>.',
  },
  {
    id: 'what', type: 'hubSources', name: 'Qué es EXPIA', t: 24,
    notes: 'Por eso construimos EXPIA: el primer orquestador de agentes de ciberseguridad de la organización. No reemplaza lo que tenemos: se conecta a ello. Vulnerabilidades, controles CIS, excepciones a nuestras líneas base, el firewall, GRC, nuestros activos y quién tiene acceso. Todo en un solo lugar.',
    k: 'La solución',
    title: 'EXPIA',
    big: 'El primer <em>orquestador de agentes</em> de ciberseguridad de la organización.',
    line: 'No reemplaza lo que tenemos. <b>Lo conecta.</b>',
    sources: [
      { l: 'Vulnerabilidades',   s: 'Qué está débil',              c: 'orange' },
      { l: 'Controles CIS',      s: 'Qué tan protegidos estamos',  c: 'green' },
      { l: 'Excepciones',        s: 'Qué riesgos aceptamos',       c: 'yellow' },
      { l: 'Firewall',           s: 'Qué puertas están abiertas',  c: 'red' },
      { l: 'GRC',                s: 'Cómo gestionamos el riesgo',  c: 'violet' },
      { l: 'Activos',            s: 'Qué tenemos y qué es crítico', c: 'ink' },
      { l: 'Identidades',        s: 'Quién tiene acceso',          c: 'violet' },
      { l: 'Amenazas',           s: 'Qué se ataca en el mundo',    c: 'red' },
    ],
  },
  {
    id: 'agents', type: 'hubAgents', name: 'Agentes y módulos', t: 24,
    notes: 'Y funciona como un director de orquesta. Cada pregunta la reparte entre tres agentes especialistas: ARGUS revisa vulnerabilidades, AEGIS verifica controles y excepciones, AGORA evalúa qué tan bien estamos configurados. Y se apoya en módulos de consulta: qué fallas conocidas nos afectan y qué aplicaciones tenemos. EXPIA une todas las respuestas en una sola visión.',
    k: 'Cómo funciona',
    big: 'Un orquestador, <em>tres agentes</em> y módulos de consulta.',
    sub: 'EXPIA reparte cada pregunta entre sus agentes de IA y sus módulos de consulta, y une las respuestas en una sola visión.',
    agents: [
      { l: 'ARGUS',                   s: 'Vulnerabilidades',        c: 'orange' },
      { l: 'AEGIS',                   s: 'Controles y excepciones', c: 'green' },
      { l: 'AGORA',                   s: 'Postura de seguridad',    c: 'cyan' },
      { l: 'Consulta de CVE',         s: 'Módulo · fallas conocidas',   c: 'yellow', mod: true },
      { l: 'Consulta de aplicaciones', s: 'Módulo · nuestras aplicaciones', c: 'violet', mod: true },
    ],
    note: 'Agentes de IA y módulos de consulta · la decisión siempre es humana',
  },
  {
    id: 'expia', type: 'expia', name: 'El camino al core', t: 22,
    notes: 'Con todo eso conectado, EXPIA nos muestra lo que ningún reporte muestra: el camino que un atacante recorrería desde Internet, por la banca en línea, hasta el core bancario y nuestros clientes. Ve toda nuestra superficie de exposición, la explica con evidencia y la consolida en un solo mapa. Las decisiones las tomamos nosotros.',
    big: 'Nos muestra el camino que un atacante recorrería <em>hasta el core</em>.',
    chain: [
      { l: 'Internet',            s: 'Cualquier persona',        c: 'red' },
      { l: 'Banca en línea',      s: 'Canal abierto al público', c: 'yellow' },
      { l: 'Falla sin cerrar',    s: 'Ya se usa en ataques',     c: 'red' },
      { l: 'Acceso privilegiado', s: 'Una llave maestra',        c: 'violet' },
      { l: 'Core bancario',       s: 'Sistema crítico',          c: 'ink' },
      { l: 'Clientes',            s: 'Datos · saldos · confianza', c: 'orange' },
    ],
    pillars: [
      { k: '01', l: 'Ve',        s: 'toda nuestra superficie de exposición' },
      { k: '02', l: 'Explica',   s: 'en lenguaje claro y con evidencia' },
      { k: '03', l: 'Consolida', s: 'el mapa y la información en un solo lugar' },
    ],
    decide: 'Las decisiones <b>las tomamos nosotros</b>.',
    note: 'Caso ilustrativo',
  },
  {
    id: 'close', type: 'close', name: 'Cierre', t: 16,
    notes: 'Tres minutos. El mundo no se detuvo, y nuestra exposición tampoco. EXPIA la mantiene en el radar. Hagamos de nuestra organización el ejemplo.',
    a: 'En tres minutos el mundo no se detuvo.',
    b: 'Nuestra exposición tampoco.',
    c: 'EXPIA la mantiene en el radar.',
    ask: 'Hagamos de nuestra organización <em>el ejemplo</em>.',
  },
];

SX.sources = [
  'IBM · Cost of a Data Breach 2026',
  'Mandiant · M-Trends 2026',
  'Sophos · ransomware en servicios financieros 2026',
  'FBI · FLASH-20261113-001 (ARTEX)',
  'CrowdStrike · nov 2026',
  'Prensa 2026 (Reuters, Euronews, Washington Post, Portafolio, Infobae, SecurityWeek)',
];
