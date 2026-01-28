import React from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './GuessPhase.css';

export const GuessPhase: React.FC = () => {
  const { state, setFakeArtistGuess, setPhase } = useGame();
  const { t } = useTranslation();

  const fakeArtist = state.fakeArtistIndex !== undefined
    ? state.players[state.fakeArtistIndex]
    : null;

  const handleGuessResult = (correct: boolean) => {
    setFakeArtistGuess(correct ? 'correct' : 'incorrect');
    setPhase('roundResults');
  };

  return (
    <div className="guess-phase">
      <h1>{t('guess.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card guess-phase-card">
        <div className="caught-message">
          <p className="caught-text">
            {t('guess.fakeArtistIs', { name: fakeArtist?.name || 'Unknown' })}
          </p>
          <p className="guess-question">
            {t('guess.canTheyGuess')}
          </p>
        </div>

        <div className="guess-buttons">
          <button
            className="guess-button correct-button"
            onClick={() => handleGuessResult(true)}
          >
            {t('common.yes')}
          </button>
          <button
            className="guess-button incorrect-button"
            onClick={() => handleGuessResult(false)}
          >
            {t('common.no')}
          </button>
        </div>
      </div>
    </div>
  );
};
