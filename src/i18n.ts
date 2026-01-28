/**
 * i18n Configuration for Fake Artist Game
 *
 * This module configures internationalization support for Swedish (sv) and English (en).
 * The UI language is synced with GameContext settings.language via useLanguageSync hook.
 *
 * Architecture:
 * - i18next: Core i18n library
 * - react-i18next: React bindings for i18next
 * - Translation files: src/locales/{en,sv}.json
 * - Word lists: src/data/words-{en,sv}.json (loaded via loadWordList utility)
 *
 * Language switching changes both UI text and word list simultaneously.
 * The GameContext.settings.language is the single source of truth.
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import sv from './locales/sv.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      sv: { translation: sv },
    },
    lng: 'en', // default language (synced with GameContext on mount)
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;
