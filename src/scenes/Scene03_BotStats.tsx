import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrollShot } from '../components/BrollShot';
import { CreativeBackground } from '../components/CreativeBackground';
import { EditorialCutout } from '../components/EditorialCutout';
import { KineticType } from '../components/KineticType';
import { FONTS } from '../fonts';
import type { SceneProps } from './Scene01_Hook';

/** b13: Donut gauge animado en vivo sobre Blueprint superando el 50% de bots */
const BotTrafficGauge: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fill = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 80 },
  });

  const radius = 260;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.round(fill * 51);
  const botStroke = circumference * (fill * 0.515);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 290,
      }}
    >
      <Audio src={staticFile('sfx/impact.wav')} volume={0.34} />
      <div style={{ position: 'relative', width: 660, height: 660 }}>
        <svg width="660" height="660" viewBox="0 0 660 660">
          {/* Anillo base (humanos) */}
          <circle
            cx="330"
            cy="330"
            r={radius}
            fill="none"
            stroke="#5CE1E6"
            strokeWidth="68"
            opacity="0.32"
          />
          {/* Arco de bots llenándose más allá de la mitad */}
          <circle
            cx="330"
            cy="330"
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth="74"
            strokeDasharray={`${botStroke} ${circumference}`}
            strokeLinecap="butt"
            transform="rotate(-90 330 330)"
          />
        </svg>

        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 162,
              fontWeight: 800,
              color: '#FFFDF8',
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
            }}
          >
            {pct}%
          </div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 46,
              fontWeight: 800,
              color: accentColor,
              marginTop: 8,
            }}
          >
            TRÁFICO BOT
          </div>
        </AbsoluteFill>
      </div>

      {/* Leyenda simple sin tarjetas SaaS */}
      <div style={{ display: 'flex', gap: 58, marginTop: 42 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 28, height: 28, backgroundColor: accentColor }} />
          <span style={{ fontFamily: FONTS.subtitle, fontSize: 38, fontWeight: 700, color: '#FFFDF8' }}>
            Bots (+50%)
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 28, height: 28, backgroundColor: '#5CE1E6' }} />
          <span style={{ fontFamily: FONTS.subtitle, fontSize: 38, fontWeight: 700, color: '#FFFDF8' }}>
            Humanos
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** b15: Personaje servidor-cerebro 2D lanzando clones IA exponenciales */
const GenerativeExplosionScene: React.FC<{ inkColor: string; accentColor: string }> = ({
  inkColor,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = 1 + Math.sin(frame / 4) * 0.04;
  const clones = [
    { angle: -135, dist: 340, delay: 6 },
    { angle: -90, dist: 380, delay: 14 },
    { angle: -45, dist: 340, delay: 22 },
    { angle: -160, dist: 280, delay: 30 },
    { angle: -20, dist: 280, delay: 38 },
    { angle: -115, dist: 450, delay: 46 },
    { angle: -65, dist: 450, delay: 54 },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingBottom: 270 }}>
      <svg width="960" height="1140" viewBox="0 0 960 1140">
        {/* Clones disparados exponencialmente */}
        {clones.map((c, idx) => {
          const p = spring({
            frame: Math.max(0, frame - c.delay),
            fps,
            config: { damping: 12, stiffness: 200 },
          });
          const rad = (c.angle * Math.PI) / 180;
          const cx = 480 + Math.cos(rad) * c.dist * p;
          const cy = 760 + Math.sin(rad) * c.dist * p;
          return (
            <g key={idx} opacity={p}>
              <line
                x1="480"
                y1="720"
                x2={cx}
                y2={cy}
                stroke={accentColor}
                strokeWidth="6"
                strokeDasharray="14 10"
              />
              <g transform={`translate(${cx} ${cy}) scale(${0.65 + p * 0.35})`}>
                <rect x="-46" y="-40" width="92" height="80" fill="#1D1C1A" stroke={inkColor} strokeWidth="6" />
                <rect x="-28" y="-14" width="18" height="14" fill="#FFE156" />
                <rect x="10" y="-14" width="18" height="14" fill="#FFE156" />
                <line x1="-22" y1="20" x2="22" y2="20" stroke="#FFFDF8" strokeWidth="5" />
              </g>
            </g>
          );
        })}

        {/* Servidor central articulado vibrando con energía IA */}
        <g transform={`translate(480 760) scale(${pulse})`}>
          <rect x="-125" y="-135" width="250" height="270" fill={inkColor} stroke={inkColor} strokeWidth="8" />
          <rect x="-92" y="-96" width="184" height="58" fill="#2C2A27" stroke="#F2ECE1" strokeWidth="4" />
          <rect x="-92" y="-16" width="184" height="58" fill="#2C2A27" stroke="#F2ECE1" strokeWidth="4" />
          <circle cx="-55" cy="-67" r="11" fill={accentColor} />
          <circle cx="-22" cy="-67" r="11" fill="#FFE156" />
          <circle cx="-55" cy="13" r="11" fill="#5CE1E6" />
          <text
            x="0"
            y="104"
            textAnchor="middle"
            fill="#FFFDF8"
            fontSize="54"
            fontWeight="800"
            fontFamily={FONTS.display}
          >
            IA × ∞
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const Scene03_BotStats: React.FC<SceneProps> = ({ brief, blocks, manifest }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {blocks.map((block) => {
        const from = Math.round(block.startSec * fps);
        const durationInFrames = Math.max(1, Math.round((block.endSec - block.startSec) * fps));
        const bgTheme = block.background ?? 'boiling_paper';
        const brollSrc = block.assetId ? manifest.broll[block.assetId] : undefined;

        return (
          <Sequence key={block.id} from={from} durationInFrames={durationInFrames}>
            {block.type !== 'broll_video' ? (
              <CreativeBackground
                theme={bgTheme}
                baseColor={brief.palette.bg}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                paperTextures={manifest.textures}
              />
            ) : null}

            {block.type === 'editorial_cutout' && block.headline ? (
              <EditorialCutout
                headline={block.headline}
                accentText={block.accentText}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
                variant="report"
              />
            ) : null}

            {block.id === 'b13' ? (
              <BotTrafficGauge accentColor={brief.palette.accent} />
            ) : null}

            {block.type === 'broll_video' ? (
              <BrollShot
                src={brollSrc}
                accentText={block.accentText}
                accentColor={brief.palette.accent}
                durationInFrames={durationInFrames}
              />
            ) : null}

            {block.id === 'b15' ? (
              <GenerativeExplosionScene
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}

            {block.type === 'kinetic_type' && block.headline ? (
              <KineticType
                headline={block.headline}
                inkColor={brief.palette.ink}
                accentColor={brief.palette.accent}
              />
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
