# IGCSE app and the five games made with it

**IGCSE** (`games/igcse.html`, `games/igcse/`): Biology 0610, Chemistry 0620, Physics 0625 (2026 to 2028, Extended) and Additional Maths 0606 (2025 to 2027).
- `bio.js`, `chem.js`, `phys.js`, `math.js`: per topic `notes`, `terms` (word = meaning), `q` (ready-made: level, question, right, three wrong, why), `w` (written: marks, question, mark points), `g` (makers: level, name, function that makes a question with new numbers and working).
- `know/bio.js`, `chem.js`, `phys.js`, `math.js`: the **must-know lists**, checked against the syllabuses. `# topicid`, `= heading`, one line per thing with `{the gap}`, `~` in front when the gaps may be in any order, `> Title: step > step` for things in order, `! ` for a memory trick, `_2` and `^2` for small numbers. `know.js` reads them. A line's id comes from its text, so **changing a line starts that line again**; adding or moving lines is fine.
- `recall.js`: remembering. Lines come back after 1, 3, 7, 16, 35 and 60 days (never later than half the time left to the exam), forgotten ones in the same round. "Remembered" means right on two different days. Also the covered list, Empty your head, Listen, Won't stick.
- `core.js`: number formatting, reading typed answers (3/4, 2√3, 4x10^6, 2π), marking, drawings. `main.js`: pages, which question comes next, timed papers.
- Progress: localStorage `drex-igcse`. An id is subject/topic/kind+index, so **add new ready-made questions and words at the end of a list**, or saved progress moves to another question.
- All questions are our own. Don't copy past papers or textbooks in.
- **Run `node tools/igcse/test.js` before every change** (`show` prints one of each). It makes about 290,000 questions and checks text, choices, answers, and for maths a separate proof (`ck`).
- Not in the 2026 syllabuses, so left out on purpose: kidney dialysis, latent heat calculations, logic gates, hydraulics.

**Car of the Day** (`games/carday.html`): photos from Wikimedia Commons, loaded when needed, with the photographer's name. The daily order is shuffled from the car list, so adding a car changes which day has which car.
**Photo Dare** (`games/dare.html`): rooms with `nearby.js`, never listed publicly. Photos only pass between the phones in the room. Test with `?net=local`.
**Soundboard** (`games/pads.html`), **Time Capsule** (`games/capsule.html`), **DREX Wrapped** (`games/wrapped.html`): everything stays on the phone. Wrapped reads the public numbers on `titan-data`, and Instagram only for the owner.
