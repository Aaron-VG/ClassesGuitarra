// Turns raw sound into "that was an Am" or "that string sounds G". Pure functions, no browser APIs.
import { OPEN, TEMPLATES, midiOf } from './music.js';

export const rms = (b, from = 0) => {
  let s = 0;
  for (let i = from; i < b.length; i++) s += b[i] * b[i];
  return Math.sqrt(s / (b.length - from));
};

// Says when a new strum starts, given the sound every 25 ms or so. Strings that ring together swell and
// fade by themselves, which looks like a new strum in the volume. The click of a pluck is in the treble,
// so it watches how fast the wave changes, against the average of the last few looks.
export class Onsets {
  #recent = []; #floor = 0.003; #last = -Infinity;
  hears(buf, level, now) {
    const from = buf.length - 1024;
    let s = 0;
    for (let i = from; i < buf.length; i++) s += (buf[i] - buf[i - 1]) ** 2;
    const edge = Math.sqrt(s / 1024), usual = this.#recent.length ? this.#recent.reduce((a, b) => a + b) / this.#recent.length : Infinity;
    this.#recent.push(edge);
    if (this.#recent.length > 5) this.#recent.shift();
    this.#floor = level < this.#floor ? level : Math.min(0.02, this.#floor * 1.002 + 1e-7);
    if (level < Math.max(0.004, this.#floor * 3) || edge < usual * 1.5 + 2e-5 || now - this.#last < 300) return false;
    this.#last = now;
    return true;
  }
}

function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len, wr = Math.cos(ang), wi = Math.sin(ang), half = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = i; k < i + half; k++) {
        const xr = re[k + half] * cr - im[k + half] * ci, xi = re[k + half] * ci + im[k + half] * cr;
        re[k + half] = re[k] - xr; im[k + half] = im[k] - xi;
        re[k] += xr; im[k] += xi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}

// How much of each of the 12 notes is in the sound (buffer length must be a power of two).
// `stray` is the share of sound that is not an overtone of the lowest note: near 0 means one string.
export function chroma(buf, sr) {
  const n = buf.length, re = new Float32Array(n), im = new Float32Array(n), out = new Float32Array(12);
  for (let i = 0; i < n; i++) re[i] = buf[i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
  fft(re, im);
  const lo = Math.floor((75 * n) / sr), hi = Math.ceil((1100 * n) / sr), mag = new Float32Array(hi + 2);
  let max = 0, base = 0;
  const peaks = [], all = [];
  for (let i = lo - 1; i <= hi + 1; i++) { mag[i] = Math.hypot(re[i], im[i]); if (mag[i] > max) max = mag[i]; }
  for (let i = lo; i <= hi; i++) {
    const m = mag[i];
    if (m < max * 0.02 || m < mag[i - 1] || m <= mag[i + 1]) continue;
    const a = Math.log(mag[i - 1] + 1e-12), b = Math.log(m), c = Math.log(mag[i + 1] + 1e-12);
    const f = ((i + (0.5 * (a - c)) / (a - 2 * b + c)) * sr) / n;
    const midi = midiOf(f), near = Math.round(midi);
    if (f < 700) peaks.push({ midi, size: m / max });
    if (!base && m > max * 0.08) base = f;
    all.push([f, m]);
    out[((near % 12) + 12) % 12] += Math.sqrt(m) * (1 - Math.abs(midi - near)) * (f > 700 ? 0.5 : 1);
  }
  out.peaks = peaks;
  const soundAt = (f) => {
    const i = Math.round((f * n) / sr);
    return i < lo ? 0 : Math.max(...mag.slice(i - 1, i + 2));
  };
  // A string's fundamental can be faint, so also try an octave below if there is any sound there
  out.stray = Math.min(...[base, base / 2].filter((b) => b === base || soundAt(b) > max * 0.04).map((b) => {
    let total = 0, stray = 0;
    for (const [f, m] of all) {
      if (f < b * 0.97) continue;
      total += m * m; // energy, so that a hissing room does not count as other notes
      if (Math.abs(12 * Math.log2(f / b / Math.round(f / b))) > 0.5) stray += m * m;
    }
    return total ? stray / total : 0;
  }));
  return out;
}

export function rankChords(ch) {
  const len = Math.hypot(...ch) || 1;
  return TEMPLATES.map((t) => ({ id: t.id, score: t.v.reduce((s, x, i) => s + (x * ch[i]) / len, 0) }))
    .sort((a, b) => b.score - a.score);
}

// What was strummed: { id, score } or { id: null, why } when it was one string or just noise
export function nameChord(ch) {
  const max = Math.max(...ch), ranked = rankChords(ch);
  if (!max) return { id: null, why: 'noise', ranked };
  if (ch.stray < 0.035 || ch.filter((x) => x > max * 0.2).length < 3) return { id: null, why: 'single', ranked };
  if (ranked[0].score < 0.72) return { id: null, why: 'unclear', ranked };
  return { ...ranked[0], ranked, peaks: ch.peaks };
}

// The loudest note that does not belong to this fingering, and the string it most likely came from:
// { midi, string, fret } or null. This catches one lifted finger, which still resembles the right chord.
export function wrongNote(peaks, frets) {
  const notes = frets.flatMap((f, s) => (f < 0 ? [] : [OPEN[s] + f]));
  const belongs = (m) => notes.some((n) => {
    for (let h = 1; h <= 8; h++) if (Math.abs(m - n - 12 * Math.log2(h)) < 0.45) return true;
    return false;
  });
  const odd = peaks.filter((p) => p.size > 0.05 && !belongs(p.midi));
  if (!odd.some((p) => p.size > 0.15)) return null;
  // Try each likely slip (a string left open, or a finger one fret off) and keep the one whose
  // note and overtones explain most of what does not belong. The overtones alone can mislead.
  let best = null;
  frets.forEach((f, string) => {
    for (const fret of f > 0 ? [0, f - 1, f + 1] : f < 0 ? [0] : [1]) {
      if (fret === f) continue;
      const midi = OPEN[string] + fret;
      let score = 0;
      for (const p of odd) {
        for (let h = 1; h <= 6; h++) if (Math.abs(p.midi - midi - 12 * Math.log2(h)) < 0.45) score += p.size * (h === 1 ? 1.5 : 1);
      }
      if (!peaks.some((p) => p.size > 0.03 && Math.abs(p.midi - midi) < 0.6)) score *= 0.5;
      if (fret) score *= 0.8; // a string left open is the commoner slip
      if (score > (best?.score ?? 0.1)) best = { midi, string, fret, score };
    }
  });
  return best ?? { midi: Math.round(odd.sort((x, y) => y.size - x.size)[0].midi), string: -1, fret: null };
}

// Pitch of a single string (YIN). Returns { midi, clarity } with fractional midi, or null.
export function pitch(buf, sr) {
  const maxLag = Math.floor(sr / 70), minLag = Math.floor(sr / 700), w = Math.min(buf.length - maxLag, 2048);
  const d = new Float32Array(maxLag + 1);
  let sum = 0;
  d[0] = 1;
  for (let lag = 1; lag <= maxLag; lag++) {
    let s = 0;
    for (let i = 0; i < w; i++) { const x = buf[i] - buf[i + lag]; s += x * x; }
    sum += s;
    d[lag] = sum ? (s * lag) / sum : 1;
  }
  let best = -1;
  for (let lag = minLag; lag < maxLag; lag++) {
    if (d[lag] < 0.18) { while (lag + 1 < maxLag && d[lag + 1] < d[lag]) lag++; best = lag; break; }
  }
  if (best < 0) return null;
  const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c;
  return { midi: midiOf(sr / (best + (den ? (0.5 * (a - c)) / den : 0))), clarity: 1 - b };
}
