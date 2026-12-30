import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, ROOT_DIR } from './lib/env.mjs';

loadEnv();

const apiKey = (process.env.GEMINI_API_KEY || '').trim();
if (!apiKey) {
  console.error('[pm04-reel-voice] Falta GEMINI_API_KEY en .env');
  process.exit(1);
}

const reelScript = [
  'Imagina llegar agotado, bajo la lluvia, a un hotel de mil puertas... donde el recepcionista te entrega dos llaves.',
  'Una abre la habitación ciento uno: cama tibia, chimenea encendida y silencio. Pero si cierras esa puerta, pierdes el resto del hotel.',
  'La otra es la llave maestra: puedes entrar a las mil habitaciones para mirar, pero jamás quedarte a dormir.',
  'Julián eligió la llave maestra. Subió al piso diez, al cincuenta, al setenta... cada cuarto era mejor, pero siempre sentía que el siguiente sería perfecto.',
  'Al llegar al piso cien vio una suite de mármol y oro... pero antes de tocar la cama, sonó la campana del amanecer.',
  'El check-out había llegado. Pasó toda su noche en el pasillo cuidando mil puertas abiertas... sin dormir en ninguna.',
  'Si quieres ver la historia completa de Julián, entra al video relacionado aquí en Brrumario.',
].join(' ');

const style =
  'Warm, authentic Chilean Spanish male narrator. Engaging, cinematic short-form storytelling pace with crisp diction, subtle noir gravity, emotional depth, and studio condenser microphone warmth.';

const models = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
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
    console.warn(`[pm04-reel-voice] ${model} HTTP ${res.status}: ${errTxt.slice(0, 180)}`);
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
    console.log(`[pm04-reel-voice] Audio limpio generado con ${model} (${audioBuf.length} bytes)`);
    break;
  }
}

if (!audioBuf) {
  console.error('[pm04-reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawWav = path.join(audioDir, '.pm04_reel_raw.wav');
const outMp3 = path.join(audioDir, 'pm04_reel_voice.mp3');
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

const probe = execFileSync(
  'ffprobe',
  ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', outMp3],
  { encoding: 'utf-8' }
).trim();
console.log(`[pm04-reel-voice] Guardado: ${outMp3} | Duration: ${probe}s`);
