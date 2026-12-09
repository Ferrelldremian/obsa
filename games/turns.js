// Turn-based game glue for the board games (Tic-Tac-Toe, Connect 4): who's turn it is, local vs online, scores and rematches.
// game = { id, title, color, help, bg, init(), canMove(i), move(i, who) -> {win:[cells]|null, draw:bool}, draw(), names: ["X","O"] }
function TurnGame(game) {
  const bar = document.createElement("div"); bar.className = "rbar"; document.body.appendChild(bar);
  let mode = null, room = null, mine = 0, turn = 0, starter = 0, over = false, score = [0, 0], ready = new Set();
  function label() {
    const n = game.names;
    const who = over ? "" : mode === "online" ? (turn === mine ? "Your turn" : "Friend's turn") : `${n[turn]}'s turn`;
    const names = mode === "online" ? [mine === 0 ? "You" : "Friend", mine === 1 ? "You" : "Friend"] : n;
    bar.innerHTML = `<span style="color:${game.cols[0]}">${names[0]} ${score[0]}</span><span>${who || "&nbsp;"}</span><span style="color:${game.cols[1]}">${names[1]} ${score[1]}</span>`;
  }
  function begin() { over = false; turn = starter; ready.clear(); game.init(); label(); game.draw(turn); }
  function finish(res, who) {
    over = true; label();
    let title, sub;
    if (res.draw) { title = "Draw"; sub = "Nobody won this one."; Room.sound(300, .2, "triangle"); }
    else { score[who]++; label(); title = mode === "online" ? (who === mine ? "You win!" : "You lose") : `${game.names[who]} wins!`; Room.sound(who === mine || mode !== "online" ? 900 : 200, .3, "triangle", .07); if (navigator.vibrate) navigator.vibrate(60); }
    sub = sub || `Score ${score[0]} – ${score[1]}`;
    setTimeout(() => Room.result(title, sub, again, room), 900);
  }
  function again(fromMe) {
    if (mode !== "online") { starter = 1 - starter; return begin(); }
    room.send({ t: "again" }); ready.add(mine); if (ready.size === 2) { starter = 1 - starter; begin(); Room.hide(); }
  }
  function play(i, who) {
    if (over || who !== turn || !game.canMove(i)) return false;
    const res = game.move(i, who); Room.sound(who ? 440 : 620, .06, "triangle", .06);
    if (res.win || res.draw) { game.draw(-1, res.win); finish(res, res.winner ?? who); }
    else { if (!res.again) turn = 1 - turn; label(); game.draw(turn); }
    return true;
  }
  // the board calls this when someone taps a spot
  game.state = () => ({ turn, mine, mode, over });
  game.tap = i => {
    if (mode === "online") { if (turn !== mine) return; if (play(i, mine)) room.send({ t: "mv", i }); }
    else play(i, turn);
  };
  Room.menu({ id: game.id, title: game.title, color: game.color, help: game.help,
    local: () => { mode = "local"; begin(); },
    online: r => {
      mode = "online"; room = r; mine = r.host ? 0 : 1;
      r.on(p => { if (p.t === "mv") play(p.i, 1 - mine); else if (p.t === "again") { ready.add(1 - mine); if (ready.size === 2) { starter = 1 - starter; begin(); Room.hide(); } } });
      begin();
    } });
  game.init(); game.draw(-1); bar.innerHTML = "";
}
