# Five high skill games (2 January 2027)
Drex: "Build more complicated and fun games in my app, like Coup, Reformation, Love Letter, poker, and all the high skill games like Trio and Happy Face and Sad Face". Shelf "High skill" on the Games screen. All five are our own rules, table and rooms come from `games/party.js`, rules in `games/rules/<id>.js`, screens in `games/<id>.html`. Bots fill empty seats.

| Game | id | Players | In the spirit of | What is left to luck |
|---|---|---|---|---|
| No Luck Poker | noluck | 2-6 | Poker | the order of the six rules, known from the start |
| Two Flags | twoflags | 3-6 | Coup Reformation | the order of the treasures, known from the start |
| Return to Sender | sender | 3-6 | Love Letter, Coup | only who starts |
| Twelve Cups | cups | 2-6 | Trio | beans under the cups, same for everybody |
| My Trap, Your Gold | mytrap | 3-6 | Good Face Bad Face | the order of the cards in a tunnel. The luckiest of the five |

**What to keep when you change a rule** (numbers from robots, `sim.mjs`, 4 players, fair is 25%):
- *Return to Sender:* first version dealt letters from a deck, and random play won 19%. Now everybody owns the same eight letters: random 14%, always honest 3%, always lying 9%. Looking inside costs 1 point, or else looking every time won 42%
- *Each round starts one seat further* in Return to Sender and Twelve Cups. Without it the first seats won about 3 points too often
- *No Luck Poker:* random 1%, always calling 5%, good betting with random cards 6%. Ties go to the top card, then the pot is shared. Side pots work
- *Two Flags:* random 5%, highest card every time 7%, always breaking the promise 1% (keeping it pays 1 coin, and the bots learn who lies), always keeping it 18%
- *Twelve Cups:* a bot that forgets half wins 0%, one that forgets nothing 57%, one that doesn't follow moved beans 5%
- *My Trap, Your Gold:* random 16%, always staying 19%, leaving at the first gold 21%

**Checks:** `node tools/hightable/sim.mjs <id> 4 2000` (seats and simple plans), `tap.mjs <id> <folder> 390 780 4` (taps through whole games), `room.mjs <id> 3` (pretend phones, one leaves, no secret is sent to another phone), `inapp.mjs <folder>` (inside DREX as a guest), `cover.mjs` (covers).

Not checked: real people, real phones, the real internet, sound by ear. With 6 players on a very small phone (320x568) some tables scroll a little.
