// The songbook, easiest first within each group.
// `text`: the whole lyrics, one line each: words with [chord] where it changes | translation. `# Name` starts a part,
//   `= Name` plays an earlier part again. Only for traditional or public-domain songs. `lines` is the same without translation.
// `sections`: every chord in playing order, no words, for songs under copyright. A name on its own repeats that part.
// `sheet`: a page with the full words and chords, in the same shapes and capo. `about`: what the song says, in our own words.
// `tip`: a chord in braces, like {Am}, is shown in the notation he has chosen.
// `video`: a YouTube id, from the artist's own channel or the original broadcaster.
// `capo`: the fret that puts these shapes in the key of the record.
import { NAME } from './personal.js';

export const GROUPS = ['Springsteen', 'Tradicionales que grabó Springsteen', 'De toda la vida', 'Canción secreta'];
export const SONGS = [
  {
    id: 'born-in-the-usa', video: 'EPhWR4d3FJQ', group: 0, title: 'Born in the U.S.A.', by: 'Bruce Springsteen', capo: 2, look: 'red stripes',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/born-in-the-usa-chords-2020325',
    tip: 'Solo dos acordes en toda la canción. Cada casilla dura dos compases.',
    about: 'Un veterano de Vietnam vuelve a casa y se encuentra sin trabajo y sin nadie que le ayude. El estribillo suena a himno, pero la letra es una queja amarga.',
    sections: [['Intro', 'A A D D'], ['Estrofa 1', 'A A D D'], ['Estribillo', 'A A D D'], ['Estrofa 2', 'A A D D'], ['Estribillo'], ['Estrofa 3', 'A A D D'], ['Instrumental', 'A A D D'], ['Estrofa 4', 'A A D D'], ['Instrumental'], ['Estrofa 5', 'A A D D'], ['Estribillo'], ['Estribillo'], ['Final', 'A A D D A']],
  },
  {
    id: 'hungry-heart', video: 'boJhWtw-6Gg', group: 0, title: 'Hungry Heart', by: 'Bruce Springsteen', capo: 1, look: 'blue dots',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/hungry-heart-chords-784557',
    tip: 'Los mismos cuatro acordes dan vueltas todo el rato. En el disco, antes de la estrofa 3 hay un solo en otro tono, con acordes difíciles: aquí nos lo saltamos.',
    about: 'Un hombre sale un día de casa, deja a su familia y no vuelve. Y es que, por mucho que uno corra, siempre le falta algo.',
    sections: [['Intro', 'C Am Dm G C Am Dm G'], ['Estrofa 1', 'C Am Dm G C Am Dm G'], ['Estribillo', 'C Am Dm G C Am Dm G'], ['Enlace', 'C Am Dm G'], ['Estrofa 2', 'C Am Dm G C Am Dm G'], ['Estribillo'], ['Estrofa 3', 'C Am Dm G C Am Dm G'], ['Estribillo'], ['Estribillo'], ['Final', 'C Am Dm G C']],
  },
  {
    id: 'the-river', video: 'y7BUXRsTbvI', group: 0, title: 'The River', by: 'Bruce Springsteen', look: 'honey waves',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/the-river-chords-344754',
    tip: 'Un compás por acorde. Arpegia suave las estrofas y rasguea el estribillo.',
    about: 'Una pareja muy joven se casa deprisa porque ella está embarazada. El trabajo se acaba y el río al que iban de novios les recuerda lo que soñaban ser.',
    sections: [['Intro', 'Em G D C Am G C C'], ['Estrofa', 'Em G D C Em G C G C C G Em Am Am G C'], ['Estribillo', 'Em C D G Em C D C'], ['Estrofa'], ['Estribillo'], ['Solo de armónica', 'Em G D C Em G C G C C G Em Am Am G C'], ['Estrofa'], ['Estrofa'], ['Estribillo'], ['Estribillo'], ['Final', 'Em C D G Em C D C Em C D G Em C D C']],
  },
  {
    id: 'dancing-in-the-dark', video: '129kuDCQtHs', group: 0, title: 'Dancing in the Dark', by: 'Bruce Springsteen', capo: 4, look: 'ink rays',
    sheet: 'https://tabs.ultimate-guitar.com/tab/bruce-springsteen/dancing-in-the-dark-chords-1087212',
    tip: 'Pasar de {G} a {Em} es casi toda la canción. Empieza por coger soltura con ese cambio.',
    about: 'Alguien harto de sí mismo y de su rutina busca una chispa que lo ponga otra vez en marcha.',
    sections: [['Intro', 'G Em G Em G Em G Em'], ['Estrofa', 'G Em G Em G Em G Em C Am C Am G Em G Em D'], ['Estribillo', 'D C Am C Am G'], ['Estrofa'], ['Estribillo'], ['Puente', 'Em G C D Em G C D'], ['Estrofa'], ['Último estribillo', 'D C Am C Am D D C Am C Am G'], ['Final', 'C Am G C Am G']],
  },
  {
    id: 'cumpleanos-feliz', group: 2, title: 'Cumpleaños feliz', by: `Para ${NAME}`, look: 'blue rays',
    tip: 'Tres tiempos por compás, como un vals.',
    lines: ['Cumple[G]años fe[D]liz,', 'cumple[D]años fe[G]liz,', `te de[G]seamos, [C]${NAME},`, 'cumple[G]años [D]fe[G]liz.'],
  },
  {
    id: 'pay-me-my-money-down', video: 'LM1aeZlzIGU', group: 1, title: 'Pay Me My Money Down', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'honey stripes',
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
    id: 'o-mary-dont-you-weep', video: 'tebjshm7f_I', group: 1, title: 'O Mary, Don’t You Weep', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'ink dots',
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
    id: 'jesse-james', video: 'Hn9hr0RbFCU', group: 1, title: 'Jesse James', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'red dots',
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
    id: 'john-henry', video: 'bqxjHzff-Qo', group: 1, title: 'John Henry', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', capo: 3, look: 'blue stripes',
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
    id: 'shenandoah', video: 'fKI5_IRVeDM', group: 1, title: 'Shenandoah', by: 'Tradicional. Springsteen la grabó en las Seeger Sessions', look: 'blue waves',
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
    id: 'the-saints', video: 'i6eKkirEcgE', group: 1, title: 'When the Saints Go Marching In', by: 'Tradicional. Springsteen la grabó en directo en Dublín', look: 'honey rays',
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
    id: 'rising-sun', video: 'yxrz00XSOAo', group: 2, title: 'House of the Rising Sun', by: 'Tradicional', look: 'red waves',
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
    id: 'midnight-special', video: 'WmYb_Aoc6uA', group: 2, title: 'Midnight Special', by: 'Tradicional. También la grabó la Creedence', look: 'ink stripes',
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
    id: 'red-river-valley', video: 'TM54-ZRd-9k', group: 2, title: 'Red River Valley', by: 'Tradicional. También la grabó Woody Guthrie', look: 'red rays',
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
    id: 'amazing-grace', video: 'JLCBdce1KB8', group: 2, title: 'Amazing Grace', by: 'Tradicional, con letra de John Newton. También la grabó Johnny Cash', look: 'honey dots',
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
    // Shown as a mystery sleeve until he finishes any song. The words are the family's; the chords were worked out from a home recording.
    id: 'el-campeon', secret: true, group: 3, title: 'Chico es un campeón', by: `La cantaba ${NAME}`, look: 'ink waves',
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
export const chordsOf = (song) => [...new Set(rowsOf(song).flatMap((r) => r.cells ?? []).flatMap((c) => c.chord ?? []))];
