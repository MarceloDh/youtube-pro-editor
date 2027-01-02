import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import type { WordTimestamp } from '../types';

interface ShortSubtitlesProps {
  /** Timestamps reales palabra por palabra del audio del Short */
  words: WordTimestamp[];
  /** Color de acento cálido para la palabra activa (default ámbar Brrumario) */
  accentColor?: string;
  /** Rango opcional [startSec, endSec] donde ocultar subtítulos (ej. tarjeta CTA final de Brrumario) */
  hideAfterSec?: number;
  /** Palabras máximas por bloque (estándar Brrumario Shorts: 3 a 5 palabras) */
  maxWordsPerChunk?: number;
}

const PUNCTUATION_END = /[.,?!;:…]["'»”)]*$/;

/**
 * Subtítulos limpios cinematográficos para Shorts 9:16 de Brrumario:
 * - Reemplaza los titulares estáticos largos superiores.
 * - Sincronizados exactamente a los timestamps reales de la voz (`words`).
 * - Bloques breves de 3 a 5 palabras en zona segura 9:16 (sobre la UI inferior
 *   de YouTube Shorts y despejado de los botones laterales derechos).
 * - Sin recuadros pesados ni cajas negras: solo texto crema nítido con contorno fino y sombra suave.
 */
export const ShortSubtitles: React.FC<ShortSubtitlesProps> = ({
  words,
  accentColor = '#F59E0B',
  hideAfterSec,
  maxWordsPerChunk = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const now = frame / fps;

  if (!words.length) return null;
  if (hideAfterSec !== undefined && now >= hideAfterSec) return null;

  const clampedMax = Math.min(5, Math.max(3, maxWordsPerChunk));
  const chunks: WordTimestamp[][] = [];
  let current: WordTimestamp[] = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    current.push(w);
    const endsSentence = PUNCTUATION_END.test(w.word.trim());
    const next = words[i + 1];
    const bigPause = next ? next.start - w.end > 0.30 : false;
    const reachedIdeal = current.length >= clampedMax;
    const reachedMinBreak = current.length >= 3 && (endsSentence || bigPause);

    if (reachedIdeal || reachedMinBreak || (endsSentence && current.length >= 2) || bigPause) {
      chunks.push(current);
      current = [];
    }
  }
  if (current.length) chunks.push(current);

  const activeChunk = chunks.find((chunk) => {
    const start = chunk[0].start - 0.04;
    const end = chunk[chunk.length - 1].end + 0.14;
    return now >= start && now <= end;
  });

  if (!activeChunk) return null;

  const chunkStartFrame = Math.round(activeChunk[0].start * fps);
  const entrance = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.75 },
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        // Zona segura YouTube Shorts 9:16: despeja barra inferior y botones laterales derechos
        paddingBottom: 340,
        paddingLeft: 72,
        paddingRight: 148,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 18px',
          maxWidth: 860,
          fontFamily: FONTS.subtitle,
          fontSize: 60,
          fontWeight: 800,
          lineHeight: 1.16,
          letterSpacing: '0.005em',
          textAlign: 'center',
          transform: `translateY(${((1 - entrance) * 14).toFixed(2)}px)`,
          opacity: Math.min(1, entrance * 1.35),
          WebkitTextStroke: '3px rgba(7, 10, 18, 0.94)',
          paintOrder: 'stroke fill',
          textShadow: '0 6px 22px rgba(0, 0, 0, 0.86)',
        }}
      >
        {activeChunk.map((item, idx) => {
          const isCurrent = now >= item.start - 0.02 && now <= item.end + 0.07;
          return (
            <span
              key={`${item.word}-${idx}`}
              style={{
                color: isCurrent ? accentColor : '#FAF6EE',
                transform: isCurrent ? 'scale(1.05)' : 'scale(1)',
                display: 'inline-block',
                padding: '0 2px',
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
