import { useGame } from './context/GameContext';
import { useTranslation } from 'react-i18next';
import { useLanguageSync } from './hooks/useLanguageSync';
import { Layout } from './components/Layout';
import { PlayerSetup } from './components/PlayerSetup';
import { RoleReveal } from './components/RoleReveal';
import './App.css';

function App() {
  const { state, setPhase, updateSettings, resetGame, setPlayers, updateScore } = useGame();
  const { t } = useTranslation();
  useLanguageSync(); // Sync i18next with GameContext language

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

  // Render appropriate component based on game phase
  if (state.phase === 'setup') {
    return (
      <Layout>
        <PlayerSetup />
      </Layout>
    );
  }

  if (state.phase === 'roleReveal') {
    return (
      <Layout>
        <RoleReveal />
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
            <button onClick={() => setPhase('setup')}>
              Set Phase: {t('setup.title')}
            </button>
            <button onClick={() => updateSettings({ language: state.settings.language === 'en' ? 'sv' : 'en' })}>
              {state.settings.language === 'en' ? t('settings.swedish') : t('settings.english')}
            </button>
            <button onClick={resetGame}>
              {t('home.newGame')}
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
