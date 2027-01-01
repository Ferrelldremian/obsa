# Said the Fox (1 January 2027)
A bluffing card game for 3 to 6 (bots fill the empty seats), made because Drex wanted something with Coup's bluffing and nothing else of Coup. Rules in `games/rules/fox.js`, screen in `games/fox.html`, table and rooms from `games/party.js`.

**How it differs from Coup:** nobody is dealt anything. Everybody owns the same seven animals, picks three in secret, lays one each turn and says any name. Cards really leave your hand, so old lies lie on the table and the Owl can still find them. You win with eggs, not by being the last one (that works too).

**What makes it fair, and what to look out for when you change a rule** (every number below is from thousands of games of trained robots, `fair.mjs`):
- *The last three animals can't be said again.* Without this nobody has a reason to lie: robots lied in 20% of their turns and honesty won. With it about half the cards are lies
- *Nests:* an animal nobody says for a round gets an egg. That's what keeps all seven worth saying. It's counted for each animal by itself. When all nests filled at the same moment, the first seat won 33% instead of 25%
- *The end:* somebody has 20 eggs, everybody else gets one more turn. Ending at the end of a round helped the last seat (up to 31%)
- *2 eggs for a right call*, or else everybody waits for somebody else to risk it
- It is not made for 2: the robots never learned a fair way to play it

**Robots:** every possible move gets points (features times weights, `feats`), and the weights come from playing against itself: `node tools/fox/train.mjs 4 110000 w4.json`. After a rule change train again, put the numbers in `W` and run `fair.mjs`.

**Checks:** `node tools/fox/fair.mjs 4 6000` (seats, animals, simple plans), `tap.mjs <folder> 390 780 4` (taps through whole games), `room.mjs 4` (pretend phones in a room, nobody is sent a secret card), `cover.mjs` draws the cover.

Not checked: real people, real phones, the real internet.

Last numbers (6,000 games each, trained robots): with 4 players the seats win 25, 24, 25 and 25%. Each animal is 11 to 19% of what gets said, 53% of the cards are lies, half the calls are right. Leaving any animal out costs games. Never lying wins 26%, always lying 6%, always calling 3%, random play 4%. With 3, 5 and 6 players every seat is within 3 points of fair.
