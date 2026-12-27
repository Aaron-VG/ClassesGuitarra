// His progress, kept only in this browser. Works, without remembering, when storage is blocked.
import { CHORDS } from './music.js';
import { LEVELS, SONGS } from './songs.js';

const KEY = 'guitar-progress';
export const LEARNED = 3; // whole plays, without help, for a song to count as learned
export const NEED = 3; // different songs of a stage, played whole, to reach the next one
export const KNOWN = 20; // clean strums for a chord to count as his

const whole = (n, max = 1e6) => (Number.isInteger(n) && n > 0 && n <= max ? n : 0);
const counts = (from, ok) => Object.fromEntries(Object.entries(from ?? {}).filter(([k, n]) => ok(k) && whole(n)));
const isSong = (k) => SONGS.some((s) => s.id === k), isChord = (k) => Object.hasOwn(CHORDS, k), isDay = (k) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(k);

// Keeps only what it knows, because a copy arrives inside a link that anybody could have edited
export function clean(d) {
  d = d && typeof d === 'object' ? d : {};
  return {
    opened: d.opened === true, secret: d.secret === true, toured: d.toured === true, es: d.es === true,
    slow: Array.isArray(d.slow) && d.slow.length === 2 && d.slow.every(isChord) ? d.slow : null,
    songs: counts(d.songs, isSong), // whole plays per song
    days: counts(d.days, isDay), // best minute of each day
    chords: counts(d.chords, isChord), // clean strums per chord
    practice: counts(d.practice, isDay), // clean strums per day
    spots: Object.fromEntries(Object.entries(d.spots ?? {}).filter(([k, v]) => isSong(k) && Array.isArray(v) && whole(v[0], 999)).map(([k, v]) => [k, [v[0], v[1] === true]])), // [next chord, had help]
  };
}

// Two copies of the same person: the better of each, so nothing is ever lost and merging twice changes nothing
export function merge(a, b) {
  const best = (x, y) => { const r = { ...x }; for (const k in y) r[k] = Math.max(r[k] || 0, y[k]); return r; };
  const spots = { ...a.spots };
  for (const k in b.spots) if (!spots[k] || b.spots[k][0] > spots[k][0]) spots[k] = b.spots[k];
  return {
    opened: a.opened || b.opened, secret: a.secret || b.secret, toured: a.toured || b.toured, es: a.es, slow: a.slow ?? b.slow, spots,
    songs: best(a.songs, b.songs), days: best(a.days, b.days), chords: best(a.chords, b.chords), practice: best(a.practice, b.practice),
  };
}

let stored = null;
try { stored = JSON.parse(localStorage.getItem(KEY)); } catch { /* start fresh */ }
export const progress = clean(stored);
export function save() { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* not remembered */ } }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

// Where he is on the path: the first stage without enough songs (LEVELS.length once he has done them all)
export function stage(d = progress) {
  const played = LEVELS.map((_, i) => SONGS.filter((s) => s.level === i && d.songs[s.id]).length);
  const at = played.findIndex((n) => n < NEED);
  return { played, at: at < 0 ? LEVELS.length : at, k: at < 0 ? 0 : played[at] };
}

// Everything is plain ASCII, so base64 needs no more care than being safe in a link
export const pack = (d = progress) => btoa(JSON.stringify(d)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
export const unpack = (code) => { try { return clean(JSON.parse(atob(code.replaceAll('-', '+').replaceAll('_', '/')))); } catch { return null; } };
export function restore(code) {
  const copy = unpack(code);
  if (!copy) return false;
  Object.assign(progress, merge(progress, copy));
  save();
  return true;
}
