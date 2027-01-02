import { execFile, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { ensureDir, readJson, ROOT_DIR } from './lib/env.mjs';

const execFileAsync = promisify(execFile);

const NPX = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const args = new Set(process.argv.slice(2));
const skipRenders = args.has('--skip-renders');
const strictMode = args.has('--strict');

const outDir = path.join(ROOT_DIR, 'out');
const previewDir = path.join(outDir, 'preview');
const charsDir = path.join(previewDir, 'characters');
const scenesDir = path.join(previewDir, 'scenes');
const assetsDir = path.join(previewDir, 'assets');

ensureDir(outDir);
ensureDir(charsDir);
ensureDir(scenesDir);
ensureDir(assetsDir);

const brief = readJson('src/data/project-brief.json');
const storyboard = readJson('src/data/storyboard.json');
const transcript = readJson('src/data/transcript.json', { words: [] });
const manifest = readJson('src/data/assets-manifest.json', {
  broll: {},
  music: [],
  memes: {},
  pets: {},
  textures: [],
});

const transcriptWords = transcript?.words || [];
function getSpokenQuote(startSec, endSec) {
  const matched = transcriptWords.filter((w) => w.end > startSec - 0.15 && w.start < endSec + 0.15);
  return matched.map((w) => w.word).join(' ').trim();
}

const fps = Number(storyboard.fps || brief.fps || 30);
const blocks = storyboard.blocks || [];

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtTime(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(Math.floor(s % 60)).padStart(2, '0');
  const ds = String(Math.floor((s % 1) * 10));
  return `${mm}:${ss}.${ds}`;
}

const bundleDirRel = 'out/.preview-bundle';
const bundleDir = path.join(ROOT_DIR, bundleDirRel);
const IS_WIN = process.platform === 'win32';
let bundleReady = false;
function ensureBundle() {
  if (bundleReady || skipRenders) return;
  console.log('[preview:qa] Empaquetando bundle Remotion una sola vez para capturas rápidas...');
  execFileSync(NPX, ['remotion', 'bundle', 'src/index.ts', `--out-dir=${bundleDirRel}`], {
    cwd: ROOT_DIR,
    stdio: 'pipe',
    shell: IS_WIN,
  });
  bundleReady = true;
}

function renderStill(compositionId, frame, outFile) {
  if (skipRenders && fs.existsSync(outFile)) return;
  ensureBundle();
  const outRel = path.relative(ROOT_DIR, outFile).replace(/\\/g, '/');
  execFileSync(
    NPX,
    [
      'remotion',
      'still',
      bundleDirRel,
      compositionId,
      outRel,
      `--frame=${frame}`,
      '--image-format=jpeg',
      '--jpeg-quality=80',
      '--scale=0.45',
    ],
    { cwd: ROOT_DIR, stdio: 'pipe', shell: IS_WIN }
  );
}

function extractVideoThumb(videoAbsPath, outJpg) {
  if (skipRenders && fs.existsSync(outJpg)) return;
  execFileSync(
    'ffmpeg',
    ['-y', '-i', videoAbsPath, '-vframes', '1', '-vf', 'scale=480:-2', '-q:v', '4', outJpg],
    { cwd: ROOT_DIR, stdio: 'pipe' }
  );
}

// ============================================================
// TABLA 1: Personajes creados para el video
// ============================================================
const characterRows = [];
const vectorBlocks = blocks.filter(
  (b) => b.type === 'vector_character_scene' || b.type === 'narrative_animation'
);

if (brief.useVectorCharacters === false || vectorBlocks.length === 0) {
  characterRows.push({
    img: '',
    name: 'Sin personajes vectoriales',
    style: 'useVectorCharacters: false',
    poses: 'N/A',
    scenes: 'Ninguna (episodio sin personajes vectoriales)',
  });
} else {
  // Detectar personajes usados en el storyboard
  const hasDarkForest = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('df_')
  );
  const hasTimeGiver = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('tg_')
  );
  const hasHotel = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('h_')
  );
  const hasTrain = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('t_')
  );
  const hasShip = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('s_')
  );
  const hasLighthouse = blocks.some(
    (b) => b.type === 'narrative_animation' && String(b.narrativeScene || '').startsWith('lh_')
  );
  const hasNarrative = blocks.some(
    (b) =>
      b.type === 'narrative_animation' &&
      !String(b.narrativeScene || '').startsWith('df_') &&
      !String(b.narrativeScene || '').startsWith('tg_') &&
      !String(b.narrativeScene || '').startsWith('h_') &&
      !String(b.narrativeScene || '').startsWith('t_') &&
      !String(b.narrativeScene || '').startsWith('s_') &&
      !String(b.narrativeScene || '').startsWith('lh_')
  );
  const hasHandInked = blocks.some((b) => b.type === 'vector_character_scene');

  if (hasLighthouse) {
    const sheetOut = path.join(charsDir, 'pm07_characters_sheet.jpg');
    renderStill('LighthouseCharacterPreview', 12, sheetOut);
    const lhScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('lh_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    characterRows.push({
      img: './preview/characters/pm07_characters_sheet.jpg',
      name: 'Sebastián (El Farero) — LighthouseCharacter (role="sebastian")',
      style: 'Brrumario Atmosférico SVG · abrigo impermeable marino · gorro tejido · ojos R&M · rim light cálido',
      poses: 'weary, bitter, doubt, shock, wonder, peaceful · aceitera, bitácora, fósforo',
      scenes: lhScenes.slice(0, 10).join(', ') + (lhScenes.length > 10 ? ` (+${lhScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm07_characters_sheet.jpg',
      name: 'Lucía (La Navegante) — LighthouseCharacter (role="lucia")',
      style: 'Parka verde tormenta · bufanda roja · cabello al viento · brújula de latón',
      poses: 'focused, doubt, alarmed, grateful · timón en tormenta y brindis silencioso',
      scenes: 'lh_ch2_fishing_boat_mist_med, lh_ch2_lucia_at_helm_cu, lh_ch3_lucia_wrenches_helm_cu, lh_epi_lucia_silent_toast_cu',
    });
    characterRows.push({
      img: './preview/characters/pm07_characters_sheet.jpg',
      name: 'Don Ernesto (Cartero del Muelle) — LighthouseCharacter (role="ernesto")',
      style: 'Abrigo ocre · gorra marinera · bigote blanco · bolso de cuero y cartas con lacre rojo',
      poses: 'kind · umbral del faro, cartas sobre la mesa, mano en el hombro',
      scenes: 'lh_ch4_ernesto_doorway_med, lh_ch4_ernesto_calm_smile_cu, lh_ch4_two_men_table_med, lh_ch4_ernesto_key_line_macro',
    });
  }

  if (hasShip) {
    const sheetOut = path.join(charsDir, 'pm06_characters_sheet.jpg');
    renderStill('ShipCharacterPreview', 15, sheetOut);
    const mateoScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('s_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    characterRows.push({
      img: './preview/characters/pm06_characters_sheet.jpg',
      name: 'Mateo (Protagonista) — ShipCharacter (role="mateo")',
      style: 'Puerto Nocturno Año Nuevo SVG · gorro burdeos, parka azul marino, cuaderno de metas, brazos articulados',
      poses: 'frustrated, curious, anxious, tired, wonder, peaceful',
      scenes: mateoScenes.slice(0, 10).join(', ') + (mateoScenes.length > 10 ? ` (+${mateoScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm06_characters_sheet.jpg',
      name: 'Don Gabriel (Carpintero Naval) — ShipCharacter (role="gabriel")',
      style: 'Delantal de cuero · gafas redondas doradas · barba blanca · martillo de carpintero y farol',
      poses: 'wise · astillero, explicando paradoja de Teseo, entregando 1 tabla y martillo',
      scenes: 's_ch1_gabriel_workshop, s_ch1_gabriel_lantern, s_ch1_fifty_winters, s_ch3_one_oak_plank, s_epi_trio_fireworks',
    });
    characterRows.push({
      img: './preview/characters/pm06_characters_sheet.jpg',
      name: 'Valeria (Muelle) — ShipCharacter (role="valeria")',
      style: 'Abrigo verde oliva · bufanda roja · bengala dorada chispeando',
      poses: 'warm · llegando con bengalas, brindis de Año Nuevo, despidiendo el velero',
      scenes: 's_ch3_valeria_sparklers, s_epi_trio_fireworks, s_epi_valeria_shares_sparkler, s_epi_gabriel_valeria_wave',
    });
  }

  if (hasTrain) {
    const sheetOut = path.join(charsDir, 'pm05_characters_sheet.jpg');
    renderStill('TrainCharacterPreview', 15, sheetOut);
    const brunoScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('t_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    characterRows.push({
      img: './preview/characters/pm05_characters_sheet.jpg',
      name: 'Bruno (Protagonista) — TrainCharacter (role="bruno")',
      style: 'Expreso Nocturno Invernal SVG · abrigo verde pino, bufanda mostaza, boleto, brazos 100% articulados',
      poses: 'hurried, curious, anxious, tired, shock, peaceful',
      scenes: brunoScenes.slice(0, 10).join(', ') + (brunoScenes.length > 10 ? ` (+${brunoScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm05_characters_sheet.jpg',
      name: 'El Revisor — TrainCharacter (role="inspector")',
      style: 'Uniforme azul marino doble botonadura dorada · gorra visera · bigote blanco · linterna ferroviaria',
      poses: 'stern · pasillo Vagón 2, perforando boleto, advertencia de la misma hora',
      scenes: 't_ch2_inspector_appears, t_ch2_ticket_punch_macro, t_ch2_inspector_wisdom',
    });
    characterRows.push({
      img: './preview/characters/pm05_characters_sheet.jpg',
      name: 'Clara (Vagón 4) — TrainCharacter (role="clara")',
      style: 'Suéter burdeos · boina mostaza · trenza lateral · taza humeante vertical',
      poses: 'warm, peaceful · Vagón 4 junto a ventana, invitación, regreso en el Epílogo',
      scenes: 't_ch1_enter_car4_warmth, t_ch1_clara_at_window, t_ch1_clara_invites, t_epi_return_car4_clara, t_epi_bruno_sits_peace',
    });
    characterRows.push({
      img: './preview/characters/pm05_characters_sheet.jpg',
      name: 'El Fogonero (Locomotora) — TrainCharacter (role="fogonero")',
      style: 'Overol oscuro · camisa gris tiznada · gorra plana · pañuelo rojo · pala de carbón',
      poses: 'peaceful · locomotora junto a la caldera ardiente',
      scenes: 't_ch4_locomotive_furnace, t_ch4_fogonero_smiles, t_ch4_fogonero_question',
    });
  }

  if (hasHotel) {
    const sheetOut = path.join(charsDir, 'pm04_characters_sheet.jpg');
    renderStill('HotelCharacterPreview', 24, sheetOut);
    const julianScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('h_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const conciergeScenes = blocks
      .filter((b) =>
        [
          'h_pro_lobby_two_keys',
          'h_ch1_concierge_presents_101',
          'h_ch1_concierge_whisper',
          'h_ch4_concierge_threshold',
          'h_ch4_concierge_hangs_key',
        ].includes(b.narrativeScene)
      )
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const elenaScenes = blocks
      .filter((b) =>
        [
          'h_ch1_elena_fireplace',
          'h_ch1_elena_peace_closeup',
          'h_ch2_one_foot_outside',
          'h_ch4_elena_exits_101',
          'h_ch4_elena_rested_smile',
          'h_epi_imperfect_warm_room',
          'h_epi_dawn_hotel_peace',
        ].includes(b.narrativeScene)
      )
      .map((b) => `${b.id} (${b.narrativeScene})`);

    characterRows.push({
      img: './preview/characters/pm04_characters_sheet.jpg',
      name: 'Julián (Protagonista) — HotelCharacter (role="julian")',
      style: 'Art-Deco Noir SVG · brazos articulados sin huecos · manos anatómicas orgánicas · gabardina + maletín',
      poses: 'tired, curious, greedy, anxious, empty, peaceful, smile',
      scenes: julianScenes.slice(0, 10).join(', ') + (julianScenes.length > 10 ? ` (+${julianScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm04_characters_sheet.jpg',
      name: 'El Recepcionista — HotelCharacter (role="concierge")',
      style: 'Uniforme burdeos doble botonadura dorada · gorro pillbox · guantes blancos · llave maestra',
      poses: 'sly, smile · ofreciendo llave 101, soltando llave maestra, umbral del piso 100',
      scenes: conciergeScenes.join(', '),
    });
    characterRows.push({
      img: './preview/characters/pm04_characters_sheet.jpg',
      name: 'Elena (Habitación 101) — HotelCharacter (role="elena")',
      style: 'Chal verde petróleo · suéter crema · moño bajo · expresión serena',
      poses: 'peaceful, smile, tired · chimenea cálida, saliendo descansada del piso 1',
      scenes: elenaScenes.join(', '),
    });
  }

  if (hasTimeGiver) {
    const sheetOut = path.join(charsDir, 'pm03_characters_sheet.jpg');
    renderStill('TimeGiverCharacterPreview', 24, sheetOut);
    const martinScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('tg_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const aurelioScenes = blocks
      .filter((b) =>
        [
          'tg_ch1_aurelio_knock',
          'tg_ch1_aurelio_smile_macro',
          'tg_ch1_martin_swallow_coin',
          'tg_ch2_queue_demands',
          'tg_ch3_crack_in_door',
          'tg_ch4_aurelio_papers',
          'tg_ch4_eye_to_eye_firm',
          'tg_ch4_three_sec_silence',
          'tg_ch4_aurelio_walks_away',
        ].includes(b.narrativeScene)
      )
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const sofiaScenes = blocks
      .filter((b) =>
        [
          'tg_ch3_sofia_arrives',
          'tg_ch3_two_warm_mugs',
          'tg_ch3_sofia_looks_watch',
          'tg_ch3_sofia_truth_closeup',
          'tg_epi_sofia_window',
          'tg_epi_fixing_together',
          'tg_epi_walk_dawn_peace',
        ].includes(b.narrativeScene)
      )
      .map((b) => `${b.id} (${b.narrativeScene})`);

    characterRows.push({
      img: './preview/characters/pm03_characters_sheet.jpg',
      name: 'Martín (Protagonista) — TimeGiverCharacter (role="martin")',
      style: '100% código SVG compacto · tinta granulada 8fps · ojos R&M · opacidad animable + reloj de latón',
      poses: 'kind, smile, tired, guilty, empty (semitransparente), firm · caminata, moneda, mano vacía',
      scenes: martinScenes.slice(0, 10).join(', ') + (martinScenes.length > 10 ? ` (+${martinScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm03_characters_sheet.jpg',
      name: 'Don Aurelio (Vecino exigente) — TimeGiverCharacter (role="aurelio")',
      style: '100% código SVG compacto · bombín, monóculo dorado, nariz aguileña, bigote canoso',
      poses: 'demanding · golpeando puerta, sonriendo apurado, pila de papeles, alejándose',
      scenes: aurelioScenes.join(', '),
    });
    characterRows.push({
      img: './preview/characters/pm03_characters_sheet.jpg',
      name: 'Sofía (Vecina sincera) — TimeGiverCharacter (role="sofia")',
      style: '100% código SVG compacto · boina y bufanda azul petróleo, pecas, nariz fina, taza tibia',
      poses: 'concerned, smile · caminando serena, entregando taza, reparando ventana',
      scenes: sofiaScenes.join(', '),
    });
  }

  if (hasDarkForest) {
    const sheetOut = path.join(charsDir, 'pm02_characters_sheet.jpg');
    renderStill('DarkForestCharacterPreview', 24, sheetOut);
    const eliasScenes = blocks
      .filter((b) => String(b.narrativeScene || '').startsWith('df_'))
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const hunterScenes = blocks
      .filter((b) =>
        ['df_parallel_footsteps', 'df_hunter_silhouette_mist', 'df_hunter_still_observation', 'df_hunter_hood_reveal', 'df_forest_dawn_together'].includes(
          b.narrativeScene
        )
      )
      .map((b) => `${b.id} (${b.narrativeScene})`);
    const claraScenes = blocks
      .filter((b) => ['df_clara_distant_light', 'df_forest_dawn_together'].includes(b.narrativeScene))
      .map((b) => `${b.id} (${b.narrativeScene})`);

    characterRows.push({
      img: './preview/characters/pm02_characters_sheet.jpg',
      name: 'Elías (Protagonista) — DarkForestCharacter (role="elias")',
      style: '100% código SVG compacto · tinta granulada tétrica · ojos R&M · abrigo musgo + bufanda + farol',
      poses: 'fear, cautious, wonder, vulnerable, smile · farol apagado/encendido, caminata 2 segmentos',
      scenes: eliasScenes.slice(0, 10).join(', ') + (eliasScenes.length > 10 ? ` (+${eliasScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm02_characters_sheet.jpg',
      name: 'El Cazador / La Sombra — DarkForestCharacter (role="hunter")',
      style: '100% código SVG compacto · nariz aguileña, barba/bigote, pelo entrecano, cicatriz · capucha retráctil',
      poses: 'suspicious (encapuchado con ojos pálidos) → vulnerable/calm (rostro descubierto) + bastón nudoso',
      scenes: hunterScenes.slice(0, 10).join(', ') + (hunterScenes.length > 10 ? ` (+${hunterScenes.length - 10} más)` : ''),
    });
    characterRows.push({
      img: './preview/characters/pm02_characters_sheet.jpg',
      name: 'Clara (La Otra Luz) — DarkForestCharacter (role="clara")',
      style: '100% código SVG compacto · nariz fina, pecas, poncho terracota con borde crema + farol cálido',
      poses: 'calm, smile · sosteniendo farol bajo y levantándolo en alto en respuesta',
      scenes: claraScenes.slice(0, 10).join(', ') + (claraScenes.length > 10 ? ` (+${claraScenes.length - 10} más)` : ''),
    });
  }

  if (hasNarrative) {
    const youngScenes = blocks.filter((b) =>
      ['desk_overload', 'rain_walk_to_workshop', 'door_open_workshop', 'grab_bottle_lift', 'dawn_walk_free'].includes(
        b.narrativeScene
      )
    );
    const elderScenes = blocks.filter((b) =>
      [
        'door_open_workshop',
        'carpenter_planing',
        'grab_bottle_lift',
        'bottle_closeup_water',
        'arm_hold_steady',
        'arm_tremble_hour',
        'arm_collapse_day',
        'bottle_drop_table',
        'push_bottle_away',
      ].includes(b.narrativeScene)
    );

    const sampleYoung = youngScenes[0];
    if (sampleYoung) {
      const f = Math.round(((sampleYoung.startSec + sampleYoung.endSec) / 2) * fps);
      const out = path.join(charsDir, 'char_young.jpg');
      renderStill('MainVideo', f, out);
      characterRows.push({
        img: './preview/characters/char_young.jpg',
        name: 'Mateo (Joven) — StudioCharacter (role="young")',
        style: '100% código SVG Bézier · tinta #18181B · cel-shading plano 2 tonos · rig 2 segmentos',
        poses: 'tired, curious, smile · caminata 2 segmentos, sentado, apoyado en escritorio',
        scenes: youngScenes.map((b) => `${b.id} (${b.narrativeScene})`).slice(0, 12).join(', ') +
          (youngScenes.length > 12 ? ` (+${youngScenes.length - 12} más)` : ''),
      });
    }

    const sampleElder = elderScenes[0];
    if (sampleElder) {
      const f = Math.round(((sampleElder.startSec + sampleElder.endSec) / 2) * fps);
      const out = path.join(charsDir, 'char_elder.jpg');
      renderStill('MainVideo', f, out);
      characterRows.push({
        img: './preview/characters/char_elder.jpg',
        name: 'Don Mateo (Carpintero) — StudioCharacter (role="elder") + StudioHeroHand',
        style: '100% código SVG Bézier · tinta #18181B · cel-shading plano 2 tonos · anteojos, bigote, delantal de cuero',
        poses: 'serene, strain, smile · cepillando, levantando botella, temblor físico, soltando y empujando',
        scenes: elderScenes.map((b) => `${b.id} (${b.narrativeScene})`).slice(0, 12).join(', ') +
          (elderScenes.length > 12 ? ` (+${elderScenes.length - 12} más)` : ''),
      });
    }
  }

  if (hasHandInked) {
    const hiScenes = blocks.filter((b) => b.type === 'vector_character_scene');
    const sample = hiScenes[0];
    const f = Math.round(((sample.startSec + sample.endSec) / 2) * fps);
    const out = path.join(charsDir, 'char_hand_inked.jpg');
    renderStill('MainVideo', f, out);
    const actions = [...new Set(hiScenes.map((b) => b.characterAction || 'explain'))].join(', ');
    characterRows.push({
      img: './preview/characters/char_hand_inked.jpg',
      name: 'Narrador Hand-Inked — HandInkedCharacter',
      style: 'Cómic Indie SVG · tinta #18181B · cel-shading 2 tonos · Boiling Line 8 fps · pivotes reales',
      poses: actions,
      scenes: hiScenes.map((b) => b.id).slice(0, 15).join(', ') +
        (hiScenes.length > 15 ? ` (+${hiScenes.length - 15} más)` : ''),
    });
  }
}

// ============================================================
// TABLA 2: Screenshots juntas de todas las escenas montadas
// ============================================================
const seenBroll = new Map();
const seenTextCard = new Map();
const seenSceneCombo = new Map();
const svgTotalCount = new Map();
const svgChapterSeen = new Map();
let totalRedAlerts = 0;
const sceneRows = [];

async function renderStillAsync(compositionId, frame, outFile) {
  if (skipRenders && fs.existsSync(outFile)) return;
  ensureBundle();
  const outRel = path.relative(ROOT_DIR, outFile).replace(/\\/g, '/');
  await execFileAsync(
    NPX,
    [
      'remotion',
      'still',
      bundleDirRel,
      compositionId,
      outRel,
      `--frame=${frame}`,
      '--image-format=jpeg',
      '--jpeg-quality=80',
      '--scale=0.45',
    ],
    { cwd: ROOT_DIR, shell: IS_WIN, maxBuffer: 10 * 1024 * 1024 }
  );
}

console.log(`[preview:qa] Capturando ${blocks.length} escena(s) montada(s) en Remotion (4 workers en paralelo)...`);
let doneCount = 0;
const sceneJobs = blocks.map((b, i) => ({
  index: i,
  block: b,
  midFrame: Math.round(((b.startSec + b.endSec) / 2) * fps),
  outFile: path.join(scenesDir, `${b.id}.jpg`),
}));

let cursorIdx = 0;
const CONCURRENCY = skipRenders ? 1 : 4;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursorIdx < sceneJobs.length) {
      const job = sceneJobs[cursorIdx++];
      await renderStillAsync('MainVideo', job.midFrame, job.outFile);
      doneCount += 1;
      if (doneCount % 20 === 0 || doneCount === sceneJobs.length) {
        console.log(`[preview:qa]   escenas procesadas: ${doneCount}/${sceneJobs.length}`);
      }
    }
  })
);

const isBrrumario = brief.channel === 'parabolas_modernas';
const isShort = brief.format === '9:16';
const FORBIDDEN_BRRUMARIO_SFX = ['pop', 'blop', 'notify', 'ding', 'ping', 'glitch', 'whoosh', 'swoosh', 'bell_phase', 'keyboard_click'];
let prevAnimWasWide = false;
let visualShotsTotal = 0;
let closeupShotsTotal = 0;

for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  const dur = Number((b.endSec - b.startSec).toFixed(2));
  const isOutro = String(b.blueprintPreset || '').endsWith('_outro_endscreen');

  const alerts = [];
  if (i === 0 && (isBrrumario || isShort)) {
    const isTitleCard =
      b.type === 'kinetic_type' ||
      b.type === 'phase_separator' ||
      String(b.blueprintPreset || '').endsWith('_chapter_card');
    if (isTitleCard) {
      alerts.push('Apertura 0:00 con placa de título (prohibido: debe abrir directo en escena animada)');
    }
  }
  if (isShort && !isOutro && dur > 3.55) {
    alerts.push(`Short 9:16 > 3.5s (${dur}s)`);
  } else if (isBrrumario && !isOutro && dur > 5.05) {
    alerts.push(`Brrumario 16:9 > 5.0s (${dur}s)`);
  } else {
    if (b.type === 'broll_video' && dur > 5.5) {
      alerts.push(`B-roll > 5.5s (${dur}s)`);
    }
    if (!isOutro && dur > 6.5) {
      alerts.push(`Duración > 6.5s (${dur}s)`);
    }
  }
  const isAnimShot = b.type === 'narrative_animation' || b.type === 'vector_character_scene';
  if (isAnimShot || b.type === 'broll_video') {
    visualShotsTotal += 1;
    if (b.cameraShot === 'closeup' || b.cameraShot === 'macro') closeupShotsTotal += 1;
  }
  if (isBrrumario) {
    if (isAnimShot) {
      const isWide = b.cameraShot === 'wide';
      if (isWide && prevAnimWasWide) {
        alerts.push('Dos planos generales "wide" seguidos (romper Plano Teatro Frontal)');
      }
      prevAnimWasWide = isWide;
    } else {
      prevAnimWasWide = false;
    }
    if (b.sfxTrigger) {
      const lowSfx = String(b.sfxTrigger).toLowerCase();
      if (FORBIDDEN_BRRUMARIO_SFX.some((bad) => lowSfx.includes(bad))) {
        alerts.push(`SFX de app/videojuego prohibido en Brrumario ("${b.sfxTrigger}")`);
      }
    }
    for (const field of ['accentText', 'headline', 'phaseSubtitle']) {
      if (/par[aá]bolas\s+modernas/i.test(String(b[field] || ''))) {
        alerts.push(`Marca inconsistente en ${field} (usar siempre "Brrumario")`);
      }
    }
  }
  if (b.type === 'broll_video' && (b.accentText || b.headline)) {
    alerts.push(`Texto/badge flotante sobre B-roll ("${b.accentText || b.headline}")`);
  }
  if (b.assetId) {
    const prev = seenBroll.get(b.assetId);
    if (prev) {
      alerts.push(`Clip B-roll reciclado (ya usado en ${prev})`);
    } else {
      seenBroll.set(b.assetId, b.id);
    }
  }
  if (
    ['kinetic_type', 'viral_post', 'phone_notification', 'breaking_news', 'editorial_cutout'].includes(b.type)
  ) {
    const key = `${b.type}::${(b.headline || b.message || b.accentText || '').trim().toLowerCase()}`;
    if (key.length > b.type.length + 2) {
      const prev = seenTextCard.get(key);
      if (prev) alerts.push(`Tarjeta de texto repetida (ya usada en ${prev})`);
      else seenTextCard.set(key, b.id);
    }
  }
  if (b.type === 'narrative_animation' && b.narrativeScene) {
    const combo = `${b.narrativeScene}::${b.cameraShot || 'medium'}::${b.beatPhase || 'mid'}::${(b.accentText || '').trim()}`;
    const prev = seenSceneCombo.get(combo);
    if (prev) {
      alerts.push(`Misma escena/encuadre repetido (${prev})`);
    } else {
      seenSceneCombo.set(combo, b.id);
    }
    const sc = b.narrativeScene;
    const prevCnt = svgTotalCount.get(sc) || 0;
    svgTotalCount.set(sc, prevCnt + 1);
    if (prevCnt + 1 > 2) {
      alerts.push(`Escena SVG "${sc}" usada ${prevCnt + 1} veces (máx 2)`);
    }
    const chKey = `${b.scene}::${sc}`;
    if (svgChapterSeen.has(chKey)) {
      alerts.push(`Escena SVG "${sc}" repetida en mismo capítulo (${svgChapterSeen.get(chKey)})`);
    } else {
      svgChapterSeen.set(chKey, b.id);
    }
  }
  for (const field of ['accentText', 'headline']) {
    if (/·\s*\d+\s*$/.test(String(b[field] || ''))) {
      alerts.push(`Sufijo numerado prohibido en ${field}: "${b[field]}"`);
    }
  }

  if (alerts.length > 0) totalRedAlerts += alerts.length;

  const propSummary = [
    b.assetId ? `clip: ${b.assetId}` : '',
    b.narrativeScene ? `anim: ${b.narrativeScene} (${b.cameraShot || 'medium'}/${b.beatPhase || 'mid'})` : '',
    b.blueprintPreset ? `mg: ${b.blueprintPreset}` : '',
    b.propPreset ? `prop: ${b.propPreset}` : '',
    b.headline ? `texto: "${b.headline}"` : '',
    b.accentText ? `acento: "${b.accentText}"` : '',
    b.memeId ? `meme: ${b.memeId}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  sceneRows.push({
    id: b.id,
    img: `./preview/scenes/${b.id}.jpg`,
    time: `${fmtTime(b.startSec)} – ${fmtTime(b.endSec)} (${dur}s)`,
    type: b.type,
    prop: propSummary || '—',
    quote: getSpokenQuote(b.startSec, b.endSec) || '—',
    alerts,
  });
}

// ============================================================
// TABLA 3: Inventario visual de imágenes, memes y clips en public/
// ============================================================
const usageByRelPath = new Map();
function addUsage(relPath, blockId) {
  if (!relPath) return;
  const norm = relPath.replace(/\\/g, '/').replace(/^public\//, '');
  if (!usageByRelPath.has(norm)) usageByRelPath.set(norm, []);
  usageByRelPath.get(norm).push(blockId);
}

for (const b of blocks) {
  if (b.assetId && manifest.broll?.[b.assetId]) addUsage(manifest.broll[b.assetId], b.id);
  if (b.brollBgId && manifest.broll?.[b.brollBgId]) addUsage(manifest.broll[b.brollBgId], b.id);
  if (b.memeId && manifest.memes?.[b.memeId]) addUsage(manifest.memes[b.memeId], b.id);
  if (b.petMemeOverlay) {
    const pf = b.petMemeOverlay.file || manifest.pets?.[b.petMemeOverlay.emotion];
    if (pf) addUsage(pf, b.id);
  }
}
for (const tex of manifest.textures || []) {
  addUsage(tex, 'Fondo textura global');
}

const inventoryRows = [];
const publicRoot = path.join(ROOT_DIR, 'public');
const scanDirs = [
  { sub: 'broll', kind: 'B-roll' },
  { sub: 'images', kind: 'Imagen Motion Graphic' },
  { sub: 'memes', kind: 'Meme' },
  { sub: 'memes/pets', kind: 'Pet Popup' },
  { sub: 'textures', kind: 'Textura' },
];

// Prefijo del episodio actual (ej. "pm02_") para no mezclar clips locales de episodios anteriores en public/broll/
const epPrefix = `${String(brief.episodeId || '').split('-')[0]}_`;

for (const { sub, kind } of scanDirs) {
  if (!brief.allowMemes && sub.startsWith('memes')) continue;
  const absDir = path.join(publicRoot, sub);
  if (!fs.existsSync(absDir)) continue;
  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const ent of entries) {
    if (!ent.isFile()) continue;
    if (sub === 'broll' && epPrefix.length > 1 && !ent.name.startsWith(epPrefix)) continue;
    if (sub === 'textures' && !(manifest.textures || []).includes(`textures/${ent.name}`)) continue;
    const ext = path.extname(ent.name).toLowerCase();
    if (!['.mp4', '.mov', '.webm', '.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;

    const absFile = path.join(absDir, ent.name);
    const relPath = `${sub}/${ent.name}`.replace(/\\/g, '/');
    const safeId = relPath.replace(/[^a-zA-Z0-9_-]/g, '_');

    let thumbRel = '';
    if (['.mp4', '.mov', '.webm'].includes(ext)) {
      const jpgOut = path.join(assetsDir, `${safeId}.jpg`);
      extractVideoThumb(absFile, jpgOut);
      thumbRel = `./preview/assets/${safeId}.jpg`;
    } else {
      const imgOut = path.join(assetsDir, `${safeId}${ext}`);
      if (!skipRenders || !fs.existsSync(imgOut)) {
        fs.copyFileSync(absFile, imgOut);
      }
      thumbRel = `./preview/assets/${safeId}${ext}`;
    }

    const uses = usageByRelPath.get(relPath) || [];
    const alerts = [];
    if (kind !== 'Textura') {
      if (uses.length === 0) alerts.push('Asset descargado SIN USAR en el storyboard');
      if (uses.length > 1) alerts.push(`Asset reciclado ${uses.length} veces (${uses.join(', ')})`);
    }
    if (alerts.length > 0) totalRedAlerts += alerts.length;

    inventoryRows.push({
      img: thumbRel,
      file: `public/${relPath}`,
      kind,
      source: kind === 'B-roll' ? 'Pexels / Pixabay / Mixkit (CC0 / libre)' : 'Local / CC0 verificado',
      uses: uses.length ? uses.join(', ') : 'Sin usar',
      alerts,
    });
  }
}

const closeupPct = visualShotsTotal > 0 ? Number(((closeupShotsTotal / visualShotsTotal) * 100).toFixed(1)) : 0;
if (isBrrumario && visualShotsTotal > 0 && closeupPct < 35) {
  totalRedAlerts += 1;
}
const brandDisplay = isBrrumario ? 'Brrumario' : (brief.brandName || brief.channel || 'Canal');

// ============================================================
// Generar HTML autocontenido out/preview-qa.html
// ============================================================
const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Preview Visual QA — ${esc(brief.episodeId || 'episodio')}</title>
<style>
  :root { --bg:#0d0d10; --card:#17171c; --border:#2a2a33; --text:#f4f4f5; --muted:#a1a1aa; --ok:#22c55e; --red:#ef4444; --redbg:#3b1114; }
  * { box-sizing:border-box; }
  body { margin:0; padding:28px; background:var(--bg); color:var(--text); font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; }
  h1,h2 { margin:0 0 12px; }
  h2 { margin-top:36px; border-bottom:1px solid var(--border); padding-bottom:8px; }
  .banner { padding:16px 20px; border-radius:10px; margin:16px 0 24px; font-weight:700; }
  .banner.ok { background:#0f2e1b; border:1px solid var(--ok); color:#86efac; }
  .banner.bad { background:var(--redbg); border:1px solid var(--red); color:#fecaca; }
  .meta { color:var(--muted); font-size:14px; margin-bottom:8px; }
  table { width:100%; border-collapse:collapse; background:var(--card); border:1px solid var(--border); margin-top:12px; }
  th,td { border:1px solid var(--border); padding:10px 12px; text-align:left; vertical-align:top; font-size:13px; }
  th { background:#1f1f27; font-size:12px; text-transform:uppercase; letter-spacing:0.05em; color:#d4d4d8; }
  tr.alert { background:var(--redbg); }
  img.thumb { width:260px; max-width:100%; border-radius:6px; border:1px solid #3f3f46; display:block; }
  .badge { display:inline-block; padding:3px 8px; border-radius:999px; font-size:11px; font-weight:700; }
  .badge.ok { background:#14532d; color:#86efac; }
  .badge.red { background:#7f1d1d; color:#fecaca; }
  ul.alerts { margin:4px 0 0; padding-left:18px; color:#fca5a5; }
</style>
</head>
<body>
  <h1>Preview Visual Obligatorio Pre-Render — ${esc(brandDisplay)}</h1>
  <div class="meta">Episodio: <strong>${esc(brief.episodeId)}</strong> · Marca: <strong>${esc(brandDisplay)}</strong> · Formato: <strong>${esc(brief.format || '16:9')}</strong> · Escenas: <strong>${blocks.length}</strong> · Primeros planos/Macro: <strong>${closeupPct}%</strong> ${isBrrumario ? '(mín. 35%)' : ''} · Assets en <code>public/</code>: <strong>${inventoryRows.length}</strong></div>
  <div class="banner ${totalRedAlerts === 0 ? 'ok' : 'bad'}">
    ${
      totalRedAlerts === 0
        ? '✅ 0 ALERTAS ROJAS — Listo para revisión visual del usuario antes de renderizar.'
        : `🛑 FRENO DE SEGURIDAD ACTIVO: ${totalRedAlerts} alerta(s) roja(s) detectada(s). Corrige antes de renderizar o empujar el tag.`
    }
  </div>

  <h2>Tabla 1: Personajes creados para el video</h2>
  <table>
    <thead>
      <tr>
        <th>Imagen del personaje</th>
        <th>Nombre / ID</th>
        <th>Estilo y acabado</th>
        <th>Poses / expresiones incluidas</th>
        <th>Escenas donde aparece</th>
      </tr>
    </thead>
    <tbody>
      ${characterRows
        .map(
          (r) => `<tr>
        <td>${r.img ? `<img class="thumb" src="${esc(r.img)}" />` : '<em>Sin imagen</em>'}</td>
        <td><strong>${esc(r.name)}</strong></td>
        <td>${esc(r.style)}</td>
        <td>${esc(r.poses)}</td>
        <td>${esc(r.scenes)}</td>
      </tr>`
        )
        .join('\n')}
    </tbody>
  </table>

  <h2>Tabla 2: Screenshots juntas de las escenas montadas (${sceneRows.length} bloques)</h2>
  <table>
    <thead>
      <tr>
        <th>Screenshot real</th>
        <th>Timestamp y duración</th>
        <th>Tipo de plano (<code>sceneType</code>)</th>
        <th>Texto / prop en pantalla</th>
        <th>Frase narrada (audio sync)</th>
        <th>Semáforo QA</th>
      </tr>
    </thead>
    <tbody>
      ${sceneRows
        .map(
          (r) => `<tr class="${r.alerts.length ? 'alert' : ''}">
        <td><img class="thumb" src="${esc(r.img)}" loading="lazy" /></td>
        <td><strong>${esc(r.id)}</strong><br/>${esc(r.time)}</td>
        <td><code>${esc(r.type)}</code></td>
        <td>${esc(r.prop)}</td>
        <td><em>${esc(r.quote)}</em></td>
        <td>${
          r.alerts.length === 0
            ? '<span class="badge ok">OK</span>'
            : `<span class="badge red">ALERTA</span><ul class="alerts">${r.alerts
                .map((a) => `<li>${esc(a)}</li>`)
                .join('')}</ul>`
        }</td>
      </tr>`
        )
        .join('\n')}
    </tbody>
  </table>

  <h2>Tabla 3: Inventario visual de imágenes, memes y clips descargados (<code>public/</code>)</h2>
  <table>
    <thead>
      <tr>
        <th>Miniatura real</th>
        <th>Archivo local</th>
        <th>Uso</th>
        <th>Búsqueda / Fuente y licencia</th>
        <th>Escena(s) donde se usa</th>
      </tr>
    </thead>
    <tbody>
      ${inventoryRows
        .map(
          (r) => `<tr class="${r.alerts.length ? 'alert' : ''}">
        <td><img class="thumb" src="${esc(r.img)}" loading="lazy" /></td>
        <td><code>${esc(r.file)}</code></td>
        <td>${esc(r.kind)}</td>
        <td>${esc(r.source)}</td>
        <td>${esc(r.uses)}${
            r.alerts.length
              ? `<ul class="alerts">${r.alerts.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>`
              : ''
          }</td>
      </tr>`
        )
        .join('\n')}
    </tbody>
  </table>
</body>
</html>
`;

const outHtml = path.join(outDir, 'preview-qa.html');
fs.writeFileSync(outHtml, html, 'utf8');
console.log(
  `[preview:qa] Generado ${outHtml} | Escenas: ${sceneRows.length} | Assets: ${inventoryRows.length} | Alertas rojas: ${totalRedAlerts}`
);

if (strictMode && totalRedAlerts > 0) {
  process.exit(1);
}
