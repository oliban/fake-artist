import React from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './HomeScreen.css';

export const HomeScreen: React.FC = () => {
  const { state, resetGame, setPhase } = useGame();
  const { t } = useTranslation();

  // Check if there's a saved game (players exist, meaning game setup was started)
  const hasSavedGame = state.players.length > 0;

  const handleNewGame = () => {
    resetGame();
    setPhase('playerSetup');
  };

  const handleContinueGame = () => {
    setPhase('playerSetup');
  };

  const handleViewStatistics = () => {
    // Navigate to statistics view
    // This will be implemented when statistics screen is created
    console.log('View statistics clicked');
  };

  return (
    <div className="home-screen">
      <div className="home-content">
        <h1 className="home-title">{t('home.title')}</h1>
        <p className="home-subtitle">{t('home.subtitle')}</p>

        <div className="home-buttons">
          <button
            className="home-button primary"
            onClick={handleNewGame}
          >
            {t('home.newGame')}
          </button>

          {hasSavedGame && (
            <button
              className="home-button secondary"
              onClick={handleContinueGame}
            >
              {t('home.continueGame')}
            </button>
          )}

          <button
            className="home-button outline"
            onClick={handleViewStatistics}
          >
            {t('home.statistics')}
          </button>
        </div>
      </div>
    </div>
  );
};
