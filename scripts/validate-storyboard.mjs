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

/** SFX de app/videojuego estrictamente prohibidos en Brrumario (solo foley diegético realista) */
const FORBIDDEN_BRRUMARIO_SFX = [
  'pop',
  'blop',
  'notify',
  'ding',
  'ping',
  'glitch',
  'whoosh',
  'swoosh',
  'bell_phase',
  'keyboard_click',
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

const isBrrumario = brief.channel === 'parabolas_modernas';
const isShort = brief.format === '9:16';

// 1. Verificar tipografías prohibidas
for (const [role, fontName] of Object.entries(brief.fontPairing || {})) {
  if (FORBIDDEN_FONTS.includes(String(fontName).toLowerCase().trim())) {
    errors.push(`Tipografía prohibida en fontPairing.${role}: "${fontName}"`);
  }
}

// 1B. Unificación estricta de marca "Brrumario"
if (isBrrumario && brief.brandName && brief.brandName !== 'Brrumario') {
  errors.push(`Marca incorrecta en project-brief.json: brandName="${brief.brandName}" (debe ser "Brrumario").`);
}

// 2. Regla 75/25, topes duros de duración, encuadres, SFX limpios, densidad mínima y cero repetición
const blocks = storyboard.blocks || [];
let totalSec = 0;
let textOnlySec = 0;
let consecBroll = 0;
let maxConsecBroll = 0;
let visualShotCount = 0;
let closeupMacroCount = 0;
let prevAnimWasWide = false;
const seenAssets = new Set();
const phaseIndices = new Set();

// Regla 1 (Brrumario / Shorts): PROHIBIDO abrir en frame 0 con placa negra de título
if (blocks.length > 0 && (isBrrumario || isShort)) {
  const first = blocks[0];
  const isTitleCard =
    first.type === 'kinetic_type' ||
    first.type === 'phase_separator' ||
    String(first.blueprintPreset || '').endsWith('_chapter_card');
  if (isTitleCard) {
    errors.push(
      `Regla 0:00 incumplida: el bloque inicial ${first.id} (${first.type}${
        first.blueprintPreset ? ` / ${first.blueprintPreset}` : ''
      }) abre con placa de título. Debe iniciar en frame 0 directo en una escena animada con tensión visual.`
    );
  }
}

for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  const dur = Math.max(0, (b.endSec || 0) - (b.startSec || 0));
  totalSec += dur;

  const isOutro = String(b.blueprintPreset || '').endsWith('_outro_endscreen');

  // Topes estrictos de duración por formato y canal
  if (isShort) {
    if (!isOutro && dur > 3.55) {
      errors.push(
        `Short 9:16 — Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo estricto permitido en Shorts: 3.5s.`
      );
    }
  } else if (isBrrumario) {
    if (!isOutro && dur > 5.05) {
      errors.push(
        `Brrumario 16:9 — Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo estricto permitido: 5.0s.`
      );
    }
    if (CARD_TEXT_TYPES.has(b.type) && dur > 4.05) {
      errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo permitido: 4.0s.`);
    }
  } else {
    // Canal B (Experimentos Mentales)
    if (!isOutro && dur > 6.5) {
      errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — supera el fallo duro de 6.5s.`);
    }
    if (CARD_TEXT_TYPES.has(b.type) && dur > 4.05) {
      errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo permitido: 4.0s.`);
    } else if (b.type === 'broll_video' && dur > 5.05) {
      errors.push(`Bloque ${b.id} (broll_video) dura ${dur.toFixed(2)}s — máximo permitido: 5.0s.`);
    } else if (!isOutro && ANIM_GRAPHIC_TYPES.has(b.type) && dur > 6.05) {
      errors.push(`Bloque ${b.id} (${b.type}) dura ${dur.toFixed(2)}s — máximo permitido: 6.0s.`);
    }
  }

  // Regla 2 (Brrumario): Variedad de encuadres — cero wide -> wide seguidos y >= 35% closeup/macro
  const isAnimShot = b.type === 'narrative_animation' || b.type === 'vector_character_scene';
  if (isAnimShot || b.type === 'broll_video') {
    visualShotCount += 1;
    if (b.cameraShot === 'closeup' || b.cameraShot === 'macro') {
      closeupMacroCount += 1;
    }
  }
  if (isBrrumario) {
    if (isAnimShot) {
      const isWide = b.cameraShot === 'wide';
      if (isWide && prevAnimWasWide) {
        errors.push(
          `Encuadre repetido (Plano Teatro Frontal): ${blocks[i - 1]?.id || 'anterior'} -> ${b.id} son dos planos "wide" seguidos.`
        );
      }
      prevAnimWasWide = isWide;
    } else {
      prevAnimWasWide = false;
    }
  }

  // Regla 5 (Brrumario): Cero SFX de app/videojuego en sfxTrigger
  if (isBrrumario && b.sfxTrigger) {
    const lowSfx = String(b.sfxTrigger).toLowerCase();
    for (const bad of FORBIDDEN_BRRUMARIO_SFX) {
      if (lowSfx.includes(bad)) {
        errors.push(
          `SFX de app/videojuego prohibido en Brrumario en ${b.id}: "${b.sfxTrigger}" (solo foley diegético realista).`
        );
      }
    }
  }

  // Regla 6 (Brrumario): Marca unificada "Brrumario" en placas/textos
  if (isBrrumario) {
    for (const field of ['headline', 'accentText', 'phaseSubtitle']) {
      const val = String(b[field] || '');
      if (/par[aá]bolas\s+modernas/i.test(val)) {
        errors.push(
          `Marca inconsistente en ${b.id}.${field}: "${val}" — usa siempre exactamente "Brrumario".`
        );
      }
    }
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

// Cuota mínima de primeros planos / macro (>= 35% en Brrumario)
const closeupRatio = visualShotCount > 0 ? (closeupMacroCount / visualShotCount) * 100 : 0;
if (isBrrumario && visualShotCount > 0 && closeupRatio < 35) {
  errors.push(
    `Variedad de encuadres insuficiente en Brrumario: ${closeupRatio.toFixed(
      1
    )}% de primeros planos/macro (${closeupMacroCount}/${visualShotCount}) — mínimo obligatorio: 35%.`
  );
}

// 3. Densidad mínima obligatoria
const divisor = isShort ? 3.2 : 4.2;
const minBlocks = brief.exactBlockCount ? Number(brief.exactBlockCount) : Math.floor(totalSec / divisor);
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
  )}s | Visual: ${visualRatio.toFixed(1)}% | Closeup/Macro: ${closeupRatio.toFixed(
    1
  )}% | max_consec_broll: ${maxConsecBroll}`
);

for (const w of warnings) console.warn(`[AVISO] ${w}`);
for (const e of errors) console.error(`[ERROR] ${e}`);

if (errors.length > 0) {
  process.exit(1);
}

console.log(
  `[checklist] Storyboard aprobado (${isBrrumario ? 'estándar cinematográfico Brrumario + ' : ''}ritmo, densidad, anti-IA y Content ID OK).`
);
