import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './Scoreboard.css';

export const Scoreboard: React.FC = () => {
  const { state, removePlayer } = useGame();
  const { t } = useTranslation();
  const [confirmingRemove, setConfirmingRemove] = useState<string | null>(null);

  // Get players with their scores, sorted by score descending
  const playersWithScores = state.players.map((player) => ({
    name: player.name,
    score: state.scores[player.name] || 0,
  })).sort((a, b) => b.score - a.score);

  // Find the highest score to determine leader(s)
  const highestScore = playersWithScores.length > 0 ? playersWithScores[0].score : 0;
  const hasLeader = highestScore > 0;

  // Show remove buttons only when game is active (not in setup phase)
  const canRemovePlayers = state.phase !== 'setup' && state.players.length > 3;

  const handleRemoveClick = (playerName: string) => {
    if (state.players.length <= 3) {
      return;
    }
    setConfirmingRemove(playerName);
  };

  const handleConfirmRemove = () => {
    if (confirmingRemove) {
      removePlayer(confirmingRemove);
      setConfirmingRemove(null);
    }
  };

  const handleCancelRemove = () => {
    setConfirmingRemove(null);
  };

  return (
    <div className="scoreboard">
      <div className="scoreboard-header">
        <h3>{t('scoreboard.title')}</h3>
      </div>
      <div className="scoreboard-content">
        {playersWithScores.length === 0 ? (
          <p className="scoreboard-empty">{t('scoreboard.noPlayers')}</p>
        ) : (
          <ul className="scoreboard-list">
            {playersWithScores.map((player) => {
              const isLeader = hasLeader && player.score === highestScore;
              return (
                <li
                  key={player.name}
                  className={`scoreboard-item ${isLeader ? 'leader' : ''}`}
                >
                  <div className="scoreboard-player">
                    {isLeader && (
                      <span className="leader-icon" aria-label="Leader">
                        👑
                      </span>
                    )}
                    <span className="player-name">{player.name}</span>
                  </div>
                  <div className="scoreboard-actions">
                    <span className="player-score">
                      {player.score}
                    </span>
                    {canRemovePlayers && (
                      <button
                        className="remove-player-btn"
                        onClick={() => handleRemoveClick(player.name)}
                        aria-label={t('scoreboard.removePlayer')}
                        title={t('scoreboard.removePlayer')}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {confirmingRemove && (
        <div className="remove-confirmation-overlay">
          <div className="remove-confirmation-dialog">
            <h4>{t('scoreboard.confirmRemoveTitle')}</h4>
            <p>{t('scoreboard.confirmRemoveMessage', { name: confirmingRemove })}</p>
            <div className="remove-confirmation-actions">
              <button
                className="btn btn-secondary"
                onClick={handleCancelRemove}
              >
                {t('common.cancel')}
              </button>
              <button
                className="btn btn-danger"
                onClick={handleConfirmRemove}
              >
                {t('common.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
