// The path drawn as six scenes in a row. In each one something comes closer with every song he plays whole.
import { NEED, stage } from './store.js';
import { STORY } from './personal.js';
import { figure } from './avatar.js';

const INK = '#2a1520', RED = '#c9301c', PINK = '#ffd3c9', HONEY = '#f4b63f', BLUE = '#1c3a94', GREEN = '#12694a', WOOD = '#6b3420';
const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const RIDER = `<g stroke="${INK}" stroke-linecap="round" fill="none"><path stroke-width="3.5" d="M-12-14L-17 0M-8-14L-6 0M9-14L6 0M12-14L18-3"/><path stroke-width="12" d="M-9-18H9"/><path stroke-width="7" d="M-12-20L-21-33"/><path stroke-width="6" d="M-21-33L-29-28"/><path stroke-width="3" d="M15-20Q22-18 21-8"/></g><path d="M-6-22L-3-41H5L7-22Z" fill="${RED}"/><circle cx="1" cy="-47" r="6" fill="#8a4a2c"/><path d="M-5-49H7" stroke="${HONEY}" stroke-width="3"/><path d="M5-50L13-64L10-49Z" fill="#fff"/>`;
const person = (coat, head) => `<path d="M-9 0Q-9-24 0-24T9 0Z" fill="${coat}"/><circle cy="-30" r="7.5" fill="#e0a07c"/>${head}`;
const HAT = `<path d="M-14-34H14L9-37H7L5-46H-5L-7-37H-9Z" fill="${WOOD}"/>`;
const FEATHER = `<path d="M-7-33H7" stroke="${RED}" stroke-width="3.5"/><path d="M4-34L12-50L9-33Z" fill="#fff"/>`;
const CURLS = `<path d="M-8-29Q-10-39 0-39T8-29Q4-34 0-33T-8-29Z" fill="${WOOD}"/>`;
// Him, on a map pin whose tip touches the next stone
const pin = (i) => `<clipPath id="pin"><circle cy="212" r="24"/></clipPath><path d="M-9 232L0 249L9 232Z" fill="${INK}"/><circle cy="212" r="26.5" fill="${INK}"/><circle cy="212" r="24" fill="${PINK}"/><g clip-path="url(#pin)">${at(-30, 186, 0.29, figure(i))}</g>`;

// k: songs played whole in this stage, from 0 to NEED
const SCENES = [
  // The fort: the riders get closer
  (k) => `<path fill="${HONEY}" d="M0 0H200V240H0Z"/><circle cx="150" cy="52" r="24" fill="${PINK}"/><path fill="#d9573a" d="M95 142L108 112H138L150 142ZM0 142H200V240H0Z"/>
    ${at([176, 164, 146, 134][k], [146, 156, 168, 178][k], [0.42, 0.62, 0.86, 1.05][k], RIDER)}${at([192, 188, 182, 182][k], [143, 149, 156, 162][k], [0.36, 0.5, 0.66, 0.8][k], RIDER)}
    <path fill="${WOOD}" d="M14 62H48V180H14Z"/><path fill="${INK}" d="M8 62L31 42L54 62ZM22 74H40V92H22Z"/><path stroke="${INK}" stroke-width="3" d="M31 42V14"/><path fill="${RED}" d="M32 15H56L49 23L56 31H32Z"/>
    ${range(7, (i) => `<path fill="${i % 2 ? '#7d4026' : WOOD}" d="M${i * 13 - 2} 184V118L${i * 13 + 4.5} 106L${i * 13 + 11} 118V184Z"/>`)}`,
  // The campfire: it grows, and one more person sits down each time
  (k) => `<path fill="${BLUE}" d="M0 0H200V240H0Z"/>${[[22, 30], [60, 18], [98, 44], [128, 20], [186, 74], [76, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}<circle cx="164" cy="40" r="17" fill="${PINK}"/><circle cx="172" cy="35" r="15" fill="${BLUE}"/><path fill="#142b70" d="M0 142Q100 126 200 142V240H0Z"/>
    <path stroke="${PINK}" stroke-width="3" d="M34 74L46 94M54 74L42 94"/><path fill="${PINK}" d="M44 86L80 160H8Z"/><path fill="${RED}" d="M31 113H57L62 123H26Z"/><path fill="${INK}" d="M44 128L55 160H33Z"/>
    ${at(110, 178, 0.75 + k * 0.22, `<path fill="${RED}" d="M-20-4C-26-26-8-28-6-52C8-40 8-32 12-34C22-24 24-14 18-4Z"/><path fill="${HONEY}" d="M-10-4C-12-18-2-20 0-34C10-22 12-12 9-4Z"/>`)}<path stroke="${WOOD}" stroke-width="8" stroke-linecap="round" d="M90 180L130 172M90 172L130 180"/>
    ${at(156, 184, 1, person(RED, HAT))}${k > 0 ? at(70, 184, 1, person(HONEY, FEATHER)) : ''}${k > 1 ? at(182, 186, 0.9, person('#5fb08d', FEATHER)) : ''}`,
  // The Shire: Frodo and the cousins walk away from the round door
  (k) => `<path fill="${PINK}" d="M0 0H200V240H0Z"/><circle cx="156" cy="46" r="20" fill="#fff"/><path fill="#5fb08d" d="M60 150Q140 66 240 140V240H60Z"/><path fill="${INK}" d="M66 96H77V136H66Z"/><path fill="${GREEN}" d="M-40 190Q30 34 130 190V240H-40Z"/><path fill="#2f8a66" d="M0 172Q100 150 200 174V240H0Z"/>
    <circle cx="44" cy="146" r="27" fill="${WOOD}"/><circle cx="44" cy="146" r="22" fill="${HONEY}"/><path stroke="${WOOD}" stroke-width="2" d="M44 124V168M33 127V165M55 127V165"/><circle cx="44" cy="146" r="3.5" fill="${INK}"/>
    ${[['#1c3a94', 0], [RED, 26], [HONEY, 50]].map(([c, d], i) => at(78 + k * 17 + d, 190 - i * 2, i ? 0.82 : 1, person(c, CURLS) + (i ? '' : `<circle cx="13" cy="-12" r="5" fill="none" stroke="${HONEY}" stroke-width="3"/>`))).join('')}`,
  // The mines: the way out grows
  (k) => `<path fill="${INK}" d="M0 0H200V240H0Z"/><path fill="#4a3440" d="M0 0H22V240H0ZM178 0H200V240H178ZM22 0H46L22 40ZM154 0H178V40Z"/><path fill="#3a222e" d="M46 30H64V190H46ZM136 30H154V190H136ZM40 22H70V32H40ZM130 22H160V32H130Z"/><path fill="#4a3440" d="M0 182H200V240H0Z"/>
    ${at(100, 182, 0.42 + k * 0.26, `<path fill="${HONEY}" d="M-28 0V-70Q-28-100 0-100T28-70V0Z"/><path fill="${PINK}" d="M-17 0V-66Q-17-86 0-86T17-66V0Z"/>`)}
    ${k < 3 ? `<g fill="#fff"><circle cx="28" cy="96" r="5"/><circle cx="42" cy="96" r="5"/></g><g fill="${RED}"><circle cx="30" cy="97" r="2.5"/><circle cx="44" cy="97" r="2.5"/></g>` : ''}${at(74, 192, 0.9, person(BLUE, CURLS))}${at(124, 194, 0.75, person(RED, CURLS))}`,
  // Mordor: Frodo climbs, and at the end the eye closes
  (k) => `<path fill="${RED}" d="M0 0H200V240H0Z"/><path fill="#e2553f" d="M0 96Q50 78 100 96T200 96V240H0Z"/><path fill="${INK}" d="M52 186L112 62H142L206 186Z"/><path fill="${HONEY}" d="M108 70L112 62H142L147 72L138 80L133 116L126 84L120 96L116 76Z"/><circle cx="127" cy="40" r="12" fill="#4a3440"/><circle cx="142" cy="28" r="15" fill="#4a3440"/><circle cx="160" cy="16" r="17" fill="#4a3440"/>
    <path fill="${INK}" d="M24 186L30 78L22 58L36 70L50 58L42 78L48 186ZM0 178H200V240H0Z"/>${k < 3 ? `<ellipse cx="36" cy="52" rx="17" ry="10" fill="${HONEY}"/><ellipse cx="36" cy="52" rx="3" ry="9" fill="${INK}"/>` : `<path d="M19 52H53" stroke="${INK}" stroke-width="4"/>`}
    ${at([66, 78, 92, 106][k], [184, 152, 122, 92][k], 0.62, person('#5f86e8', CURLS))}${k < 3 ? `<circle cx="126" cy="152" r="10" fill="none" stroke="${HONEY}" stroke-width="5"/>` : ''}`,
  // The jungle: the tiger comes out and, in the end, falls asleep
  (k) => `<path fill="${GREEN}" d="M0 0H200V240H0Z"/><path fill="#0c4a34" d="M22 0H38V240H22ZM160 0H180V240H160ZM0 170H200V240H0Z"/>
    ${at(100, [186, 172, 158, 158][k], 1.05, `<circle cx="-27" cy="-52" r="12" fill="${HONEY}"/><circle cx="27" cy="-52" r="12" fill="${HONEY}"/><circle cx="-27" cy="-52" r="6" fill="${PINK}"/><circle cx="27" cy="-52" r="6" fill="${PINK}"/><path fill="${HONEY}" d="M-40-24C-40-52-22-62 0-62S40-52 40-24S20 14 0 14S-40 4-40-24Z"/><path fill="#fff" d="M-20-4C-20-14-8-14 0-10C8-14 20-14 20-4S10 12 0 12S-20 6-20-4Z"/><path fill="${INK}" d="M-4-61H4L0-40ZM-17-58L-10-60L-9-42ZM17-58L10-60L9-42ZM-40-30L-24-26L-39-20ZM40-30L24-26L39-20ZM-37-10L-24-12L-32-2ZM37-10L24-12L32-2ZM-6-14H6L0-7Z"/>${k < 3 ? `<circle cx="-15" cy="-27" r="6.5" fill="#fff"/><circle cx="15" cy="-27" r="6.5" fill="#fff"/><circle cx="-14" cy="-26" r="3.5" fill="${INK}"/><circle cx="14" cy="-26" r="3.5" fill="${INK}"/>` : `<path d="M-22-27Q-15-20-8-27M8-27Q15-20 22-27" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`}`)}
    <g fill="#5fb08d"><path d="M-10 192C10 130 30 150 36 196ZM210 192C190 130 168 150 164 196ZM24 200C40 146 66 164 70 200ZM176 200C160 146 134 164 130 200Z"/><path d="M0 0H60Q30 20 26 66Q10 30 0 40ZM200 0H130Q160 20 168 60Q184 30 200 44Z"/></g><path fill="#2f8a66" d="M56 202C72 160 96 172 100 202C108 170 130 164 146 202Z"/>`,
];

export function trail() {
  const now = stage();
  return `<div class="trail">${STORY.map(({ place }, i) => {
    const k = Math.min(NEED, now.played[i]), here = i === now.at;
    const steps = range(NEED, (s) => `<circle cx="${40 + s * 60}" cy="254" r="8" fill="${s < k ? GREEN : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`);
    return `<button data-l="${i}"${here ? ' aria-current="step"' : ''}><svg viewBox="0 0 200 270" aria-hidden="true"${i > now.at && !k ? ' class="far"' : ''}>${SCENES[i](k)}<path fill="#fff3dc" d="M-2 196H202V270H-2Z"/><path stroke="${INK}" stroke-width="2.5" stroke-dasharray="7 7" d="M0 254H200"/>${steps}${here ? at(40 + k * 60, 0, 1, pin(i)) : ''}</svg><b>${i + 1}. ${place}</b><span>${k >= NEED ? 'Superada' : here ? `Estás aquí: ${k} de ${NEED}` : k ? `${k} de ${NEED}` : 'Más adelante'}</span></button>`;
  }).join('')}</div>`;
}
