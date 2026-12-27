// The strumming pattern of a song: what to draw, and a player that keeps time.
// `strum` in songs.js is 'D.DU.UDU 117': one bar, two places per beat (D down, U up, . let it ring), and beats
// per minute. A ~ at the end means swing: the second half of each beat comes late. 6/8 at the end: the six places are
// counted 1 to 6 and can all be down strokes; the speed is still that of two places.
export function parse(strum) {
  const [cells, bpm, feel] = strum.split(' ');
  return { cells: [...cells], bpm: +bpm, swing: feel === '~', six: feel === '6/8' };
}
// Seconds from the start of a bar to place i, which may be in a later bar
export const timeOf = ({ bpm, swing }, i) => ((i >> 1) + (i % 2 ? (swing ? 2 / 3 : 1 / 2) : 0)) * (60 / bpm);

const AHEAD = 0.12; // sounds are booked a little early, so a busy browser does not make the beat stumble

export class Player {
  #timer; #lights = new Set(); #run = 0;
  on = null; // 'sound' | 'silent' | null
  constructor(ear, light) { this.ear = ear; this.light = light; }

  // notes(): what to strum now, asked every time because the chord may change
  async start(rhythm, notes, sound) {
    this.stop();
    const run = this.#run;
    this.on = sound ? 'sound' : 'silent';
    const ctx = sound ? await this.ear.ready() : null;
    if (run !== this.#run) return; // stopped while the audio was waking up
    const now = () => (ctx ? ctx.currentTime : performance.now() / 1000), n = rhythm.cells.length;
    let from = now() + 0.15, i = 0;
    const tick = () => {
      let t = now();
      if (from + timeOf(rhythm, i) < t - 0.3) from = t - timeOf(rhythm, i); // the page was asleep: carry on from here
      for (let at; (at = from + timeOf(rhythm, i)) < t + AHEAD; i++) {
        const k = i % n, c = rhythm.cells[k];
        if (ctx && c !== '.') this.ear.stroke(notes(), { up: c === 'U', at, gain: k === 0 ? 1 : c === 'U' ? 0.6 : 0.8 });
        const id = setTimeout(() => { this.#lights.delete(id); this.light(k); }, Math.max(0, at - t) * 1000);
        this.#lights.add(id);
      }
    };
    this.#timer = setInterval(tick, 25);
    tick();
  }

  stop() {
    this.#run++;
    clearInterval(this.#timer);
    this.#lights.forEach(clearTimeout); this.#lights.clear();
    if (this.on === 'sound') this.ear.hush();
    this.on = null;
    this.light(-1);
  }
}
