# Titan's voices

Speech is made on the user's own phone. Nothing is sent anywhere.

| File | What | Licence |
|---|---|---|
| `people.onnx`, `people.json` | Piper voice `en_GB-vctk-medium` (int8, 109 speakers), packaged by k2-fsa/sherpa-onnx | Trained on the CSTR VCTK Corpus, University of Edinburgh, https://datashare.ed.ac.uk/handle/10283/3443, CC BY 4.0. Config trimmed for size. |
| `h-*.onnx`, `h-voice.bin`, `h-letters.bin` | The human voices: Supertonic 2 by Supertone Inc., int8 files packaged by k2-fsa/sherpa-onnx, unchanged apart from their names | Open RAIL-M: https://huggingface.co/Supertone/supertonic-2/blob/main/LICENSE. Its use restrictions (Attachment A) apply to everyone who uses these files, for example: no pretending to be a real person without consent, no passing it off as a human recording. |
| `human.js` | Our own code to run them | |
| `ort.wasm.bundle.min.mjs`, `ort-wasm-simd-threaded.wasm` | ONNX Runtime Web | MIT, Microsoft |
| `phonemizer.js` | npm `phonemizer` by Xenova, contains eSpeak NG | Apache 2.0; eSpeak NG is GPL v3 (source: github.com/espeak-ng/espeak-ng) |
| `*.mp3` | Short samples made with `people.onnx` | as above |

The names in the app (Winston, Grace…) are made up; they are not the speakers' names.
Don't add a voice without checking its licence: Piper's `en_GB-alan`, for example, is "All Rights Reserved".
