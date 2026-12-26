import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile } from 'remotion';

interface MemeCutawayProps {
  /** Ruta relativa en public/, ej: "memes/meme_this_is_fine.mp4" */
  src: string;
}

/**
 * Corte de meme en video real con su propio audio viral.
 * - Nunca recorta el meme con `objectFit: 'cover'`: usa dos `<AbsoluteFill>`
 *   apilados (fondo difuminado oscuro + clip principal con `objectFit: 'contain'`)
 *   para que el 100% del meme sea visible sin importar su relación de aspecto.
 * - Durante este bloque, AudioMix silencia la música de fondo a 0 (hard cut).
 */
export const MemeCutaway: React.FC<MemeCutawayProps> = ({ src }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0B0B', overflow: 'hidden' }}>
      <AbsoluteFill>
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(26px) brightness(0.32)',
            transform: 'scale(1.15)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
        <OffthreadVideo
          src={staticFile(src)}
          volume={0.85}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
