import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, ROOT_DIR } from './lib/env.mjs';

loadEnv();

const apiKey = (process.env.GEMINI_API_KEY || '').trim();
if (!apiKey) {
  console.error('[pm06-reel-voice] Falta GEMINI_API_KEY en .env');
  process.exit(1);
}

const reelScript = [
  'Cada treinta y uno de diciembre repetimos la misma promesa: a partir de mañana voy a ser una persona completamente nueva.',
  'Pero la paradoja del Barco de Teseo esconde por qué casi todas las metas de Año Nuevo mueren antes de febrero.',
  'Si a un barco le cambias una tabla podrida por una nueva mientras navega, termina renovado por completo sin dejar de flotar.',
  'En cambio, si intentas arrancar las quince tablas al mismo tiempo a las doce en punto... el barco se hunde en el mar.',
  'No te hundas esta medianoche intentando cambiarlo todo de golpe. Elige una sola tabla, clávala con calma y suelta amarras.',
  'Feliz Año Nuevo. Si quieres ver la historia completa de Mateo, entra al video relacionado aquí en Brrumario.',
].join(' ');

const style =
  'Warm, authentic Chilean Spanish male narrator. Engaging, heartfelt New Year short-form storytelling pace with crisp diction, emotional depth, and studio condenser microphone warmth.';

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
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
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
    console.warn(`[pm06-reel-voice] ${model} HTTP ${res.status}: ${errTxt.slice(0, 180)}`);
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
    console.log(`[pm06-reel-voice] Audio limpio generado con ${model} (${audioBuf.length} bytes)`);
    break;
  }
}

if (!audioBuf) {
  console.error('[pm06-reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawWav = path.join(audioDir, '.pm06_reel_raw.wav');
const outMp3 = path.join(audioDir, 'pm06_reel_voice.mp3');
fs.writeFileSync(rawWav, audioBuf);

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-i', rawWav,
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9',
    '-ar', '44100',
    '-ac', '2',
    '-b:a', '192k',
    outMp3,
  ],
  { stdio: 'pipe' }
);
fs.unlinkSync(rawWav);

console.log('[pm06-reel-voice] Guardado correctamente:', outMp3);
