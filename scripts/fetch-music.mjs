import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, readJson, ROOT_DIR, writeJson } from './lib/env.mjs';

loadEnv();

const brief = readJson('src/data/project-brief.json');
const catalog = readJson('src/data/music-catalog.json', { tracks: [] });
const manifest = readJson('src/data/assets-manifest.json', {
  generatedAt: null,
  voiceover: null,
  broll: {},
  music: [],
  memes: {},
  pets: {},
  textures: [],
});

const mood = brief?.musicMood || 'chill_lofi';
const musicOutDir = path.join(ROOT_DIR, 'public/music', mood);
const outDir = path.join(ROOT_DIR, 'out');
ensureDir(musicOutDir);
ensureDir(outDir);

const credits = [];
const selectedTracks = [];

// 1. Si existe biblioteca local Recursos/Canciones, seleccionar pistas de riesgo bajo del mood
const localSourceDir = path.join(ROOT_DIR, 'Recursos/Canciones');
if (fs.existsSync(localSourceDir)) {
  const safeMatches = (catalog.tracks || []).filter(
    (t) => t.mood === mood && t.copyrightRisk === 'bajo'
  );
  const fallbackSafe =
    safeMatches.length > 0
      ? safeMatches
      : (catalog.tracks || []).filter((t) => t.copyrightRisk === 'bajo').slice(0, 2);

  for (const track of fallbackSafe.slice(0, 3)) {
    const src = path.join(localSourceDir, track.file);
    if (!fs.existsSync(src)) continue;
    const safeName = track.file.replace(/[^a-zA-Z0-9._-]+/g, '_');
    const dest = path.join(musicOutDir, safeName);
    if (!fs.existsSync(dest)) {
      fs.copyFileSync(src, dest);
    }
    selectedTracks.push({
      file: `music/${mood}/${safeName}`,
      mood,
      credit: `${track.file} — ${track.source}`,
    });
    credits.push(`Música: ${track.file} (${track.source})`);
  }
}

// 2. Si hay FREESOUND_API_KEY (útil en GitHub Actions donde Recursos/ no se sube), descargar CC0
const freesoundKey = process.env.FREESOUND_API_KEY;
if (selectedTracks.length === 0 && freesoundKey) {
  const queryMap = {
    chill_lofi: 'lofi chill background music',
    divertido_gaming: 'upbeat playful background loop',
    tension_terror: 'dark suspense ambient drone',
    epico_accion: 'cinematic epic percussion',
    melancolico_dramatico: 'emotional piano ambient',
  };
  const q = queryMap[mood] || 'background music loop';
  const url = `https://freesound.org/apiv2/search/text/?query=${encodeURIComponent(
    q
  )}&filter=license:"Creative Commons 0" duration:[30 TO 240]&fields=id,name,previews,username,license&page_size=3&token=${encodeURIComponent(
    freesoundKey
  )}`;
  try {
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      for (const item of data.results || []) {
        const mp3Url = item.previews?.['preview-hq-mp3'];
        if (!mp3Url) continue;
        const filename = `freesound_${item.id}.mp3`;
        const dest = path.join(musicOutDir, filename);
        const audioRes = await fetch(mp3Url);
        if (audioRes.ok) {
          fs.writeFileSync(dest, Buffer.from(await audioRes.arrayBuffer()));
          selectedTracks.push({
            file: `music/${mood}/${filename}`,
            mood,
            credit: `${item.name} by ${item.username} (${item.license})`,
          });
          credits.push(`Música (CC0): ${item.name} — ${item.username} (Freesound #${item.id})`);
        }
      }
    }
  } catch (err) {
    console.warn(`[music] No se pudo consultar Freesound: ${err.message}`);
  }
}

manifest.music = selectedTracks;
manifest.generatedAt = new Date().toISOString();
writeJson('src/data/assets-manifest.json', manifest);

const creditsHeader = [
  `Créditos de audio — ${brief?.episodeId || 'episodio'}`,
  `Generado: ${new Date().toISOString()}`,
  '---',
  ...(credits.length ? credits : ['Sin pistas externas con crédito requerido.']),
].join('\n');

fs.writeFileSync(path.join(outDir, 'credits.txt'), creditsHeader + '\n', 'utf8');
console.log(
  `[music] ${selectedTracks.length} pista(s) preparadas para mood="${mood}" y out/credits.txt actualizado.`
);
