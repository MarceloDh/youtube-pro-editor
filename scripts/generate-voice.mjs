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

const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();
const forcedProvider = (process.env.TTS_PROVIDER || brief?.tts?.provider || '').toLowerCase();
const useGemini = forcedProvider !== 'edge' && Boolean(geminiApiKey);

// Configuración Gemini 3.8 Flash TTS (Free Tier, voz humana expresiva)
const geminiModel = brief?.tts?.geminiModel || 'gemini-3.8-flash-tts';
const geminiFallbackModel = 'gemini-3.8-flash-lite-tts';
const geminiVoice = brief?.tts?.geminiVoice || 'Charon';

// Configuración fallback edge-tts
const edgeVoice = brief?.tts?.voice || 'es-MX-JorgeNeural';
const baseRate = brief?.tts?.rate || '+0%';

const isParable = brief?.channel === 'parabolas_modernas';
const defaultBaseStyle =
  brief?.tts?.style ||
  (isParable
    ? 'Warm, natural Mexican Spanish male narrator. Calm, cinematic storytelling tone with clear articulation, subtle emotional depth, and studio condenser microphone warmth.'
    : 'Natural, engaging Mexican Spanish male YouTube narrator. Crisp, dynamic, curious storytelling energy with conversational pacing and studio microphone clarity.');

const finalMp3Path = path.join(audioDir, 'voiceover.mp3');
const vttPath = path.join(dataDir, 'subtitles.vtt');

/**
 * Divide el guion soportando:
 * - `[pause:0.5s]` / `[pause:450ms]` (silencios reales FFmpeg)
 * - `[pace:fast]...[/pace]` (ritmo más ágil para secuencias caóticas)
 * - `[pace:tense]...[/pace]` (ritmo más pausado y grave para momentos tensos)
 */
function parseScriptTokens(text) {
  const tokenRegex =
    /\[pause:\s*([0-9.]+)\s*(ms|s)?\s*\]|\[pace:\s*(fast|tense)\s*\]([\s\S]*?)\[\/pace\]/gi;
  const items = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    const plain = text.slice(lastIndex, match.index).trim();
    if (plain) items.push({ kind: 'text', value: plain, rate: baseRate, pace: 'normal' });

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
          rate: pace === 'fast' ? '+5%' : '-3%',
          pace,
        });
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  const tail = text.slice(lastIndex).trim();
  if (tail) items.push({ kind: 'text', value: tail, rate: baseRate, pace: 'normal' });
  return items;
}

/**
 * Divide un bloque largo en fragmentos de ~2,200 caracteres (2-3 min por request)
 * para caber en solo 3-4 llamadas por video (límite Free Tier: 10 req/día).
 */
function splitIntoNaturalChunks(text, maxChars = 2200) {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

  const chunks = [];
  let current = '';
  for (const para of paragraphs) {
    if (current && current.length + 2 + para.length > maxChars) {
      chunks.push(current);
      current = para;
    } else {
      current = current ? `${current}\n\n${para}` : para;
    }
  }
  if (current) chunks.push(current);

  // Si algún párrafo individual supera maxChars, dividir por oraciones
  const finalChunks = [];
  for (const ch of chunks) {
    if (ch.length <= maxChars) {
      finalChunks.push(ch);
      continue;
    }
    const sentences = ch.match(/[^.!?…]+[.!?…]+(?:\s+|$)|[^.!?…]+$/g) || [ch];
    let sub = '';
    for (const s of sentences) {
      const clean = s.trim();
      if (!clean) continue;
      if (sub && sub.length + 1 + clean.length > maxChars) {
        finalChunks.push(sub);
        sub = clean;
      } else {
        sub = sub ? `${sub} ${clean}` : clean;
      }
    }
    if (sub) finalChunks.push(sub);
  }
  return finalChunks;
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

/**
 * Estima timestamps palabra por palabra ponderados por longitud y puntuación
 * dentro de la duración exacta (medida por FFmpeg) de cada fragmento corto.
 */
function alignChunkWords(text, startOffsetSec, durationSec) {
  const tokens = text.split(/\s+/).filter(Boolean);
  if (!tokens.length || durationSec <= 0) return [];

  const weights = tokens.map((w) => {
    const letters = w.replace(/[^\p{L}\p{N}]/gu, '').length;
    let weight = Math.max(2, letters);
    if (/[.!?…]$/.test(w)) weight += 4.5;
    else if (/[,;:]$/.test(w)) weight += 2.2;
    return weight;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;

  const words = [];
  let cursor = startOffsetSec;
  for (let i = 0; i < tokens.length; i++) {
    const span = (weights[i] / totalWeight) * durationSec;
    const end = i === tokens.length - 1 ? startOffsetSec + durationSec : cursor + span;
    words.push({
      word: tokens[i],
      start: Number(cursor.toFixed(3)),
      end: Number(end.toFixed(3)),
    });
    cursor = end;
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

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildGeminiStyle(pace) {
  if (pace === 'fast') {
    return `${defaultBaseStyle} Slightly brisker, energetic pacing with crisp urgency.`;
  }
  if (pace === 'tense') {
    return `${defaultBaseStyle} Slightly slower, lower, contemplative and suspenseful delivery.`;
  }
  return defaultBaseStyle;
}

const exhaustedModels = new Set();

async function synthesizeGeminiChunk(text, pace, outRawWavPath) {
  const modelsToTry = [geminiModel, geminiFallbackModel].filter((m) => !exhaustedModels.has(m));
  let lastError = null;

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
          method: 'POST',
          headers: {
            'x-goog-api-key': geminiApiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model,
            store: false,
            input: [
              {
                type: 'user_input',
                content: [
                  {
                    type: 'text',
                    text,
                    annotations: [
                      {
                        type: 'speech_metadata',
                        style: buildGeminiStyle(pace),
                      },
                    ],
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: {
              speech_config: [{ voice: geminiVoice }],
            },
          }),
        });

        if (res.status === 429 || res.status >= 500) {
          const bodyText = await res.text();
          lastError = new Error(`Gemini TTS HTTP ${res.status} (${model}): ${bodyText.slice(0, 220)}`);
          // Si es límite DIARIO (requests per day), saltar inmediatamente al siguiente modelo sin esperar
          if (/per day|daily/i.test(bodyText)) {
            console.warn(`[voice] Límite diario alcanzado en ${model}; cambiando de modelo...`);
            exhaustedModels.add(model);
            break;
          }
          const waitMs = Math.min(18000, 3000 * attempt * attempt);
          console.warn(`[voice] ${lastError.message} — reintentando en ${waitMs}ms...`);
          await sleep(waitMs);
          continue;
        }

        if (!res.ok) {
          const bodyText = await res.text();
          throw new Error(`Gemini TTS HTTP ${res.status} (${model}): ${bodyText.slice(0, 300)}`);
        }

        const json = await res.json();
        let audioB64 = null;
        for (const step of json.steps || []) {
          if (step.type !== 'model_output') continue;
          for (const part of step.content || []) {
            if (part.type === 'audio' && part.data) {
              audioB64 = part.data;
            }
          }
        }
        if (!audioB64) {
          throw new Error(`Gemini TTS (${model}) no devolvió audio en la respuesta.`);
        }

        fs.writeFileSync(outRawWavPath, Buffer.from(audioB64, 'base64'));
        return model;
      } catch (err) {
        lastError = err;
        if (attempt < 3) {
          await sleep(2000 * attempt);
        }
      }
    }
  }
  throw lastError || new Error('Cuota diaria agotada en modelos Gemini TTS.');
}

async function main() {
  const items = parseScriptTokens(rawScript);
  const textCount = items.filter((i) => i.kind === 'text').length;
  if (textCount === 0) {
    console.error('[voice] El guion no contiene texto locutable.');
    process.exit(1);
  }

  // En modo Gemini Free Tier (10 req/día), fusionar micro-pausas y [pace:...] en bloques grandes de ~2,200 chars
  // para generar un video completo de 8-10 min en solo 3-4 llamadas API.
  const effectiveItems = useGemini
    ? (() => {
        const cleanFull = rawScript
          .replace(/\[pause:\s*[0-9.]+\s*(?:ms|s)?\s*\]/gi, ' ... ')
          .replace(/\[\/?pace(?::\s*(?:fast|tense))?\s*\]/gi, '')
          .replace(/[ \t]+/g, ' ')
          .trim();
        return splitIntoNaturalChunks(cleanFull, 2200).map((chunk) => ({
          kind: 'text',
          value: chunk,
          rate: baseRate,
          pace: 'normal',
        }));
      })()
    : items;

  if (useGemini) {
    console.log(
      `[voice] Generando locución natural con Gemini 3.8 TTS (${geminiModel} -> ${geminiFallbackModel}, voz=${geminiVoice}, ${effectiveItems.length} bloque(s) Free Tier)...`
    );
  } else {
    console.log(
      `[voice] Generando ${textCount} segmento(s) con edge-tts fallback (${edgeVoice}, baseRate=${baseRate})...`
    );
  }

  const concatEntries = [];
  const allWords = [];
  let cumulativeOffsetSec = 0;
  let segCounter = 0;

  try {
    for (const item of effectiveItems) {
      if (item.kind === 'text') {
        if (useGemini) {
          const chunks = [item.value];
          for (let ci = 0; ci < chunks.length; ci++) {
            const chunkText = chunks[ci];
            segCounter += 1;
            const idx = String(segCounter).padStart(3, '0');
            const rawWavPath = path.join(segmentsDir, `seg_${idx}_raw.wav`);
            const wavPath = path.join(segmentsDir, `seg_${idx}.wav`);

            const usedModel = await synthesizeGeminiChunk(chunkText, item.pace, rawWavPath);
            execFileSync(
              'ffmpeg',
              ['-y', '-i', rawWavPath, '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', wavPath],
              { stdio: 'pipe' }
            );

            const segDur = getAudioDurationSec(wavPath);
            allWords.push(...alignChunkWords(chunkText, cumulativeOffsetSec, segDur));
            concatEntries.push(wavPath);
            cumulativeOffsetSec += segDur;
            console.log(
              `[voice]   bloque ${idx}/${effectiveItems.length} (${usedModel}, ${segDur.toFixed(2)}s, ${chunkText.length} chars)`
            );

            if (segCounter < effectiveItems.length) {
              await sleep(1500);
            }
          }
        } else {
          segCounter += 1;
          const idx = String(segCounter).padStart(3, '0');
          const txtPath = path.join(segmentsDir, `seg_${idx}.txt`);
          const mp3Path = path.join(segmentsDir, `seg_${idx}.mp3`);
          const wavPath = path.join(segmentsDir, `seg_${idx}.wav`);
          const segVttPath = path.join(segmentsDir, `seg_${idx}.vtt`);

          fs.writeFileSync(txtPath, item.value, 'utf8');
          const baseArgs = [
            '--voice',
            edgeVoice,
            `--rate=${item.rate}`,
            '--file',
            txtPath,
            '--write-media',
            mp3Path,
            '--write-subtitles',
            segVttPath,
          ];

          execFileSync('edge-tts', baseArgs, { stdio: 'inherit' });

          execFileSync(
            'ffmpeg',
            ['-y', '-i', mp3Path, '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', wavPath],
            { stdio: 'pipe' }
          );

          const segDur = getAudioDurationSec(wavPath);
          const segVtt = fs.existsSync(segVttPath) ? fs.readFileSync(segVttPath, 'utf8') : '';
          allWords.push(...parseVttToWords(segVtt, cumulativeOffsetSec));
          concatEntries.push(wavPath);
          cumulativeOffsetSec += segDur;
        }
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
        'highpass=f=70,lowshelf=g=2.0:f=180,acompressor=threshold=-19dB:ratio=2:attack=20:release=200,loudnorm=I=-14:TP=-1.5:LRA=11',
        '-ar',
        '44100',
        '-b:a',
        '192k',
        finalMp3Path,
      ],
      { stdio: 'pipe' }
    );
    console.log(
      `[voice] Audio unido (${useGemini ? 'Gemini 3.8 TTS' : 'edge-tts'}) con pausas reales y -14 LUFS.`
    );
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
    language: 'es',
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
}

main().catch((err) => {
  console.error('[voice] Error fatal:', err);
  process.exit(1);
});
