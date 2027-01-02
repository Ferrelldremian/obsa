// Blueprints: how the parts work and how they work together, each in two levels. Shown by main.js on the pages Parts, How and Wiring.
// Every number about a gadget comes from its own program in code/*.py: change both together. tools/blueprints/explain_test.mjs checks that nothing is missing.

// PART: what it does for the gadget (sense, brain, act, power or body), a short name, and "a bit more" (the simple text is in data.js)
export const PART = {
  s3: ["brain", "ESP32-S3", "Two processors at 240 MHz share the work. Its pins speak 3.3 V and give only a little current, enough for a signal but not for a motor or a bright light."],
  esp: ["brain", "ESP32", "Two processors at up to 240 MHz and about half a megabyte of memory. Every pin is either listening (is there 3.3 V or not?) or talking. Pins 34 to 39 can only listen."],
  pico: ["brain", "Pico", "Two processors at 133 MHz and 264 KB of memory. VBUS is the 5 V straight from USB, VSYS is where a battery goes in, and 3V3 is the clean 3.3 V it makes for small parts."],
  pi: ["brain", "Pi Zero", "Four processors at 1 GHz and 512 MB of memory. It runs many programs at once. An ESP32 runs only yours, but starts in a second."],
  sd: ["brain", "microSD card", "It remembers without power, in tiny cells that hold an electric charge. Pulling the plug while it's writing can damage what's on it, so shut the Pi down first."],
  oled: ["act", "Screen", "A chip behind the glass remembers all 8,192 dots in 1 KB and keeps them lit by itself. The brain only sends a new picture when something changes."],
  nfc: ["sense", "Tag reader", "Its flat coil makes a field that swings 13.56 million times a second. The tag's own coil turns that into power, and the tag answers by loading the field in a pattern the reader can feel."],
  irrx: ["sense", "Infrared receiver", "A filter inside lets only light through that blinks about 38,000 times a second, so sun and lamps don't count. Its output is 3.3 V when it's quiet and drops to 0 V when it sees a flash."],
  irtx: ["act", "Infrared LED", "Under 3 mA from the pin open the transistor, and then about 75 mA flow through the LED. The 1 k resistor protects the pin, the 47 ohm one protects the LED."],
  btn: ["sense", "Buttons", "A weak resistor inside the board holds the pin at 3.3 V. Pressing pulls it to 0 V, so 0 means pressed. The metal bounces for a few thousandths of a second, so the code waits a moment before it believes it."],
  lipo: ["power", "Battery", "1000 mAh means 100 mA for ten hours. Lifted to 5 V it's more like six, because that costs energy. It goes from 4.2 V when full to about 3 V when empty. The protection board cuts it off before it's too empty."],
  boost: ["power", "Charger", "It switches a small coil on and off very fast. Each time the coil lets go, it pushes the voltage up. You get 5 V out, but it takes more current from the battery than it gives."],
  sw: ["power", "Switch", "It breaks the plus line. Put it after the charger, so that the battery can still charge while the gadget is off."],
  box: ["body", "Case", "Plastic, wood and cardboard let radio and magnetic fields through, metal doesn't. So never use a metal box for anything with Wi-Fi, Bluetooth or tags."],
  servo: ["act", "Servo", "50 times a second it gets a pulse. How long the pulse is says the angle: 0.6 ms is one end, 2.4 ms the other. A small knob inside tells it where it is, and it turns until both agree."],
  mg: ["act", "Strong servo", "It can hold about 2 kg right at 1 cm from its axle, but only 200 g at 10 cm. Twice as long an arm means half the strength."],
  sonar: ["sense", "Distance sensor", "It sends a few waves at 40,000 a second and then holds its ECHO pin high until they come back. Time divided by 58 (in millionths of a second) is the distance in cm. Soft things like curtains swallow the sound."],
  keys: ["sense", "Key switches", "A spring pushes a plastic stem up. Press it, and the stem lets two thin metal leaves touch. That happens halfway down, so you don't need to hit the bottom."],
  caps: ["body", "Keycaps", "Most switches have a stem shaped like a plus, the kind called MX. Buy caps that say MX and they all fit."],
  aaa: ["power", "Batteries", "In a row, the volts add up and the mAh stay the same. Empty ones sink to about 1 V each, so 4.5 V slowly becomes 3 V."],
  diode: ["power", "Diode", "It costs about 0.3 V, which turns into a little warmth. This kind, a Schottky diode, loses less than half of what a normal one does."],
  buzz: ["act", "Buzzer", "The code switches its pin on and off. 440 times a second is the note A. How long each on lasts sets how loud it is."],
  tt: ["act", "Gear motors", "The motor itself spins thousands of times a minute but is weak. Gears, mostly 48 to 1, make it 48 times slower and nearly 48 times stronger. Swap plus and minus and it turns the other way."],
  drv: ["act", "Motor driver", "Four switches round each motor, called an H-bridge. Close two corners and it runs forwards, close the other two and it runs backwards. Switching on and off very fast sets the speed."],
  ball: ["body", "Ball caster", "Three points always touch the floor, four don't. That's why a stool with three legs never wobbles."],
  capa: ["power", "Capacitor", "Two metal foils with a thin layer between them hold a charge. It gives it back within thousandths of a second, much faster than a battery can. 16 V is the most it can take."],
  plate: ["body", "Base plate", "Put heavy things like batteries low and in the middle, unless a step says something else. Then it doesn't tip."],
  pot: ["sense", "Knobs", "A slider runs along a strip with 10,000 ohm of resistance and splits the 3.3 V. In the middle you get half, 1.65 V. The brain turns that voltage into a number."],
  psu: ["power", "Power supply", "3 A is the most it can give, not what it pushes. Parts take only what they need, so too many amps never hurt. Too many volts do."],
  arms: ["body", "Arm pieces", "Strength needed is weight times distance. So every gram at the claw counts far more than a gram at the shoulder."],
  led: ["act", "LED strip", "Each light needs 24 bits: 8 for green, 8 for red, 8 for blue. The first light keeps the first 24 and passes the rest on. One light at full white takes up to 60 mA."],
  mat: ["act", "LED matrix", "The chip lights only one row at a time, but jumps through all eight hundreds of times a second. Your eye puts them together. It needs 16 wires for 64 dots instead of 64."],
  sheet: ["act", "Clear sheet", "Each surface mirrors about 4 or 5 percent of the light, and the sheet has two surfaces. That's enough in the dark. Light leaves a mirror at the same angle as it came."],
  phone: ["act", "Phone", "On an OLED phone, black dots are really off. So nothing is mirrored around the drawing, and only the drawing seems to float."],
  lora: ["act", "Radio", "It doesn't send a beep but a tone that slides up, called a chirp. A chirp can still be found when it's weaker than the noise around it. The price is speed: a long message takes about a second."],
  mpu: ["sense", "Motion sensor", "Inside sit silicon weights thinner than a hair, on tiny springs. When you move it, they lag behind, and the chip measures that. It gives six numbers: push and turn, each in three directions."],
  key: ["sense", "Your tag", "A coil, a chip, no battery. The chip wakes up when the reader's field is strong enough, and says its number, 4 or 7 bytes long."],
  pi4: ["brain", "Raspberry Pi", "Four processors and 4 GB of memory. It gets warm when it works hard, and slows itself down at about 80 degrees. Air, a heat sink or a small fan keeps it fast."],
  lcd: ["act", "HDMI screen", "HDMI sends a whole new picture about 60 times a second. Touch goes a second way, through the USB cable, like a mouse would."],
  kbd: ["sense", "Keyboard", "A small chip inside checks rows and columns of keys many times a second. Then it tells the computer over USB which one is down."],
  bank: ["power", "Power bank", "5 V times 3 A is 15 W. The mAh on the label count at the 3.7 V of the cells inside. At 5 V you get about two thirds of that."],
  wled: ["act", "White LED", "The pin opens the transistor with under 3 mA, and about 40 mA flow through the LED. It switches on and off in less than a thousandth of a second, so it can send messages."],
  photo: ["sense", "Light eye", "More light lets more current through. That current runs through the 10 k resistor and makes a voltage there, and the brain can measure a voltage."],
  tube: ["body", "Tube or stick", "Long and stiff is good: the sensor must move exactly like your hand, without wobbling."],
  glas: ["body", "Glasses frame", "Weight on one side makes them slip. Put the battery behind the other ear to balance it."],
  us40: ["act", "Ultrasonic speakers", "Each has one note where it swings by itself, like a wine glass. That's close to 40,000 a second. Just beside that note it gets much weaker."],
  bat9: ["power", "9 V battery", "Six small 1.5 V cells in a row. High voltage but little energy, so it's empty after an hour or two of hard work."],
  foam: ["body", "Foam balls", "They are almost only air, so very little force can carry them. Anything heavier needs many more speakers."],
  coil: ["sense", "Coil", "The voltage grows with the number of turns and with how fast the field changes. A magnet that stays still makes nothing at all."],
  amp: ["brain", "Amplifier", "A tiny voltage at the input steers a much bigger current from the batteries. It adds no information, it only makes it bigger, and that includes the noise."],
  spk: ["act", "Speaker", "A coil sits in a magnet and is glued to paper. Current pushes it out or pulls it in, and the paper moves the air. It's your pick-up coil, used the other way round."],
  aa4: ["power", "Batteries", "Four times 1.5 V. Batteries give a perfectly steady voltage. A wall charger has a hum that the amplifier would make loud."],
  croc: ["sense", "Clips and wires", "The wire is part of the sensor. A long one feels more, but also catches more noise, so keep them short and apart."],
  plant: ["sense", "Plants", "Salty water carries electricity, so leaf, stem and soil act like one piece of metal. Your body does the same, and makes that piece bigger when you touch it."],
  cam8: ["sense", "Heat camera", "Each dot warms up a little from the heat that shines on it, and a chip measures that in steps of a quarter degree. A new picture comes ten times a second."],
  mat8: ["act", "LED square", "64 lights times 24 bits are 1,536 bits for one picture, sent in about 2 thousandths of a second. All at full white would need nearly 4 A, so the code keeps them dim."],
  rtc: ["sense", "Clock", "A crystal inside swings 32,768 times a second, and the chip counts. Crystals run differently when it's hot, so this one measures its own heat and corrects itself."],
  step: ["act", "Step motors", "Four coils get switched on one after the other, and the magnet inside follows. It never reports where it is. The code knows, because it counted every step."],
  sharp: ["sense", "Light sensor", "It measures an angle, not a time. Near things put the dot on one side of its eye, far things on the other. Near gives about 2.7 V, far about 0.3 V, and the code turns that into mm."],
  rod: ["body", "Threaded rod", "One turn of the motor is 2,048 steps and lifts 1.25 mm. So 2 mm higher means 3,277 steps."],
  legs: ["body", "Spider legs", "Long legs take bigger steps but need more strength. All four must be the same, or it walks in a circle."],
  aanm: ["power", "Rechargeable batteries", "Each gives 1.2 V, so four make 4.8 V. Inside they resist the current less than normal ones, so the voltage doesn't sink as much when all motors pull at once."],
  storm: ["sense", "Lightning sensor", "A small coil is tuned to 500,000 swings a second, where lightning is loud. The chip compares the shape of each crackle with the shape of real flashes. It sorts distances into steps, from above you to 40 km."],
  gps: ["sense", "GPS", "It only listens, it never sends. Radio travels 30 cm in a billionth of a second, so the satellites carry atomic clocks. Three circles would give the place, and the fourth satellite corrects the module's own cheap clock."],
  dopp: ["sense", "Radar", "It sends 24 billion waves a second with very little power. Echo and wave together make a slow beat, like two guitar strings that are almost in tune. That beat is the pin called IF."],
  r10k: ["body", "Resistors", "The amplifier's signal swings above and below zero. Two resistors pull the pin to 1.65 V, the middle. The third makes the swing three times smaller, so it never leaves 0 to 3.3 V."],
  ldr: ["sense", "Four eyes", "In the dark they let almost nothing through, in the sun a lot. With the 10 k resistor each makes a voltage that goes up with the light. They need about a tenth of a second to react, which is fine for a flower."],
  petal: ["body", "Flower", "The cross between the eyes matters more than the petals. Higher walls make a longer shadow, so the flower aims better but loses a weak light sooner."],
  therm: ["act", "Printer", "8 dots to the millimetre, 48 mm wide. Each black dot is a heater that's on for about a thousandth of a second. The paper has a layer that turns black at about 80 degrees. That's why receipts go dark in a hot car."],
  spool: ["act", "Threads", "One turn of a spool lets out as much line as it's round, about 40 mm. So one step of the motor is 0.02 mm. Wind the line in one layer, because a second layer makes the spool thicker."],
  pen: ["act", "Pen", "It hangs straight down by its own weight, so the two threads are always tight. If it swings, it's too light or the motors are too fast."],
  usb: ["power", "USB cable", "Four wires: plus, minus and two for data. Charging cables leave the two data wires out, and then your computer never sees the board."],
};
export const KIND = { sense: "It feels", brain: "It thinks", act: "It does", power: "Power", body: "Body" };

// FLOW: how the parts work together, in the order things happen: [parts, very simple, a bit advanced]
export const FLOW = {
  pocket: [
    [["btn"], "You press a button, and the brain knows which one.", "Each button has its own pin. The brain looks at all four about a hundred times a second and waits until you let go, so one press counts once."],
    [["irrx"], "The receiver sees your TV remote blink and tells the brain how long each flash was.", "The brain writes down up to 300 times in millionths of a second, first light, then dark. That list is the whole secret of a remote button, and it's saved in remote.json."],
    [["irtx"], "The LED plays the same flashes again, and your TV thinks it's the remote.", "A part of the chip called RMT does the blinking: 38,000 times a second, on for a third of the time. So the timing stays exact, whatever the program is doing."],
    [["nfc"], "The reader wakes up a tag and gets its number.", "It talks over the same two wires as the screen. That works because each has an address: the reader answers to 0x24, the screen to 0x3C."],
    [["s3"], "The brain decides what all of this means. It also looks for Wi-Fi and makes up passwords, without any extra part.", "The Wi-Fi radio is inside the board. For passwords it uses random bytes, and throws away those that would make some letters come up more often."],
    [["oled"], "The screen shows you the menu and the answer.", "The brain first draws the whole picture in its own memory and then sends it in one go, so it doesn't flicker."]],
  heat: [
    [["cam8"], "The camera measures how warm it is in 64 directions.", "It sends 128 bytes, two for each dot. Four steps of the number make one degree."],
    [["pico"], "The brain finds the coldest and the hottest dot and gives every dot a colour in between.", "Cold and hot follow slowly, a fifth of the way each time, so the colours don't jump. The range is never smaller than 5 degrees, or a plain wall would sparkle."],
    [["mat8"], "64 lights show the 64 dots, each in the right place.", "TURN and MIRROR only change which light belongs to which dot. The measuring stays the same."],
    [["btn"], "Hold the button, and the picture stands still.", "The program simply skips everything while the pin is 0. The lights remember their last colour by themselves."]],
  plotter: [
    [["esp"], "The brain makes its own little Wi-Fi. You draw on its page, and your lines come to it as points.", "A line becomes a list of points from 0 to 1000. The page leaves out points that are too close together, so a whole drawing stays under 20 KB."],
    [["step"], "For every millimetre, the brain works out both thread lengths, and the motors turn.", "Pythagoras: length = square root of (sideways² + down²), once for each side. The motor with less to do skips steps, so both arrive at the same moment."],
    [["spool", "pen"], "Two threads get longer and shorter, and the pen goes where they meet.", "Two lengths fit only one point below the spools. That's the same idea GPS uses, only with threads instead of radio."],
    [["servo"], "The servo lifts the pen off between two lines.", "It pushes a small foot against the board. 250 thousandths of a second later the pen is off, and only then the motors go on."]],
  lightning: [
    [["storm"], "Far away, lightning strikes. The sensor hears its crackle before you hear any thunder.", "Radio is there almost at once. Thunder needs about three seconds for each kilometre, and you can't hear it from more than about 15 km."],
    [["esp"], "The sensor pulls on a wire, and the brain asks: what was that?", "The answer is a number: 8 is lightning, 4 is a lamp or a motor, 1 means too much noise all the time. Then the brain turns down how sensitive the sensor is."],
    [["oled"], "The screen shows how far it was, and one line for each flash in the last 30 minutes.", "The last three distances are compared with the three before. If they shrink by more than 2 km, the storm is coming closer."],
    [["buzz"], "The buzzer beeps once. Three times means: 10 km or nearer.", "At 10 km, the next flash can already hit where you are. That's why lifeguards close pools long before the rain."]],
  treasure: [
    [["btn"], "You press the button on the lid: is it here?", "The button inside does the opposite. Hold it for two seconds while the box is open, and this place becomes the secret one."],
    [["gps"], "The GPS listens to the satellites and says where the box is.", "Once a second it sends lines of text. The brain picks the one called GGA, checks its sum, and only believes it with five satellites or more."],
    [["esp"], "The brain works out how far that is from the secret place.", "Both places are kept in millionths of a degree, about 11 cm each. The formula is called haversine, and it follows the round Earth."],
    [["oled"], "Too far? The screen says how many metres are missing. That was one hint.", "It doesn't say the direction. Three hints from three different spots make three circles on a map, and they meet at the treasure."],
    [["servo"], "Close enough? The servo pulls the bolt back, and the box opens.", "30 metres is close enough, because GPS itself is often 5 to 10 m wrong. Afterwards the brain forgets the place, and you can hide it again."]],
  speed: [
    [["dopp"], "The radar sends a wave and catches its echo. Something moves? Then out comes a tone.", "At 20 km/h the echo is 894 swings a second higher than the wave, out of 24 billion. Mixing the two leaves just that difference, and that's a tone you could hear."],
    [["amp", "r10k"], "The amplifier makes the tone about 200 times bigger. The resistors move it to where the brain can measure it.", "The pin understands 0 to 3.3 V only. So the tone swings round 1.65 V instead of round zero."],
    [["pico"], "The brain listens for a moment and finds out which tone it is.", "It takes 256 looks, 10,000 a second. A Fourier transform then sorts them into 128 tones. One must be 25 times stronger than the rest, or the brain doesn't believe it."],
    [["oled"], "The screen shows the speed, and keeps the best one.", "Tone divided by 44.7 is km/h. Of one throw it keeps the fastest moment, because the ball only gets slower."],
    [["btn"], "The button starts a new round.", "It sets both numbers back to zero."]],
  sunflower: [
    [["ldr"], "Four eyes look at the light. The cross between them throws a shadow on some.", "The brain reads each eye eight times and takes the middle, because one look is never exact."],
    [["esp"], "The brain asks: is it brighter left or right, up or down?", "It takes the difference and divides it by all the light together. So it works the same in the sun and under a lamp. Under 4 percent it does nothing, or the flower would tremble."],
    [["servo"], "Two servos turn and tilt the head a little that way. Then it looks again.", "At most 2 degrees at a time, about 30 times a second. Look, move, look again is called feedback, and nearly every robot does it."]],
  printer: [
    [["esp"], "Somebody at home opens the page, writes or draws, and sends it.", "The board is a small web server in your Wi-Fi. A drawing arrives as 12,288 bytes: 384 by 256 dots, 8 dots in each byte."],
    [["btn"], "Or you press the button, and the brain digs a maze.", "552 rooms. The mole goes to any room it hasn't seen. When it's stuck, it walks back. So there's exactly one way between any two rooms, and never a circle."],
    [["therm"], "The printer heats tiny dots on the paper, line after line.", "9,600 bits a second go over one wire, so a row of dots takes a twentieth of a second. The brain waits after each row, or the printer would lose some."]],
  planes: [
    [["esp"], "Over your Wi-Fi, the brain asks a website which planes are near you.", "It sends your place and a distance to api.adsb.lol and reads the answer in bites of 512 bytes, because a long list may not fit in its memory."],
    [["btn"], "The button zooms in and out.", "20, 50 or 100 km. It also wakes the radar up: 15 minutes after the last press it asks only every five minutes, not every 30 seconds."],
    [["oled"], "The screen draws every plane as a dot around you.", "Distance and direction become left-right and up-down with sine and cosine. Between two answers, each dot flies on with the speed and direction the plane last had."],
    [["buzz"], "The buzzer beeps when one comes close. Look up!", "Closer than 6 km, and only once for each plane. The brain keeps a list of the ones it has told you about."]],
  spider: [
    [["esp"], "The brain makes its own little Wi-Fi. Your phone joins it and becomes the remote.", "The board is a tiny web server. Hold Go, and the page sends the word \"go\" every 0.4 seconds. If nothing comes for 1.2 seconds, the spider stops."],
    [["servo"], "Eight servos move the legs: four swing them, four lift them.", "The brain works out all eight angles again and again. Each leg is a quarter of a round behind the next: one quarter of the time in the air, three quarters on the floor, pushing."],
    [["legs"], "The legs turn that into steps. Three feet always stay on the floor.", "As long as the weight is over the triangle between the three feet, it can't fall. The order is front left, back left, front right, back right."]],
  trap: [
    [["esp"], "The brain joins your Wi-Fi and opens four fake doors. Then it waits.", "The doors are ports 21, 23, 80 and 554: files, login, web page and camera. It says hello like an old camera would, but there's no way in behind it."],
    [["buzz"], "Somebody knocks, and the alarm goes off.", "It rings for 6 seconds. Three or more doors in 20 seconds from the same address means somebody is scanning, and the screen says so."],
    [["oled"], "The screen shows who it was and which door they tried.", "The address is the one your router gave that gadget. What they typed gets cleaned first, so nobody can put nonsense into your list."],
    [["btn"], "The button makes it quiet again.", "Only the sound stops. Every knock stays in trap.csv, up to 500, so that nobody can fill up the memory on purpose."]],
  station: [
    [["esp"], "Over your Wi-Fi, the brain asks where the space station is right now.", "It gets latitude, longitude and height. It turns both places into points in 3D, draws a line from you to the station, and splits it into north, east and up."],
    [["servo", "capa"], "Two servos turn the arrow there. The capacitor helps when both start at once.", "A servo turns only half a circle. For the west side the arrow leans over backwards instead. It moves 1.5 degrees at most each time, 20 times a second, so it looks smooth."],
    [["arms"], "The arrow shows you the direction, also when the station is under your feet.", "Below the horizon, the arrow lies flat and only shows the compass direction."],
    [["oled"], "The screen tells you the rest in words.", "It's the best help while building: if the numbers are right and the arrow is wrong, the mistake is in the servos, not in the maths."],
    [["buzz"], "Three notes mean: it just came up.", "That's the moment when \"up\" changes from below 0 to above 0 degrees."]],
  scanner: [
    [["btn"], "You press the button, and the scan starts.", "The thing must stand in the middle. The code thinks of every distance as seen from the middle of the plate."],
    [["step", "rod"], "One motor turns the plate. The other turns the rod and lifts the sensor.", "72 points make one ring. Then the rod turns 1.6 times, which is 2 mm higher, up to 60 mm."],
    [["sharp"], "At each stop, the sensor measures how far away the surface is.", "It looks 30 times and uses the middle 10, so one bad look doesn't matter. MIDDLE minus the distance is how thick the thing is there."],
    [["esp"], "The brain turns all the points into a 3D shape and saves it.", "Angle, thickness and height become x, y and z. Each ring is joined to the one below with four-sided faces, and a lid closes the top and the bottom."]],
  twostep: [
    [["rtc"], "The clock always knows the time, also without power and internet.", "This matters a lot: if it's more than about half a minute wrong, your numbers belong to another moment and the website says no."],
    [["esp"], "The brain mixes the time with your secret word and gets six numbers.", "It counts how many times 30 seconds have passed since 1970 and mixes that with the secret, a recipe called HMAC-SHA1. Nobody can work backwards from the six numbers to the secret."],
    [["oled"], "The screen shows the numbers, and a bar for how long they're still good.", "The website does the same sum at the same moment. Nothing gets sent between the two, only you type."],
    [["btn"], "The button goes to the next login.", "After one minute the screen goes dark by itself. Hold the button while it starts, and it sets the clock again over Wi-Fi."]],
  balance: [
    [["mpu"], "The sensor feels how far the robot leans and how fast it's falling.", "The turning sensor is fast but slowly wanders off. The falling sensor shakes but is right in the end. The code takes 99.5 percent of the first and 0.5 percent of the second."],
    [["esp"], "200 times a second, the brain works out how hard to push back.", "PID: how far it leans (KP), how long it has been leaning (KI) and how fast it's falling (KD), each times its number, added up. That's the power for the motors."],
    [["drv"], "The driver turns the brain's tiny signals into strong current.", "Below 22 percent these motors only hum and don't turn. So the code starts at 22, and every small push really moves the wheels."],
    [["tt"], "The wheels drive under the robot before it falls.", "If it drives one way for long, the code leans it a little the other way, so that it stays in its place."],
    [["btn"], "The button starts it when you hold it upright.", "It waits until it leans less than 2 degrees. More than 40 degrees means it fell, and the motors stop."]],
  levitate: [
    [["pico"], "The brain makes two signals, each the opposite of the other.", "Both come from the same timer, so they always stay exact opposites. 40,000 times a second, one goes up while the other goes down."],
    [["drv"], "The driver makes them strong with the 9 V battery.", "One side pushes 9 V while the other pulls to 0, and then they swap. So the speakers feel a swing of 18 V, twice the battery."],
    [["us40"], "Two speakers send sound at each other. It's too high for you to hear.", "One wave is about 8.6 mm long. Where two equal waves meet they make a standing wave, with a quiet spot every half wave, 4.3 mm."],
    [["foam"], "A foam ball gets pushed into a quiet spot and hangs there.", "The sound presses harder just outside the spot than inside it, from above and below. The ball sits a tiny bit under the middle, where the push is as strong as its weight."],
    [["btn"], "The button tries the next note, until you find the strongest.", "From 39,000 to 41,000 in steps of 100. The best one is saved in note.txt. Hold the button to switch the sound off."]],
  sixth: [
    [["esp"], "The brain listens to how strong your router's Wi-Fi is, ten times a second.", "The number is called RSSI. -40 is strong, -80 is weak. Waves also bounce off walls and people, and where they meet they add up or cancel, so a body changes the number even beside the line."],
    [["oled"], "The screen draws how much the signal jumps.", "It takes the last 20 numbers and measures how far they spread. Then it compares that with the spread of the empty room."],
    [["buzz"], "More than 2.5 times the normal jumping? It beeps: somebody is here.", "One beep for each visit. After five calm seconds the room counts as empty again, and it slowly learns the new normal."]],
  ghostradio: [
    [["coil"], "The coil catches the magnetic field around a gadget and makes a tiny voltage from it.", "Only changing fields count. Your phone's screen and chips switch thousands of times a second, and that lies right in the range you can hear."],
    [["amp"], "The amplifier makes that whisper about 200 times bigger.", "0.001 V at the input becomes about 0.2 V at the output. The rest of the energy comes from the batteries."],
    [["spk"], "The speaker turns it into sound.", "No brain, no code: the sound has the same shape as the field. If it howls, the speaker's own field gets back into the coil and goes round and round."]],
  plant: [
    [["plant", "croc"], "You touch a leaf. The clip and the wire carry that to the brain.", "Plant, wire and pin are like a small bucket for electricity. Your body makes the bucket bigger."],
    [["esp"], "The brain feels that this plant changed, and picks its note.", "It fills and empties the bucket and counts how often that works in a short time. A bigger bucket gives a smaller number. 12 percent smaller counts as a touch. It also follows slowly as the soil dries."],
    [["buzz"], "The buzzer sings as long as you hold the leaf.", "The five notes are a pentatonic scale, C, D, E, G and A, and those always sound good together. It starts loud, gets softer, and trembles a little like a singer."]],
  quake: [
    [["mpu"], "The sensor feels tiny pushes, about a hundred times a second.", "It always feels the Earth pulling with 1 g. The code learns that and takes it away, so only the shaking is left, in thousandths of a g."],
    [["esp"], "The brain compares the last half second with the last minutes.", "Called STA/LTA: short average divided by long average. Over 3.5 something is happening, under 1.5 it's over. So it works in a quiet house and in a loud one."],
    [["oled"], "The screen draws the shaking as a line.", "It shares its two wires with the sensor. The sensor answers to address 0x68, the screen to 0x3C."],
    [["buzz"], "It beeps when the shaking lasts longer than 3 seconds.", "A slammed door is over after a second, so that only goes into the list, without a beep."]],
  watchdog: [
    [["btn"], "At home you hold the button. That means: everything here is fine, remember it.", "It saves each name, whether it has a lock, and the numbers of the boxes that send it, in known.json."],
    [["esp"], "Every three seconds the brain looks at all Wi-Fi names around you and compares.", "Every box sends its own number, the BSSID. Your name without a lock means FAKE. Your name from an unknown box means \"new box\", and that can be harmless."],
    [["oled"], "The screen says ALL GOOD, or which name is suspicious.", "It also shows the strength in dBm. Walk around: the closer you get to the fake, the closer to 0 the number comes."],
    [["buzz"], "The buzzer warns you about a real fake.", "Only for FAKE, not for \"new box\", so that you still take it seriously when it rings."]],
  tracker: [
    [["esp"], "The brain listens to all the Bluetooth calls around you and picks out the tags.", "A call is a row of small blocks: length, kind, content. An AirTag away from its owner always starts with the same four bytes, and the other brands have their own start."],
    [["oled"], "The screen shows the kind of tag and how close it is.", "From -95 dBm (far) to -35 (touching it). Bodies and metal swallow the signal, so turn round slowly and look at the bar."],
    [["buzz"], "The beeps get faster when you get closer.", "Each new strength counts for only a quarter and the old one for three quarters, so the beeping doesn't jump about."],
    [["btn"], "The button goes to the next tag.", "They're sorted, the strongest first. A tag that hasn't called for 30 seconds drops off the list."]],
  messenger: [
    [["esp"], "Your phone joins the box's own Wi-Fi, and you write on a small page. Then the brain locks your message with your secret sentence.", "Your sentence becomes a 256-bit number. Half of it is the key for AES, which scrambles the text with a fresh random start each time, so the same words never look the same twice. The other half makes 8 more bytes that show if somebody changed it."],
    [["lora"], "The radio whispers the scrambled message to the other box.", "433.5 MHz at 10 milliwatts, a tenth of what many Wi-Fi routers use. One message can have 255 bytes at most, so long texts get cut."],
    [["oled"], "The other brain unlocks it and shows it on its screen and its phone.", "First it checks those 8 bytes. If they don't fit, the message was for somebody else or broken on the way, and it's thrown away."]],
  mouse: [
    [["mpu"], "The sensor feels how fast your hand turns.", "It measures how fast, not where. In the first two seconds it learns what lying still looks like, because every sensor says it turns a little."],
    [["btn"], "Three buttons: left click, right click, and hold to move.", "While you don't hold the third one, nothing moves. So you can put your hand back, like lifting a normal mouse."],
    [["pico"], "The brain turns it into mouse moves and tells your computer it's a mouse.", "Over USB it says \"I am a HID device\", so no driver is needed. It keeps the bits smaller than a pixel for the next round, so slow moves work too."]],
  lock: [
    [["key", "nfc"], "You hold your tag to the lid. The reader wakes it up through the wood and hears its number.", "The field gets weak very fast with distance, so 5 mm of wood is fine and 3 cm is the end."],
    [["esp"], "The brain looks for the number in its list.", "The list is in tags.json. After a wrong tag it waits 2 seconds, then 4, 8, 16, up to a minute. Trying a thousand tags would take most of a day."],
    [["servo"], "If it's yours, the servo pulls the bolt back.", "It gets its angle for half a second and then no signal at all. So it doesn't hum, and the friction of the gears holds the bolt."],
    [["btn"], "The button inside teaches it a new tag.", "It only works while the box is open. So whoever can add a key has already got one."]],
  deck: [
    [["kbd"], "You type, and the keys go to the brain.", "The little receiver or cable uses a normal USB port, and Linux knows keyboards without any setup."],
    [["pi4", "sd"], "The Pi is the computer. The card holds its system, your programs and your files.", "When it starts, it reads Linux from the card into its memory. The card is much slower than the memory, so a good card (A2 on the label) makes the whole machine feel faster."],
    [["lcd"], "The screen shows what it's doing.", "The picture comes over HDMI, power and touch over USB. That's why it needs two cables."]],
  wand: [
    [["btn", "irrx"], "Teaching: hold the button and press a key on your remote. The receiver writes down its flashes.", "Up to 200 times in millionths of a second, saved in spells.json together with the move you make next."],
    [["mpu"], "Magic: you flick, and the sensor feels which way.", "Anything faster than 250 degrees a second counts as a flick. Then it looks for the strongest moment in the next eighth of a second."],
    [["esp"], "The brain finds the spell that belongs to this move.", "Three directions, each plus or minus, makes six spells. Then it ignores the sensor for a moment, because your hand always swings back."],
    [["irtx"], "The LED in the tip plays the flashes, and the TV obeys.", "The brain plays the saved list on light that blinks 38,000 times a second. A TV's receiver looks only for that."]],
  glasses: [
    [["esp"], "The brain gets the time over Wi-Fi once, then counts by itself.", "It uses NTP, the way all computers get their time, and adds 8 hours for Malaysia. Then it switches the radio off, because that eats the most battery."],
    [["oled"], "The screen shows a few big letters, the wrong way round.", "One command to the screen's chip swaps left and right. Only the middle is used, because the edges get blurry."],
    [["sheet"], "The clear plastic mirrors them into your eye, and you still see the world behind it.", "At 45 degrees it sends the light round the corner. It swaps left and right again, and so the letters come out right. Fighter pilots' displays work the same way."],
    [["btn"], "One button does everything.", "A short press does something on this page, a long one (over 0.6 seconds) goes to the next page."]],
  pet: [
    [["sonar"], "The distance sensor feels if you're there, or if a hand is close.", "Under 12 cm is a hand. Under 45 cm is somebody at the desk. Anything else makes it a little more bored."],
    [["pico"], "The brain picks a mood: awake, blinking, happy or asleep.", "It's called a state machine. Chance does the rest: each round there's a 2 in 100 chance that it looks somewhere else, and 3 in 100 that it blinks."],
    [["oled"], "The screen is its eyes.", "Just filled boxes. The pupils move further than the eyes, and that's the trick that makes it look at something."],
    [["servo"], "The servo is its neck.", "2 degrees at a time and never at once to the goal. Living things don't jump to a position, and your brain notices."],
    [["buzz"], "The buzzer is its voice.", "Rising notes sound happy, falling notes sound sleepy. So you know its mood without looking."]],
  airwriter: [
    [["mpu"], "The sensor feels when your wave turns round.", "You push hardest at the two ends. More than 1.5 g to one side means: here's the turn."],
    [["esp"], "The brain works out how long one wave takes and cuts your word into thin slices.", "Each letter is 8 slices wide. It uses the fast two thirds in the middle of the wave, and on the way back it shows the slices backwards."],
    [["led"], "Eight lights show one slice after the other. Your eye puts them together.", "Filling all eight takes about 0.3 thousandths of a second. Your eye keeps a picture for about a tenth of a second, and that's long enough for the whole word."],
    [["btn"], "The button changes the word.", "The new word is cut into slices once, before you wave. During the wave there's no time for it."]],
  lightalk: [
    [["pico"], "You type on your computer. The brain turns every letter into ones and zeros.", "8 bits for each letter, plus one dark and one light bit in front, so the other box can set its clock again. At the end comes a check number: all bytes added up."],
    [["wled"], "The lamp blinks them: on is one, off is zero.", "25 thousandths of a second for one bit. That's 40 bits or about 4 letters a second."],
    [["photo"], "The other box's eye sees the blinking.", "It follows the light in the room slowly and takes that as zero. Only what's clearly brighter counts as one. It looks in the middle of every bit, where the light is steady."],
    [["oled"], "Its brain puts the letters together and the screen shows them.", "It adds up the bytes as well. If the check number is different, it says \"Mistake\" instead of showing you something wrong."]],
  beam: [
    [["irtx"], "The LED sends short flashes across the door that you can't see.", "Each flash lasts 0.7 thousandths of a second and blinks 38,000 times a second inside. Then it rests, because the receiver goes blind when the light never stops."],
    [["irrx"], "The receiver on the other side says: I see it. Or not.", "It gives 0 V when it sees the beam and 3.3 V when it doesn't. It belongs on the same board as the LED, so the brain knows when a flash should come."],
    [["esp"], "If the light is gone, somebody is standing in it. The brain counts one more.", "Five flashes each time, and three must arrive. So one flicker doesn't count as a person. It counts again only after the beam was free."],
    [["buzz", "oled"], "It beeps, and the screen shows how many came.", "It also writes how many minutes after the start it happened."],
    [["btn"], "The button switches the sound off.", "It keeps counting quietly."]],
  holo: [
    [["phone"], "Your phone shows the drawing four times, once for each side.", "The four pictures show the thing from four sides, so you see another side when you walk round it."],
    [["sheet"], "Each plastic piece mirrors one of them to you. It looks as if it floats in the middle.", "A mirror picture always seems as far behind the mirror as the thing is in front of it. At 45 degrees, flat on the phone becomes upright in the air. A real hologram stores the light waves themselves, this is only a very good trick."]],
  macro: [
    [["keys"], "You press a key, and it joins two wires.", "Each key has its own pin, so nine keys need nine pins. Real keyboards save pins with rows and columns."],
    [["pico"], "The brain looks in your list what this key should do, and types it into the computer.", "It says over USB that it's a keyboard, and the computer believes it. A text goes letter by letter, a shortcut goes as keys pressed together."]],
  console: [
    [["btn"], "You press left, right or fire.", "The brain doesn't wait for a press. It just looks at all three pins in every round."],
    [["pico"], "The brain moves everything a little and checks who hit whom.", "This is the game loop: read, move, check, draw. Two things hit each other when their boxes overlap. More points mean more and faster rocks."],
    [["oled"], "The screen shows the new picture, about 30 times a second.", "Sending one picture over the two wires takes around 25 thousandths of a second. That's what limits the speed, not the brain."],
    [["buzz"], "The buzzer makes the sounds.", "A high short beep for a hit, a low long one for a lost life. While it beeps the game stands still, so the beeps are very short."]],
  radar: [
    [["servo"], "The servo turns the sensor a little.", "4 degrees at a time, from 10 to 170. Then it waits 45 thousandths of a second until nothing shakes."],
    [["sonar"], "The sensor shouts and waits for the echo.", "The brain times it. 5,800 millionths of a second are 100 cm. If nothing comes back in time, nothing is there."],
    [["pico"], "The brain now knows a direction and a distance, and that makes a dot.", "Across is distance times cosine, up is distance times sine. It remembers one distance for each angle until the next sweep."],
    [["oled"], "The screen draws the dot where the thing is.", "The edge is 100 cm, and the rings show a third, two thirds and all of it."]],
  synth: [
    [["sonar"], "Two sensors measure how far your hands are, left for the note, right for how loud.", "They take turns with a small pause, or each would hear the other's echo. From 5 to 45 cm, every 5 cm is another note."],
    [["pico"], "The brain turns the distance into a note that fits.", "It rounds to one of eight notes from a scale without clashing notes. The loudness is squared, because your ear hears it that way."],
    [["buzz"], "The buzzer plays it.", "The note is how often the pin switches in a second, 262 to 659 times. The loudness is how long it stays on each time."],
    [["led"], "The lights show which note you're on.", "One more light for every step up. They only get new data when the note changes."]],
  rover: [
    [["btn"], "You press the button, and it starts.", "Press again and it stops. Motors off is always the first thing it does then."],
    [["sonar"], "The sensor looks how far the next wall is.", "It measures three times and takes the middle one, so one crazy number doesn't make it jump."],
    [["pico"], "The brain decides: drive, slow down, or turn away.", "Over 60 cm 80 percent power, under that 50 percent, under 22 cm back up and turn. The turn is random, so it doesn't get stuck in the same corner for ever."],
    [["drv"], "The driver gives the motors the strong current they need.", "Two pins for each motor: one on means forwards, the other on means backwards. Switching 1,000 times a second sets the speed."],
    [["tt"], "Two wheels drive it and steer it. The ball only rolls along.", "There's no steering wheel. Both forwards is straight, one forwards and one backwards turns it on the spot, like a tank."]],
  counter: [
    [["esp"], "About once a minute, the brain asks Roblox over Wi-Fi how many visits your game has.", "The answer is JSON, a text with names and numbers that programs can read. The code takes only two of them: visits and playing. If it can't get through, it shows \"no net\" and tries again."],
    [["mat"], "256 dots show the number. A long one runs past.", "The four blocks hang in a row: what's pushed into the first one moves on into the next. The code moves the text one dot every 35 thousandths of a second."]],
  arm: [
    [["pot"], "You turn four knobs, one for each joint.", "Each knob gives a voltage between 0 and 3.3 V. The brain measures it 8 times and takes the average, or the arm would tremble."],
    [["btn"], "Two buttons: Record and Play.", "While recording, it writes down all four angles 50 times a second. 30 seconds are 1,500 poses in only 6 KB."],
    [["esp"], "The brain turns each knob's position into an angle and remembers it if you're recording.", "It goes a fifth of the way to the goal each time. That makes it soft. Each joint also has limits, so it can't break itself."],
    [["mg", "servo"], "Three strong servos lift and turn, a small one closes the claw.", "The shoulder works hardest, because it carries everything after it."]],
  shield: [
    [["pi", "sd"], "Every phone at home asks this little computer where a website lives. For ads it says: nowhere.", "The question is called DNS. Pi-hole has long lists of ad addresses and answers 0.0.0.0 for them, so the ad is never even loaded. Everything else it passes on to a normal DNS server."],
    [["oled"], "The screen shows that it's alive and that ads are blocked.", "Every ten seconds it asks for a well-known ad address itself. If the answer is 0.0.0.0, the shield works."]],
};
// What comes in and goes out without a part of its own
export const AIR = {
  plotter: [["Your phone, by Wi-Fi"], []], lightning: [["Storms, by radio crackle"], []], treasure: [["Satellites, by radio"], []], speed: [["The echo"], []], sunflower: [["Light"], []], printer: [["Your phone, by Wi-Fi"], []],
  pocket: [["Wi-Fi names"], []], planes: [["Planes, by Wi-Fi"], []], spider: [["Your phone, by Wi-Fi"], []], trap: [["Your Wi-Fi"], []], station: [["The station's place, by Wi-Fi"], []], sixth: [["Your Wi-Fi"], []], watchdog: [["Wi-Fi names"], []], tracker: [["Bluetooth calls"], []],
  messenger: [["Your phone, by Wi-Fi"], []], mouse: [[], ["Your computer, by USB"]], macro: [[], ["Your computer, by USB"]], glasses: [["The time, by Wi-Fi"], []], counter: [["Roblox, by Wi-Fi"], []], shield: [["Questions, by Wi-Fi"], ["Answers, by Wi-Fi"]], lightalk: [["Your computer, by USB"], []], scanner: [[], ["A 3D file"]],
};
// The same few ways to get power come back in many gadgets
export function power(b) {
  const p = b.parts, has = (...k) => k.filter(x => p[x]);
  if (p.lipo) return [["lipo", "boost", "sw"], "The battery holds the energy. The charger lifts its 3.7 V to the 5 V the board wants, and the switch turns it all on.", "The board makes a clean 3.3 V from the 5 V, and the small parts live on that. All minus wires (GND) are joined, because a voltage only means something compared with a shared zero."];
  if (p.aanm) return [["aanm", "capa"], "The batteries feed the motors directly, and the brain too. The capacitor helps in the moment when the motors start.", "A starting motor pulls several times its normal current, and the voltage dips. Under about 3 V the brain restarts. The capacitor fills that dip."];
  if (p.aaa) return [has("aaa", "diode", "capa"), `Three batteries feed it. The diode lets the electricity flow only one way${p.capa ? ", and the capacitor helps when the motors start" : ""}.`, "4.5 V minus 0.3 V in the diode arrive at VSYS, and the Pico makes 3.3 V from that. With USB plugged in, the diode keeps the 5 V out of the batteries." + (p.capa ? " The motors get the battery directly, not through the Pico." : "")];
  if (p.psu && p.step) return [["psu", "usb"], "Motors and pen servo get their own strong power supply. The brain runs from USB.", "Each motor pulls about 0.2 A all the time it's drawing, and the servo more for a moment. Only the minus sides are joined, because the brain's signals only mean something compared with a shared zero."];
  if (p.therm) return [["psu", "usb"], "The printer gets its own strong power supply. The brain runs from USB.", "A black line can pull 1.5 to 2 A for a moment, because all those dots heat up together. Only the minus sides are joined. With a weak supply the print gets pale, or the printer restarts."];
  if (p.psu) return [["psu", "usb"], "The servos get their own strong power supply. The brain runs from USB.", "Four servos can pull more than 2 A, and that would pull the brain's voltage down. Only the minus sides are joined. Without that, the servos couldn't understand the brain's signal."];
  if (p.bat9) return [["bat9", "usb"], "The 9 V battery is only for the speakers. The brain runs from USB.", "The two plus sides never touch: 9 V would kill the Pico. Only the minus sides are joined, so that both agree what zero is."];
  if (p.aa4) return [["aa4"], "Four batteries give the amplifier its strength.", "Everything you hear is battery energy. The coil only says what shape it should have."];
  if (p.bank) return [["bank"], "The power bank feeds the Pi, and the Pi feeds the screen and the keyboard.", "All of it goes through one USB-C cable. Pi, screen and keyboard together can pull 2 to 3 A, so a thin cable already loses too much voltage."];
  if (p.usb) return [["usb"], "The USB cable brings 5 V. The board turns that into 3.3 V for the small parts.", `${p.dopp ? "Radar and amplifier get the 5 V directly, the screen gets the 3.3 V. " : p.step ? "Motors and light sensor get the 5 V directly. " : p.servo || p.led || p.mat8 || p.mat || p.irtx || p.wled ? "What moves or shines bright gets the 5 V directly, the sensors get the 3.3 V. " : ""}All minus wires (GND) are joined, because a voltage only means something compared with a shared zero.${/computer/.test((AIR[b.id] || []).join()) ? " The same cable carries the data to your computer." : " Once the code is on it, a phone charger is enough."}`];
}
// WIRE: what the wires are for. [name, does this gadget have it, very simple, a bit advanced]
const lab = (b, f) => b.wires.some(w => f(w[0], w[1], w[2]));
export const WIRE = [
  ["Red and black", b => lab(b, (p, l, t) => /GND|−/.test(l + t)), "Red brings the electricity, black takes it back. Without both, nothing happens.", "Electricity only flows in a circle. Volts are how hard it's pushed, amps are how much flows. 3.3 V parts can die from 5 V, so check which one a part wants."],
  ["SDA and SCL", b => lab(b, (p, l) => l === "SDA"), "Two wires for talking. SDA carries the words, SCL keeps the beat.", "It's called I2C. Every part on the two wires has its own address, and only the one that's called answers. So many parts can share two pins."],
  ["Button", b => b.parts.btn || b.parts.keys, "A button joins its pin to ground. The brain sees that and knows you pressed.", "No resistor needed: the board has one inside that holds the pin at 3.3 V until you press. It's called a pull-up."],
  ["Servo signal", b => b.parts.servo || b.parts.mg, "The orange wire tells the servo which angle to go to. Red and brown only bring power.", "50 pulses a second, each 0.6 to 2.4 thousandths of a second long. The length is the angle."],
  ["TRIG and ECHO", b => b.parts.sonar, "TRIG says: shout now. ECHO says: I heard it.", "The brain holds TRIG high for 10 millionths of a second. Then it measures how long ECHO stays high."],
  ["DIN", b => b.parts.led || b.parts.mat8, "One wire tells every light its colour, one light after the other.", "Long pulse means 1, short pulse means 0, each bit about 1.25 millionths of a second. DIN is the way in, DOUT goes on to the next strip."],
  ["Radio wires", b => b.parts.lora, "SCK keeps the beat, MOSI talks to the radio, MISO brings its answer back.", "It's called SPI, faster than I2C but with more wires. CS says \"I mean you\", RST restarts the radio."],
  ["DIN, CS and CLK", b => b.parts.mat, "DIN carries the picture, CLK keeps the beat, CS says: now show it.", "It's called SPI. 16 bits for each block get pushed through the whole chain, and when CS goes up, all four blocks use theirs at the same moment."],
  ["Buzzer", b => b.parts.buzz && lab(b, p => p === "buzz"), "The pin switches on and off very fast, and you hear that as a note.", "It's called PWM: how often it switches is the note, how long it stays on is the loudness."],
  ["Transistor", b => b.parts.irtx || b.parts.wled, "The pin is too weak for a bright light. So it only opens a door, and the strong current flows through that.", "Base is the handle, collector and emitter are the two sides of the door. A little current into the base lets 15 to 30 times more through the door."],
  ["IN and OUT of the driver", b => b.parts.drv, "IN is what the brain says. OUT is the same, but strong.", "SLP or EEP must be at 3.3 V, or the driver sleeps. VM is the battery that gives the strength."],
  ["Voltage to number", b => b.parts.pot || b.parts.sharp || b.parts.photo || b.parts.ldr || b.parts.dopp, "This wire doesn't only say yes or no. It says how much.", "It's called an analog pin. It measures between 0 and 3.3 V and makes a number of it. Only some pins can do that, so don't swap them."],
  ["Touch pin", b => b.parts.croc, "This pin feels when somebody touches the other end of the wire.", "Only ten pins of the ESP32 can do that, so stay with the ones in the list."],
  ["IN1 to IN4 of a motor", b => b.parts.step, "Four wires, one for each magnet in the motor. Switched on in turn, they pull it round.", "Two coils are always on together: 1 and 2, 2 and 3, 3 and 4, 4 and 1. Backwards is the same list the other way round."],
  ["Plugs", b => b.parts.pi4, "No single wires here. Each plug fits only where it belongs.", "HDMI carries the picture. USB carries data and 5 V in one cable."],
  ["TX and RX", b => b.parts.gps || b.parts.therm, "TX talks, RX listens. So the TX of one always goes to the RX of the other.", "It's called serial. One wire, one bit after the other, and both sides must know the speed, mostly 9,600 bits a second. There's no wire that keeps the beat."],
  ["SI, CS, A0 and A1", b => b.parts.storm, "These wires carry no messages. They only set how the sensor behaves, like tiny switches.", "SI at 3.3 V means: talk I2C. A0 and A1 at 3.3 V give it the address 3. IRQ is different: the sensor lifts it when it heard something."],
  ["From radar to brain", b => b.parts.dopp, "IF carries the tone out of the radar. The amplifier makes it big, and three resistors carry it to the brain.", "The signal at IF is under a thousandth of a volt. Keep that wire short and away from the others, or you measure them instead."],
  ["Sound wires", b => b.parts.coil, "IN gets the whisper, OUT gives the loud sound.", "Keep the two apart and the coil's wires twisted. If some of OUT gets back to IN, it howls."],
];
