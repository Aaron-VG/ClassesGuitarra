// Everything personal lives here: his name, the birthday message and the inside jokes.
// This file is public, like the rest of the site.
export const NAME = 'Paco';

// Shown when the bow falls off
export const MESSAGE = '(Sample text: your birthday message to Paco goes here.)';

// One is picked each time. {chord} and {song} are filled in. Add as many as you like.
export const LINES = {
  right: ['Yes, {chord}.', 'That’s it, Paco. {chord}.', '{chord}, nice and clean.', 'Good one, Paco.'],
  clean: ['Yes! That is {chord}.', 'Yes, Paco! That is {chord}.'],
  finish: ['You reached the end of {song}.', 'That was {song}, played by Paco.'],
  record: ['Your best so far, Paco!'],
};

const last = {};
export function line(kind, words = {}) {
  const all = LINES[kind];
  let i = Math.floor(Math.random() * all.length);
  if (all.length > 1 && i === last[kind]) i = (i + 1) % all.length; // never the same joke twice in a row
  last[kind] = i;
  return all[i].replace(/\{(\w+)\}/g, (_, k) => words[k] ?? '');
}
