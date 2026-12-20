// SPDX-License-Identifier: GPL-3.0-or-later
// This file is the built-in voice program. It uses eSpeak NG (GPL-3.0), so it is licensed under the GPL too.
// Sensible Helper runs it as a separate process and only exchanges text and audio with it.
'use strict';
// The built-in natural voice: Kokoro-82M (Apache-2.0) running on this computer through kokoro-js.
// The model ships with the app (npm run fetch-voice); nothing is downloaded or sent while it speaks.
// Speech is made one sentence at a time, so the first sentence plays while the next is being made.
// The main process runs this file as its own background process (see the bottom), so a voice problem
// can never stop the helper, and quitting simply ends it.

const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const VOICES = { woman: 'af_heart', man: 'am_michael' };

// Short pieces that sound natural on their own: sentences, and lines of a numbered list.
function splitForSpeech(text, maxLen = 220) {
  const pieces = [];
  for (const line of String(text || '').split(/\n+/)) {
    // Not after a list number (“1. Click once.” stays whole).
    for (const sentence of line.split(/(?<=(?<!^\s*\d{1,2})[.!?]”?)\s+/)) {
      let s = sentence.replace(/\s+/g, ' ').trim();
      while (s.length > maxLen) { // a very long sentence: break at a comma or space
        const cut = Math.max(s.lastIndexOf(', ', maxLen), s.lastIndexOf(' ', maxLen));
        const at = cut > 40 ? cut + 1 : maxLen;
        pieces.push(s.slice(0, at).trim()); s = s.slice(at).trim();
      }
      if (s) pieces.push(s);
    }
  }
  return pieces;
}

// The voice's AI toolkit also works with pictures, through a large library (sharp) that it loads as it starts. We only
// make speech, so the app leaves that library out, and this stands in for it. Any use of it fails plainly.
function leaveOutPictures() {
  const Module = require('module'), load = Module._load;
  if (load.leavesOutPictures) return;
  const noPictures = () => { throw new Error('Pictures aren’t part of the built-in voice.'); };
  Module._load = function (request, ...rest) { return request === 'sharp' ? noPictures : load.call(this, request, ...rest); };
  Module._load.leavesOutPictures = true;
}

function createBuiltInVoice({ modelRoot }) {
  let ttsPromise = null;
  let current = 0; // each speak() gets a number; a newer one (or stop) makes older ones give up

  function load() {
    if (!ttsPromise) {
      ttsPromise = (async () => {
        leaveOutPictures();
        const { env } = require('@huggingface/transformers');
        env.allowRemoteModels = false; // never reach the internet
        env.localModelPath = modelRoot;
        const { KokoroTTS } = require('kokoro-js');
        return KokoroTTS.from_pretrained(MODEL_ID, { dtype: 'q8', device: 'cpu' });
      })();
      ttsPromise.catch(() => { ttsPromise = null; });
    }
    return ttsPromise;
  }

  // onPiece(wavBuffer) is called for each sentence, in order. Resolves false if it was stopped or failed.
  async function speak(text, { voice = 'woman', speed = 0.95, onPiece }) {
    const id = ++current;
    const tts = await load();
    for (const piece of splitForSpeech(text)) {
      if (id !== current) return false;
      const audio = await tts.generate(piece, { voice: VOICES[voice] || VOICES.woman, speed });
      if (id !== current) return false;
      onPiece(Buffer.from(audio.toWav()));
    }
    return true;
  }
  const stop = () => { current += 1; };

  return { load, speak, stop };
}

// Background process: { type: 'speak', id, text } and { type: 'stop' } in; { type: 'piece', id, wav } and { type: 'done', id } out.
if (process.parentPort && process.env.SENSIBLE_VOICE_MODELS) {
  const voice = createBuiltInVoice({ modelRoot: process.env.SENSIBLE_VOICE_MODELS });
  process.parentPort.on('message', ({ data }) => {
    if (data?.type === 'stop') voice.stop();
    if (data?.type === 'speak') {
      voice.speak(data.text, { onPiece: (wav) => process.parentPort.postMessage({ type: 'piece', id: data.id, wav }) })
        .then(() => process.parentPort.postMessage({ type: 'done', id: data.id }))
        .catch((err) => process.parentPort.postMessage({ type: 'failed', id: data.id, message: String(err?.message || err) }));
    }
  });
}

module.exports = { createBuiltInVoice, splitForSpeech, VOICES };
