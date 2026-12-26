import type { CharacterAction } from './components/HandInkedCharacter';
import type { BlueprintPreset } from './components/BlueprintPhysicsGraphic';
import type { PropPreset, SceneFraming } from './components/HandInkedScene';

export type VideoFormat = '16:9' | '9:16';

export type BackgroundTheme = 'boiling_paper' | 'blueprint' | 'halftone';

export type ShotType =
  | 'broll_video'
  | 'vector_character_scene'
  | 'motion_graphic_visual'
  | 'meme_cutaway'
  | 'pet_meme_popup'
  | 'editorial_cutout'
  | 'kinetic_type';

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
  tts: {
    engine: 'edge-tts' | 'piper' | 'kokoro' | 'elevenlabs';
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
  /** Activa subtítulos limpios únicamente en este bloque puntual */
  showSubtitles?: boolean;
  /** Config opcional para escenas 2D Hand-Inked y gráficas Blueprint */
  characterAction?: CharacterAction;
  propPreset?: PropPreset;
  framing?: SceneFraming;
  outfitColor?: string;
  blueprintPreset?: BlueprintPreset;
  brollBgId?: string;
  editorialVariant?: 'forum' | 'report' | 'comment';
  note?: string;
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
