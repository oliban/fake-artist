import { useGame } from './context/GameContext';
import './App.css';

function App() {
  const { state, setPhase, updateSettings, resetGame } = useGame();

  return (
    <div className="App">
      <h1>Fake Artist</h1>
      <div className="card">
        <p>Current Phase: <strong>{state.phase}</strong></p>
        <p>Current Round: <strong>{state.currentRound}</strong></p>
        <p>Language: <strong>{state.settings.language}</strong></p>
        <p>Players: <strong>{state.players.length}</strong></p>

        <div style={{ marginTop: '20px' }}>
          <button onClick={() => setPhase('roleReveal')}>
            Set Phase: Role Reveal
          </button>
          <button onClick={() => updateSettings({ language: state.settings.language === 'en' ? 'sv' : 'en' })}>
            Toggle Language
          </button>
          <button onClick={resetGame}>
            Reset Game
          </button>
        </div>

        <p style={{ marginTop: '20px', fontSize: '0.9em', color: '#888' }}>
          State persists to localStorage. Refresh the page to test persistence.
        </p>
      </div>
      <p className="read-the-docs">
        Web adaptation of "A Fake Artist Goes to New York"
      </p>
    </div>
  );
}

export default App;
