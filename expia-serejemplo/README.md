# EXPIA · En el radar — presentación de 5 minutos

Abrir `expia-serejemplo/index.html` en Google Chrome (no requiere servidor ni conexión).
Es independiente de `expia/` (la experiencia completa de 39 escenas) y de la raíz del repositorio.

## La idea
Una presentación que **es un reloj**: al iniciar, arriba a la derecha corre un cronómetro de 5:00.
Todo sucede sobre **un radar persistente**: primero detecta los incidentes de 2026 en la banca,
después se llena de ruido, el ruido converge en EXPIA (sus fuentes, sus agentes y sus módulos) y al final aparece la ruta hasta el core.

## Música
Música de suspenso estilo tráiler, **generada en vivo por el navegador** (Web Audio): no hay archivos de audio ni licencias, y funciona sin conexión.
- **El problema (01–06): suspenso.** Al pulsar *Iniciar*: dron grave, latido, tic-tac de reloj y golpes con el título; impacto al entrar al radar de la banca y luego un fondo bajo para hablar encima.
- **La solución (07–11): calma.** El reloj se apaga y entra una progresión cálida en modo mayor con un arpegio suave.
- **Cierre: la organización, a salvo.** Una subida luminosa y un gran acorde mayor justo con "Hagamos de nuestra organización el ejemplo".

`M` o el botón *Sonido* (arriba a la derecha) silencia o activa la música.

## Audiencia y enfoque
Pensada para **vicepresidentes**: sin términos técnicos y con foco en la **banca y el core bancario**.
Habla de clientes, dinero, confianza y **exposición** de la organización. EXPIA no prioriza ni decide: muestra y consolida; las decisiones las toma el equipo.

## Las 12 escenas (300 s)
El problema (≈ 2:06) y la solución con lo que ya hicimos y lo que sigue (≈ 2:54).

| # | Escena | s | Mensaje |
|---|---|---|---|
| 01 | Cinco minutos | 16 | Tenemos 5 minutos. Un atacante necesita menos. |
| 02 | La banca, en la mira | 30 | JPMorgan, BBVA y Nu, banca de Corea, TruStage… La puerta estaba abierta. |
| 03 | Lo que cuesta | 17 | USD 6,29 M por incidente de seguridad en una entidad financiera. |
| 04 | El laberinto | 23 | Un atacante ve la superficie de exposición como un laberinto que cambia: prueba cada entrada hasta llegar al core. |
| 05 | El atacante ya automatizó | 20 | Un orquestador de IA y sus agentes: +200 organizaciones, 14 países, 11 días. |
| 06 | Vista aislada | 20 | Vemos el contexto de la organización de forma aislada. |
| 07 | Qué es EXPIA | 30 | El orquestador de ciberseguridad de la organización, conectado a 6 fuentes. Excelencia es ver nuestra exposición antes que el atacante. |
| 08 | Agentes y módulos | 27 | ARGUS, AEGIS, AGORA y módulos de consulta de CVE y aplicaciones. |
| 09 | Lo que ya hicimos | 37 | Regulatorio de vulnerabilidades, excepciones, controles sin aplicar, exposición del componente. |
| 10 | El camino al core | 30 | Primero, señales de muchas fuentes se filtran, normalizan y organizan (solo puntos, sin radar de fondo); de ahí nace el grafo de ataque. Ve · Explica · Consolida. |
| 11 | Lo que sigue | 27 | Hoy probado → reglas y controles → disponibilización para inteligencia y defensa. |
| 12 | Cierre | 23 | EXPIA la mantiene en el radar. Hagamos de nuestra organización el ejemplo. |

> **Ocultas temporalmente:** 03 Lo que cuesta, 05 El atacante ya automatizó, 06 Vista aislada, 08 Agentes y módulos, 09 Lo que ya hicimos, 10 El camino al core y 11 Lo que sigue.
> Siguen en `js/data.js` con `hidden: true`; borra esa marca para que vuelvan.

## Controles
- `→` / espacio / scroll: avanzar · `←`: retroceder · `F`: pantalla completa · `M`: música
- `N`: mostrar el guion de la escena (notas del presentador)
- `A`: modo automático (cada escena dura su tiempo asignado; total 5:00)
- En la escena 10, avanzar durante la normalización adelanta el grafo
- `R`: reiniciar el reloj · `#N` en la URL salta a la escena N
- La barra inferior muestra el presupuesto de tiempo de cada escena y se llena mientras hablas.

## Estructura
- `js/data.js` — **todo el texto**, cifras, tiempos y guion (editar solo aquí)
- `js/radar.js` — el radar (lienzo): barrido, incidentes, ruido, agentes y ruta
- `js/sound.js` — música de suspenso (Web Audio)
- `js/maze.js` — el laberinto del atacante (escena 04)
- `js/pipe.js` — de muchas fuentes a un solo grafo (primera fase de la escena 10)
- `js/app.js` — escenas, reloj, contadores y navegación
- `css/styles.css` — identidad visual de EXPIA
- `GUION.md` — guion completo y fuentes

Las cifras globales vienen de fuentes públicas de 2026 (ver `GUION.md`). La ruta de exposición,
y las cifras de la organización son ilustrativas.
