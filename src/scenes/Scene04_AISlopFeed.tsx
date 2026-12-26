import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrollShot } from '../components/BrollShot';
import { CreativeBackground } from '../components/CreativeBackground';
import { MemeCutaway } from '../components/MemeCutaway';
import { PetMemePopup } from '../components/PetMemePopup';
import { FONTS } from '../fonts';
import type { SceneProps } from './Scene01_Hook';

/** b17: Post absurdo de "Camarón Gigante IA" flotando con brillos + personaje confundido */
const GiantShrimpSlopScene: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: { damping: 14, stiffness: 190 } });
  const floatY = Math.sin(frame / 8) * 14;
  const sparkleScale = 0.7 + Math.abs(Math.sin(frame / 6)) * 0.6;
  const likesCount = 12400 + Math.floor(frame * 620);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '120px 80px 380px',
      }}
    >
      {/* Marco de post editorial con sombra dura */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#FAF6EE',
          border: `6px solid ${inkColor}`,
          boxShadow: `18px 18px 0 ${inkColor}`,
          padding: 36,
          transform: `scale(${0.86 + cardPop * 0.14}) rotate(-1.5deg)`,
          opacity: cardPop,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <span style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 800, color: inkColor }}>
            @camaron_bendito_ia
          </span>
          <span style={{ fontFamily: FONTS.handwritten, fontSize: 40, color: accentColor, fontWeight: 700 }}>
            AI SLOP
          </span>
        </div>

        {/* Ilustración vectorial surrealista del camarón gigante brillante */}
        <svg width="820" height="540" viewBox="0 0 820 540" style={{ width: '100%', height: 'auto', backgroundColor: '#19324A', border: `4px solid ${inkColor}` }}>
          {/* Rayos celestiales absurdos detrás del camarón */}
          <g transform={`translate(410 270) rotate(${frame * 0.8})`}>
            {[0, 30, 60, 90, 120, 150].map((deg) => (
              <rect key={deg} x="-14" y="-360" width="28" height="720" fill="#FFE156" opacity="0.16" transform={`rotate(${deg})`} />
            ))}
          </g>

          {/* Camarón gigante articulado flotando */}
          <g transform={`translate(410 ${280 + floatY})`}>
            <path
              d="M-190 60 C-185 -130, 45 -180, 175 -75 C235 -25, 225 90, 125 118 C65 135, 10 92, 42 42 C72 -6, 15 -56, -42 -26 C-92 0, -90 88, -155 110 Z"
              fill="#FF6B4A"
              stroke={inkColor}
              strokeWidth="10"
              strokeLinejoin="round"
            />
            {/* Segmentos del caparazón */}
            <path d="M-95 -62 Q-45 -12 -65 36" fill="none" stroke={inkColor} strokeWidth="7" />
            <path d="M0 -108 Q30 -44 12 -4" fill="none" stroke={inkColor} strokeWidth="7" />
            <path d="M98 -98 Q112 -32 82 22" fill="none" stroke={inkColor} strokeWidth="7" />
            {/* Ojo brillante */}
            <circle cx="150" cy="-42" r="14" fill={inkColor} />
            <circle cx="155" cy="-47" r="5" fill="#FFFDF8" />
            {/* Antenas moviéndose */}
            <path
              d={`M 188 -58 Q 275 ${-135 + floatY * 2}, 315 -90`}
              fill="none"
              stroke="#FF6B4A"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={`M 192 -30 Q 280 ${-60 - floatY * 1.5}, 325 -10`}
              fill="none"
              stroke="#FF6B4A"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>

          {/* Estrellitas destellando */}
          {[
            { x: 140, y: 110 },
            { x: 675, y: 120 },
            { x: 165, y: 420 },
            { x: 650, y: 410 },
          ].map((s, i) => (
            <path
              key={i}
              d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z"
              fill="#FFE156"
              transform={`translate(${s.x} ${s.y}) scale(${sparkleScale})`}
            />
          ))}
        </svg>

        {/* Contador de likes disparado */}
        <div
          style={{
            marginTop: 22,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: FONTS.display,
            fontSize: 40,
            fontWeight: 800,
            color: accentColor,
          }}
        >
          <span>♥ {likesCount.toLocaleString('es-ES')}</span>
          <span style={{ color: inkColor, fontSize: 32 }}>“Amén 🙌” × 4,820</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** b18: Tormenta de likes y comentarios genéricos automatizados */
const BotLikeStormGraphic: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phrases = ['AMÉN 🙌', 'INCREÍBLE 🔥', 'DIOS BENDIGA', 'MUY CIERTO', 'WOW 👏', 'AMÉN 🙌'];

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        padding: '130px 72px 340px',
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 128,
          fontWeight: 800,
          color: '#FFE156',
          letterSpacing: '-0.03em',
          marginBottom: 40,
        }}
      >
        +{(frame * 1250 + 18400).toLocaleString('es-ES')} ♥
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, justifyContent: 'center' }}>
        {phrases.map((text, idx) => {
          const hit = spring({
            frame: Math.max(0, frame - idx * 7),
            fps,
            config: { damping: 12, stiffness: 250 },
          });
          return (
            <div
              key={idx}
              style={{
                padding: '20px 32px',
                border: '4px solid #FFFDF8',
                backgroundColor: idx % 2 === 0 ? accentColor : '#1F3A52',
                fontFamily: FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                color: '#FFFDF8',
                transform: `scale(${hit}) rotate(${idx % 2 === 0 ? -3 : 3}deg)`,
                opacity: hit,
              }}
            >
              {text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** b20: Diagrama de bucle cerrado: Bot A -> Bot B -> Algoritmo -> Tú */
const ClosedLoopDiagram: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const n1 = spring({ frame, fps, config: { damping: 13, stiffness: 220 } });
  const n2 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 13, stiffness: 220 } });
  const n3 = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 13, stiffness: 220 } });
  const n4 = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 12, stiffness: 240 } });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: 290 }}>
      <svg width="920" height="1060" viewBox="0 0 920 1060">
        {/* Flechas del bucle */}
        <path
          d="M 460 220 L 460 355"
          stroke={inkColor}
          strokeWidth="10"
          strokeDasharray="160"
          strokeDashoffset={160 * (1 - n2)}
        />
        <path
          d="M 460 510 L 460 645"
          stroke={inkColor}
          strokeWidth="10"
          strokeDasharray="160"
          strokeDashoffset={160 * (1 - n3)}
        />
        <path
          d="M 460 800 L 460 910"
          stroke={accentColor}
          strokeWidth="12"
          strokeDasharray="160"
          strokeDashoffset={160 * (1 - n4)}
        />

        {/* Nodo 1 */}
        <g transform={`translate(460 150) scale(${n1})`} opacity={n1}>
          <rect x="-280" y="-68" width="560" height="136" fill="#FAF6EE" stroke={inkColor} strokeWidth="7" />
          <text x="0" y="18" textAnchor="middle" fill={inkColor} fontSize="54" fontWeight="800" fontFamily={FONTS.display}>
            BOT CREA POST
          </text>
        </g>

        {/* Nodo 2 */}
        <g transform={`translate(460 440) scale(${n2})`} opacity={n2}>
          <rect x="-280" y="-68" width="560" height="136" fill="#FAF6EE" stroke={inkColor} strokeWidth="7" />
          <text x="0" y="18" textAnchor="middle" fill={inkColor} fontSize="54" fontWeight="800" fontFamily={FONTS.display}>
            OTRO BOT DA LIKE
          </text>
        </g>

        {/* Nodo 3 */}
        <g transform={`translate(460 730) scale(${n3})`} opacity={n3}>
          <rect x="-280" y="-68" width="560" height="136" fill={inkColor} stroke={inkColor} strokeWidth="7" />
          <text x="0" y="18" textAnchor="middle" fill="#FFE156" fontSize="52" fontWeight="800" fontFamily={FONTS.display}>
            ALGORITMO: “VIRAL”
          </text>
        </g>

        {/* Nodo 4 */}
        <g transform={`translate(460 975) scale(${n4})`} opacity={n4}>
          <rect x="-240" y="-58" width="480" height="116" fill={accentColor} stroke={inkColor} strokeWidth="7" />
          <text x="0" y="18" textAnchor="middle" fill="#FFFDF8" fontSize="56" fontWeight="800" fontFamily={FONTS.display}>
            TU PANTALLA
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene04_AISlopFeed: React.FC<SceneProps> = ({ brief, blocks, manifest }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {blocks.map((block) => {
        const from = Math.round(block.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((block.endSec - block.startSec) * fps));
        const bgTheme = block.background ?? 'boiling_paper';
        const brollSrc = block.assetId ? manifest.broll[block.assetId] : undefined;
        const memeSrc = block.memeId ? manifest.memes[block.memeId] : undefined;
        const petFile = block.petMemeOverlay
          ? manifest.pets[block.petMemeOverlay.emotion]
          : undefined;

        return (
          <Sequence key={block.id} from={from} durationInFrames={durationInFrames}>
            {block.type !== 'broll_video' && block.type !== 'meme_cutaway' ? (
              <CreativeBackground
                theme={bgTheme}
                baseColor={brief.palette.bg}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                paperTextures={manifest.textures}
              />
            ) : null}

            {block.id === 'b17' ? (
              <GiantShrimpSlopScene
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.id === 'b18' ? (
              <BotLikeStormGraphic accentColor={brief.palette.accent} />
            ) : null}

            {block.type === 'meme_cutaway' && memeSrc ? (
              <MemeCutaway src={memeSrc} />
            ) : null}

            {block.id === 'b20' ? (
              <ClosedLoopDiagram
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
              />
            ) : null}

            {brief.allowMemes && block.petMemeOverlay?.enabled && petFile ? (
              <Sequence
                from={Math.round(block.petMemeOverlay.delaySec * fps)}
                durationInFrames={Math.max(1, Math.round(block.petMemeOverlay.durationSec * fps))}
              >
                <PetMemePopup src={petFile} position="bottom-right" />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
