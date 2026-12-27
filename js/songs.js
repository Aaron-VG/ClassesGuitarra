// The songbook, easiest first within each group.
// `lines`: lyrics with [chord] where it changes. Only for traditional or public-domain songs.
// `sections`: chords in playing order, no words. For songs under copyright.
// `capo`: the fret that puts these shapes in the key of the record.
import { NAME } from './personal.js';

export const GROUPS = ['Springsteen', 'Old songs, two of them recorded by Springsteen'];
export const SONGS = [
  {
    id: 'born-in-the-usa', group: 0, title: 'Born in the U.S.A.', by: 'Bruce Springsteen', capo: 2, look: 'red stripes',
    tip: 'Two chords for the whole song. Stay four bars on each one.',
    sections: [['All the way through', 'A D A D A D A D']],
  },
  {
    id: 'hungry-heart', group: 0, title: 'Hungry Heart', by: 'Bruce Springsteen', capo: 1, look: 'blue dots',
    tip: 'The same four chords go round and round, verse and chorus.',
    sections: [['Verse', 'C Am Dm G C Am Dm G'], ['Chorus', 'C Am Dm G C Am Dm G']],
  },
  {
    id: 'the-river', group: 0, title: 'The River', by: 'Bruce Springsteen', look: 'honey waves',
    tip: 'One bar for each chord. Pick the verses softly and strum the chorus.',
    sections: [['Intro', 'Em G D C Am G C C'], ['Verse', 'Em G D C Em G C G C C G Em Am Am G C'], ['Chorus', 'Em C D G Em C D C']],
  },
  {
    id: 'dancing-in-the-dark', group: 0, title: 'Dancing in the Dark', by: 'Bruce Springsteen', capo: 4, look: 'ink rays',
    tip: 'G to Em is most of the song. Get that one smooth first.',
    sections: [['Verse', 'G Em G Em G Em G Em C Am C Am G Em G D'], ['Chorus', 'D C Am C Am G'], ['Bridge', 'Em G C D Em G C D']],
  },
  {
    id: 'happy-birthday', group: 1, title: 'Happy Birthday', by: `For ${NAME}`, look: 'blue rays',
    tip: 'Three beats to the bar, like a waltz.',
    lines: ['Happy [G]birthday to [D]you,', 'happy [D]birthday to [G]you,', `happy [G]birthday, dear [C]${NAME},`, 'happy [G]birthday [D]to [G]you!'],
  },
  {
    id: 'pay-me-my-money-down', group: 1, title: 'Pay Me My Money Down', by: 'Traditional. On Springsteen’s Seeger Sessions', look: 'honey stripes',
    tip: 'A dockers’ work song with two chords. Play it loud.',
    lines: ['[G]Pay me, oh pay me,', 'pay me my [D]money down,', '[D]pay me or go to jail,', 'pay me my [G]money down.', 'I [G]thought I heard the captain say,', 'pay me my [D]money down,', '[D]tomorrow is our sailing day,', 'pay me my [G]money down.'],
  },
  {
    id: 'o-mary-dont-you-weep', group: 1, title: 'O Mary, Don’t You Weep', by: 'Traditional. On Springsteen’s Seeger Sessions', look: 'ink dots',
    tip: 'Good practice for Am to E, a change you will meet everywhere.',
    lines: ['[Am]If I could I [E]surely would', 'stand on the rock where [Am]Moses stood.', '[Dm]Pharaoh’s army got [Am]drownded,', '[E]O Mary, don’t you [Am]weep.', '[Am]O Mary, don’t you [E]weep, don’t you mourn,', 'O Mary, don’t you [Am]weep, don’t you mourn.', '[Dm]Pharaoh’s army got [Am]drownded,', '[E]O Mary, don’t you [Am]weep.'],
  },
  {
    id: 'rising-sun', group: 1, title: 'House of the Rising Sun', by: 'Traditional', look: 'red waves',
    tip: 'The F is the hard one. If it won’t ring, take it to the chord workshop.',
    lines: ['There [Am]is a [C]house in [D]New Or[F]leans', 'they [Am]call the [C]Rising [E]Sun,', 'and it’s [Am]been the [C]ruin of [D]many a poor [F]boy,', 'and [Am]God, I [E]know I’m [Am]one.'],
  },
];

// One list of rows for both kinds of song: { label } or { cells: [{ chord?, text }] }
export function rowsOf(song) {
  if (song.lines) {
    return song.lines.map((l) => ({ cells: l.split(/(?=\[)/).map((p) => { const m = p.match(/^\[(.+?)\](.*)$/); return m ? { chord: m[1], text: m[2] } : { text: p }; }) }));
  }
  return song.sections.flatMap(([label, chords]) => [{ label }, { chart: true, cells: chords.split(' ').map((chord) => ({ chord, text: '' })) }]);
}
export const chordsOf = (song) => [...new Set(rowsOf(song).flatMap((r) => r.cells ?? []).flatMap((c) => c.chord ?? []))];
