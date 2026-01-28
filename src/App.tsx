import { useState } from 'react';
import { useGame } from './context/GameContext';
import { useTranslation } from 'react-i18next';
import { useLanguageSync } from './hooks/useLanguageSync';
import { Layout } from './components/Layout';
import { StatisticsScreen } from './components/StatisticsScreen';
import { recordGameResult } from './utils/statistics';
import './App.css';

function App() {
  const { state, setPhase, updateSettings, resetGame, setPlayers, updateScore } = useGame();
  const { t } = useTranslation();
  useLanguageSync(); // Sync i18next with GameContext language
  const [showStatistics, setShowStatistics] = useState(false);

  // Add demo players with scores to showcase scoreboard
  const addDemoData = () => {
    const demoPlayers = [
      { name: 'Alice' },
      { name: 'Bob' },
      { name: 'Charlie' },
      { name: 'Diana' }
    ];
    setPlayers(demoPlayers);
    updateScore('Alice', 5);
    updateScore('Bob', 3);
    updateScore('Charlie', 5);
    updateScore('Diana', 2);
    setPhase('roleReveal');
  };

  // Add demo statistics data
  const addDemoStatistics = () => {
    // Simulate several rounds of game results
    const playerNames = ['Alice', 'Bob', 'Charlie', 'Diana'];

    // Round 1: Alice is fake artist, escapes
    recordGameResult({
      playerNames,
      fakeArtistName: 'Alice',
      fakeArtistEscaped: true,
      fakeArtistGuessedCorrectly: false,
      winner: 'Alice',
      votesPerPlayer: {
        'Bob': 'Charlie',
        'Charlie': 'Diana',
        'Diana': 'Bob'
      }
    });

    // Round 2: Bob is fake artist, caught but guesses correctly
    recordGameResult({
      playerNames,
      fakeArtistName: 'Bob',
      fakeArtistEscaped: false,
      fakeArtistGuessedCorrectly: true,
      winner: 'Bob',
      votesPerPlayer: {
        'Alice': 'Bob',
        'Charlie': 'Bob',
        'Diana': 'Bob'
      }
    });

    // Round 3: Charlie is fake artist, caught and wrong guess
    recordGameResult({
      playerNames,
      fakeArtistName: 'Charlie',
      fakeArtistEscaped: false,
      fakeArtistGuessedCorrectly: false,
      winner: ['Alice', 'Bob', 'Diana'],
      votesPerPlayer: {
        'Alice': 'Charlie',
        'Bob': 'Charlie',
        'Diana': 'Charlie'
      }
    });

    // Round 4: Diana is fake artist, escapes
    recordGameResult({
      playerNames,
      fakeArtistName: 'Diana',
      fakeArtistEscaped: true,
      fakeArtistGuessedCorrectly: false,
      winner: 'Diana',
      votesPerPlayer: {
        'Alice': 'Bob',
        'Bob': 'Alice',
        'Charlie': 'Bob'
      }
    });

    // Round 5: Bob is fake artist again, caught and wrong guess
    recordGameResult({
      playerNames,
      fakeArtistName: 'Bob',
      fakeArtistEscaped: false,
      fakeArtistGuessedCorrectly: false,
      winner: ['Alice', 'Charlie', 'Diana'],
      votesPerPlayer: {
        'Alice': 'Bob',
        'Charlie': 'Bob',
        'Diana': 'Bob'
      }
    });

    alert('Demo statistics data added! Click "Statistics" to view.');
  };

  if (showStatistics) {
    return (
      <Layout>
        <StatisticsScreen onBack={() => setShowStatistics(false)} />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="App">
        <h1>{t('home.title')}</h1>
        <div className="card">
          <p>Current Phase: <strong>{state.phase}</strong></p>
          <p>{t('common.round')}: <strong>{state.currentRound}</strong></p>
          <p>{t('settings.language')}: <strong>{state.settings.language === 'en' ? t('settings.english') : t('settings.swedish')}</strong></p>
          <p>{t('common.players')}: <strong>{state.players.length}</strong></p>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button onClick={addDemoData}>
              Add Demo Players & Scores
            </button>
            <button onClick={() => setPhase('roleReveal')}>
              Set Phase: {t('roleReveal.title')}
            </button>
            <button onClick={() => updateSettings({ language: state.settings.language === 'en' ? 'sv' : 'en' })}>
              {state.settings.language === 'en' ? t('settings.swedish') : t('settings.english')}
            </button>
            <button onClick={resetGame}>
              {t('home.newGame')}
            </button>
            <button className="secondary" onClick={() => setShowStatistics(true)}>
              {t('home.statistics')}
            </button>
            <button className="success" onClick={addDemoStatistics}>
              Add Demo Statistics
            </button>
          </div>

          <p style={{ marginTop: '20px', fontSize: '0.9em', color: '#888' }}>
            State persists to localStorage. Refresh the page to test persistence.
          </p>
        </div>
        <p className="read-the-docs">
          {t('home.subtitle')}
        </p>
      </div>
    </Layout>
  );
}

export default App;
