export type ThemeId =
  | 'obsidian-gold'
  | 'emerald-majlis'
  | 'sapphire-velvet'
  | 'burgundy-heritage'
  | 'ivory-daylight';

export type GameScreen = 'title' | 'board' | 'huroof' | 'results';

export type GameMode = 'board' | 'huroof';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type DifficultyPreset = 'balanced' | 'medium-hard' | 'expert-only';

export type QuestionType = 'standard' | 'logo' | 'audio' | 'video' | 'illustration' | 'flag';

export type LifelineId = 'double' | 'extraTime' | 'hint' | 'consult' | 'pass';

export type AudioClipId =
  | 'arab_maqam'
  | 'referee_whistle'
  | 'morse_sos'
  | 'royal_fanfare'
  | 'fur_elise'
  | 'heartbeat'
  | 'nostalgia_ring'
  | 'clock_chime'
  | 'arcade_jump'
  | 'tension_drone';

export type VideoSceneId =
  | 'penalty_kick'
  | 'solar_eclipse'
  | 'pyramids_sun'
  | 'lighthouse_morse'
  | 'kingdom_tower'
  | 'chess_checkmate'
  | 'hourglass_sand'
  | 'radar_sonar'
  | 'hot_air_balloons'
  | 'orbit_satellite';

export type LogoId =
  | 'olympics'
  | 'mercedes'
  | 'nike'
  | 'apple'
  | 'target'
  | 'shell'
  | 'mastercard'
  | 'adidas'
  | 'mitsubishi'
  | 'spotify'
  | 'youtube'
  | 'bluetooth';

export type IllustrationId =
  | 'neural_network'
  | 'quantum_qubit'
  | 'turing_machine'
  | 'james_webb'
  | 'crispr_dna'
  | 'black_hole'
  | 'robot_hand'
  | 'chip_transistor'
  | 'mri_waves'
  | 'deepfake_vision'
  | 'sat_gps'
  | 'fusion_reactor';

export type FlagId =
  | 'switzerland'
  | 'nepal'
  | 'japan'
  | 'finland'
  | 'brazil'
  | 'canada'
  | 'morocco'
  | 'south_korea'
  | 'austria'
  | 'colombia';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  isLight: boolean;
  swatches: [string, string, string];
}

export interface Team {
  id: string;
  name: string;
  color: string;
  score: number;
  correctCount: number;
  lifelinesUsed: number;
  lifelines: Record<LifelineId, boolean>;
}

export interface CategoryDef {
  id: string;
  name: string;
  description: string;
  imagePath?: string;
  artType:
    | 'photo'
    | 'football'
    | 'logos'
    | 'audio'
    | 'video'
    | 'geography'
    | 'science'
    | 'proverbs'
    | 'cuisine'
    | 'numbers'
    | 'cartoon'
    | 'heritage'
    | 'tech'
    | 'ai'
    | 'language'
    | 'general'
    | 'flags'
    | 'cars'
    | 'cinema'
    | 'truefalse'
    | 'quotes';
  accentColor: string;
}

export interface Question {
  id: string;
  categoryId: string;
  difficulty: Difficulty;
  points: 200 | 400 | 600 | 800 | 1000;
  prompt: string;
  answer: string;
  options?: string[];
  hint: string;
  funFact: string;
  type: QuestionType;
  logoId?: LogoId;
  audioClipId?: AudioClipId;
  audioTitle?: string;
  videoSceneId?: VideoSceneId;
  videoTitle?: string;
  illustrationId?: IllustrationId;
  illustrationTitle?: string;
  flagId?: FlagId;
  flagLabel?: string;
}

export interface BoardTile {
  id: string;
  categoryId: string;
  rowPoints: 200 | 400 | 600 | 800 | 1000;
  side?: 'right' | 'left';
  question: Question;
  answered: boolean;
  awardedTeamId: string | null; // null if unanswered or no-one won
  skipped: boolean;
}

export interface BoardColumn {
  categoryId: string;
  tiles: BoardTile[];
}

export interface HuroofQuestion {
  id: string;
  letter: string;
  prompt: string;
  answer: string;
  difficulty: Difficulty;
  hint: string;
  funFact: string;
}

export interface HuroofCell {
  id: string;
  row: number;
  col: number;
  letter: string;
  ownerTeamId: string | null; // team1 or team2
  questionId: string | null;
}

export interface GameSettings {
  mode: GameMode;
  teamCount: 2 | 3 | 4;
  teamNames: string[];
  selectedCategoryIds: string[];
  difficultyPreset: DifficultyPreset;
  timerSeconds: 20 | 30 | 45 | 60;
  stealSeconds: 15 | 20;
  showMcqByDefault: boolean;
  huroofSize: 4 | 5;
}

export type QuestionPhase = 'active' | 'open_to_all' | 'revealed';
