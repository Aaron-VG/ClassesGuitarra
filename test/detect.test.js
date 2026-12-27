import test from 'node:test';
import assert from 'node:assert/strict';
import { CHORDS, OPEN, notesOf, strum } from '../js/music.js';
import { chroma, nameChord, pitch, wrongNote } from '../js/detect.js';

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

test('one string is not mistaken for a chord', () => {
  for (const n of OPEN) {
    for (let fret = 0; fret < 4; fret++) {
      for (let seed = 1; seed < 8; seed++) assert.equal(hear(strum([n + fret], SR, { rand: seeded(n * seed) })).id, null);
    }
  }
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
