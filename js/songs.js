// The songbook, easiest first within each group.
// `lines`: lyrics with [chord] where it changes. Only for traditional or public-domain songs.
// `sections`: chords in playing order, no words. For songs under copyright.
// `es`: the translation, line by line. `about`: what the song says, in our own words, when we cannot print it.
// `tip`: a chord in braces, like {Am}, is shown in the notation he has chosen.
// `video`: a YouTube id, from the artist's own channel or the original broadcaster.
// `capo`: the fret that puts these shapes in the key of the record.
import { NAME } from './personal.js';

export const GROUPS = ['Springsteen', 'De toda la vida (dos las grabó Springsteen)'];
export const SONGS = [
  {
    id: 'born-in-the-usa', video: 'EPhWR4d3FJQ', group: 0, title: 'Born in the U.S.A.', by: 'Bruce Springsteen', capo: 2, look: 'red stripes',
    tip: 'Dos acordes para toda la canción. Cuatro compases en cada uno.',
    about: 'Un veterano de Vietnam vuelve a casa y se encuentra sin trabajo y sin nadie que le ayude. El estribillo suena a himno, pero la letra es una queja amarga.',
    sections: [['De principio a fin', 'A D A D A D A D']],
  },
  {
    id: 'hungry-heart', video: 'boJhWtw-6Gg', group: 0, title: 'Hungry Heart', by: 'Bruce Springsteen', capo: 1, look: 'blue dots',
    tip: 'Los mismos cuatro acordes dan vueltas todo el rato, en la estrofa y en el estribillo.',
    about: 'Un hombre sale un día de casa, deja a su familia y no vuelve. Y es que, por mucho que uno corra, siempre le falta algo.',
    sections: [['Estrofa', 'C Am Dm G C Am Dm G'], ['Estribillo', 'C Am Dm G C Am Dm G']],
  },
  {
    id: 'the-river', video: 'y7BUXRsTbvI', group: 0, title: 'The River', by: 'Bruce Springsteen', look: 'honey waves',
    tip: 'Un compás por acorde. Arpegia suave las estrofas y rasguea el estribillo.',
    about: 'Una pareja muy joven se casa deprisa porque ella está embarazada. El trabajo se acaba y el río al que iban de novios les recuerda lo que soñaban ser.',
    sections: [['Intro', 'Em G D C Am G C C'], ['Estrofa', 'Em G D C Em G C G C C G Em Am Am G C'], ['Estribillo', 'Em C D G Em C D C']],
  },
  {
    id: 'dancing-in-the-dark', video: '129kuDCQtHs', group: 0, title: 'Dancing in the Dark', by: 'Bruce Springsteen', capo: 4, look: 'ink rays',
    tip: 'Pasar de {G} a {Em} es casi toda la canción. Empieza por coger soltura con ese cambio.',
    about: 'Alguien harto de sí mismo y de su rutina busca una chispa que lo ponga otra vez en marcha.',
    sections: [['Estrofa', 'G Em G Em G Em G Em C Am C Am G Em G D'], ['Estribillo', 'D C Am C Am G'], ['Puente', 'Em G C D Em G C D']],
  },
  {
    id: 'cumpleanos-feliz', group: 1, title: 'Cumpleaños feliz', by: `Para ${NAME}`, look: 'blue rays',
    tip: 'Tres tiempos por compás, como un vals.',
    lines: ['Cumple[G]años fe[D]liz,', 'cumple[D]años fe[G]liz,', `te de[G]seamos, [C]${NAME},`, 'cumple[G]años [D]fe[G]liz.'],
  },
  {
    id: 'pay-me-my-money-down', video: 'LM1aeZlzIGU', group: 1, title: 'Pay Me My Money Down', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'honey stripes',
    tip: 'Una canción de estibadores con dos acordes. Tócala con ganas.',
    es: ['Págame, venga, págame,', 'págame mi dinero,', 'págame o ve a la cárcel,', 'págame mi dinero.', 'Me pareció oír decir al capitán:', 'págame mi dinero,', 'mañana es el día de zarpar,', 'págame mi dinero.'],
    lines: ['[G]Pay me, oh pay me,', 'pay me my [D]money down,', '[D]pay me or go to jail,', 'pay me my [G]money down.', 'I [G]thought I heard the captain say,', 'pay me my [D]money down,', '[D]tomorrow is our sailing day,', 'pay me my [G]money down.'],
  },
  {
    id: 'o-mary-dont-you-weep', video: 'tebjshm7f_I', group: 1, title: 'O Mary, Don’t You Weep', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'ink dots',
    tip: 'Muy buena para practicar el cambio de {Am} a {E}, que sale en mil canciones.',
    es: ['Si pudiera, de verdad que lo haría:', 'subirme a la roca donde estuvo Moisés.', 'El ejército del faraón se ahogó.', 'Oh, María, no llores.', 'Oh, María, no llores, no te lamentes,', 'oh, María, no llores, no te lamentes.', 'El ejército del faraón se ahogó.', 'Oh, María, no llores.'],
    lines: ['[Am]If I could I [E]surely would', 'stand on the rock where [Am]Moses stood.', '[Dm]Pharaoh’s army got [Am]drownded,', '[E]O Mary, don’t you [Am]weep.', '[Am]O Mary, don’t you [E]weep, don’t you mourn,', 'O Mary, don’t you [Am]weep, don’t you mourn.', '[Dm]Pharaoh’s army got [Am]drownded,', '[E]O Mary, don’t you [Am]weep.'],
  },
  {
    id: 'rising-sun', video: 'yxrz00XSOAo', group: 1, title: 'House of the Rising Sun', by: 'Tradicional', look: 'red waves',
    tip: 'Lo difícil es el {F}. Si se te resiste, practícalo en Acordes.',
    es: ['Hay una casa en Nueva Orleans', 'a la que llaman el Sol Naciente,', 'y ha sido la ruina de muchos pobres chicos,', 'y bien sabe Dios que yo soy uno de ellos.'],
    lines: ['There [Am]is a [C]house in [D]New Or[F]leans', 'they [Am]call the [C]Rising [E]Sun,', 'and it’s [Am]been the [C]ruin of [D]many a poor [F]boy,', 'and [Am]God, I [E]know I’m [Am]one.'],
  },
];

// One list of rows for both kinds of song: { label } or { cells: [{ chord?, text }] }
export function rowsOf(song) {
  if (song.lines) {
    return song.lines.map((l, i) => ({ es: song.es?.[i], cells: l.split(/(?=\[)/).map((p) => { const m = p.match(/^\[(.+?)\](.*)$/); return m ? { chord: m[1], text: m[2] } : { text: p }; }) }));
  }
  return song.sections.flatMap(([label, chords]) => [{ label }, { chart: true, cells: chords.split(' ').map((chord) => ({ chord, text: '' })) }]);
}
export const chordsOf = (song) => [...new Set(rowsOf(song).flatMap((r) => r.cells ?? []).flatMap((c) => c.chord ?? []))];
