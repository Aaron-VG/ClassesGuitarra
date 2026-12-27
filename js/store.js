// His progress, kept only in this browser. Works, without remembering, when storage is blocked.
import { CHORDS } from './music.js';
import { SONGS } from './songs.js';
import { STORY } from './personal.js';

const KEY = 'guitar-progress';
const LEARNED = 3; // whole plays that used to count as learned, before he decided it himself
export const NEED = 3; // different songs, played whole, to reach the next stop
export const KNOWN = 20; // clean strums for a chord to count as his

const whole = (n, max = 1e6) => (Number.isInteger(n) && n > 0 && n <= max ? n : 0);
const counts = (from, ok) => Object.fromEntries(Object.entries(from ?? {}).filter(([k, n]) => ok(k) && whole(n)));
const isSong = (k) => SONGS.some((s) => s.id === k), isChord = (k) => Object.hasOwn(CHORDS, k), isDay = (k) => /^\d{4}-\d{1,2}-\d{1,2}$/.test(k);

// Keeps only what it knows, because a copy arrives inside a link that anybody could have edited
export function clean(d) {
  d = d && typeof d === 'object' ? d : {};
  const songs = counts(d.songs, isSong);
  const done = [...new Set(Array.isArray(d.done) ? d.done.filter(isSong) : Object.keys(songs).filter((k) => songs[k] >= LEARNED))];
  return {
    opened: d.opened === true, secret: d.secret === true, toured: d.toured === true, es: d.es === true,
    slow: Array.isArray(d.slow) && d.slow.length === 2 && d.slow.every(isChord) ? d.slow : null,
    songs, // whole plays per song
    done, // the songs he says he has completed
    focus: isSong(d.focus) && !done.includes(d.focus) ? d.focus : null, // the one he is learning now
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
  const done = [...new Set([...a.done, ...b.done])], focus = [a.focus, b.focus].find((f) => f && !done.includes(f)) ?? null;
  return {
    done, focus, opened: a.opened || b.opened, secret: a.secret || b.secret, toured: a.toured || b.toured, es: a.es, slow: a.slow ?? b.slow, spots,
    songs: best(a.songs, b.songs), days: best(a.days, b.days), chords: best(a.chords, b.chords), practice: best(a.practice, b.practice),
  };
}

let stored = null;
try { stored = JSON.parse(localStorage.getItem(KEY)); } catch { /* start fresh */ }
export const progress = clean(stored);
export function save() { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* not remembered */ } }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

// Where he is on the path: every NEED different songs, whichever they are, move him one stop (STORY.length at the end)
export function stage(d = progress) {
  const n = SONGS.filter((s) => !s.secret && d.songs[s.id]).length, at = Math.min(STORY.length, Math.floor(n / NEED));
  return { at, k: at < STORY.length ? n % NEED : 0 };
}

// base64 only takes plain ASCII, and the ♯ of a chord is not
export const pack = (d = progress) => btoa(JSON.stringify(d).replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
export const unpack = (code) => { try { return clean(JSON.parse(atob(code.replaceAll('-', '+').replaceAll('_', '/')))); } catch { return null; } };
export function restore(code) {
  const copy = unpack(code);
  if (!copy) return false;
  Object.assign(progress, merge(progress, copy));
  save();
  return true;
}
