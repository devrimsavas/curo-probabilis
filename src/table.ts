/** What the book lies on. The player chooses; the choice is remembered. */
export const TABLES = [['parchment', 'Parchment'], ['oak', 'Oak'], ['leather', 'Leather'], ['night', 'Night']] as const;
const KEY = 'curo-table';
let at = 0;
try { at = Math.max(0, TABLES.findIndex(([id]) => id === localStorage.getItem(KEY))); } catch { /* private window */ }

export const tableName = () => TABLES[at][1];
export function lay() {
  const b = document.body.classList; for (const [id] of TABLES) b.toggle('on-' + id, id === TABLES[at][0]);
  b.toggle('dark', at > 0);
}
export function nextTable() { at = (at + 1) % TABLES.length; lay(); try { localStorage.setItem(KEY, TABLES[at][0]); } catch { /* private window */ } }
