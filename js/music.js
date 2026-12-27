// Chords, note names and a small plucked-string synth. No browser APIs here, so Node can test it.

export const OPEN = [40, 45, 50, 55, 59, 64]; // E A D G B e, as MIDI notes, thickest string first
const PC = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const SOL = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];

// frets and fingers run from the thickest string to the thinnest; -1 = not played
export const CHORDS = {
  Em: { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  E: { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
  Am: { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  A: { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
  D: { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  Dm: { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  G: { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  C: { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  F: { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1] },
  Bm: { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1] },
  'F♯m': { frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1] },
  B: { frets: [-1, 2, 4, 4, 4, 2], fingers: [0, 1, 2, 3, 4, 1] },
};

export const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
export const midiOf = (f) => 69 + 12 * Math.log2(f / 440);
export const notesOf = (frets) => frets.map((f, i) => (f < 0 ? null : OPEN[i] + f));
export const noteName = (midi, solfege) => (solfege ? SOL : PC)[((midi % 12) + 12) % 12];
export function chordName(id, solfege) {
  if (!solfege) return id;
  const [, root, rest] = id.match(/^([A-G]♯?)(.*)$/);
  return SOL[PC.indexOf(root)] + rest;
}

// The same chord moved by some frets: shift('G', 4) is 'B'. A capo does exactly this to the sound.
export function shift(id, by) {
  if (!id || !by) return id;
  const [, root, rest] = id.match(/^([A-G]♯?)(.*)$/);
  return PC[(PC.indexOf(root) + by + 12) % 12] + rest;
}

// Every chord the listener can name: 12 major, 12 minor
export const TEMPLATES = PC.flatMap((n, r) => [['', [0, 4, 7]], ['m', [0, 3, 7]]].map(([suffix, steps]) => {
  const v = new Float32Array(12);
  for (const s of steps) {
    v[(r + s) % 12] += 1;
    v[(r + s + 7) % 12] += 0.18; // a string also rings its own third harmonic...
    v[(r + s + 4) % 12] += 0.06; // ...and, more faintly, its fifth
  }
  const len = Math.hypot(...v);
  return { id: n + suffix, v: v.map((x) => x / len) };
}));

// Karplus-Strong: a noise burst going round a delay line sounds like a plucked string
export function pluck(out, at, midi, sr, gain = 0.25, rand = Math.random) {
  const period = sr / hz(midi) - 0.5;
  const n = Math.floor(period), frac = period - n;
  const line = new Float32Array(n + 1);
  let prev = 0;
  for (let i = 0; i <= n; i++) line[i] = prev = 0.5 * prev + 0.5 * (rand() * 2 - 1);
  let p = 0, last = 0;
  for (let i = at; i < out.length; i++) {
    const a = line[p], b = line[(p + 1) % (n + 1)];
    const x = a * (1 - frac) + b * frac;
    out[i] += a * gain;
    line[p] = 0.997 * 0.5 * (x + last);
    last = x;
    p = (p + 1) % (n + 1);
  }
}

export function strum(notes, sr, { seconds = 1.6, spread = 0.018, gain = 0.25, rand } = {}) {
  const out = new Float32Array(Math.floor(sr * seconds));
  notes.filter((n) => n != null).forEach((n, i) => pluck(out, Math.floor(i * spread * sr), n, sr, gain, rand));
  const fade = Math.floor(sr * 0.15);
  for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade;
  return out;
}
