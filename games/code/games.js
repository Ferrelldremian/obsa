// Starter programs, all written in the DREX language.
(function (root) {
const G = {};
G.traffic = `# Traffic: cut through and don't crash
speed = 1.7
grip = 2.4
closebonus = 5

best = load("best", 0)
playing = false
score = 0
px = 50
road = 0
note = 0
xs = [24, 59]
ys = [22, 40]
paints = [yellow, sky]
lanes = [24, 41, 59, 76]

to car x, y, paint
  color black
  box x - 7, y - 7, 14, 4
  box x - 7, y + 4, 14, 4
  color paint
  box x - 6, y - 10, 12, 20
  color navy
  box x - 5, y - 4, 10, 4
  box x - 5, y + 6, 10, 2
end

to newgame
  score = 0
  px = 50
  xs = [24, 59, 41, 76]
  ys = [-20, -60, -100, -140]
  paints = [yellow, white, sky, orange]
  playing = true
end

to drawroad
  clear green
  color dark
  box 14, 0, 72, 100
  color white
  box 15, 0, 1, 100
  box 84, 0, 1, 100
  for i = 0 to 5
    y = (i * 20 + road) % 120 - 15
    box 32, y, 1, 9
    box 49.5, y, 1, 9
    box 67, y, 1, 9
  end
end

to pace
  return speed + min(2, score / 150)
end

to move i
  before = ys[i]
  ys[i] += pace()
  if before < 80 and ys[i] >= 80
    score += 1
    if abs(xs[i] - px) < 18
      score += closebonus
      note = 30
      beep 880, 0.08
    end
  end
  if ys[i] > 120
    ys[i] -= 160
    xs[i] = lanes[random(1, 4)]
  end
end

to crash
  playing = false
  buzz 0.2
  beep 110, 0.4
  if score > best
    best = score
    save "best", best
  end
end

every frame
  drawroad
  for i = 1 to len(xs)
    car xs[i], ys[i], paints[i]
  end
  car px, 80, red

  if playing
    road += pace()
    if left
      px -= grip
    end
    if right
      px += grip
    end
    if touch
      px += max(-grip, min(grip, touchx - px))
    end
    px = max(21, min(79, px))
    for i = 1 to len(xs)
      move i
      if hit(px - 4.5, 72, 9, 16, xs[i] - 4.5, ys[i] - 8, 9, 16)
        crash
        break
      end
    end
    color white
    text score, 50, 9, 11
    if note > 0
      note -= 1
      color yellow
      text "CLOSE! +" + closebonus, 50, 60, 9
    end
  else
    color red
    box 0, 30, 100, 36
    color white
    text "TRAFFIC", 50, 41, 17
    text "Tap to drive", 50, 52, 6.5
    text "Last " + score + "   Best " + best, 50, 60, 6
    if tap
      newgame
    end
  end
end
`;
G.vault = `# Vault: tap when the needle is on the gold
start = 2.2
faster = 0.25
goldsize = 34

best = load("best", 0)
angle = 0
goal = 90
opened = 0
way = 1
state = "ready"
flash = 0

to spot a, far, size
  ball 50 + cos(a) * far, 50 + sin(a) * far, size
end

to gap a, b
  d = abs(a - b) % 360
  return min(d, 360 - d)
end

every frame
  clear navy
  color grey
  ball 50, 50, 42
  color dark
  ball 50, 50, 36
  color gold
  for a = goal - goldsize / 2 to goal + goldsize / 2 step 3
    spot a, 39, 2.6
  end
  color white
  for a = 0 to 330 step 30
    spot a, 31, 0.8
  end
  color red
  line 50, 50, 50 + cos(angle) * 38, 50 + sin(angle) * 38, 2.5
  color grey
  ball 50, 50, 13
  color white
  text opened, 50, 50, 13

  if state = "ready"
    text "Tap on the gold", 50, 95, 6
    if tap
      opened = 0
      state = "play"
    end
  else if state = "play"
    angle = (angle + way * (start + opened * faster)) % 360
    if tap
      if gap(angle, goal) < goldsize / 2 + 3
        opened += 1
        beep 400 + opened * 40, 0.1
        way = 0 - way
        goal = (goal + random(80, 280)) % 360
      else
        state = "shut"
        flash = 40
        beep 90, 0.5
        buzz 0.2
        if opened > best
          best = opened
          save "best", best
        end
      end
    end
  else
    text "Locked out. Best " + best, 50, 95, 6
    flash -= 1
    if flash < 0 and tap
      state = "ready"
      angle = 0
    end
  end
end
`;
G.worm = `# Worm: eat, grow, don't bite yourself
pace = 8

xs = [5, 4, 3]
ys = [5, 5, 5]
dx = 1
dy = 0
fx = 8
fy = 5
tick = 0
turned = false

to dot x, y, paint
  color paint
  box x * 10 - 9.5, y * 10 - 9.5, 9, 9
end

to food
  again = true
  while again
    fx = random(1, 10)
    fy = random(1, 10)
    again = false
    for i = 1 to len(xs)
      if xs[i] = fx and ys[i] = fy
        again = true
      end
    end
  end
end

to over
  clear red
  color white
  text "Ouch!", 50, 42, 16
  text "Length " + len(xs), 50, 58, 9
  beep 120, 0.4
  wait 1.5
  restart
end

every frame
  if turned = false
    if left and dx = 0
      dx = -1
      dy = 0
      turned = true
    else if right and dx = 0
      dx = 1
      dy = 0
      turned = true
    else if up and dy = 0
      dx = 0
      dy = -1
      turned = true
    else if down and dy = 0
      dx = 0
      dy = 1
      turned = true
    end
  end

  tick += 1
  if tick >= pace
    tick = 0
    turned = false
    nx = (xs[1] + dx - 1) % 10 + 1
    ny = (ys[1] + dy - 1) % 10 + 1
    ate = nx = fx and ny = fy
    if ate
      add xs, 0
      add ys, 0
      beep 660, 0.08
    end
    for i = len(xs) to 2 step -1
      xs[i] = xs[i - 1]
      ys[i] = ys[i - 1]
    end
    xs[1] = nx
    ys[1] = ny
    for i = 2 to len(xs)
      if xs[i] = nx and ys[i] = ny
        over
      end
    end
    if ate
      food
    end
  end

  clear purple
  dot fx, fy, yellow
  for i = 2 to len(xs)
    dot xs[i], ys[i], lime
  end
  dot xs[1], ys[1], white
end
`;
G.paint = `# Paint: draw with your finger
size = 4

paints = [red, orange, yellow, lime, sky, pink]
pick = 1
down1 = false
ox = 0
oy = 0
clear white

every frame
  for i = 1 to 6
    color paints[i]
    box (i - 1) * 16.7, 88, 16.8, 12
  end
  color black
  ball pick * 16.7 - 8.3, 94, 2.5
  if touch
    if touchy > 88
      pick = min(6, floor(touchx / 16.7) + 1)
      down1 = false
    else
      color paints[pick]
      if down1
        line ox, oy, touchx, touchy, size
      end
      ball touchx, touchy, size / 2
      ox = touchx
      oy = touchy
      down1 = true
    end
  else
    down1 = false
  end
end
`;
G.quiz = `# Quiz: shows how to ask and answer
rounds = 5

name = ask("What's your name?")
say "Hi ", name, ". ", rounds, " sums, go!"
right1 = 0

for i = 1 to rounds
  a = random(2, 12)
  b = random(2, 12)
  clear blue
  color white
  text a + " x " + b, 50, 50, 22
  reply = number(ask(a + " x " + b + " = ?"))
  if reply = a * b
    right1 += 1
    say "Yes!"
    beep 700, 0.1
  else
    say "No, it's ", a * b
    beep 150, 0.2
  end
end

clear teal
color white
text right1 + " / " + rounds, 50, 50, 26
say "Well done, ", name
`;
G.drift = `# Drift: slide through the corners for points
power = 0.042
steer = 3
grip = 0.045
seconds = 45

roadx = [0, 110, 170, 150, 70, 60, -20, -80, -60]
roady = [0, -5, 50, 120, 110, 190, 210, 140, 40]
best = load("best", 0)
state = "ready"
x = 20
y = 0
a = 0
vx = 0
vy = 0
total = 0
run = 0
slide = 0
clock = 0
rest = 0
offroad = false
markx = []
marky = []

to newrun
  x = 20
  y = 0
  a = 0
  vx = 0
  vy = 0
  total = 0
  run = 0
  clock = seconds * 60
  markx = []
  marky = []
  state = "drive"
end

to fromroad
  near = 999
  for i = 1 to len(roadx)
    j = i % len(roadx) + 1
    dx = roadx[j] - roadx[i]
    dy = roady[j] - roady[i]
    t = ((x - roadx[i]) * dx + (y - roady[i]) * dy) / (dx * dx + dy * dy)
    t = max(0, min(1, t))
    near = min(near, distance(x, y, roadx[i] + dx * t, roady[i] + dy * t))
  end
  return near
end

to drawroad wide, paint
  color paint
  for i = 1 to len(roadx)
    j = i % len(roadx) + 1
    line roadx[i] - x + 50, roady[i] - y + 50, roadx[j] - x + 50, roady[j] - y + 50, wide
  end
end

to drawcar
  c = cos(a)
  s = sin(a)
  color black
  line 50 - c * 4 - s * 2.5, 50 - s * 4 + c * 2.5, 50 - c * 4 + s * 2.5, 50 - s * 4 - c * 2.5, 2.5
  line 50 + c * 4 - s * 2.5, 50 + s * 4 + c * 2.5, 50 + c * 4 + s * 2.5, 50 + s * 4 - c * 2.5, 2.5
  color red
  line 50 - c * 4, 50 - s * 4, 50 + c * 4, 50 + s * 4, 6
  color navy
  line 50 + c - s * 1.5, 50 + s + c * 1.5, 50 + c + s * 1.5, 50 + s - c * 1.5, 2.5
end

to move
  if left
    a -= steer
  end
  if right
    a += steer
  end
  c = cos(a)
  s = sin(a)
  ahead = vx * c + vy * s
  side = vy * c - vx * s
  drag = 0.975
  offroad = fromroad() > 17
  if offroad
    drag = 0.94
  end
  ahead = ahead * drag + power
  side = side * (1 - grip)
  vx = ahead * c - side * s
  vy = ahead * s + side * c
  x += vx
  y += vy
  slide = abs(side)
  if slide > 0.3 and not offroad
    run += slide * 3
    add markx, x - c * 4
    add marky, y - s * 4
    if len(markx) > 90
      remove markx, 1
      remove marky, 1
    end
  else
    if run > 20 and not offroad
      total += round(run)
      beep 700, 0.08
    end
    run = 0
  end
  clock -= 1
  if clock <= 0
    total += round(run)
    state = "done"
    rest = 40
    if total > best
      best = total
      save "best", best
    end
  end
end

every frame
  if state = "drive"
    move
  end
  clear green
  drawroad 38, white
  drawroad 35, dark
  color black
  for i = 1 to len(markx)
    ball markx[i] - x + 50, marky[i] - y + 50, 1.3
  end
  color white
  line 40 - x + 50, 33 - y, 40 - x + 50, 67 - y, 2
  drawcar
  color white
  if state = "drive"
    text total, 50, 9, 11
    text ceil(clock / 60) + "s", 89, 8, 7
    if run > 0
      color yellow
      text "+" + round(run), 50, 34, 8 + min(6, run / 40)
    end
    if offroad
      color white
      text "Off the road!", 50, 90, 7
    end
  else
    color red
    box 0, 24, 100, 40
    color white
    if state = "ready"
      text "DRIFT", 50, 38, 20
      text "Tap, then hold left or right", 50, 54, 6
    else
      text total, 50, 37, 18
      text "Best " + best + ". Tap to go again", 50, 54, 6
    end
    rest -= 1
    if tap and rest < 0
      newrun
    end
  end
end
`;
G.shift = `# Shift: a drag race. Tap in the green to change gear
rival = 1
green1 = 74
green2 = 90
finish = 1400

best = load("best", 0)
state = "ready"
rev = 0
gear = 1
speed = 0
mine = 0
his = 0
hisspeed = 0
count = 0
ticks = 0
word = ""
wordtime = 0
rest = 0
won = false

to start
  rev = 20
  gear = 1
  speed = 0
  mine = 0
  his = 0
  hisspeed = 0
  count = 0
  ticks = 0
  word = ""
  state = "lights"
end

to wagon x, y, paint
  color black
  ball x + 5, y + 9, 3.5
  ball x + 21, y + 9, 3.5
  color paint
  box x, y + 2, 27, 6.5
  box x + 6, y - 3, 13, 6
  color sky
  box x + 8, y - 1.5, 4, 3.5
  box x + 13.5, y - 1.5, 4, 3.5
end

to shout what
  word = what
  wordtime = 35
end

to change
  if rev >= green1 and rev <= green2
    speed += 0.55
    shout "PERFECT"
    beep 900, 0.1
  else if rev < green1
    speed = speed * 0.8
    shout "TOO EARLY"
    beep 200, 0.15
  else
    speed += 0.1
    shout "LATE"
    beep 400, 0.1
  end
  if gear < 6
    gear += 1
    rev = 38
  end
end

to drive
  ticks += 1
  rev += 1.9 / (gear * 0.45 + 0.55)
  if rev > 100
    rev = 93
    speed = speed * 0.985
  else
    speed += 0.02 * rev / 100
  end
  speed = min(speed, gear * 1.1 + 0.6)
  mine += speed
  hisspeed = min(5.5, hisspeed + 0.0205 * rival)
  his += hisspeed
  if tap
    change
  end
  if mine > finish or his > finish
    won = mine >= his
    state = "done"
    rest = 45
    if won
      beep 1000, 0.4
      if best = 0 or ticks / 60 < best
        best = round(ticks / 0.6) / 100
        save "best", best
      end
    else
      beep 140, 0.4
    end
  end
end

to scene
  clear sky
  color purple
  for i = 0 to 5
    box (i * 24 - mine * 0.12) % 144 - 24, 26 - i % 3 * 6, 16, 30
  end
  color dark
  box 0, 42, 100, 36
  color white
  for i = 0 to 5
    box (i * 24 - mine) % 144 - 24, 59, 12, 1
  end
  color yellow
  box finish - mine + 47, 42, 3, 36
  wagon 20 + his - mine, 48, orange
  wagon 20, 66, red
end

to dial
  color black
  box 0, 78, 100, 22
  color grey
  box 6, 84, 88, 8
  color lime
  box 6 + green1 * 0.88, 84, (green2 - green1) * 0.88, 8
  color white
  box 5 + min(rev, 100) * 0.88, 82, 2, 12
  text gear, 50, 88, 7
end

every frame
  if state = "drive"
    drive
  end
  scene
  dial
  if state = "ready"
    color red
    box 0, 6, 100, 30
    color white
    text "SHIFT", 50, 16, 17
    text "Tap to race. Tap in the green to shift", 50, 29, 4.8
    if tap
      start
    end
  else if state = "lights"
    count += 1
    rev = 40 + sin(count * 9) * 25
    for i = 1 to 3
      color dark
      if count > i * 40
        color red
      end
      if count > 160
        color lime
      end
      ball 26 + i * 12, 16, 5
    end
    if count % 40 = 0 and count < 160
      beep 440, 0.12
    end
    if count > 160
      beep 880, 0.3
      rev = 40
      state = "drive"
    end
  else if state = "drive"
    color white
    text round(speed * 48) + " km/h", 50, 9, 9
    if wordtime > 0
      wordtime -= 1
      color yellow
      text word, 50, 22, 10
    end
  else
    color teal
    if not won
      color red
    end
    box 0, 6, 100, 30
    color white
    if won
      text "YOU WIN", 50, 16, 14
      text round(ticks / 0.6) / 100 + "s   Best " + best + "s", 50, 29, 6
    else
      text "TOO SLOW", 50, 16, 14
      text "Tap to race again", 50, 29, 6
    end
    rest -= 1
    if tap and rest < 0
      start
    end
  end
end
`;
G.halls = `# Halls: a 3D maze. Find the gold door
walk = 0.055
turning = 2.6
size = 9

level = 1
best = load("best", 0)
grid = []
x = 2.5
y = 2.5
a = 0
gx = 0
gy = 0
won = 0
lights = ["#f2a45c", "#d98a49", "#b87139", "#94592c", "#704321", "#4d2e17", "#2e1c0f"]
shades = ["#c97f40", "#b06d36", "#93592b", "#754622", "#58341a", "#3c2412", "#24160c"]
golds = ["#ffe066", "#ffd23f", "#f0bd2a", "#d9a51c", "#b88a15", "#8f6b10", "#664c0b"]

to maze n
  n = max(5, floor(n / 2) * 2 + 1)
  grid = []
  for r = 1 to n
    row = []
    for c = 1 to n
      add row, 1
    end
    add grid, row
  end
  sx = [2]
  sy = [2]
  grid[2][2] = 0
  far = 0
  while len(sx) > 0
    cx = sx[len(sx)]
    cy = sy[len(sy)]
    if len(sx) > far
      far = len(sx)
      gx = cx
      gy = cy
    end
    ways = []
    if cx > 2 and grid[cy][cx - 2] = 1
      add ways, [-1, 0]
    end
    if cx < n - 1 and grid[cy][cx + 2] = 1
      add ways, [1, 0]
    end
    if cy > 2 and grid[cy - 2][cx] = 1
      add ways, [0, -1]
    end
    if cy < n - 1 and grid[cy + 2][cx] = 1
      add ways, [0, 1]
    end
    if len(ways) = 0
      remove sx, len(sx)
      remove sy, len(sy)
    else
      w = ways[random(1, len(ways))]
      grid[cy + w[2]][cx + w[1]] = 0
      grid[cy + w[2] * 2][cx + w[1] * 2] = 0
      add sx, cx + w[1] * 2
      add sy, cy + w[2] * 2
    end
  end
  grid[gy][gx] = 2
  x = 2.5
  y = 2.5
  # start by looking down the longer hall
  a = 0
  e = 2
  while grid[2][e + 1] != 1
    e += 1
  end
  s = 2
  while grid[s + 1][2] != 1
    s += 1
  end
  if s > e
    a = 90
  end
end

to ray ang, slot
  # step from square to square until there is a wall
  dx = cos(ang)
  dy = sin(ang)
  mx = floor(x)
  my = floor(y)
  ddx = abs(1 / (dx + 0.00001))
  ddy = abs(1 / (dy + 0.00001))
  ix = 1
  tx = (mx + 1 - x) * ddx
  if dx < 0
    ix = -1
    tx = (x - mx) * ddx
  end
  iy = 1
  ty = (my + 1 - y) * ddy
  if dy < 0
    iy = -1
    ty = (y - my) * ddy
  end
  found = 0
  while found = 0
    if tx < ty
      d = tx
      tx += ddx
      mx += ix
      side = 0
    else
      d = ty
      ty += ddy
      my += iy
      side = 1
    end
    found = grid[my][mx]
  end
  d = max(0.1, d * cos(ang - a))
  shade = min(7, floor(d * 1.1) + 1)
  if found = 2
    color golds[shade]
  else if side = 0
    color lights[shade]
  else
    color shades[shade]
  end
  tall = 80 / d
  box slot * 2, 50 - tall / 2, 2.1, tall
end

to free nx, ny
  return grid[floor(ny)][floor(nx)] != 1
end

to stroll way
  nx = x + cos(a) * walk * way
  ny = y + sin(a) * walk * way
  if free(nx + sign(nx - x) * 0.2, y)
    x = nx
  end
  if free(x, ny + sign(ny - y) * 0.2)
    y = ny
  end
end

to sign v
  if v < 0
    return -1
  end
  return 1
end

maze size

every frame
  if won = 0
    if left
      a -= turning
    end
    if right
      a += turning
    end
    if up
      stroll 1
    end
    if down
      stroll -1
    end
    if floor(x) = gx and floor(y) = gy
      won = 90
      beep 880, 0.4
      if level > best
        best = level
        save "best", best
      end
    end
  end
  clear dark
  color black
  box 0, 0, 100, 50
  if won > 0
    won -= 1
    clear gold
    color white
    text "Floor " + level + " done!", 50, 45, 11
    text "Best floor " + best, 50, 60, 7
    if won = 0
      level += 1
      maze size + min(12, floor(level / 2) * 2)
    end
  else
    for s = 0 to 49
      ray a - 30 + s * 1.2, s
    end
    # little map, walls you can see on paper
    u = 24 / len(grid)
    color black
    box 74, 2, 24, 24
    color grey
    for r = 1 to len(grid)
      for c = 1 to len(grid)
        if grid[r][c] = 1
          box 74 + (c - 1) * u, 2 + (r - 1) * u, u, u
        end
      end
    end
    color yellow
    box 74 + (gx - 1) * u, 2 + (gy - 1) * u, u, u
    color red
    ball 74 + (x - 1) * u, 2 + (y - 1) * u, u * 0.6
    line 74 + (x - 1) * u, 2 + (y - 1) * u, 74 + (x - 1 + cos(a)) * u, 2 + (y - 1 + sin(a)) * u, 0.8
    color white
    text "Floor " + level, 14, 7, 6
  end
end
`;
G.miner = `# Miner: dig to the vault at 60m before your lamp goes out
lamp = 48
goldchance = 12
rocks = 20
deep = 60

best = load("best", 0)
rows = []
px = 5
py = 1
power = lamp
coins = 0
cooldown = 0
cam = 0
state = "dig"
rest = 0

# 0 empty, 1 dirt, 2 coin, 3 rock, 4 lamp oil, 5 vault
to makerow n
  row = []
  hole = random(1, 10)
  for i = 1 to 10
    k = 1
    r = random(1, 100)
    if r <= goldchance
      k = 2
    else if r <= goldchance + 4
      k = 4
    else if r <= goldchance + 5 + rocks and i != hole
      k = 3
    end
    if n >= deep
      k = 5
    end
    add row, k
  end
  add rows, row
end

to finish what
  state = what
  rest = 45
  if coins > best
    best = coins
    save "best", best
  end
end

to go dx, dy
  nx = px + dx
  ny = py + dy
  if nx < 1 or nx > 10 or ny < 1
    return
  end
  cooldown = 7
  k = rows[ny][nx]
  if k = 3
    beep 90, 0.05
    return
  end
  if k > 0
    power -= 1
    beep 180 + random(0, 40), 0.03
  end
  if k = 2
    coins += 1
    beep 900, 0.1
  end
  if k = 4
    power = min(lamp, power + 15)
    beep 500, 0.2
  end
  if k = 5
    coins += 25
    finish "won"
  end
  rows[ny][nx] = 0
  px = nx
  py = ny
  if power <= 0 and state = "dig"
    finish "out"
    beep 100, 0.4
  end
end

for n = 1 to max(3, deep) + 12
  makerow n
end
rows[1] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

every frame
  cooldown -= 1
  if state = "dig" and cooldown <= 0
    if down
      go 0, 1
    else if left
      go -1, 0
    else if right
      go 1, 0
    else if up
      go 0, -1
    end
  end
  cam += (max(0, py * 10 - 50) - cam) * 0.15

  clear black
  first = max(1, floor(cam / 10))
  for r = first to min(len(rows), first + 11)
    row = rows[r]
    top = r * 10 - cam + 2
    for i = 1 to 10
      k = row[i]
      if k > 0
        color brown
        if k = 5
          color gold
        end
        box (i - 1) * 10, top, 10, 10
        if k = 2
          color yellow
          ball i * 10 - 5, top + 5, 3
        else if k = 3
          color grey
          ball i * 10 - 5, top + 5, 4.8
        else if k = 4
          color sky
          box i * 10 - 7, top + 2, 4, 6
        end
      end
    end
  end
  mey = py * 10 - cam + 7
  color orange
  box px * 10 - 8, mey - 3, 6, 7
  color yellow
  ball px * 10 - 5, mey - 3, 2.6

  color dark
  box 0, 0, 100, 11
  color grey
  box 4, 4, 40, 4
  color yellow
  if power < 15
    color red
  end
  box 4, 4, max(0, power / max(1, lamp) * 40), 4
  color white
  text py - 1 + "m", 57, 6, 6
  text coins + " gold", 83, 6, 6

  if state != "dig"
    color red
    if state = "won"
      color teal
    end
    box 0, 32, 100, 34
    color white
    if state = "won"
      text "THE VAULT!", 50, 43, 13
    else
      text "LAMP OUT", 50, 43, 14
    end
    text coins + " gold, best " + best + ". Tap to dig again", 50, 57, 5.4
    rest -= 1
    if tap and rest < 0
      restart
    end
  end
end
`;
G.swarm = `# Swarm: your ship fires by itself. You just steer
speed = 2.2
firing = 12
drop = 0.12

best = load("best", 0)
state = "ready"
x = 50
wave = 0
score = 0
hearts = 3
ticks = 0
rest = 0
hurt = 0
bugx = []
bugy = []
bugs = []
shotx = []
shoty = []
starx = []
stary = []
for i = 1 to 30
  add starx, random(0, 100)
  add stary, random(0, 100)
end

to nextwave
  wave += 1
  many = min(18, 4 + wave * 2)
  for i = 0 to many - 1
    add bugx, 14 + i % 6 * 14.5
    add bugy, 0 - floor(i / 6) * 13 - 8
    add bugs, random(0, 359)
  end
end

to newgame
  bugx = []
  bugy = []
  bugs = []
  shotx = []
  shoty = []
  wave = 0
  score = 0
  hearts = 3
  x = 50
  state = "play"
end

to kill i
  remove bugx, i
  remove bugy, i
  remove bugs, i
end

to ouch
  hearts -= 1
  hurt = 25
  buzz 0.15
  beep 110, 0.3
  if hearts <= 0
    state = "done"
    rest = 40
    if score > best
      best = score
      save "best", best
    end
  end
end

to play
  ticks += 1
  if left
    x -= speed
  end
  if right
    x += speed
  end
  if touch
    x += max(0 - speed, min(speed, touchx - x))
  end
  x = max(6, min(94, x))
  if ticks % max(3, round(firing)) = 0
    add shotx, x
    add shoty, 82
  end
  for i = len(shotx) to 1 step -1
    shoty[i] -= 2.6
    gone = shoty[i] < 0
    for j = len(bugx) to 1 step -1
      if not gone and distance(shotx[i], shoty[i], wherex(j), bugy[j]) < 5.5
        kill j
        score += 1
        gone = true
        beep 600 + random(0, 200), 0.04
      end
    end
    if gone
      remove shotx, i
      remove shoty, i
    end
  end
  for j = len(bugx) to 1 step -1
    bugy[j] += drop + wave * 0.012
    if bugy[j] > 90 or distance(x, 87, wherex(j), bugy[j]) < 8
      kill j
      ouch
    end
  end
  if len(bugx) = 0 and state = "play"
    nextwave
  end
end

to wherex j
  return bugx[j] + sin(bugs[1] + ticks * 2 + bugy[j] * 3) * 7
end

every frame
  if state = "play"
    play
  end
  clear black
  color grey
  for i = 1 to 30
    ball starx[i], (stary[i] + ticks * 0.3) % 100, 0.4
  end
  color yellow
  for i = 1 to len(shotx)
    box shotx[i] - 0.6, shoty[i], 1.2, 4
  end
  for j = 1 to len(bugx)
    color lime
    ball wherex(j), bugy[j], 4
    line wherex(j) - 5, bugy[j] - 3, wherex(j) + 5, bugy[j] - 3, 1.2
    color black
    ball wherex(j) - 1.6, bugy[j], 1
    ball wherex(j) + 1.6, bugy[j], 1
  end
  color sky
  if hurt > 0
    hurt -= 1
    color red
  end
  box x - 1.5, 81, 3, 6
  box x - 6, 87, 12, 4
  color white
  box x - 1, 85, 2, 3
  if state = "play"
    text score, 50, 7, 9
    text "Wave " + wave, 84, 7, 5
    color pink
    for i = 1 to hearts
      ball 2 + i * 6, 7, 2
    end
  else
    color purple
    box 0, 30, 100, 36
    color white
    if state = "ready"
      text "SWARM", 50, 42, 17
      text "Tap, then slide to steer", 50, 57, 6
    else
      text score, 50, 42, 17
      text "Best " + best + ". Tap to try again", 50, 57, 6
    end
    rest -= 1
    if tap and rest < 0
      newgame
    end
  end
end
`;
G.climb = `# Climb: you bounce by yourself. Steer to the next step
jump = 2.5
pull = 0.075
speed = 1.7

best = load("best", 0)
state = "ready"
x = 50
y = 80
vy = 0
high = 0
rest = 0
face = 1
stepx = []
stepy = []
kinds = []

to place i, atheight
  stepx[i] = random(10, 90)
  stepy[i] = atheight
  kinds[i] = 0
  if random(1, 100) < min(45, high / 12)
    kinds[i] = 1
  end
  if random(1, 12) = 1
    kinds[i] = 2
  end
end

to newclimb
  stepx = [50, 0, 0, 0, 0, 0, 0]
  stepy = [92, 0, 0, 0, 0, 0, 0]
  kinds = [0, 0, 0, 0, 0, 0, 0]
  high = 0
  for i = 2 to 7
    place i, 92 - (i - 1) * 16
  end
  x = 50
  y = 80
  vy = 0 - jump
end

to fall
  state = "done"
  rest = 35
  beep 110, 0.4
  if floor(high / 10) > best
    best = floor(high / 10)
    save "best", best
  end
end

to move
  if left
    x -= speed
    face = -1
  end
  if right
    x += speed
    face = 1
  end
  x = x % 100
  before = y
  vy += pull
  y += vy
  for i = 1 to 7
    if kinds[i] = 1
      stepx[i] += sin(time * 120 + i * 50) * 0.5
    end
    if vy > 0 and before + 5 <= stepy[i] and y + 5 >= stepy[i] and abs(x - stepx[i]) < 11
      vy = 0 - jump
      beep 400, 0.05
      if kinds[i] = 2
        vy = 0 - jump * 1.6
        beep 800, 0.15
      end
    end
  end
  if y < 42
    up1 = 42 - y
    y = 42
    high += up1
    for i = 1 to 7
      stepy[i] += up1
      if stepy[i] > 104
        place i, stepy[i] - 112
      end
    end
  end
  if y > 108
    fall
  end
end

newclimb

every frame
  if state = "climb"
    move
  end
  clear teal
  color white
  for i = 0 to 4
    ball i * 27 % 100, (i * 31 + high * 0.3) % 120 - 10, 4
    ball i * 27 % 100 + 5, (i * 31 + high * 0.3) % 120 - 9, 3
  end
  for i = 1 to 7
    color brown
    if kinds[i] = 1
      color navy
    end
    if kinds[i] = 2
      color pink
    end
    box stepx[i] - 9, stepy[i], 18, 3
  end
  color yellow
  ball x, y, 5
  color black
  ball x + face * 1.5 - 1.5, y - 1, 0.9
  ball x + face * 1.5 + 1.5, y - 1, 0.9
  color white
  if state = "climb"
    text floor(high / 10) + "m", 50, 8, 10
  else
    color navy
    box 0, 28, 100, 36
    color white
    if state = "ready"
      text "CLIMB", 50, 40, 18
      text "Tap, then go left and right", 50, 55, 6
    else
      text floor(high / 10) + "m", 50, 40, 18
      text "Best " + best + "m. Tap to climb again", 50, 55, 5.6
    end
    rest -= 1
    if tap and rest < 0
      newclimb
      state = "climb"
    end
  end
end
`;
G.cave = `# Cave: hold the screen to fly up, let go to fall
speed = 0.9
lift = 0.08
gap = 52

best = load("best", 0)
state = "ready"
y = 50
vy = 0
far = 0
shiftx = 0
mid = 50
rest = 0
tops = []
sparkx = 70
sparky = 50
extra = 0

to newcave
  tops = []
  for i = 1 to 27
    add tops, 50 - gap / 2
  end
  mid = 50
  y = 50
  vy = 0
  far = 0
  shiftx = 0
  extra = 0
  sparkx = 90
end

to space
  return max(26, gap - far / 90)
end

to crash
  state = "done"
  rest = 35
  beep 100, 0.4
  buzz 0.2
  if score() > best
    best = score()
    save "best", best
  end
end

to score
  return floor(far / 10) + extra
end

to fly
  if touch
    vy -= lift
  else
    vy += lift
  end
  vy = max(-1.6, min(1.6, vy))
  y += vy
  far += speed
  shiftx += speed
  sparkx -= speed
  if shiftx >= 4
    shiftx -= 4
    remove tops, 1
    mid += random(-3.2, 3.2)
    mid = max(space() / 2 + 6, min(94 - space() / 2, mid))
    add tops, mid - space() / 2
  end
  if sparkx < -5
    sparkx = 104
    sparky = mid + random(-8.0, 8.5)
  end
  if distance(24, y, sparkx, sparky) < 7
    extra += 5
    sparkx = -4
    beep 900, 0.08
  end
  for i = 6 to 7
    if y - 2.5 < tops[i] or y + 2.5 > tops[i] + space()
      crash
      break
    end
  end
end

newcave

every frame
  if state = "fly"
    fly
  end
  clear orange
  color brown
  for i = 1 to 27
    box (i - 1) * 4 - shiftx, 0, 4.3, tops[i]
    box (i - 1) * 4 - shiftx, tops[i] + space(), 4.3, 100
  end
  color yellow
  ball sparkx, sparky, 3
  color white
  ball sparkx - 0.8, sparky - 0.8, 1
  if touch and state = "fly"
    color yellow
    ball 17 - random(0, 3), y + 1, 2
  end
  color navy
  line 19, y, 27, y, 5
  color white
  ball 27, y - 0.5, 1.5
  if state = "fly"
    text score(), 50, 9, 11
  else
    color navy
    box 0, 30, 100, 34
    color white
    if state = "ready"
      text "CAVE", 50, 42, 18
      text "Hold to fly up, let go to fall", 50, 56, 5.5
    else
      text score(), 50, 42, 18
      text "Best " + best + ". Tap to fly again", 50, 56, 6
    end
    rest -= 1
    if tap and rest < 0
      newcave
      vy = -1.3
      state = "fly"
    end
  end
end
`;
G.bricks = `# Bricks: slide the bat and clear the wall
speed = 1.1
batsize = 22

best = load("best", 0)
paints = [red, orange, yellow, lime, sky]
batx = 50
x = 50
y = 80
dx = 0.6
dy = -0.8
lives = 3
level = 1
score = 0
stuck = true
wall = []
kept = 0
over = false

to build
  wall = []
  for i = 1 to 35
    add wall, true
  end
  kept = 35
  stuck = true
end

to aim
  # the further from the middle of the bat, the flatter the bounce
  lean = max(-65, min(65, (x - batx) / max(3, batsize / 2) * 55))
  dx = sin(lean)
  dy = 0 - cos(lean)
end

to move
  pace = speed + level * 0.12
  x += dx * pace
  y += dy * pace
  if x < 2 or x > 98
    dx = 0 - dx
    x = max(2, min(98, x))
  end
  if y < 2
    dy = abs(dy)
  end
  if dy > 0 and y > 88 and y < 92 and abs(x - batx) < batsize / 2 + 2
    aim
    beep 330, 0.04
  end
  if y > 102
    lives -= 1
    stuck = true
    buzz 0.15
    beep 120, 0.3
    if lives = 0
      over = true
      if score > best
        best = score
        save "best", best
      end
    end
  end
  r = floor((y - 14) / 7) + 1
  c = floor(x / 14.3) + 1
  if r >= 1 and r <= 5 and c >= 1 and c <= 7
    i = (r - 1) * 7 + c
    if wall[i]
      wall[i] = false
      kept -= 1
      score += (6 - r) * level
      beep 500 + r * 60, 0.05
      iny = (y - 14) % 7
      if iny < 1.6 or iny > 5.4
        dy = 0 - dy
      else
        dx = 0 - dx
      end
      if kept = 0
        level += 1
        build
      end
    end
  end
end

build

every frame
  if touch
    batx = touchx
  end
  if left
    batx -= 2.4
  end
  if right
    batx += 2.4
  end
  batx = max(batsize / 2, min(100 - batsize / 2, batx))
  if stuck
    x = batx
    y = 87
    if tap and not over
      stuck = false
      dx = 0.35
      dy = -0.94
    end
  else
    move
  end

  clear navy
  for r = 1 to 5
    color paints[r]
    for c = 1 to 7
      if wall[(r - 1) * 7 + c]
        box (c - 1) * 14.3 + 0.5, 14 + (r - 1) * 7, 13.3, 6
      end
    end
  end
  color white
  box batx - batsize / 2, 90, batsize, 3
  ball x, y, 2
  text score, 50, 7, 8
  color pink
  for i = 1 to lives
    ball 4 + i * 6, 7, 2
  end
  color white
  if over
    text "Game over. Best " + best, 50, 62, 7
    text "Tap to play again", 50, 72, 6
    if tap
      restart
    end
  else if stuck
    text "Tap to launch", 50, 65, 7
  end
end
`;
G.echo = `# Echo: watch the colours, then tap them in the same order
pause = 0.35
quicker = 0.02

best = load("best", 0)
paints = [red, yellow, lime, sky]
notes = [262, 330, 392, 523]
order = []

to pads lit
  clear black
  for i = 1 to 4
    color paints[i]
    px = (i - 1) % 2 * 48 + 3
    py = floor((i - 1) / 2) * 48 + 3
    box px, py, 46, 46
    if i = lit
      color white
      box px + 4, py + 4, 38, 38
    end
  end
  color black
  ball 50, 50, 14
  color white
  text len(order), 50, 50, 13
end

to flash n, secs
  pads n
  beep notes[n], secs
  wait secs
  pads 0
  wait 0.08
end

to press
  while not tap
    frame
  end
  c = 1
  if touchx > 50
    c = 2
  end
  if touchy > 50
    c += 2
  end
  frame
  return c
end

pads 0
color white
text "Tap to start", 50, 72, 7
start = press()

every frame
  wait 0.5
  add order, random(1, 4)
  for i = 1 to len(order)
    flash order[i], max(0.12, pause - len(order) * quicker)
  end
  for i = 1 to len(order)
    guess = press()
    if guess != order[i]
      best = max(best, len(order) - 1)
      save "best", best
      beep 100, 0.6
      clear red
      color white
      text "It was this one", 50, 20, 8
      color paints[order[i]]
      box 35, 32, 30, 30
      color white
      text "You got " + (len(order) - 1) + ". Best " + best, 50, 80, 7
      wait 2
      restart
    end
    flash guess, 0.12
  end
end
`;
G.sparks = `# Sparks: touch the sky. Slide the numbers and see what changes
gravity = 0.04
burst = 14
power = 1.8
fade = 0.012

paints = [red, orange, yellow, lime, sky, pink, white]
x = []
y = []
vx = []
vy = []
life = []
hue = []
ticks = 0

to spark px, py, many
  h = random(1, 7)
  for i = 1 to many
    ang = random(0, 359)
    p = random(0.2, power + 0.01)
    add x, px
    add y, py
    add vx, cos(ang) * p
    add vy, sin(ang) * p
    add life, 1
    add hue, h
  end
end

to move
  for i = len(x) to 1 step -1
    vy[i] += gravity
    x[i] += vx[i]
    y[i] += vy[i]
    life[i] -= fade
    if y[i] > 98
      y[i] = 98
      vy[i] = 0 - vy[i] * 0.5
    end
    if life[i] <= 0
      remove x, i
      remove y, i
      remove vx, i
      remove vy, i
      remove life, i
      remove hue, i
    end
  end
end

every frame
  ticks += 1
  if tap
    spark touchx, touchy, burst * 2
    beep random(200, 900), 0.1
  else if touch and ticks % 3 = 0 and len(x) < 400
    spark touchx, touchy, max(1, round(burst / 4))
  end
  if ticks % 90 = 1 and not touch and len(x) < 400
    spark random(20, 80), random(20, 50), burst * 2
  end
  move
  clear navy
  for i = 1 to len(x)
    color paints[hue[i]]
    ball x[i], y[i], 0.4 + life[i] * 1.4
  end
end
`;
// for the shelf: one line about it, and how it is played for a moment to take its picture
root.DrexShelf = {
  drift: ['Slide through the corners', { frames: 62, hold: 'right', from: 34 }], shift: ['Drag race, tap to change gear', { frames: 330 }], halls: ['A 3D maze, find the gold door', { frames: 26, hold: 'up', seed: 101 }],
  traffic: ['Cut through the cars', { frames: 48 }], miner: ['Dig to the vault', { frames: 90, hold: 'down' }], swarm: ['Shoot down the waves', { frames: 170 }],
  climb: ['Bounce as high as you can', { frames: 90 }], cave: ['Hold to fly, don\'t touch', { frames: 36 }], bricks: ['Break the wall', { frames: 100 }],
  vault: ['Stop the needle on the gold', { frames: 40 }], worm: ['Eat and grow', { frames: 20 }], echo: ['Remember the colours', { frames: 40 }],
  sparks: ['Fireworks to play with', { frames: 26 }], paint: ['Draw with your finger', { frames: 90, draw: 1 }], quiz: ['Five quick sums', { frames: 6 }],
};
if (typeof module !== 'undefined' && module.exports) module.exports = G; else root.DrexGames = G;
})(typeof window !== 'undefined' ? window : globalThis);
