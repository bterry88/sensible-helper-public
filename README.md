# Sensible Helper: the open parts

Sensible Helper is a patient computer tutor for older adults. This repository holds the parts that anyone can check:

- **The reading-aloud voice.** It reads the helper's instructions in a natural voice, entirely on the computer.
- **The scam warning list** (`scam-rules.json`). When the red button is pressed, the helper uses this list to check the screen for scam signs. Installed copies download the newest version about once a week. To learn about these scams, see the education pages at [sensibleelectronicsandtechnology.com](https://www.sensibleelectronicsandtechnology.com/education).

## For family members helping set this up

You may be wondering what a new program on your parent's computer can see, what it keeps, and who it talks to. Here are plain answers.

**What stays on the computer**
- **The screen:** the helper looks at the screen to find the button your parent asked about, and to check for a scam when the red button is pressed. The AI and text reading that do this run on the computer itself. Nothing from the screen is sent anywhere.
- **Pictures of the screen:** none are kept, unless your parent turns that on. There are two options: a picture when the red button is pressed, and diagnostic snapshots. Kept pictures stay on the computer. After 30 days, each picture is deleted and only a small text file is kept: any scam or payment wording on it, and any phone numbers, email and web addresses (the rest of the screen is dropped), because a scam may only come to light weeks later on a bank statement, and pictures take a lot of space. If a picture has no readable words, it's kept as it is. The newest 100 red-button pictures are kept.
- **Progress and settings:** saved on that computer, for that computer's user. There's no account, so nothing follows your parent to another computer.
- **What the helper did:** Settings › "What Sensible Helper did" lists what was asked for, where a lesson got stuck, what the helper opened, and everything sent from the computer. It never lists screen contents, passwords or copied text. A tutor can copy the list to help troubleshoot. It doesn't include details about the computer.

**What can leave the computer, and only then**
- **Websites your parent asks for.** They open in your parent's own browser. "Look it up on Google" happens only when they click it, and the activity list shows what was searched.
- **The weekly scam-list check.** This is a plain download of `scam-rules.json` from this repository. Nothing about your parent is sent.
- **Notes to the safe contact**, only if your parent (or you, with them) sets this up in Settings. The helper can only ever write to that one saved contact. It has no account and no address book, so it can't message anyone else:
  - **Red button:** if the red button is pressed and the screen looks like a scam asking for money, or shows words you asked to be told about (like "pay in gift cards"), the helper waits 30 seconds, with a big "Don't send" button. Then it sends the safe contact a short, calm note to check in today or tomorrow. The note lists the warning signs it saw, never the screen's text. A picture is included only if your parent allowed that.
  - The helper only looks at the screen when the red button is pressed (or to find a button your parent asked about). It never watches the screen in the background.
  - **Test message:** a "Send a test message" button, so you can see what a note looks like.
  - **Notes written by a tutor or your parent**, sent when they press Send.

  Notes go from your parent's own Mail and Messages apps on a Mac, like any message they send. If Mail has no email account on that computer, or on Windows, the email opens as a draft in their web email (Gmail, Outlook or Yahoo, as chosen in setup), and someone presses Send. Texts need Messages signed in with an Apple Account. Setup tells you which of these will work.
- **Turning it all off:** Settings › Advanced settings › "Online assistance" stops websites and the scam-list check.
- **Nothing goes to the makers of Sensible Helper.** There is no sign-in, no analytics, no automatic app updates and no crash reports.

**Permissions macOS will ask for**
- *Accessibility* lets it read the names of buttons and menus so it can point to them. It never clicks or types for your parent. In "Do it for me", it can open an app or website your parent asked for.
- *Screen Recording* lets it see where the asked-about button is, and check the screen when the red button is pressed.
- *Automation* lets it check which app is in front, find icons in the Dock, show the Inbox in Mail, and send the safe-contact notes through Mail and Messages.

**Other details**
- **Copy and paste:** it reads what was copied only when your parent presses "Paste what I copied" in the scam checker. It checks the text on the computer and doesn't keep it.
- **Getting help from a tutor:** the "Schedule" screen sends nothing. It shows a note your parent can copy, email or show to someone.
- **Starting over:** Settings › "Start fresh for a new learner" deletes everything the helper stored, including the activity list and pictures.

**To watch it yourself:** a free network monitor such as LuLu (objective-see.org) will show the helper itself only connects to its AI on the same computer (`127.0.0.1`), plus the weekly download from this repository. Websites load in your parent's own browser, and safe-contact notes go through Mail and Messages. The separate Ollama app, which runs the AI, has its own update check.

## Setting it up for someone

The first time Sensible Helper opens, it asks who will use it. Choose **"I'm setting it up for someone else"** (later, it's **"Setting this up for someone else?"** on the welcome screen). You can:
- Say what to call them in notes (like "Mom").
- Choose which tasks they see. For example, only "Read my email".
- Say how they read email (like "Gmail, in the browser"), so the lesson goes straight there.
- Add things to practice, like "Check my Gmail". They appear at the top of their task list.
- Add yourself as the safe contact, choose whether you'd like notes, and add your own alert words.
- Press **"Ask for permissions now"**. The Mac asks its "allow" questions (pointing, Mail, Messages, then screen reading) while you're there, instead of later in front of your parent. Nothing is sent. Screen reading comes last because the Mac restarts the helper after it; setup carries on where you left off.

**Libraries and senior centers:** tick "This is a shared computer". Each person's progress, activity list and safe contact are then cleared automatically: Sensible Helper restarts fresh when the computer is left unused (staff choose 10 minutes to an hour) or is locked, and every time it starts. You can also set it to start when the computer starts. The staff's choices (tasks shown, email preset, practice tasks, alert words) stay, and pictures of the screen are never kept.

Tutors can use the same screen to set practice tasks between visits, then check "What Sensible Helper did" (Finished tasks, Problems) at the next visit.

## Check the voice yourself (Mac, for the technically inclined)

```
npm install
npm run fetch-voice     # downloads the voice model once (about 92 MB)
npm run prove-offline   # blocks ALL networking for the program, then speaks into said-1.wav
npm test
```

`prove-offline` uses macOS's built-in sandbox to block the program from the network entirely. If the voice needed the internet, it would fail.

## The scam warning list

`scam-rules.json` is plain words only: phrases scams use, and words that suggest payment. The helper refuses anything else, so it can't run code from this file. A note goes to the safe contact only when the screen shows both scam signs and payment words. An ordinary checkout page won't trigger it.

## What the voice is made of

| Part | License |
|---|---|
| `built-in-voice.js` (this repository) | GPL-3.0-or-later |
| Kokoro-82M voice model, kokoro-js, Transformers.js, phonemizer.js | Apache-2.0 |
| ONNX Runtime | MIT |
| eSpeak NG (compiled into phonemizer.js) | GPL-3.0-or-later |

The exact versions used in the app are in `package.json`. More detail is in `THIRD-PARTY-NOTICES.md`.

**Source for eSpeak NG:** phonemizer.js includes eSpeak NG already compiled, in its file `src/espeakng.worker.js` (commit `6835144`). The phonemizer.js project doesn't say which eSpeak NG version it compiled. The closest release is eSpeak NG 1.52.0 (December 2024). Copies of both are kept alongside this repository:
- phonemizer.js at the exact version shipped
- eSpeak NG 1.52.0

## License

The voice code is GPL-3.0-or-later (see `LICENSE`). The scam warning list may be freely reused.
