# Guion · EXPIA en el radar (≤ 5:00)

**Audiencia:** vicepresidentes. Lenguaje de negocio, sin tecnicismos.
**Estructura:** el mundo y la banca (≈ 2:06) → **EXPIA, la solución** (≈ 2:54): qué es, cómo orquesta agentes, lo que ya hicimos y lo que sigue.

## Qué decir de EXPIA (en simple)
- **Qué es:** el primer orquestador de agentes de ciberseguridad de la organización.
- **A qué se conecta:** vulnerabilidades, evaluación de controles CIS, excepciones a líneas base, firewall, GRC, activos, identidades e inteligencia de amenazas. No reemplaza nada: lo conecta.
- **Cómo funciona:** como un director de orquesta. Reparte cada pregunta entre tres agentes especialistas (ARGUS, AEGIS, AGORA) y módulos de consulta (CVE y aplicaciones), y une sus respuestas.
- **Qué entrega:** la superficie de exposición completa: el camino que un atacante recorrería hasta el core, explicado y consolidado en un solo mapa. No prioriza ni decide: las decisiones las tomamos nosotros.

**01 · Cinco minutos (0:00)**
Tenemos cinco minutos. Un atacante necesita menos.

**02 · La banca, en la mira (0:16)**
Este es el radar de 2026 para la banca: JPMorgan, Visa y Mastercard en noviembre; BBVA y Nu aquí en Colombia; dieciséis entidades en Corea atacadas con inteligencia artificial. Un mismo patrón: la puerta estaba abierta.

**03 · Lo que cuesta (0:46)**
Y dejar esa puerta abierta cuesta: más de seis millones de dólares por cada incidente de seguridad en una entidad financiera.

**04 · La carrera (1:03)**
Es una carrera: los atacantes usan una falla una semana antes de que exista la solución. Con ARTEX, una herramienta de ataque con IA, la alerta del FBI llegó tres meses tarde. La solución llega después del ataque.

**05 · El atacante ya automatizó (1:26)**
Y ya automatizaron: un orquestador de IA dirigió a sus agentes contra más de doscientas organizaciones en once días. Ellos usan agentes. ¿Y nosotros?

**06 · Vista aislada (1:46)**
Nosotros vemos la organización por partes: vulnerabilidades en una herramienta, controles en otra, excepciones en otra. Nadie ve la exposición completa.

**07 · Qué es EXPIA (2:06)**
Por eso estamos construyendo EXPIA: el primer orquestador de agentes de ciberseguridad de la organización. No reemplaza lo que tenemos: lo conecta. Vulnerabilidades, controles CIS, excepciones, activos… y pronto el firewall y GRC.

**08 · Agentes y módulos (2:36)**
Funciona como un director de orquesta: reparte cada pregunta entre tres agentes, ARGUS para vulnerabilidades, AEGIS para controles y excepciones, AGORA para la postura, y módulos de consulta de fallas y aplicaciones. Y une las respuestas.

**09 · Lo que ya hicimos (3:03)**
Y no es una idea: ya lo pusimos a prueba. Evaluamos el regulatorio de vulnerabilidades de un activo. Revisamos si las excepciones que piden los administradores tienen una justificación válida. Encontramos controles que no están exceptuados y aun así no se aplican. Y cruzamos vulnerabilidades con controles para saber qué tan expuesto está realmente ese componente.

**10 · El camino al core (3:40)**
Y trazamos rutas de ataque: ya lo hicimos en dominios no productivos expuestos a Internet. Esa es la visión: ver el camino que un atacante recorrería hasta el core y nuestros clientes, explicado y consolidado en un solo mapa. Las decisiones las tomamos nosotros.

**11 · Lo que sigue (4:10)**
Lo que sigue: conectarnos al firewall y a GRC para ver la superficie de exposición completa. Y después, ponerlo a disposición de las áreas de inteligencia y defensa.

**12 · Cierre (4:37)**
Cinco minutos. El mundo no se detuvo, y nuestra exposición tampoco. EXPIA la mantiene en el radar. Hagamos de nuestra organización el ejemplo.

---

## Preguntas probables del jurado (respuestas cortas)
- **¿Está en producción?** Está en construcción. Ya lo probamos con ejercicios reales: regulatorio de vulnerabilidades, excepciones, controles y rutas de ataque en dominios no productivos.
- **¿Dónde corre? ¿Los datos salen de la organización?** *(Solo si preguntan)* Hoy algunos agentes corren en un ambiente local controlado; el siguiente paso es llevarlos a la plataforma.
- **¿En qué se diferencia de una herramienta comercial?** No reemplaza herramientas: las conecta y cruza su información con el contexto de la organización.
- **¿Qué pasa si la IA se equivoca?** EXPIA explica con evidencia y no ejecuta cambios. Las decisiones las toma el equipo.
- **¿Por qué no prioriza?** Priorizar es tarea de Riesgos. EXPIA les entrega la superficie de exposición consolidada.
- **¿Qué sigue?** Conectar el firewall y GRC, y ponerlo a disposición de las áreas de inteligencia y defensa.

## Fuentes (2026)
- **Incidentes en banca**
  - JPMorgan, Visa y Mastercard: datos de unos 16.000 clientes publicados a través de proveedores, nov. [Euronews](https://euronews.com/2026/11/20/hackers-leak-stolen-data-on-16000-visa-mastercard-and-jpmorgan-customers) · [Washington Post](https://www.washingtonpost.com/nation/2026/11/19/cyberattack-may-have-exposed-chase-bank-mastercard-customer-data/)
  - BBVA y Nu Colombia: datos de clientes expuestos por un proveedor de cobranza, mar. [Portafolio](https://www.portafolio.co/economia/ciberataque-a-proveedor-externo-habria-expuesto-datos-de-clientes-de-bbva-y-nu-colombia-490994) · [Infobae](https://www.infobae.com/colombia/2026/03/24/revelaron-presunta-filtracion-de-mas-de-1000-datos-de-clientes-de-reconocido-banco-en-colombia/)
  - River Bank & Trust, ransomware, jun. [SecurityWeek](https://www.securityweek.com/river-bank-says-hackers-deleted-data-stolen-in-ransomware-attack/)
  - TruStage y los dos bancos de EE. UU. atacados vía proveedor. [UpGuard](https://www.upguard.com/blog/biggest-data-breaches-financial-services) · [PKWARE](https://www.pkware.com/blog/2026-data-breaches)
  - Banca de Corea del Sur y KelpDAO. [Integrity360](https://insights.integrity360.com/the-biggest-cyber-attacks-of-2026-so-far-key-lessons-for-businesses)
- **Costo en el sector financiero, USD 6,29 M (IBM 2026)** y **mediana de rescate de USD 3 M (Sophos 2026)**. [CybelAngel](https://cybelangel.com/blog/financial-services-cybersecurity-the-ultimate-guide/) · [Invenio IT](https://invenioit.com/continuity/ransomware-attacks-finance/)
- **Explotación 7 días antes del parche (Mandiant M-Trends 2026).** [VulnCheck](https://www.vulncheck.com/blog/state-of-exploitation-1h-2026)
- **1 de cada 4 incidentes de seguridad usa IA (IBM 2026).** [Help Net Security](https://www.helpnetsecurity.com/2026/07/30/ibm-cost-of-a-data-breach-2026/)
- **ARTEX: herramienta de ataque con IA usada desde al menos agosto de 2026; aviso del FBI FLASH-20261113-001 (13 nov).** ARTEX no es una vulnerabilidad: aprovecha debilidades ya conocidas (contraseñas, claves sin rotar). [SafeBreach](https://www.safebreach.com/blog/artex-ai-attack-framework-fbi-flash-alert-20261113-001-safebreach-coverage/) · [SOCRadar](https://socradar.io/blog/artex-ai-pentest-tool-what-security-teams-need-to-know/)
- **Orquestador de IA y agentes: +200 organizaciones en al menos 14 países en 11 días, desde el 17 de octubre (CrowdStrike, campaña Vapor Panda con ARTEX).** [Help Net Security](https://www.helpnetsecurity.com/2026/11/03/ai-powered-cyberattacks-artex-cyberstrikeai/) · [Phoenix Security](https://phoenix.security/artex-agentic-offensive-frameworks-machine-speed-intrusions/)

**Antes de presentar, verifica en los informes originales.** Varias cifras llegan por medios y blogs de proveedores.
- JPMorgan, Visa y Mastercard: las empresas dicen que no se expusieron datos de pago y la autenticidad no se ha verificado de forma independiente.
- Detalles de TruStage y de los dos bancos de EE. UU.: vienen de recopilaciones y no los pude contrastar con reportajes originales.
- No se incluyeron las caídas de Chase (16 nov) ni de Bancolombia (feb) porque fueron fallas técnicas, no ataques.

Los datos de la organización (herramientas, fuentes, ruta al core) son ilustrativos.
