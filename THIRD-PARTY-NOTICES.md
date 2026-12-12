# Third-party notices

Sensible Helper's built-in reading-aloud voice runs entirely on this computer. It uses:

| Part | License | Source |
|---|---|---|
| Kokoro-82M voice model (ONNX version) | Apache-2.0 | https://huggingface.co/hexgrad/Kokoro-82M · https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX |
| kokoro-js | Apache-2.0 | https://github.com/hexgrad/kokoro |
| Transformers.js (@huggingface/transformers) | Apache-2.0 | https://github.com/huggingface/transformers.js |
| ONNX Runtime (onnxruntime-node, onnxruntime-common) | MIT | https://github.com/microsoft/onnxruntime |
| sharp and libvips (@img) | Apache-2.0 / LGPL-3.0 | https://github.com/lovell/sharp · https://github.com/libvips/libvips |
| phonemizer.js | Apache-2.0 | https://github.com/xenova/phonemizer.js |
| eSpeak NG (compiled into phonemizer.js) | GPL-3.0-or-later | https://github.com/espeak-ng/espeak-ng |

eSpeak NG is free software under the GNU General Public License, version 3 or later. Its complete source code is at the link above.

The built-in voice is a separate program inside Sensible Helper (`built-in-voice.js` with the packages above). It runs in its own
process, and Sensible Helper only sends it text and receives audio. That voice program is licensed GPL-3.0-or-later, and its
source is the file `built-in-voice.js`, included in this app and published at https://github.com/bterry88/sensible-helper-public
(with copies of the phonemizer.js and eSpeak NG source it was built from). The GPL-3.0 text is in `licenses/GPL-3.0.txt`.
The rest of Sensible Helper is a separate work and is not covered by the GPL.

Each package's full license text is included with it inside the app (in its `LICENSE` file).
