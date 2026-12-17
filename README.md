# Solli AI — AI Notice Summarizer

A unique AI Around Campus project that turns long college notices into a
short summary, key information, an action checklist, a priority level and a
simple Tanglish explanation.

## How to run

1. Extract the zip.
2. Open the `ai-notice-summarizer` folder in VS Code.
3. Open `index.html`.
4. Click **Go Live** (Live Server), or double-click `index.html`.

No terminal command is needed. Do not run `npm run dev` — there is no
`package.json`, because this is a plain HTML/CSS/JavaScript project.

## Features

- Paste any college notice, or upload a `.txt` notice file.
- 5 ready sample notices: placement, exam, fees, hackathon, holiday.
- Extractive AI summary with word-count compression meter.
- Automatic category detection: placement, examination, fees,
  event/hackathon, holiday, academics, general.
- Key information extraction: date/deadline, time, venue, audience,
  days left countdown.
- Action checklist with tick boxes.
- Priority detection: High / Medium / Low.
- Simple Tanglish explanation — the unique feature.
- Voice summary using the browser SpeechSynthesis API.
- Copy summary, share on WhatsApp, download summary as `.txt`.
- Reminder using the browser Notification API.
- Summary history saved in browser `localStorage`.
- Opening animation, Rathinam College logo and campus/college photos.
- Scroll reveal animations and live clock.

## How the AI works

This demo uses explainable rule-based NLP in JavaScript:

```text
Sentence score = important keywords + dates/numbers + action words
                 + first-sentence bonus
```

The highest-scoring sentences become the summary. Regular expressions
extract dates and times, keyword rules classify the notice and detect
priority, and action verbs build the checklist.

Demo note: data saves only in the user's own browser (`localStorage`).
A real college version would need a secure backend, an LLM API for
abstractive summaries, and OCR so students can photograph notice boards.

## Files

- `index.html` — page structure
- `style.css` — design and animations
- `script.js` — summarizer AI logic and interactions
- `images/college.jpg` — Rathinam Grand Hall photo (student-provided)
- `images/campus.jpg` — Rathinam College campus photo
- `images/logo.png` — Rathinam College of Arts & Science logo
- `PRESENTATION_AND_VIVA.md` — slides outline and viva answers
