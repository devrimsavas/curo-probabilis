import { remedyIn, sum, type Game } from './game';

/** One line in the red hand, and the thing its finger points to. */
export interface Lesson { say: string; at?: string }

/** The first evening, taught by the man who owned the books before. It never tells the cause, only the way. */
export function lesson(g: Game, pick: string): Lesson | undefined {
  const s = g.s, asked = s.turn === 0 ? g.case?.asked.length ?? 0 : 0;
  if (s.day === 0) switch (s.view) {
    case 'door': return !asked ? { say: 'let them weep first, and listen.<br>then ask. every question costs a candle.', at: '.ask:not(:disabled)' }
      : g.candles ? { say: 'good. ask again, or see what the books say.<br>the clue is always in there somewhere.', at: '[data-act="go:books"].rib' } : { say: 'no more candles. now the books.', at: '[data-act="go:books"].rib' };
    case 'books': return pick === 'A' ? { say: 'open it.', at: '[data-act="open:A"]' } : { say: 'it is the head that hurts.<br>take the red one.', at: '[data-act="pick:A"]' };
    case 'man': return { say: 'here you find which book you need.<br>touch the head.', at: '.ch[data-act="open:A"]' };
    case 'liber': return { say: 'I never read this page either.<br>turn the leaf.', at: '[data-act="go:causae"]' };
    case 'causae': return { say: 'four causes. which one did you hear at the door?<br>note its two signs, and how many of each.', at: 'nav [data-act="go:pot"]' };
    case 'pot': return remedyIn(s.pot, g.known) ? { say: 'there, the ring. it is a true remedy.<br>bottle it.', at: '[data-act="go:bottle"]' }
      : sum(s.pot) ? { say: 'no ring yet. count again,<br>or pour it out and begin anew.' } : { say: 'find your two signs on my jars.<br>one touch, one measure.', at: '.jars' };
    case 'bottle': return { say: remedyIn(s.pot, g.known) ? 'right remedy, perhaps the wrong patient.<br>nobody knows before the morning. do you dare?' : 'no book of mine knows this brew.<br>I would not. but I am not there. do you dare?', at: '[data-act="give"]' };
    case 'morning': return { say: s.cases[0].outcome === 'cured' ? 'well done. better than my first.<br>buy back what you used, then let them come.' : 'my first one also wanted the money back.<br>buy back what you used, then let them come.', at: '[data-act="evening"]' };
  }
  if (s.day === 1 && s.view === 'door' && !g.case.asked.length && s.turn === s.from) return { say: 'that is all I know. the lord will want rent soon.<br>from now on I only write in the margins.' };
  return undefined;
}
