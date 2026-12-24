import { describe, expect, it } from 'vitest';
import { CAUSES, EVENINGS, Game, ITEMS, PRICE, QUESTIONS, REMEDY, judge, letter, personOf, type Pot } from '../src/game';
import { ANSWERS, PEOPLE } from '../src/texts';

const seeded = (n: number) => () => { n = (n * 1664525 + 1013904223) % 4294967296; return n / 4294967296; };
const right = (g: Game): Pot => ({ ...REMEDY[g.case.cause], ...(g.person.old ? { salt: 1 } : {}) });

describe('judging a bottle', () => {
  it('cures only with the remedy of the true cause', () => {
    for (const a of CAUSES) for (const b of CAUSES) expect(judge(a, false, REMEDY[b])).toBe(a === b ? 'cured' : 'wrong');
  });
  it('knows the salt of the aged', () => {
    expect(judge('fire', true, REMEDY.fire)).toBe('dry');
    expect(judge('fire', true, { ...REMEDY.fire, salt: 1 })).toBe('cured');
    expect(judge('fire', false, { ...REMEDY.fire, salt: 1 })).toBe('weak');
  });
  it('tells a wrong measure from mud', () => {
    expect(judge('air', false, { honey: 1, snow: 3 })).toBe('weak');
    expect(judge('air', false, { honey: 1, pepper: 3 })).toBe('mud');
    expect(judge('air', false, {})).toBe('mud');
  });
});

describe('five evenings', () => {
  it('always can be won, buying only what is needed', () => {
    for (let n = 1; n <= 300; n++) {
      const g = new Game(seeded(n)); let guard = 0;
      while (g.s.view !== 'end' && guard++ < 50) {
        if (g.s.view === 'morning') { g.evening(); continue; }
        for (const k of ITEMS) for (let i = 0; i < (right(g)[k] ?? 0); i++) {
          // the market is open only by day, so shop as a careful player would: the evening before
          if (!g.s.stock[k]) expect(g.buy(k)).toBe(true);
          expect(g.add(k)).toBe(true);
        }
        g.give();
      }
      expect(g.s.view).toBe('end'); expect(g.s.fame).toBe(8); expect(g.s.cases.every(c => c.outcome === 'cured')).toBe(true);
    }
  });
  it('brings everyone once, the aged from the third evening', () => {
    for (let n = 1; n < 200; n++) {
      const c = new Game(seeded(n)).s.cases;
      expect(c).toHaveLength(EVENINGS.reduce((a, b) => a + b)); expect(personOf(c[0]).old).toBeFalsy(); expect(personOf(c[1]).old).toBeFalsy();
      expect(new Set(c.map(x => x.person)).size).toBe(8);
      for (const k of CAUSES) expect(c.filter(x => x.cause === k)).toHaveLength(2);
    }
  });
  it('opens with anybody of the easy level, and never with those who opened the last game', () => {
    const seen = new Set<string>(); let last: string[] = [];
    for (let n = 1; n < 300; n++) {
      const two = new Game(seeded(n), undefined, last).s.cases.slice(0, 2).map(c => c.person);
      for (const p of two) { expect(last).not.toContain(p); seen.add(two[0]); } last = two;
    }
    expect([...seen].sort()).toEqual(PEOPLE.filter(p => !p.old).map(p => p.id).sort());
  });
  it('never falls below zero gold and writes a letter for every fate', () => {
    const g = new Game(seeded(7)); g.s.gold = 0; g.add('pepper'); g.give(); expect(g.s.gold).toBe(0); expect(g.s.fame).toBe(-1);
    for (const c of g.letters()) expect(letter(c)).not.toMatch(/[{}]/);
  });
  it('empties the cauldron when a caller is sent home', () => {
    const g = new Game(seeded(5)); g.add('honey'); g.send(); expect(g.s.pot).toEqual({}); expect(g.s.cases[0].outcome).toBe('sent'); expect(g.s.gold).toBe(8);
  });
  it('burns three candles and no more', () => {
    const g = new Game(seeded(3)); expect(QUESTIONS.map(q => g.ask(q))).toEqual([true, true, true, false]);
  });
});

describe('texts', () => {
  it('are complete, and the two voices leave no marks', () => {
    for (const p of PEOPLE) for (const c of CAUSES) expect(p.clue[c].length).toBeGreaterThan(20);
    for (let n = 1; n < 60; n++) { const g = new Game(seeded(n)); for (const q of QUESTIONS) expect(g.answer(q)).not.toMatch(/[[\]|]/); }
    for (const c of CAUSES) for (const q of QUESTIONS) expect(ANSWERS[c][q]).toHaveLength(2);
    expect(Object.keys(PRICE)).toEqual([...ITEMS]);
  });
});

describe('my own book', () => {
  it('knows only what has come true', () => {
    const g = new Game(seeded(11)); expect(g.past()).toHaveLength(0); expect(g.proved()).toHaveLength(0);
    const cause = g.case.cause; for (const [k, n] of Object.entries(REMEDY[cause])) { g.s.stock[k as 'salt'] = 9; for (let i = 0; i < n!; i++) g.add(k as 'salt'); }
    g.give(); expect(g.past()).toHaveLength(1); expect(g.proved().map(x => x.cause)).toEqual([cause]);
  });
});
