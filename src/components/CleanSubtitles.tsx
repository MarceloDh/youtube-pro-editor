import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS } from '../fonts';
import type { StoryboardBlock, WordTimestamp } from '../types';

interface CleanSubtitlesProps {
  words: WordTimestamp[];
  accentColor: string;
  blocks?: StoryboardBlock[];
}

const PUNCTUATION_END = /[.,?!;:…]["'»”)]*$/;

/**
 * Subtítulos limpios SIN caja, adaptativos y solo en momentos puntuales:
 * - Solo se renderizan cuando el bloque activo tiene `showSubtitles: true`.
 * - Nunca se muestran sobre `meme_cutaway` ni `kinetic_type`.
 * - Adaptativos:
 *   - Sobre fondos claros/crema (`boiling_paper`, `halftone`, `editorial_cutout`, `vector_character_scene`): texto `#18181B`.
 *   - Sobre fondos oscuros / B-roll (`broll_video`, `motion_graphic_visual`): texto blanco con contorno negro grueso.
 */
export const CleanSubtitles: React.FC<CleanSubtitlesProps> = ({
  words,
  accentColor,
  blocks = [],
}) => {
  const frame = useCurrentFrame();
  const { fps, height, width } = useVideoConfig();
  const now = frame / fps;
  const isVertical = height > width;

  if (!words.length) return null;

  const activeBlock = blocks.find((b) => now >= b.startSec && now <= b.endSec);
  if (
    !activeBlock ||
    activeBlock.showSubtitles !== true ||
    activeBlock.type === 'meme_cutaway' ||
    activeBlock.type === 'kinetic_type'
  ) {
    return null;
  }

  const isDarkBg =
    activeBlock.type === 'broll_video' ||
    activeBlock.type === 'motion_graphic_visual' ||
    activeBlock.background === 'blueprint';

  const blockWords = words.filter(
    (w) => w.end >= activeBlock.startSec - 0.05 && w.start <= activeBlock.endSec + 0.05
  );
  if (!blockWords.length) return null;

  const maxWordsPerChunk = 4;
  const chunks: WordTimestamp[][] = [];
  let current: WordTimestamp[] = [];

  for (let i = 0; i < blockWords.length; i++) {
    const w = blockWords[i];
    current.push(w);
    const endsSentence = PUNCTUATION_END.test(w.word.trim());
    const next = blockWords[i + 1];
    const bigPause = next ? next.start - w.end > 0.35 : false;

    if (current.length >= maxWordsPerChunk || endsSentence || bigPause) {
      chunks.push(current);
      current = [];
    }
  }
  if (current.length) chunks.push(current);

  const activeChunk = chunks.find((chunk) => {
    const start = chunk[0].start;
    const end = chunk[chunk.length - 1].end + 0.14;
    return now >= start && now <= end;
  });

  if (!activeChunk) return null;

  const chunkStartFrame = Math.round(activeChunk[0].start * fps);
  const pop = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  const baseColor = isDarkBg ? '#FFFDF8' : '#18181B';
  const activeHighlight = isDarkBg ? '#FF5A36' : accentColor;

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: isVertical ? 290 : 62,
        paddingLeft: isVertical ? 76 : 96,
        paddingRight: isVertical ? 120 : 96,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '4px 16px',
          fontFamily: FONTS.subtitle,
          fontSize: isVertical ? 64 : 56,
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.015em',
          transform: `translateY(${(1 - pop) * 16}px) scale(${0.95 + pop * 0.05})`,
          textAlign: 'center',
          WebkitTextStroke: isDarkBg ? '4px rgba(12, 11, 10, 0.96)' : '0px transparent',
          paintOrder: 'stroke fill',
          textShadow: isDarkBg ? '0 6px 20px rgba(0, 0, 0, 0.88)' : 'none',
        }}
      >
        {activeChunk.map((item, idx) => {
          const isCurrent = now >= item.start && now <= item.end + 0.06;
          return (
            <span
              key={`${item.word}-${idx}`}
              style={{
                color: isCurrent ? activeHighlight : baseColor,
                transform: isCurrent ? 'scale(1.07)' : 'scale(1)',
                display: 'inline-block',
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
