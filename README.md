# Sensible Helper: the open parts

Sensible Helper is a patient computer tutor for older adults. This repository holds the parts that anyone can check:

- **The reading-aloud voice.** It reads the helper's instructions in a natural voice, entirely on the computer.
- **The scam warning list** (`scam-rules.json`). When the red button is pressed, the helper uses this list to check the screen for scam signs. Installed copies download the newest version about once a week. To learn about these scams, see the education pages at [sensibleelectronicsandtechnology.com](https://www.sensibleelectronicsandtechnology.com/education).

## For family members helping set this up

You may be wondering what a new program on your parent's computer can see, what it keeps, and who it talks to. Here are plain answers.

**What stays on the computer**
- **The screen:** the helper looks at the screen to find the button your parent asked about, and to check for a scam when the red button is pressed. The AI and text reading that do this run on the computer itself. Nothing from the screen is sent anywhere.
- **Pictures of the screen:** none are kept, unless your parent turns that on. There are two options: a picture when the red button is pressed, and diagnostic snapshots. Kept pictures stay on the computer. After 30 days, each picture is deleted and only a small text file is kept: any scam or payment wording on it, and any phone numbers, email and web addresses (the rest of the screen is dropped), because a scam may only come to light weeks later on a bank statement, and pictures take a lot of space. If a picture has no readable words, it's kept as it is. The newest 100 red-button pictures are kept.
- **Health pages:** while a patient portal (like MyChart) or a video visit with a doctor is open, or while the helper's lesson about either is running, no picture of the screen is taken at all: not for the red button, scam watch, pointing, or diagnostics. The helper also gives no help inside patient portals; it only says to use the site's own Search or Help, or to call the doctor's office. In Settings › "Patient portals" your parent chooses whether it says what to look for, or pauses completely until they press Play. Video visits start with a "Screen pictures off" note and end with "Screen pictures back on".
- **Progress and settings:** saved on that computer, for that computer's user. Progress for a tutor is simple: which tasks were tried, how long they took, and which step took longest (under Settings › Tutor and teacher controls). You can turn that off in setup or there; turning it off deletes the times kept so far. Notes your parent writes with "Feedback or a question", and questions the helper couldn't answer, are kept there too, for a tutor to read with them. There's no account, so nothing follows your parent to another computer.
- **Getting to know them:** when your parent starts, the helper asks their name and does a short warm-up (text size, circle color, whether they want circles drawn on the screen to show where to click, sound, and three buttons to click for practice). Then they choose: a few questions (whether this computer is new to them, how comfortable they are, what they do when a message pops up, how they like help, and what they've done this month on a phone and on a computer; only how many is kept), or something they'd like to do first. This decides how much help to give (someone new to the computer is offered "Get to know your Mac" first: short lessons on the Dock, the menu bar, turning it off and on, and more), and whether the helper talks like a friendly guide (it introduces itself as Sensay) or gives plain instructions. During lessons it keeps simple counts, like how often they press Back or ask for help, to offer more or less explanation. While they type their name it counts keys typed and erased and the time taken, never which keys. The name and the result stay on the computer; typing "stop using my name" stops the helper from using it; all of it can be changed in Settings, and "Start fresh" clears it.
- **Error notes:** if something in the helper itself goes wrong, it writes a short technical note on that computer (what failed and when, never what was on the screen). "Start fresh" clears it.
- **What the helper did:** Settings › "Tutor and teacher controls" › "What Sensible Helper did" lists what was asked for, where a lesson got stuck, what the helper opened, and everything sent from the computer. It never lists screen contents, passwords or copied text. A tutor can copy the list to help troubleshoot. It doesn't include details about the computer.
- **Beta study notes (test versions only; "TEST MODE" shows at the top while they're on, and a tutor can turn them off):** how lessons go, as numbers: how long each step took, Back, "Click for help", clicks that just missed a button in the helper, "Show me where", "Say that again", choices like "I don't see it", and which offers of more or less help were taken; and twice (at the start, and after five lessons or a week) how sure they feel, from 1 to 5. The person is a code like "L-7Q3K", never a name. Nothing typed, nothing from the screen, no websites. They stay on the computer until the tutor saves them to a file and shares it; "Start fresh" deletes them. Not used on shared computers.

**What can leave the computer, and only then**
- **Websites your parent asks for.** They open in your parent's own browser. "Look it up on Google" happens only when they click it, and the activity list shows what was searched.
- **The weekly scam-list check.** This is a plain download of `scam-rules.json` from this repository. Nothing about your parent is sent.
- **Notes to the safe contact**, only if your parent (or you, with them) sets this up in Settings. The helper can only ever write to that one saved contact. It has no account and no address book, so it can't message anyone else:
  - **Red button:** if the red button is pressed and the screen looks like a scam asking for money, passwords, personal details or access to the computer, or shows words you asked to be told about (like "pay in gift cards"), the helper waits 60 seconds, with a big "Don't send" button. Then it sends the safe contact a short, calm note to check in today or tomorrow. The note lists the warning signs it saw, never the screen's text. If your parent presses "Yup, almost got me", the countdown pauses while they type or say what happened, and their own words go in the note. A picture is included only if your parent allowed that.
  - Notes to the safe contact go from your parent’s own email or Messages, like any email or text they send, so nothing passes through Sensible Helper. If those aren’t set up yet, the helper can walk them through it (“How do I set up email?”).
  - The helper looks at the screen when the red button is pressed (or to find a button your parent asked about). “Watch for scam pop-ups” is recommended: the setup screens show it ticked, and it starts when you finish setup with it ticked (you can untick it, or turn it off later in Settings › Your privacy). It checks each new window or web page as it opens, on the computer, and throws the check away straight after; if it finds scam warning signs, it shows the safety steps, which teach the warning signs as they come up. It catches fake warnings and scam pop-ups; it isn’t antivirus. It never reads what is typed, and nothing from these checks is saved or sent.
  - **Test message:** a "Send a test message" button, so you can see what a note looks like.
  - **Notes written by a tutor or your parent**, sent when they press Send.

  Notes go from your parent's own Mail and Messages apps on a Mac, like any message they send. If Mail has no email account on that computer, or on Windows, the email opens as a draft in their web email (Gmail, Outlook or Yahoo, as chosen in setup), and someone presses Send. Texts need Messages signed in with an Apple Account. Setup tells you which of these will work.
- **The maker's own help pages**, only when your parent presses "Look it up on Apple's help pages" (or Microsoft's, Google's, or their printer maker's) after asking something the helper has no lesson for. The key words of their question go to that site in their own browser (for Canon and Brother, nothing: they type the printer's model name themselves, and the helper shows it when that printer is added to the computer) (with the printer's model name, when that's how it knew the maker), never to a web search, where scam ads and fake support numbers wait. Then it walks them through: check the address is really the maker's (it checks too, when it can read the browser, and stops them if the page is another site), find the right article, follow it. It points at the address bar and the page's search box, and if asked "Which one should I pick?", reads the result titles on that page (on this computer only) to suggest and circle one. It never clicks on a web page.
- **Printers:** when your parent asks about printing, the helper reads which printers are added to the computer and which is the usual one (on Windows, also whether Windows keeps switching it), so it can say why only "Save as PDF" shows. Nothing leaves the computer, it needs no permission, and it never searches the network, connects to a printer or changes a setting.
- **Turning it all off:** Settings › Advanced settings › "Online assistance" stops websites and the scam-list check.
- **Nothing goes to the makers of Sensible Helper.** There is no sign-in, no analytics, no automatic app updates and no crash reports.

**Permissions macOS will ask for**
- *Accessibility* lets it read the names of buttons and menus so it can point to them. It never clicks or types for your parent. In "Do it for me", it can open an app or website your parent asked for.
- *Screen Recording* lets it see where the asked-about button is, and check the screen when the red button is pressed.
- *Automation* lets it check which app is in front, find icons in the Dock, show the Inbox in Mail, and send the safe-contact notes through Mail and Messages.

**Other details**
- **Copy and paste:** it reads what was copied only when your parent presses "Paste what I copied" in the scam checker. It checks the text on the computer and doesn't keep it.
- **Getting help from a tutor:** the "Schedule" screen sends nothing. It shows a note your parent can copy, email or show to someone.
- **A copy of the setup:** after setting it up (or in Settings), you can save the safe contact, settings and progress as a file on that computer, and load it back after a reset or reinstall. It's never sent anywhere.
- **Keeping it in the Dock:** the first time your parent quits, it asks whether to stay in the Dock (Mac) or on the taskbar (Windows), unless it's there already. On a Mac, "Yes" adds it to the Dock's saved apps, and the Dock blinks once. Windows doesn't let apps pin themselves, so it shows how to do it. Nothing changes if they say no. It isn't asked on shared computers.
- **Starting over:** Settings › "Start fresh for a new learner" deletes everything the helper stored, including the activity list and pictures.

**To watch it yourself:** a free network monitor such as LuLu (objective-see.org) will show the helper itself only connects to its AI on the same computer (`127.0.0.1`), plus the weekly download from this repository. Websites load in your parent's own browser, and safe-contact notes go through Mail and Messages. The separate Ollama app, which runs the AI, has its own update check.

## Setting it up for someone

The first time Sensible Helper opens, it asks who will use it. Choose **"I'm setting it up for someone else"** (later, it's **"Setting this up for someone else?"** on the welcome screen). You can:
- Say what to call them in notes (like "Mom").
- Choose which tasks they see. For example, only "Read my email".
- Say how they read email (like "Gmail, in the browser"), so the lesson goes straight there.
- Add things to practice, like "Check my Gmail". They appear at the top of their "Things I can help with" list.
- Add yourself as the safe contact, choose whether you'd like notes, and add your own alert words.
- Get the computer ready. Setup walks through the Mac's "allow" questions one at a time (pointing, then Mail and Messages if there's a safe contact, then screen reading), saying what to click before each one (once pointing is allowed, it circles the switch to click in System Settings), and ticks each off when it's done. That way they come up while you're there, not later in front of your parent. Nothing is sent. Screen reading comes last because the Mac restarts the helper after it; setup carries on where you left off. A learner setting up their own Mac gets the same steps when they choose **"It's for me"**, plus a chance to add a safe contact (by email, text or both). Notes to that contact stay off unless they tick the box.

**Libraries and senior centers:** tick "This is a shared computer". Each person's progress, settings and activity list are then cleared automatically, and apps opened during their visit are closed: Sensible Helper restarts fresh when the computer is left unused (staff choose 10 minutes to an hour) or is locked, and every time it starts. You can also set it to start when the computer starts. The staff's choices (tasks shown, email preset, practice tasks, alert words) stay, and pictures of the screen are never kept.

- **No personal safe contact, no countdown, and nothing is sent.** When someone presses "Something feels wrong", or "Watch for scam pop-ups" spots a suspicious window, they see the safety steps and are told to ask a member of staff.
- **Staff remote warnings, on request:** if you'd like the desk told as well, press "Request staff remote warnings" in setup (it opens our contact page). Every place is different (a staff chat channel, phone alerts, a desk computer on your own network), so we set it up with you.
- **A staff password** keeps visitors out of the setup, the activity and safety logs, and Advanced settings (including "Start fresh"). It locks again when Settings close, and when the app restarts. Only a scrambled (salted hash) copy is saved. Forgot it? Someone signed in to that computer's user account can delete Sensible Helper's `family-setup.json` file from its data folder, then set it up again.
- **A safety log** for staff stays between visitors: when the red button was pressed, when scam watch found warning signs, and the signs found. Nothing else a visitor did. Never names or what was on the screen. Like the activity list, it's a plain file on that computer, so other programs running on it could read it.

Tutors can use the same screen to set practice tasks between visits, then check Settings › "Tutor and teacher controls" (Finished tasks, Problems) at the next visit.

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

## Accessibility
Sensible Helper is made for people who find computers hard to see, hear or handle. One setting makes all the words bigger. There are high-contrast colors, a circle in the color you see best, big buttons and short steps, and it can read every step aloud in a voice that runs on the computer itself. Each new version is checked against the WCAG 2.1 AA accessibility guidelines, so a screen reader can name every button and the words are easy to read. If something is hard to use, please let us know.

## What it is, and what it isn't
Sensible Helper is a teacher. It shows you how to do things on your computer, one step at a time, and does only what that needs: it looks at your screen only when you press the red button (or, if you turn it on, when a new window opens), it never reads what you type, and it never clicks on websites for you.

It gives guidance, not guarantees. It can’t spot every scam, and it isn’t antivirus software. It isn’t made by or connected to Apple, Microsoft, Google, the FTC or any bank. If you think you’ve been scammed, call your bank using the number on the back of your card, and report it at reportfraud.ftc.gov.

## License

The voice code is GPL-3.0-or-later (see `LICENSE`). The scam warning list may be freely reused.
