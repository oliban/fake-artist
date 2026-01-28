import React, { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './RoundResults.css';

export const RoundResults: React.FC = () => {
  const { state, updateScore, setPhase, setCurrentRound, resetRound } = useGame();
  const { t } = useTranslation();

  const fakeArtist = state.fakeArtistIndex !== undefined
    ? state.players[state.fakeArtistIndex]
    : null;

  const realArtists = state.players.filter((_, index) => index !== state.fakeArtistIndex);

  // Determine outcome and award points
  useEffect(() => {
    if (!fakeArtist) return;

    // Determine the outcome based on fakeArtistGuess
    const fakeEscaped = state.fakeArtistGuess === undefined;
    const guessedCorrectly = state.fakeArtistGuess === 'correct';
    const guessedIncorrectly = state.fakeArtistGuess === 'incorrect';

    // Award points based on outcome
    if (fakeEscaped) {
      // Fake artist escaped: +2 points to fake artist
      updateScore(fakeArtist.name, 2);
    } else if (guessedCorrectly) {
      // Fake caught but guessed correctly: +1 point to fake artist
      updateScore(fakeArtist.name, 1);
    } else if (guessedIncorrectly) {
      // Fake caught and wrong guess: +1 point to each real artist
      realArtists.forEach(artist => {
        updateScore(artist.name, 1);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Check if any player reached target score
  const checkWinner = () => {
    const maxScore = Math.max(...Object.values(state.scores));
    return maxScore >= state.settings.targetScore;
  };

  const hasWinner = checkWinner();

  // Determine the highest voted player (if caught)
  const getMostVotedPlayer = () => {
    if (!state.voteCounts) return null;
    const maxVotes = Math.max(...Object.values(state.voteCounts));
    const mostVotedIndex = Object.entries(state.voteCounts)
      .find(([, votes]) => votes === maxVotes)?.[0];
    return mostVotedIndex !== undefined ? state.players[parseInt(mostVotedIndex)] : null;
  };

  const mostVotedPlayer = getMostVotedPlayer();

  const handleNextRound = () => {
    resetRound();
    setCurrentRound(state.currentRound + 1);
    setPhase('roleReveal');
  };

  const handleEndGame = () => {
    setPhase('gameEnd');
  };

  // Determine outcome
  const fakeEscaped = state.fakeArtistGuess === undefined;
  const guessedCorrectly = state.fakeArtistGuess === 'correct';
  const guessedIncorrectly = state.fakeArtistGuess === 'incorrect';

  return (
    <div className="round-results">
      <h1>{t('roundResults.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card results-card">
        {/* Outcome Message */}
        <div className={`outcome-message ${fakeEscaped ? 'fake-escaped' : 'fake-caught'}`}>
          {fakeEscaped ? (
            <>
              <div className="outcome-icon">🎭</div>
              <h2>{t('roundResults.fakeEscaped')}</h2>
            </>
          ) : (
            <>
              <div className="outcome-icon">🔍</div>
              <h2>{t('roundResults.fakeCaught')}</h2>
              {guessedCorrectly && (
                <div className="guess-result correct">
                  ✓ {t('roundResults.correctGuess')}
                </div>
              )}
              {guessedIncorrectly && (
                <div className="guess-result wrong">
                  ✗ {t('roundResults.wrongGuess')}
                </div>
              )}
            </>
          )}
        </div>

        {/* Word and Fake Artist Info */}
        <div className="game-info">
          <div className="info-item">
            <div className="info-label">{t('roundResults.theWord').replace(': {{word}}', '')}:</div>
            <div className="info-value word">{state.currentWord}</div>
          </div>
          <div className="info-item">
            <div className="info-label">{t('roundResults.fakeArtist', { name: '' }).replace(': ', '')}:</div>
            <div className="info-value fake-name">{fakeArtist?.name}</div>
          </div>
          {!fakeEscaped && mostVotedPlayer && (
            <div className="info-item">
              <div className="info-label">{t('roundResults.votedFor', { name: '' }).replace(': ', '')}:</div>
              <div className="info-value">{mostVotedPlayer.name}</div>
            </div>
          )}
          {!fakeEscaped && state.fakeArtistGuess && (
            <div className="info-item">
              <div className="info-label">{t('roundResults.guessed', { guess: '' }).replace(': ', '')}:</div>
              <div className="info-value">{state.fakeArtistGuess === 'correct' ? state.currentWord : t('roundResults.wrongGuess').replace('!', '')}</div>
            </div>
          )}
        </div>

        {/* Scoring Explanation */}
        <div className="scoring-explanation">
          <h3>Scoring</h3>
          {fakeEscaped && (
            <div className="score-item">
              <span className="score-description">
                {t('roundResults.scoring.fakeEscaped', { name: fakeArtist?.name })}
              </span>
            </div>
          )}
          {guessedCorrectly && (
            <div className="score-item">
              <span className="score-description">
                {t('roundResults.scoring.fakeCaughtCorrect', { name: fakeArtist?.name })}
              </span>
            </div>
          )}
          {guessedIncorrectly && (
            <div className="score-item">
              <span className="score-description">
                {t('roundResults.scoring.fakeCaughtWrong')}
              </span>
            </div>
          )}
        </div>

        {/* Current Scores */}
        <div className="current-scores">
          <h3>Current Scores</h3>
          <div className="scores-list">
            {Object.entries(state.scores)
              .sort(([, a], [, b]) => b - a)
              .map(([name, score]) => (
                <div key={name} className="score-row">
                  <span className="player-name">{name}</span>
                  <span className="player-score">{score}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          {hasWinner ? (
            <button className="primary-button" onClick={handleEndGame}>
              {t('roundResults.endGame')}
            </button>
          ) : (
            <button className="primary-button" onClick={handleNextRound}>
              {t('roundResults.nextRound')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
