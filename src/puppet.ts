import { view, type NewsId } from './events';
import type { Cause, Item, Pot } from './library';

/**
 * The callers are paper puppets: a window, a body, and a head that turns upon the neck. The eyes, the mouth and
 * whatever a remedy does to them are laid over the face. At rest they look exactly as they were painted.
 * All drawings share one frame of 500 by 560, with a margin of 14.
 */
const INK = '#1d120a', SKIN = '#e3b583', RED = '#b3130c', GOLD = '#e0a100', WHITE = '#fff6dc';
/** The face below the hat. */
const FACE = 'M211 182Q250 166 289 182C294 192 292 196 291 204C288 238 271 262 250 264C229 262 212 238 209 204C208 196 206 192 211 182Z';
const EYES = ['M219 198Q230 187 242 199Q230 207 219 198Z', 'M281 198Q270 187 258 199Q270 207 281 198Z'];
const svg = (cls: string, inner: string) => `<svg class="${cls}" viewBox="-14 -14 528 588" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${inner}</svg>`;

/** How a pain moves a body. A few pains share one manner: it is a hint, and not an answer. */
const MANNER: Record<Cause, string> = {
  fire: 'throb', blood: 'throb', rage: 'throb', cold: 'shiver', fright: 'shiver', worry: 'shiver', water: 'droop', idle: 'droop', empty: 'droop', moon: 'droop', script: 'droop', air: 'sway', wind: 'sway', load: 'sway',
  venus: 'sigh', word: 'sigh', envy: 'sigh', storm: 'sigh', smoke: 'cough', dust: 'cough', frog: 'cough', worm: 'itch', wool: 'itch', lie: 'itch', flea: 'itch', scorch: 'itch', dance: 'hop', eel: 'hop',
};
export interface Pose { cause?: Cause; lying?: boolean; talks?: number; event?: NewsId; taste?: Item; glass?: string }

export function puppet(id: string, alt: string, p: Pose = {}): string {
  const mask = id === 'hans', lid = mask ? '#2a2320' : SKIN;
  const eyes = `<g class="lids">${EYES.map(d => `<path d="${d}" fill="${lid}"/>`).join('')}<path d="M219 199Q230 206 242 200M281 199Q270 206 258 200" ${mask ? 'stroke="#fff6dc" stroke-width="3"' : ''}/></g>`
    + `<g class="aside">${EYES.map(d => `<path d="${d}" fill="${WHITE}"/>`).join('')}<circle cx="237" cy="198" r="4.4" fill="${INK}" stroke="none"/><circle cx="276" cy="198" r="4.4" fill="${INK}" stroke="none"/></g>`;
  const mouth = `<g class="mouth"><ellipse cx="250" cy="247" rx="12" ry="8.5" fill="#5a0906" stroke-width="3.5"/></g>`;
  const front = p.event === 'moon' || p.event === 'fair', sky = view(p.event);
  return `<div class="window puppet ${p.taste ? `sips taste-${p.taste}` : p.cause ? MANNER[p.cause] : ''} ${p.lying ? 'lying' : ''}" style="--words:${p.talks ?? 0}" role="img" aria-label="${alt}"><img src="./art/window.webp" alt="" draggable="false">${front ? sky : ''}<div class="fig"><img src="./art/body-${id}.webp" alt="" draggable="false"><div class="skull"><img src="./art/head-${id}.webp" alt="" draggable="false">${svg('face-over', `${p.taste ? TASTE[p.taste].face : ''}${eyes}${mouth}${p.taste ? TASTE[p.taste].on : ''}`)}</div>${p.taste ? svg('air-over', TASTE[p.taste].air + flask(p.glass ?? RED)) : ''}</div>${front ? '' : sky}</div>`;
}
const flask = (c: string) => `<g class="flask"><g transform="rotate(0)"><path d="M-9-44H9V-20C30-14 38 4 34 22C30 38 14 42 0 42S-30 38-34 22C-38 4-30-14-9-20Z" fill="${WHITE}" stroke-width="5"/><path class="juice" d="M-34 8Q-16 0 0 8T34 8C36 30 24 40 0 40S-36 30-34 8Z" fill="${c}" stroke="none"/><path d="M-12-44H12" stroke-width="7"/><path d="M-46 26C-50 6-34-2-22 8L-10 14Q-4 22-14 24L-8 30Q-6 38-18 36L-14 44Q-20 50-32 44Q-44 40-46 26Z" fill="${SKIN}"/><path d="M-14 24L-28 21M-18 36L-31 32" stroke-width="3"/></g></g>`;

/* ---- what a remedy tastes of ---- */
const tint = (c: string, o: number) => `<path class="tint" d="${FACE}" fill="${c}" opacity="${o}" stroke="none"/>`;
const shut = `<g class="after">${EYES.map(d => `<path d="${d}" fill="${SKIN}" stroke="none"/>`).join('')}`;
const smile = `<path d="M232 240Q250 264 268 240Q250 248 232 240Z" fill="#5a0906" stroke-width="3.5"/>`;
const puff = (x: number, y: number, c: string, d = '') => `<path class="puff ${d}" d="M${x} ${y}c-14-2-16-20-2-22c0-14 22-16 26-4c14-4 20 16 8 22c-8 8-24 10-32 4Z" fill="${c}"/>`;
const bee = (cls: string) => `<g class="bee ${cls}"><ellipse rx="11" ry="8" fill="${GOLD}" stroke-width="3"/><path d="M-3-7V7M4-7V7" stroke-width="3"/><path d="M-2-8Q-12-22-2-20Q6-16 0-8" fill="${WHITE}" stroke-width="2.5"/></g>`;
const drop = (x: number, y: number, cls = '') => `<path class="tear ${cls}" d="M${x} ${y}c-8 12-7 20 0 20s8-8 0-20Z" fill="#7fb6e8" stroke-width="3"/>`;
const TASTE: Record<Item, { say: string; face: string; on: string; air: string }> = {
  honey: { say: '“Sweet! That is suspicious.”', face: '', on: `<g class="after">${smile}<circle cx="221" cy="226" r="11" fill="${RED}" opacity=".6" stroke="none"/><circle cx="279" cy="226" r="11" fill="${RED}" opacity=".6" stroke="none"/></g>`, air: `<g class="after">${bee('one')}${bee('two')}</g>` },
  snow: { say: '“C-c-cold.” One can hear the teeth.', face: tint('#5fa8e6', .62), on: `<g class="after"><path d="M243 226l4 30 5-28M256 228l3 18 4-20" fill="#cfe8f8" stroke-width="3"/><path d="M236 248h28M242 244v8M250 244v8M258 244v8" stroke-width="3"/></g>`, air: `<g class="after flakes" stroke="#cfe8f8" stroke-width="4">${[[176, 150], [322, 132], [338, 236], [164, 250]].map(([x, y]) => `<path d="M${x - 9} ${y}h18M${x} ${y - 9}v18M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12"/>`).join('')}</g>` },
  willow: { say: '“Bitter!” The tongue would like to leave.', face: tint('#6f8a2a', .5), on: `${shut}<path d="M218 192l22 8-22 7M282 192l-22 8 22 7" stroke-width="5"/><path d="M236 244Q250 236 264 244V256Q262 282 250 282T238 256Z" fill="#d8443a"/><path d="M250 248V270" stroke-width="2.5"/></g>`, air: '' },
  vinegar: { say: '“Sour!” The whole face goes inward.', face: tint('#d9c21a', .45), on: `${shut}<path d="M220 204Q231 192 242 204M280 204Q269 192 258 204" stroke-width="5"/><circle cx="250" cy="247" r="6" fill="#5a0906"/><path d="M234 238l8 5M232 249h9M266 238l-8 5M268 249h-9M238 260l6-6M262 260l-6-6" stroke-width="3"/></g>`, air: '' },
  garlic: { say: 'Nobody speaks. The raven moves one step to the left.', face: tint('#3f9a4a', .5), on: `<g class="after"><path d="M234 250q8-10 16 0t16 0" stroke-width="5"/></g>`, air: `<g class="after">${puff(206, 292, '#8fc46a')}${puff(262, 306, '#8fc46a', 'late')}${puff(306, 280, '#8fc46a')}${puff(166, 262, '#8fc46a', 'late')}</g>` },
  pepper: { say: '“Hot! Hot! Water! No, not water!”', face: tint('#e0301a', .6), on: `<g class="after"><ellipse cx="250" cy="248" rx="15" ry="11" fill="#5a0906"/></g>`, air: `<g class="after"><path class="flame-out" d="M238 250C214 268 214 298 232 326C232 310 240 306 244 316C244 332 250 344 262 352C262 336 268 330 274 322C290 300 284 268 262 250Z" fill="${RED}"/><path class="flame-out" d="M242 254C230 272 232 290 244 304C246 296 252 298 254 306C266 294 270 270 258 254Z" fill="#ffc531" stroke="none"/>${puff(166, 196, WHITE)}${puff(300, 196, WHITE)}</g>` },
  thyme: { say: '“Hills,” says the patient, and is somewhere else for a moment.', face: '', on: `${shut}<path d="M220 200Q231 210 242 200M280 200Q269 210 258 200" stroke-width="5"/>${smile}</g>`, air: `<g class="after leaves">${[[186, 130], [320, 150], [160, 210], [336, 226]].map(([x, y]) => `<path d="M${x} ${y}q12-16 24 0q-12 16-24 0Zm0 0h24" fill="#1f7a3a" stroke-width="3"/>`).join('')}</g>` },
  salt: { say: '“The sea,” says the patient, with wet eyes. “And it did not ask.”', face: '', on: `<g class="after"><path d="M236 252Q250 238 264 252" stroke-width="5"/>${drop(224, 208)}${drop(276, 208)}${drop(216, 226, 'late')}${drop(284, 226, 'late')}</g>`, air: '' },
};
const LOUD: Item[] = ['pepper', 'garlic', 'vinegar', 'willow', 'salt', 'thyme', 'snow', 'honey'];
/** The strongest thing in the bottle. The face tells what it tastes of, never whether it helps. */
export const strongest = (p: Pot): Item => [...LOUD].sort((a, b) => (p[b] ?? 0) - (p[a] ?? 0))[0];
export const tasteOf = (k: Item) => TASTE[k].say;
/** The raven on his bar: `no` when the brew has gone where no book follows, `yes` at the ring. */
export const raven = (mood: '' | 'no' | 'yes') => `<div class="raven ${mood}" aria-hidden="true"><img src="./art/raven-body.webp" alt="" draggable="false"><img class="beak" src="./art/raven-head.webp" alt="" draggable="false"><i>z</i><i>z</i><i>z</i></div>`;
