# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Web adaptation of "A Fake Artist Goes to New York" party game. The app replaces the Question Master role - no human QM, the app selects words randomly. Players draw on physical paper while the app handles role assignment, word selection, voting, and scoring.

## Technical Stack

- React (Vite recommended)
- localStorage for all persistence (no backend)
- PWA with offline support
- Hosted on fly.io as static site

## Key Architecture Decisions

### State Persistence
Full game state must survive app restart/phone death. All data in localStorage:
- Current game state (players, scores, round, phase)
- Recently used words (to avoid repeats)
- Player statistics (tracked by case-sensitive exact name match)

### Internationalization
- Swedish (sv) and English (en)
- UI language and word list are linked - switching language changes both
- Word lists are culturally distinct (~1000 words each), not direct translations

### Game Flow States
1. Setup → 2. Role Reveal → 3. Drawing → 4. Vote Entry → 5. Guess/Resolution → 6. Round Results → (repeat or end)

## Core Game Rules

- 3-12 players, one randomly selected as fake artist each round
- Real artists see: category (if enabled) + word
- Fake artist sees: category (if enabled) + "You are the Fake Artist!"
- Scoring: Fake escapes = 2pts to fake; Caught + wrong guess = 1pt each to artists; Caught + correct guess = 1pt to fake
- Tied votes: All tied players are named as fake artist. If real fake artist is among tied players = caught; otherwise = escapes
