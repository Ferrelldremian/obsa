# Face finding

Google's MediaPipe Face Detection, `@mediapipe/face_detection` 0.4.1646425229 from npm, licensed under Apache 2.0 (http://www.apache.org/licenses/LICENSE-2.0). The files are unchanged. Used by `games/window` (Magic Window). It only finds where a face is, not whose it is, and runs entirely on the phone.

Left out to save space: the long-range models (so use `model: "short"`) and the build for browsers without SIMD. `sw.js` keeps these files in the store `drex-hands-1` together with the hand tracking.
