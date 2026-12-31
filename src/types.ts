import type { CharacterAction } from './components/HandInkedCharacter';
import type { BlueprintPreset } from './components/BlueprintPhysicsGraphic';
import type { HandInkedBgVariant, PropPreset, SceneFraming } from './components/HandInkedScene';
import type { NarrativeSceneId } from './components/NarrativeAnimationScene';
import type { DarkForestSceneId } from './components/DarkForestScene';
import type { TimeGiverSceneId } from './components/TimeGiverScene';
import type { TimeGiverMgPreset } from './components/TimeGiverMotionGraphics';
import type { HotelSceneId } from './components/HotelScene';
import type { HotelMgPreset } from './components/HotelMotionGraphics';
import type { TrainSceneId } from './components/TrainScene';
import type { TrainMgPreset } from './components/TrainMotionGraphics';
import type { ShipSceneId } from './components/ShipScene';
import type { ShipMgPreset } from './components/ShipMotionGraphics';

export type VideoFormat = '16:9' | '9:16';

export type BackgroundTheme = 'boiling_paper' | 'blueprint' | 'halftone';

export type ShotType =
  | 'broll_video'
  | 'vector_character_scene'
  | 'motion_graphic_visual'
  | 'meme_cutaway'
  | 'pet_meme_popup'
  | 'editorial_cutout'
  | 'kinetic_type'
  | 'phase_separator'
  | 'phone_notification'
  | 'breaking_news'
  | 'viral_post'
  | 'narrative_animation';

export interface ProjectBrief {
  episodeId: string;
  title: string;
  channel?: 'parabolas_modernas' | 'experimentos_mentales';
  format: VideoFormat;
  fps: number;
  tone: 'narrativo' | 'documental' | 'satirico' | 'reflexivo';
  palette: {
    bg: string;
    ink: string;
    accent: string;
  };
  backgroundTheme: BackgroundTheme[];
  fontPairing: {
    display: string;
    handwritten: string;
    subtitle: string;
  };
  allowMemes: boolean;
  useVectorCharacters: boolean;
  /** Subtítulos quemados (desactivados por defecto en 16:9 largos) */
  enableSubtitles?: boolean;
  tts: {
    engine: 'edge-tts' | 'piper' | 'kokoro' | 'elevenlabs' | 'gemini-tts';
    voice: string;
    rate: string;
  };
  musicMood: string;
}

export interface WordTimestamp {
  word: string;
  start: number;
  end: number;
}

export interface TranscriptData {
  language: string;
  durationSec: number;
  words: WordTimestamp[];
}

export interface PetMemeOverlay {
  enabled: boolean;
  delaySec: number;
  durationSec: number;
  emotion: 'mirada_juzgadora' | 'confusion' | 'panico' | 'indiferencia' | 'orgullo';
  file?: string;
  caption?: string;
}

export interface StoryboardBlock {
  id: string;
  scene: string;
  type: ShotType;
  startSec: number;
  endSec: number;
  background?: BackgroundTheme;
  headline?: string;
  accentText?: string;
  brollQuery?: string;
  assetId?: string;
  memeId?: string;
  petMemeOverlay?: PetMemeOverlay;
  /** Activa subtítulos limpios adaptativos únicamente en este bloque puntual */
  showSubtitles?: boolean;
  /** Config escenas 2D Hand-Inked (con 3 fondos rotativos) y gráficas */
  characterAction?: CharacterAction;
  propPreset?: PropPreset;
  framing?: SceneFraming;
  bgVariant?: HandInkedBgVariant;
  phaseColor?: string;
  comicColor?: string;
  outfitColor?: string;
  blueprintPreset?: BlueprintPreset | TimeGiverMgPreset | HotelMgPreset | TrainMgPreset | ShipMgPreset;
  brollBgId?: string;
  timelineStages?: Array<{ label: string; desc: string; color: string }>;
  editorialVariant?: 'forum' | 'report' | 'comment';
  /** Cámara viva */
  cameraMode?: 'breathe' | 'pan';
  cameraPunch?: boolean;
  cameraShake?: boolean;
  /** Separador de fase (1.5 s) */
  phaseIndex?: number;
  phaseSubtitle?: string;
  /** Props de mundo real */
  appName?: string;
  sender?: string;
  message?: string;
  stampText?: string;
  handle?: string;
  note?: string;
  /** Animación narrativa literal tipo serie (Canal A: Brrumario / Parábolas Modernas) */
  narrativeScene?: NarrativeSceneId | DarkForestSceneId | TimeGiverSceneId | HotelSceneId | TrainSceneId | ShipSceneId;
  cameraShot?: 'wide' | 'medium' | 'closeup';
  beatPhase?: 'start' | 'mid' | 'climax';
  sfxTrigger?: string;
}

export interface StoryboardData {
  episodeId: string;
  fps: number;
  blocks: StoryboardBlock[];
}

export interface AssetsManifest {
  generatedAt: string | null;
  voiceover: string | null;
  broll: Record<string, string>;
  music: Array<{ file: string; mood: string; credit?: string }>;
  memes: Record<string, string>;
  pets: Record<string, string>;
  textures: string[];
}
