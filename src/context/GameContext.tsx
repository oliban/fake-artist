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
  setStartingPlayerIndex: (index?: number) => void;
  setVoteCounts: (counts?: Record<number, number>) => void;
  setFakeArtistGuess: (guess?: string) => void;
  resetGame: () => void;
  resetGameKeepPlayers: () => void;
  resetRound: () => void;
  updatePlayerViewedRole: (playerIndex: number, viewed: boolean) => void;
  removePlayer: (playerName: string) => void;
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

  const setStartingPlayerIndex = (startingPlayerIndex?: number) => {
    setState((prev) => ({ ...prev, startingPlayerIndex }));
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

  const resetGameKeepPlayers = () => {
    setState((prev) => ({
      ...INITIAL_GAME_STATE,
      settings: prev.settings, // Preserve settings
      recentlyUsedWords: prev.recentlyUsedWords, // Preserve word history
      players: prev.players.map((p) => ({ ...p, hasViewedRole: false })), // Keep players but reset viewed status
      scores: Object.fromEntries(prev.players.map((p) => [p.name, 0])), // Reset scores to 0
    }));
  };

  const resetRound = () => {
    setState((prev) => ({
      ...prev,
      currentWord: undefined,
      currentCategory: undefined,
      fakeArtistIndex: undefined,
      startingPlayerIndex: undefined,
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

  const removePlayer = (playerName: string) => {
    setState((prev) => {
      // Remove player from players array
      const newPlayers = prev.players.filter((p) => p.name !== playerName);

      // Remove player's score
      const newScores = { ...prev.scores };
      delete newScores[playerName];

      // If the removed player was the fake artist, we need to handle it
      let newFakeArtistIndex = prev.fakeArtistIndex;
      if (prev.fakeArtistIndex !== undefined) {
        const removedPlayerIndex = prev.players.findIndex((p) => p.name === playerName);
        if (removedPlayerIndex === prev.fakeArtistIndex) {
          // If the fake artist was removed, reset the round
          return {
            ...prev,
            players: newPlayers,
            scores: newScores,
            currentWord: undefined,
            currentCategory: undefined,
            fakeArtistIndex: undefined,
            voteCounts: undefined,
            fakeArtistGuess: undefined,
          };
        } else if (removedPlayerIndex < prev.fakeArtistIndex) {
          // Adjust fake artist index if a player before them was removed
          newFakeArtistIndex = prev.fakeArtistIndex - 1;
        }
      }

      // Update vote counts if in voting phase
      let newVoteCounts = prev.voteCounts;
      if (prev.voteCounts !== undefined) {
        const removedPlayerIndex = prev.players.findIndex((p) => p.name === playerName);
        const updatedVoteCounts: Record<number, number> = {};

        Object.entries(prev.voteCounts).forEach(([indexStr, count]) => {
          const index = parseInt(indexStr, 10);
          if (index === removedPlayerIndex) {
            // Skip votes for the removed player
            return;
          }
          // Adjust indices for players after the removed one
          const newIndex = index > removedPlayerIndex ? index - 1 : index;
          updatedVoteCounts[newIndex] = count;
        });

        newVoteCounts = updatedVoteCounts;
      }

      return {
        ...prev,
        players: newPlayers,
        scores: newScores,
        fakeArtistIndex: newFakeArtistIndex,
        voteCounts: newVoteCounts,
      };
    });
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
    setStartingPlayerIndex,
    setVoteCounts,
    setFakeArtistGuess,
    resetGame,
    resetGameKeepPlayers,
    resetRound,
    updatePlayerViewedRole,
    removePlayer,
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
