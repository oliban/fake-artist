import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './GuessPhase.css';

export const GuessPhase: React.FC = () => {
  const { state, setFakeArtistGuess, setPhase } = useGame();
  const { t } = useTranslation();
  const [countdown, setCountdown] = useState<number | null>(3);
  const [showWord, setShowWord] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const fakeArtist = state.fakeArtistIndex !== undefined
    ? state.players[state.fakeArtistIndex]
    : null;

  useEffect(() => {
    // Countdown sequence: 3, 2, 1, then reveal word
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Countdown finished, show the word
      const wordTimer = setTimeout(() => {
        setShowWord(true);
        // Show buttons after word animation
        setTimeout(() => {
          setShowButtons(true);
        }, 500);
      }, 500);
      return () => clearTimeout(wordTimer);
    }
  }, [countdown]);

  const handleGuessResult = (correct: boolean) => {
    // Store the result as "correct" or "incorrect" string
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
          <p className="caught-instruction">
            {t('guess.instruction')}
          </p>
        </div>

        {countdown !== null && countdown > 0 && (
          <div className="countdown-container">
            <div className="countdown-number" key={countdown}>
              {countdown}
            </div>
          </div>
        )}

        {showWord && (
          <div className="word-reveal-container">
            <div className="word-reveal-label">
              {t('roundResults.theWord').replace(': {{word}}', '')}:
            </div>
            <div className="word-reveal">
              {state.currentWord}
            </div>
          </div>
        )}

        {showButtons && (
          <div className="guess-buttons">
            <button
              className="guess-button correct-button"
              onClick={() => handleGuessResult(true)}
            >
              {t('roundResults.correctGuess').replace('!', '')}
            </button>
            <button
              className="guess-button incorrect-button"
              onClick={() => handleGuessResult(false)}
            >
              {t('roundResults.wrongGuess').replace('!', '')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
