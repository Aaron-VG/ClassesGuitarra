import { CHORDS, OPEN, chordName, noteName, notesOf, shift } from './music.js';
import { wrongNote } from './detect.js';
import { Listener } from './listen.js';
import { GROUPS, SONGS, chordsOf, rowsOf } from './songs.js';
import { MESSAGE, NAME, line } from './personal.js';
import { dayKey, progress, save } from './store.js';

const $ = (id) => document.getElementById(id);
const ear = new Listener();
let solfege = false, tab = 'present';
const cn = (id) => chordName(id, solfege);
const ordinal = ['thickest', '5th', '4th', '3rd', '2nd', 'thinnest'];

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
  return `<svg viewBox="0 0 122 134" role="img" aria-label="Finger positions for ${cn(id)}">${g}</svg>`;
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
  return `<svg viewBox="0 0 740 310" role="img" aria-label="Fretboard showing ${cn(id)}. Thinnest string at the top.">${g}</svg>`;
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
      if (!this.opened) $('p-text').textContent = 'That was one string. It takes a whole chord to undo this bow.';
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
    if (!ev.id) { $('p-text').textContent = ev.why === 'single' ? 'That was one string. It takes a whole chord to undo this bow.' : 'I heard something, but not a clear chord. Try again and let it ring.'; return; }
    this.set(true, ev.id);
  },
  set(open, id) {
    this.opened = open;
    if (open) { progress.opened = true; save(); }
    document.body.classList.toggle('wrapped', !open);
    $('guitar').classList.toggle('open', open);
    $('p-title').textContent = open ? `Per molts anys, ${NAME}!` : `${NAME}, strum any chord to open your present`;
    $('p-text').textContent = open ? `That ${cn(id)} opened it. ${MESSAGE}` : 'Turn on the microphone, pick up your guitar and play. The bow is listening.';
    $('p-demo').hidden = open; $('p-wrap').hidden = $('p-go').hidden = !open;
  },
};
$('p-demo').onclick = () => ear.play(notesOf(CHORDS.G.frets));
$('p-wrap').onclick = () => present.set(false);

/* ---------- 2. songbook ---------- */

const songbook = {
  mode: 'chord', song: null, capo: false,
  get fret() { return this.capo ? this.song.capo : 0; },
  open(id) {
    this.song = SONGS.find((s) => s.id === id) ?? null;
    this.capo = false;
    if (this.song) this.restart();
  },
  restart() {
    this.pos = 0; this.times = []; this.last = 0; this.misses = 0; this.helped = false; this.worst = null;
    this.rows = rowsOf(this.song);
    this.order = this.rows.flatMap((r) => r.cells ?? []).filter((c) => c.chord);
    this.say = 'Play the first chord when you are ready. No hurry: the song waits.';
    this.draw();
  },
  draw() {
    $('b-list').hidden = !!this.song; $('b-song').hidden = !this.song;
    if (this.song) this.drawSong(); else this.drawList();
  },
  drawList() {
    $('b-list').innerHTML = `<h1>What shall we play, ${NAME}?</h1>${GROUPS.map((g, i) => `<div><h2>${g}</h2><div class="sleeves">${SONGS.filter((s) => s.group === i).map((s) => {
      const n = progress.songs[s.id] || 0;
      return `<a href="#song-${s.id}"><span class="sleeve ${s.look}"><b>${s.title}</b></span><span class="chords">${chordsOf(s).map(cn).join(', ')}</span><span>${n ? `Played ${n === 1 ? 'once' : `${n} times`}` : 'Not played yet'}</span></a>`;
    }).join('')}</div></div>`).join('')}`;
  },
  drawSong() {
    const song = this.song, cur = this.order[this.pos], next = this.order[this.pos + 1];
    $('b-title').textContent = song.title; $('b-from').textContent = song.by; $('b-tip').textContent = song.tip;
    let n = 0;
    $('b-lyrics').innerHTML = this.rows.map((r) => (r.label ? `<h2>${r.label}</h2>` : `<p class="${r.chart ? 'chart' : ''}">${r.cells.map((c) => {
      const k = c.chord ? n++ : n, cls = k < this.pos ? 'done' : c.chord && k === this.pos ? 'now' : '';
      return `<span class="seg ${cls}"><b>${c.chord ? cn(c.chord) : ''}</b>${r.chart ? '' : `<span>${c.text}</span>`}</span>`;
    }).join('')}</p>`)).join('');
    if (r768()) $('b-lyrics').querySelector('.now')?.scrollIntoView({ block: 'center' });
    $('b-now').innerHTML = cur
      ? `${chordBox(cur.chord)}<div><strong>${cn(cur.chord)}</strong>${next ? `then ${cn(next.chord)}` : 'last one'}</div>`
      : `<strong style="grid-column:1/-1">Bravo, ${NAME}!</strong>`;
    const w = this.worst;
    $('b-say').textContent = cur ? this.say : `${this.ending}${w ? ` The slowest change was ${cn(w.from)} to ${cn(w.to)}, ${(w.ms / 1000).toFixed(1)} seconds.` : ''}`;
    $('b-demo').hidden = !cur && !w;
    $('b-demo').textContent = cur ? 'Play this one for me' : 'Practise that change';
    $('b-demo').classList.toggle('main', this.misses < 3);
    $('b-next').hidden = !!cur;
    $('b-fix').hidden = !cur || this.misses < 3;
    if (cur) $('b-fix').textContent = `Help me with ${cn(cur.chord)}`;
    $('b-capo').hidden = !song.capo;
    $('b-capo').textContent = `Match the record: capo on fret ${song.capo}`;
    $('b-capo').setAttribute('aria-pressed', this.capo);
  },
  chord(ev) {
    const cur = this.song && this.order[this.pos];
    if (!cur) return;
    ev = { ...ev, id: shift(ev.id, -this.fret) }; // with a capo, a G shape sounds higher: think in shapes
    if (ev.id === cur.chord) {
      const now = performance.now(), prev = this.order[this.pos - 1];
      if (prev && prev.chord !== cur.chord && !this.demo && this.last) this.times.push({ from: prev.chord, to: cur.chord, ms: now - this.last });
      this.last = this.demo ? 0 : now; this.pos++; this.misses = 0;
      this.say = line('right', { chord: cn(cur.chord) });
      if (this.pos === this.order.length) this.finish();
    } else { this.misses++; this.say = complain(ev, cur.chord); }
    this.demo = false;
    this.draw();
  },
  finish() {
    this.ending = line('finish', { song: this.song.title });
    this.worst = this.times.length ? this.times.reduce((a, b) => (b.ms > a.ms ? b : a)) : null;
    if (this.worst) progress.slow = [this.worst.from, this.worst.to];
    if (!this.helped) progress.songs[this.song.id] = (progress.songs[this.song.id] || 0) + 1;
    save();
  },
  hide() { this.last = 0; }, // time spent on another page is not a slow chord change
};
const r768 = () => innerWidth <= 760;
$('b-again').onclick = () => songbook.restart();
$('b-capo').onclick = () => { songbook.capo = !songbook.capo; songbook.say = songbook.capo ? `Put the capo on fret ${songbook.song.capo}. Same finger shapes, and now it matches the record.` : 'No capo. Same shapes, a little lower than the record.'; songbook.draw(); };
$('b-fix').onclick = () => { workshop.back = songbook.song; workshop.load(songbook.order[songbook.pos].chord); location.hash = 'chords'; };
$('b-demo').onclick = () => {
  const cur = songbook.order[songbook.pos];
  if (cur) {
    songbook.demo = songbook.helped = true;
    return ear.play(notesOf(CHORDS[cur.chord].frets).map((n) => (n == null ? n : n + songbook.fret)));
  }
  daily.stop(); daily.panel = 'change'; daily.use([songbook.worst.from, songbook.worst.to]);
  location.hash = 'every-day';
};

function complain(ev, want) {
  if (ev.why === 'single') return `I only heard one string. Strum the whole ${cn(want)}.`;
  if (!ev.id) return `I couldn’t make that out. Let the ${cn(want)} ring a little longer.`;
  return `That sounded like ${cn(ev.id)}. Here we need ${cn(want)}.`;
}

/* ---------- 3. chord workshop ---------- */

const workshop = {
  id: 'Am', checking: false, at: -1, marks: [],
  get mode() { return this.checking ? 'note' : 'chord'; },
  load(id = this.id, checking = false) {
    this.id = id; this.checking = checking; this.marks = Array(6).fill(null);
    this.at = checking ? CHORDS[id].frets.findIndex((f) => f >= 0) : -1;
    this.say = checking ? `Hold the ${cn(id)} and pluck one string at a time. Start with ${this.string()}.` : 'Place your fingers and strum once. Let it ring.';
    ear.mode = this.mode; ear.hush(); this.draw();
  },
  string(s = this.at) { return `the ${ordinal[s]} string${s === 0 || s === 5 ? '' : ` (${noteName(OPEN[s], solfege)})`}`; },
  draw() {
    $('w-chords').innerHTML = Object.keys(CHORDS).map((c) => `<button data-c="${c}" aria-pressed="${c === this.id}">${cn(c)}</button>`).join('');
    $('w-back').hidden = !this.back;
    if (this.back) { $('w-back').href = '#song-' + this.back.id; $('w-back').textContent = `Back to ${this.back.title}`; }
    $('w-title').textContent = cn(this.id); $('w-say').textContent = this.say;
    $('w-board').innerHTML = fretboard(this.id, this.marks, this.at);
    $('w-mode').textContent = this.checking ? 'Back to strumming' : 'Check string by string';
  },
  chord(ev) {
    const { frets, fingers } = CHORDS[this.id];
    let w = ev.id ? wrongNote(ev.peaks, frets) : null;
    // Another chord altogether? Then one finger will not explain it, so do not blame one.
    if (w && ev.id !== this.id && (w.string < 0 || wrongNote(ev.peaks, frets.map((f, s) => (s === w.string ? w.fret : f))))) w = null;
    const skip = w && w.string >= 0 && frets[w.string] < 0;
    const ok = ev.id === this.id && (!w || skip || w.string < 0); // never criticise without knowing which finger
    this.marks = frets.map((f, s) => (ok && f >= 0 ? 'ok' : w?.string === s && !skip ? 'bad' : null));
    if (ok) this.say = `${line('clean', { chord: cn(this.id) })}${skip ? ` Tip: leave out ${this.string(w.string)}.` : ''}`;
    else if (w?.string >= 0 && !skip) {
      const f = frets[w.string];
      this.say = `Nearly ${cn(this.id)}. ${f === 0 ? `Something is pressing ${this.string(w.string)}; it should ring open.`
        : w.fret === 0 ? `It sounds like ${this.string(w.string)} rang open. Press it with finger ${fingers[w.string]} at fret ${f}.`
        : `Finger ${fingers[w.string]} seems to be on fret ${w.fret}; it belongs on fret ${f}.`}`;
    } else this.say = `${complain(ev, this.id)} Check it string by string to find out why.`;
    this.draw();
  },
  note(p) {
    if (this.at < 0) return;
    const s = this.at, f = CHORDS[this.id].frets[s], finger = CHORDS[this.id].fingers[s];
    const heard = p ? Math.round(p.midi) - OPEN[s] : null, cap = (t) => t[0].toUpperCase() + t.slice(1);
    if (heard === f) {
      this.marks[s] = 'ok';
      this.at = s < 5 ? s + 1 : -1;
      this.say = this.at < 0 ? `Every string rings. That is a clean ${cn(this.id)}! Now strum it.` : `Good. Now ${this.string()}.`;
    } else {
      if (heard === null || (heard >= 0 && heard < 6)) this.marks[s] = 'bad';
      this.say = heard === null ? (f ? `${cap(this.string())} is muffled. Press finger ${finger} harder, right behind the metal fret.` : `${cap(this.string())} is muffled. Another finger is probably leaning on it.`)
        : heard < 0 || heard > 5 ? `That sounded like a different string. We are on ${this.string()}.`
        : heard === 0 ? `${cap(this.string())} rang open. Press it with finger ${finger} at fret ${f}.`
        : f === 0 ? `I heard fret ${heard}. ${cap(this.string())} should ring open here.`
        : `I heard fret ${heard}. Finger ${finger} belongs at fret ${f} of ${this.string()}.`;
    }
    this.draw();
  },
  demo(right) {
    const { frets, fingers } = CHORDS[this.id];
    if (this.checking) {
      if (this.at < 0) this.load(this.id, true);
      const f = frets[this.at];
      return ear.play([OPEN[this.at] + (right ? f : 0)], { muffled: !right && !f });
    }
    ear.play(notesOf(frets.map((f, s) => (!right && fingers[s] === (['F', 'Em'].includes(this.id) ? 2 : 1) ? 0 : f))));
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
      return [ago ? d.toLocaleDateString('en', { weekday: 'short' }) : 'Today', progress.days[dayKey(d)] || 0];
    });
  },
  get mode() { return this.panel === 'tune' ? 'tuner' : 'chord'; },
  draw() {
    $('d-tune').setAttribute('aria-pressed', this.panel === 'tune');
    $('d-change').setAttribute('aria-pressed', this.panel === 'change');
const week = this.week(), top = Math.max(20, ...week.map((d) => d[1]));
    $('d-week').innerHTML = `<h2>Best minute, day by day</h2>${week.some((d) => d[1]) ? '' : 'Your first minute will show up here.'}<div class="bars">${week.map(([d, v]) => `<div class="${d === 'Today' ? 'today' : ''}">${v || '–'}<i style="height:${(v / top) * 64}px"></i>${d}</div>`).join('')}</div>`;
    if (this.panel === 'tune') {
      $('d-panel').innerHTML = `<div class="count"><strong id="t-note" style="font-size:clamp(70px,11vw,120px)">–</strong><span id="t-cents"></span></div><div class="gauge"><i id="t-pin"></i></div>
        <p class="say" id="t-say" role="status">Pluck any string. I will work out which one it is.</p>
        <div class="strings">${OPEN.map((m, s) => `<button data-s="${s}" aria-label="Demo: ${ordinal[s]} string">${noteName(m, solfege)}</button>`).join('')}</div><p>No guitar here? The buttons play each string a little out of tune.</p>`;
      return;
    }
    const same = (a, b) => a.join() === b.join(), extra = [progress.slow, this.pair].filter((p, i, all) => p && !PAIRS.some((q) => same(p, q)) && all.findIndex((q) => q && same(p, q)) === i);
    $('d-panel').innerHTML = `<div class="row pick" id="c-pairs">${[...extra, ...PAIRS].map((p) => `<button data-p="${p}" aria-pressed="${p.join() === this.pair.join()}">${p.map(cn).join(' – ')}</button>`).join('')}</div>
      <div class="count"><strong>${this.count}</strong><span>seconds left<b>${this.left}</b></span></div>
      <div class="pair">${this.pair.map((c, i) => `<div class="${this.running && this.count % 2 === i ? 'now' : ''}">${chordBox(c)}${cn(c)}</div>`).join('')}</div>
      <p class="say" role="status">${this.say ?? 'Swap between the two chords as many times as you can. Only clean ones count.'}</p>
      <div class="row"><button class="main" id="c-go">${this.running ? 'Stop' : 'Start the minute'}</button><button id="c-demo">Show me</button></div>`;
  },
  start(demo) {
    this.stop(); this.count = 0; this.left = 60; this.running = true; this.say = `Go! Start with ${cn(this.pair[0])}.`;
    this.clock = setInterval(() => { this.left--; if (this.left <= 0) this.finish(); else this.draw(); }, 1000);
    if (demo) { const hit = () => ear.play(notesOf(CHORDS[this.pair[this.count % 2]].frets), { seconds: 1 }); hit(); this.robot = setInterval(hit, 1100); }
    this.demo = demo; this.draw();
  },
  stop() { clearInterval(this.clock); clearInterval(this.robot); this.running = false; },
  finish() {
    this.stop();
const best = Math.max(0, ...Object.values(progress.days)), key = dayKey();
    if (!this.demo && this.count) { progress.days[key] = Math.max(progress.days[key] || 0, this.count); save(); }
    this.say = this.demo ? 'That was the demo. Your turn.' : `${this.count} clean change${this.count === 1 ? '' : 's'}. ${this.count > best ? line('record') : `Your best is ${best}.`}`;
    this.draw();
  },
  chord(ev) {
    if (!this.running || this.panel !== 'change') return;
    const want = this.pair[this.count % 2];
    if (ev.id === want) { this.count++; this.say = `Now ${cn(this.pair[this.count % 2])}.`; } else this.say = complain(ev, want);
    this.draw();
  },
  pitch(p) {
    if (!$('t-note')) return;
    const s = OPEN.reduce((b, m, i) => (Math.abs(p.midi - m) < Math.abs(p.midi - OPEN[b]) ? i : b), 0);
    const cents = Math.round((p.midi - OPEN[s]) * 100), name = noteName(OPEN[s], solfege);
    $('t-note').textContent = name;
    $('t-cents').textContent = `${ordinal[s]} string`;
    $('t-pin').style.setProperty('--x', `${50 + Math.max(-50, Math.min(50, cents))}%`);
    $('t-say').textContent = Math.abs(cents) <= 5 ? `${name} is in tune.` : cents < 0 ? `Too low. Tighten the ${ordinal[s]} string${cents > -15 ? ' just a hair' : ''}.` : `Too high. Loosen the ${ordinal[s]} string${cents < 15 ? ' just a hair' : ''}.`;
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

/* ---------- shell ---------- */

const screens = { present, songbook, workshop, daily };
const ROUTES = { present: 'present', songs: 'songbook', chords: 'workshop', 'every-day': 'daily' };
function go() {
  const hash = location.hash.slice(1), song = SONGS.find((s) => '#song-' + s.id === location.hash);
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
}
addEventListener('hashchange', go);
for (const type of ['chord', 'note', 'pitch']) ear.addEventListener(type, (e) => screens[tab][type]?.(e.detail));
ear.addEventListener('level', (e) => $('meter').style.setProperty('--l', `${Math.min(100, Math.sqrt(e.detail) * 220)}%`));

$('names').onclick = () => {
  solfege = !solfege;
  $('names').textContent = solfege ? 'Do Re Mi' : 'C D E';
  $('names').setAttribute('aria-pressed', solfege);
  if (tab === 'workshop') workshop.load(); else if (tab !== 'present') screens[tab].draw();
};
$('mic').onclick = async () => {
  $('notice').hidden = true;
  if (ear.micOn) ear.stopMic();
  else {
    try { await ear.startMic(); } catch (err) {
      $('notice').textContent = err.name === 'NotFoundError' ? 'No microphone found on this device. The demo buttons still work.' : 'The microphone isn’t available here. Allow it in the browser and try again; the demo buttons work without it.';
      $('notice').hidden = false;
    }
  }
  $('mic').setAttribute('aria-pressed', ear.micOn);
  $('mic').querySelector('span').textContent = ear.micOn ? 'Listening' : 'Turn on microphone';
};

$('f-present').onclick = () => present.set(false);
present.draw(); workshop.load(); go();
