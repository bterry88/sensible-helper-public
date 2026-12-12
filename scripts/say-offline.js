#!/usr/bin/env node
// Speaks a sentence into said.wav using only files on this computer.
// "npm run prove-offline" runs this with all networking blocked (Mac), to show the voice needs no internet.
'use strict';
const fs = require('fs');
const path = require('path');
const { createBuiltInVoice } = require('../built-in-voice');
const voice = createBuiltInVoice({ modelRoot: path.join(__dirname, '..', 'voice-model') });
const pieces = [];
voice.speak(process.argv[2] || 'This voice runs on this computer. Nothing is sent anywhere.', { onPiece: (wav) => pieces.push(wav) })
  .then(() => {
    pieces.forEach((wav, i) => fs.writeFileSync(path.join(__dirname, '..', 'said-' + (i + 1) + '.wav'), wav));
    console.log('Spoke ' + pieces.length + ' sentence(s) with no internet. Listen to said-1.wav');
  })
  .catch((err) => { console.error('Could not speak:', err.message); process.exit(1); });
