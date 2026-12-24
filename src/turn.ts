/**
 * Turns a leaf of the book. The leaf is cut into narrow strips, each hinged on the one before,
 * so the parchment bends: the outer edge lags behind the hand and is laid down last.
 */
const PAGE = 710, STRIPS = 6, TIME = 820;
const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
let running = 0;

/** A window on a copy of a whole book, `x` pixels from its left edge. */
function pane(book: HTMLElement, x: number, w: number, cls = '') {
  const d = document.createElement('div'), c = book.cloneNode(true) as HTMLElement;
  d.className = 'pane ' + cls; d.style.width = w + 'px'; c.style.setProperty('left', -x + 'px', 'important'); c.style.setProperty('top', '0', 'important');
  c.classList.remove('turn'); d.append(c); return d;
}

export function turnLeaf(stage: HTMLElement, old: HTMLElement, next: HTMLElement, dir: 1 | -1, single: boolean) {
  const w = PAGE / STRIPS, over = document.createElement('div'), id = ++running;
  over.className = 'turning'; over.inert = true; over.setAttribute('aria-hidden', 'true');
  over.style.left = next.offsetLeft + 'px'; over.style.top = next.offsetTop + 'px'; over.style.width = (single ? PAGE : PAGE * 2) + 'px';

  // what lies still while the leaf is in the air
  if (!single) { const p = pane(old, dir > 0 ? 0 : PAGE, PAGE); p.style.left = dir > 0 ? '0' : PAGE + 'px'; over.append(p); }
  else if (dir < 0) over.append(pane(old, 0, PAGE));

  // upright phones show one page: its leaf always hangs on the left edge, and comes back the way it went
  const right = single || dir > 0, front = single && dir < 0 ? next : old, strips: HTMLElement[] = [], shades: HTMLElement[] = [];
  let parent: HTMLElement = over;
  for (let i = 0; i < STRIPS; i++) {
    const s = document.createElement('div'); s.className = 'strip'; s.style.width = w + .7 + 'px'; s.style.transformOrigin = right ? '0 50%' : '100% 50%';
    s.style.left = i ? (right ? w : -w) + 'px' : single ? '0' : right ? PAGE + 'px' : PAGE - w - .7 + 'px';
    const near = i * w, far = PAGE - (i + 1) * w, base = single ? 0 : PAGE;
    const a = pane(front, right ? base + near : far, w + .7, 'face'), b = single ? document.createElement('div') : pane(next, right ? far : PAGE + near, w + .7, 'face back');
    if (single) { b.className = 'pane face back blank'; b.style.width = w + .7 + 'px'; }
    for (const f of [a, b]) { const h = document.createElement('i'); f.append(h); shades.push(h); }
    s.append(a, b); parent.append(s); strips.push(s); parent = s;
  }
  stage.append(over);

  const start = performance.now(), back = single && dir < 0;
  const frame = (now: number) => {
    if (id !== running || !over.isConnected) return;
    const t = Math.min(1, (now - start) / TIME), u = back ? 1 - t : t, sign = right ? -1 : 1;
    const bend = Math.sin(Math.PI * u) * 13 * (back ? -1 : 1), root = ease(u) * 180;
    // the strips must add up to the same half turn at both ends
    strips.forEach((s, i) => { s.style.transform = `rotateY(${sign * (i ? -bend * (1 - i * .08) : root + bend * .9)}deg)`; });
    // the shade runs smoothly from strip to strip, darkest where the leaf stands upright
    let sum = 0; const dark = strips.map((_, i) => { sum += i ? -bend * (1 - i * .08) : root + bend * .9; return Math.abs(Math.sin(sum * Math.PI / 180)) * .5; });
    const mid = (i: number) => (dark[Math.max(0, Math.min(STRIPS - 1, i))] + dark[Math.max(0, Math.min(STRIPS - 1, i - 1))]) / 2, ink = (v: number) => `rgba(42,20,6,${v.toFixed(3)})`;
    strips.forEach((_, i) => {
      const near = ink(i ? mid(i) : dark[0]), far = ink(i < STRIPS - 1 ? mid(i + 1) : dark[i]);
      shades[i * 2].style.background = `linear-gradient(${right ? 90 : 270}deg, ${near}, ${far})`; shades[i * 2 + 1].style.background = `linear-gradient(${right ? 270 : 90}deg, ${near}, ${far})`;
    });
    if (t < 1) requestAnimationFrame(frame); else over.remove();
  };
  frame(start);
}
export const stopTurn = () => { running++; };
