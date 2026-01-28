export type GamePhase =
  | 'setup'
  | 'playerSetup'
  | 'gameSettings'
  | 'roleReveal'
  | 'drawing'
  | 'voting'
  | 'guess'
  | 'roundResults'
  | 'gameEnd';

export interface Player {
  name: string;
  hasViewedRole?: boolean;
}

export interface GameSettings {
  targetScore: number;
  drawingRounds: number;
  categoriesEnabled: boolean;
  language: 'en' | 'sv';
}

export interface GameState {
  players: Player[];
  scores: Record<string, number>;
  currentRound: number;
  phase: GamePhase;
  settings: GameSettings;
  recentlyUsedWords: string[];
  currentWord?: string;
  currentCategory?: string;
  fakeArtistIndex?: number;
  startingPlayerIndex?: number;
  voteCounts?: Record<number, number>; // playerIndex -> vote count
  fakeArtistGuess?: string; // The word guessed by fake artist
}

export const DEFAULT_SETTINGS: GameSettings = {
  targetScore: 5,
  drawingRounds: 2,
  categoriesEnabled: true,
  language: 'en',
};

export const INITIAL_GAME_STATE: GameState = {
  players: [],
  scores: {},
  currentRound: 0,
  phase: 'setup',
  settings: DEFAULT_SETTINGS,
  recentlyUsedWords: [],
};
