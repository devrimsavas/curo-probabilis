/**
 * Handwriting is pretty, and slow to read. Under the mouse, or a finger, a slip of parchment shows the same words
 * in the plain type of the book.
 */
const INKED = '.hand, .my .n', LIDS = '.veil, .lesson, .book, .turning, .have, .menu';
const slip = document.createElement('div'); slip.className = 'slip'; slip.setAttribute('aria-hidden', 'true'); slip.hidden = true; document.body.append(slip);
let of: Element | null = null;

/** The handwriting at a point of the screen, also on the table, which lies under the stage. */
function inkAt(x: number, y: number): Element | null {
  for (const e of document.elementsFromPoint(x, y)) {
    const ink = e.closest(INKED);
    if (ink && !ink.closest('.lesson')) return ink.textContent!.trim() ? ink : null;
    if (e.matches(LIDS)) return null;
  }
  return null;
}
export function hideSlip() { of = null; slip.hidden = true; document.documentElement.classList.remove('lens'); }
function show(e: Element) {
  if (e === of && e.isConnected) return;
  of = e; const copy = e.cloneNode(true) as Element; copy.querySelectorAll('svg, button').forEach(x => x.remove());
  slip.innerHTML = copy.innerHTML; slip.classList.toggle('red-hand', e.matches('.hand')); slip.hidden = false;
  const stage = document.getElementById('stage')!, k = stage.getBoundingClientRect().width / stage.offsetWidth;
  slip.style.fontSize = Math.max(18, 29 * k) + 'px';
  const r = e.getBoundingClientRect(), w = slip.offsetWidth, h = slip.offsetHeight, gap = 8, above = r.top - h - gap;
  slip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
  slip.style.top = Math.max(8, above >= 8 ? above : Math.min(innerHeight - h - 8, r.bottom + gap)) + 'px';
}
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const ink = e.buttons ? null : inkAt(e.clientX, e.clientY); if (!ink) { if (of) hideSlip(); return; }
  show(ink); document.documentElement.classList.toggle('lens', !ink.closest('button'));
});
document.documentElement.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hideSlip(); });   // a finger also leaves, before its click
/** A finger has no hover: a tap opens the slip, the next tap anywhere closes it. */
addEventListener('click', e => {
  if ((e as PointerEvent).pointerType === 'mouse' || e.detail === 0) return;
  const was = of, ink = (e.target as Element).closest('[data-act]') ? null : inkAt(e.clientX, e.clientY); hideSlip();
  if (ink && ink !== was) show(ink);
});
addEventListener('resize', hideSlip);
