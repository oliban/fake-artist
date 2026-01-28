import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import { Player } from '../types/game';
import './PlayerSetup.css';

export const PlayerSetup: React.FC = () => {
  const { state, setPlayers, setPhase } = useGame();
  const { t } = useTranslation();
  const [playerName, setPlayerName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const MIN_PLAYERS = 3;
  const MAX_PLAYERS = 12;

  const handleAddPlayer = () => {
    // Clear any previous error message
    setErrorMessage('');

    // Trim the name to remove whitespace
    const trimmedName = playerName.trim();

    // Validate name is not empty
    if (!trimmedName) {
      setErrorMessage(t('errors.invalidName'));
      return;
    }

    // Check if max players reached
    if (state.players.length >= MAX_PLAYERS) {
      setErrorMessage(t('setup.maxPlayers'));
      return;
    }

    // Add player to the list
    const newPlayer: Player = { name: trimmedName, hasViewedRole: false };
    setPlayers([...state.players, newPlayer]);

    // Clear input field
    setPlayerName('');
  };

  const handleRemovePlayer = (index: number) => {
    const updatedPlayers = state.players.filter((_, i) => i !== index);
    setPlayers(updatedPlayers);
    setErrorMessage(''); // Clear error message when removing a player
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddPlayer();
    }
  };

  const handleStartGame = () => {
    if (state.players.length < MIN_PLAYERS) {
      setErrorMessage(t('setup.minPlayers'));
      return;
    }

    // Move to the next phase (game settings or role reveal)
    // Based on the context, moving to 'roleReveal' for now
    setPhase('roleReveal');
  };

  const canStartGame = state.players.length >= MIN_PLAYERS;

  return (
    <div className="player-setup">
      <h1>{t('setup.title')}</h1>

      <div className="card player-setup-card">
        <div className="player-input-section">
          <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t('setup.playerName')}
            className="player-input"
            maxLength={50}
          />
          <button
            onClick={handleAddPlayer}
            disabled={state.players.length >= MAX_PLAYERS}
            className="add-player-button"
          >
            {t('setup.addPlayer')}
          </button>
        </div>

        {errorMessage && (
          <div className="error-message">
            {errorMessage}
          </div>
        )}

        <div className="player-count">
          {state.players.length}/{MAX_PLAYERS} {t('common.players').toLowerCase()}
        </div>

        <div className="players-list">
          {state.players.length === 0 ? (
            <div className="no-players">
              {t('errors.noPlayers')}
            </div>
          ) : (
            state.players.map((player, index) => (
              <div key={index} className="player-item">
                <span className="player-name">{player.name}</span>
                <button
                  onClick={() => handleRemovePlayer(index)}
                  className="remove-button"
                  aria-label={t('setup.remove')}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        <button
          onClick={handleStartGame}
          disabled={!canStartGame}
          className="start-game-button"
        >
          {t('setup.startGame')}
        </button>

        {!canStartGame && state.players.length > 0 && (
          <div className="info-message">
            {t('setup.minPlayers')}
          </div>
        )}
      </div>
    </div>
  );
};
