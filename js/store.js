// His progress, kept only in this browser. Works, without remembering, when storage is blocked.
const KEY = 'guitar-progress';
const blank = { opened: false, songs: {}, days: {}, slow: null, es: false, secret: false };
let data = blank;
try { data = { ...blank, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* start fresh */ }

export const progress = data;
export function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* not remembered */ } }
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
