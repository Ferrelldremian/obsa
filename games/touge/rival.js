// The eight drivers who own the passes, and the brain that drives their cars.
// They use exactly the same car physics as the player.
import { clamp, START } from './track.js';

export const RIVALS = [
  { name: 'Old Maeda', car: 'daiku', color: '#5d86a8', rims: '#f2f2ee', course: 'kurosugi', time: 'morning', skill: 0.62, line: 'I have to be at work by eight. Try to keep up.' },
  { name: 'Rin', car: 'suzume', color: '#e3c21f', rims: '#26282b', course: 'hanamine', time: 'noon', skill: 0.7, line: 'Small car, big mouth. Sorry in advance.' },
  { name: 'Kenta', car: 'umi', color: '#a51d23', rims: '#b9bdc2', course: 'momiji', time: 'sunset', skill: 0.77, line: 'The roof stays down. I want to hear you behind me.' },
  { name: 'Snow Aoi', car: 'okami', color: '#f0efea', rims: '#1f5fae', course: 'yukigami', time: 'morning', skill: 0.82, line: 'I learned to drive on ice. You did not.' },
  { name: 'The Hawk', car: 'taka', color: '#23503f', rims: '#c0933a', course: 'hanamine', time: 'sunset', skill: 0.87, line: 'Yes, it is a family car. Look at the number plate as I leave.' },
  { name: 'Doctor', car: 'kuma', color: '#15171b', rims: '#b9bdc2', course: 'momiji', time: 'night', skill: 0.92, line: 'This will not hurt. Not me, anyway.' },
  { name: 'Red Tetsu', car: 'hibana', color: '#c4161c', rims: '#c0933a', course: 'yukigami', time: 'rain', skill: 0.96, line: 'Everybody lifts in a snowstorm. I do not.' },
  { name: 'Kage', car: 'ryujin', color: '#101114', rims: '#b3161d', course: 'kurosugi', time: 'rain', skill: 1.01, line: 'Nobody here knows my face. Only my tail lights.' },
];

export class Driver {
  constructor(car, T, skill) { this.c = car; this.T = T; this.skill = skill; this.off = 0; this.flick = 0; this.stuck = 0; this.inp = { steer: 0, gas: 0, brake: 0, hand: 0, clutch: 0 }; }
  think(dt, foe) { // foe: the player's car, or nothing
    const { c, T } = this, o = this.inp, n = T.n, sp = c.speed, la = Math.min(n - 1, c.i + Math.round(5 + sp * 0.55)); let skill = this.skill, want = T.line.lat[la] * 0.8;
    if (foe) { const d = c.i - foe.i; skill *= d > 30 ? 0.52 + this.skill * 0.4 : d > 14 ? 0.95 : d < -90 ? 1.3 : d < -45 ? 1.16 : d < -15 ? 1.05 : 1; skill = Math.min(skill, 1.04); // keeps it close, never by magic: only by lifting or pushing
      if (Math.abs(d) < 13) { const s = Math.sign(c.lat - foe.lat) || 1, room = T.hw[la] - 1.35; want = clamp(foe.lat + s * 2.5, -room, room); if (Math.abs(want - foe.lat) < 1.9) want = clamp(foe.lat - s * 2.5, -room, room); } }
    this.off += clamp(want - this.off, -dt * 2.2, dt * 2.2);
    const tx = T.x[la] + Math.cos(T.h[la]) * this.off, tz = T.z[la] - Math.sin(T.h[la]) * this.off, dir = sp > 4 ? c.yaw + c.beta : c.yaw; let e = Math.atan2(tx - c.x, tz - c.z) - dir; e = Math.atan2(Math.sin(e), Math.cos(e));
    let v = 99; for (let j = 0; j < 54; j += 3) { const q = Math.min(n - 1, c.i + j); v = Math.min(v, Math.sqrt(((q < START + 50 ? 30 : T.line.v[q]) * skill * this.grip) ** 2 + 2 * 4.6 * this.grip * j)); }
    o.steer = clamp(e * 3.2, -1, 1); const b = Math.abs(c.beta); o.gas = sp < v ? clamp(1.05 - b * 0.55, 0.35, 1) : 0; o.brake = sp > v + 1.2 ? clamp((sp - v) * 0.3, 0.25, 0.85) : 0;
    // a little show: a tug on the handbrake into the tight bends
    const k = Math.abs(T.k[Math.min(n - 1, c.i + 7)]); this.flick = Math.max(0, this.flick - dt); if (k > 0.034 && b < 0.12 && sp > 9 && sp < v + 3 && this.flick <= 0) this.flick = 1.6; o.hand = this.flick > 1.47 ? 1 : 0; if (o.hand) o.gas = 0;
    this.stuck = sp < 1.5 ? this.stuck + dt : 0; if (this.stuck > 2.4) { c.place(c.i, 0); this.stuck = 0; } return o;
  }
  grip = 1;
}
