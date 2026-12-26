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

const brief = readJson('src/data/project-brief.json');
const storyboard = readJson('src/data/storyboard.json');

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

// 2. Regla 75/25, cero dos kinetic_type seguidos, máximo 4 palabras por kinetic_type y cero repetición de assets
const blocks = storyboard.blocks || [];
let totalSec = 0;
let textOnlySec = 0;
const seenAssets = new Set();

for (let i = 0; i < blocks.length; i++) {
  const b = blocks[i];
  const dur = Math.max(0, (b.endSec || 0) - (b.startSec || 0));
  totalSec += dur;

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

  if (b.assetId) {
    if (seenAssets.has(b.assetId)) {
      errors.push(`Asset repetido en storyboard: "${b.assetId}" (bloque ${b.id})`);
    }
    seenAssets.add(b.assetId);
  }
}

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
  `[checklist] Bloques: ${blocks.length} | Duración: ${totalSec.toFixed(
    1
  )}s | Visual: ${visualRatio.toFixed(1)}%`
);

for (const w of warnings) console.warn(`[AVISO] ${w}`);
for (const e of errors) console.error(`[ERROR] ${e}`);

if (errors.length > 0) {
  process.exit(1);
}

console.log('[checklist] Storyboard aprobado (regla 75/25 y anti-IA verificadas).');
