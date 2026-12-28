# 100 Bosses, Showdown test bots
`node tools/bosses/bot.mjs hard 30` lets bots play all ten Showdown fights without drawing (also `mid` and `gold`; allow a few minutes).
- "good" has very fast reactions: it shows every fight can be beaten.
- "ok" is slower and should lose clearly more often. A person will find it harder than both.
- "still" never moves and should always lose.
The fights are tables at the top of `games/bosses/fight.js`: every form lists its attacks, how often each comes and when it starts. `PUSH` makes one hard fight tougher.
