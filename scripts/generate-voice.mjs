import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, readJson, ROOT_DIR, writeJson } from './lib/env.mjs';

loadEnv();

const brief = readJson('src/data/project-brief.json');
const scriptPath = path.join(ROOT_DIR, 'src/data/script.txt');
if (!fs.existsSync(scriptPath)) {
  console.error('[voice] No se encontró src/data/script.txt');
  process.exit(1);
}

const rawScript = fs.readFileSync(scriptPath, 'utf8').trim();
const audioDir = path.join(ROOT_DIR, 'public/audio');
const segmentsDir = path.join(audioDir, '.segments');
const dataDir = path.join(ROOT_DIR, 'src/data');
ensureDir(audioDir);
ensureDir(segmentsDir);
ensureDir(dataDir);

const voice = brief?.tts?.voice || 'es-ES-AlvaroNeural';
const baseRate = brief?.tts?.rate || '+0%';

const finalMp3Path = path.join(audioDir, 'voiceover.mp3');
const vttPath = path.join(dataDir, 'subtitles.vtt');

/**
 * Divide el guion soportando:
 * - `[pause:0.5s]` / `[pause:400ms]` (silencios reales FFmpeg)
 * - `[pace:fast]...[/pace]` (+6% velocidad para secuencias caóticas)
 * - `[pace:tense]...[/pace]` (-4% velocidad, -3Hz pitch para momentos tensos)
 */
function parseScriptTokens(text) {
  const tokenRegex =
    /\[pause:\s*([0-9.]+)\s*(ms|s)?\s*\]|\[pace:\s*(fast|tense)\s*\]([\s\S]*?)\[\/pace\]/gi;
  const items = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    const plain = text.slice(lastIndex, match.index).trim();
    if (plain) items.push({ kind: 'text', value: plain, rate: baseRate, pitch: null });

    if (match[1] !== undefined) {
      const num = Number(match[1]);
      const unit = (match[2] || 's').toLowerCase();
      const sec = unit === 'ms' ? num / 1000 : num;
      if (Number.isFinite(sec) && sec > 0) {
        items.push({ kind: 'pause', durationSec: Math.min(3, Math.max(0.1, sec)) });
      }
    } else if (match[3] && match[4]) {
      const pace = match[3].toLowerCase();
      const chunk = match[4].trim();
      if (chunk) {
        items.push({
          kind: 'text',
          value: chunk,
          rate: pace === 'fast' ? '+6%' : '-4%',
          pitch: pace === 'tense' ? '-3Hz' : null,
        });
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  const tail = text.slice(lastIndex).trim();
  if (tail) items.push({ kind: 'text', value: tail, rate: baseRate, pitch: null });
  return items;
}

function getAudioDurationSec(filePath) {
  const res = spawnSync('ffmpeg', ['-i', filePath, '-f', 'null', '-'], {
    encoding: 'utf8',
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const stderr = res.stderr || '';
  const match = stderr.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2}(?:\.\d+)?)/);
  if (!match) return 0;
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
}

function parseTimestamp(ts) {
  const parts = ts.trim().replace(',', '.').split(':');
  const nums = parts.map(Number);
  if (nums.length === 3) return nums[0] * 3600 + nums[1] * 60 + nums[2];
  if (nums.length === 2) return nums[0] * 60 + nums[1];
  return Number(ts) || 0;
}

function parseVttToWords(vttContent, offsetSec = 0) {
  const words = [];
  const lines = vttContent.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(
      /(\d{2}:\d{2}:\d{2}[.,]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[.,]\d{3})/
    );
    if (!match) continue;
    const start = parseTimestamp(match[1]) + offsetSec;
    const end = parseTimestamp(match[2]) + offsetSec;
    const textLines = [];
    i++;
    while (i < lines.length && lines[i].trim() !== '') {
      textLines.push(lines[i].trim());
      i++;
    }
    const cueText = textLines.join(' ').replace(/<[^>]+>/g, '').trim();
    if (!cueText) continue;
    const tokens = cueText.split(/\s+/);
    const step = (end - start) / Math.max(1, tokens.length);
    tokens.forEach((word, idx) => {
      words.push({
        word,
        start: Number((start + idx * step).toFixed(3)),
        end: Number((start + (idx + 1) * step).toFixed(3)),
      });
    });
  }
  return words;
}

function formatVttTime(sec) {
  const safe = Math.max(0, sec);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const rem = safe % 60;
  const whole = Math.floor(rem);
  const ms = Math.round((rem - whole) * 1000);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(
    whole
  ).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

const items = parseScriptTokens(rawScript);
const textCount = items.filter((i) => i.kind === 'text').length;
if (textCount === 0) {
  console.error('[voice] El guion no contiene texto locutable.');
  process.exit(1);
}

console.log(
  `[voice] Generando ${textCount} segmento(s) dinámicos con edge-tts (${voice}, baseRate=${baseRate})...`
);

const concatEntries = [];
const allWords = [];
let cumulativeOffsetSec = 0;
let segCounter = 0;

try {
  for (const item of items) {
    if (item.kind === 'text') {
      segCounter += 1;
      const idx = String(segCounter).padStart(3, '0');
      const txtPath = path.join(segmentsDir, `seg_${idx}.txt`);
      const mp3Path = path.join(segmentsDir, `seg_${idx}.mp3`);
      const wavPath = path.join(segmentsDir, `seg_${idx}.wav`);
      const segVttPath = path.join(segmentsDir, `seg_${idx}.vtt`);

      fs.writeFileSync(txtPath, item.value, 'utf8');
      const baseArgs = [
        '--voice',
        voice,
        `--rate=${item.rate}`,
        '--file',
        txtPath,
        '--write-media',
        mp3Path,
        '--write-subtitles',
        segVttPath,
      ];

      try {
        const args = item.pitch ? [...baseArgs, `--pitch=${item.pitch}`] : baseArgs;
        execFileSync('edge-tts', args, { stdio: 'inherit' });
      } catch {
        // Fallback automático sin --pitch si algún entorno rechaza el flag
        execFileSync('edge-tts', baseArgs, { stdio: 'inherit' });
      }

      execFileSync(
        'ffmpeg',
        ['-y', '-i', mp3Path, '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', wavPath],
        { stdio: 'pipe' }
      );

      const segDur = getAudioDurationSec(wavPath);
      const segVtt = fs.existsSync(segVttPath)
        ? fs.readFileSync(segVttPath, 'utf8')
        : '';
      allWords.push(...parseVttToWords(segVtt, cumulativeOffsetSec));
      concatEntries.push(wavPath);
      cumulativeOffsetSec += segDur;
    } else if (item.kind === 'pause') {
      segCounter += 1;
      const idx = String(segCounter).padStart(3, '0');
      const silenceWav = path.join(segmentsDir, `pause_${idx}.wav`);
      execFileSync(
        'ffmpeg',
        [
          '-y',
          '-f',
          'lavfi',
          '-i',
          'anullsrc=r=44100:cl=stereo',
          '-t',
          item.durationSec.toFixed(3),
          '-c:a',
          'pcm_s16le',
          silenceWav,
        ],
        { stdio: 'pipe' }
      );
      concatEntries.push(silenceWav);
      cumulativeOffsetSec += item.durationSec;
    }
  }

  const listPath = path.join(segmentsDir, 'concat.txt');
  fs.writeFileSync(
    listPath,
    concatEntries.map((p) => `file '${p.replace(/\\/g, '/').replace(/'/g, "'\\''")}'`).join('\n') +
      '\n',
    'utf8'
  );

  const mergedWav = path.join(segmentsDir, 'merged.wav');
  execFileSync(
    'ffmpeg',
    ['-y', '-f', 'concat', '-safe', '0', '-i', listPath, '-c', 'copy', mergedWav],
    { stdio: 'pipe' }
  );

  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      mergedWav,
      '-af',
      'highpass=f=75,acompressor=threshold=-18dB:ratio=2.5:attack=15:release=180,loudnorm=I=-14:TP=-1.5:LRA=11',
      '-ar',
      '44100',
      '-b:a',
      '192k',
      finalMp3Path,
    ],
    { stdio: 'pipe' }
  );
  console.log('[voice] Audio unido con ritmo dinámico, pausas reales y -14 LUFS.');
} finally {
  fs.rmSync(segmentsDir, { recursive: true, force: true });
}

const vttLines = ['WEBVTT', ''];
for (let i = 0; i < allWords.length; i += 6) {
  const slice = allWords.slice(i, i + 6);
  vttLines.push(String(Math.floor(i / 6) + 1));
  vttLines.push(
    `${formatVttTime(slice[0].start)} --> ${formatVttTime(slice[slice.length - 1].end)}`
  );
  vttLines.push(slice.map((w) => w.word).join(' '));
  vttLines.push('');
}
fs.writeFileSync(vttPath, vttLines.join('\n'), 'utf8');

const durationSec = Number(
  Math.max(
    cumulativeOffsetSec,
    allWords.length ? allWords[allWords.length - 1].end + 0.35 : 10
  ).toFixed(2)
);

writeJson('src/data/transcript.json', {
  language: voice.slice(0, 2),
  durationSec,
  words: allWords,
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
manifest.generatedAt = new Date().toISOString();
manifest.voiceover = 'audio/voiceover.mp3';
writeJson('src/data/assets-manifest.json', manifest);

console.log(
  `[voice] Listo: ${allWords.length} palabras sincronizadas (${durationSec}s) en src/data/transcript.json`
);
