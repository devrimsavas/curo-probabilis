import type { Game } from './game';

export interface Score { rows: [what: string, count: string, points: number][]; total: number; title: string }
/** Evenings after which the King is no longer grateful for haste. */
const HASTE = 60;
export function score(g: Game): Score {
  const palace = !!g.s.stone, cured = g.past().filter(c => c.outcome === 'cured').length, proved = g.proved().length, evenings = g.s.day + 1, name = Math.max(0, g.s.fame);
  const rows: Score['rows'] = [['Patients cured', '' + cured, cured * 10], ['Good name', '' + name, name * 3], ['Gold in the purse', '' + g.s.gold, g.s.gold], ['Remedies proved', `${proved} of 28`, proved * 25]];
  if (palace) rows.push(['The King, cured', 'one', 500], ['Haste', `${evenings} evenings`, Math.max(0, HASTE - evenings) * 40]);
  const total = rows.reduce((n, r) => n + r[2], 0), pick = (t: [number, string][]) => t.filter(([n]) => total >= n).pop()![1];
  return { rows, total, title: palace ? pick([[0, 'Royal Doctor of the Kitchen'], [2300, 'Royal Doctor'], [3000, 'Royal Doctor with a Carriage'], [3500, 'Royal Doctor with a Carriage and a Raven']]) : pick([[0, 'a warning to others'], [120, 'a doctor, briefly'], [500, 'missed by some'], [1200, 'a great doctor, almost']]) };
}
