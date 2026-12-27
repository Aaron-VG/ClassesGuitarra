import { CHORDS, OPEN, chordName, noteName, notesOf, shift } from './music.js';
import { wrongNote } from './detect.js';
import { Listener } from './listen.js';
import { LEVELS, SONGS, chordsOf, difficulty, rowsOf } from './songs.js';
import { CHOSEN, MESSAGE, NAME, STORY, SURPRISES, THE_END, line } from './personal.js';
import { KNOWN, NEED, dayKey, pack, progress, restore, save, stage } from './store.js';
import { trail } from './trail.js';
import { avatar } from './avatar.js';
import { tour } from './tour.js';
import { Player, parse } from './rhythm.js';

const $ = (id) => document.getElementById(id);
const ear = new Listener();
let solfege = true, tab = 'present';
const cn = (id) => chordName(id, solfege);
const ordinal = ['sexta', 'quinta', 'cuarta', 'tercera', 'segunda', 'primera'];
const wide = (s) => `la ${ordinal[s]} cuerda (${s === 0 ? 'la más gruesa' : s === 5 ? 'la más fina' : solfege ? noteName(OPEN[s], true).toLowerCase() : noteName(OPEN[s], false)})`;

// A clean chord of his own goes into his progress; the demo guitar's do not
function mark(id) {
  if (ear.playing) return;
  progress.chords[id] = (progress.chords[id] || 0) + 1;
  progress.practice[dayKey()] = (progress.practice[dayKey()] || 0) + 1;
  save();
}
const times = (n) => (n === 1 ? 'una vez' : `${n} veces`);
const chordCount = (song) => rowsOf(song).flatMap((r) => r.cells ?? []).filter((c) => c.chord).length;
function songStatus(song) {
  const n = progress.songs[song.id] || 0, spot = progress.spots[song.id];
  if (isDone(song)) return '✓ Completada';
  if (spot) return `Vas por el ${Math.max(1, Math.floor((spot[0] / chordCount(song)) * 100))} %`;
  return n ? `Tocada entera ${times(n)}` : 'Sin tocar todavía';
}

const named = (text) => text.replace(/\{([^}]+)\}/g, (_, c) => cn(c));
const story = ({ at, k } = stage()) => named(at < STORY.length ? STORY[at].steps[k] : THE_END);
// His songs, until he completes them: the chosen ones first, then any he has started from the library
const chosen = CHOSEN.map((id) => SONGS.find((s) => s.id === id));
const started = (s) => progress.songs[s.id] || progress.spots[s.id];
const mine = () => [...chosen, ...SONGS.filter((s) => !chosen.includes(s) && started(s))].filter((s) => !isDone(s) && s.id !== progress.focus);
const song = (id) => SONGS.find((s) => s.id === id);
const isDone = (s) => progress.done.includes(s.id);
const hard = (s) => { const { level, barres } = difficulty(s); return `<span class="hard"><i aria-hidden="true">${'●'.repeat(level + 1)}<s>${'●'.repeat(2 - level)}</s></i> ${LEVELS[level]}${barres ? ', con cejilla' : ''}</span>`; };
// He chooses which song he is learning, and he says when it is completed
function focusOn(id) { progress.focus = id; progress.done = progress.done.filter((k) => k !== id); save(); }
function complete(id) { progress.done = [...progress.done.filter((k) => k !== id), id]; if (progress.focus === id) progress.focus = null; save(); }
function toLibrary() { songbook.toLibrary = true; if (location.hash === '#canciones') go(); else location.hash = 'canciones'; }

/* ---------- drawings ---------- */

function chordBox(id) {
  const { frets, fingers } = CHORDS[id], x = (s) => 16 + s * 18, y = (f) => 26 + f * 26;
  let g = `<rect x="15" y="22" width="92" height="5" fill="currentColor"/>`;
  for (let s = 0; s < 6; s++) g += `<path d="M${x(s)} 26V130" stroke="currentColor" stroke-width="1.5"/>`;
  for (let f = 1; f < 5; f++) g += `<path d="M16 ${y(f)}H106" stroke="currentColor" stroke-width="1.5"/>`;
  frets.forEach((f, s) => {
    if (f > 0) g += `<circle cx="${x(s)}" cy="${y(f) - 13}" r="9.5" fill="#fff" stroke="#2a1520" stroke-width="1.5"/><text x="${x(s)}" y="${y(f) - 8.5}" font-size="13" text-anchor="middle" fill="#2a1520">${fingers[s]}</text>`;
    else g += `<text x="${x(s)}" y="15" font-size="14" text-anchor="middle" fill="currentColor">${f ? '×' : '○'}</text>`;
  });
  return `<svg viewBox="0 0 122 134" role="img" aria-label="Posición de los dedos para ${cn(id)}">${g}</svg>`;
}

// marks: per string 'ok' | 'bad' | null; now: string being checked, or -1
function fretboard(id, marks, now) {
  const { frets, fingers } = CHORDS[id], y = (s) => 250 - s * 42, edge = [92, 262, 422, 572, 712];
  let g = `<rect x="86" y="14" width="640" height="262" rx="6" fill="#4a2417"/><rect x="86" y="252" width="640" height="24" rx="6" fill="#381a10"/><circle cx="497" cy="145" r="11" fill="#e9d9bd"/><rect x="84" y="14" width="11" height="262" fill="#fff3dc"/>`;
  edge.slice(1).forEach((x, i) => { g += `<path d="M${x} 14V276" stroke="#d9cbb0" stroke-width="5"/><text x="${(edge[i] + x) / 2}" y="303" font-size="24" text-anchor="middle" fill="currentColor">${i + 1}</text>`; });
  frets.forEach((f, s) => {
    const m = marks[s], cy = y(s), col = m === 'ok' ? '#4fd19c' : m === 'bad' ? '#ff6b52' : f < 0 ? '#8d6a58' : '#f3e6cd';
    g += `<path d="M86 ${cy}H726" stroke="${col}" stroke-width="${(m ? 3 : 1) + (6 - s) * 0.8}"/>`;
    const cx = f > 0 ? (edge[f - 1] + edge[f]) / 2 : 52, dark = '#2a1520';
    const fill = m === 'ok' ? '#12694a' : m === 'bad' ? '#c9301c' : f > 0 ? '#fff' : 'none';
    if (s === now) g += `<circle class="ring" cx="${cx}" cy="${cy}" r="25" fill="none" stroke="${f > 0 ? '#fff' : dark}" stroke-width="4"/>`;
    if (f >= 0) g += `<circle cx="${cx}" cy="${cy}" r="18" fill="${fill}" stroke="${f > 0 ? 'none' : dark}" stroke-width="2.5"/>`;
    const label = f < 0 ? '×' : m === 'ok' ? '✓' : m === 'bad' ? '!' : f > 0 ? fingers[s] : '';
    g += `<text x="${cx}" y="${cy + 8}" font-size="25" text-anchor="middle" fill="${m && f >= 0 ? '#fff' : dark}">${label}</text>`;
    g += `<text x="15" y="${cy + 8}" font-size="24" text-anchor="middle" fill="currentColor">${noteName(OPEN[s], solfege)}</text>`;
  });
  return `<svg viewBox="0 0 740 310" role="img" aria-label="Mástil con el acorde de ${cn(id)}. La cuerda más fina, arriba.">${g}</svg>`;
}

/* ---------- 1. the present ---------- */

const present = {
  mode: 'chord',
  amp: [0, 0, 0, 0, 0, 0],
  draw() {
    const body = 'M470 280C470 130 550 66 650 78C730 88 748 132 808 126C876 118 900 26 1010 26C1130 26 1180 150 1180 280C1180 410 1130 534 1010 534C900 534 876 442 808 434C748 428 730 472 650 482C550 494 470 430 470 280Z';
    let g = `<defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf74"/><stop offset="1" stop-color="#e79a35"/></linearGradient><clipPath id="cut"><path d="${body}"/></clipPath></defs>
      <path d="${body}" transform="translate(-14 26)" fill="#8f1d0f"/><rect x="-10" y="250" width="500" height="110" fill="#8f1d0f"/>
      <path d="${body}" fill="url(#wood)" stroke="#6b2f16" stroke-width="12"/>
      <g clip-path="url(#cut)" stroke="#c9822b" stroke-width="2" opacity=".45">${[110, 160, 215, 345, 400, 455].map((y) => `<path d="M460 ${y}C700 ${y - 10} 900 ${y + 12} 1190 ${y}" fill="none"/>`).join('')}</g>
      <circle cx="722" cy="280" r="104" fill="none" stroke="#1c3a94" stroke-width="12"/><circle cx="722" cy="280" r="93" fill="none" stroke="#fff3dc" stroke-width="5"/><circle cx="722" cy="280" r="84" fill="#2a1520"/>
      <rect x="-10" y="222" width="664" height="116" fill="#4a2417"/><rect x="-10" y="322" width="664" height="16" fill="#381a10"/>
      ${[30, 118, 201, 279, 353, 423, 489, 551, 610].map((x) => `<rect x="${x}" y="222" width="6" height="116" fill="#d9cbb0"/>`).join('')}
      ${[240, 388, 520].map((x) => `<circle cx="${x}" cy="280" r="9" fill="#fff3dc"/>`).join('')}
      <rect x="1000" y="196" width="44" height="168" rx="8" fill="#4a2417"/><rect x="1008" y="212" width="8" height="136" fill="#fff3dc"/>`;
    for (let s = 0; s < 6; s++) g += `<path class="str" stroke="#fff6e4" stroke-width="${4.4 - s * 0.55}" fill="none"/>`;
    g += `<rect id="hit" x="0" y="215" width="1010" height="130" fill="transparent" style="cursor:pointer"/>
      <g class="bow" stroke-linejoin="round"><path d="M856 60H916V510H856Z" fill="#1c3a94"/><path d="M900 60H916V510H900Z" fill="#142a6e"/>
      <path d="M880 290C840 360 800 420 770 470L812 462L826 500C860 440 890 370 896 300Z" fill="#142a6e"/><path d="M892 290C930 360 960 410 1000 462L956 462L944 502C912 440 886 370 876 300Z" fill="#1c3a94"/>
      <path d="M886 280C840 170 720 130 690 190C664 246 760 330 886 280Z" fill="#2b51c4"/><path d="M886 280C830 214 756 188 738 214C726 244 800 292 886 280Z" fill="#142a6e"/>
      <path d="M886 280C930 170 1052 130 1082 190C1108 246 1012 330 886 280Z" fill="#2b51c4"/><path d="M886 280C942 214 1016 188 1034 214C1046 244 972 292 886 280Z" fill="#142a6e"/>
      <rect x="850" y="244" width="72" height="70" rx="20" fill="#3b63dc"/></g>`;
    for (let i = 0; i < 46; i++) g += `<rect class="bit" style="--d:${(i % 12) * 0.07}s" x="${540 + ((i * 137) % 650)}" y="${(i * 53) % 130}" width="16" height="${10 + (i % 3) * 7}" fill="${['#f4b63f', '#fff', '#ffd3c9', '#2b51c4'][i % 4]}"/>`;
    $('guitar').innerHTML = g;
    this.strs = [...$('guitar').querySelectorAll('.str')];
    $('hit').addEventListener('pointerdown', (e) => {
      const r = $('hit').getBoundingClientRect(), s = Math.max(0, Math.min(5, Math.round(((e.clientY - r.top) / r.height) * 6 - 0.5)));
      ear.play([OPEN[s]]);
      this.amp[s] = 9;
      if (!this.opened) $('p-text').textContent = 'Eso ha sido una sola cuerda. Para deshacer el lazo hace falta un acorde entero.';
    });
    this.wiggle();
  },
  wiggle() {
    const t = performance.now(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    this.strs.forEach((p, s) => {
      const y = 235 + s * 18, a = still || this.amp[s] < 0.2 ? 0 : this.amp[s] * Math.sin(t / 9 + s);
      p.setAttribute('d', `M-10 ${y}Q500 ${y + a * 2} 1012 ${y}`);
      this.amp[s] *= 0.965;
    });
    if (tab === 'present') requestAnimationFrame(() => this.wiggle()); else this.idle = true;
  },
  show() { if (this.idle) { this.idle = false; this.wiggle(); } },
  chord(ev) {
    this.amp = this.amp.map(() => 11);
    if (this.opened) return;
    if (!ev.id) { $('p-text').textContent = ev.why === 'single' ? 'Eso ha sido una sola cuerda. Para deshacer el lazo hace falta un acorde entero.' : 'He oído algo, pero no un acorde claro. Prueba otra vez y déjalo sonar.'; return; }
    this.set(true, ev.id);
  },
  set(open, id) {
    this.opened = open;
    if (open) { progress.opened = true; save(); }
    document.body.classList.toggle('wrapped', !open);
    $('guitar').classList.toggle('open', open);
    $('p-title').textContent = open ? `¡Feliz cumpleaños, ${NAME}!` : `${NAME}, toca un acorde para abrir tu regalo`;
    $('p-text').textContent = open ? `Lo has abierto con un ${cn(id)}. ${MESSAGE}` : 'Activa el micrófono, coge la guitarra y toca. El lazo te está escuchando.';
    $('p-go').textContent = progress.toured ? 'Elegir una canción' : 'Enséñame cómo funciona';
    $('p-demo').hidden = open; $('p-wrap').hidden = $('p-go').hidden = !open;
  },
};
$('p-demo').onclick = () => ear.play(notesOf(CHORDS.G.frets));
$('p-wrap').onclick = () => present.set(false);

/* ---------- 2. songbook ---------- */

const beat = new Player(ear, (k) => $('r-cells').querySelectorAll('i').forEach((c, i) => c.classList.toggle('on', i === k)));
const rhythm = {
  slow: true,
  load(song) {
    beat.stop();
    this.now = song?.strum ? parse(song.strum) : null;
    if (this.now) {
      $('r-cells').innerHTML = this.now.cells.map((c, i) => `<i class="${c === 'U' ? 'up' : ''}">${c === '.' ? '<svg viewBox="0 0 24 30"></svg>' : '<svg viewBox="0 0 24 30"><path d="M12 3V26M4 18L12 27L20 18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'}<small>${this.now.six ? i + 1 : i % 2 ? 'y' : i / 2 + 1}</small></i>`).join('');
      $('r-cells').setAttribute('aria-label', `Un compás: ${this.now.cells.map((c) => ({ D: 'abajo', U: 'arriba', '.': 'deja sonar' })[c]).join(', ')}`);
    }
  },
  draw() {
    $('b-rhythm').hidden = !this.now || !songbook.order[songbook.pos];
    $('b-rhythm').classList.toggle('going', !!beat.on);
    $('r-play').textContent = beat.on === 'sound' ? 'Parar' : 'Oír el ritmo';
    $('r-light').textContent = beat.on === 'silent' ? 'Parar' : 'Solo luces';
    $('r-speed').setAttribute('aria-pressed', this.slow);
    $('r-say').textContent = beat.on === 'sound' ? 'Mientras suena no te escucho. Cuando lo tengas, pulsa «Parar».'
      : beat.on === 'silent' ? 'Sigue la luz. Va en silencio para poder oírte a ti.'
      : 'Repite este compás hasta que toque cambiar de acorde.';
  },
  start(sound) {
    const cur = () => songbook.order[songbook.pos];
    beat.start({ ...this.now, bpm: this.now.bpm * (this.slow ? 0.6 : 1) }, () => notesOf(CHORDS[cur().chord].frets).map((n) => (n == null ? n : n + songbook.fret)), sound);
    this.draw();
  },
  stop() { beat.stop(); this.draw(); },
};
$('r-play').onclick = () => (beat.on === 'sound' ? rhythm.stop() : rhythm.start(true));
$('r-light').onclick = () => (beat.on === 'silent' ? rhythm.stop() : rhythm.start(false));
$('r-speed').onclick = () => { rhythm.slow = !rhythm.slow; if (beat.on) rhythm.start(beat.on === 'sound'); else rhythm.draw(); };

const songbook = {
  mode: 'chord', song: null, capo: false,
  get fret() { return this.capo ? this.song.capo : 0; },
  open(id) {
    this.song = SONGS.find((s) => s.id === id) ?? null;
    this.capo = false;
    if (!this.song) return beat.stop();
    this.restart();
    const spot = progress.spots[id];
    if (spot && spot[0] < this.order.length) {
      [this.pos, this.helped] = spot;
      this.say = `Seguimos donde lo dejaste. Toca ${cn(this.order[this.pos].chord)}.`;
    }
  },
  restart() {
    this.pos = 0; this.times = []; this.last = 0; this.misses = 0; this.helped = false; this.worst = null; this.news = null; this.heardAt = 0; this.slipped = false;
    this.rows = rowsOf(this.song);
    this.order = this.rows.flatMap((r) => r.cells ?? []).filter((c) => c.chord);
    this.say = 'Toca el primer acorde cuando quieras. Sin prisa: la canción te espera.';
    rhythm.load(this.song);
    this.draw();
  },
  draw() {
    $('b-list').hidden = !!this.song; $('b-song').hidden = !this.song;
    if (this.song) this.drawSong(); else this.drawList();
  },
  drawList() {
    const { at } = stage(), now = song(progress.focus), own = mine(), done = progress.done.map(song);
    const library = SONGS.filter((s) => !own.includes(s) && !done.includes(s) && s !== now && !s.secret).sort((a, b) => difficulty(a).score - difficulty(b).score);
    const sleeves = (songs) => `<div class="sleeves">${songs.map((s) => {
      if (s.secret && !progress.secret) return `<div><span class="sleeve ${s.look}"><b>¿?</b></span><span>Termina una canción cualquiera y se abrirá.</span></div>`;
      return `<a href="#cancion-${s.id}"><span class="sleeve ${s.look}"><b>${s.title}</b></span>${s.sections ? `<span>${s.by}</span>` : ''}${hard(s)}<span class="chords">${chordsOf(s).map(cn).join(', ')}</span><span>${songStatus(s)}</span></a>`;
    }).join('')}</div>`;
    $('b-list').innerHTML = `<h1>¿Qué tocamos hoy, ${NAME}?</h1>
      <div id="focus">${now ? `<a class="sleeve ${now.look}" href="#cancion-${now.id}" aria-label="${now.title}"></a><div><h2>Tu canción de ahora</h2><p class="what">${now.title}</p><p>${hard(now)}</p><p>${songStatus(now)}</p><div class="row"><a class="btn main" href="#cancion-${now.id}">${started(now) ? 'Seguir tocando' : 'Empezar a tocar'}</a>${progress.songs[now.id] ? '<button data-do="done">Ya me la sé</button>' : ''}<button data-do="library">Elegir otra</button></div></div>`
        : `<div><h2>${done.length ? 'Elige tu próxima canción' : 'Elige tu canción'}</h2><p>Entra en la que más te apetezca y pulsa «Quiero aprender esta». Cuando te la sepas, la das por completada y eliges otra.</p><div class="row"><button class="main" data-do="library">Ver las canciones</button></div></div>`}</div>
      ${trail()}
      <div class="story">${avatar(at, { happy: at === STORY.length })}<div><p class="say">${story()}</p><p>${at < STORY.length ? `Cada ${NEED} canciones distintas que toques enteras, pasas de parada. Valen todas, en el orden que quieras.` : 'Has recorrido el camino entero. Ahora, a completarlas todas.'}</p></div></div>
      ${own.length ? `<div id="songs"><h2 class="stop">Tus canciones</h2><p>Las que hemos elegido para ti y las que tienes empezadas.</p>${sleeves(own)}</div>` : ''}
      <div id="library"><h2 class="stop">Biblioteca</h2><p>De más fácil a más difícil. Elige la que quieras.</p>${LEVELS.map((name, i) => [name, library.filter((s) => difficulty(s).level === i)])
        .filter(([, songs]) => songs.length).map(([name, songs]) => `<h3>${name}</h3>${sleeves(songs)}`).join('')}</div>
      ${done.length ? `<div><h2 class="stop">Completadas</h2>${sleeves(done)}</div>` : ''}
      ${SONGS.filter((s) => s.secret && !own.includes(s) && !done.includes(s) && s !== now).map((s) => `<div><h2 class="stop">Canción secreta</h2>${sleeves([s])}</div>`).join('')}`;
    if (this.toLibrary) requestAnimationFrame(() => ($('songs') ?? $('library')).scrollIntoView());
    this.toLibrary = false;
  },
  drawSong() {
    const song = this.song, cur = this.order[this.pos], next = this.order[this.pos + 1];
    $('b-title').textContent = song.title; $('b-from').textContent = song.by; $('b-tip').textContent = named(song.tip);
    const whole = progress.songs[song.id] || 0, focused = progress.focus === song.id;
    $('b-hard').innerHTML = `${hard(song)}${isDone(song) ? '<b>✓ Completada</b>' : focused ? '<b>Tu canción de ahora</b>' : ''}`;
    $('b-focus').hidden = focused;
    $('b-focus').textContent = isDone(song) ? 'Volver a practicarla' : 'Quiero aprender esta';
    let n = 0;
    $('b-lyrics').innerHTML = this.rows.map((r) => (r.label ? `<h2>${r.label}</h2>` : `<p class="${r.chart ? 'chart' : ''}">${r.cells.map((c) => {
      const k = c.chord ? n++ : n, cls = k < this.pos ? 'done' : c.chord && k === this.pos ? 'now' : '';
      return `<span class="seg ${cls}">${c.chord ? `<button data-k="${k}" aria-label="${cn(c.chord)}, empezar aquí">${cn(c.chord)}</button>` : '<b></b>'}${r.chart ? '' : `<span>${c.text}</span>`}</span>`;
    }).join('')}</p>${r.es && progress.es ? `<p class="es">${r.es}</p>` : ''}`)).join('');
    $('b-video').hidden = !song.video;
    $('b-video').href = `https://www.youtube.com/watch?v=${song.video}`;
    $('b-sheet').hidden = !song.sheet;
    if (song.sheet) $('b-sheet').href = song.sheet;
    $('b-es').hidden = !song.text;
    $('b-es').setAttribute('aria-pressed', progress.es);
    $('b-about').hidden = !song.about;
    if (song.about) $('b-about').innerHTML = `<p>${song.about}</p><a href="https://www.google.com/search?q=${encodeURIComponent(`${song.title} ${song.by} letra traducida al español`)}" target="_blank" rel="noopener">Buscar la traducción</a>`;
    const at = $('b-lyrics').querySelector('.now'), box = at?.getBoundingClientRect();
    if (at && (r768() || (this.pos && (box.top < 90 || box.bottom > innerHeight - 140)))) at.scrollIntoView({ block: 'center' });
    $('b-now').innerHTML = cur
      ? `${chordBox(cur.chord)}<div><strong>${cn(cur.chord)}</strong>${next ? `y luego ${cn(next.chord)}` : 'el último'}</div>`
      : `${avatar(stage().at, { happy: true })}<strong>¡Bravo, ${NAME}!</strong>`;
    const w = this.worst;
    $('b-say').textContent = cur ? this.say : `${this.ending}${w ? ` El cambio más lento ha sido de ${cn(w.from)} a ${cn(w.to)}: ${(w.ms / 1000).toFixed(1).replace('.', ',')} segundos.` : ''}`;
    $('b-demo').hidden = !cur && !w;
    $('b-demo').textContent = cur ? 'Oír este acorde' : 'Practicar ese cambio';
    $('b-demo').classList.toggle('main', !!cur && this.misses < 3);
    $('b-song').classList.toggle('over', !cur);
    $('b-next').hidden = !!cur;
    $('b-next').classList.toggle('main', isDone(song));
    $('b-done').hidden = !!cur || isDone(song) || !whole;
    $('b-again').textContent = cur ? 'Empezar de nuevo' : 'Tocarla otra vez';
    $('b-story').hidden = !!cur || !this.news;
    if (this.news) $('b-story').innerHTML = `${this.news.moved ? `<b>${this.news.at < STORY.length ? `Nueva parada: ${STORY[this.news.at].place}` : 'Fin del camino'}</b>` : ''}${story(this.news)}`;
    $('b-fix').hidden = !cur || this.misses < 3;
    if (cur) $('b-fix').textContent = `Ayúdame con ${cn(cur.chord)}`;
    $('b-capo').hidden = !song.capo;
    if (song.capo) $('b-capo').textContent = `Como en el disco: cejilla en el traste ${song.capo}`;
    $('b-capo').setAttribute('aria-pressed', this.capo);
    rhythm.draw();
  },
  chord(ev) {
    const cur = this.song && this.order[this.pos];
    if (!cur) return;
    ev = { ...ev, id: shift(ev.id, -this.fret) }; // with a capo, a G shape sounds higher: think in shapes
    const now = performance.now(), prev = this.order[this.pos - 1], strumming = now - this.heardAt < 900;
    this.heardAt = now;
    if (ev.id === cur.chord) {
      this.slipped = false;
      if (prev && prev.chord !== cur.chord && !this.demo && this.last) this.times.push({ from: prev.chord, to: cur.chord, ms: now - this.last });
      this.last = this.demo ? 0 : now; this.pos++; this.misses = 0;
      this.say = line('right', { chord: cn(cur.chord) });
      mark(cur.chord);
      if (this.pos === this.order.length) this.finish();
      else if (!this.demo) { progress.spots[this.song.id] = [this.pos, this.helped]; save(); }
    } else if (prev && ev.id === prev.chord && !this.demo) {
      // Still strumming the chord he has just played: that is the rhythm, not a mistake. Only after a good while, offer help
      this.last = now; this.slipped = false; this.misses += 1 / 8;
      this.say = this.misses === 3 ? line('stuck') : `Sigue el ritmo con ${cn(prev.chord)}. Cuando toque, cambia a ${cn(cur.chord)}.`;
    } else if (strumming && !this.slipped && !this.demo) {
      this.slipped = true; // halfway through a change two chords mix: wait for the next strum before correcting him
      return;
    } else { this.misses = Math.floor(this.misses) + 1; this.say = complain(ev, cur.chord) + (this.misses === 3 ? ` ${line('stuck')}` : ''); }
    this.demo = false;
    this.draw();
  },
  finish() {
    rhythm.stop();
    const before = stage();
    this.ending = SURPRISES[this.song.id] ?? line('finish', { song: this.song.title });
    if (!progress.secret && !this.song.secret) this.ending += ' Y se ha abierto la canción secreta: está al final de la lista.';
    progress.secret = true;
    this.worst = this.times.length ? this.times.reduce((a, b) => (b.ms > a.ms ? b : a)) : null;
    if (this.worst) progress.slow = [this.worst.from, this.worst.to];
    delete progress.spots[this.song.id];
    if (!this.helped) {
      const n = progress.songs[this.song.id] = (progress.songs[this.song.id] || 0) + 1;
      if (!isDone(this.song)) this.ending += `${n > 1 ? ` Ya la has tocado entera ${times(n)}.` : ''} ¿Ya te la sabes? Eso lo decides tú.`;
      const now = stage();
      if (now.at !== before.at || now.k !== before.k) this.news = { ...now, moved: now.at !== before.at };
    } else this.ending += ' Para que cuente, tócala entera y sin escuchar los acordes.';
    save();
    if (r768()) requestAnimationFrame(() => $('b-now').scrollIntoView({ block: 'center' })); // the ending is above the lyrics on a phone
  },
  jump(k) {
    this.pos = k; this.last = 0; this.misses = 0; this.helped = true; // only a whole song counts as played
    this.say = `Desde aquí. Toca ${cn(this.order[k].chord)} cuando quieras.`;
    this.draw();
  },
  hide() { this.last = 0; rhythm.stop(); }, // time spent on another page is not a slow chord change
};
const r768 = () => innerWidth <= 760;
$('b-lyrics').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) songbook.jump(+b.dataset.k); };
$('b-again').onclick = () => { delete progress.spots[songbook.song.id]; save(); songbook.restart(); };
$('b-focus').onclick = () => { focusOn(songbook.song.id); songbook.draw(); };
$('b-done').onclick = () => {
  complete(songbook.song.id);
  songbook.ending = `¡${songbook.song.title}, completada! Enhorabuena, ${NAME}. Ahora elige la siguiente.`;
  songbook.draw();
};
$('b-next').onclick = (e) => { e.preventDefault(); toLibrary(); };
$('b-list').onclick = (e) => {
  const what = e.target.closest('[data-do]')?.dataset.do;
  if (what === 'done') { complete(progress.focus); songbook.draw(); }
  if (what === 'library') toLibrary();
};
$('b-capo').onclick = () => { songbook.capo = !songbook.capo; songbook.say = songbook.capo ? `Pon la cejilla en el traste ${songbook.song.capo}. Los dedos van igual y ahora suena en el tono del disco. Si tocas encima del disco, ponte auriculares.` : 'Sin cejilla. Los dedos van igual, pero suena un poco más grave que el disco.'; songbook.draw(); };
$('b-es').onclick = () => { progress.es = !progress.es; save(); songbook.draw(); };
$('b-fix').onclick = () => { workshop.back = songbook.song; workshop.load(songbook.order[songbook.pos].chord); location.hash = 'acordes'; };
$('b-demo').onclick = () => {
  const cur = songbook.order[songbook.pos];
  if (cur) {
    if (beat.on === 'sound') rhythm.stop();
    songbook.demo = songbook.helped = true;
    return ear.play(notesOf(CHORDS[cur.chord].frets).map((n) => (n == null ? n : n + songbook.fret)));
  }
  daily.stop(); daily.panel = 'change'; daily.use([songbook.worst.from, songbook.worst.to]);
  location.hash = 'cada-dia';
};

function complain(ev, want) {
  if (ev.why === 'single') return `Solo he oído una cuerda. Toca el ${cn(want)} entero.`;
  if (!ev.id) return `No lo he pillado bien. Deja sonar el ${cn(want)} un poco más.`;
  return `Eso ha sonado a ${cn(ev.id)}. Aquí toca ${cn(want)}.`;
}

/* ---------- 3. chord workshop ---------- */

const workshop = {
  id: 'Am', checking: false, at: -1, marks: [],
  get mode() { return this.checking ? 'note' : 'chord'; },
  load(id = this.id, checking = false) {
    this.id = id; this.checking = checking; this.marks = Array(6).fill(null);
    this.at = checking ? CHORDS[id].frets.findIndex((f) => f >= 0) : -1;
    this.say = checking ? `Mantén puesto el ${cn(id)} y toca las cuerdas de una en una. Empieza por ${this.string()}.` : 'Coloca los dedos, rasguea una vez y deja que suene.';
    ear.mode = this.mode; ear.hush(); this.draw();
  },
  string(s = this.at) { return wide(s); },
  draw() {
    $('w-chords').innerHTML = Object.keys(CHORDS).map((c) => `<button data-c="${c}" aria-pressed="${c === this.id}">${cn(c)}</button>`).join('');
    $('w-back').hidden = !this.back;
    if (this.back) { $('w-back').href = '#cancion-' + this.back.id; $('w-back').textContent = `Volver a ${this.back.title}`; }
    $('w-title').textContent = cn(this.id); $('w-say').textContent = this.say;
    $('w-board').innerHTML = fretboard(this.id, this.marks, this.at);
    $('w-mode').textContent = this.checking ? 'Volver a rasguear' : 'Comprobar cuerda a cuerda';
  },
  chord(ev) {
    const { frets, fingers } = CHORDS[this.id];
    let w = ev.id ? wrongNote(ev.peaks, frets) : null;
    // Another chord altogether? Then one finger will not explain it, so do not blame one.
    if (w && ev.id !== this.id && (w.string < 0 || wrongNote(ev.peaks, frets.map((f, s) => (s === w.string ? w.fret : f))))) w = null;
    const skip = w && w.string >= 0 && frets[w.string] < 0;
    const ok = ev.id === this.id && (!w || skip || w.string < 0); // never criticise without knowing which finger
    this.marks = frets.map((f, s) => (ok && f >= 0 ? 'ok' : w?.string === s && !skip ? 'bad' : null));
    if (ok) mark(this.id);
    if (ok) this.say = `${line('clean', { chord: cn(this.id) })}${skip ? ` Un truco: no toques ${this.string(w.string)}.` : ''}`;
    else if (w?.string >= 0 && !skip) {
      const f = frets[w.string];
      this.say = `Casi es ${cn(this.id)}. ${f === 0 ? `Algún dedo está pisando ${this.string(w.string)}, que tiene que sonar al aire.`
        : w.fret === 0 ? `Parece que ${this.string(w.string)} ha sonado al aire. Písala con el dedo ${fingers[w.string]} en el traste ${f}.`
        : `Parece que tienes el dedo ${fingers[w.string]} en el traste ${w.fret}, y va en el ${f}.`}`;
    } else this.say = `${complain(ev, this.id)} Compruébalo cuerda a cuerda para ver qué falla.`;
    this.draw();
  },
  note(p) {
    if (this.at < 0) return;
    const s = this.at, f = CHORDS[this.id].frets[s], finger = CHORDS[this.id].fingers[s];
    const heard = p ? Math.round(p.midi) - OPEN[s] : null, cap = (t) => t[0].toUpperCase() + t.slice(1);
    if (heard === f) {
      this.marks[s] = 'ok';
      this.at = s < 5 ? s + 1 : -1;
      this.say = this.at < 0 ? `Suenan todas las cuerdas. ¡Un ${cn(this.id)} bien limpio! Ahora rasguéalo.` : `Bien. Ahora, ${this.string()}.`;
    } else {
      if (heard === null || (heard >= 0 && heard < 6)) this.marks[s] = 'bad';
      this.say = heard === null ? (f ? `${cap(this.string())} suena apagada. Aprieta más el dedo ${finger}, bien pegado al traste.` : `${cap(this.string())} suena apagada. Seguramente la está rozando otro dedo.`)
        : heard < 0 || heard > 5 ? `Esa parece otra cuerda. Vamos por ${this.string()}.`
        : heard === 0 ? `${cap(this.string())} ha sonado al aire. Písala con el dedo ${finger} en el traste ${f}.`
        : f === 0 ? `He oído el traste ${heard}. Aquí ${this.string()} tiene que sonar al aire.`
        : `He oído el traste ${heard}. El dedo ${finger} va en el traste ${f} de ${this.string()}.`;
    }
    this.draw();
  },
  demo(right) {
    const { frets, fingers } = CHORDS[this.id], lift = [1, 2, 3].find((n) => fingers.filter((f) => f === n).length === 1); // never the bar
    if (this.checking) {
      if (this.at < 0) this.load(this.id, true);
      const f = frets[this.at];
      return ear.play([OPEN[this.at] + (right ? f : 0)], { muffled: !right && !f });
    }
    ear.play(notesOf(frets.map((f, s) => (!right && fingers[s] === lift ? 0 : f))));
  },
};
$('w-chords').onclick = (e) => { const b = e.target.closest('button'); if (b) workshop.load(b.dataset.c); };
$('w-mode').onclick = () => workshop.load(workshop.id, !workshop.checking);
$('w-right').onclick = () => workshop.demo(true);
$('w-wrong').onclick = () => workshop.demo(false);

/* ---------- 4. ten minutes a day ---------- */

const PAIRS = [['Am', 'E'], ['G', 'D'], ['C', 'G'], ['Am', 'C']];
const daily = {
  panel: 'change', pair: progress.slow ?? PAIRS[0], count: 0, left: 60, running: false,
  use(pair) { this.pair = pair; this.count = 0; this.left = 60; this.say = undefined; },
  week() {
    return [6, 5, 4, 3, 2, 1, 0].map((ago) => {
      const d = new Date(); d.setDate(d.getDate() - ago);
      return [ago ? d.toLocaleDateString('es-ES', { weekday: 'short' }) : 'hoy', progress.days[dayKey(d)] || 0];
    });
  },
  get mode() { return this.panel === 'tune' ? 'tuner' : 'chord'; },
  draw() {
    $('d-tune').setAttribute('aria-pressed', this.panel === 'tune');
    $('d-change').setAttribute('aria-pressed', this.panel === 'change');
const week = this.week(), top = Math.max(20, ...week.map((d) => d[1]));
    $('d-week').innerHTML = `<h2>Tu mejor minuto de cada día</h2>${week.some((d) => d[1]) ? '' : 'Aquí saldrá tu primer minuto.'}<div class="bars">${week.map(([d, v]) => `<div class="${d === 'hoy' ? 'today' : ''}">${v || '–'}<i style="height:${(v / top) * 64}px"></i>${d}</div>`).join('')}</div>`;
    if (this.panel === 'tune') {
      $('d-panel').innerHTML = `<div class="count"><strong id="t-note" style="font-size:clamp(70px,11vw,120px)">–</strong><span id="t-cents"></span></div><div class="gauge"><i id="t-pin"></i></div>
        <p class="say" id="t-say" role="status">Toca una cuerda cualquiera. Ya averiguo yo cuál es.</p>
        <div class="strings">${OPEN.map((m, s) => `<button data-s="${s}" aria-label="Escuchar la ${ordinal[s]} cuerda">${noteName(m, solfege)}</button>`).join('')}</div><p>¿No tienes la guitarra a mano? Los botones tocan cada cuerda un poco desafinada.</p>`;
      return;
    }
    const same = (a, b) => a.join() === b.join(), extra = [progress.slow, this.pair].filter((p, i, all) => p && !PAIRS.some((q) => same(p, q)) && all.findIndex((q) => q && same(p, q)) === i);
    $('d-panel').innerHTML = `<div class="row pick" id="c-pairs">${[...extra, ...PAIRS].map((p) => `<button data-p="${p}" aria-pressed="${p.join() === this.pair.join()}">${p.map(cn).join(' – ')}</button>`).join('')}</div>
      <div class="count"><strong>${this.count}</strong><span>segundos<b>${this.left}</b></span></div>
      <div class="pair">${this.pair.map((c, i) => `<div class="${this.running && this.count % 2 === i ? 'now' : ''}">${chordBox(c)}${cn(c)}</div>`).join('')}</div>
      <p class="say" role="status">${this.say ?? 'Pasa de un acorde al otro todas las veces que puedas. Solo cuentan los que suenan bien.'}</p>
      <div class="row"><button class="main" id="c-go">${this.running ? 'Parar' : 'Empezar el minuto'}</button><button id="c-demo">Enséñame</button></div>`;
  },
  start(demo) {
    this.stop(); this.count = 0; this.left = 60; this.running = true; this.say = `¡Venga! Empieza por ${cn(this.pair[0])}.`;
    this.clock = setInterval(() => { this.left--; if (this.left <= 0) this.finish(); else this.draw(); }, 1000);
    if (demo) { const hit = () => ear.play(notesOf(CHORDS[this.pair[this.count % 2]].frets), { seconds: 1 }); hit(); this.robot = setInterval(hit, 1100); }
    this.demo = demo; this.draw();
  },
  stop() { clearInterval(this.clock); clearInterval(this.robot); this.running = false; },
  finish() {
    this.stop();
const best = Math.max(0, ...Object.values(progress.days)), key = dayKey();
    if (!this.demo && this.count) { progress.days[key] = Math.max(progress.days[key] || 0, this.count); save(); }
    this.say = this.demo ? 'Esto era un ejemplo. Te toca.' : `${this.count} ${this.count === 1 ? 'cambio limpio' : 'cambios limpios'}. ${this.count > best ? line('record') : `Tu mejor marca es ${best}.`}`;
    this.draw();
  },
  chord(ev) {
    if (!this.running || this.panel !== 'change') return;
    const want = this.pair[this.count % 2];
    if (ev.id === want) { this.count++; mark(want); this.say = `Ahora, ${cn(this.pair[this.count % 2])}.`; } else this.say = complain(ev, want);
    this.draw();
  },
  pitch(p) {
    if (!$('t-note')) return;
    const s = OPEN.reduce((b, m, i) => (Math.abs(p.midi - m) < Math.abs(p.midi - OPEN[b]) ? i : b), 0);
    const cents = Math.round((p.midi - OPEN[s]) * 100), name = noteName(OPEN[s], solfege);
    $('t-note').textContent = name;
    $('t-cents').textContent = `${ordinal[s]} cuerda`;
    $('t-pin').style.setProperty('--x', `${50 + Math.max(-50, Math.min(50, cents))}%`);
    $('t-say').textContent = Math.abs(cents) <= 5 ? `${name}, afinada.` : cents < 0 ? `Está baja. Tensa ${cents > -15 ? 'un pelín ' : ''}la ${ordinal[s]} cuerda.` : `Está alta. Afloja ${cents < 15 ? 'un pelín ' : ''}la ${ordinal[s]} cuerda.`;
  },
  hide() { this.stop(); },
};
const setPanel = (p) => { daily.stop(); daily.panel = p; ear.mode = daily.mode; daily.draw(); };
$('d-tune').onclick = () => setPanel('tune');
$('d-change').onclick = () => setPanel('change');
$('d-panel').onclick = (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.s) ear.play([OPEN[b.dataset.s] + [-0.3, 0.12, -0.1, 0.02, 0.35, -0.18][b.dataset.s]], { seconds: 2.5 });
  else if (b.dataset.p) { daily.stop(); daily.use(b.dataset.p.split(',')); daily.draw(); }
  else if (b.id === 'c-go') { if (daily.running) { daily.finish(); } else daily.start(false); }
  else if (b.id === 'c-demo') daily.start(true);
};

/* ---------- 5. how far he has come ---------- */

const journey = {
  mode: 'chord',
  draw() {
    const songs = SONGS.filter((s) => !s.secret || progress.secret), n = (s) => progress.songs[s.id] || 0;
    const learned = progress.done.map(song), going = songs.filter((s) => !isDone(s) && (s.id === progress.focus || n(s) || progress.spots[s.id])).sort((a, b) => (b.id === progress.focus) - (a.id === progress.focus)), { at } = stage();
    const ids = Object.keys(CHORDS), known = ids.filter((c) => progress.chords[c] >= KNOWN), days = new Set([...Object.keys(progress.practice), ...Object.keys(progress.days)]).size;
    const sum = (k, one, many) => `<div><strong>${k}</strong>${k === 1 ? one : many}</div>`;
    $('j-title').textContent = learned.length || going.length || days ? `Así vas, ${NAME}` : `Aquí verás cómo avanzas, ${NAME}`;
    $('j-sums').innerHTML = `<div><strong>${Math.min(at + 1, STORY.length)}</strong>${at < STORY.length ? `parada de ${STORY.length}: ${STORY[at].place}` : 'paradas: camino completo'}</div>` + sum(learned.length, 'canción completada', 'canciones completadas') + sum(known.length, 'acorde dominado', 'acordes dominados') + sum(days, 'día con la guitarra', 'días con la guitarra');
    const group = (title, list) => (list.length ? `<h2>${title}</h2><ul>${list.map((s) => `<li><a href="#cancion-${s.id}"><b>${s.title}</b><span>${s.id === progress.focus ? 'Tu canción de ahora. ' : ''}${songStatus(s)}</span>${hard(s)}</a></li>`).join('')}</ul>` : '');
    $('j-songs').innerHTML = group('En marcha', going) + group('Completadas', learned)
      + (progress.focus ? `<a class="btn main" href="#cancion-${progress.focus}">Tocar ${song(progress.focus).title}</a>` : '<button class="main" id="j-pick">Elegir una canción</button>')
      + `<p class="note">Una canción está completada cuando tú lo dices, después de tocarla entera.</p>`;
    $('j-chords').innerHTML = `<h2>Tus acordes</h2><ul>${ids.map((c) => { const k = progress.chords[c] || 0; return `<li><button data-c="${c}"><b>${cn(c)}</b><span>${k >= KNOWN ? 'Dominado' : k ? `${k} de ${KNOWN}` : 'Sin estrenar'}</span><i class="bar"><i style="width:${Math.min(100, (k / KNOWN) * 100)}%"></i></i></button></li>`; }).join('')}</ul>${progress.slow ? `<p class="note">El cambio que más te cuesta: de ${cn(progress.slow[0])} a ${cn(progress.slow[1])}. <a href="#cada-dia" id="j-slow">Practicarlo</a></p>` : ''}`;
    $('j-say').textContent = this.say ?? ''; this.say = null;
    $('j-link').hidden = true;
  },
};
$('j-chords').onclick = (e) => {
  const b = e.target.closest('[data-c]');
  if (b) { workshop.load(b.dataset.c); location.hash = 'acordes'; }
  if (e.target.id === 'j-slow') { daily.stop(); daily.panel = 'change'; daily.use(progress.slow); }
};
$('j-songs').onclick = (e) => { if (e.target.id === 'j-pick') toLibrary(); };
$('j-copy').onclick = async () => {
  const link = `${location.origin}${location.pathname}#copia=${pack()}`;
  try {
    await navigator.clipboard.writeText(link);
    $('j-say').textContent = 'Copiado. Guárdalo en tus notas o envíatelo. Al abrirlo, recuperas todo esto.';
  } catch {
    $('j-say').textContent = 'Copia este enlace y guárdalo:';
    $('j-link').hidden = false; $('j-link').value = link; $('j-link').select();
  }
};

/* ---------- shell ---------- */

const screens = { present, songbook, workshop, daily, journey };
const ROUTES = { regalo: 'present', canciones: 'songbook', acordes: 'workshop', 'cada-dia': 'daily', progreso: 'journey' };
function go() {
  if (location.hash.startsWith('#copia=')) {
    journey.say = restore(location.hash.slice(7)) ? 'Progreso recuperado. Aquí lo tienes todo.' : 'Este enlace está incompleto. Cópialo entero y prueba otra vez.';
    history.replaceState(null, '', '#progreso'); // so that reloading does not bring the copy back again
  }
  const hash = location.hash.slice(1), song = SONGS.find((s) => '#cancion-' + s.id === location.hash);
  const next = song ? 'songbook' : ROUTES[hash] ?? (progress.opened ? 'songbook' : 'present');
  if (next !== tab) screens[tab].hide?.();
  tab = next;
  document.body.dataset.tab = tab;
  document.body.classList.toggle('wrapped', tab === 'present' && !present.opened);
  for (const k in screens) $('s-' + k).hidden = k !== tab;
  document.querySelectorAll('nav a').forEach((a) => (a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  ear.hush(); ear.mode = screens[tab].mode;
  if (tab === 'present') present.show();
  // Coming back from the workshop keeps his place in the song
  else if (tab === 'songbook' && song?.id !== songbook.song?.id) { songbook.open(song?.id); songbook.draw(); } else screens[tab].draw();
  if (tab === 'songbook') workshop.back = null;
  scrollTo(0, 0);
  tour.moved();
}
addEventListener('hashchange', go);
for (const type of ['chord', 'note', 'pitch']) ear.addEventListener(type, (e) => screens[tab][type]?.(e.detail));
ear.addEventListener('level', (e) => $('meter').style.setProperty('--l', `${Math.min(100, Math.sqrt(e.detail) * 220)}%`));

$('names').onclick = () => {
  solfege = !solfege;
  $('names').textContent = solfege ? 'Do Re Mi' : 'C D E';
  $('names').setAttribute('aria-pressed', !solfege);
  if (tab === 'workshop') workshop.load(); else if (tab !== 'present') screens[tab].draw();
};
$('mic').onclick = async () => {
  $('notice').hidden = true;
  if (ear.micOn) ear.stopMic();
  else {
    try { await ear.startMic(); } catch (err) {
      $('notice').textContent = err.name === 'NotFoundError' ? 'No encuentro ningún micrófono en este dispositivo. Los botones de ejemplo sí funcionan.' : 'No puedo usar el micrófono. Dale permiso en el navegador y prueba otra vez. Los botones de ejemplo funcionan sin él.';
      $('notice').hidden = false;
    }
  }
  $('mic').setAttribute('aria-pressed', ear.micOn);
  $('mic').querySelector('span').textContent = ear.micOn ? 'Escuchando' : 'Activar micrófono';
  if (tour.on) tour.draw();
};

$('p-go').onclick = (e) => { if (!progress.toured) { e.preventDefault(); tour.start(); } };
$('help').onclick = () => tour.start();
$('f-present').onclick = () => present.set(false);
present.draw(); workshop.load(); go();
