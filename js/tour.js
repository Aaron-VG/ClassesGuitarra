// The first visit: a short tour that points at the real buttons, for someone who does not use computers much
import { CHOSEN, NAME } from './personal.js';
import { avatar } from './avatar.js';
import { progress, save, stage } from './store.js';

const $ = (id) => document.getElementById(id);
const FIRST = '#cancion-' + CHOSEN[0];
const STEPS = [
  { to: '#canciones', on: '.trail', title: `Este eres tú, ${NAME}`, text: 'Y este es tu camino. Empiezas en el fuerte y avanzas cada vez que tocas una canción entera.' },
  { to: '#canciones', on: '#focus', title: 'Tú eliges la canción', text: 'Aquí verás la que estás aprendiendo. La escoges de la biblioteca, que va de fácil a difícil. Cuando te la sepas, la das por completada y eliges otra.' },
  { to: '#canciones', on: '#mic', live: true, title: 'Deja que te escuche', text: 'Pulsa ahora este botón. El navegador te preguntará si puede usar el micrófono: di que sí. Solo escucha, no graba nada.', heard: '¡Ya te oigo! Cuando no quieras que escuche, vuelve a pulsarlo.' },
  { to: FIRST, on: '#b-now', title: 'Coge la guitarra y toca', text: 'Aquí ves el acorde que toca y dónde va cada dedo. Tócalo una vez. Si está bien, la canción pasa sola al siguiente. Sin prisa: te espera.' },
  { to: FIRST, on: '#b-demo', title: '¿No te sale?', text: 'Con este botón oyes cómo tiene que sonar. Y si fallas tres veces, aparecerá otro para ayudarte con los dedos.' },
  { to: FIRST, on: '#b-rhythm', title: 'Llévalo con ritmo', text: 'Cada flecha es un golpe: hacia abajo o hacia arriba. Pulsa «Oír el ritmo» para aprenderlo. Con «Solo luces» te marca el compás en silencio mientras tocas.' },
  { to: '#canciones', on: 'nav', title: 'Aquí arriba está lo demás', text: '«Acordes» te dice qué dedo falla. «Cada día» es una práctica de diez minutos. En «Progreso» ves lo que ya te sabes, y se guarda solo.' },
  { to: '#canciones', on: '#help', title: '¡Listo!', text: 'Si se te olvida algo, pulsa «Ayuda» y te lo vuelvo a contar. Ahora, elige tu primera canción.', last: 'Elegir canción' },
];

export const tour = {
  at: -1,
  get on() { return this.at >= 0; },
  start() { this.go(0); },
  go(i) {
    this.at = i;
    if (location.hash !== STEPS[i].to) location.hash = STEPS[i].to; // draws again when the page has changed
    else this.draw();
  },
  stop() {
    this.at = -1; $('tour').hidden = true;
    for (const el of document.querySelectorAll('[inert]')) el.inert = false;
    progress.toured = true; save();
  },
  // Called after every change of page: leaving the tour's own path ends it
  moved() {
    if (!this.on) return;
    if (location.hash === STEPS[this.at].to) this.draw(); else this.stop();
  },
  draw(listening = $('mic').getAttribute('aria-pressed') === 'true') {
    const s = STEPS[this.at], end = this.at === STEPS.length - 1;
    $('tour').hidden = false;
    $('t-who').innerHTML = avatar(stage().at, { happy: end || (s.live && listening) });
    $('t-count').textContent = `${this.at + 1} de ${STEPS.length}`;
    $('t-title').textContent = s.title;
    $('t-text').textContent = s.live && listening ? s.heard : s.text;
    $('t-back').hidden = !this.at; $('t-skip').hidden = end;
    $('t-next').textContent = s.last ?? 'Siguiente';
    // Only the microphone button can be pressed during the tour, so that nobody gets lost
    for (const el of document.querySelectorAll('main,footer,#brand,nav,#names,#help')) el.inert = true;
    $('mic').inert = !s.live;
    this.place(true);
    $('t-next').focus({ preventScroll: true });
  },
  place(scroll) {
    if (!this.on) return;
    const target = document.querySelector(STEPS[this.at].on), card = $('t-card'), ring = $('t-ring').style;
    if (scroll) { scrollTo(0, 0); scrollTo(0, target.getBoundingClientRect().top - 30); }
    const r = target.getBoundingClientRect(), room = innerHeight - card.offsetHeight - 24;
    card.classList.toggle('up', r.bottom > room && r.top > innerHeight - r.bottom); // never on top of what it points at
    Object.assign(ring, { left: `${r.left - 8}px`, top: `${r.top - 8}px`, width: `${r.width + 16}px`, height: `${r.height + 16}px` });
  },
};
$('t-next').onclick = () => { if (tour.at < STEPS.length - 1) tour.go(tour.at + 1); else { tour.stop(); scrollTo(0, 0); } };
$('t-back').onclick = () => tour.go(tour.at - 1);
$('t-skip').onclick = () => tour.stop();
addEventListener('keydown', (e) => { if (e.key === 'Escape' && tour.on) tour.stop(); });
for (const type of ['scroll', 'resize']) addEventListener(type, () => tour.place(false), { passive: true });
