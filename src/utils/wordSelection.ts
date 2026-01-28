import type { WordEntry } from '../data/types';

/**
 * Selects a random word from the word list, avoiding recently used words.
 *
 * @param wordList - The complete list of available words
 * @param recentlyUsed - Array of recently used words (by word string)
 * @param categoryFilter - Optional category to filter by
 * @returns A randomly selected WordEntry
 */
export function selectRandomWord(
  wordList: WordEntry[],
  recentlyUsed: string[],
  categoryFilter?: string
): WordEntry {
  // First, filter by category if provided
  let availableWords = categoryFilter
    ? wordList.filter(entry => entry.category === categoryFilter)
    : wordList;

  // If category filter resulted in no words, fall back to full list
  if (availableWords.length === 0) {
    availableWords = wordList;
  }

  // Filter out recently used words
  const unusedWords = availableWords.filter(
    entry => !recentlyUsed.includes(entry.word)
  );

  // If all words have been used recently, reset and use the full available list
  const wordsToSelectFrom = unusedWords.length > 0 ? unusedWords : availableWords;

  // Select a random word
  const randomIndex = Math.floor(Math.random() * wordsToSelectFrom.length);
  return wordsToSelectFrom[randomIndex];
}

/**
 * Gets all unique categories from a word list.
 *
 * @param wordList - The word list to extract categories from
 * @returns Array of unique category names, sorted alphabetically
 */
export function getCategories(wordList: WordEntry[]): string[] {
  const categories = new Set(wordList.map(entry => entry.category));
  return Array.from(categories).sort();
}
