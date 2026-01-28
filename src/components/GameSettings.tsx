import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useTranslation } from 'react-i18next';
import './GameSettings.css';

export const GameSettings: React.FC = () => {
  const { state, updateSettings, setPhase } = useGame();
  const { t } = useTranslation();

  // Local state for settings form
  const [targetScore, setTargetScore] = useState(state.settings.targetScore);
  const [drawingRounds, setDrawingRounds] = useState(state.settings.drawingRounds);
  const [categoriesEnabled, setCategoriesEnabled] = useState(state.settings.categoriesEnabled);
  const [language, setLanguage] = useState(state.settings.language);

  const handleStartGame = () => {
    // Update all settings at once
    updateSettings({
      targetScore,
      drawingRounds,
      categoriesEnabled,
      language,
    });

    // Move to role reveal phase
    setPhase('roleReveal');
  };

  const handleLanguageChange = (newLanguage: 'en' | 'sv') => {
    setLanguage(newLanguage);
    // Update immediately so translations update
    updateSettings({ language: newLanguage });
  };

  return (
    <div className="game-settings">
      <div className="card">
        <h2>{t('settings.title')}</h2>

        <div className="settings-section">
          <label htmlFor="target-score" className="setting-label">
            <span className="setting-label-text">{t('settings.targetScore')}</span>
            <span className="setting-description">{t('settings.targetScoreDesc')}</span>
          </label>
          <div className="setting-control">
            <input
              type="range"
              id="target-score"
              min="3"
              max="10"
              value={targetScore}
              onChange={(e) => setTargetScore(Number(e.target.value))}
              className="range-input"
            />
            <div className="range-value">{targetScore}</div>
          </div>
        </div>

        <div className="settings-section">
          <label htmlFor="drawing-rounds" className="setting-label">
            <span className="setting-label-text">{t('settings.drawingRounds')}</span>
            <span className="setting-description">{t('settings.drawingRoundsDesc')}</span>
          </label>
          <div className="setting-control">
            <input
              type="range"
              id="drawing-rounds"
              min="1"
              max="3"
              value={drawingRounds}
              onChange={(e) => setDrawingRounds(Number(e.target.value))}
              className="range-input"
            />
            <div className="range-value">{drawingRounds}</div>
          </div>
        </div>

        <div className="settings-section">
          <label className="setting-label">
            <span className="setting-label-text">{t('settings.categories')}</span>
            <span className="setting-description">
              {categoriesEnabled ? t('settings.categoriesEnabled') : t('settings.categoriesDisabled')}
            </span>
          </label>
          <div className="setting-control">
            <button
              type="button"
              className={`toggle-button ${categoriesEnabled ? 'active' : ''}`}
              onClick={() => setCategoriesEnabled(!categoriesEnabled)}
              aria-pressed={categoriesEnabled}
            >
              <span className="toggle-slider"></span>
            </button>
          </div>
        </div>

        <div className="settings-section">
          <label className="setting-label">
            <span className="setting-label-text">{t('settings.language')}</span>
          </label>
          <div className="setting-control">
            <div className="language-buttons">
              <button
                type="button"
                className={`language-button ${language === 'en' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('en')}
              >
                {t('settings.english')}
              </button>
              <button
                type="button"
                className={`language-button ${language === 'sv' ? 'active' : ''}`}
                onClick={() => handleLanguageChange('sv')}
              >
                {t('settings.swedish')}
              </button>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button onClick={handleStartGame} className="start-game-button">
            {t('setup.startGame')}
          </button>
        </div>
      </div>
    </div>
  );
};
