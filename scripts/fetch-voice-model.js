#!/usr/bin/env node
// npm run fetch-voice: download the built-in voice model (Kokoro-82M, Apache-2.0) once, at build time.
// The app ships with it and never downloads anything while someone is using it.
'use strict';
const fs = require('fs');
const path = require('path');

const MODEL_ID = 'onnx-community/Kokoro-82M-v1.0-ONNX';
const REVISION = 'main';
const FILES = ['config.json', 'tokenizer.json', 'tokenizer_config.json', 'onnx/model_quantized.onnx'];
const dest = path.join(__dirname, '..', 'voice-model', MODEL_ID);

(async () => {
  for (const file of FILES) {
    const out = path.join(dest, file);
    if (fs.existsSync(out) && fs.statSync(out).size > 0) { console.log('have', file); continue; }
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const url = `https://huggingface.co/${MODEL_ID}/resolve/${REVISION}/${file}`;
    process.stdout.write('downloading ' + file + ' … ');
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
    fs.writeFileSync(out + '.part', Buffer.from(await res.arrayBuffer()));
    fs.renameSync(out + '.part', out);
    console.log((fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
  }
  fs.writeFileSync(path.join(dest, 'LICENSE.txt'),
    'Kokoro-82M by hexgrad, licensed under the Apache License 2.0.\n' +
    'https://huggingface.co/hexgrad/Kokoro-82M\nhttps://www.apache.org/licenses/LICENSE-2.0\n');
  console.log('Voice model ready in', path.relative(process.cwd(), dest));
})().catch((err) => { console.error('Could not fetch the voice model:', err.message); process.exit(1); });
