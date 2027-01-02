---
name: youtube-pro-editor
description: >-
  Flujo modular de ultra-alta retención y agnóstico de nicho para crear, renderizar y guardar videos de YouTube a costo $0 con Google Antigravity (Orchestrator), Remotion y GitHub Actions. Aplica regla visual 75/25 (mostrar > leer), prioridad de video B-roll real, memes en video con audio viral y fotos meme de gatos/perros (Pinterest) con sombreado negro en bordes y entrada deslizada hacia arriba, personajes vectoriales 2D, fondos creativos con textura viva, tipografías no quemadas, voz TTS automática y música sin copyright.
---

# YouTube Pro Editor (Antigravity + Remotion + GitHub Actions $0)

Usa esta skill para cualquier formato o nicho de YouTube (ensayos, parábolas/relatos, documentales, tecnología, cultura de internet, 16:9 o Shorts 9:16). Es **100% agnóstica de nicho** y está diseñada para operar en piloto automático con el **Antigravity Orchestrator** y renderizado gratuito en **GitHub Actions**.

## 1. Flujo automatizado en 6 fases (costo $0)

1. **Brief de proyecto (`src/data/project-brief.json`):** Define `episodeId`, `channel` (`parabolas_modernas` o `experimentos_mentales`), formato (`16:9` o `9:16`), tono (`narrativo`, `documental`, `satirico`, `reflexivo`), paleta de 3 colores, `backgroundTheme`, `fontPairing`, `allowMemes` (`true`/`false`), `useVectorCharacters` (`true`/`false`), voz TTS y `musicMood`.
2. **Generación automática de voz + timestamps (Audio-First):** Escribe el guion estructurado en `src/data/script.txt` (con pausas reales como `[pause:0.5s]`) y ejecuta el pipeline de TTS de la sección 2 para generar `public/audio/voiceover.mp3` y `src/data/transcript.json` antes de calcular la duración de las escenas.
3. **Guion técnico Visual-First (`src/data/storyboard.json`):** Convierte `transcript.json` en bloques visuales con **regla 75/25** (mínimo 75% del metraje mostrando acción/video/animación/memes reales; máximo 25% pantallas de texto o cifras). Para un video de 10 min: **220 a 280 bloques visuales** en **40 a 50 escenas modulares** (12–15 s cada una):
   * **Videos de fondo / B-roll real en movimiento:** `3.5 a 5.0 s` (prioridad #1; siempre que tengas terminal/internet, usa video MP4 real y no fotos estáticas).
   * **Escenas vectoriales 2D con personajes articulados:** `3.0 a 4.5 s` (nueva acción cada ~1.2 s).
   * **Motion graphics visuales (gráficas, mapas, objetos en movimiento):** `1.2 a 2.5 s`.
   * **Memes en video real con audio viral o fotos meme de gatos/perros:** `0.8 a 2.2 s` en los remates (*punchlines*).
   * **Tipografía cinética pura (solo 1–4 palabras de alto impacto):** `1.0 a 1.8 s` y **nunca dos pantallas de solo texto seguidas**.
   * **Cero repetición:** nunca reutilices el mismo clip o imagen en un video corto ni en escenas cercanas de un video largo.
4. **Descarga automatizada de recursos locales (Antigravity ejecuta el CLI):** Corre los scripts de la sección 3 para poblar `public/broll/`, `public/music/`, `public/memes/` (MP4 con audio original y fotos meme en `public/memes/pets/`), `public/textures/` y `public/sfx/`, generando `src/data/assets-manifest.json`. Jamás inventes URLs remotas.
5. **Programación modular de alta densidad:** Divide videos largos en **módulos cortos de 12–15 segundos** (`src/scenes/Scene01_Hook.tsx` ... `Scene45_Cierre.tsx`). En modo Orchestrator, genera y verifica lotes de 3–4 escenas por iteración.
6. **Contact sheet de QA y envío a GitHub Actions:** Renderiza un **contact sheet de QA** (mosaico de frames clave) o capturas `npx remotion still <CompId> out/check_<frame>.png --frame=<N>` para confirmar que no haya texto cortado, memes recortados ni solapamientos. Cuando pase el checklist, haz commit **solo del código y los JSON** y empuja el tag `render/<episodeId>` para ejecutar `.github/workflows/render-video.yml` (que renderiza gratis en paralelo en GitHub Actions y sube el MP4 final a GitHub Releases).

### 1B. Canales activos

* **Canal A — "Brrumario" (`channel: "parabolas_modernas"`, `brandName: "Brrumario"`):**
  * **Marca unificada:** El nombre público del canal es siempre exactamente **`Brrumario`** en placas, intros/outros, créditos (`out/credits.txt`), Shorts y metadatos de YouTube (prohibido usar "Parábolas Modernas" como nombre visible del canal).
  * **Formato:** Relatos, fábulas y paradojas modernas con tensión narrativa y un giro final memorable (ver reglas cinematográficas obligatorias en la **Sección 5G**).
  * **Tono:** Reflexivo, cinematográfico, pausado en momentos clave (`allowMemes: false`).
  * **Estética:** Fondos atmosféricos nocturnos con profundidad por capas (`BrrumarioAtmosphere.tsx`: siluetas limpias, niebla viva, bokeh en primer plano, luz de rebote cálida vs. sombra azul fría — cero cuadrículas planas de ventanas amarillas), tipografía editorial con serif (*Fraunces* / *Newsreader*), música minimalista nocturna libre de Content ID con *ducking* suave y silencios dramáticos (`0.5 s – 1.5 s`), foley diegético realista (cero SFX de app/videojuego), B-roll 100% literal o primer plano animado y rigs detallados de personajes con ojos expresivos tipo Rick & Morty.
* **Canal B — "Experimentos Mentales" ("¿Qué pasaría si...?"):**
  * **Formato:** Escenarios hipotéticos fascinantes estructurados por fases temporales reales: **Minuto 1 → Hora 1 → Día 1 → Semana 1** (con escalada de consecuencias y remate final).
  * **Tono:** Curioso, ágil, ritmo alto y humor seco inteligente (`allowMemes: true`).
  * **Estética:** Fondos creativos (*blueprint*, *boiling paper*, *halftone* cómic), tipografías no cliché (*Bricolage Grotesque*, *Caveat*, *Plus Jakarta Sans*), memes orgánicos en video con silencio cómico, `pet_meme_popup` (sombreado negro en bordes entrando desde abajo con `spring` suave) y personajes 2D obligatorios en estilo **Hand-Inked Cartoon** (`src/components/HandInkedCharacter.tsx`, sección 5B).

---

## 2. Pipeline automático de voz (TTS natural + sincronización)

No pidas al usuario que copie el guion manualmente. Usa `scripts/generate-voice.mjs` (o `.py`) sobre `src/data/script.txt`:

* **Regla de naturalidad (CERO voz acelerada/robótica ni `--pitch`):** Mantén `rate` en **`+0%`** por defecto en `edge-tts`; **PROHIBIDO** usar `--pitch` (genera artefactos metálicos) o acelerar artificialmente la voz base. Agrupa el guion en **párrafos fluidos de 2–3 oraciones** (14–18 segmentos en un video de 5–6 min), evitando picar frase por frase para conservar entonación natural.
* **Voces recomendadas en español (más naturales, priorizando español mexicano varonil):**
  * `edge-tts` ($0): **`es-MX-JorgeNeural`** (voz principal varonil por defecto, natural y cálida) con redacción mexicana/LatAm cotidiana (*celular*, *terminal*, *meseros*, *efectivo*). Usa `es-MX-DaliaNeural` solo si el usuario solicita explícitamente voz femenina. Alternativas: `es-ES-AlvaroNeural`, `es-AR-TomasNeural`, `es-CO-GonzaloNeural`.
  * **Local offline (priorizar si están instalados):** **Kokoro TTS** o **Piper TTS** para mejor entonación sin depender de red.
  * **API de estudio (opcional):** Si existe `ELEVENLABS_API_KEY` en `.env` o GitHub Secrets, úsala por bloques para máxima naturalidad.
* **Pausas reales con FFmpeg (`[pause:Xs]`):** Usa `[pause:450ms]` **únicamente en cambios reales de idea o acto** (no cada oración), genera cada párrafo y une con **silencios reales** (`anullsrc`). Normaliza la voz como protagonista a **`-15 LUFS`** aplicando la cadena cálida de locución: `highpass=f=70,lowshelf=g=2.0:f=180,acompressor=threshold=-19dB:ratio=2:attack=20:release=200,loudnorm=I=-15:TP=-1.5:LRA=11`.
* **Ritmo vocal dinámico (sin voz monótona ni `--pitch`):** En `src/data/script.txt` usa etiquetas de ritmo solo por velocidad: `[pace:fast]...[/pace]` (`+5%`) para secuencias caóticas y `[pace:tense]...[/pace]` (`-3%`, **sin modificar pitch**) para suspenso. Mantén el texto base en `+0%`.
* **J-Cuts de audio (0.3 s):** Adelanta el SFX o ambiente de la escena siguiente ~`9 frames` (`0.3 s`) antes del corte visual en separadores de fase o impactos clave para una transición cinematográfica.
* **Alineación palabra por palabra real:** Ejecuta Whisper CLI o `@remotion/whisper-webgpu` sobre `public/audio/voiceover.mp3` (o acumula el offset real de cada segmento + pausa desde `edge-tts`) para escribir `src/data/transcript.json`. **No** repartas tiempos a ojo sobre frases largas.

---

## 3. Pipeline local de videos B-roll, memes con audio viral, música y SFX

Antigravity debe descargar recursos reales por CLI en `public/` en lugar de rellenar con pantallas de texto.

### A. Videos de fondo / B-roll real (Pexels / Pixabay API + `yt-dlp`)

* `scripts/fetch-broll.mjs` lee `PEXELS_API_KEY` / `PIXABAY_API_KEY` (de `.env` o GitHub Secrets), descarga clips MP4 únicos en la orientación correcta (`landscape` 16:9 o `portrait` 9:16) a `public/broll/<id>.mp4` y normaliza con FFmpeg a 30 fps sin audio (`-r 30 -an`).
* Para clips de archivo, dominio público o referencias puntuales:

  ```bash
  yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]" \
    --download-sections "*00:01:12-00:01:18" \
    --force-keyframes-at-cuts \
    -o "public/broll/clip_archivo.mp4" "<URL>"
  ```
* **Filtro estricto de B-roll — Coherencia literal y verificación visual obligatoria (CERO stock fuera de contexto):**
  * **PROHIBIDO** buscar B-roll por palabras clave genéricas sueltas que devuelvan contenido absurdo o anacrónico (ej. soldadura eléctrica para un carpintero antiguo, peces de arrecife para un puerto nocturno, clips diurnos en escenas de noche).
  * Cada clip `broll_video` debe coincidir **literalmente** con la **época**, la **iluminación nocturna** y el **objeto exacto** de la oración en `transcript.json`; **PROHIBIDO** usar B-roll genérico de relleno (*stock filler*).
  * Tras descargar los clips en `public/broll/`, verifica visualmente al menos **1 frame de cada clip** (mosaico de revisión con FFmpeg/PIL + Tabla 3 de `preview-qa.html`) para confirmar coherencia total.
  * **Regla de descarte inmediato:** si no existe un clip 100% coherente con época, luz y objeto, **NO uses B-roll**; resuelve ese corte con un **primer plano animado (`narrative_animation` `closeup`/`macro`)** o un `motion_graphic_visual` hecho a medida.

### B. Memes reales en video, fotos de gatos/perros (Pinterest) y audios virales

* **Memes en video (con su audio original):** Descarga clips reales de memes o reacciones usando `yt-dlp --download-sections` o APIs de Tenor/Giphy hacia `public/memes/` e indéxalos en `src/data/memes-library.json` por intención (`incredulidad`, `giro_inesperado`, `ironia`, `exageracion`, `victoria`, `error`).
* **Fotos meme de gatos y perros (Pinterest):** Mantén una subcarpeta `public/memes/pets/` alimentada por script/CLI desde búsquedas de Pinterest (`cat meme reaction`, `funny dog staring meme`, `confused cat meme`) y etiquetada por emoción en `src/data/memes-library.json` (`mirada_juzgadora`, `confusion`, `panico`, `indiferencia`, `orgullo`).
* **Audios virales y SFX:** Descarga sonidos reconocibles y efectos táctiles (Freesound CC0 y carpetas curadas en `public/sfx/`: `whoosh/`, `pop/`, `tick/`, `snap/`, `riser/`, `impact/`, `paper_tear/`, `viral_sfx/`). Para sincronizar cortes al ritmo musical, genera `src/data/beats.json` con `librosa` o FFmpeg.

### C. Música de fondo 100% libre de Content ID (royalty-free / CC0)

* **PROHIBIDO usar OST de videojuegos o películas** (nada de *Undertale*, *Minecraft*, *Poppy Playtime*, *Nintendo/Yoshi*, *FNAF*, *DOOM*, *Club Penguin*, *Bully*, *PvZ*, *Seinfeld*, *Better Call Saul*, *Halloween*, *The Caretaker*). `validate-storyboard.mjs` bloquea automáticamente cualquier pista riesgosa.
* Usa exclusivamente **YouTube Audio Library**, **NCS (con crédito)**, **Dominio Público clásico** (Grieg, Mozart, Satie, Chopin) o **CC0/CC-BY verificados** (`scripts/fetch-music.mjs` o pistas de riesgo **Bajo** en `Recursos/Canciones/CATALOGO.md`), guardando atribución exacta en `out/credits.txt`.
* **Mezcla y *ducking*:** Con voz activa, música en `0.09 - 0.15` (`-18` a `-22 dB`). En pausas dramáticas sube a `0.32 - 0.42`. Durante un meme en video con audio propio, silencia la música a `0` (`volume: 0`) y vuelve con *hard cut*. Cambia de pista cada **60–90 segundos**.

---

## 4. Regla 75/25 (Mostrar > Leer) y rotación *Mixed Media*

### Reglas anti-saturación de texto y balance visual

* **Balance visual obligatorio (30/30/30 — cero abuso de B-roll):** En videos largos 16:9 distribuye el metraje aproximadamente en **~30–35% Motion Graphics en código** (gráficas, contadores, nodos, split-screen), **~30–35% Personajes Hand-Inked Cartoon + Props de mundo real** (`PhoneNotification`, `BreakingNews`, `ViralSocialPost`, `EditorialCutout`) y **~30–35% B-roll real máximo**. **PROHIBIDO poner 3 o más clips `broll_video` seguidos** sin intercalar un motion graphic, prop de mundo real o escena vectorial. El B-roll nunca se usa como relleno genérico: debe estar anclado a la frase exacta del guion y, si no existe un clip fiel al concepto, construye un gráfico animado o escena Hand-Inked en su lugar.
* **Mínimo 75% visual / máximo 25% texto:** Prioriza siempre mostrar la acción (motion graphics, escena vectorial 2D con personajes, B-roll real o meme real) antes que escribir la frase en gigante.
* **Subtítulos quemados DESACTIVADOS por defecto en videos largos 16:9:** Configura `enableSubtitles: false` en `project-brief.json`. `src/data/transcript.json` y `src/data/subtitles.vtt` se siguen generando para sincronizar cortes/SFX y para subir CC opcionales a YouTube. Si un episodio puntual activa `enableSubtitles: true` (ej. Shorts 9:16), úsalos solo en momentos clave (`showSubtitles: true`), sin cajas negras y nunca durante `meme_cutaway` ni `kinetic_type`.
* **Cero duplicación subtítulo + titular:** El texto en pantalla solo sirve para **1 cifra o 1–4 palabras clave** que refuercen el golpe visual.
* **Nunca dos pantallas de solo texto seguidas:** Después de un bloque de tipografía cinética, el siguiente corte debe ser obligatoriamente `broll_video`, `vector_character_scene`, `meme_cutaway`, `pet_meme_popup` o `motion_graphic_visual`.

### Catálogo de planos (rotación obligatoria)

1. **`broll_video` (3.5–5.0 s):** `<OffthreadVideo>` real en movimiento a pantalla completa con micro-zoom lento (`1.00 -> 1.07`) y opcionalmente un acento dibujado (flecha, círculo o dato corto). **Coherencia obligatoria:** debe mostrar literalmente lo que dice la narración en ese instante (nunca relleno genérico); si no hay un clip fiel y verificado visualmente, usa `motion_graphic_visual` o `vector_character_scene`.
2. **`vector_character_scene` (3.0–4.5 s):** Escena vectorial 2D en SVG/Canvas con **personajes u objetos articulados (*2D rigging*)** actuando el suceso en tiempo real siguiendo el estándar **"Cómic Indie con Tinta Expresiva (Hand-Inked Cartoon)"** de la sección 5B (brazos, expresiones, *boiling line* 8 fps, *cel-shading* plano de 2 tonos y pivotes reales; nunca *stickmen*, círculos flotantes ni poses estáticas).
3. **`motion_graphic_visual` (1.2–2.5 s):** Gráficas animadas, curvas que se dibujan en vivo, mapas, diagramas con nodos en movimiento o *split-screen* visual (más gráficos/objetos que texto).
4. **`meme_cutaway` (0.8–2.2 s):** Clip real de meme en video (con su audio viral si aplica) entrando en el remate (*punchline*) cuando `allowMemes: true`: máximo 1 cada 35–60 s, música en `0` durante el corte y regreso con *hard cut*. **Encuadre íntegro obligatorio:** **NUNCA** recortes memes horizontales con `objectFit: 'cover'` agresivo ni `crop` destructivo que oculte el chiste o al personaje (ej. *This Is Fine*). Si la relación de aspecto del meme difiere del lienzo, muéstralo con **`objectFit: 'contain'`** centrado sobre una copia difuminada oscura del mismo clip/imagen (`filter: blur(26px) brightness(0.32)`) o fondo negro limpio para que el **100% del meme** sea visible.
5. **`pet_meme_popup` (1.2–2.2 s — sello de personalidad):** De repente, en reacciones o momentos de ironía (cuando `allowMemes: true`), deja aparecer una foto meme de gato o perro de `public/memes/pets/` sobre la escena actual con estas reglas obligatorias:
   * **Encuadre íntegro:** Respeta la proporción natural de la foto (sin recortar caras ni el remate visual).
   * **Sombreado negro en los bordes:** Aplica sombra negra marcada alrededor de todo el perímetro (`boxShadow: '0 14px 36px rgba(0, 0, 0, 0.82), 0 0 18px rgba(0, 0, 0, 0.60)'`) para que destaque limpia sobre cualquier fondo (sin bordes neón ni marcos de tarjeta SaaS).
   * **Entrada siempre hacia arriba con desliz suave:** Anima desde abajo hacia su posición final (`translateY: 160px -> 0px`, `opacity: 0 -> 1`) usando `spring({ frame, fps, config: { damping: 20, stiffness: 135, mass: 0.9 } })` (deslizamiento fluido, sin rebote brusco) acompañado de un *pop* o *whoosh* sutil.
6. **`editorial_cutout` (2.0–3.5 s):** Recorte de imagen/noticia única sobre fondo creativo texturizado con sombra dura y resaltado tipo marcador.
7. **`kinetic_type` (1.0–1.8 s, uso dosificado):** Máximo 1–4 palabras de alto impacto sincronizadas a `transcript.json`.

---

## 5. Personalidad visual: fondos creativos, tipografías únicas y Lista Negra anti-IA

### Fondos creativos con personalidad

Elige 2 o 3 texturas en `project-brief.json` y altérnalas (evita depender solo de fondos negros planos):

* **Papel vivo (*Boiling Paper*):** Guarda 4–6 fotos estáticas de papel arrugado/granulado en `public/textures/` y altérnalas en Remotion cada 2–3 frames (8–12 fps) con `mixBlendMode: 'multiply'` o `'overlay'` (efecto *stop-motion* artesanal ligero).
* **Cuaderno técnico / Blueprint:** Cuadrícula fina o libreta punteada donde líneas, flechas y gráficos se dibujan solos.
* **Trama *Halftone* / Risografía:** Puntos estilo imprenta editorial con paralaje suave.
* **Transiciones de papel rasgado (*Torn Paper*):** Cortes táctiles entre actos con sonido de papel o *snap*.

### Tipografías con carácter (no quemadas en IA ni YouTube)

* **PROHIBIDAS:** *Montserrat*, *Poppins*, *Roboto*, *Inter*, *Bebas Neue*, *Anton*, *Bangers*, *Arial*.
* **RECOMENDADAS (Google Fonts / Fontshare):**
  * *Display / Títulos:* **Fraunces**, **Bricolage Grotesque**, **Syne**, **Instrument Serif**, **Newsreader**, **Unbounded**.
  * *Acentos manuscritos / humor:* **Caveat**, **Reenie Beanie**.
  * *Subtítulos limpios:* **Hanken Grotesk**, **Plus Jakarta Sans**, **DM Sans**.

### Lista Negra estricta (anti-IA)

* **PROHIBIDO** poner etiquetas HUD en esquinas (`PARÁBOLA 01 //`, `ESCENA 02 //`, `00:07 //`) ni barritas verticales decorativas (`|`).
* **PROHIBIDO** poner textos o badges flotantes en la esquina superior derecha (o inferior izquierda) sobre los videos de fondo B-roll: el B-roll debe verse limpio.
* **PROHIBIDO** reciclar en bucle las mismas escenas, clips, imágenes o tarjetas de texto dentro del mismo video. Ninguna escena SVG puede repetirse **más de 2 veces en todo el video** ni aparecer **dos veces en un mismo capítulo**, y está **PROHIBIDO** añadir sufijos numéricos (`· 11`, `· 16`) para disimular repeticiones.
* **Flujo Animation-First (primero las animaciones 2D coherentes con Helium):** Al producir un video largo, diseña y construye primero todas las animaciones 2D coherentes ancladas **1-a-1 al timestamp exacto del `transcript.json` (±2 s)** (delegando lotes de escenas SVG únicas a workers ligeros Helium) y luego completa el montaje con B-roll 100% temático, *stop-motion*/texturas y Motion Graphics cinematográficos.
* **PROHIBIDO** poner subtítulos dentro de cajas negras rectangulares o píldoras con borde de color: usa **subtítulos limpios sin caja** (bold blanco/crema, contorno oscuro fino y palabra activa en color acento).
* **PROHIBIDO** usar tarjetas con `border-radius` grande, *glassmorphism*, degradados morado/azul/cian tipo SaaS, listas tipo PowerPoint o `interpolate()` lineal.
* **OBLIGATORIO:** Física real con `spring({ damping: 12, stiffness: 240 })` para golpes rápidos y `damping: 20` para deslizamientos suaves, más capa global de grano de película (5–7%).

### 5B. Personajes 2D SVG — Estilo "Cómic Indie con Tinta Expresiva (Hand-Inked Cartoon)"

Usa el componente reusable `src/components/HandInkedCharacter.tsx` (o construye personajes adicionales 100% en código SVG para Remotion) siguiendo estas reglas obligatorias:

#### 1. Dirección de arte (obligatoria)
* **Tinta gruesa orgánica:** Todos los contornos principales deben usar `stroke="#18181B"`, `strokeWidth="3.5"`, `strokeLinecap="round"` y `strokeLinejoin="round"`.
* **Cel-shading plano de 2 tonos (CERO degradados):** Nunca uses `<linearGradient>`, `<radialGradient>` ni sombras difusas. Para dar volumen, dibuja una segunda forma interna más oscura en un costado del rostro, torso y ropa (ejemplo: polerón base `#2563EB` + sombra lateral plana `#1D4ED8`; piel `#FDE6CF` + sombra `#F3C59A`).
* **Filtro *Boiling Line* (8 fps):** Incluye en `<defs>` un filtro SVG con `<feTurbulence type="turbulence" baseFrequency="0.025" numOctaves="2" seed={Math.floor(frame / 4)} />` seguido de `<feDisplacementMap in="SourceGraphic" scale="1.5" />` y aplícalo al grupo raíz del personaje para que el trazo vibre sutilmente como dibujo a mano.
* **Proporciones expresivas:** Cabeza ligeramente grande (~35% de la altura total), ojos blancos grandes con pupilas negras visibles, cejas gruesas independientes y zapatillas marcadas.

#### 2. Jerarquía del Rig SVG (pivotes reales)
Construye el personaje con grupos `<g>` anidados para que las extremidades roten desde sus articulaciones sin despegarse:
* `root` (`translate(x, y + breatheY)`): contenedor general con sombra elíptica plana en el suelo.
  * `legLeft` y `legRight`: pivote en la cadera; incluyen pantalón y zapatilla.
  * `armLeft` (brazo trasero): pivote en el hombro izquierdo.
  * `torso`: pivote en la cintura (rotación leve al respirar o gesticular).
    * `head` (hijo del torso): pivote en la base del cuello (`rotate(headTilt)`). Contiene orejas, cara con sombra *cel-shading*, cabello con volumen y:
      * `eyes`: ojos blancos + pupilas que se desplazan según hacia dónde mira + parpadeo automático (`scaleY(0.1)` durante 4 frames cada ~110 frames).
      * `eyebrows`: dos arcos independientes que suben en sorpresa o se inclinan al explicar/dudar.
      * `mouth`: `<path>` dinámico que alterna entre sonrisa cerrada, boca abierta animada al hablar (`isTalking`) y boca en `"O"` rellena de `#991B1B` en sorpresa.
    * `armRight` (brazo delantero, hijo del torso): pivote en el hombro derecho para señalar, gesticular o levantarse.

#### 3. Props y animaciones en Remotion
El componente debe aceptar las props:
`{ action: "idle" | "talk" | "explain" | "surprise" | "walk"; isTalking?: boolean; flipX?: boolean; outfitColor?: string; }`

Usa `useCurrentFrame()`, `useVideoConfig()` y `spring()` de Remotion para:
* **Movimiento vivo constante:** Incluso en `idle`, el torso respira suavemente (`Math.sin(frame * 0.12) * 2.5`) y los ojos parpadean.
* **`talk`:** Cabeceo rítmico, gestos naturales con ambos brazos y apertura de boca modulada por onda compuesta (`Math.abs(Math.sin(frame * 0.45) + Math.sin(frame * 0.27))`).
* **`explain`:** Brazo delantero se levanta señalando con entrada `spring()`, cejas arriba y ligera inclinación del torso hacia adelante.
* **`surprise`:** Rebote vertical con `spring()`, ojos escalados a `1.25`, cejas altas, boca en `"O"` y ambos brazos arriba.
* **`walk`:** Ciclo sinusoidal coordinado con piernas y brazos en contra-fase más rebote vertical del cuerpo en cada paso.

#### 4. Reglas estrictas (qué evitar en personajes)
* **PROHIBIDO** dibujar monitos de palito (*stickmen*) o círculos flotantes desconectados.
* **PROHIBIDO** usar estilos SaaS, brillos neón, *glassmorphism* o gradientes.
* **PROHIBIDO** dejar al personaje completamente estático durante una escena.

### 5C. Cámara viva, fondos rotativos Hand-Inked, Micro-SFX y Props de mundo real

* **Sistema rotativo de 3 fondos para `Hand-Inked Cartoon` (nunca repetir la misma variante 2 escenas seguidas, cero beige plano repetitivo):**
  1. **`mixed_media`:** personaje con contorno blanco tipo sticker (`4px`) y `drop-shadow` suave sobre B-roll real acorde a la escena con `blur(3px) brightness(0.85)`.
  2. **`parallax_25d`:** 3 capas SVG (pared con color de fase + haz diagonal de luz de ventana, mobiliario/objetos en plano medio, personaje en primer plano) con movimiento lento de cámara (`zoom 1.0 -> 1.06` o paneo) a distinta velocidad por capa.
  3. **`comic_burst`:** rayos radiales giratorios suaves o trama *halftone* en movimiento diagonal sobre color sólido vibrante (ocre `#D97706`, coral `#EA580C` o petróleo `#0F766E`) para reacciones, sorpresas y giros.
* **`<CameraRig>` global:** movimiento sutil obligatorio en todo plano (`zoom_in` / `zoom_out` lento de **3%–6%**, `pan_left` / `pan_right` suave o respiración `1.0 -> 1.036`) para eliminar planos congelados; `zoomPunch` rápido (`1.0 -> 1.12` en 6 frames con `spring`) y `microShake` (`±4px`, `0.25s`) disponibles para remates e impactos.
* **Capa de SFX diferenciada por canal:**
  * **Canal A ("Brrumario" / `parabolas_modernas`) — Diseño sonoro limpio y diegético:** **PROHIBIDO** usar pops, blops, pings de notificación ni whooshes metálicos fuertes encima de la voz (`SceneRenderer` desactiva automáticamente los auto-SFX de app en este canal). Usa **exclusivamente foley diegético sutil y realista** del entorno (lluvia suave, viento bajo, pasos, madera, golpes secos, tic-tac, olas, fuego) mezclado siempre **por debajo de la voz** (`volume: 0.14–0.28`), más **silencios musicales breves (`0.5 s – 1.5 s`)** (`musicSilences` en `episode-config.json`) antes de la frase clave o giro emocional.
  * **Canal B ("Experimentos Mentales") — Capa de Micro-SFX táctil (-12 a -15 dB vs voz, `volume: 0.30–0.48`):** 14 audios sintetizados/CC0 en `public/sfx/` (`pop.wav`, `whoosh.wav`, `tick.wav`, `paper_rustle.wav`, `paper_tear.wav`, `impact.wav`, `glitch.wav`, `notify.wav`, `bell_phase.wav`, `stamp.wav`, `power_down.wav`, `swoosh_soft.wav`, `ding_counter.wav`, `keyboard_click.wav`) disparados automáticamente en transiciones, gráficos, contadores, golpes de cámara y props de mundo real.
* **Props de mundo real en código (`RealWorldProps.tsx`):** `PhoneNotificationProp` (push desde arriba + `notify.wav`), `BreakingNewsProp` (titular con `paper_rustle.wav` + sello rojo con `stamp.wav`) y `ViralSocialPostProp` (post/comentario viral con `pop.wav` + `tick.wav`).
* **Separadores de fase (1.5 s / 45 frames):** placa de reset de dopamina entre fases temporales (`Minuto 1 → Hora 1 → Día 1 → Semana 1`) con barra de progreso y `bell_phase.wav` + `whoosh.wav`.
* **Unificador de color en B-roll:** aplica `filter: 'contrast(1.06) saturate(0.92)'` + viñeta suave a todo clip B-roll.

### 5D. Animaciones Narrativas Tipo Serie y Reglas Duras de Ritmo (Action-Sync Storytelling)

* **Animaciones literales sincronizadas a la voz (`narrative_animation`):** Las escenas deben **actuar literalmente lo que narra la locución** en ese instante (ej. si dice *"toma una botella y la suelta"*, se ve la mano agarrando, levantando, temblando y soltando la botella sobre la mesa), estructuradas en fases (`start → mid → climax`) con cortes de plano cinematográficos (`wide → medium → closeup`).
* **Calidad visual 100% EN CÓDIGO (PROHIBIDO usar imágenes generadas por IA en escenas o miniaturas):** Para proteger la **monetización en YouTube** y evitar contenido catalogado como *slideshow* IA, **PROHIBIDO** usar `image-generator` o ilustraciones IA estáticas en escenas narrativas o miniaturas. Toda escena narrativa (`narrative_animation`) debe construirse **100% en código SVG/Canvas de nivel estudio** (`StudioSvgRig.tsx` + `NarrativeAnimationScene.tsx`): siluetas anatómicas Bézier, extremidades en **2 segmentos articulados** (`hombro → codo → muñeca → mano con dedos`, `cadera → rodilla → tobillo → zapato`), manos detalladas en primer plano (`grip: 0..1`), entornos arquitectónicos multicapa (vigas, herramientas, haces volumétricos planos, lluvia en 2 profundidades, virutas parabólicas), **física real** (gravedad, rebote, inercia, oleaje de agua dentro de botella, vibración de esfuerzo) y **Micro-SFX sincronizado**. Prohibido también usar muñecos geométricos/rectángulos tipo *MS Paint* o *stickmen*.
* **Coherencia estricta de props:** **PROHIBIDO** reutilizar el mismo SVG/prop para objetos distintos del guion (ej. no usar un florero para representar un carrito de avión). Si no existe el SVG exacto, créalo a medida o usa un clip `broll_video` real verificado.
* **Reglas duras de ritmo y edición (validadas automáticamente por `scripts/validate-storyboard.mjs`):**
  1. **Placas de texto, tweets, notificaciones, titulares y certificados** (`kinetic_type`, `viral_post`, `phone_notification`, `breaking_news`, `editorial_cutout`): **MÁXIMO 4.0 s**.
  2. **B-roll real (`broll_video`):** **MÁXIMO 5.0 s** por clip (si una idea dura 12 s, divídela en 3 clips distintos o intercala animación/gráfico). Máximo 2 clips consecutivos.
  3. **Brrumario 16:9 (`parabolas_modernas`):** **MÁXIMO 4.0 a 5.0 s** por plano en **cualquier escena** (`<= 5.0 s`, salvo outro pantalla final de YouTube `<= 8.0 s`), siempre con `<CameraRig>` activo (`3%–6%` zoom lento o paneo suave). En Canal B (`experimentos_mentales`): máximo `6.0 s` por encuadre de personaje/gráfico.
  4. **Shorts 9:16 (todos los canales):** **MÁXIMO 2.5 a 3.5 s** por plano (`<= 3.5 s` estricto) con cambio real de plano, encuadre o acción visible.
  5. **PROHIBIDO abrir en `0:00` con placa negra de título:** el bloque `0` (frame `0`) debe iniciar directo en una escena animada con tensión visual y movimiento (nunca `*_chapter_card`, `kinetic_type` ni `phase_separator`).
  6. **Fallo duro del build:** `validate-storyboard.mjs` falla (`exit 1`) si un Short supera `3.5 s`, si un plano de Brrumario 16:9 supera `5.0 s`, si el bloque `0` abre con placa negra/título, si hay 2 planos `wide` seguidos, si los primeros planos/macro son `< 35%`, o si cualquier bloque en Canal B supera `6.5 s`.
  7. **Densidad mínima obligatoria:** `bloques >= Math.floor(duracion_total_segundos / 4.2)` (en Brrumario 16:9 con planos de `4–5 s` o menos; un video de 7–8 min DEBE tener **≥100 cortes** en el timeline).
  8. **Separadores obligatorios:** en Canal B incluir siempre las **4 placas de fase (`1/4` a `4/4`)**; en Brrumario usar separadores editoriales de capítulo (nunca en el frame `0`).
  9. **Subtítulos:** desactivados por defecto en 16:9 (`enableSubtitles: false` + `.vtt` para CC opcional en YouTube); en **Shorts 9:16 de Brrumario**, subtítulos limpios sincronizados a timestamps reales de la voz (`ShortSubtitles.tsx`, 3–5 palabras en zona segura, sin recuadros pesados).

### 5E. Preview Visual Obligatorio Pre-Render (`out/preview-qa.html`) y Aprobación Previa de Personajes

**REGLA BLOQUEANTE #1 (Personajes primero):** Al iniciar **cada video nuevo**, **ANTES** de generar la voz, descargar B-roll o montar el storyboard completo, Antigravity **DEBE** diseñar primero los personajes SVG del episodio, renderizar un preview limpio de sus poses y expresiones en `out/preview/characters/` y **mostrárselo al usuario para recibir su aprobación**. No avances al resto de la producción hasta que el usuario apruebe el diseño de los personajes.

**REGLA BLOQUEANTE #2 (Preview completo pre-render):** Antes de renderizar el MP4 final o disparar GitHub Actions, Antigravity **DEBE** generar un archivo de preview visual autocontenido en `out/preview-qa.html` (ejecutando `npm run preview:qa`, con capturas en `out/preview/`) para auditar el video completo antes de renderizar.

El preview debe incluir obligatoriamente **3 tablas con imágenes reales incrustadas**:

1. **Tabla 1: Personajes creados para el video**
   * Renderiza vía `npx remotion still` una captura limpia de cada personaje creado para el episodio (incluyendo sus poses y expresiones principales) en `out/preview/characters/`.
   * Columnas: **Imagen del personaje** | **Nombre / ID** | **Estilo y acabado** | **Poses/expresiones incluidas** | **Escenas donde aparece**.
   * Si el episodio no usa personajes vectoriales (`useVectorCharacters: false`), indícalo explícitamente en esta tabla.
2. **Tabla 2: Screenshots juntas de las escenas montadas en el video**
   * Captura vía `npx remotion still` el punto medio de **cada escena/bloque ya montado** en Remotion (`out/preview/scenes/`) y muéstralas juntas en una tabla/grilla cronológica.
   * Columnas: **Screenshot real** | **Timestamp y duración (s)** | **Tipo de plano (`sceneType`)** | **Texto/prop en pantalla** | **Semáforo QA**.
   * **Alertas automáticas en rojo:** Marca en rojo cualquier fila que supere el límite de duración (`>5.5s` en B-roll o `>6.5s` en cualquier plano), repita un clip/escena/tarjeta ya usada, muestre texto cortado o tenga etiquetas flotantes arriba a la derecha sobre B-roll.
3. **Tabla 3: Inventario visual de imágenes, memes y clips descargados (`public/`)**
   * Muestra una miniatura real de **todos los recursos descargados** para usar en el video: imágenes para motion graphics y `editorial_cutout`, memes (`public/memes/` y `public/memes/pets/`), texturas y el primer frame de cada clip de B-roll (`ffmpeg -i clip.mp4 -vframes 1 out/preview/assets/<id>.jpg`).
   * Columnas: **Miniatura real** | **Archivo local** | **Uso (B-roll / Imagen Motion Graphic / Meme / Pet Popup / Textura)** | **Búsqueda / Fuente y licencia** | **Escena(s) donde se usa**.
   * **Control de coherencia y cero reciclaje:** Marca en rojo cualquier asset descargado que no coincida con lo que narra la escena, que se use más de 1 vez o que haya quedado sin usar.

**Freno de seguridad:** No renderices el MP4 final ni empujes el tag `render/<episodeId>` mientras `out/preview-qa.html` tenga alertas rojas o falte la aprobación visual del usuario.

### 5F. Reglas de Motion Graphics Cinematográficos (Gráficos, Curvas y Split-Screens)

**PROHIBIDO** generar Motion Graphics que parezcan diapositivas de PowerPoint, Excel o Canva pegadas encima del video. Toda placa gráfica debe heredar el mismo ADN visual del episodio (paleta, iluminación, grano/viñeta y ritmo) y mantenerse en movimiento continuo (máximo 4 segundos estáticos).

#### A. Gráficos y Curvas Animadas
1. **Integración de fondo:** Prohibido usar fondos planos corporativos. Montar el gráfico sobre el escenario del episodio oscurecido y desenfocado (*blur* + viñeta) o sobre textura/grano acorde a la paleta del canal.
2. **Trazado vivo obligatorio:** La curva o línea DEBE dibujarse progresivamente en sincronía con la voz (`stroke-dashoffset`), con un punto focal/chispa en el extremo activo y un relleno degradado suave bajo la curva.
3. **Legibilidad móvil (1080p):**
   * Título principal: mínimo `52–64px`, sin subtítulos explicativos largos debajo (lo que dice la voz no se duplica en texto chico).
   * Ejes y etiquetas: mínimo `28–32px`, máximo 3 hitos claros en el eje X.
4. **Cero colisiones:** Ninguna etiqueta puede cruzar, tocar o quedar atravesada por una curva o eje. Ubicar las etiquetas con margen mínimo de `24px` respecto a la línea o ancladas limpiamente sobre el punto final.

#### B. Split-Screens y Comparativas
1. **Regla visual 75/25 (prohibido 100% texto):** Nunca dividir la pantalla en dos rectángulos de color sólido con puro texto. Cada mitad debe contener un elemento visual dominante (silueta, objeto simbólico, ícono ilustrado o iluminación radial coherente con la historia).
2. **Reveal en 2 tiempos:** No mostrar ambas mitades completas desde el frame 0. Primero aparece la mitad izquierda (contraste A) y, al entrar la segunda idea en el audio, se revela/desliza la mitad derecha (contraste B) con transición suave y divisor limpio.
3. **Economía de texto:** Máximo 2 niveles de texto por lado: etiqueta corta superior (2–3 palabras, `24–28px`) + titular de impacto (máximo 2 líneas, `56–72px`). **PROHIBIDO** incluir párrafos o frases explicativas pequeñas en el pie de cada columna.
4. **Zonas seguras:** Mantener un padding mínimo de `90px` en los bordes superior e inferior para evitar cortes o choques con subtítulos/UI.

### 5G. Estándar Cinematográfico Obligatorio — Canal "Brrumario" (16:9 y Shorts 9:16)

Estas **6 reglas son obligatorias y bloqueantes** en todos los próximos episodios (videos largos 16:9 y Shorts 9:16) del canal **Brrumario** (`channel: "parabolas_modernas"`, `brandName: "Brrumario"`):

1. **Ritmo y duración de planos (Cero escenas congeladas):**
   * **Shorts (9:16):** ningún plano puede durar más de **`2.5 a 3.5 s`** (`<= 3.5 s` estricto) sin un cambio real (corte de plano, cambio de encuadre o acción visible). **PROHIBIDO** dejar personajes parados mirando al frente sin movimiento durante 5+ s.
   * **Videos largos (16:9):** máximo **`4.0 a 5.0 s`** por plano (`<= 5.0 s` estricto, salvo outro de pantalla final YouTube `<= 8.0 s`), siempre envuelto en `<CameraRig>` con movimiento sutil continuo (**zoom-in / zoom-out lento de `3%–6%`** o **paneo suave** `pan_left` / `pan_right`).
   * **PROHIBIDO abrir con placa negra de título en `0:00`:** el video debe iniciar en el **frame 0** directo en una escena animada con tensión visual y movimiento real.
2. **Variedad de encuadres (Romper el «Plano Teatro Frontal»):**
   * **Nunca** encadenar dos planos generales frontales (`wide`) seguidos con personajes en fila mirando a cámara (`validate-storyboard.mjs` bloquea `wide → wide`).
   * Alternar obligatoriamente entre: **Plano General (`wide`)** (establecer lugar) → **Plano Medio / Tres Cuartos (`medium`)** (interacción) → **Primer Plano / Macro (`closeup` / `macro`)** (ojos, manos, objetos clave como llaves, relojes, tazas, martillos).
   * **Cuota mínima obligatoria:** al menos el **`35%`** de los cortes visuales deben ser **`closeup` o `macro`** de manos, objetos o rostro.
3. **Calidad visual y fondos (Adiós vector plano repetitivo):**
   * **Eliminar** fachadas repetitivas con cuadrículas de ventanas amarillas brillantes y fondos geométricos vacíos.
   * Usar **fondos atmosféricos con profundidad por capas** (`src/components/BrrumarioAtmosphere.tsx`: siluetas nocturnas limpias, niebla en movimiento, desenfoque/bokeh en primeros planos, luz de rebote cálida vs. sombra azul fría) y **rigs detallados de personajes** con ojos expresivos tipo *Rick & Morty*, parpadeo automático, respiración constante y postura corporal acorde a la emoción.
4. **Filtro estricto de B-roll (Cero stock fuera de contexto):**
   * **PROHIBIDO** buscar B-roll por palabras clave genéricas sueltas que devuelvan material absurdo (ej. soldadura eléctrica para un carpintero antiguo o peces de arrecife para un puerto nocturno).
   * Cada clip B-roll debe coincidir **literalmente** con la **época**, la **iluminación nocturna** y el **objeto exacto** de la oración; si no existe un clip 100% coherente y verificado visualmente, **NO usar B-roll** y resolver ese corte con un **primer plano animado (`closeup`/`macro`)**.
5. **Diseño sonoro limpio (Cero SFX de app o videojuego):**
   * **PROHIBIDO** usar pops, blops, pings agudos tipo notificación o whooshes metálicos fuertes encima de la voz (`pop.wav`, `notify.wav`, `ding_counter.wav`, `whoosh.wav`, `swoosh_soft.wav`, `glitch.wav`, `bell_phase.wav`, `keyboard_click.wav` bloqueados en `SceneRenderer` y `validate-storyboard.mjs`).
   * Usar **solo foley diegético sutil y realista del entorno** (lluvia suave, viento bajo, pasos, madera, golpes secos, tic-tac, olas, fuego) mezclado siempre **por debajo de la voz narrada** (`volume: 0.14–0.28`), más **silencios musicales breves (`0.5 s – 1.5 s`)** (`musicSilences` en `episode-config.json` / `AudioMix.tsx`) antes de la frase clave o giro emocional.
   * Normalizar la voz como protagonista a **`-15 LUFS`** (`loudnorm=I=-15:TP=-1.5:LRA=11`) y mantener música minimalista nocturna con *ducking* suave.
6. **Subtítulos y marca en Shorts (9:16):**
   * En **Shorts (9:16)**, **reemplazar los titulares estáticos largos arriba** por **subtítulos limpios (`src/components/ShortSubtitles.tsx`) sincronizados exactamente a los timestamps reales de la voz** (`transcript.json` / `reel_transcript.json`), en bloques breves de **3 a 5 palabras** en **zona segura** (centro-inferior por encima de la UI y libre de los botones derechos), **sin recuadros pesados**.
   * Unificar el nombre de marca exactamente como **`"Brrumario"`** en placas, créditos (`out/credits.txt`), intros/outros y metadatos de YouTube.

---

## 6. Arquitectura $0 en GitHub Actions (render paralelo y almacenamiento)

1. **`.gitignore` obligatorio:** Ignora `public/broll/`, `public/music/`, `public/audio/`, `public/memes/` y `out/`. A GitHub solo sube código y JSON (<200 KB).
2. **Reconstrucción en el runner:** `.github/workflows/render-video.yml` corre `generate-voice`, `fetch-broll`, `fetch-memes` y `fetch-music` usando **GitHub Secrets**.
3. **Render paralelo para videos largos:** Para videos de 10 minutos (18,000 frames), divide el render en 8–12 runners gratis en paralelo (`coldframe` o `strategy.matrix`) en un repo público y une los fragmentos con FFmpeg sin recodificar.
4. **Guardar en GitHub Releases (NO en Artifacts):** Usa `gh release create` (hasta 2 GB por archivo, sin consumir los 500 MB de Artifacts) para guardar el MP4 final + `out/credits.txt`.
5. **Disparo limpio:** Empuja un tag por episodio (`git tag render/<episodeId> && git push origin render/<episodeId>`).

---

## 7. Checklist antes de disparar el render

* [ ] ¿Se cumple la **regla 75/25** y el **balance 30/30/30** (nunca 3+ `broll_video` seguidos ni 2 pantallas de solo texto seguidas)?
* [ ] ¿Cada clip **`broll_video`** tiene sentido literal/directo con la frase narrada en ese instante (`transcript.json`) y fue verificado visualmente (al menos 1 frame por clip, cero relleno genérico)?
* [ ] ¿Los **subtítulos quemados** están desactivados por defecto en 16:9 (`enableSubtitles: false`, con `subtitles.vtt` listo para CC opcional en YouTube)?
* [ ] ¿La voz TTS usa **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`, voz masculina `Charon`, español natural con `speech_metadata`, Free Tier via `GEMINI_API_KEY` en `.env`)** — o fallback `es-MX-JorgeNeural` sin `--pitch` si no hay API key — normalizada como protagonista a **`-15 LUFS`**?
* [ ] ¿El diseño sonoro respeta el canal (**Brrumario**: **CERO pops/blops/pings/whooshes metálicos**, solo foley diegético sutil debajo de la voz + silencios musicales de `0.5–1.5 s` antes del giro emocional + música nocturna con *ducking* suave; **Canal B**: Micro-SFX táctiles equilibrados)?
* [ ] ¿En **Brrumario (16:9 y 9:16)** se cumplen las **6 reglas cinematográficas obligatorias**: (1) planos `<= 5.0 s` en 16:9 y `<= 3.5 s` en Shorts con movimiento continuo de cámara `3%–6%` y **frame 0 directo en escena animada** (sin placa negra de título); (2) **cero `wide → wide` seguidos** y **`>= 35%` de primeros planos/macro**; (3) fondos atmosféricos por capas sin cuadrículas amarillas planas; (4) B-roll 100% literal en época/luz nocturna/objeto o primer plano animado; (5) foley diegético limpio y voz `-15 LUFS`; (6) Shorts con subtítulos sincronizados de **3–5 palabras** en zona segura sin titulares estáticos largos y marca unificada **`Brrumario`**?
* [ ] ¿Se usaron videos MP4 reales de B-roll, memes en video con audio viral mostrados **íntegros** (`objectFit: 'contain'` sobre fondo difuminado oscuro, sin recortes destructivos) y `pet_meme_popup` (gatos/perros con sombreado negro en bordes y desliz suave hacia arriba)?
* [ ] ¿Se usan solo tipografías con carácter (cero *Montserrat/Poppins/Bebas/Inter*) y fondos creativos con textura viva?
* [ ] ¿Se eliminaron etiquetas HUD (`//`), cajas de subtítulos, barritas `|` y tarjetas SaaS con degradados?
* [ ] ¿Los personajes 2D usan el estilo **Hand-Inked Cartoon** (`stroke="#18181B"`, `strokeWidth="3.5"`, *cel-shading* plano de 2 tonos, filtro *Boiling Line* 8 fps, rig SVG con pivotes reales y movimiento vivo constante)?
* [ ] ¿Las **animaciones tipo serie (`narrative_animation`)** son **100% código SVG de nivel estudio (CERO imágenes generadas por IA)**, ejecutan literalmente la acción que narra la voz (`start → mid → climax`), con cambios de plano y sin reutilizar props incorrectos?
* [ ] ¿Se cumplen las **reglas duras de ritmo y densidad** (`<= 4 s` placas/texto, `<= 5 s` B-roll, `<= 6 s` personaje/gráfico, **0 bloques > 6.5 s**, `bloques >= duracion / 4.2`)?
* [ ] ¿La música es **100% libre de Content ID** (solo YouTube Audio Library, NCS, Dominio Público o CC0 — **CERO OST de videojuegos**)?
* [ ] ¿Se generó el **contact sheet de QA** sin texto cortado ni solapamientos y se dejó listo `.github/workflows/render-video.yml`?
* [ ] ¿Se generó y aprobó el **Preview Visual Obligatorio (`out/preview-qa.html`)** con las 3 tablas (personajes, screenshots juntas de escenas montadas e inventario de imágenes/clips descargados) sin alertas rojas?
* [ ] ¿La locución y música sin copyright tienen *ducking* (y silencio en memes) más `out/credits.txt` generado?
