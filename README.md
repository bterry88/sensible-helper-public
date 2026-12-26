# Sensible Helper: the open parts

Sensible Helper is a computer tutor for older adults. This repository holds the parts that are open:

- **The reading-aloud voice** (`built-in-voice.js`), released under the GPL. It reads the helper's words aloud, entirely on the computer.
- **The scam warning list** (`scam-rules.json`). Installed copies download it from here about once a week.

## For family members

<a id="for-family-members-helping-set-this-up"></a>
In short, for anyone helping set this up:

- **It works on the computer.** The voice, the AI and the screen checks all run on that computer.
- **Nothing goes to the makers.** There's no sign-in, no analytics, no crash reports and no automatic updates.
- **What can leave the computer:**
  - websites your parent asks to open, in their own browser
  - a plain download of `scam-rules.json` from this repository, about once a week; nothing about your parent is sent
  - notes to one safe contact, only if that's set up, sent from your parent's own Mail or Messages
- **Health pages:** no picture of the screen is taken while a patient portal or a video visit with a doctor is open.
- **Screen pictures** are kept only if your parent turns that on, and they stay on the computer.
- **Starting over:** Settings › "Start fresh for a new learner" deletes everything it stored.
- **Turning it off:** Settings › Advanced settings › "Online assistance" stops websites and the scam-list download.

The full details are in the app, under Settings › "Your privacy".

## Check the voice yourself (Mac)

```
npm install
npm run fetch-voice     # downloads the voice model once (about 92 MB)
npm run prove-offline   # blocks ALL networking for the program, then speaks into said-1.wav
npm test
```

`prove-offline` uses macOS's built-in sandbox to block the program from the network entirely. If the voice needed the internet, it would fail.

## The scam warning list

`scam-rules.json` is plain words only: phrases scams use, and words that suggest payment. The app refuses anything else, so it can't run code from this file.

## What the voice is made of

| Part | License |
|---|---|
| `built-in-voice.js` (this repository) | GPL-3.0-or-later |
| Kokoro-82M voice model, kokoro-js, Transformers.js, phonemizer.js | Apache-2.0 |
| ONNX Runtime | MIT |
| eSpeak NG (compiled into phonemizer.js) | GPL-3.0-or-later |

The exact versions are in `package.json`. More detail is in `THIRD-PARTY-NOTICES.md`.

**Source for eSpeak NG:** phonemizer.js includes eSpeak NG already compiled, in its file `src/espeakng.worker.js` (commit `6835144`). The phonemizer.js project doesn't say which eSpeak NG version it compiled. The closest release is eSpeak NG 1.52.0 (December 2024). Copies of both are kept alongside this repository:
- phonemizer.js at the exact version shipped
- eSpeak NG 1.52.0

## Guidance, not guarantees

Sensible Helper can't spot every scam, and it isn't antivirus software. It isn't made by or connected to Apple, Microsoft, Google, the FTC or any bank. If you think you've been scammed, call your bank using the number on the back of your card, and report it at reportfraud.ftc.gov.

## License

The voice code is GPL-3.0-or-later (see `LICENSE`). The scam warning list may be freely reused.
