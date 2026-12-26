import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, readJson, ROOT_DIR, writeJson } from './lib/env.mjs';

loadEnv();

const brief = readJson('src/data/project-brief.json');
const storyboard = readJson('src/data/storyboard.json', { blocks: [] });
const manifest = readJson('src/data/assets-manifest.json', {
  generatedAt: null,
  voiceover: null,
  broll: {},
  music: [],
  memes: {},
  pets: {},
  textures: [],
});

const orientation = brief?.format === '9:16' ? 'portrait' : 'landscape';
const brollDir = path.join(ROOT_DIR, 'public/broll');
ensureDir(brollDir);

const brollBlocks = (storyboard.blocks || []).filter(
  (b) => b.type === 'broll_video' && b.brollQuery && b.assetId
);

if (brollBlocks.length === 0) {
  console.log('[broll] No hay bloques broll_video con brollQuery en storyboard.json.');
  process.exit(0);
}

const pexelsKey = process.env.PEXELS_API_KEY;
const pixabayKey = process.env.PIXABAY_API_KEY;

if (!pexelsKey && !pixabayKey) {
  console.warn(
    '[broll] Define PEXELS_API_KEY o PIXABAY_API_KEY en .env (o GitHub Secrets) para descargar B-roll real.'
  );
  process.exit(0);
}

const usedVideoIds = new Set();

async function searchPexels(query) {
  const url = `https://api.pexels.com/videos/search?query=${encodeURIComponent(
    query
  )}&orientation=${orientation}&per_page=8`;
  const res = await fetch(url, { headers: { Authorization: pexelsKey } });
  if (!res.ok) throw new Error(`Pexels HTTP ${res.status}`);
  const data = await res.json();
  for (const video of data.videos || []) {
    const uid = `pexels_${video.id}`;
    if (usedVideoIds.has(uid)) continue;
    const files = (video.video_files || [])
      .filter((f) => f.file_type === 'video/mp4' && f.width <= 1920)
      .sort((a, b) => (b.width || 0) - (a.width || 0));
    if (files[0]?.link) {
      usedVideoIds.add(uid);
      return files[0].link;
    }
  }
  return null;
}

async function searchPixabay(query) {
  const url = `https://pixabay.com/api/videos/?key=${encodeURIComponent(
    pixabayKey
  )}&q=${encodeURIComponent(query)}&per_page=8`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Pixabay HTTP ${res.status}`);
  const data = await res.json();
  for (const hit of data.hits || []) {
    const uid = `pixabay_${hit.id}`;
    if (usedVideoIds.has(uid)) continue;
    const link = hit.videos?.medium?.url || hit.videos?.large?.url;
    if (link) {
      usedVideoIds.add(uid);
      return link;
    }
  }
  return null;
}

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status})`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

for (const block of brollBlocks) {
  const outPath = path.join(brollDir, `${block.assetId}.mp4`);
  const relPath = `broll/${block.assetId}.mp4`;

  if (fs.existsSync(outPath)) {
    manifest.broll[block.assetId] = relPath;
    console.log(`[broll] Ya existe ${relPath}, omitiendo descarga.`);
    continue;
  }

  let videoUrl = null;
  try {
    if (pexelsKey) videoUrl = await searchPexels(block.brollQuery);
    if (!videoUrl && pixabayKey) videoUrl = await searchPixabay(block.brollQuery);
  } catch (err) {
    console.error(`[broll] Error buscando "${block.brollQuery}": ${err.message}`);
    continue;
  }

  if (!videoUrl) {
    console.warn(`[broll] Sin resultados para "${block.brollQuery}"`);
    continue;
  }

  const rawPath = path.join(brollDir, `${block.assetId}.raw.mp4`);
  console.log(`[broll] Descargando ${block.assetId} ("${block.brollQuery}")...`);
  await downloadFile(videoUrl, rawPath);

  // Normalizar a 30 fps sin audio (-r 30 -an)
  try {
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-i',
        rawPath,
        '-r',
        '30',
        '-an',
        '-c:v',
        'libx264',
        '-preset',
        'veryfast',
        '-pix_fmt',
        'yuv420p',
        outPath,
      ],
      { stdio: 'pipe' }
    );
    fs.unlinkSync(rawPath);
  } catch {
    fs.renameSync(rawPath, outPath);
  }

  manifest.broll[block.assetId] = relPath;
}

manifest.generatedAt = new Date().toISOString();
writeJson('src/data/assets-manifest.json', manifest);
console.log('[broll] Manifiesto actualizado.');
