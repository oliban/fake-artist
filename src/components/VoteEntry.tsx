import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './VoteEntry.css';

export const VoteEntry: React.FC = () => {
  const { state, setPhase } = useGame();
  const { t } = useTranslation();
  // Allow multiple selections for ties (official rules: all tied players are named)
  const [selectedPlayerIndices, setSelectedPlayerIndices] = useState<number[]>([]);

  const handlePlayerSelect = (index: number) => {
    setSelectedPlayerIndices(prev => {
      if (prev.includes(index)) {
        // Deselect if already selected
        return prev.filter(i => i !== index);
      } else {
        // Add to selection
        return [...prev, index];
      }
    });
  };

  const handleSubmit = () => {
    if (selectedPlayerIndices.length === 0) return;

    // Official rules: In a tie, all tied players are named as the fake artist
    // If fake artist is among those selected/tied, they are caught
    const fakeArtistCaught = selectedPlayerIndices.includes(state.fakeArtistIndex!);

    if (fakeArtistCaught) {
      // Fake artist was caught - they get to guess
      setPhase('guess');
    } else {
      // Fake artist not among accused - they escape
      setPhase('roundResults');
    }
  };

  const isSubmitDisabled = selectedPlayerIndices.length === 0;

  return (
    <div className="vote-entry">
      <h1>{t('voting.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card vote-entry-card">
        <div className="vote-instruction">
          <p className="vote-instruction-text">{t('voting.instruction')}</p>
          <table className="scores-table">
            <tbody>
              {state.players.map((player) => (
                <tr key={player.name}>
                  <td className="scores-table-name">{player.name}</td>
                  <td className="scores-table-score">{state.scores[player.name] || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="voting-options">
          <p className="tie-hint">{t('voting.tieHint')}</p>
          <div className="players-voting-grid">
            {state.players.map((player, index) => (
              <button
                key={index}
                className={`player-vote-option ${selectedPlayerIndices.includes(index) ? 'selected' : ''}`}
                onClick={() => handlePlayerSelect(index)}
              >
                <span className="player-vote-name">{player.name}</span>
                {selectedPlayerIndices.includes(index) && (
                  <span className="selection-indicator" aria-label="Selected">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitDisabled}
          className="submit-vote-button primary-button"
        >
          {t('voting.submitVote')}
        </button>
      </div>
    </div>
  );
};
