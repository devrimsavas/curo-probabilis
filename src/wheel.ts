import type { BookId } from './library';

/** The road of the stone: seven signs, and then home to the heart. The red notes tell it, one step in each book. */
export const ROAD: BookId[] = ['B', 'A', 'C', 'E', 'D', 'F', 'G'];
export const BEGIN = 'begin where every trouble begins: with looking.';
/** What stands in red in every book, once all seven are on the shelf. Each note names the next sign. */
export const CLUE: Record<BookId, string> = {
  B: 'what the eye has seen<br>goes straight to the head.', A: 'a full head runs over at the mouth.<br>mind the teeth.', C: 'whatever the teeth let through,<br>the belly must answer for.',
  E: 'a full belly sits upon the breath.<br>there it goes.', D: 'the breath leaves us one day.<br>what stays is bones.', F: 'and over the bones, last of all,<br>the skin.', G: 'now you are at the edge.<br>there is nothing outside. go home, to the heart.',
};
/** The corners stand so that the right road draws a star with seven points. The drawing is 600 by 600. */
export const MIDDLE: [number, number] = [300, 300];
export const corner = (b: BookId): [number, number] => { const a = -Math.PI / 2 + ((ROAD.indexOf(b) * 3 + 2) % 7) * 2 * Math.PI / 7; return [Math.round(300 + 226 * Math.cos(a)), Math.round(300 + 226 * Math.sin(a))]; };
