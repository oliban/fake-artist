const STATISTICS_STORAGE_KEY = 'fake-artist-statistics';

export interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  timesAsFakeArtist: number;
  fakeArtistEscapes: number;
  correctAccusations: number;
  totalVotes: number;
}

interface AllPlayerStats {
  [playerName: string]: PlayerStats;
}

interface GameResultData {
  playerNames: string[];
  fakeArtistName: string;
  fakeArtistEscaped: boolean;
  fakeArtistGuessedCorrectly: boolean;
  winner?: string | string[]; // Can be a single winner or multiple tied winners
  votesPerPlayer?: Record<string, string>; // voter -> votedFor
}

// Initialize empty stats for a player
const createEmptyStats = (): PlayerStats => ({
  gamesPlayed: 0,
  wins: 0,
  timesAsFakeArtist: 0,
  fakeArtistEscapes: 0,
  correctAccusations: 0,
  totalVotes: 0,
});

// Load all statistics from localStorage
const loadStatistics = (): AllPlayerStats => {
  try {
    const stored = localStorage.getItem(STATISTICS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load statistics from localStorage:', error);
  }
  return {};
};

// Save all statistics to localStorage
const saveStatistics = (stats: AllPlayerStats): void => {
  try {
    localStorage.setItem(STATISTICS_STORAGE_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Failed to save statistics to localStorage:', error);
  }
};

/**
 * Get statistics for a specific player by exact case-sensitive name match
 */
export const getPlayerStats = (name: string): PlayerStats => {
  const allStats = loadStatistics();
  return allStats[name] || createEmptyStats();
};

/**
 * Get all player statistics
 */
export const getAllPlayerStats = (): Record<string, PlayerStats> => {
  return loadStatistics();
};

/**
 * Record the result of a game round
 */
export const recordGameResult = (data: GameResultData): void => {
  const allStats = loadStatistics();

  // Update stats for all players
  data.playerNames.forEach((playerName) => {
    if (!allStats[playerName]) {
      allStats[playerName] = createEmptyStats();
    }

    const stats = allStats[playerName];
    stats.gamesPlayed += 1;

    // Check if this player is a winner
    if (data.winner) {
      if (Array.isArray(data.winner)) {
        // Multiple winners (tied)
        if (data.winner.includes(playerName)) {
          stats.wins += 1;
        }
      } else if (data.winner === playerName) {
        // Single winner
        stats.wins += 1;
      }
    }

    // Track fake artist stats
    if (playerName === data.fakeArtistName) {
      stats.timesAsFakeArtist += 1;
      if (data.fakeArtistEscaped || data.fakeArtistGuessedCorrectly) {
        stats.fakeArtistEscapes += 1;
      }
    }

    // Track voting accuracy
    if (data.votesPerPlayer && data.votesPerPlayer[playerName]) {
      stats.totalVotes += 1;
      const votedFor = data.votesPerPlayer[playerName];
      if (votedFor === data.fakeArtistName) {
        stats.correctAccusations += 1;
      }
    }
  });

  saveStatistics(allStats);
};

/**
 * Clear all statistics (useful for testing or reset)
 */
export const clearAllStatistics = (): void => {
  try {
    localStorage.removeItem(STATISTICS_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear statistics from localStorage:', error);
  }
};

/**
 * Calculate success rate for fake artist (0-100)
 */
export const calculateFakeArtistSuccessRate = (stats: PlayerStats): number => {
  if (stats.timesAsFakeArtist === 0) return 0;
  return Math.round((stats.fakeArtistEscapes / stats.timesAsFakeArtist) * 100);
};

/**
 * Calculate accusation accuracy (0-100)
 */
export const calculateAccusationAccuracy = (stats: PlayerStats): number => {
  if (stats.totalVotes === 0) return 0;
  return Math.round((stats.correctAccusations / stats.totalVotes) * 100);
};
