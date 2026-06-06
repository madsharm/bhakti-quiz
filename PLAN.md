# Bhakti Quiz — v2 Plan

## Overview

Single self-contained HTML file (`index.html`) with 3 quizzes for kids at Radha Krishna Temple of Dallas. Reuses the elegant v1 design language (saffron/gold/cream palette, Playfair Display typography, card-based layout).

## Quiz Topics

| Quiz              | Theme Icon    | Color Accent      |
| ----------------- | ------------- | ----------------- |
| Krishna           | Flute/Peacock | Blue-gold         |
| Ramayan           | Bow/Arrow     | Saffron-gold (v1) |
| Balaji (Tirupati) | Lotus/Conch   | Gold-maroon       |

## Question Bank

- **15 questions per quiz** (45 total)
- Mix of **simple** (~10) and **medium** (~5) complexity per quiz
- 4 options each, 1 correct
- Each question has a short explanation shown after answering
- All answers must be **factually precise** — sourced from standard scripture/tradition

## User Flow

```
Landing Page (Bhakti Quiz)
  └─ Pick a quiz: Krishna | Ramayan | Balaji
       └─ Round of 5 random questions (one at a time, no timer)
            ├─ Answer each, see correct/wrong + explanation
            └─ After Q5 → Results Screen
                 ├─ Score: X/5
                 ├─ Form: Kid's Name + Email (required)
                 ├─ [Submit] → POST to Google Apps Script → Google Sheet
                 └─ [Play Again] → next 5 random questions (no repeats until pool exhausted)
```

### Key Mechanics

1. **5 questions per session** — randomly drawn from the 15-question pool
2. **No repeats** — track seen questions; once all 15 exhausted, reshuffle
3. **No timer** — kids should not feel rushed
4. **One question at a time** — answer → see result → next
5. **Submit at the end** — name + email collected on results screen, not before
6. **Play Again** — stays on same quiz topic, draws next 5 unseen questions

## Submission / Google Sheet Integration

### Google Sheet Columns

| Timestamp | Quiz | Name | Email | Score | Total |
| --------- | ---- | ---- | ----- | ----- | ----- |

### Apps Script Web App (separate setup)

```
POST https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
Content-Type: application/json

{ "quiz": "Krishna", "name": "Aarav", "email": "parent@example.com", "score": 4, "total": 5 }
```

- Apps Script receives JSON, appends row to sheet with timestamp
- Returns `{ "result": "success" }`
- The HTML will have a placeholder URL constant to fill in after Apps Script deployment

### Apps Script Code (to provide separately)

- `doPost(e)` handler
- Parse JSON body
- Append row to active sheet
- Return JSON success response
- Deploy as web app ("Anyone" access)

## Technical Approach

- **Single file**: `index.html` — all HTML/CSS/JS inline (same as v1)
- **No frameworks** — vanilla JS, works offline except for the submit POST
- **Mobile-first responsive** — same breakpoints as v1
- **Screens**: Landing → Quiz Select → Question → Results+Submit
- **State management**: plain JS variables tracking currentQuiz, seenQuestions[], currentBatch[], score

## Design Reuse from v1

- Top stripe, site header, ornament dividers
- Card component with saffron accent top-border
- Option buttons with hover/correct/wrong states
- Progress bar (5 segments for 5 questions)
- Result badges, score display, stats row
- fadeUp animations

## Changes from v1

| v1                           | v2                                |
| ---------------------------- | --------------------------------- |
| Devotee/Scholar modes        | 3 quiz topics                     |
| Timer in Scholar mode        | No timer                          |
| No data collection           | Name + Email form on results      |
| No backend                   | POST to Apps Script               |
| Ramayan only                 | Krishna + Ramayan + Balaji        |
| Complex scoring (time-based) | Simple 1 point per correct answer |

## File Deliverables

1. `index.html` — the complete quiz app
2. `appscript.js` — Google Apps Script code (copy-paste into script editor)
3. `PLAN.md` — this file

## Open Questions / Decisions Needed

1. **Branding**: Keep "Radha Krishna Temple of Dallas" in footer? → Assuming yes
2. **Apps Script URL**: Will be a placeholder constant until deployed
3. **Email validation**: Basic format check sufficient for kids' parent email?
4. **Play Again limit**: After 3 rounds (all 15 questions seen), show "You've completed all questions!" or reshuffle?
   - Proposed: reshuffle and allow unlimited play
