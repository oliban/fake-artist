import { useGame } from './context/GameContext';
import { useTranslation } from 'react-i18next';
import { useLanguageSync } from './hooks/useLanguageSync';
import './App.css';

function App() {
  const { state, setPhase, updateSettings, resetGame } = useGame();
  const { t } = useTranslation();
  useLanguageSync(); // Sync i18next with GameContext language

  return (
    <div className="App">
      <h1>{t('home.title')}</h1>
      <div className="card">
        <p>Current Phase: <strong>{state.phase}</strong></p>
        <p>{t('common.round')}: <strong>{state.currentRound}</strong></p>
        <p>{t('settings.language')}: <strong>{state.settings.language === 'en' ? t('settings.english') : t('settings.swedish')}</strong></p>
        <p>{t('common.players')}: <strong>{state.players.length}</strong></p>

        <div style={{ marginTop: '20px' }}>
          <button onClick={() => setPhase('roleReveal')}>
            Set Phase: {t('roleReveal.title')}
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
  );
}

export default App;
