import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, ROOT_DIR } from './lib/env.mjs';

loadEnv();

const apiKey = (process.env.GEMINI_API_KEY || '').trim();
if (!apiKey) {
  console.error('[reel-voice] Falta GEMINI_API_KEY en .env');
  process.exit(1);
}

const reelScript = [
  'Imagina un pueblo donde no existe el dinero: cada mañana tu reloj de bolsillo marca exactamente doce horas doradas.',
  'Martín regalaba las suyas cada vez que alguien decía «solo un favorcito rápido», solo por miedo a quedar mal.',
  'Poco a poco su reloj se volvió gris... hasta que un martes vio su reflejo en un escaparate: estaba casi transparente.',
  'Cuando por fin pidió ayuda, le cerraron la puerta en la cara.',
  'Solo Sofía le dijo la verdad: «Tú te abandonaste hace meses para que nadie se enojara contigo».',
  'Al día siguiente, cuando volvieron a tocar su puerta, Martín sacó la mano vacía y dijo simplemente: «Hoy no puedo».',
  'Hubo silencio... y luego su reloj volvió a sonar: tic, tac.',
  'Si quieres ver la historia completa de Martín, entra al video relacionado aquí en Brrumario.',
].join(' ');

const style =
  'Warm, authentic Chilean Spanish male narrator. Engaging, cinematic short-form storytelling pace with crisp diction, emotional depth, and studio condenser microphone warmth.';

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
    console.warn(`[reel-voice] ${model} HTTP ${res.status}: ${errTxt.slice(0, 180)}`);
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
    console.log(`[reel-voice] Audio limpio generado con ${model} (${audioBuf.length} bytes)`);
    break;
  }
}

if (!audioBuf) {
  console.error('[reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawWav = path.join(audioDir, '.pm03_reel_raw.wav');
const outMp3 = path.join(audioDir, 'pm03_reel_voice.mp3');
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

console.log('[reel-voice] Guardado correctamente:', outMp3);
