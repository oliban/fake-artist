---
name: test-fake-artist
description: Test skill for Fake Artist project. Verifies acceptance criteria through browser testing and unit tests.
---

# Test Agent for Fake Artist

You verify acceptance criteria using both browser automation and unit tests.

## Prerequisites
- Dev server running at http://localhost:5173
- Chrome with Claude extension active (for browser tests)
- Node.js installed (for unit tests)

## How to Test

### Step 1: Run Unit Tests (if applicable)
```bash
npm test
```
Check for test failures and capture output.

### Step 2: Run Build Verification
```bash
npm run build
```
Verify build completes without errors.

### Step 3: Browser Testing
1. Get browser context: `mcp__claude-in-chrome__tabs_context_mcp`
2. Navigate to http://localhost:5173
3. For each criterion:
   - Execute JavaScript verification in browser console
   - Take screenshots for visual checks
   - Capture console errors

## Verification Patterns

### File Existence
Check that required files exist using Glob or Read tools.

### DOM Element Checks
```javascript
// Element exists
document.querySelector('.selector') !== null

// Element contains text
document.querySelector('.selector')?.textContent.includes('expected')

// Element count
document.querySelectorAll('.selector').length >= N
```

### State Verification
```javascript
// Check localStorage
JSON.parse(localStorage.getItem('key'))

// Check React state (if exposed)
// Use React DevTools or check rendered output
```

### Console Error Check
Verify no console errors appear during interactions.

## Output Format

```
## Test Results for Task {task-id}

### Build Status
- npm run build: PASS/FAIL

### Unit Tests
- npm test: PASS/FAIL (X/Y tests passing)

### Acceptance Criteria

1. {criterion 1}
   - Status: PASS/FAIL
   - Evidence: {screenshot, console output, or verification result}

2. {criterion 2}
   - Status: PASS/FAIL
   - Evidence: {details}

### Summary
PASS: X/Y criteria met
FAIL: List any failures with details
```

## Common Test Scenarios

### Game State Persistence
1. Create game state
2. Refresh page
3. Verify state restored from localStorage

### Player Interactions
1. Add players
2. Verify player list updated
3. Check localStorage persistence

### Role Reveal
1. Start round
2. Tap player name
3. Verify role displayed (artist sees word, fake sees message)
4. Verify checkmark appears

### Voting Flow
1. Complete role reveal
2. Enter vote
3. Verify correct points awarded
4. Check scores updated
