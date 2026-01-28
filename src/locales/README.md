# Translation Keys Structure

This document describes the translation key organization for the Fake Artist game.

## Key Categories

### home
- Home screen elements: title, navigation buttons, subtitle

### setup
- Player setup screen: add/remove players, validation messages

### roleReveal
- Role reveal phase: instructions, role cards for real and fake artists

### drawing
- Drawing phase: instructions, round counter, category display

### voting
- Voting phase: instructions, vote submission, vote counts

### guess
- Guess phase: fake artist guessing the word

### roundResults
- Round results: outcome messages, scoring explanations

### gameEnd
- Game end screen: winner announcement, final scores

### settings
- Settings screen: all game configuration options

### statistics
- Statistics screen: player stats, game history

### common
- Common UI elements: buttons, labels, points, generic terms

### errors
- Error messages: validation, loading/saving failures

## Usage Examples

```tsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();

  // Simple translation
  return <h1>{t('home.title')}</h1>;

  // Translation with interpolation
  return <p>{t('roleReveal.round', { round: 1 })}</p>;

  // Translation with pluralization
  return <p>{t('common.points', { count: 5 })}</p>;
}
```

## Language Sync

The UI language is automatically synced with `GameContext.settings.language`:

1. User changes language in settings → `updateSettings({ language: 'sv' })`
2. `useLanguageSync` hook detects the change
3. i18next switches to the new language
4. Components using `useTranslation` re-render with new translations
5. Word lists are loaded via `loadWordList(language)` utility

This ensures UI text and word lists are always in the same language.
