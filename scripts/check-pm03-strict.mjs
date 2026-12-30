import { readJson } from './lib/env.mjs';

const brief = readJson('src/data/project-brief.json');
const storyboard = readJson('src/data/storyboard.json');
const transcript = readJson('src/data/transcript.json');
const epConfig = readJson('src/data/episode-config.json');

const blocks = storyboard?.blocks || [];
const words = transcript?.words || [];
const errors = [];

// 1. Nombre de canal = Brrumario y protagonista = Martín (cero "Tomás" en transcript/storyboard)
if (brief.channelName !== 'Brrumario') errors.push(`channelName debe ser "Brrumario", es "${brief.channelName}"`);
for (const w of words) {
  if (/tom[aá]s/i.test(w.word)) errors.push(`Aparece "Tomás" en transcript.json: "${w.word}" en ${w.start}s`);
}
for (const b of blocks) {
  for (const field of ['accentText', 'headline', 'narrativeScene']) {
    const val = String(b[field] || '');
    if (/tom[aá]s/i.test(val)) errors.push(`Aparece "Tomás" en ${b.id}.${field}: "${val}"`);
    if (/·\s*\d+\s*$/.test(val)) errors.push(`Sufijo numerado prohibido en ${b.id}.${field}: "${val}"`);
  }
}

// 2. Exactamente 82 cortes de historia + 1 outro pantalla final 7s = 83
if (blocks.length !== 83) errors.push(`Debe haber exactamente 83 cortes (82 historia + 1 outro 7s), hay ${blocks.length}`);
const svgs = blocks.filter((b) => b.type === 'narrative_animation');
const brolls = blocks.filter((b) => b.type === 'broll_video');
const cards = blocks.filter((b) => b.type === 'motion_graphic_visual' && b.blueprintPreset === 'tg_chapter_card');
const outros = blocks.filter((b) => b.blueprintPreset === 'tg_outro_endscreen');
const mgs = blocks.filter(
  (b) => b.type === 'motion_graphic_visual' && b.blueprintPreset !== 'tg_chapter_card' && b.blueprintPreset !== 'tg_outro_endscreen'
);
const kins = blocks.filter((b) => b.type === 'kinetic_type');

if (svgs.length !== 60) errors.push(`SVG=${svgs.length} != 60`);
if (brolls.length !== 9) errors.push(`B-roll=${brolls.length} != 9`);
if (mgs.length !== 2) errors.push(`MG=${mgs.length} != 2`);
if (cards.length !== 6) errors.push(`Placas capítulo=${cards.length} != 6`);
if (kins.length !== 5) errors.push(`Kinetic=${kins.length} != 5`);
if (outros.length !== 1) errors.push(`Outro=${outros.length} != 1`);

const uniqueSvg = new Set(svgs.map((b) => b.narrativeScene));
if (uniqueSvg.size !== 60) errors.push(`Escenas SVG repetidas: solo ${uniqueSvg.size}/60 únicas`);

// 3. Sincronía estricta <= 2.0s con frases clave reales de transcript.json
function findWordTime(re, minSec = 0) {
  const w = words.find((x) => x.start >= minSec && re.test(x.word));
  return w ? w.start : null;
}

const syncChecks = [
  { label: 'Tres golpes secos (#61)', re: /golpes/i, minSec: 245, blockId: 'b061', sceneId: 'tg_ch4_three_knocks' },
  { label: 'Hoy no puedo (#67)', re: /puedo/i, minSec: 280, blockId: 'b067', sceneId: null },
  { label: 'Silencio tres segundos (#68)', re: /silencio/i, minSec: 285, blockId: 'b068', sceneId: 'tg_ch4_three_sec_silence' },
  { label: 'Tic... tac (#72)', re: /tic/i, minSec: 300, blockId: 'b072', sceneId: 'tg_ch4_watch_ticks_color' },
  { label: 'Sofía ventana (#74)', re: /ventana/i, minSec: 312, blockId: 'b074', sceneId: 'tg_epi_sofia_window' },
];

for (const chk of syncChecks) {
  const audioSec = findWordTime(chk.re, chk.minSec);
  const blk = blocks.find((b) => b.id === chk.blockId);
  if (audioSec === null || !blk) {
    errors.push(`Falta hito o bloque en "${chk.label}"`);
    continue;
  }
  if (chk.sceneId && blk.narrativeScene !== chk.sceneId) {
    errors.push(`Bloque ${chk.blockId} debe ser ${chk.sceneId}, es ${blk.narrativeScene}`);
  }
  const drift =
    audioSec >= blk.startSec && audioSec <= blk.endSec
      ? 0
      : Math.min(Math.abs(audioSec - blk.startSec), Math.abs(audioSec - blk.endSec));
  if (drift > 2.0) {
    errors.push(`Desfase > 2.0s en ${chk.label}: audio=${audioSec.toFixed(2)}s vs ${blk.id} [${blk.startSec}-${blk.endSec}s]`);
  } else {
    console.log(`[sync OK] ${chk.label}: audio=${audioSec.toFixed(2)}s -> ${blk.id} [${blk.startSec}s–${blk.endSec}s] (drift=${drift.toFixed(2)}s)`);
  }
}

// 4. Corte TOTAL de música durante corte #68 ("Hoy no puedo" -> silencio 3s) hasta después de #72 ("tic... tac")
const b68 = blocks.find((b) => b.id === 'b068');
const b72 = blocks.find((b) => b.id === 'b072');
const b73 = blocks.find((b) => b.id === 'b073');
for (const seg of epConfig.musicSegments || []) {
  if (seg.startSec < b72.endSec && seg.endSec > b68.startSec) {
    errors.push(`La música ${seg.file} [${seg.startSec}-${seg.endSec}s] se solapa con el silencio obligatorio [#68..#72: ${b68.startSec}-${b72.endSec}s]!`);
  }
  if (seg.file.includes('epilogue') && seg.startSec < b73.startSec) {
    errors.push(`La música cálida del Epílogo empieza antes del corte #73 (${seg.startSec}s < ${b73.startSec}s)`);
  }
}

// 5. B-roll cálido SOLO en Epílogo (>= b73.startSec)
for (const b of brolls) {
  if ((b.assetId.includes('sunset') || b.assetId.includes('sunrise')) && b.startSec < b73.startSec) {
    errors.push(`B-roll cálido antes del Epílogo: ${b.id} (${b.assetId}) en ${b.startSec}s`);
  }
}

if (errors.length > 0) {
  console.error('\n[pm03:strict] FALLOS DETECTADOS:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `\n[pm03:strict] APROBADO 100% (Brrumario · Martín): 82/82 cortes exactos (60 SVG únicos · 9 B-roll · 2 MG · 6 Cards · 5 Kin) · Corte total de música [${b68.startSec}s–${b72.endSec}s] · Tic-tac en #72 · Música cálida desde #73.`
);
