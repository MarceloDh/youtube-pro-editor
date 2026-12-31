import { readJson } from './lib/env.mjs';

const FORBIDDEN_FONTS = [
  'montserrat',
  'poppins',
  'roboto',
  'inter',
  'bebas neue',
  'anton',
  'bangers',
  'arial',
];

const FORBIDDEN_MUSIC_PATTERNS = [
  'undertale',
  'sans',
  'minecraft',
  'sweden',
  'poppy',
  'yoshi',
  'fnaf',
  'doom',
  'penguin',
  'bully',
  'pvz',
  'seinfeld',
  'saul',
  'halloween',
  'caretaker',
  'homage',
  'after dark',
  'space song',
  'verbatim',
  'mamamoo',
  'crystal dolphin',
  'misato',
];

const CARD_TEXT_TYPES = new Set([
  'kinetic_type',
  'viral_post',
  'phone_notification',
  'breaking_news',
  'editorial_cutout',
]);
const ANIM_GRAPHIC_TYPES = new Set([
  'vector_character_scene',
  'narrative_animation',
  'motion_graphic_visual',
]);

const brief = readJson('src/data/project-brief.json');
const storyboard = readJson('src/data/storyboard.json');
const manifest = readJson('src/data/assets-manifest.json');
const episodeConfig = readJson('src/data/episode-config.json');

const errors = [];
const warnings = [];

if (!brief || !storyboard) {
  console.error('Falta src/data/project-brief.json o src/data/storyboard.json');
  process.exit(1);
}

// 1. Verificar tipografías prohibidas
for (const [role, fontName] of Object.entries(brief.fontPairing || {})) {
  if (FORBIDDEN_FONTS.includes(String(fontName).toLowerCase().trim())) {
    errors.push(`Tipografía prohibida en fontPairing.${role}: "${fontName}"`);
  }
}

// 2. Regla 75/25, topes duros de duración, densidad mínima, cero repetición de assets y B-roll consecutivo
const blocks = storyboard.blocks || [];
let totalSec = 0;
let textOnlySec = 0;
let consecBroll = 0;
let maxConsecBroll = 0;
const seenAssets = new Set();
const phaseIndices = new Set();

for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  const dur = Math.max(0, (b.endSec || 0) - (b.startSec || 0));
  totalSec += dur;

  const isOutro = b.blueprintPreset === 'tg_outro_endscreen' || b.blueprintPreset === 'h_outro_endscreen' || b.blueprintPreset === 't_outro_endscreen' || b.blueprintPreset === 's_outro_endscreen';

  // Fallo duro global (> 6.5 s, salvo outro pantalla final YouTube <= 8.0s)
  if (!isOutro && dur > 6.5) {
    errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — supera el fallo duro de 6.5s.`);
  }

  // Topes estrictos por tipo
  if (CARD_TEXT_TYPES.has(b.type) && dur > 4.05) {
    errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo permitido: 4.0s.`);
  } else if (b.type === 'broll_video' && dur > 5.05) {
    errors.push(`Bloque ${b.id} (broll_video) dura ${dur.toFixed(2)}s — máximo permitido: 5.0s.`);
  } else if (!isOutro && ANIM_GRAPHIC_TYPES.has(b.type) && dur > 6.05) {
    errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo permitido: 6.0s.`);
  }

  if (b.type === 'kinetic_type') {
    textOnlySec += dur;
    if (i > 0 && blocks[i - 1].type === 'kinetic_type') {
      errors.push(`Dos pantallas kinetic_type seguidas: ${blocks[i - 1].id} -> ${b.id}`);
    }
    const wordCount = (b.headline || '').trim().split(/\s+/).filter(Boolean).length;
    if (wordCount > 4) {
      errors.push(`Bloque ${b.id} supera el límite de 4 palabras (${wordCount} palabras).`);
    }
  }

  if (b.type === 'broll_video') {
    consecBroll += 1;
    maxConsecBroll = Math.max(maxConsecBroll, consecBroll);
  } else {
    consecBroll = 0;
  }

  if (b.type === 'phase_separator' && b.phaseIndex) {
    phaseIndices.add(Number(b.phaseIndex));
  }

  if (b.assetId) {
    if (seenAssets.has(b.assetId)) {
      errors.push(`Asset repetido en storyboard: "${b.assetId}" (bloque ${b.id})`);
    }
    seenAssets.add(b.assetId);
  }
}

if (maxConsecBroll > 2) {
  errors.push(`Demasiados clips broll_video consecutivos: ${maxConsecBroll} (máximo permitido: 2).`);
}

// 3. Densidad mínima obligatoria: Math.floor(totalSec / 4.2) (o exactBlockCount si el usuario fijó tabla exacta)
const minBlocks = brief.exactBlockCount ? Number(brief.exactBlockCount) : Math.floor(totalSec / 4.2);
if (blocks.length < minBlocks) {
  errors.push(
    `Densidad insuficiente: ${blocks.length} bloques para ${totalSec.toFixed(1)}s (mínimo requerido: ${minBlocks}).`
  );
}
if (brief.exactBlockCount && blocks.length !== Number(brief.exactBlockCount)) {
  errors.push(
    `Conteo exacto requerido: ${brief.exactBlockCount} bloques, pero el storyboard tiene ${blocks.length}.`
  );
}

// 4. Separadores obligatorios en Canal B (1..4)
if (brief.channel === 'experimentos_mentales') {
  for (const idx of [1, 2, 3, 4]) {
    if (!phaseIndices.has(idx)) {
      errors.push(`Canal B requiere los 4 separadores de fase (falta fase ${idx}/4).`);
    }
  }
}

// 5. Música 100% libre de Content ID (sin OST de videojuegos/películas)
const checkMusicStr = (label, value) => {
  const low = String(value || '').toLowerCase();
  for (const pat of FORBIDDEN_MUSIC_PATTERNS) {
    if (low.includes(pat)) {
      errors.push(`Música no permitida (riesgo Content ID "${pat}") en ${label}: "${value}"`);
    }
  }
};
for (const m of manifest?.music || []) {
  checkMusicStr('assets-manifest.json', `${m.file} ${m.credit || ''}`);
}
for (const seg of episodeConfig?.musicSegments || []) {
  checkMusicStr('episode-config.json', seg.file);
}

// 6. Regla 75/25 visual
const visualRatio = totalSec > 0 ? ((totalSec - textOnlySec) / totalSec) * 100 : 0;
if (visualRatio < 75) {
  errors.push(
    `Regla 75/25 incumplida: ${visualRatio.toFixed(1)}% visual (mínimo requerido: 75%).`
  );
}

if (blocks.length === 0) {
  warnings.push('El storyboard no tiene bloques definidos.');
}

console.log(
  `[checklist] Bloques: ${blocks.length}/${minBlocks} mín | Duración: ${totalSec.toFixed(
    1
  )}s | Visual: ${visualRatio.toFixed(1)}% | max_consec_broll: ${maxConsecBroll}`
);

for (const w of warnings) console.warn(`[AVISO] ${w}`);
for (const e of errors) console.error(`[ERROR] ${e}`);

if (errors.length > 0) {
  process.exit(1);
}

console.log('[checklist] Storyboard aprobado (reglas duras de ritmo, densidad, anti-IA y Content ID OK).');
