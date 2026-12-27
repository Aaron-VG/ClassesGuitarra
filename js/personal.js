// Todo lo personal está aquí: su nombre, el mensaje del regalo, la historia del camino y las bromas de casa.
// Ojo: este archivo es público, como el resto de la web.
export const NAME = 'Paco';

// Las que hemos elegido para él, en este orden: salen antes que la biblioteca. Cada nombre es un `id` de songs.js.
// Las que empiece de la biblioteca se añaden solas detrás de estas. Cuál aprende y cuándo está completada lo decide él.
export const CHOSEN = ['stay', 'give-a-little-bit', 'the-river'];

// Sale cuando se deshace el lazo
export const MESSAGE = 'Este curso es solo para ti. Elige una canción, coge la guitarra y a disfrutar.';

// Cada vez sale una. {chord} es el acorde y {song} la canción. Se pueden añadir todas las que queráis.
export const LINES = {
  right: ['Eso es, {chord}.', 'Muy bien, Paco. {chord}.', '{chord}, limpio y claro.', 'Así se hace, Paco.'],
  clean: ['¡Sí! Eso es {chord}.', '¡Muy bien, Paco! Eso es {chord}.'],
  finish: ['Has llegado al final de {song}.', 'Esto ha sido {song}, tocada por Paco.'],
  record: ['¡Tu mejor marca, Paco!', '¡Tu mejor marca! Y todo el mundo dice: Paco es un campeón.'],
  stuck: ['Tranquilo: Frodo tampoco llegó a Mordor en un día.'], // al tercer fallo seguido
};

// Bromas escondidas: salen al terminar una canción concreta (el nombre es su `id` en songs.js)
export const SURPRISES = {
  'jesse-james': 'Con Jesse James suelto, habrá que reforzar el fuerte.',
  'red-river-valley': 'Cae la noche en el fuerte. Hoy, indios y vaqueros hacen las paces.',
  shenandoah: 'Un camino largo y un río que cruzar. Frodo pone el anillo y tú, la guitarra.',
  'ring-of-fire': 'Un anillo y mucho fuego. Frodo pide que esta la toques bajito.',
  'bad-moon-rising': 'Mala luna sobre el fuerte. Esta noche, los vaqueros duermen con un ojo abierto.',
  'knockin-on-heavens-door': 'Alguien llama a la puerta del fuerte. Tranquilo, son los primos.',
  'learning-to-fly': 'Llegan las águilas. Frodo pregunta por qué no vinieron antes.',
  'el-campeon': 'Y todo el mundo dice: ¡Paco es un campeón!',
};

// La historia del camino. En cada parada hay una frase según lleve 0, 1 o 2 canciones distintas
// tocadas enteras; con la tercera llega a la siguiente. Valen todas, en cualquier orden.
export const STORY = [
  { place: 'El fuerte', steps: [
    'Polvo en el horizonte: los indios vienen hacia el fuerte. Los vaqueros van a tener que afinar sus herramientas musicales.',
    'Los indios ya se ven desde la torre. En todo el fuerte hay una sola guitarra, y la tienes tú.',
    'Ya casi están en la puerta. Una canción más y el fuerte aguanta.'] },
  { place: 'La hoguera', steps: [
    'El fuerte ha aguantado. Los indios acampan enfrente, encienden una hoguera y piden otra canción.',
    'Los tambores te siguen el ritmo y a los vaqueros se les van las botas.',
    'Indios y vaqueros ya cenan del mismo puchero. Falta una canción para firmar la paz.'] },
  { place: 'La Comarca', steps: [
    'Hay paz en el fuerte. Y llega un recado: Frodo tiene un anillo, un viaje muy largo y nadie que le toque la guitarra.',
    'Los primos ya han hecho las mochilas. Frodo pregunta si cabe también la guitarra.',
    'Salís de la Comarca cantando. Detrás se oyen caballos, y esta vez no son los indios.'] },
  { place: 'Las minas', steps: [
    'Entráis en las minas de Moria. Aquí abajo todo retumba, así que toca sin despertar a nadie.',
    'Algo se mueve en la oscuridad. Frodo jura que era el eco de tu guitarra.',
    'Ya se ve luz al fondo. Una canción más y estáis fuera.'] },
  { place: 'Mordor', steps: [
    'Fuera de las minas espera Mordor. Toca mover deprisa los pies y los dedos.',
    'El ojo de Sauron mira hacia aquí. Cambia de acorde antes de que se dé cuenta.',
    'Frodo está al borde del volcán y no se decide a soltar el anillo. Tócale algo que lo anime.'] },
  { place: 'La selva', steps: [
    'Adiós al anillo. Frodo se ha echado la siesta, pero en la selva espera el tigre, y dicen que solo se calma con música.',
    'El tigre ha levantado una oreja. Tu guitarra le empieza a gustar.',
    'Tienes al tigre a un paso. Una canción más y todo el mundo dirá lo de siempre.'] },
];
export const THE_END = `El tigre se ha dormido con tu guitarra. Los indios, los vaqueros, Frodo y todo el mundo dice: ¡${NAME} es un campeón!`;

const last = {};
export function line(kind, words = {}) {
  const all = LINES[kind];
  let i = Math.floor(Math.random() * all.length);
  if (all.length > 1 && i === last[kind]) i = (i + 1) % all.length; // nunca la misma broma dos veces seguidas
  last[kind] = i;
  return all[i].replace(/\{(\w+)\}/g, (_, k) => words[k] ?? '').replace('..', '.'); // «U.S.A.» ya trae su punto
}
