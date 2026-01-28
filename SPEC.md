# Fake Artist Game - Product Specification

A web app adaptation of "A Fake Artist Goes to New York" for physical play with digital assistance.

## Game Overview

Players draw together on physical paper/canvas to create a picture. All players except one (the fake artist) know what they're drawing. After drawing, players vote to identify the fake artist. If caught, the fake artist gets one chance to guess the word for redemption.

**Key Difference from Original:** The app replaces the Question Master role entirely - no human QM, the app selects words randomly.

---

## Core Features

### Players
- **Count:** 3-12 players
- **Identification:** Names entered locally on single device
- **Identity matching:** Case-sensitive exact match (for statistics)
- **Dropout handling:** Remove player and continue; their score is forfeit

### Rounds
- **Drawing rounds per game round:** Configurable 1-3 (each player draws that many lines)
- **Fake artist selection:** Pure random (no balancing)
- **Word selection:** Random with no recent repeats (track history to avoid repetition)

### Categories (Optional)
- Host can toggle categories on/off per game
- When enabled: display "Category: [X] / Word: [Y]"
- Fake artist sees category only (not word)
- When disabled: Fake artist sees nothing about the word

### Voting
- **Method:** Physical pointing (in-person)
- **Recording:** Manual entry of who was accused
- **Ties:** No one caught (fake artist escapes)

### Guess Phase
- When fake artist is caught, they verbally guess the word
- App reveals actual word to all players
- Someone manually marks if guess was correct/incorrect

---

## Scoring System

Based on original rules, adapted for no QM:

| Outcome | Points |
|---------|--------|
| Fake artist escapes (not caught) | Fake artist: 2 points |
| Fake artist caught + wrong guess | All artists: 1 point each |
| Fake artist caught + correct guess | Fake artist: 1 point |

### Win Condition
- **Target:** Configurable (3-10 points), set at game start
- **End:** Show full game statistics, then offer new game option

---

## Word Lists

### Structure
- **Languages:** Swedish and English
- **Size:** ~1000 words per language
- **Type:** Culturally distinct lists (not direct translations)
  - Swedish list includes Swedish-specific concepts
  - English list includes English-specific concepts
- **Categories:** Words organized into categories when category mode is enabled
- **Difficulty:** No difficulty levels

### Selection Logic
- Track recently used words
- Avoid repeats within recent rounds
- Pure random from available pool

---

## User Interface

### Visual Style
- **Theme:** Playful and colorful
- **Design:** Bright colors, rounded corners, fun animations
- **Party game aesthetic**

### Scoreboard
- Always visible on every screen
- Shows all players and current scores
- Indicates current leader

### Role Reveal Screen
- Shows all player names
- Any player can tap their own name to reveal role
- **View tracking:** Names show checkmark/color change after viewing
- **Reveal content:**
  - Real artist: Category (if enabled) + Word
  - Fake artist: Category (if enabled) + "You are the Fake Artist!"
- **Privacy:** Tap to reveal, tap again to hide (manual control)

### Word Reveal (End of Round)
- Dramatic reveal animation
- Countdown, suspense effect, then word appears large

### Manual Word Skip
- Button available to "pick new word"
- For accidental reveal situations
- Restarts round without scoring

---

## Internationalization

### Languages
- Swedish (sv)
- English (en)

### Behavior
- UI language and word list are linked
- Switching language switches both UI text and word list together

### Scope
- All UI text translated
- Error messages
- Button labels
- Instructions
- Statistics labels

---

## Data & Persistence

### Storage
- localStorage for all data
- Full game state persistence (survives app restart, phone death)
- Resume interrupted games

### Statistics (Rich)
Track per player (by exact name match):
- Total games played
- Total wins
- Times as fake artist
- Fake artist success rate (escapes + correct guesses / times as fake)
- Times correctly accused fake artist
- Correct accusations / total votes cast

### Data Management
- No in-app reset option
- Users clear data via browser settings if needed

---

## Technical Requirements

### Stack
- React (Create React App or Vite)
- localStorage for persistence
- No backend required

### Hosting
- fly.io
- Static site deployment

### PWA
- Full Progressive Web App
- Service worker for offline support
- Installable to home screen
- Works completely offline after first load

### Audio
- No sound effects
- Silent operation

---

## Game Flow

### Setup Phase
1. Enter player names (3-12)
2. Configure settings:
   - Target score (3-10)
   - Drawing rounds (1-3)
   - Categories on/off
   - Language (Swedish/English)
3. Start game

### Round Phase
1. App randomly selects word (avoiding recent words)
2. App randomly selects fake artist
3. **Role Reveal:** Players tap their own names to see role
   - Checkmarks appear as players view
   - Wait until all have viewed
4. Physical drawing happens (off-app)
5. Physical voting happens (pointing)
6. Enter vote result: who was accused (or "no majority")

### Resolution Phase
7. If fake artist caught:
   - Fake artist verbally guesses
   - Dramatic word reveal
   - Mark guess as correct/incorrect
8. If not caught:
   - Dramatic word reveal
   - Fake artist wins
9. Award points per scoring rules
10. Check win condition

### End Game
- Display full statistics
- Option to start new game (same players)
- Scores persist for statistics

---

## Screen Inventory

1. **Home/Start** - New game, continue game, view stats
2. **Player Setup** - Add/remove player names
3. **Game Settings** - Target score, rounds, categories, language
4. **Role Reveal** - Player list with tap-to-reveal
5. **Drawing Phase** - Instructions, "done drawing" button
6. **Vote Entry** - Select accused player or "no majority"
7. **Guess Phase** - Word reveal, correct/incorrect buttons
8. **Round Results** - Points awarded, running scores
9. **Game End** - Final stats, winner celebration, new game option
10. **Statistics** - All-time player stats

---

## Edge Cases

| Scenario | Behavior |
|----------|----------|
| Player leaves mid-game | Remove from game, forfeit their score |
| Tied vote | No one caught, fake artist escapes |
| All players view reveals | Visual confirmation all have seen |
| Accidental word reveal | Manual "new word" button restarts round |
| App closed mid-round | Full state restored on reopen |
| Same name entered twice | Allowed (case-sensitive, treats as same player for stats) |
| 3 players | Valid game (1 fake, 2 artists) |
| No categories selected | Fake artist sees only "You are the Fake Artist!" |
