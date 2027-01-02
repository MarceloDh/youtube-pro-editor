import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, ROOT_DIR, writeJson } from './lib/env.mjs';

loadEnv();

const apiKey = (process.env.GEMINI_API_KEY || '').trim();
if (!apiKey) {
  console.error('[pm07-reel-voice] Falta GEMINI_API_KEY en .env');
  process.exit(1);
}

const reelScript = [
  'Durante cuatro años, Sebastián subió cada noche a encender el faro del acantilado.',
  'En mil cuatrocientas sesenta noches seguidas, ningún barco tocó su bocina para darle las gracias.',
  'Cansado del silencio, pensó que a nadie le importaba... y bajó la palanca de latón.',
  'La luz murió de golpe. Y dos millas mar adentro, un barco quedó ciego frente a las rocas.',
  'Cuando una sirena desesperada retumbó en la niebla, Sebastián corrió escaleras arriba y encendió la mecha en el último segundo.',
  'El barco esquivó los arrecifes y siguió de largo sin aplaudir.',
  'Al amanecer entendió la verdad: ningún barco se detiene en una tormenta a gritar gracias. Están ocupados sobreviviendo... gracias a tu luz.',
  'Mira la historia completa aquí abajo en Brrumario.',
].join(' ');

const style =
  'Warm, authentic Chilean Spanish male narrator. Cinematic, emotionally gripping short-form storytelling pace with clear pauses, crisp diction, and studio condenser microphone warmth.';

const models = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];
let audioBuf = null;

for (const model of models) {
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'x-goog-api-key': apiKey,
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
              text: reelScript,
              annotations: [{ type: 'speech_metadata', style }],
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ voice: 'Charon' }],
      },
    }),
  });

  if (!res.ok) {
    const errTxt = await res.text();
    console.warn(`[pm07-reel-voice] ${model} HTTP ${res.status}: ${errTxt.slice(0, 180)}`);
    continue;
  }

  const json = await res.json();
  for (const step of json.steps || []) {
    if (step.type !== 'model_output') continue;
    for (const part of step.content || []) {
      if (part.type === 'audio' && part.data) {
        audioBuf = Buffer.from(part.data, 'base64');
      }
    }
  }
  if (audioBuf) {
    console.log(`[pm07-reel-voice] Audio generado con ${model} (${audioBuf.length} bytes)`);
    break;
  }
}

if (!audioBuf) {
  console.error('[pm07-reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawWav = path.join(audioDir, '.pm07_reel_raw.wav');
const outMp3 = path.join(audioDir, 'pm07_reel_voice.mp3');
fs.writeFileSync(rawWav, audioBuf);

// Regla 5 Brrumario: Voz protagonista normalizada a -15 LUFS
execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i', rawWav,
    '-af', 'highpass=f=70,lowshelf=g=2.0:f=180,acompressor=threshold=-19dB:ratio=2:attack=20:release=200,loudnorm=I=-15:TP=-1.5:LRA=11',
    '-ar', '44100',
    '-ac', '2',
    '-b:a', '192k',
    outMp3,
  ],
  { stdio: 'pipe' }
);
fs.unlinkSync(rawWav);

// Medir duración exacta + detectar inicio/fin de habla con ffmpeg silencedetect
const probe = spawnSync('ffmpeg', ['-i', outMp3, '-af', 'silencedetect=noise=-38dB:d=0.22', '-f', 'null', '-'], {
  encoding: 'utf8',
  stdio: ['ignore', 'ignore', 'pipe'],
});
const stderr = probe.stderr || '';
const durMatch = stderr.match(/Duration:\s*(\d{2}):(\d{2}):(\d{2}(?:\.\d+)?)/);
const durationSec = durMatch
  ? Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3])
  : 46.0;

// Detectar si hay silencio inicial o final para no desplazar subtítulos
let speechStart = 0.08;
let speechEnd = Math.max(1, durationSec - 0.25);
const silStarts = [...stderr.matchAll(/silence_start:\s*([0-9.]+)/g)].map((m) => Number(m[1]));
const silEnds = [...stderr.matchAll(/silence_end:\s*([0-9.]+)/g)].map((m) => Number(m[1]));
if (silStarts.length && silStarts[0] < 0.15 && silEnds.length) {
  speechStart = Math.max(0.05, silEnds[0]);
}
if (silStarts.length && silStarts[silStarts.length - 1] > durationSec - 1.5) {
  speechEnd = silStarts[silStarts.length - 1];
}

// Alinear palabras ponderadas por sílabas y puntuación dentro de [speechStart, speechEnd]
const tokens = reelScript.split(/\s+/).filter(Boolean);
const weights = tokens.map((w) => {
  const letters = w.replace(/[^\p{L}\p{N}]/gu, '').length;
  let wt = Math.max(2, letters);
  if (/[.!?…]$/.test(w)) wt += 5.2;
  else if (/[,;:]$/.test(w)) wt += 2.4;
  return wt;
});
const totalW = weights.reduce((a, b) => a + b, 0) || 1;
const activeSpan = Math.max(1, speechEnd - speechStart);

let cursor = speechStart;
const words = tokens.map((word, idx) => {
  const span = (weights[idx] / totalW) * activeSpan;
  const end = idx === tokens.length - 1 ? speechEnd : cursor + span;
  const item = {
    word,
    start: Number(cursor.toFixed(3)),
    end: Number(end.toFixed(3)),
  };
  cursor = end;
  return item;
});

writeJson('src/data/pm07_reel_transcript.json', {
  language: 'es',
  durationSec: Number(durationSec.toFixed(2)),
  words,
});

console.log(`[pm07-reel-voice] OK: ${outMp3} (${durationSec.toFixed(2)}s, ${words.length} palabras en pm07_reel_transcript.json)`);
