# Solli AI — Presentation and Viva Notes

## 30-second introduction

"Good morning. My project is Solli AI, an AI Notice Summarizer for our
college. Students receive long notices for exams, fees, placements and
events, and many students miss the deadline because the important points
are hidden inside a big paragraph. Solli AI reads the notice and gives a
short summary, the deadline, venue, an action checklist, a priority level
and a simple Tanglish explanation, so every student understands what to
do and by when."

## Demo flow

1. Open the project — show the opening animation and college logo.
2. Click the Placement sample notice.
3. Show the short summary and compression meter.
4. Point to Key Information: category, deadline, time, venue, days left.
5. Tick one item in the Action Checklist.
6. Read the Tanglish explanation — this is the unique feature.
7. Click Voice Summary, then Share on WhatsApp.
8. Paste a new notice live to prove it works for any notice.

## 8-slide outline

1. Title — Solli AI, AI Notice Summarizer, name, batch, ID.
2. Field observation — notice boards, WhatsApp forwards, students asking
   "enna sollirukanga?" and missing deadlines.
3. Problem — long notices, hidden deadlines, English difficulty,
   missed registrations and late fees.
4. Objectives — summarize, extract deadline/venue, action checklist,
   priority, Tanglish explanation, voice and sharing.
5. Analysis — notice types in a college: exam, fees, placement, event,
   holiday; what students actually need from each notice.
6. AI solution — demo screenshots: input, summary, key information,
   checklist, Tanglish card, history.
7. How the AI works — sentence scoring formula, date/time extraction,
   category and priority rules, action-verb detection.
8. Outcomes, future scope and AI declaration — OCR for notice-board
   photos, LLM API, college portal integration, multi-language support.

## Viva questions and answers

**Q: Where is the AI in this project?**
A: The AI is the NLP logic in JavaScript. It scores every sentence using
important keywords, dates, numbers and action words, selects the best
sentences as the summary, classifies the notice category, detects
priority, and extracts deadline, venue and actions automatically.

**Q: Is this real AI or just rules?**
A: This is explainable rule-based NLP, which is a valid AI approach for a
demo because every decision can be explained. The future version can
connect a large language model API through a backend for abstractive
summaries.

**Q: What is unique in your project?**
A: Three things: the Tanglish explanation for students who find formal
English difficult, the action checklist instead of only a summary, and
the priority plus days-left detection so urgent notices stand out.

**Q: Where does the data save?**
A: Summary history saves in the browser using localStorage. A real
multi-user version needs a backend such as Firebase or Supabase.

**Q: Can it read a photo of the notice board?**
A: Not in this demo. That needs OCR. The future scope adds OCR so a
student can photograph the notice board and get the same summary.

**Q: Which tools did you use?**
A: VS Code, HTML5, CSS3, JavaScript, Live Server, web browser,
localStorage, Notification API, SpeechSynthesis API and OBS Studio.

## AI declaration

"I used AI tools ethically for idea generation, code assistance and
presentation preparation. I understood, tested and can explain the
project logic, and the field observation and survey work are my own."
