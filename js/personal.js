// Todo lo personal está aquí: su nombre, el mensaje de cumpleaños y las bromas de casa.
// Ojo: este archivo es público, como el resto de la web.
export const NAME = 'Paco';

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
  'el-campeon': 'Y todo el mundo dice: ¡Paco es un campeón!',
};

const last = {};
export function line(kind, words = {}) {
  const all = LINES[kind];
  let i = Math.floor(Math.random() * all.length);
  if (all.length > 1 && i === last[kind]) i = (i + 1) % all.length; // nunca la misma broma dos veces seguidas
  last[kind] = i;
  return all[i].replace(/\{(\w+)\}/g, (_, k) => words[k] ?? '').replace('..', '.'); // «U.S.A.» ya trae su punto
}
