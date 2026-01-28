import React from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './GameEnd.css';

export const GameEnd: React.FC = () => {
  const { state, resetGame, setPhase } = useGame();
  const { t } = useTranslation();

  // Get all scores sorted by highest first
  const sortedScores = Object.entries(state.scores)
    .sort(([, a], [, b]) => b - a);

  // Determine winner(s) - handle ties
  const maxScore = sortedScores.length > 0 ? sortedScores[0][1] : 0;
  const winners = sortedScores.filter(([, score]) => score === maxScore);

  const handleNewGame = () => {
    resetGame();
    setPhase('setup');
  };

  const handleBackToHome = () => {
    setPhase('setup');
  };

  return (
    <div className="game-end">
      <div className="confetti-container">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              backgroundColor: [
                'var(--color-primary)',
                'var(--color-secondary)',
                'var(--color-accent)',
                'var(--color-success)',
                'var(--color-purple)',
                'var(--color-info)',
              ][Math.floor(Math.random() * 6)],
            }}
          />
        ))}
      </div>

      <div className="game-end-content">
        <h1 className="game-end-title">{t('gameEnd.title')}</h1>

        <div className="card winner-card">
          <div className="trophy-icon">🏆</div>

          {winners.length === 1 ? (
            <h2 className="winner-announcement">
              {t('gameEnd.winner', { name: winners[0][0] })}
            </h2>
          ) : (
            <h2 className="winner-announcement">
              {t('gameEnd.winners', { names: winners.map(([name]) => name).join(', ') })}
            </h2>
          )}

          <div className="winner-score">
            {maxScore} {t('common.points', { count: maxScore })}
          </div>
        </div>

        <div className="card scores-card">
          <h3>{t('gameEnd.finalScores')}</h3>

          <div className="final-scores-list">
            {sortedScores.map(([name, score], index) => (
              <div
                key={name}
                className={`final-score-row ${index === 0 ? 'first-place' : ''} ${
                  winners.some(([winnerName]) => winnerName === name) ? 'winner' : ''
                }`}
              >
                <div className="rank-badge">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                </div>
                <div className="player-info">
                  <span className="player-name">{name}</span>
                </div>
                <div className="player-score">
                  {score}
                </div>
              </div>
            ))}
          </div>

          <div className="game-summary">
            <div className="summary-item">
              <span className="summary-label">{t('common.round')}s</span>
              <span className="summary-value">{state.currentRound}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">{t('common.players')}</span>
              <span className="summary-value">{state.players.length}</span>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="primary-button new-game" onClick={handleNewGame}>
            {t('gameEnd.newGame')}
          </button>
          <button className="outline secondary-button" onClick={handleBackToHome}>
            {t('gameEnd.backToHome')}
          </button>
        </div>
      </div>
    </div>
  );
};
