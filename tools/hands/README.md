# Titan Hands: how it was checked

- `film.py <fingerpose assets folder>` makes a film of real hand photos: one fist moving sideways, two fists moving apart, a pointing finger. Start Chrome with `--use-fake-ui-for-media-stream --use-fake-device-for-media-stream --use-file-for-fake-video-capture=/tmp/cam.y4m` and open `games/hands.html?test`. `window.HX` then shows what the game sees.
- `cover.html` draws the cover picture.
- The pyramid: a face leaning at 45 degrees turns "outwards on the screen" into "up". So cut the part of the screen below each face out of a screenshot, turn it so outwards points down, and flip it top to bottom. All four must show the car upright.

Not checked here: a real phone's speed, a real plastic pyramid, pinching with real fingers.
