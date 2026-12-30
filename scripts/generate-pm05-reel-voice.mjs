import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ensureDir, loadEnv, ROOT_DIR } from './lib/env.mjs';

loadEnv();

const apiKey = (process.env.GEMINI_API_KEY || '').trim();
if (!apiKey) {
  console.error('[pm05-reel-voice] Falta GEMINI_API_KEY en .env');
  process.exit(1);
}

const reelScript = [
  'Imagina subir a un tren nocturno que cruza montañas nevadas, donde todos repiten el mismo rumor: la verdadera fiesta está en el vagón de adelante.',
  'Bruno no se sentó en su asiento. Pasó de largo el vagón cuatro, donde Clara le ofrecía té caliente frente a la nieve, diciendo: primero llego adelante y luego vuelvo.',
  'El Revisor le perforó el boleto y le susurró: todos los vagones llegan exactamente a la misma hora. Pero Bruno no escuchó.',
  'Al cruzar el vagón uno empujó la última puerta de hierro esperando violines... y solo encontró carbón, una caldera rugiendo y al fogonero preguntando: ¿tú también buscabas la fiesta?',
  'Afuera ya brillaba la estación terminal. Cruzó todo el invierno corriendo por el pasillo sin sentarse ni una vez.',
  'Si quieres ver la historia completa de Bruno, entra al video relacionado aquí en Brrumario.',
].join(' ');

const style =
  'Warm, authentic Chilean Spanish male narrator. Engaging, cinematic short-form storytelling pace with crisp diction, subtle winter noir gravity, emotional depth, and studio condenser microphone warmth.';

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
    console.warn(`[pm05-reel-voice] ${model} HTTP ${res.status}: ${errTxt.slice(0, 180)}`);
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
    console.log(`[pm05-reel-voice] Audio limpio generado con ${model} (${audioBuf.length} bytes)`);
    break;
  }
}

if (!audioBuf) {
  console.error('[pm05-reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawWav = path.join(audioDir, '.pm05_reel_raw.wav');
const outMp3 = path.join(audioDir, 'pm05_reel_voice.mp3');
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

console.log('[pm05-reel-voice] Guardado correctamente:', outMp3);
