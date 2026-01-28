import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './VoteEntry.css';

export const VoteEntry: React.FC = () => {
  const { state, setPhase } = useGame();
  const { t } = useTranslation();
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState<number | null>(null);
  const [selectedNoMajority, setSelectedNoMajority] = useState<boolean>(false);

  const handlePlayerSelect = (index: number) => {
    setSelectedPlayerIndex(index);
    setSelectedNoMajority(false);
  };

  const handleNoMajoritySelect = () => {
    setSelectedNoMajority(true);
    setSelectedPlayerIndex(null);
  };

  const handleSubmit = () => {
    if (selectedNoMajority) {
      // No majority means fake artist escapes
      setPhase('roundResults');
    } else if (selectedPlayerIndex !== null) {
      // A player was accused - check if it's the fake artist
      // Go to guess phase if fake artist caught, or roundResults if wrong player
      if (selectedPlayerIndex === state.fakeArtistIndex) {
        // Fake artist was caught - they get to guess
        setPhase('guess');
      } else {
        // Wrong player accused - fake artist escapes
        setPhase('roundResults');
      }
    }
  };

  const isSubmitDisabled = selectedPlayerIndex === null && !selectedNoMajority;

  return (
    <div className="vote-entry">
      <h1>{t('voting.title')}</h1>

      <div className="round-indicator">
        {t('common.round')} {state.currentRound}
      </div>

      <div className="card vote-entry-card">
        <p className="vote-instruction">{t('voting.instruction')}</p>

        <div className="voting-options">
          <div className="players-voting-grid">
            {state.players.map((player, index) => (
              <button
                key={index}
                className={`player-vote-option ${selectedPlayerIndex === index ? 'selected' : ''}`}
                onClick={() => handlePlayerSelect(index)}
              >
                <span className="player-vote-name">{player.name}</span>
                {selectedPlayerIndex === index && (
                  <span className="selection-indicator" aria-label="Selected">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="no-majority-option">
            <button
              className={`no-majority-button ${selectedNoMajority ? 'selected' : ''}`}
              onClick={handleNoMajoritySelect}
            >
              <span className="no-majority-text">{t('voting.noMajority')}</span>
              {selectedNoMajority && (
                <span className="selection-indicator" aria-label="Selected">✓</span>
              )}
            </button>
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
