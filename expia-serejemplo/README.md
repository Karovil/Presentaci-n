# EXPIA · En el radar — presentación de 3 minutos

Abrir `expia-serejemplo/index.html` en Google Chrome (no requiere servidor ni conexión).
Es independiente de `expia/` (la experiencia completa de 39 escenas) y de la raíz del repositorio.

## La idea
Una presentación que **es un reloj**: al iniciar, arriba a la derecha corre un cronómetro de 3:00.
Todo sucede sobre **un radar persistente**: primero detecta los incidentes de 2026 en la banca,
después se llena de ruido, el ruido converge en EXPIA (sus fuentes, sus agentes y sus módulos) y al final aparece la ruta hasta el core.

## Música
Música de suspenso estilo tráiler, **generada en vivo por el navegador** (Web Audio): no hay archivos de audio ni licencias, y funciona sin conexión.
- **El problema (01–06): suspenso.** Al pulsar *Iniciar*: dron grave, latido, tic-tac de reloj y golpes con el título; impacto al entrar al radar de la banca y luego un fondo bajo para hablar encima.
- **La solución (07–09): calma.** El reloj se apaga y entra una progresión cálida en modo mayor con un arpegio suave.
- **Cierre: la organización, a salvo.** Una subida luminosa y un gran acorde mayor justo con "Hagamos de nuestra organización el ejemplo".

`M` o el botón *Sonido* (arriba a la derecha) silencia o activa la música.

## Audiencia y enfoque
Pensada para **vicepresidentes**: sin términos técnicos y con foco en la **banca y el core bancario**.
Habla de clientes, dinero, confianza y **exposición** de la organización. EXPIA no prioriza ni decide: muestra y consolida; las decisiones las toma el equipo.

## Las 10 escenas (180 s)
| # | Escena | s | Mensaje |
|---|---|---|---|
| 01 | Tres minutos | 10 | Tenemos 3 minutos. Un atacante necesita menos. |
| 02 | La banca, en la mira | 22 | JPMorgan, BBVA y Nu, banca de Corea, TruStage… La puerta estaba abierta. |
| 03 | Lo que cuesta | 14 | USD 6,29 M por incidente de seguridad en una entidad financiera; USD 3 M de rescate. |
| 04 | La carrera | 18 | Atacan 7 días antes de la solución. ARTEX: usada desde agosto, alerta del FBI en noviembre. La solución llega después del ataque. |
| 05 | El atacante ya automatizó | 16 | Un orquestador de IA y sus agentes: +200 organizaciones, 14 países, 11 días (CrowdStrike). ¿Y nosotros? |
| 06 | Vista aislada | 14 | Vemos el contexto de la organización de forma aislada. Nadie ve toda nuestra exposición. |
| 07 | **Qué es EXPIA** | 24 | El primer orquestador de agentes de ciberseguridad. Se conecta a 8 fuentes. |
| 08 | **Agentes y módulos** | 24 | Tres agentes (ARGUS, AEGIS, AGORA) y módulos de consulta de CVE y de aplicaciones. |
| 09 | **El camino al core** | 22 | Ve · Explica · Consolida. Las decisiones las tomamos nosotros. |
| 10 | Cierre | 16 | EXPIA la mantiene en el radar. **Hagamos de nuestra organización el ejemplo.** |

## Controles
- `→` / espacio / scroll: avanzar · `←`: retroceder · `F`: pantalla completa · `M`: música
- `N`: mostrar el guion de la escena (notas del presentador)
- `A`: modo automático (cada escena dura su tiempo asignado; total 3:00)
- `R`: reiniciar el reloj · `#N` en la URL salta a la escena N
- La barra inferior muestra el presupuesto de tiempo de cada escena y se llena mientras hablas.

## Estructura
- `js/data.js` — **todo el texto**, cifras, tiempos y guion (editar solo aquí)
- `js/radar.js` — el radar (lienzo): barrido, incidentes, ruido, agentes y ruta
- `js/sound.js` — música de suspenso (Web Audio)
- `js/app.js` — escenas, reloj, contadores y navegación
- `css/styles.css` — identidad visual de EXPIA
- `GUION.md` — guion completo y fuentes

Las cifras globales vienen de fuentes públicas de 2026 (ver `GUION.md`). La ruta de exposición,
y las cifras de la organización son ilustrativas.
