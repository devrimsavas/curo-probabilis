import type { Cause, Item } from './library';

/** What happens in the city. The raven brings the news in the morning; the evening after it is not like the others. */
export const NEWS_IDS = ['fair', 'rain', 'geese', 'barber', 'inspector', 'moon', 'raven'] as const;
export type NewsId = (typeof NEWS_IDS)[number];
export interface News {
  title: string; say: string;
  /** What stands over the door that evening. */
  tonight: string;
  /** Pains that most of the callers have. */
  pool?: Cause[];
  /** Gold more or less at the stalls on the morning of the news. */
  price?: Partial<Record<Item, number>>;
}
/** The first one comes on the sixth evening, then one every three or four. */
export const NEWS_FROM = 5, NEWS_EVERY = [3, 4], INSPECTED = 7;
export const NEWS: Record<NewsId, News> = {
  fair: { title: 'The Fair Is in Town', say: 'Wine, drums, and a man who swallows eels. <b>Tonight more people than usual will be sorry.</b> Honey and pepper are cheap today.', tonight: 'the fair is in town', pool: ['air', 'dance', 'eel', 'blood'], price: { honey: -1, pepper: -1 } },
  rain: { title: 'Rain, for Three Days', say: 'The river is climbing the stairs. <b>Tonight expect damp, and whatever croaks in it.</b> Garlic and pepper cost one gold more already.', tonight: 'it rains, and rains', pool: ['water', 'frog', 'storm'], price: { garlic: 1, pepper: 1 } },
  geese: { title: 'Geese on the Road', say: 'Nine hundred geese are walking to {city}. <b>Tomorrow there will be no market,</b> only geese. Whatever you need, buy it today.', tonight: 'one hears geese' },
  barber: { title: 'A Barber Moves In', say: 'He has a striped pole, a loud voice, and the house across the street. <b>Tonight every cure and every mistake counts double for your name.</b> Whoever you send home, he takes.', tonight: 'the barber is watching' },
  inspector: { title: 'The Guild Is Coming', say: 'An inspector will knock tonight, <b>dressed as a patient.</b> Nobody knows which one. Cure him, and you pay no dues for seven nights.', tonight: 'one of them is not ill' },
  moon: { title: 'A Full Moon', say: 'The dogs know it already. Tonight people will see things, and say things. <b>Believe the answers, not the laments.</b>', tonight: 'under a full moon', pool: ['moon', 'fright', 'venus', 'lie'] },
  raven: { title: 'The Raven Has Been Out', say: '', tonight: '' },
};
/** The stalls of the fair: each may be visited once, on the way home. */
export const STALLS = ['cards', 'jar', 'eel'] as const;
export type Stall = (typeof STALLS)[number];
export const STALL: Record<Stall, { title: string; say: string; price: number }> = {
  cards: { title: 'The Fortune Teller', say: 'She knows who will knock first, and why.', price: 2 },
  jar: { title: 'The Lucky Jar', say: 'Three measures of something. He will not say of what.', price: 2 },
  eel: { title: 'The Man Who Swallows Eels', say: 'One gold, and please stand back.', price: 1 },
};
/** What the raven has found. */
export interface Gift { gold: number; buttons: number }
export const gift = (g: Gift): string => (g.gold === 12 ? 'He has brought a ring. It is worth <b>twelve gold,</b> and somebody is looking for it under a bed.' : g.gold ? `There are <b>${g.gold} gold</b> on the window sill. He looks at the ceiling, and whistles.`
  : g.buttons === 1 ? 'He has brought you <b>a button.</b> He is very proud of it.' : `Another button. <b>You have ${g.buttons} of them now.</b> He remembers every one.`);

const INK = '#1d120a', RED = '#b3130c', BLUE = '#1b3f9a', GOLD = '#e0a100', PAP = '#f0ddb0';
const goose = `<path d="M-30 6C-30-14 0-16 14-6C18-26 10-40 20-46C30-50 36-42 32-36L42-32L31-29C30-14 34 6 20 16C2 26-28 22-30 6Z" fill="#fff6dc"/><path d="M-20 2Q-6 12 10 2M-4 20v12M8 20v12" fill="none"/><path d="M31-38L43-32L31-30Z" fill="${GOLD}"/><circle cx="25" cy="-39" r="1.6" fill="${INK}"/>`;
const pole = `<path d="M-9-60H9V60H-9Z" fill="${PAP}"/><path d="M-9-40L9-56V-38L-9-22ZM-9-4L9-20V-2L-9 14ZM-9 32L9 16V34L-9 50Z" fill="${RED}" stroke="none"/><path d="M-9-60H9V60H-9Z" fill="none"/><circle cy="-70" r="12" fill="${GOLD}"/><path d="M-14 60H14V70H-14Z" fill="${BLUE}"/>`;
const flags = (n: number, w: number, sag: number) => Array.from({ length: n }, (_, i) => { const x = (i + .5) / n, y = 4 * sag * x * (1 - x); return `<path d="M${((x - .5) * w - w / n * .38).toFixed(0)} ${y.toFixed(0)}h${(w / n * .76).toFixed(0)}l${(-w / n * .38).toFixed(0)} ${(w / n * .95).toFixed(0)}Z" fill="${[RED, GOLD, BLUE][i % 3]}"/>`; }).join('');
const svg = (inner: string) => `<svg viewBox="-50 -50 100 100" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${inner}</svg>`;
export const ICON: Record<NewsId, string> = {
  fair: svg(`<path d="M-40 40V4L0-34L40 4V40Z" fill="${PAP}"/><path d="M-40 4L0-34L40 4Q30 14 20 4Q10 14 0 4Q-10 14-20 4Q-30 14-40 4Z" fill="${RED}"/><path d="M-12 40Q-10 20 0 14Q10 20 12 40Z" fill="${BLUE}"/><path d="M0-34V-48L14-43L0-38" fill="${GOLD}"/>`),
  rain: svg(`<path d="M-30 6C-48 4-46-20-28-18C-26-42 10-44 14-22C34-28 44 2 26 6Z" fill="#7f8aa3"/><path d="M-26 18l-6 18M-8 18l-6 24M10 18l-6 18M28 18l-6 24" stroke="${BLUE}" stroke-width="6"/>`),
  geese: svg(`<g transform="translate(-4 8) scale(1.05)">${goose}</g>`),
  barber: svg(`<g transform="translate(0 4) scale(.56)" stroke-width="7">${pole}</g>`),
  inspector: svg(`<circle cx="-8" cy="-8" r="27" fill="#cfe3e6"/><path d="M12 12L38 38" stroke-width="13"/><path d="M12 12L38 38" stroke="${GOLD}" stroke-width="5"/><path d="M-24-8Q-8-22 8-8Q-8 6-24-8Z" fill="#fff6dc"/><circle cx="-8" cy="-8" r="5" fill="${INK}"/>`),
  moon: svg(`<circle r="38" fill="${GOLD}"/><circle cx="-12" cy="-10" r="7" fill="none"/><circle cx="14" cy="8" r="10" fill="none"/><circle cx="-10" cy="18" r="4" fill="none"/>`),
  raven: svg(`<path d="M-34 14C-34-16-6-24 8-20C10-36 34-34 32-18L46-12L32-8C34 16 14 28-8 26L-40 38Z" fill="${INK}"/><circle cx="22" cy="-20" r="4" fill="${GOLD}" stroke="none"/><path d="M-20 10Q-4 18 10 4" stroke="${PAP}" stroke-width="3" fill="none"/><circle cx="44" cy="2" r="8" fill="${GOLD}"/>`),
};
/** The same thing, seen through the window behind the caller. The window is drawn 500 by 560, with a margin of 14. */
const ARCH = 'M88 540V252.0C88 146.4 191.68 103.19999999999999 250.0 60C308.32000000000005 103.19999999999999 412 146.4 412 252.0V540Z';
const rain = Array.from({ length: 58 }, (_, i) => { const x = (i * 83) % 372 + 80, y = (i * 137) % 440 + 40; return `M${x} ${y}l-9 30`; }).join('');
const VIEW: Record<NewsId, string> = {
  rain: `<path d="${rain}" stroke="${INK}" stroke-width="8" opacity=".5"/><path d="${rain}" stroke="#8fc4ee" stroke-width="4"/>`,
  moon: `<circle cx="346" cy="150" r="40" fill="${GOLD}"/><circle cx="336" cy="138" r="7" fill="none"/><circle cx="358" cy="160" r="9" fill="none"/><circle cx="340" cy="168" r="4" fill="none"/>`,
  fair: `<g transform="translate(250 176)">${flags(9, 330, 0)}</g><path d="M86 176H414" fill="none"/>`,
  geese: `<g transform="translate(126 492) scale(1.25)">${goose}</g><g transform="translate(396 504) scale(-1.1 1.1)">${goose}</g><g transform="translate(186 520)">${goose}</g>`,
  barber: `<g transform="translate(116 440) scale(1.25)">${pole}</g>`,
  inspector: '', raven: '',
};
export const view = (id: NewsId | undefined) => (id && VIEW[id] ? `<svg class="weather" viewBox="-14 -14 528 588" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><defs><clipPath id="win"><path d="${ARCH}"/></clipPath></defs><g clip-path="url(#win)">${VIEW[id]}</g></svg>` : '');
