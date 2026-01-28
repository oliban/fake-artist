import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGame } from '../context/GameContext';

/**
 * Custom hook to sync i18next language with GameContext settings.language
 * This ensures the UI language and word list are always in sync.
 */
export function useLanguageSync() {
  const { i18n } = useTranslation();
  const { state } = useGame();

  useEffect(() => {
    // Sync i18next with GameContext language
    if (i18n.language !== state.settings.language) {
      i18n.changeLanguage(state.settings.language);
    }
  }, [state.settings.language, i18n]);

  return { currentLanguage: state.settings.language };
}
