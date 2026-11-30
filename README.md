# SpotReport

Voice-first incident reporter for road accidents and thefts in India.
The user speaks, the app checks how shaken they are, reassures them, asks follow-up questions
for an accident or a theft, then prepares a draft report.

## Run
    docker compose up
Open http://localhost:3000 in Chrome (voice input needs Chrome or Edge on localhost or HTTPS).
No keys or .env file needed. No voice support? Type your answers in the box.

## Modes
- Private record: saved only in this browser.
- Anonymous tip: no name, own vehicle number withheld. Information only, not an FIR.
- Full e-FIR draft: needs the informant's name and signature within 3 days.

## Prototype limits
Police portal, advocate network and nearest-station lookup are demo mocks.
Emotion check uses words, punctuation and speech speed, so the user can correct the badge.
Hindi has fully translated prompts. Telugu and Tamil have translated opening and reassurance lines; the rest fall back to English (edit `T` in public/app.js).
