import React, { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './DrawingPhase.css';

export const DrawingPhase: React.FC = () => {
  const { state, setPhase, resetRound, setStartingPlayerIndex } = useGame();
  const { t } = useTranslation();

  // Backfill starting player for games that were started before this feature
  useEffect(() => {
    if (state.startingPlayerIndex === undefined && state.players.length > 0) {
      const randomStartIndex = Math.floor(Math.random() * state.players.length);
      setStartingPlayerIndex(randomStartIndex);
    }
  }, []);

  const handleDoneDrawing = () => {
    setPhase('voting');
  };

  const handleSkipWord = () => {
    // Reset round and go back to role reveal
    resetRound();
    setPhase('roleReveal');
  };

  return (
    <div className="drawing-phase">
      <h1>{t('drawing.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card drawing-phase-card">
        <div className="drawing-instructions">
          <p className="instruction-text">{t('drawing.instruction')}</p>

          {state.startingPlayerIndex !== undefined && (
            <p className="starting-player">
              {t('drawing.startingPlayer', { name: state.players[state.startingPlayerIndex].name })}
            </p>
          )}

          {state.settings.categoriesEnabled && state.currentCategory && (
            <div className="category-hint">
              {t('drawing.category', { category: state.currentCategory })}
            </div>
          )}
        </div>

        <div className="drawing-phase-actions">
          <button
            onClick={handleDoneDrawing}
            className="done-button primary-button"
          >
            {t('drawing.finishDrawing')}
          </button>

          <button
            onClick={handleSkipWord}
            className="skip-button secondary-button"
          >
            {t('drawing.skipWord')}
          </button>
        </div>
      </div>
    </div>
  );
};
