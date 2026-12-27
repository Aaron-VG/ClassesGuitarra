// The drawn Paco: long side-swept fringe over one eyebrow, long face, square jaw and half a smile.
const INK = '#2a1520', SKIN = '#dc9c78', SHADE = '#c27f5d', HAIR = '#4a2a1a', LOCK = '#7a4a2e';

const HEAD = (happy) => `
  <path fill="${HAIR}" d="M46 92C36 40 62 8 104 8C146 8 166 40 158 96C156 112 152 122 146 128H56C50 118 48 106 46 92Z"/>
  <path fill="${SKIN}" d="M50 98C43 95 42 116 53 118ZM152 98C159 95 160 116 149 118Z"/>
  <path fill="${SKIN}" d="M53 70C60 36 146 26 149 70V116C149 134 141 150 126 163C116 170 88 170 78 163C62 150 53 134 53 116Z"/>
  <path fill="${SHADE}" opacity=".45" d="M149 104V116C149 134 141 150 126 163C116 170 88 170 78 163L74 159C96 163 112 160 124 146C136 134 142 122 149 104Z"/>
  <path fill="none" stroke="${HAIR}" stroke-width="6.5" stroke-linecap="round" d="M68 93Q79 86 91 92M113 92Q125 85 137 92"/>
  ${happy ? `<path fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" d="M72 107Q80 99 88 107M116 107Q124 99 132 107"/>`
    : `<path fill="#fff" d="M70 106Q80 98 90 106Q80 112 70 106ZM114 106Q124 98 134 106Q124 112 114 106Z"/><circle cx="81" cy="105" r="4.2" fill="${INK}"/><circle cx="125" cy="105" r="4.2" fill="${INK}"/><path fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" d="M69 105Q80 96 91 105M113 105Q124 96 135 105"/>`}
  <path fill="none" stroke="${SHADE}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M104 100L111 126Q103 132 94 127"/>
  <path fill="none" stroke="${SHADE}" stroke-width="3" stroke-linecap="round" d="M82 128Q75 135 75 145M122 127Q130 134 130 144M96 160Q102 163 108 160"/>
  ${happy ? `<path fill="${INK}" d="M83 138Q102 143 122 136Q119 155 102 155Q87 154 83 138Z"/><path fill="#fff" d="M86 139.5Q102 144 119 138L117 143Q102 148 88 144Z"/>` : `<path fill="none" stroke="#8a3f2c" stroke-width="4.5" stroke-linecap="round" d="M86 143Q104 149 120 138"/>`}
  <path fill="${HAIR}" d="M126 66C108 82 84 94 58 100C51 110 54 124 50 130C34 106 32 44 70 18C96 0 142 8 156 40C166 66 160 98 152 114C151 96 142 76 126 66Z"/>
  <path fill="none" stroke="${LOCK}" stroke-width="4" stroke-linecap="round" d="M120 44C102 64 80 78 52 86M106 24C86 46 66 58 46 72M132 40C144 52 151 66 153 84"/>`;

// Open collar, seen from the front: two flaps over a bit of neck
const collar = (c, edge) => `<path fill="${SKIN}" d="M80 176H124L102 214Z"/><g fill="${c}" stroke="${edge}" stroke-width="3" stroke-linejoin="round"><path d="M80 168L102 212L82 224L62 182Z"/><path d="M124 168L102 212L122 224L142 182Z"/></g>`;
const BODY = 'M0 240C0 204 16 194 76 178H128C188 194 204 204 204 240Z';
const tee = `<path fill="${SKIN}" d="M76 172H128V204H76Z"/><path fill="#fff" d="M70 180L78 176Q102 206 126 176L134 180V240H70Z"/>`;
const CLOTHES = [
  // Denim shirt
  `<path fill="#4f7fc4" d="${BODY}"/><path fill="none" stroke="#2f5796" stroke-width="3" d="M102 212V240M140 240V222H170V240"/>${collar('#6695d6', '#2f5796')}<circle cx="102" cy="229" r="3" fill="#fff"/>`,
  // Checked shirt, open over a T-shirt
  `<path fill="#1f7f5c" d="${BODY}"/><path fill="none" stroke="${INK}" stroke-width="7" opacity=".55" d="M26 196V240M52 188V240M152 188V240M178 196V240M4 218H200"/>${tee}<path fill="#12694a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" d="M78 170L66 178L58 200L74 214L80 190ZM126 170L138 178L146 200L130 214L124 190Z"/>`,
  // Leather jacket and white T-shirt
  `<path fill="${INK}" d="${BODY}"/>${tee}<path fill="#4a3440" stroke="#1a0c13" stroke-width="2.5" stroke-linejoin="round" d="M78 168L64 178L50 206L68 210L62 222L80 240L82 196ZM126 168L140 178L154 206L136 210L142 222L124 240L122 196Z"/>`,
];

// at: his stage on the path, which decides what he wears
export const figure = (at, happy) => `<path fill="${SHADE}" d="M80 140H124V190L102 212L80 190Z"/>${CLOTHES[at < 2 ? 0 : at < 5 ? 1 : 2]}${HEAD(happy)}`;
export const avatar = (at, { happy = false } = {}) => `<svg class="avatar" viewBox="0 0 204 240" aria-hidden="true">${figure(at, happy)}</svg>`;
