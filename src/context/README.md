# Game State Management

This directory contains the core state management for the Fake Artist game using React Context API.

## Architecture

- **GameContext.tsx**: Main context provider with localStorage persistence
- **game.ts**: TypeScript type definitions for game state
- **index.ts**: Convenient re-exports

## Features

- Full game state persistence to localStorage
- Automatic save on every state change
- Automatic restore on app load
- Type-safe state management with TypeScript
- Comprehensive API for all game operations

## Usage

### Basic Setup

The `GameProvider` is already wrapped around the App in `main.tsx`:

```tsx
import { GameProvider } from './context/GameContext';

<GameProvider>
  <App />
</GameProvider>
```

### Using the Hook

Access game state and actions anywhere in your components:

```tsx
import { useGame } from './context/GameContext';

function MyComponent() {
  const { state, setPhase, updateScore } = useGame();

  return (
    <div>
      <p>Current phase: {state.phase}</p>
      <button onClick={() => setPhase('roleReveal')}>
        Start Role Reveal
      </button>
    </div>
  );
}
```

## API Reference

### State Properties

- `state.players`: Array of players with names and role view status
- `state.scores`: Record of player names to scores
- `state.currentRound`: Current round number (0-indexed)
- `state.phase`: Current game phase
- `state.settings`: Game settings (target score, drawing rounds, etc.)
- `state.recentlyUsedWords`: Array of recently used words (max 100)
- `state.currentWord`: The word for the current round
- `state.currentCategory`: The category for the current round
- `state.fakeArtistIndex`: Index of the fake artist in the players array
- `state.voteCounts`: Record of player index to vote count
- `state.fakeArtistGuess`: The fake artist's guess

### Actions

#### Player Management
- `setPlayers(players: Player[])`: Set all players
- `updatePlayerViewedRole(playerIndex: number, viewed: boolean)`: Mark player as viewed role

#### Score Management
- `setScores(scores: Record<string, number>)`: Set all scores
- `updateScore(playerName: string, points: number)`: Add points to a player

#### Game Flow
- `setCurrentRound(round: number)`: Set current round number
- `setPhase(phase: GamePhase)`: Change game phase
- `resetRound()`: Reset round-specific state
- `resetGame()`: Reset entire game (preserves settings and word history)

#### Settings
- `setSettings(settings: GameSettings)`: Replace all settings
- `updateSettings(settings: Partial<GameSettings>)`: Update specific settings

#### Word Management
- `setRecentlyUsedWords(words: string[])`: Set word history
- `addRecentlyUsedWord(word: string)`: Add word to history (auto-limits to 100)
- `setCurrentWord(word?: string)`: Set current round word
- `setCurrentCategory(category?: string)`: Set current round category

#### Round State
- `setFakeArtistIndex(index?: number)`: Set who is the fake artist
- `setVoteCounts(counts?: Record<number, number>)`: Set voting results
- `setFakeArtistGuess(guess?: string)`: Set fake artist's guess

## Game Phases

The game follows these phases in order:

1. `setup` - Adding players and configuring settings
2. `roleReveal` - Players viewing their roles
3. `drawing` - Players drawing on paper
4. `voting` - Players voting for who they think is the fake
5. `guess` - Fake artist guesses the word (if caught)
6. `roundResults` - Display round results
7. `gameEnd` - Game complete, show final scores

## localStorage

All game state is automatically persisted to localStorage under the key `fake-artist-game-state`. This ensures:

- Game survives page refresh
- Game survives app crash
- Game survives phone restart
- No backend required

The state is saved on every change using a `useEffect` hook that watches the entire state object.
