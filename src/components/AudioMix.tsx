import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import type { MusicSilenceRange, StoryboardBlock, WordTimestamp } from '../types';

export interface MusicSegment {
  file: string;
  startSec: number;
  endSec: number;
}

interface AudioMixProps {
  voiceoverFile?: string | null;
  musicSegments: MusicSegment[];
  /** Silencios musicales breves (0.5s–1.5s) antes de frases clave o giros emocionales */
  musicSilences?: MusicSilenceRange[];
  channel?: 'parabolas_modernas' | 'experimentos_mentales';
  words: WordTimestamp[];
  blocks: StoryboardBlock[];
}

/**
 * Mezcla automática con ducking suave, silencios dramáticos y cambios de pista:
 * - Voz protagonista normalizada a -15 LUFS (`volume: 1`).
 * - Durante `meme_cutaway` con audio viral -> música en 0 (hard cut).
 * - Durante `musicSilences` (0.5s–1.5s antes del giro emocional) -> fade-out/silencio/fade-in limpio.
 * - En Brrumario (`parabolas_modernas`): música minimalista nocturna con ducking suave (`0.095` con voz, `0.25` en pausas).
 * - En Canal B: `0.11` con voz, `0.34` en pausas.
 */
export const AudioMix: React.FC<AudioMixProps> = ({
  voiceoverFile,
  musicSegments,
  musicSilences = [],
  channel = 'parabolas_modernas',
  words,
  blocks,
}) => {
  const { fps } = useVideoConfig();
  const isBrrumario = channel === 'parabolas_modernas';

  const memeRanges = blocks
    .filter((b) => b.type === 'meme_cutaway')
    .map((b) => ({ start: b.startSec, end: b.endSec }));

  const isVoiceActive = (sec: number): boolean =>
    words.some((w) => sec >= w.start - 0.1 && sec <= w.end + 0.24);

  const silenceEnvelope = (sec: number): number => {
    let mult = 1;
    for (const s of musicSilences) {
      const fade = s.fadeSec ?? 0.18;
      if (sec >= s.startSec && sec <= s.endSec) {
        return 0;
      }
      if (fade > 0 && sec >= s.startSec - fade && sec < s.startSec) {
        mult = Math.min(mult, (s.startSec - sec) / fade);
      } else if (fade > 0 && sec > s.endSec && sec <= s.endSec + fade) {
        mult = Math.min(mult, (sec - s.endSec) / fade);
      }
    }
    return Math.max(0, Math.min(1, mult));
  };

  const duckedLevel = isBrrumario ? 0.095 : 0.11;
  const openLevel = isBrrumario ? 0.25 : 0.34;

  return (
    <>
      {voiceoverFile ? <Audio src={staticFile(voiceoverFile)} volume={1} /> : null}

      {musicSegments.map((seg, idx) => {
        const from = Math.round(seg.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((seg.endSec - seg.startSec) * fps));

        return (
          <Sequence key={`${seg.file}-${idx}`} from={from} durationInFrames={durationInFrames}>
            <Audio
              src={staticFile(seg.file)}
              loop
              volume={(localFrame) => {
                const globalSec = (from + localFrame) / fps;
                if (memeRanges.some((r) => globalSec >= r.start && globalSec <= r.end)) {
                  return 0;
                }
                const fadeIn = Math.min(1, localFrame / (fps * 0.75));
                const fadeOut = Math.min(1, (durationInFrames - localFrame) / (fps * 0.75));
                const base = isVoiceActive(globalSec) ? duckedLevel : openLevel;
                const silMult = silenceEnvelope(globalSec);
                return base * silMult * Math.max(0, Math.min(fadeIn, fadeOut));
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};
