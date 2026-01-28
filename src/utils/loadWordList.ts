import type { WordEntry } from '../data/types';
import wordsEn from '../data/words-en.json';
import wordsSv from '../data/words-sv.json';

/**
 * Loads the appropriate word list based on the current language setting.
 * This ensures word lists and UI language are always in sync.
 *
 * @param language - The language code ('en' or 'sv')
 * @returns The word list for the specified language
 */
export function loadWordList(language: 'en' | 'sv'): WordEntry[] {
  return language === 'sv' ? wordsSv : wordsEn;
}
