import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, readJson, ROOT_DIR, writeJson } from './lib/env.mjs';

loadEnv();

const library = readJson('src/data/memes-library.json', {
  videoMemes: [],
  petMemes: [],
});
const manifest = readJson('src/data/assets-manifest.json', {
  generatedAt: null,
  voiceover: null,
  broll: {},
  music: [],
  memes: {},
  pets: {},
  textures: [],
});

ensureDir(path.join(ROOT_DIR, 'public/memes/pets'));

for (const meme of library.videoMemes || []) {
  const fullPath = path.join(ROOT_DIR, 'public', meme.file);
  if (!fs.existsSync(fullPath) && meme.sourceUrl) {
    ensureDir(path.dirname(fullPath));
    try {
      const args = [
        '-f',
        'bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]',
        '--force-keyframes-at-cuts',
        '-o',
        fullPath,
      ];
      if (meme.section) args.push('--download-sections', meme.section);
      args.push(meme.sourceUrl);
      execFileSync('yt-dlp', args, { stdio: 'inherit' });
    } catch (err) {
      console.warn(`[memes] No se pudo descargar ${meme.id} con yt-dlp: ${err.message}`);
    }
  }
  if (fs.existsSync(fullPath)) {
    manifest.memes[meme.id] = meme.file;
  }
}

for (const pet of library.petMemes || []) {
  const fullPath = path.join(ROOT_DIR, 'public', pet.file);
  if (!fs.existsSync(fullPath) && pet.sourceUrl) {
    ensureDir(path.dirname(fullPath));
    try {
      const res = await fetch(pet.sourceUrl);
      if (res.ok) {
        fs.writeFileSync(fullPath, Buffer.from(await res.arrayBuffer()));
      }
    } catch (err) {
      console.warn(`[memes] No se pudo descargar pet meme ${pet.id}: ${err.message}`);
    }
  }
  if (fs.existsSync(fullPath)) {
    manifest.pets[pet.emotion] = pet.file;
  }
}

manifest.generatedAt = new Date().toISOString();
writeJson('src/data/assets-manifest.json', manifest);
console.log(
  `[memes] Indexados: ${Object.keys(manifest.memes).length} video memes, ${Object.keys(manifest.pets).length} pet memes.`
);
