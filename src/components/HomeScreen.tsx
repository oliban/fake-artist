import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './HomeScreen.css';

export const HomeScreen: React.FC = () => {
  const { state, resetGame, resetGameKeepPlayers, setPhase } = useGame();
  const { t } = useTranslation();
  const [showNewGameModal, setShowNewGameModal] = useState(false);

  // Check if there's a saved game (players exist, meaning game setup was started)
  const hasSavedGame = state.players.length > 0;

  // Check if game is in progress (past player setup)
  const hasGameInProgress = hasSavedGame && state.phase !== 'setup' && state.phase !== 'playerSetup';

  const handleNewGameClick = () => {
    if (hasSavedGame) {
      setShowNewGameModal(true);
    } else {
      resetGame();
      setPhase('playerSetup');
    }
  };

  const handleNewGameFresh = () => {
    resetGame();
    setPhase('playerSetup');
    setShowNewGameModal(false);
  };

  const handleNewGameKeepPlayers = () => {
    resetGameKeepPlayers();
    setPhase('playerSetup');
    setShowNewGameModal(false);
  };

  const handleContinueGame = () => {
    // If we're on setup phase but have players, go to player setup
    // Otherwise continue where we left off (phase is already set)
    if (state.phase === 'setup') {
      setPhase('playerSetup');
    }
    // If phase is anything else, we just stay at home and the App will render the right component
  };

  const handleViewStatistics = () => {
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
            onClick={handleNewGameClick}
          >
            {t('home.newGame')}
          </button>

          {hasSavedGame && (
            <button
              className="home-button secondary"
              onClick={handleContinueGame}
            >
              {hasGameInProgress ? t('home.continueGame') : t('home.continueSetup')}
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

      {showNewGameModal && (
        <div className="modal-overlay" onClick={() => setShowNewGameModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">{t('home.newGameModal.title')}</h2>
            <p className="modal-description">{t('home.newGameModal.description')}</p>

            <div className="modal-buttons">
              <button
                className="modal-button keep-players"
                onClick={handleNewGameKeepPlayers}
              >
                {t('home.newGameModal.keepPlayers')}
              </button>

              <button
                className="modal-button fresh-start"
                onClick={handleNewGameFresh}
              >
                {t('home.newGameModal.freshStart')}
              </button>

              <button
                className="modal-button cancel outline"
                onClick={() => setShowNewGameModal(false)}
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
