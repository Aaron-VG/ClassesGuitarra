// The songbook. Which songs come first for him is in personal.js (CHOSEN); the rest are his library.
// `text`: the whole lyrics, one line each: words with [chord] where it changes | translation. `# Name` starts a part,
//   `= Name` plays an earlier part again. Only for traditional or public-domain songs. `lines` is the same without translation.
// `sections`: every chord in playing order, no words, for songs under copyright. A name on its own repeats that part.
// `sheet`: a page with the full words and chords, in the same shapes and capo. `about`: what the song says, in our own words.
// `tip`: a chord in braces, like {Am}, is shown in the notation he has chosen.
// `video`: a YouTube id, from the artist's own channel or the original broadcaster.
// `strum`: one bar of strumming and its speed, explained in rhythm.js. Each one comes from a sheet, a lesson
//   or the record itself: RITMOS.md says which. Do not make one up.
// `capo`: the fret that puts these shapes in the key of the record.
import { NAME } from './personal.js';
import { parse, timeOf } from './rhythm.js';

export const SONGS = [
  {
    id: 'stay', video: 'CSoPkhwflqE', title: 'Stay', by: 'Jackson Browne', look: 'honey dots', strum: 'D.DUD.DU 107',
    sheet: 'https://tabs.ultimate-guitar.com/tab/jackson-browne/stay-chords-62671',
    tip: 'Casi toda la canción es la misma rueda: {G}, {Em}, {C} y {D}. El {B} solo sale una vez, en el solo.',
    about: 'Se acaba el concierto y nadie quiere irse a casa: le pide al público que se quede un poco más, solo una canción.',
    sections: [['Estrofa 1', 'D G Em C D G Em C D G Em C D G Em C D G Em C D G Em C D G Em C D Em G Em C D G Em C D G Em C D Em'], ['Solo', 'B Em A D'], ['Estrofa 2', 'G Em C D G Em C D G Em C D G Em C D G Em C D G Em C D G Em C D Em'], ['Final', 'G Em C D G']],
  },
  {
    id: 'give-a-little-bit', video: 'SHN2PECP2wU', title: 'Give a Little Bit', by: 'Supertramp', look: 'blue rays', strum: 'D.D.D.DU 180',
    sheet: 'https://tabs.ultimate-guitar.com/tab/supertramp/give-a-little-bit-chords-1012066',
    tip: 'Va casi toda con {D}, {A} y {G}. Lo nuevo son el {Bm} y el {F♯m}, con cejilla: practícalos antes en Acordes. En la hoja verás algún acorde con más adornos; aquí van los sencillos.',
    about: 'Da un poquito de tu cariño y te daré un poquito del mío: hay mucha gente sola que lo necesita.',
    sections: [['Intro', 'A D A D G A G A G D A D G A G A G'], ['Estrofa', 'D A D G A G A G D A D G A G A G Bm E G A'], ['Estrofa'], ['Puente', 'F♯m Bm F♯m Bm F♯m G C G A'], ['Solo de saxo', 'A A A'], ['Última estrofa', 'D A D G A G A G D A D G A G A G Bm E G C G A'], ['Estribillo', 'A D G A G D C G D G A G D C G D G A G D C G D G A G D C G D'], ['Final', 'C G D C G D C G Am G A D G A G D']],
  },
  {
    id: 'pay-me-my-money-down', video: 'LM1aeZlzIGU', title: 'Pay Me My Money Down', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'red stripes', strum: 'D.DU.UDU 177 ~',
    tip: 'Una canción de estibadores con dos acordes. Tócala con ganas.',
    text: `
# Estribillo
[G]Pay me, oh pay me, | Págame, venga, págame,
pay me my [D]money down, | págame mi dinero,
[D]pay me or go to jail, | págame o ve a la cárcel,
pay me my [G]money down. | págame mi dinero.
# Estrofa 1
I [G]thought I heard the captain say, | Me pareció oír decir al capitán:
pay me my [D]money down, | págame mi dinero,
[D]tomorrow is our sailing day, | mañana es el día de zarpar,
pay me my [G]money down. | págame mi dinero.
= Estribillo
# Estrofa 2
The [G]very next day we cleared the bar, | Al día siguiente dejamos atrás la barra del puerto,
pay me my [D]money down, | págame mi dinero,
he [D]knocked me down with the end of a spar, | y me tumbó de un golpe con la punta de un palo,
pay me my [G]money down. | págame mi dinero.
= Estribillo
# Estrofa 3
I [G]wish I was Mr. Howard’s son, | Ojalá fuera el hijo de Mr. Howard,
pay me my [D]money down, | págame mi dinero,
[D]sit in the house and drink good rum, | sentado en casa bebiendo buen ron,
pay me my [G]money down. | págame mi dinero.
= Estribillo
`,
  },
  {
    id: 'clementine', video: '0OiBQeHtAE8', title: 'Oh My Darling, Clementine', by: 'Tradicional. También la grabó Pete Seeger', look: 'blue dots', strum: 'D.D.DU 100',
    tip: 'Solo dos acordes y tres tiempos por compás. Del Oeste, para empezar con buen pie.',
    text: `
# Estrofa 1
In a [G]cavern, in a canyon, | En una cueva, en un cañón,
excavating for a [D]mine, | excavando una mina,
dwelt a [D]miner, forty-[G]niner, | vivía un minero del cuarenta y nueve
and his [D]daughter Clemen[G]tine. | con su hija Clementine.
# Estribillo
Oh my [G]darling, oh my darling, | Ay, mi vida, ay, mi vida,
oh my darling Clemen[D]tine, | ay, mi vida, Clementine,
you are [D]lost and gone for[G]ever, | te he perdido para siempre,
dreadful [D]sorry, Clemen[G]tine. | cuánto lo siento, Clementine.
# Estrofa 2
Light she [G]was and like a fairy, | Era ligera como un hada
and her shoes were number [D]nine; | y calzaba un número enorme;
herring [D]boxes without [G]topses, | unas cajas de arenques sin tapa
sandals [D]were for Clemen[G]tine. | eran las sandalias de Clementine.
= Estribillo
# Estrofa 3
Drove she [G]ducklings to the water | Llevaba los patitos al agua
every morning just at [D]nine, | cada mañana a las nueve,
hit her [D]foot against a [G]splinter, | tropezó con una astilla
fell in[D]to the foaming [G]brine. | y se cayó al agua espumosa.
= Estribillo
# Estrofa 4
Ruby [G]lips above the water, | Labios de rubí sobre el agua
blowing bubbles soft and [D]fine; | soplando burbujas finas;
but a[D]las, I was no [G]swimmer, | pero, ay, yo no sabía nadar,
so I [D]lost my Clemen[G]tine. | y así perdí a mi Clementine.
= Estribillo
`,
  },
  {
    id: 'born-in-the-usa', video: 'EPhWR4d3FJQ', title: 'Born in the U.S.A.', by: 'Bruce Springsteen', capo: 2, look: 'honey waves', strum: 'D.D.DUDU 122',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/born-in-the-usa-chords-2020325',
    tip: 'Solo dos acordes en toda la canción. Cada casilla dura dos compases.',
    about: 'Un veterano de Vietnam vuelve a casa y se encuentra sin trabajo y sin nadie que le ayude. El estribillo suena a himno, pero la letra es una queja amarga.',
    sections: [['Intro', 'A A D D'], ['Estrofa 1', 'A A D D'], ['Estribillo', 'A A D D'], ['Estrofa 2', 'A A D D'], ['Estribillo'], ['Estrofa 3', 'A A D D'], ['Instrumental', 'A A D D'], ['Estrofa 4', 'A A D D'], ['Instrumental'], ['Estrofa 5', 'A A D D'], ['Estribillo'], ['Estribillo'], ['Final', 'A A D D A']],
  },
  {
    id: 'jacobs-ladder', video: 'f6wZU5IaZSc', title: 'Jacob’s Ladder', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'ink rays', strum: 'D.DUD.DU 128 ~',
    tip: 'En el disco va subiendo de tono en cada vuelta; aquí te quedas en el mismo.',
    text: `
# Estrofa 1
[G]We are climbing [C]Jacob’s [G]ladder, | Subimos la escalera de Jacob,
[D]we are climbing Jacob’s [G]ladder, | Subimos la escalera de Jacob,
[G]We are climbing [C]Jacob’s [G]ladder, | Subimos la escalera de Jacob,
[G]soldiers [D]of the [G]cross. | soldados de la cruz.
# Estrofa 2
[G]Every rung goes [C]higher, [G]higher, | Cada peldaño va más arriba,
[D]every rung goes higher, [G]higher, | Cada peldaño va más arriba,
[G]Every rung goes [C]higher, [G]higher, | Cada peldaño va más arriba,
[G]soldiers [D]of the [G]cross. | soldados de la cruz.
# Estrofa 3
[G]Sinner, do you [C]love my [G]Jesus, | Pecador, ¿amas a mi Jesús?
[D]sinner, do you love my [G]Jesus, | Pecador, ¿amas a mi Jesús?
[G]Sinner, do you [C]love my [G]Jesus, | Pecador, ¿amas a mi Jesús?
[G]soldiers [D]of the [G]cross. | soldados de la cruz.
# Estrofa 4
[G]If you love him, [C]why not [G]serve him, | Si lo amas, ¿por qué no lo sirves?
[D]if you love him, why not [G]serve him, | Si lo amas, ¿por qué no lo sirves?
[G]If you love him, [C]why not [G]serve him, | Si lo amas, ¿por qué no lo sirves?
[G]soldiers [D]of the [G]cross. | soldados de la cruz.
= Estrofa 1
`,
  },
  {
    id: 'cumpleanos-feliz', title: 'Cumpleaños feliz', by: `Para ${NAME}`, look: 'green checks', strum: 'D.DUDU 108',
    tip: 'Tres tiempos por compás, como un vals.',
    lines: ['Cumple[G]años fe[D]liz,', 'cumple[D]años fe[G]liz,', `te de[G]seamos, [C]${NAME},`, 'cumple[G]años [D]fe[G]liz.'],
  },
  {
    id: 'the-saints', video: 'i6eKkirEcgE', title: 'When the Saints Go Marching In', by: 'Tradicional. Springsteen la grabó en directo en Dublín', look: 'red dots', strum: 'D.D.DUDU 112',
    tip: 'Tres acordes. Él la toca muy lenta; tú, como te pida el cuerpo.',
    text: `
# Estrofa 1
Oh, when the [G]saints go marching in, | Oh, cuando los santos entren desfilando,
oh, when the saints go marching [D]in, | oh, cuando los santos entren desfilando,
oh Lord, I [G]want to be in that [C]number | oh, Señor, quiero estar entre ellos
when the [G]saints go [D]marching [G]in. | cuando los santos entren desfilando.
# Estrofa 2
Oh, when the [G]sun refuse to shine, | Oh, cuando el sol se niegue a brillar,
oh, when the sun refuse to [D]shine, | oh, cuando el sol se niegue a brillar,
oh Lord, I [G]want to be in that [C]number | oh, Señor, quiero estar entre ellos
when the [G]sun re[D]fuse to [G]shine. | cuando el sol se niegue a brillar.
# Estrofa 3
Oh, when the [G]moon turns red with blood, | Oh, cuando la luna se tiña de sangre,
oh, when the moon turns red with [D]blood, | oh, cuando la luna se tiña de sangre,
oh Lord, I [G]want to be in that [C]number | oh, Señor, quiero estar entre ellos
when the [G]moon turns [D]red with [G]blood. | cuando la luna se tiña de sangre.
# Estrofa 4
Oh, when the [G]trumpet sounds its call, | Oh, cuando suene la trompeta,
oh, when the trumpet sounds its [D]call, | oh, cuando suene la trompeta,
oh Lord, I [G]want to be in that [C]number | oh, Señor, quiero estar entre ellos
when the [G]trumpet [D]sounds its [G]call. | cuando suene la trompeta.
= Estrofa 1
`,
  },
  {
    id: 'red-river-valley', video: 'TM54-ZRd-9k', title: 'Red River Valley', by: 'Tradicional. También la grabó Woody Guthrie', look: 'blue waves', strum: 'D.DUD.DU 122',
    tip: 'Una de vaqueros, tranquila, para tocar junto al fuego.',
    text: `
# Estrofa 1
From this [G]valley they say you are going, | Dicen que te marchas de este valle.
we will miss your bright eyes and sweet [D]smile, | Echaremos de menos tus ojos brillantes y tu dulce sonrisa,
for they [G]say you are taking the [C]sunshine | porque dicen que te llevas el sol
that has [D]brightened our pathway a[G]while. | que alumbró un tiempo nuestro camino.
# Estribillo
Come and [G]sit by my side if you love me, | Ven y siéntate a mi lado si me quieres,
do not hasten to bid me a[D]dieu, | no tengas prisa por decirme adiós.
but re[G]member the Red River [C]Valley | Recuerda siempre el valle del río Rojo
and the [D]cowboy who loved you so [G]true. | y al vaquero que tanto te quiso.
# Estrofa 2
Won’t you [G]think of the valley you’re leaving? | ¿No piensas en el valle que dejas?
Oh, how lonely, how sad it will [D]be. | Ay, qué solo y qué triste se quedará.
Oh, [G]think of the fond heart you’re [C]breaking | Piensa en el corazón que estás rompiendo
and the [D]grief you are causing to [G]me. | y en la pena que me das.
= Estribillo
# Estrofa 3
I have [G]promised you, darling, that never | Te he prometido, cariño, que nunca
will a word from my lips cause you [D]pain, | te hará daño una palabra mía,
and my [G]life, it will be yours for[C]ever | y mi vida será tuya para siempre
if you [D]only will love me a[G]gain. | si me vuelves a querer.
= Estribillo
`,
  },
  {
    id: 'oh-susanna', video: 'bdQSGjHOp7Y', title: 'Oh! Susanna', by: 'Stephen Foster, 1848. También la grabó James Taylor', look: 'honey rays', strum: 'D.D.DUDU 120',
    tip: 'Alegre y saltarina. La letra es un disparate, así que cántala sin vergüenza.',
    text: `
# Estrofa 1
I [G]come from Alabama | Vengo de Alabama
with my banjo on my [D]knee, | con el banjo en la rodilla,
I’m [G]going to Louisiana, | voy camino de Luisiana
my true love [D]for to [G]see. | a ver a mi amor.
It [G]rained all night the day I left, | Llovió toda la noche el día que salí,
the weather it was [D]dry; | hacía un tiempo seco;
the [G]sun so hot I froze to death, | con tanto sol me morí de frío;
Susanna, [D]don’t you [G]cry. | Susanna, no llores.
# Estribillo
[C]Oh, Susanna, | Oh, Susanna,
oh, [G]don’t you cry for [D]me, | no llores por mí,
I [G]come from Alabama | que vengo de Alabama
with my banjo [D]on my [G]knee. | con el banjo en la rodilla.
# Estrofa 2
I [G]had a dream the other night | Tuve un sueño la otra noche
when everything was [D]still; | cuando todo estaba en calma;
I [G]thought I saw Susanna | me pareció ver a Susanna
a-coming [D]down the [G]hill. | bajando la colina.
The [G]buckwheat cake was in her mouth, | Llevaba una torta en la boca
the tear was in her [D]eye; | y una lágrima en el ojo;
says [G]I, “I’m coming from the South, | le dije: «Vengo del sur,
Susanna, [D]don’t you [G]cry.” | Susanna, no llores».
= Estribillo
`,
  },
  {
    id: 'down-by-the-riverside', video: 'tnpujEb8QbE', title: 'Down by the Riverside', by: 'Tradicional. También la grabó Sister Rosetta Tharpe', look: 'ink checks', strum: 'D.DU.UDU 94',
    tip: 'Pide palmas. Marca fuerte los golpes 2 y 4.',
    text: `
# Estrofa 1
Gonna [G]lay down my burden | Voy a dejar mi carga
down by the riverside, | a la orilla del río,
[D]down by the riverside, | a la orilla del río,
[G]down by the riverside. | a la orilla del río.
Gonna lay down my burden | Voy a dejar mi carga
down by the riverside | a la orilla del río
and [D]study war no [G]more. | y no pensaré más en la guerra.
# Estribillo
I ain’t gonna [C]study war no more, | No pensaré más en la guerra,
[G]study war no more, | no más guerra,
[D]study war no [G]more. | no más guerra.
I ain’t gonna [C]study war no more, | No pensaré más en la guerra,
[G]study war no more, | no más guerra,
[D]study war no [G]more. | no más guerra.
# Estrofa 2
Gonna [G]lay down my sword and shield | Voy a dejar la espada y el escudo
down by the riverside, | a la orilla del río,
[D]down by the riverside, | a la orilla del río,
[G]down by the riverside. | a la orilla del río.
Gonna lay down my sword and shield | Voy a dejar la espada y el escudo
down by the riverside | a la orilla del río
and [D]study war no [G]more. | y no pensaré más en la guerra.
= Estribillo
# Estrofa 3
Gonna [G]put on my long white robe | Voy a ponerme la túnica blanca
down by the riverside, | a la orilla del río,
[D]down by the riverside, | a la orilla del río,
[G]down by the riverside. | a la orilla del río.
Gonna put on my long white robe | Voy a ponerme la túnica blanca
down by the riverside | a la orilla del río
and [D]study war no [G]more. | y no pensaré más en la guerra.
= Estribillo
`,
  },
  {
    id: 'midnight-special', video: 'WmYb_Aoc6uA', title: 'Midnight Special', by: 'Tradicional. También la grabó la Creedence', look: 'green stripes', strum: 'D.DUD.DU 124',
    tip: 'La cantaban los presos: el Midnight Special era un tren, y su luz traía suerte.',
    text: `
# Estrofa 1
Well, you [C]get up in the morning | Te levantas por la mañana
when the ding-dong [G]rings, | cuando suena la campana,
you [D]look at the table, | miras la mesa
see the same damn [G]thing. | y ves la misma porquería de siempre.
There’s a [C]knife and fork on the table, | Hay cuchillo y tenedor en la mesa
nothing in my [G]pan, | y nada en mi plato,
and if you [D]say a thing about it, | y si dices algo,
you’re in trouble with the [G]man. | te las ves con el guardia.
# Estribillo
Let the Mid[C]night Special | Que el Midnight Special
shine her light on [G]me, | me ilumine con su luz,
let the Mid[D]night Special | que el Midnight Special
shine her ever-loving light on [G]me. | me ilumine con su luz de amor eterno.
# Estrofa 2
Yonder [C]comes Miss Rosie. | Por ahí viene Miss Rosie.
How in the world do you [G]know? | ¿Y cómo lo sabes?
I can [D]tell her by her apron | La conozco por el delantal
and the dress she [G]wore. | y por el vestido que llevaba.
Um[C]brella on her shoulder, | El paraguas al hombro,
piece of paper in her [G]hand, | un papel en la mano;
she’s [D]come to tell the governor: | viene a decirle al gobernador:
“Turn loose my [G]man.” | «Suelte a mi hombre».
= Estribillo
# Estrofa 3
If you [C]ever go to Houston, | Si alguna vez vas a Houston,
well, you better walk [G]right, | más vale que andes derecho,
you [D]better not stagger, | que no vayas dando tumbos
you better not [G]fight, | ni te metas en peleas,
or the [C]sheriff will arrest you | o te detendrá el sheriff
and he’ll carry you [G]down, | y te llevará con él,
and you can [D]bet your bottom dollar | y puedes apostar lo que quieras
you’re Sugar Land [G]bound. | a que acabas en la cárcel de Sugar Land.
= Estribillo
`,
  },
  {
    id: 'ring-of-fire', video: '5WyLhwYFgmk', title: 'Ring of Fire', by: 'Johnny Cash', look: 'red waves', strum: 'D.DUDUDU 207 ~',
    sheet: 'https://tabs.ultimate-guitar.com/tab/johnny-cash/ring-of-fire-chords-63352',
    tip: 'Los cambios van cortos y seguidos, siempre entre los mismos tres.',
    about: 'Enamorarse es como caer en un círculo de fuego: cuanto más hondo caes, más quema.',
    sections: [['Intro', 'G C G G D G'], ['Estrofa 1', 'G C G C G D G D G C G C G D G'], ['Estribillo', 'D C G D C G D G D G'], ['Trompetas', 'G C G G D G G C G G D G'], ['Estribillo'], ['Estrofa 2', 'C G C G D G D G C G C G D G'], ['Estribillo'], ['Último estribillo', 'D C G D C G D G D G D G D G']],
  },
  {
    id: 'blowin-in-the-wind', video: 'MMFj8uDubsE', title: 'Blowin’ in the Wind', by: 'Bob Dylan', capo: 7, look: 'blue rays', strum: 'D.D.DUDU 175',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bob-dylan/blowin-in-the-wind-chords-14835',
    tip: 'Tres acordes que se turnan. Rasguea seguido y canta por encima.',
    about: 'Una lista de preguntas sobre la guerra y la libertad. La respuesta, dice, anda por ahí, en el aire.',
    sections: [['Estrofa', 'G C D G C G G C D G C D G C D G C G'], ['Estribillo', 'C D G C D G'], ['Armónica', 'C D G C C D G'], ['Estrofa'], ['Estribillo'], ['Armónica'], ['Estrofa'], ['Estribillo'], ['Armónica']],
  },
  {
    id: 'jesse-james', video: 'Hn9hr0RbFCU', title: 'Jesse James', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'honey checks', strum: 'DUDUDUDU 116',
    tip: 'Una de forajidos. El Mr. Howard de la letra es el propio Jesse, que vivía escondido con ese nombre.',
    text: `
# Estrofa 1
[D]Jesse James was a lad | Jesse James era un muchacho
that [G]killed many a [D]man, | que mató a muchos hombres
he robbed the Glendale [A]train. | y asaltó el tren de Glendale.
He [D]stole from the rich | Robaba a los ricos
and he [G]gave to the [D]poor, | y daba a los pobres,
he’d a hand and a [A]heart and a [D]brain. | tenía buena mano, corazón y cabeza.
# Estribillo
Poor [G]Jesse had a wife | El pobre Jesse tenía una mujer
to [D]mourn for his life, | que lloró su muerte
three children, they were [A]brave, | y tres hijos muy valientes,
but that [D]dirty little coward | pero ese cobarde miserable
that [G]shot Mr. [D]Howard | que disparó a Mr. Howard
has laid poor [A]Jesse in his [D]grave. | ha llevado al pobre Jesse a la tumba.
# Estrofa 2
It was [D]Robert Ford, | Fue Robert Ford,
that [G]dirty little [D]coward, | ese cobarde miserable;
I wonder now how he [A]feels, | me pregunto cómo se sentirá,
for he [D]ate of Jesse’s bread | porque comió del pan de Jesse
and he [G]slept in Jesse’s [D]bed | y durmió en la cama de Jesse
and he laid poor [A]Jesse in his [D]grave. | y llevó al pobre Jesse a la tumba.
= Estribillo
# Estrofa 3
Now the [D]people held their breath | La gente contuvo el aliento
when they [G]heard of Jesse’s [D]death | al saber de la muerte de Jesse
and wondered how he ever came to [A]die. | y se preguntó cómo pudo morir.
It was [D]one of his own gang | Fue uno de su propia banda,
called [G]little Robert [D]Ford | un tal Robert Ford,
that shot Jesse [A]James on the [D]sly. | quien le disparó a traición.
= Estribillo
# Estrofa 4
This [D]song was made | Esta canción la hizo
by [G]Billy Ga[D]shade | Billy Gashade
as soon as the news did ar[A]rive. | en cuanto llegó la noticia.
He [D]said there was no man | Dijo que no había hombre
with the [G]law in his [D]hand | con la ley en la mano
could take Jesse [A]James when a[D]live. | capaz de coger vivo a Jesse James.
= Estribillo
`,
  },
  {
    id: 'john-henry', video: 'bqxjHzff-Qo', title: 'John Henry', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'ink stripes', strum: 'DUDUDUDU 109',
    tip: 'Un obrero del ferrocarril reta a una máquina de vapor. Rasguea seco, como martillazos.',
    text: `
# Estrofa 1
[D]John Henry was a little baby, | John Henry era un niño pequeño
sitting on his daddy’s [A]knee. | sentado en las rodillas de su padre.
He [D]picked up a hammer and a [G]little piece of steel, | Cogió un martillo y un trocito de acero
said, “[D]Hammer’s gonna [A]be the death of [D]me, Lord, [G]Lord, | y dijo: «El martillo será mi muerte, Señor, Señor,
[D]hammer’s gonna [A]be the death of [D]me.” | el martillo será mi muerte».
# Estrofa 2
[D]John Henry told his captain, | John Henry le dijo a su capataz:
“A man ain’t nothing but a [A]man, | «Un hombre no es más que un hombre,
but be[D]fore I let that steam drill [G]beat me down | pero antes de que me gane esa máquina de vapor
I’ll [D]die with a [A]hammer in my [D]hand, Lord, [G]Lord, | moriré con un martillo en la mano, Señor, Señor,
I’ll [D]die with a [A]hammer in my [D]hand.” | moriré con un martillo en la mano».
# Estrofa 3
[D]John Henry said to his shaker, | John Henry le dijo a su ayudante:
“Shaker, why don’t you [A]sing? | «Compañero, ¿por qué no cantas?
I’m [D]throwing thirty pounds from my [G]hips on down, | Lanzo quince kilos desde las caderas;
[D]listen to that [A]cold steel [D]ring, Lord, [G]Lord, | escucha cómo suena el frío acero, Señor, Señor,
[D]listen to that [A]cold steel [D]ring.” | escucha cómo suena el frío acero».
# Estrofa 4
The [D]man that invented the steam drill | El que inventó la máquina de vapor
thought he was mighty [A]fine, | se creía muy listo,
but John [D]Henry made [G]fifteen feet, | pero John Henry perforó quince pies
the [D]steam drill [A]only made [D]nine, Lord, [G]Lord, | y la máquina, solo nueve, Señor, Señor,
the [D]steam drill [A]only made [D]nine. | la máquina, solo nueve.
# Estrofa 5
[D]John Henry had a little woman, | John Henry tenía una mujer,
her name was Polly [A]Ann. | se llamaba Polly Ann.
When [D]John took sick and [G]went to his bed, | Cuando John cayó enfermo en la cama,
[D]Polly drove [A]steel like a [D]man, Lord, [G]Lord, | Polly clavó el acero como un hombre, Señor, Señor,
[D]Polly drove [A]steel like a [D]man. | Polly clavó el acero como un hombre.
# Estrofa 6
[D]John Henry hammered in the mountains, | John Henry martilleaba en las montañas,
his hammer was striking [A]fire, | su martillo echaba fuego,
but he [D]worked so hard, he [G]broke his poor heart, | pero trabajó tanto que se le rompió el corazón,
he [D]laid down his [A]hammer and he [D]died, Lord, [G]Lord, | soltó el martillo y murió, Señor, Señor,
he [D]laid down his [A]hammer and he [D]died. | soltó el martillo y murió.
`,
  },
  {
    id: 'bad-moon-rising', video: 'zUQiUFZ5RDw', title: 'Bad Moon Rising', by: 'Creedence Clearwater Revival', look: 'green dots', strum: 'D.D.DUD. 179 ~',
    sheet: 'https://tabs.ultimate-guitar.com/tab/creedence-clearwater-revival/bad-moon-rising-chords-15892',
    tip: 'El trío {D}, {A}, {G} va deprisa. Empieza lento y ve subiendo.',
    about: 'Suena a fiesta, pero avisa de todo lo malo que se acerca: tormentas, ríos desbordados y mala luna. Mejor no salir esta noche.',
    sections: [['Intro', 'D A G D D'], ['Estrofa 1', 'D A G D D A G D D A G D D A G D'], ['Estribillo', 'G D A G D'], ['Estrofa 2', 'D A G D D A G D D A G D D A G D'], ['Estribillo'], ['Solo', 'D A G D D D A G D D G G D D A G D D'], ['Estrofa 3', 'D A G D D A G D D A G D D A G D'], ['Estribillo'], ['Estribillo']],
  },
  {
    id: 'glory-days', video: '6vQpW9XRiyM', title: 'Glory Days', by: 'Bruce Springsteen', look: 'red rays', strum: 'D.DUDUDU 117',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/glory-days-chords-792494',
    tip: 'Todo el peso está en pasar de {A} a {D}. El {E} avisa de que viene el estribillo.',
    about: 'Dos viejos conocidos se encuentran en un bar y acaban hablando de sus tiempos de gloria. Los buenos ratos pasan en un guiño.',
    sections: [['Intro', 'A D A D A D A D'], ['Estrofa 1', 'A D A D A D A D E D E D E'], ['Estribillo', 'A D A D A E A D'], ['Estrofa 2', 'A D A D A D A D E D E D E'], ['Estribillo'], ['Enlace', 'E E D E'], ['Estrofa 3', 'A D A D A D A D E D E D E'], ['Estribillo'], ['Estribillo'], ['Final', 'A D A D A']],
  },
  {
    id: 'amazing-grace', video: 'JLCBdce1KB8', title: 'Amazing Grace', by: 'Tradicional, con letra de John Newton. También la grabó Johnny Cash', look: 'blue checks', strum: 'D.D.DU 70',
    tip: 'Tres tiempos por compás, sin prisa.',
    text: `
# Estrofa 1
A[G]mazing grace, how [C]sweet the [G]sound | Gracia asombrosa, qué dulce sonido
that saved a wretch like [D]me. | el que salvó a un desdichado como yo.
I [G]once was lost, but [C]now am [G]found, | Estuve perdido, pero me han encontrado;
was [Em]blind, but [D]now I [G]see. | estaba ciego, pero ahora veo.
# Estrofa 2
’Twas [G]grace that taught my [C]heart to [G]fear, | Fue la gracia la que enseñó a mi corazón a temer
and grace my fears re[D]lieved. | y la que alivió mis temores.
How [G]precious did that [C]grace ap[G]pear | Qué valiosa me pareció esa gracia
the [Em]hour I [D]first be[G]lieved. | en el momento en que creí.
# Estrofa 3
Through [G]many dangers, [C]toils and [G]snares | Muchos peligros, fatigas y trampas
I have already [D]come. | he superado ya.
’Tis [G]grace hath brought me [C]safe thus [G]far, | La gracia me ha traído a salvo hasta aquí
and [Em]grace will [D]lead me [G]home. | y la gracia me llevará a casa.
# Estrofa 4
When [G]we’ve been there ten [C]thousand [G]years, | Cuando llevemos allí diez mil años,
bright shining as the [D]sun, | brillando como el sol,
we’ve [G]no less days to [C]sing God’s [G]praise | nos quedarán los mismos días para cantar a Dios
than [Em]when we [D]first be[G]gun. | que cuando empezamos.
`,
  },
  {
    id: 'this-little-light-of-mine', video: 'R0qAYq1GVec', title: 'This Little Light of Mine', by: 'Tradicional. Springsteen la grabó en directo en Dublín', look: 'honey stripes', strum: 'D.DU.UDU 120 ~',
    tip: 'Una sola estrofa que va cambiando. El {Em} sale solo una vez por vuelta.',
    text: `
# Estrofa 1
[G]This little light of mine, | Esta lucecita mía,
I’m gonna let it shine. | voy a dejar que brille.
[C]This little light of mine, | Esta lucecita mía,
[G]I’m gonna let it shine. | voy a dejar que brille.
[G]This little light of mine, | Esta lucecita mía,
I’m gonna [Em]let it shine, | voy a dejar que brille,
let it [G]shine, let it [D]shine, let it [G]shine. | que brille, que brille, que brille.
# Estrofa 2
[G]Everywhere I go, | Allá donde vaya,
I’m gonna let it shine. | voy a dejar que brille.
[C]Everywhere I go, | Allá donde vaya,
[G]I’m gonna let it shine. | voy a dejar que brille.
[G]Everywhere I go, | Allá donde vaya,
I’m gonna [Em]let it shine, | voy a dejar que brille,
let it [G]shine, let it [D]shine, let it [G]shine. | que brille, que brille, que brille.
# Estrofa 3
[G]All through the night, | Durante toda la noche,
I’m gonna let it shine. | voy a dejar que brille.
[C]All through the night, | Durante toda la noche,
[G]I’m gonna let it shine. | voy a dejar que brille.
[G]All through the night, | Durante toda la noche,
I’m gonna [Em]let it shine, | voy a dejar que brille,
let it [G]shine, let it [D]shine, let it [G]shine. | que brille, que brille, que brille.
= Estrofa 1
`,
  },
  {
    id: 'shenandoah', video: 'fKI5_IRVeDM', title: 'Shenandoah', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'ink dots', strum: 'D.DUD.DU 68',
    tip: 'Lenta y con mucho aire. Deja sonar cada acorde hasta el siguiente.',
    text: `
# Estrofa 1
Oh, [G]Shenandoah, I [C]long to [G]hear you, | Oh, Shenandoah, cuánto deseo oírte.
a[C]way, you rolling [G]river. | Lejos, río que ruedas.
Oh, [C]Shenandoah, I long to [G]hear you, | Oh, Shenandoah, cuánto deseo oírte.
away, we’re bound a[Em]way, | Lejos, partimos lejos,
a[G]cross the [D]wide Mis[G]souri. | al otro lado del ancho Misuri.
# Estrofa 2
Oh, [G]Shenandoah, I [C]love your [G]daughter, | Oh, Shenandoah, amo a tu hija.
a[C]way, you rolling [G]river. | Lejos, río que ruedas.
I’ll [C]take her ’cross the rolling [G]water, | La llevaré al otro lado de las aguas.
away, we’re bound a[Em]way, | Lejos, partimos lejos,
a[G]cross the [D]wide Mis[G]souri. | al otro lado del ancho Misuri.
# Estrofa 3
’Tis [G]seven long years since [C]last I [G]saw you, | Hace siete largos años que no te veo.
a[C]way, you rolling [G]river. | Lejos, río que ruedas.
’Tis [C]seven long years since last I [G]saw you, | Hace siete largos años que no te veo.
away, we’re bound a[Em]way, | Lejos, partimos lejos,
a[G]cross the [D]wide Mis[G]souri. | al otro lado del ancho Misuri.
# Estrofa 4
Oh, [G]Shenandoah, I’m [C]bound to [G]leave you, | Oh, Shenandoah, tengo que dejarte.
a[C]way, you rolling [G]river. | Lejos, río que ruedas.
Oh, [C]Shenandoah, I’ll not de[G]ceive you, | Oh, Shenandoah, no te voy a engañar.
away, we’re bound a[Em]way, | Lejos, partimos lejos,
a[G]cross the [D]wide Mis[G]souri. | al otro lado del ancho Misuri.
`,
  },
  {
    id: 'knockin-on-heavens-door', video: 'rm9coqlk8fY', title: 'Knockin’ on Heaven’s Door', by: 'Bob Dylan', look: 'green waves', strum: 'D...D.DU 140',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bob-dylan/knockin-on-heavens-door-chords-66559',
    tip: 'Dos vueltas que se alternan: una acaba en {Am} y la otra, en {C}.',
    about: 'Un sheriff malherido se despide. Ya no necesita la placa ni las pistolas: está llamando a las puertas del cielo.',
    sections: [['Intro', 'G D Am G D C G D Am G D C'], ['Estrofa 1', 'G D Am G D C G D Am G D C'], ['Estribillo', 'G D Am G D C G D Am G D C'], ['Estrofa 2', 'G D Am G D C G D Am G D C'], ['Estribillo'], ['Final', 'G D Am G']],
  },
  {
    id: 'stand-by-me', video: 'pKtLNYNWbBw', title: 'Stand by Me', by: 'Ben E. King', capo: 2, look: 'red checks', strum: 'D.DU.UD. 120',
    sheet: 'https://tabs.ultimate-guitar.com/tab/ben-e-king/stand-by-me-chords-1724608',
    tip: 'La misma rueda de ocho compases de principio a fin. Una casilla, un compás.',
    about: 'Aunque se haga de noche o se hundan las montañas, no hay miedo si te quedas a mi lado.',
    sections: [['Intro', 'G G Em Em C D G G'], ['Estrofa 1', 'G G Em Em C D G G G G Em Em C D G G'], ['Estribillo', 'G G Em Em C D G G'], ['Estrofa 2', 'G G Em Em C D G G G G Em Em C D G G'], ['Estribillo'], ['Solo', 'G G Em Em C D G G G G Em Em C D G G'], ['Estribillo'], ['Estribillo']],
  },
  {
    id: 'im-on-fire', video: 'lrpXArn3hII', title: 'I’m on Fire', by: 'Bruce Springsteen', look: 'blue stripes', strum: 'D.DU.UDU 89',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/im-on-fire-chords-703641',
    tip: 'Suave y sin prisa, casi en voz baja. Mejor con los dedos que con púa. El disco lleva la cejilla en el traste 9, así que aquí suena más grave.',
    about: 'Un deseo que no le deja dormir. Se despierta de noche empapado en sudor y solo ella puede apagar ese fuego.',
    sections: [['Intro', 'G Em G Em'], ['Estrofa 1', 'G C Em C D G'], ['Estrofa 2', 'G C Em C D G'], ['Instrumental', 'G Em G Em'], ['Puente', 'G C Em D C'], ['Estrofa 3', 'G C Em C D G'], ['Final', 'C D G C D G']],
  },
  {
    id: 'heart-of-gold', video: 'c7eB7Wns1-M', title: 'Heart of Gold', by: 'Neil Young', look: 'honey dots', strum: 'D.D.D.DU 170',
    sheet: 'https://tabs.ultimate-guitar.com/tab/neil-young/heart-of-gold-chords-56555',
    tip: 'Marca bien el primer golpe de cada acorde. Donde la hoja pone Em7, vale el {Em} de siempre.',
    about: 'Un hombre que lo ha recorrido todo buscando un corazón de oro nota que se está haciendo mayor.',
    sections: [['Intro', 'Em D Em'], ['Armónica', 'Em C D G Em C D G Em C D G Em D Em'], ['Estrofa 1', 'Em C D G Em C D G Em C D G Em G C G Em G C G'], ['Armónica'], ['Estrofa 2', 'Em C D G Em C D G Em C D G Em G C G Em G C G'], ['Solo de armónica', 'Em C D G Em C D G Em C D G'], ['Final', 'Em D Em Em D Em Em D Em Em G C G']],
  },
  {
    id: 'we-shall-overcome', video: 'KmLf6I6LMCI', title: 'We Shall Overcome', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'ink waves', strum: 'D.D.D.D. 104',
    tip: 'Lenta y solemne. Los cambios caen juntos, así que respira entre frase y frase.',
    text: `
# Estrofa 1
[G]We shall [C]over[G]come, | Venceremos,
we shall [C]over[G]come, | Venceremos,
we shall [C]over[Em]come some[D]day. | Venceremos algún día.
# Estribillo
Oh, [C]deep in my [G]heart | En el fondo de mi corazón
I [C]do be[Em]lieve | lo creo de verdad:
we shall [C]over[G]come some[D]day[G]. | venceremos algún día.
# Estrofa 2
[G]We’ll walk [C]hand in [G]hand, | Iremos de la mano,
we’ll walk [C]hand in [G]hand, | Iremos de la mano,
we’ll walk [C]hand in [Em]hand some[D]day. | Iremos de la mano algún día.
= Estribillo
# Estrofa 3
[G]We shall [C]live in [G]peace, | Viviremos en paz,
we shall [C]live in [G]peace, | Viviremos en paz,
we shall [C]live in [Em]peace some[D]day. | Viviremos en paz algún día.
= Estribillo
= Estrofa 1
= Estribillo
`,
  },
  {
    id: 'atlantic-city', video: 'M3eu1gW-bQ8', title: 'Atlantic City', by: 'Bruce Springsteen', look: 'green rays', strum: 'D.DU.UDU 108',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/atlantic-city-chords-84414',
    tip: 'La rueda {Em}, {G}, {C}, {G} se repite casi todo el rato. Lo distinto está en el puente.',
    about: 'Un hombre con deudas se lleva a su chica a Atlantic City y acepta un encargo turbio. Todo muere, le dice, pero quizá algún día todo vuelva.',
    sections: [['Estrofa 1', 'Em G C G Em G C G Em G C G Em G C G Em G C G Em G C G Em G C G Em G C D'], ['Estribillo', 'Em G C G Em G D Em Em G C G Em G C G'], ['Instrumental', 'Em G C G Em G C G'], ['Estrofa 2', 'Em G C G Em G C G Em G C G Em G C D'], ['Estribillo'], ['Instrumental 2', 'Em G C G Em G C G Em G C G Em G C D'], ['Puente', 'D C Em C D Em C Em C G C G C G C G C G D C'], ['Estrofa 3', 'Em G C G Em G C G Em G C G Em G C G'], ['Estribillo']],
  },
  {
    id: 'o-mary-dont-you-weep', video: 'tebjshm7f_I', title: 'O Mary, Don’t You Weep', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'red stripes', strum: 'D.DU.UDU 136 ~',
    tip: 'Muy buena para practicar el cambio de {Am} a {E}, que sale en mil canciones.',
    text: `
# Estrofa 1
[Am]If I could I [E]surely would | Si pudiera, de verdad que lo haría:
stand on the rock where [Am]Moses stood. | subirme a la roca donde estuvo Moisés.
[Dm]Pharaoh’s army got [Am]drownded, | El ejército del faraón se ahogó.
[E]O Mary, don’t you [Am]weep. | Oh, María, no llores.
# Estribillo
[Am]O Mary, don’t you [E]weep, don’t you mourn, | Oh, María, no llores, no te lamentes,
O Mary, don’t you [Am]weep, don’t you mourn. | oh, María, no llores, no te lamentes.
[Dm]Pharaoh’s army got [Am]drownded, | El ejército del faraón se ahogó.
[E]O Mary, don’t you [Am]weep. | Oh, María, no llores.
# Estrofa 2
[Am]Mary wore three [E]links of chain, | María llevaba tres eslabones de cadena
every link was [Am]Jesus’ name. | y en cada uno, el nombre de Jesús.
[Dm]Pharaoh’s army got [Am]drownded, | El ejército del faraón se ahogó.
[E]O Mary, don’t you [Am]weep. | Oh, María, no llores.
= Estribillo
# Estrofa 3
[Am]One of these nights, a[E]bout twelve o’clock, | Una noche de estas, a eso de las doce,
this old world’s going to [Am]reel and rock. | este viejo mundo se va a tambalear.
[Dm]Pharaoh’s army got [Am]drownded, | El ejército del faraón se ahogó.
[E]O Mary, don’t you [Am]weep. | Oh, María, no llores.
= Estribillo
# Estrofa 4
[Am]God gave Noah the [E]rainbow sign: | Dios le dio a Noé la señal del arcoíris:
no more water, but [Am]fire next time. | no habrá más agua; la próxima vez, fuego.
[Dm]Pharaoh’s army got [Am]drownded, | El ejército del faraón se ahogó.
[E]O Mary, don’t you [Am]weep. | Oh, María, no llores.
= Estribillo
`,
  },
  {
    id: 'take-it-easy', video: '5igDtWadYms', title: 'Take It Easy', by: 'Eagles', look: 'blue dots', strum: 'D.DUDUDU 139',
    sheet: 'https://tabs.ultimate-guitar.com/tab/eagles/take-it-easy-chords-14322',
    tip: 'Alegre y a buen paso. La intro del disco lleva adornos; aquí va con acordes sencillos.',
    about: 'Un hombre con siete mujeres en la cabeza intenta aflojar el ritmo y no volverse loco con el ruido de sus propias ruedas.',
    sections: [['Intro', 'G C D G C D G'], ['Estrofa 1', 'G D C G D C G'], ['Estribillo 1', 'Em C G Am C Em C G C G Am C G'], ['Estrofa 2', 'G D C G D C G'], ['Estribillo 2', 'Em D C G Am C Em C G C G Am C G'], ['Solo', 'G D C G D C G Em D C G Am C Em D'], ['Estrofa 3', 'G D Am G D C G'], ['Estribillo 3', 'Em C G Am C Em C G C G Am C G'], ['Final', 'C G C G C G C G C Em']],
  },
  {
    id: 'hungry-heart', video: 'boJhWtw-6Gg', title: 'Hungry Heart', by: 'Bruce Springsteen', capo: 1, look: 'honey waves', strum: 'DUDUDUDU 110',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/hungry-heart-chords-784557',
    tip: 'Los mismos cuatro acordes dan vueltas todo el rato. En el disco, antes de la estrofa 3 hay un solo en otro tono, con acordes difíciles: aquí nos lo saltamos.',
    about: 'Un hombre sale un día de casa, deja a su familia y no vuelve. Y es que, por mucho que uno corra, siempre le falta algo.',
    sections: [['Intro', 'C Am Dm G C Am Dm G'], ['Estrofa 1', 'C Am Dm G C Am Dm G'], ['Estribillo', 'C Am Dm G C Am Dm G'], ['Enlace', 'C Am Dm G'], ['Estrofa 2', 'C Am Dm G C Am Dm G'], ['Estribillo'], ['Estrofa 3', 'C Am Dm G C Am Dm G'], ['Estribillo'], ['Estribillo'], ['Final', 'C Am Dm G C']],
  },
  {
    id: 'dancing-in-the-dark', video: '129kuDCQtHs', title: 'Dancing in the Dark', by: 'Bruce Springsteen', capo: 4, look: 'ink rays', strum: 'D.DUDUDU 148',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/dancing-in-the-dark-chords-1087212',
    tip: 'Pasar de {G} a {Em} es casi toda la canción. Empieza por coger soltura con ese cambio.',
    about: 'Alguien harto de sí mismo y de su rutina busca una chispa que lo ponga otra vez en marcha.',
    sections: [['Intro', 'G Em G Em G Em G Em'], ['Estrofa', 'G Em G Em G Em G Em C Am C Am G Em G Em D'], ['Estribillo', 'D C Am C Am G'], ['Estrofa'], ['Estribillo'], ['Puente', 'Em G C D Em G C D'], ['Estrofa'], ['Último estribillo', 'D C Am C Am D D C Am C Am G'], ['Final', 'C Am G C Am G']],
  },
  {
    id: 'the-river', video: 'y7BUXRsTbvI', title: 'The River', by: 'Bruce Springsteen', look: 'green checks', strum: 'D.DU.UDU 117',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/the-river-chords-344754',
    tip: 'Un compás por acorde. Arpegia suave las estrofas y rasguea el estribillo.',
    about: 'Una pareja muy joven se casa deprisa porque ella está embarazada. El trabajo se acaba y el río al que iban de novios les recuerda lo que soñaban ser.',
    sections: [['Intro', 'Em G D C Am G C C'], ['Estrofa', 'Em G D C Em G C G C C G Em Am Am G C'], ['Estribillo', 'Em C D G Em C D C'], ['Estrofa'], ['Estribillo'], ['Solo de armónica', 'Em G D C Em G C G C C G Em Am Am G C'], ['Estrofa'], ['Estrofa'], ['Estribillo'], ['Estribillo'], ['Final', 'Em C D G Em C D C Em C D G Em C D C']],
  },
  {
    id: 'country-roads', video: '1vrEljMfXYo', title: 'Take Me Home, Country Roads', by: 'John Denver', capo: 2, look: 'red dots', strum: 'D.DUD.DU 164',
    sheet: 'https://tabs.ultimate-guitar.com/tab/john-denver/take-me-home-country-roads-chords-57606',
    tip: 'Solo hay un {F} en toda la canción, en el puente. Una presa fácil para empezar.',
    about: 'La carretera lo lleva de vuelta a casa, a las montañas de Virginia Occidental, y piensa que debería haber vuelto ayer.',
    sections: [['Intro', 'G G'], ['Estrofa 1', 'G Em D C G G Em D C G'], ['Estribillo', 'G D Em C G D C G'], ['Estrofa 2', 'G Em D C G G Em D C G'], ['Estribillo'], ['Puente', 'Em D G C G D Em F C G D'], ['Estribillo'], ['Estribillo'], ['Final', 'D G D G']],
  },
  {
    id: 'have-you-ever-seen-the-rain', video: 'u1V8YRJnr4Q', title: 'Have You Ever Seen the Rain', by: 'Creedence Clearwater Revival', look: 'blue waves', strum: 'DUDUDUDU 116',
    sheet: 'https://tabs.ultimate-guitar.com/tab/creedence-clearwater-revival/have-you-ever-seen-the-rain-chords-56479',
    tip: 'La estrofa es casi toda {C}: aprovecha para colocar bien el {F} del estribillo.',
    about: 'Después de la calma siempre llega la tormenta. ¿Has visto alguna vez llover en un día de sol?',
    sections: [['Intro', 'Am F C G C'], ['Estrofa 1', 'C C G C C C G C'], ['Estribillo', 'F G C Am F G C Am F G C'], ['Estrofa 2', 'C C G C C C G C'], ['Estribillo'], ['Último estribillo', 'F G C Am F G C Am F G C G C']],
  },
  {
    id: 'waitin-on-a-sunny-day', video: 'TiCxqhu9cio', title: 'Waitin’ on a Sunny Day', by: 'Bruce Springsteen', look: 'honey rays', strum: 'D.D.DUDU 106',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/waitin-on-a-sunny-day-chords-84486',
    tip: 'El {F} sale a menudo, pero siempre tienes tiempo de prepararlo. El solo del disco cambia de tono y nos lo saltamos.',
    about: 'Está lloviendo aunque no haya nubes: se ha ido alguien. Pero todo irá bien, solo hay que esperar un día de sol.',
    sections: [['Intro', 'C Am F C G'], ['Estrofa', 'C Am F C G C Am F C G'], ['Estribillo', 'C Am F C G'], ['Estrofa'], ['Estribillo'], ['Estrofa'], ['Estribillo'], ['Estribillo'], ['Final', 'C Am F C G C']],
  },
  {
    id: 'rising-sun', video: 'yxrz00XSOAo', title: 'House of the Rising Sun', by: 'Tradicional', look: 'ink checks', strum: 'D..D.. 117 6/8',
    tip: 'Lo difícil es el {F}. Si se te resiste, practícalo en Acordes.',
    text: `
# Estrofa 1
There [Am]is a [C]house in [D]New Or[F]leans | Hay una casa en Nueva Orleans
they [Am]call the [C]Rising [E]Sun, | a la que llaman el Sol Naciente,
and it’s [Am]been the [C]ruin of [D]many a poor [F]boy, | y ha sido la ruina de muchos pobres chicos,
and [Am]God, I [E]know I’m [Am]one. | y bien sabe Dios que yo soy uno de ellos.
# Estrofa 2
My [Am]mother [C]was a [D]tai[F]lor, | Mi madre era costurera,
she [Am]sewed my [C]new blue [E]jeans, | me cosió los vaqueros nuevos;
my [Am]father [C]was a [D]gambling [F]man | mi padre era jugador
[Am]down in [E]New Or[Am]leans. | allá en Nueva Orleans.
# Estrofa 3
The [Am]only [C]thing a [D]gambler [F]needs | Lo único que necesita un jugador
is a [Am]suitcase [C]and a [E]trunk, | es una maleta y un baúl,
and the [Am]only [C]time he’s [D]satis[F]fied | y solo está contento
is [Am]when he’s [E]on a [Am]drunk. | cuando está borracho.
# Estrofa 4
Oh, [Am]mother, [C]tell your [D]child[F]ren | Madre, dile a tus hijos
not to [Am]do what [C]I have [E]done: | que no hagan lo que he hecho yo:
[Am]spend their [C]lives in [D]mise[F]ry | pasarse la vida en la miseria
in the [Am]House of the [E]Rising [Am]Sun. | en la casa del Sol Naciente.
# Estrofa 5
With [Am]one foot [C]on the [D]plat[F]form | Con un pie en el andén
and the [Am]other [C]on the [E]train, | y el otro en el tren,
I’m [Am]going [C]back to [D]New Or[F]leans | vuelvo a Nueva Orleans
to [Am]wear that [E]ball and [Am]chain. | a llevar los grilletes.
= Estrofa 1
`,
  },
  {
    id: 'learning-to-fly', video: 's5BJXwNeKsQ', title: 'Learning to Fly', by: 'Tom Petty and the Heartbreakers', look: 'green stripes', strum: 'DUDU.UDU 116',
    sheet: 'https://tabs.ultimate-guitar.com/tab/tom-petty-and-the-heartbreakers/learning-to-fly-chords-153377',
    tip: 'Una sola rueda con el {F} al principio. Al acabar esta canción, el {F} ya no te dará miedo.',
    about: 'Está aprendiendo a volar, pero no tiene alas. Y lo más difícil, dice, es bajar.',
    sections: [['Intro', 'F C Am G F C Am G'], ['Estrofa 1', 'F C Am G F C Am G F C Am G F C Am G'], ['Estrofa 2', 'F C Am G F C Am G F C Am G F C Am G'], ['Estribillo', 'F C Am G F C Am G F C Am G F C Am G'], ['Estrofa 3', 'F C Am G F C Am G F C Am G F C Am G'], ['Estribillo'], ['Solo', 'F C Am G F C Am G F C Am G F C Am G'], ['Estrofa 4', 'F C Am G F C Am G F C Am G F C Am G'], ['Estrofa 5', 'F C Am G F C Am G F C Am G F C Am G'], ['Estribillo'], ['Final', 'F C Am G F C Am G']],
  },
  {
    // Shown as a mystery sleeve until he finishes any song. The words are the family's; the chords were worked out from a home recording.
    id: 'el-campeon', secret: true, title: 'Chico es un campeón', by: `La cantaba ${NAME}`, look: 'red waves', strum: 'D.D.D.D. 119',
    tip: 'Los acordes están sacados de oído. El que se la sabe de verdad eres tú.',
    lines: ['[Am]Chico es un [E]campeón,', 'un [C]día un tigre ma[Am]tó.', 'Y [C]todo el mundo [E]dice:', '[Am]chico es un [E]campeón,', 'un [Am]día un [E]tigre ma[Am]tó.'],
  },
];

// One list of rows for every kind of song: { label } or { cells: [{ chord?, text }], es?, chart? }
const cellsOf = (l) => l.split(/(?=\[)/).map((p) => { const m = p.match(/^\[(.+?)\](.*)$/); return m ? { chord: m[1], text: m[2] } : { text: p }; });
export function rowsOf(song) {
  if (song.lines) return song.lines.map((l) => ({ cells: cellsOf(l) }));
  const parts = {}, rows = [];
  const add = (name) => rows.push({ label: name }, ...parts[name].map((r) => ({ ...r, cells: r.cells.map((c) => ({ ...c })) })));
  if (song.sections) {
    for (const [name, chords] of song.sections) {
      if (chords) parts[name] = [{ chart: true, cells: chords.split(' ').map((chord) => ({ chord, text: '' })) }];
      add(name);
    }
    return rows;
  }
  const order = [];
  for (const l of song.text.trim().split('\n')) {
    const name = l.slice(2);
    if (l[0] === '#') { parts[name] = []; order.push(name); }
    else if (l[0] === '=') order.push(name);
    else { const [words, es] = l.split(' | '); parts[order.at(-1)].push({ cells: cellsOf(words), es }); }
  }
  order.forEach(add);
  return rows;
}
// How hard a song is, worked out from the song itself: how many chords, whether any needs a barre, and how fast the hand strums
export const LEVELS = ['Fácil', 'Media', 'Difícil'];
const BARRE = ['F', 'Bm', 'F♯m', 'B'];
export function difficulty(song) {
  const all = rowsOf(song).flatMap((r) => r.cells ?? []).flatMap((c) => c.chord ?? []), chords = chordsOf(song), { cells, ...r } = parse(song.strum);
  const barres = chords.filter((c) => BARRE.includes(c)).length, perSecond = cells.filter((c) => c !== '.').length / timeOf(r, cells.length);
  const score = chords.length - 2 + (barres && 0.5 + barres * 1.5 + (4 * all.filter((c) => BARRE.includes(c)).length) / all.length) + Math.max(0, perSecond - 2.5) * 0.8;
  return { score, barres, level: score < 2 ? 0 : score < 4 ? 1 : 2 };
}
export const chordsOf = (song) => [...new Set(rowsOf(song).flatMap((r) => r.cells ?? []).flatMap((c) => c.chord ?? []))];
