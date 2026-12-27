import test from 'node:test';
import assert from 'node:assert/strict';
import { CHORDS, OPEN, notesOf, shift, strum } from '../js/music.js';
import { Onsets, chroma, nameChord, pitch, rms, wrongNote } from '../js/detect.js';
import { LEVELS, SONGS, chordsOf, difficulty, rowsOf } from '../js/songs.js';
import { CHOSEN, STORY, SURPRISES } from '../js/personal.js';
import { parse, timeOf } from '../js/rhythm.js';
import { NEED, clean, merge, pack, stage, unpack } from '../js/store.js';

const SR = 48000;
function seeded(s) { return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
const noisy = (buf, level, rand) => buf.map((x) => x + (rand() * 2 - 1) * level);
const hear = (buf) => nameChord(chroma(buf.slice(9600, 9600 + 8192), SR));

for (const [id, c] of Object.entries(CHORDS)) {
  test(`hears ${id}, also slightly out of tune, in a noisy room`, () => {
    for (let seed = 1; seed <= 25; seed++) {
      const rand = seeded(seed * 7919);
      const notes = notesOf(c.frets).map((n) => (n == null ? n : n + (rand() - 0.5) * 0.3));
      const got = hear(noisy(strum(notes, SR, { rand }), 0.02, rand));
      assert.equal(got.id, id, `seed ${seed}: ${got.ranked.slice(0, 3).map((r) => r.id + ' ' + r.score.toFixed(2))}`);
    }
  });
}

test('one string is not mistaken for a chord, 98 times in 100 in a noisy room', () => {
  let wrong = 0, tried = 0;
  for (const n of OPEN) {
    for (let fret = 0; fret < 5; fret++) {
      for (let seed = 1; seed <= 16; seed++) {
        const rand = seeded(n * 1009 + fret * 101 + seed);
        tried++;
        if (hear(noisy(strum([n + fret], SR, { rand, seconds: 0.5 }), seed % 2 ? 0.02 : 0, rand)).id) wrong++;
      }
    }
  }
  assert.ok(wrong / tried < 0.02, `${wrong} of ${tried}`);
});

test('names every fretted note on every string to within 15 cents', () => {
  OPEN.forEach((open, s) => {
    for (let fret = 0; fret <= 5; fret++) {
      const p = pitch(strum([open + fret], SR, { rand: seeded(s * 10 + fret + 1) }).slice(6000, 6000 + 4096), SR);
      assert.ok(p && Math.abs(p.midi - open - fret) < 0.15, `string ${s} fret ${fret}: ${p?.midi}`);
    }
  });
});

test('silence and noise have no pitch', () => {
  assert.equal(pitch(new Float32Array(4096), SR), null);
  const r = seeded(3);
  assert.equal(pitch(new Float32Array(4096).map(() => r() - 0.5), SR), null);
});

test('a wrong finger is not accepted as the chord that was asked for', () => {
  const wrong = [['E', [0, 2, 2, 0, 0, 0]], ['Am', [-1, 0, 2, 2, 2, 0]], ['A', [-1, 0, 2, 2, 1, 0]], ['D', [-1, -1, 0, 2, 3, 1]]];
  for (const [asked, frets] of wrong) {
    for (let seed = 1; seed < 20; seed++) assert.notEqual(hear(strum(notesOf(frets), SR, { rand: seeded(seed * 31) })).id, asked);
  }
});

test('finds which finger was lifted at least 9 times in 10, and never blames a correct chord', () => {
  let found = 0, tried = 0;
  for (const [id, { frets }] of Object.entries(CHORDS)) {
    for (let seed = 1; seed <= 20; seed++) {
      const play = (fr, k) => {
        const rand = seeded(seed * 7919 + k);
        const notes = notesOf(fr).map((n) => (n == null ? n : n + (rand() - 0.5) * 0.3));
        return chroma(noisy(strum(notes, SR, { rand }), 0.02, rand).slice(9600, 9600 + 8192), SR).peaks;
      };
      assert.equal(wrongNote(play(frets, 0), frets), null, `${id} blamed, seed ${seed}`);
      frets.forEach((f, s) => {
        if (f <= 0) return;
        const w = wrongNote(play(frets.map((x, i) => (i === s ? 0 : x)), s + 1), frets);
tried++;
        if (w?.string === s) found++;
      });
    }
  }
  assert.ok(found / tried >= 0.9, `${found} of ${tried}`);
});

test('every song uses only chords the site can teach', () => {
  for (const s of SONGS) for (const c of chordsOf(s)) assert.ok(CHORDS[c], `${s.title}: ${c}`);
});

test('hears the right shapes when the capo is on', () => {
  for (const s of SONGS.filter((x) => x.capo)) {
    for (const c of chordsOf(s)) {
      for (let seed = 1; seed <= 15; seed++) {
        const buf = strum(notesOf(CHORDS[c].frets).map((n) => n && n + s.capo), SR, { rand: seeded(seed * 613) });
        assert.equal(shift(hear(buf).id, -s.capo), c, `${s.title} ${c}`);
      }
    }
  }
});

test('every translation matches its song line by line', () => {
  for (const s of SONGS.filter((x) => x.text)) for (const r of rowsOf(s)) if (r.cells) assert.ok(r.es, `${s.title}: ${r.cells.map((c) => c.text).join('')}`);
});

test('every song has its own id and every hidden joke belongs to a song', () => {
  const ids = SONGS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of Object.keys(SURPRISES)) assert.ok(ids.includes(id), id);
});

test('progress survives a trip through a link and merging never loses anything', () => {
  const a = clean({ opened: true, songs: { 'the-river': 2 }, chords: { Am: 30, 'F♯m': 4 }, spots: { 'jesse-james': [12, false] }, days: { '2026-12-27': 18 }, slow: ['Am', 'F'] });
  const b = clean({ secret: true, songs: { 'the-river': 1, 'rising-sun': 3 }, chords: { Am: 5, F: 2 }, spots: { 'jesse-james': [4, true] } });
  assert.deepEqual(unpack(pack(a)), a);
  const m = merge(a, b);
  assert.deepEqual(m.songs, { 'the-river': 2, 'rising-sun': 3 });
  assert.deepEqual(m.chords, { Am: 30, 'F♯m': 4, F: 2 });
  assert.deepEqual(m.spots, { 'jesse-james': [12, false] });
  assert.ok(m.opened && m.secret);
  assert.deepEqual(merge(m, b), m);
});

test('he decides what is completed: a completed song stops being the one he is learning, also in a copy', () => {
  assert.deepEqual(clean({ songs: { stay: 3, 'the-river': 1 } }).done, ['stay']); // learned under the old rule
  assert.deepEqual(clean({ songs: { stay: 3 }, done: [] }).done, []);
  const a = clean({ focus: 'stay', done: ['the-river', 'nope', 'the-river'] }), b = clean({ focus: 'clementine', done: ['stay'] });
  assert.deepEqual([a.focus, a.done], ['stay', ['the-river']]);
  assert.deepEqual([merge(a, b).focus, merge(a, b).done], ['clementine', ['the-river', 'stay']]);
  assert.equal(clean({ focus: 'stay', done: ['stay'] }).focus, null);
  assert.equal(clean({ focus: '<b>' }).focus, null);
});

test('two easy chords are easy, barres are hard', () => {
  const level = (id) => LEVELS[difficulty(SONGS.find((s) => s.id === id)).level];
  assert.equal(level('clementine'), 'Fácil');
  assert.equal(level('knockin-on-heavens-door'), 'Media');
  assert.equal(level('give-a-little-bit'), 'Difícil');
});

test('a broken or tampered link cannot put anything strange in his progress', () => {
  assert.equal(unpack('not a copy'), null);
  const bad = clean({ songs: { '<img>': 3, 'the-river': '<b>', 'rising-sun': -1 }, chords: { constructor: 9, Am: 1.5 }, spots: { 'the-river': ['x'] }, slow: ['Am', '<i>'], days: { nope: 3 } });
  assert.deepEqual(bad, clean({}));
});

test('the songbook has at least 30 songs, his chosen ones are in it, and every chord has a drawing', () => {
  assert.ok(SONGS.filter((s) => !s.secret).length >= 30);
  for (const id of CHOSEN) assert.ok(SONGS.some((s) => s.id === id && !s.secret), id);
  for (const s of SONGS) for (const c of chordsOf(s)) assert.ok(CHORDS[c], `${s.id}: ${c}`);
  for (const { place, steps } of STORY) assert.equal(steps.length, NEED, place);
});

test('any three different songs move him on, and repeating one does not', () => {
  const [a, b, c] = [SONGS[30], SONGS[2], SONGS[17]].map((s) => s.id), at = (songs) => stage(clean({ songs }));
  assert.deepEqual(at({}), { at: 0, k: 0 });
  assert.deepEqual(at({ [a]: 9 }), { at: 0, k: 1 });
  assert.deepEqual(at({ [a]: 1, [b]: 1, [c]: 1 }), { at: 1, k: 0 });
  assert.equal(at(Object.fromEntries(SONGS.map((s) => [s.id, 1]))).at, STORY.length);
});

// Strums one second apart. The two low strings are a little out of tune with each other, so the volume swells
test('counts each strum once, although ringing strings swell on their own', () => {
  const rand = seeded(42), n = SR * 11, x = new Float32Array(n);
  for (let k = 0; k < 10; k++) {
    const at = (k + 0.5) * SR;
    const click = strum([64, 67, 72], SR, { rand });
    for (let i = 0; i < SR * 0.97; i++) {
      const t = i / SR, fade = Math.exp(-t * 0.8) * Math.min(1, t * 200, (0.97 - t) * 30);
      x[at + i] += 0.1 * fade * (Math.sin(2 * Math.PI * 110 * t) + 0.8 * Math.sin(2 * Math.PI * 114 * t)) + 0.6 * (click[i] ?? 0) * Math.min(1, (0.97 - t) * 30);
    }
  }
  const onsets = new Onsets(), heard = [];
  for (let end = 8192; end < n; end += 1200) {
    const buf = x.subarray(end - 8192, end);
    if (onsets.hears(buf, rms(buf, 7168), (end / SR) * 1000)) heard.push(end / SR);
  }
  assert.equal(heard.length, 10, heard.map((h) => h.toFixed(2)).join(' '));
  heard.forEach((h, k) => assert.ok(h - (k + 0.5) > -0.01 && h - (k + 0.5) < 0.15));
});

test('every rhythm is a whole bar that starts with a down stroke, and swing only delays the second half of a beat', () => {
  for (const s of SONGS) {
    assert.match(s.strum, /^D[DU.]+ \d+( ~| 6\/8)?$/, s.id);
    const { cells, bpm, six } = parse(s.strum);
    assert.ok([6, 8].includes(cells.length) && bpm >= 60 && bpm <= 210, s.id);
    if (six) assert.equal(cells.length, 6, s.id);
    else cells.forEach((c, i) => assert.notEqual(c, i % 2 ? 'D' : 'U', `${s.id}: down on the beat, up between beats`));
  }
  const at = (strum) => [0, 1, 2, 8].map((i) => +timeOf(parse(strum), i).toFixed(3));
  assert.deepEqual(at('D.DU.UDU 120'), [0, 0.25, 0.5, 2]);
  assert.deepEqual(at('D.DUDUDU 120 ~'), [0, 0.333, 0.5, 2]);
});
