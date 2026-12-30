import { readJson } from './lib/env.mjs';

const storyboard = readJson('src/data/storyboard.json');
const transcript = readJson('src/data/transcript.json');
const manifest = readJson('src/data/assets-manifest.json');
const epConfig = readJson('src/data/episode-config.json');

const blocks = storyboard?.blocks || [];
const words = transcript?.words || [];
const errors = [];

// 1. Cero sufijos numerados (· 11, · 26, etc.)
for (const b of blocks) {
  for (const field of ['accentText', 'headline']) {
    const val = String(b[field] || '');
    if (/·\s*\d+\s*$/.test(val)) {
      errors.push(`Sufijo numerado prohibido en ${b.id}.${field}: "${val}"`);
    }
  }
}

// 2. Ninguna escena SVG puede repetirse > 2 veces en todo el video ni > 1 vez en el mismo capítulo
const totalSvgCounts = new Map();
const chapterSvgCounts = new Map();
for (const b of blocks) {
  if (b.type === 'narrative_animation' && b.narrativeScene) {
    const sc = b.narrativeScene;
    totalSvgCounts.set(sc, (totalSvgCounts.get(sc) || 0) + 1);
    const chKey = `${b.scene}::${sc}`;
    chapterSvgCounts.set(chKey, (chapterSvgCounts.get(chKey) || 0) + 1);
  }
}
for (const [sc, cnt] of totalSvgCounts.entries()) {
  if (cnt > 2) errors.push(`Escena SVG "${sc}" aparece ${cnt} veces (máximo permitido: 2).`);
}
for (const [chKey, cnt] of chapterSvgCounts.entries()) {
  if (cnt > 1) errors.push(`Escena SVG repetida ${cnt} veces en el mismo capítulo: ${chKey}`);
}

// 3. Sincronía estricta <= 2.0s con frases clave en transcript.json
function findWordTime(regex, minSec = 0) {
  const w = words.find((item) => item.start >= minSec && regex.test(item.word));
  return w ? w.start : null;
}

const syncChecks = [
  { label: 'Sacó el fósforo', wordRe: /fósforo/i, minSec: 340, sceneId: 'df_ch4_hands_pocket_match' },
  { label: 'Chispa / llama dorada', wordRe: /chispa/i, minSec: 350, sceneId: 'df_match_spark_closeup' },
  { label: 'Mecha del farol', wordRe: /mecha/i, minSec: 360, sceneId: 'df_ch4_lantern_wick_door' },
  { label: 'Levantó el brazo / niebla', wordRe: /levantó/i, minSec: 370, sceneId: 'df_lantern_lift_glow' },
  { label: 'Bastón tocó suelo suavemente', wordRe: /báculo|suavemente/i, minSec: 400, sceneId: 'df_ch4_staff_gently_touches' },
  { label: 'Se bajó la capucha', wordRe: /capucha/i, minSec: 405, sceneId: 'df_hunter_hood_reveal' },
  { label: 'Clara poncho terracota', wordRe: /clara/i, minSec: 455, sceneId: 'df_clara_distant_light' },
  { label: 'Otra luz en la colina', wordRe: /colina/i, minSec: 480, sceneId: 'df_ch5_hills_stream_lights' },
];

for (const chk of syncChecks) {
  const audioSec = findWordTime(chk.wordRe, chk.minSec);
  if (audioSec === null) {
    errors.push(`No se encontró palabra clave "${chk.label}" en transcript.json >= ${chk.minSec}s`);
    continue;
  }
  const matchBlock = blocks.find(
    (b) => b.narrativeScene === chk.sceneId && b.startSec >= chk.minSec - 15
  );
  if (!matchBlock) {
    errors.push(`No se encontró bloque para "${chk.sceneId}" cerca de ${audioSec.toFixed(2)}s`);
    continue;
  }
  // Verificar que el timestamp de la palabra caiga dentro del bloque o a <= 2.0s de su inicio/fin
  const drift =
    audioSec >= matchBlock.startSec && audioSec <= matchBlock.endSec
      ? 0
      : Math.min(Math.abs(audioSec - matchBlock.startSec), Math.abs(audioSec - matchBlock.endSec));
  if (drift > 2.0) {
    errors.push(
      `Desfase > 2.0s en "${chk.label}": audio en ${audioSec.toFixed(2)}s vs bloque ${matchBlock.id} (${chk.sceneId}) [${matchBlock.startSec}-${matchBlock.endSec}s] (drift=${drift.toFixed(2)}s)`
    );
  } else {
    console.log(
      `[sync OK] ${chk.label}: audio=${audioSec.toFixed(2)}s -> ${matchBlock.id} (${chk.sceneId}) [${matchBlock.startSec}s–${matchBlock.endSec}s] (drift=${drift.toFixed(2)}s)`
    );
  }
}

// 4. B-roll de amanecer estrictamente >= 558.0s (09:18+) y cero clips prohibidos
const FORBIDDEN_BROLL = ['alone_bench', 'footprints_walk', 'rain_leaves', 'mist_trees', 'phone_night'];
for (const b of blocks) {
  if (b.type === 'broll_video' && b.assetId) {
    for (const bad of FORBIDDEN_BROLL) {
      if (b.assetId.includes(bad)) {
        errors.push(`Clip B-roll fuera de contexto prohibido en ${b.id}: ${b.assetId}`);
      }
    }
    if ((b.assetId.includes('sunrise') || b.assetId.includes('sunlight')) && b.startSec < 558.0) {
      errors.push(`Clip de amanecer antes de 09:18 (558s) en ${b.id}: ${b.assetId} en ${b.startSec}s`);
    }
  }
}

// 5. Cero música de acordeón / musette
for (const m of manifest?.music || []) {
  if (/musette|acorde/i.test(`${m.file} ${m.credit || ''}`)) {
    errors.push(`Música acordeón/musette detectada en assets-manifest.json: ${m.file}`);
  }
}
for (const seg of epConfig?.musicSegments || []) {
  if (/musette|acorde/i.test(seg.file)) {
    errors.push(`Música acordeón/musette detectada en episode-config.json: ${seg.file}`);
  }
}

if (errors.length > 0) {
  console.error('\n[pm02:strict] FALLOS DETECTADOS:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `\n[pm02:strict] APROBADO 100%: 0 sufijos numerados · ${totalSvgCounts.size} escenas SVG únicas (máx 2 usos, 0 repeticiones por capítulo) · 8/8 hitos sincronizados <=2s · B-roll nocturno limpio · música Cap II oscura.`
);
