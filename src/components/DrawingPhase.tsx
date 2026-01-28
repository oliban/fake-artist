import React from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './DrawingPhase.css';

export const DrawingPhase: React.FC = () => {
  const { state, setPhase, resetRound } = useGame();
  const { t } = useTranslation();

  const handleDoneDrawing = () => {
    setPhase('voting');
  };

  const handleSkipWord = () => {
    // Reset round and go back to role reveal
    resetRound();
    setPhase('roleReveal');
  };

  const currentDrawingRound = 1; // For now, always show round 1 (multi-round drawing is future enhancement)
  const totalDrawingRounds = state.settings.drawingRounds;

  return (
    <div className="drawing-phase">
      <h1>{t('drawing.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card drawing-phase-card">
        <div className="drawing-instructions">
          <p className="instruction-text">{t('drawing.instruction')}</p>

          {state.settings.categoriesEnabled && state.currentCategory && (
            <div className="category-hint">
              {t('drawing.category', { category: state.currentCategory })}
            </div>
          )}

          <div className="drawing-round-info">
            {t('drawing.round', { current: currentDrawingRound, total: totalDrawingRounds })}
          </div>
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
