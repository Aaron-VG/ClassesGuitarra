// The songbook, easiest first within each group.
// `lines`: lyrics with [chord] where it changes. Only for traditional or public-domain songs.
// `sections`: chords in playing order, no words. For songs under copyright.
// `es`: the translation, line by line. `about`: what the song says, in our own words, when we cannot print it.
// `tip`: a chord in braces, like {Am}, is shown in the notation he has chosen.
// `video`: a YouTube id, from the artist's own channel or the original broadcaster.
// `capo`: the fret that puts these shapes in the key of the record.
import { NAME } from './personal.js';

export const GROUPS = ['Springsteen', 'Tradicionales que grabó Springsteen', 'De toda la vida', 'Canción secreta'];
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
    id: 'cumpleanos-feliz', group: 2, title: 'Cumpleaños feliz', by: `Para ${NAME}`, look: 'blue rays',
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
    id: 'jesse-james', video: 'Hn9hr0RbFCU', group: 1, title: 'Jesse James', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'red dots',
    tip: 'Una de forajidos. El Mr. Howard de la letra es el propio Jesse, que vivía escondido con ese nombre.',
    es: ['Jesse James era un muchacho', 'que mató a muchos hombres', 'y asaltó el tren de Glendale.', 'Robaba a los ricos', 'y daba a los pobres,', 'tenía buena mano, corazón y cabeza.', 'El pobre Jesse tenía una mujer', 'que lloró su muerte', 'y tres hijos muy valientes,', 'pero ese cobarde miserable', 'que disparó a Mr. Howard', 'ha llevado al pobre Jesse a la tumba.'],
    lines: ['[D]Jesse James was a lad', 'that [G]killed many a [D]man,', 'he robbed the Glendale [A]train.', 'He [D]stole from the rich', 'and he [G]gave to the [D]poor,', 'he’d a hand and a [A]heart and a [D]brain.', 'Poor [G]Jesse had a wife', 'to [D]mourn for his life,', 'three children, they were [A]brave,', 'but that [D]dirty little coward', 'that [G]shot Mr. [D]Howard', 'has laid poor [A]Jesse in his [D]grave.'],
  },
  {
    id: 'john-henry', video: 'bqxjHzff-Qo', group: 1, title: 'John Henry', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'blue stripes',
    tip: 'Un obrero del ferrocarril reta a una máquina de vapor. Rasguea seco, como martillazos.',
    es: ['John Henry era un niño pequeño', 'sentado en las rodillas de su padre.', 'Cogió un martillo y un trocito de acero', 'y dijo: «El martillo será mi muerte, Señor, Señor,', 'el martillo será mi muerte».', 'John Henry le dijo a su capataz:', '«Un hombre no es más que un hombre,', 'pero antes de que me gane esa máquina de vapor', 'moriré con un martillo en la mano, Señor, Señor,', 'moriré con un martillo en la mano».'],
    lines: ['[D]John Henry was a little baby,', 'sitting on his daddy’s [A]knee.', 'He [D]picked up a hammer and a [G]little piece of steel,', 'said, “[D]Hammer’s gonna [A]be the death of [D]me, Lord, [G]Lord,', '[D]hammer’s gonna [A]be the death of [D]me.”', '[D]John Henry told his captain,', '“A man ain’t nothing but a [A]man,', 'but be[D]fore I let that steam drill [G]beat me down', 'I’ll [D]die with a [A]hammer in my [D]hand, Lord, [G]Lord,', 'I’ll [D]die with a [A]hammer in my [D]hand.”'],
  },
  {
    id: 'shenandoah', video: 'fKI5_IRVeDM', group: 1, title: 'Shenandoah', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'blue waves',
    tip: 'Lenta y con mucho aire. Deja sonar cada acorde hasta el siguiente.',
    es: ['Oh, Shenandoah, cuánto deseo oírte.', 'Lejos, río que ruedas.', 'Oh, Shenandoah, cuánto deseo oírte.', 'Lejos, partimos lejos,', 'al otro lado del ancho Misuri.'],
    lines: ['Oh, [G]Shenandoah, I [C]long to [G]hear you,', 'a[C]way, you rolling [G]river.', 'Oh, [C]Shenandoah, I long to [G]hear you,', 'away, we’re bound a[Em]way,', 'a[G]cross the [D]wide Mis[G]souri.'],
  },
  {
    id: 'the-saints', video: 'i6eKkirEcgE', group: 1, title: 'When the Saints Go Marching In', by: 'Tradicional. Springsteen la grabó en directo en Dublín', look: 'honey rays',
    tip: 'Tres acordes. Él la toca muy lenta; tú, como te pida el cuerpo.',
    es: ['Oh, cuando los santos entren desfilando,', 'oh, cuando los santos entren desfilando,', 'oh, Señor, quiero estar entre ellos', 'cuando los santos entren desfilando.'],
    lines: ['Oh, when the [G]saints go marching in,', 'oh, when the saints go marching [D]in,', 'oh Lord, I [G]want to be in that [C]number', 'when the [G]saints go [D]marching [G]in.'],
  },
  {
    id: 'rising-sun', video: 'yxrz00XSOAo', group: 2, title: 'House of the Rising Sun', by: 'Tradicional', look: 'red waves',
    tip: 'Lo difícil es el {F}. Si se te resiste, practícalo en Acordes.',
    es: ['Hay una casa en Nueva Orleans', 'a la que llaman el Sol Naciente,', 'y ha sido la ruina de muchos pobres chicos,', 'y bien sabe Dios que yo soy uno de ellos.'],
    lines: ['There [Am]is a [C]house in [D]New Or[F]leans', 'they [Am]call the [C]Rising [E]Sun,', 'and it’s [Am]been the [C]ruin of [D]many a poor [F]boy,', 'and [Am]God, I [E]know I’m [Am]one.'],
  },
  {
    id: 'midnight-special', video: 'WmYb_Aoc6uA', group: 2, title: 'Midnight Special', by: 'Tradicional. También la grabó la Creedence', look: 'ink stripes',
    tip: 'La cantaban los presos: el Midnight Special era un tren, y su luz traía suerte.',
    es: ['Te levantas por la mañana cuando suena la campana,', 'miras la mesa y ves la misma porquería de siempre.', 'Que el Midnight Special me ilumine con su luz,', 'que el Midnight Special me ilumine con su luz de amor eterno.'],
    lines: ['Well, you [C]get up in the morning when the ding-dong [G]rings,', 'you [D]look at the table, see the same damn [G]thing.', 'Let the Mid[C]night Special shine her light on [G]me,', 'let the Mid[D]night Special shine her ever-loving light on [G]me.'],
  },
  {
    id: 'red-river-valley', video: 'TM54-ZRd-9k', group: 2, title: 'Red River Valley', by: 'Tradicional. También la grabó Woody Guthrie', look: 'red rays',
    tip: 'Una de vaqueros, tranquila, para tocar junto al fuego.',
    es: ['Dicen que te marchas de este valle.', 'Echaremos de menos tus ojos brillantes y tu dulce sonrisa,', 'porque dicen que te llevas el sol', 'que alumbró un tiempo nuestro camino.', 'Ven y siéntate a mi lado si me quieres,', 'no tengas prisa por decirme adiós.', 'Recuerda siempre el valle del río Rojo', 'y al vaquero que tanto te quiso.'],
    lines: ['From this [G]valley they say you are going,', 'we will miss your bright eyes and sweet [D]smile,', 'for they [G]say you are taking the [C]sunshine', 'that has [D]brightened our pathway a[G]while.', 'Come and [G]sit by my side if you love me,', 'do not hasten to bid me a[D]dieu,', 'but re[G]member the Red River [C]Valley', 'and the [D]cowboy who loved you so [G]true.'],
  },
  {
    id: 'amazing-grace', video: 'JLCBdce1KB8', group: 2, title: 'Amazing Grace', by: 'Tradicional, con letra de John Newton. También la grabó Johnny Cash', look: 'honey dots',
    tip: 'Tres tiempos por compás, sin prisa.',
    es: ['Gracia asombrosa, qué dulce sonido', 'el que salvó a un desdichado como yo.', 'Estuve perdido, pero me han encontrado;', 'estaba ciego, pero ahora veo.'],
    lines: ['A[G]mazing grace, how [C]sweet the [G]sound', 'that saved a wretch like [D]me.', 'I [G]once was lost, but [C]now am [G]found,', 'was [Em]blind, but [D]now I [G]see.'],
  },
  {
    // Shown as a mystery sleeve until he finishes any song. The words are the family's; the chords were worked out from a home recording.
    id: 'el-campeon', secret: true, group: 3, title: 'Chico es un campeón', by: `La cantaba ${NAME}`, look: 'ink waves',
    tip: 'Los acordes están sacados de oído. El que se la sabe de verdad eres tú.',
    lines: ['[Am]Chico es un [E]campeón,', 'un [C]día un tigre ma[Am]tó.', 'Y [C]todo el mundo [E]dice:', '[Am]chico es un [E]campeón,', 'un [Am]día un [E]tigre ma[Am]tó.'],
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
