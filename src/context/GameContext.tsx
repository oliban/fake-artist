import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState, INITIAL_GAME_STATE, Player, GamePhase, GameSettings } from '../types/game';

const STORAGE_KEY = 'fake-artist-game-state';

interface GameContextType {
  state: GameState;
  setPlayers: (players: Player[]) => void;
  setScores: (scores: Record<string, number>) => void;
  updateScore: (playerName: string, points: number) => void;
  setCurrentRound: (round: number) => void;
  setPhase: (phase: GamePhase) => void;
  setSettings: (settings: GameSettings) => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  setRecentlyUsedWords: (words: string[]) => void;
  addRecentlyUsedWord: (word: string) => void;
  setCurrentWord: (word?: string) => void;
  setCurrentCategory: (category?: string) => void;
  setFakeArtistIndex: (index?: number) => void;
  setVoteCounts: (counts?: Record<number, number>) => void;
  setFakeArtistGuess: (guess?: string) => void;
  resetGame: () => void;
  resetRound: () => void;
  updatePlayerViewedRole: (playerIndex: number, viewed: boolean) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  // Initialize state from localStorage or use default
  const [state, setState] = useState<GameState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...INITIAL_GAME_STATE, ...parsed };
      }
    } catch (error) {
      console.error('Failed to load game state from localStorage:', error);
    }
    return INITIAL_GAME_STATE;
  });

  // Persist state to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save game state to localStorage:', error);
    }
  }, [state]);

  const setPlayers = (players: Player[]) => {
    setState((prev) => ({ ...prev, players }));
  };

  const setScores = (scores: Record<string, number>) => {
    setState((prev) => ({ ...prev, scores }));
  };

  const updateScore = (playerName: string, points: number) => {
    setState((prev) => ({
      ...prev,
      scores: {
        ...prev.scores,
        [playerName]: (prev.scores[playerName] || 0) + points,
      },
    }));
  };

  const setCurrentRound = (currentRound: number) => {
    setState((prev) => ({ ...prev, currentRound }));
  };

  const setPhase = (phase: GamePhase) => {
    setState((prev) => ({ ...prev, phase }));
  };

  const setSettings = (settings: GameSettings) => {
    setState((prev) => ({ ...prev, settings }));
  };

  const updateSettings = (settingsUpdate: Partial<GameSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settingsUpdate },
    }));
  };

  const setRecentlyUsedWords = (recentlyUsedWords: string[]) => {
    setState((prev) => ({ ...prev, recentlyUsedWords }));
  };

  const addRecentlyUsedWord = (word: string) => {
    setState((prev) => {
      const words = [...prev.recentlyUsedWords];
      if (!words.includes(word)) {
        words.push(word);
        // Keep only the last 100 words to prevent unlimited growth
        if (words.length > 100) {
          words.shift();
        }
      }
      return { ...prev, recentlyUsedWords: words };
    });
  };

  const setCurrentWord = (currentWord?: string) => {
    setState((prev) => ({ ...prev, currentWord }));
  };

  const setCurrentCategory = (currentCategory?: string) => {
    setState((prev) => ({ ...prev, currentCategory }));
  };

  const setFakeArtistIndex = (fakeArtistIndex?: number) => {
    setState((prev) => ({ ...prev, fakeArtistIndex }));
  };

  const setVoteCounts = (voteCounts?: Record<number, number>) => {
    setState((prev) => ({ ...prev, voteCounts }));
  };

  const setFakeArtistGuess = (fakeArtistGuess?: string) => {
    setState((prev) => ({ ...prev, fakeArtistGuess }));
  };

  const resetGame = () => {
    setState((prev) => ({
      ...INITIAL_GAME_STATE,
      settings: prev.settings, // Preserve settings
      recentlyUsedWords: prev.recentlyUsedWords, // Preserve word history
    }));
  };

  const resetRound = () => {
    setState((prev) => ({
      ...prev,
      currentWord: undefined,
      currentCategory: undefined,
      fakeArtistIndex: undefined,
      voteCounts: undefined,
      fakeArtistGuess: undefined,
      players: prev.players.map((p) => ({ ...p, hasViewedRole: false })),
    }));
  };

  const updatePlayerViewedRole = (playerIndex: number, viewed: boolean) => {
    setState((prev) => ({
      ...prev,
      players: prev.players.map((player, idx) =>
        idx === playerIndex ? { ...player, hasViewedRole: viewed } : player
      ),
    }));
  };

  const value: GameContextType = {
    state,
    setPlayers,
    setScores,
    updateScore,
    setCurrentRound,
    setPhase,
    setSettings,
    updateSettings,
    setRecentlyUsedWords,
    addRecentlyUsedWord,
    setCurrentWord,
    setCurrentCategory,
    setFakeArtistIndex,
    setVoteCounts,
    setFakeArtistGuess,
    resetGame,
    resetRound,
    updatePlayerViewedRole,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
