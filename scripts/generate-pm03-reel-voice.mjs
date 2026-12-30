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
  'Warm, authentic Chilean Spanish male narrator. Engaging, cinematic short-form storytelling pace (slightly brisk, crisp diction, emotional depth) with studio condenser microphone warmth.';

const models = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];
let pcmBuf = null;

for (const model of models) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text: `${style}\n\n${reelScript}` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Charon' } },
      },
    },
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    console.warn(`[reel-voice] ${model} HTTP ${res.status}, probando fallback...`);
    continue;
  }
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
  if (part?.inlineData?.data) {
    pcmBuf = Buffer.from(part.inlineData.data, 'base64');
    console.log(`[reel-voice] Audio generado con ${model} (${pcmBuf.length} bytes PCM)`);
    break;
  }
}

if (!pcmBuf) {
  console.error('[reel-voice] No se pudo generar audio Gemini TTS.');
  process.exit(1);
}

const audioDir = path.join(ROOT_DIR, 'public', 'audio');
ensureDir(audioDir);
const rawPcm = path.join(audioDir, '.pm03_reel.pcm');
const outMp3 = path.join(audioDir, 'pm03_reel_voice.mp3');
fs.writeFileSync(rawPcm, pcmBuf);

execFileSync(
  'ffmpeg',
  [
    '-y',
    '-f', 's16le',
    '-ar', '24000',
    '-ac', '1',
    '-i', rawPcm,
    '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9',
    '-ar', '44100',
    '-ac', '2',
    '-b:a', '192k',
    outMp3,
  ],
  { stdio: 'pipe' }
);
fs.unlinkSync(rawPcm);

const probe = execFileSync(
  'ffmpeg',
  ['-i', outMp3],
  { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
).toString();
console.log('[reel-voice] Guardado:', outMp3, probe.slice(0, 80));
