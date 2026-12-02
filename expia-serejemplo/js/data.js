/* ==========================================================================
   EXPIA · SER EJEMPLO — TEXTOS, DATOS Y GUION
   Audiencia: vicepresidentes. Lenguaje de negocio, sin tecnicismos.
   Foco: la exposición de la organización (la banca y el core bancario).

   Todo el texto visible está aquí. Para cambiar un mensaje, edita solo
   este archivo. `t` = segundos asignados a la escena en modo automático
   (la suma es 300). `notes` = lo que dice quien presenta.
   `hidden: true` oculta una escena de forma temporal sin borrarla: quita esa
   línea para que vuelva a aparecer.
   ========================================================================== */
window.SX = window.SX || {};

SX.total = 300;

SX.scenes = [
  {
    id: 'hook', type: 'hook', name: 'Cinco minutos', t: 16,
    notes: 'Tenemos cinco minutos. Un atacante necesita menos.',
  },
  {
    id: 'world', type: 'world', name: 'La banca, en la mira', t: 30,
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
    id: 'money', type: 'stat', name: 'Lo que cuesta', t: 17, hidden: true,
    notes: 'Y dejar esa puerta abierta cuesta: más de seis millones de dólares por cada incidente de seguridad en una entidad financiera.',
    k: 'Sector financiero · 2026',
    prefix: 'USD', value: 6.29, dec: 2, unit: 'M',
    big: 'cuesta en promedio un incidente de seguridad en una entidad financiera.',
    sub: 'Solo el sector salud cuesta más. Y por liberar sus sistemas, a la banca le piden <b>USD 3 M</b>: más que a cualquier otra industria.',
    src: 'IBM Cost of a Data Breach 2026 · Sophos 2026',
    tone: 'orange',
  },
  {
    id: 'maze', type: 'maze', name: 'El laberinto', t: 23,
    notes: 'Así nos ve un atacante: nuestra superficie de exposición es un laberinto. Prueba cada entrada, el portal web, la VPN, el correo, un proveedor, hasta encontrar el camino al core. Y el laberinto cambia todos los días: cada cambio abre una puerta nueva.',
    k: 'Cómo nos ve un atacante',
    big: 'No ve muros. <b>Ve caminos.</b>',
    sub: 'Recorre nuestra superficie de exposición probando cada entrada hasta encontrar la que nadie está mirando.',
    line: 'Y el laberinto <b>cambia todos los días</b>.',
  },
  {
    id: 'ai', type: 'ai', name: 'El atacante ya automatizó', t: 20, hidden: true,
    notes: 'Y ya automatizaron: un orquestador de IA dirigió a sus agentes contra más de doscientas organizaciones en once días. Ellos usan agentes. ¿Y nosotros?',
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
    id: 'noise', type: 'noise', name: 'Vista aislada', t: 20, hidden: true,
    notes: 'Nosotros vemos la organización por partes: vulnerabilidades en una herramienta, controles en otra, excepciones en otra. Nadie ve la exposición completa.',
    counts: [
      { n: 12, l: 'herramientas que no conversan' },
      { n: 8,  l: 'fuentes de exposición' },
      { n: 0,  l: 'vista consolidada' },
    ],
    big: 'Vemos el contexto de la organización <em>de forma aislada</em>.',
    line: 'Cada herramienta muestra su pedazo. Nadie ve <b>toda nuestra exposición</b>.',
  },
  {
    id: 'what', type: 'hubSources', name: 'Qué es EXPIA', t: 30,
    notes: 'Por eso estamos construyendo EXPIA: el orquestador de ciberseguridad de la organización. Porque excelencia es ver nuestra exposición antes que el atacante. No reemplaza lo que tenemos: lo conecta. Vulnerabilidades, controles CIS, excepciones, activos… y pronto el firewall y GRC.',
    k: 'La solución',
    title: 'EXPIA',
    big: 'El <em>orquestador de ciberseguridad</em> de la organización.',
    excel: '<b>Excelencia</b> es ver nuestra exposición antes que el atacante.',
    line: 'No reemplaza lo que tenemos. <b>Lo conecta.</b>',
    sources: [
      { l: 'Vulnerabilidades',   s: 'Qué está débil',              c: 'orange' },
      { l: 'Controles CIS',      s: 'Qué tan protegidos estamos',  c: 'green' },
      { l: 'Excepciones',        s: 'Qué riesgos aceptamos',       c: 'yellow' },
      { l: 'Firewall',           s: 'Próximamente · puertas abiertas', c: 'red', soon: true },
      { l: 'GRC',                s: 'Próximamente · gestión del riesgo', c: 'violet', soon: true },
      { l: 'Activos',            s: 'Qué tenemos y qué es crítico', c: 'ink' },
      { l: 'Identidades',        s: 'Quién tiene acceso',          c: 'violet' },
      { l: 'Amenazas',           s: 'Qué se ataca en el mundo',    c: 'red' },
    ],
  },
  {
    id: 'agents', type: 'hubAgents', name: 'Agentes y módulos', t: 27,
    notes: 'Funciona como un director de orquesta: reparte cada pregunta entre tres agentes, ARGUS para vulnerabilidades, AEGIS para controles y excepciones, AGORA para la postura, y módulos de consulta de fallas y aplicaciones. Y une las respuestas.',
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
    id: 'done', type: 'done', name: 'Lo que ya hicimos', t: 37, hidden: true,
    notes: 'Y no es una idea: ya lo pusimos a prueba. Evaluamos el regulatorio de vulnerabilidades de un activo. Revisamos si las excepciones que piden los administradores tienen una justificación válida. Encontramos controles que no están exceptuados y aun así no se aplican. Y cruzamos vulnerabilidades con controles para saber qué tan expuesto está realmente ese componente.',
    k: 'Lo que ya hicimos',
    big: 'No es una idea. <em>Ya lo pusimos a prueba.</em>',
    items: [
      { l: 'Regulatorio de vulnerabilidades', s: 'Evaluamos el cumplimiento regulatorio de vulnerabilidades de un activo.', c: 'orange' },
      { l: 'Excepciones bajo la lupa',        s: 'Revisamos si la justificación de cada control exceptuado por los administradores es válida.', c: 'yellow' },
      { l: 'Controles que no se aplican',     s: 'Detectamos controles de la línea base que no están exceptuados y aun así no se cumplen.', c: 'green' },
      { l: 'Exposición real del componente',  s: 'Cruzamos vulnerabilidades y controles para saber qué tan expuesto está.', c: 'cyan' },
    ],
    line: 'Lo que antes se revisaba por separado, <b>ahora se cruza</b>.',
  },
  {
    id: 'expia', type: 'expia', name: 'El camino al core', t: 30, hidden: true,
    notes: 'Todo entra a EXPIA, de muchas fuentes y en muchos formatos. Lo filtramos, lo normalizamos, lo emparejamos con cada activo, lo relacionamos y lo fusionamos. Y de ahí nace un solo grafo: el camino que un atacante recorrería hasta el core y nuestros clientes. Ya trazamos rutas así en dominios no productivos expuestos a Internet. Las decisiones las tomamos nosotros.',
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
    proof: 'Ya trazamos rutas de ataque reales en dominios no productivos expuestos a Internet',
    note: 'Ruta al core ilustrativa',
  },
  {
    id: 'next', type: 'next', name: 'Lo que sigue', t: 27, hidden: true,
    notes: 'Lo que sigue: incorporar las reglas y los controles de la organización para ver la superficie de exposición completa. Y después, disponibilizar EXPIA para las áreas de inteligencia y defensa.',
    k: 'Lo que sigue',
    big: 'De un activo a <em>toda la organización</em>.',
    steps: [
      { when: 'Hoy',      l: 'Probado',          s: 'Vulnerabilidades · línea base · excepciones · rutas de ataque', state: 'done' },
      { when: 'Próximo',  l: 'Reglas y controles', s: 'Más capacidad de análisis sobre la superficie de exposición', state: 'next' },
      { when: 'Después',  l: 'Disponibilización', s: 'EXPIA al servicio de las áreas de inteligencia y defensa', state: 'later' },
    ],
  },
  {
    id: 'close', type: 'close', name: 'Cierre', t: 23,
    notes: 'Cinco minutos. El mundo no se detuvo, y nuestra exposición tampoco. EXPIA la mantiene en el radar. Hagamos de nuestra organización el ejemplo.',
    a: 'En cinco minutos el mundo no se detuvo.',
    b: 'Nuestra exposición tampoco.',
    c: 'EXPIA la mantiene en el radar.',
    ask: 'Hagamos de nuestra organización <em>el ejemplo</em>.',
  },
];

SX.sources = [
  'IBM · Cost of a Data Breach 2026',
  'Sophos · ransomware en servicios financieros 2026',
  'CrowdStrike · nov 2026',
  'Prensa 2026 (Reuters, Euronews, Washington Post, Portafolio, Infobae, SecurityWeek)',
];
