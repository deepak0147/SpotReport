# SpotReport

Voice-first incident reporter for road accidents and thefts in India (English, Hindi, Telugu, Tamil).
The user tells the story once. SpotReport listens until they finish, estimates how shaken they are,
reassures them, says back what it understood (place, plates, items, "they ran away"), asks only the
questions that are still missing, and prepares a draft report. The conversation audio is saved by default.

## Run
    docker compose up
Open http://localhost:3000 in Chrome (voice input needs Chrome or Edge on localhost or HTTPS).
No keys or .env file needed. Allow the microphone and location when asked.
(On a Mac with Colima, run `colima start` first.)

## Features
- Continuous listening: waits ~3 s of silence before replying, so users can finish their story.
- Emotion estimate (Calm / Anxious / Terrified) from words, punctuation and speech speed; tap the badge to correct it.
- Fact extraction from the story; already-answered questions are skipped. Live "What I understood" card.
- Plate read-back letter by letter; tap buttons (Yes/No, Accident/Theft) as a fallback; stops the voice loop after 2 misses.
- Emergency path: "yes, I'm hurt" pauses the report and points to 112.
- Audio recording (on by default): saved in the browser (IndexedDB) and uploaded to the SpotReport server
  (`data/recordings/`). In Anonymous mode the audio stays on the device, because a voice can identify the person.

## Modes
- Private record: report kept on this device.
- Anonymous tip: no name, own vehicle number withheld, audio not uploaded. Information only, not an FIR.
- Full e-FIR draft: needs the informant's name and a signature within 3 days.

## Prototype limits
Police portal, advocate network and nearest-station lookup are demo mocks.
"Cloud" storage is the SpotReport server's disk; a real cloud bucket (CLOUD_BUCKET) is planned.
The emotion check is an estimate, not voice-tone analysis.
