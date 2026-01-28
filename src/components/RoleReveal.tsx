import React, { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import { selectRandomWord } from '../utils/wordSelection';
import wordsEn from '../data/words-en.json';
import wordsSv from '../data/words-sv.json';
import type { WordEntry } from '../data/types';
import './RoleReveal.css';

export const RoleReveal: React.FC = () => {
  const {
    state,
    setCurrentWord,
    setCurrentCategory,
    setFakeArtistIndex,
    setStartingPlayerIndex,
    updatePlayerViewedRole,
    setPhase,
    addRecentlyUsedWord,
  } = useGame();
  const { t } = useTranslation();
  const [revealedPlayerIndex, setRevealedPlayerIndex] = useState<number | null>(null);

  // Initialize word, category, fake artist, and starting player on mount
  useEffect(() => {
    // Only initialize if not already set
    if (state.currentWord === undefined || state.fakeArtistIndex === undefined) {
      // Select word list based on language
      const wordList: WordEntry[] = state.settings.language === 'en' ? wordsEn : wordsSv;

      // Select random word
      const selectedWord = selectRandomWord(wordList, state.recentlyUsedWords);
      setCurrentWord(selectedWord.word);
      setCurrentCategory(selectedWord.category);
      addRecentlyUsedWord(selectedWord.word);

      // Select random fake artist
      const randomFakeIndex = Math.floor(Math.random() * state.players.length);
      setFakeArtistIndex(randomFakeIndex);

      // Select random starting player
      const randomStartIndex = Math.floor(Math.random() * state.players.length);
      setStartingPlayerIndex(randomStartIndex);
    } else if (state.startingPlayerIndex === undefined) {
      // Backfill starting player for games that were started before this feature
      const randomStartIndex = Math.floor(Math.random() * state.players.length);
      setStartingPlayerIndex(randomStartIndex);
    }
  }, []); // Empty dependency array - only run on mount

  const handlePlayerToggle = (index: number) => {
    if (revealedPlayerIndex === index) {
      // Hide the role
      setRevealedPlayerIndex(null);
    } else {
      // Show the role
      setRevealedPlayerIndex(index);
      // Mark as viewed
      if (!state.players[index].hasViewedRole) {
        updatePlayerViewedRole(index, true);
      }
    }
  };

  const handleProceedToDrawing = () => {
    setPhase('drawing');
  };

  const isFakeArtist = (index: number) => {
    return state.fakeArtistIndex === index;
  };

  const allPlayersHaveViewed = state.players.every(player => player.hasViewedRole);

  // Don't render until word and fake artist are selected
  if (state.currentWord === undefined || state.fakeArtistIndex === undefined) {
    return (
      <div className="role-reveal">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="role-reveal">
      <h1>{t('roleReveal.title')}</h1>
      <div className="round-indicator">
        {t('roleReveal.round', { round: state.currentRound })}
      </div>

      <div className="card role-reveal-card">
        <p className="pass-device-text">{t('roleReveal.passDevice')}</p>

        <div className="players-grid">
          {state.players.map((player, index) => (
            <div key={index} className="player-reveal-item">
              <button
                className={`player-reveal-button ${revealedPlayerIndex === index ? 'revealed' : ''} ${player.hasViewedRole ? 'viewed' : ''}`}
                onClick={() => handlePlayerToggle(index)}
              >
                <div className="player-reveal-header">
                  <span className="player-reveal-name">{player.name}</span>
                  {player.hasViewedRole && (
                    <span className="checkmark" aria-label="Viewed">✓</span>
                  )}
                </div>

                {revealedPlayerIndex === index && (
                  <div className="role-info">
                    {isFakeArtist(index) ? (
                      <>
                        <div className="role-title fake-artist-title">
                          {t('roleReveal.fakeArtist.title')}
                        </div>
                        {state.settings.categoriesEnabled && state.currentCategory && (
                          <div className="role-category">
                            {t('roleReveal.fakeArtist.category', { category: state.currentCategory })}
                          </div>
                        )}
                        <div className="role-instruction">
                          {t('roleReveal.fakeArtist.instruction')}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="role-title real-artist-title">
                          {t('roleReveal.realArtist.title')}
                        </div>
                        {state.settings.categoriesEnabled && state.currentCategory && (
                          <div className="role-category">
                            {t('roleReveal.realArtist.category', { category: state.currentCategory })}
                          </div>
                        )}
                        <div className="role-word">
                          {t('roleReveal.realArtist.word', { word: state.currentWord })}
                        </div>
                        <div className="role-instruction">
                          {t('roleReveal.realArtist.instruction')}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>

        {allPlayersHaveViewed && (
          <div className="all-revealed-message">
            {t('roleReveal.allRevealed')}
          </div>
        )}

        <button
          onClick={handleProceedToDrawing}
          disabled={!allPlayersHaveViewed}
          className="proceed-button"
        >
          {t('roleReveal.startDrawing')}
        </button>
      </div>
    </div>
  );
};
