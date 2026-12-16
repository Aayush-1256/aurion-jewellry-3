// Loads ../index.html in an iframe of ?w=&h= and checks that the hero pitch
// (h1, both buttons, category links) sits inside the first screen and that
// nothing scrolls sideways, and that the Promise gift plate ends above "03". Result is written to #out as JSON.
const q = new URLSearchParams(location.search);
const w = +q.get('w') || 375, h = +q.get('h') || 667;
const fold = q.get('fold') !== '0'; // fold=0: zoom cases, skip the first-screen fit
const out = document.getElementById('out');
const frame = document.createElement('iframe');
frame.width = w; frame.height = h; frame.style.border = '0'; frame.style.display = 'block';
frame.src = '../index.html';
frame.onload = async () => {
  const doc = frame.contentDocument;
  await doc.fonts.ready;
  await new Promise((r) => setTimeout(r, 300));
  const problems = [];
  const bottom = (sel) => { const el = doc.querySelector(sel); return el ? el.getBoundingClientRect().bottom : Infinity; };
  if (fold) for (const sel of ['.hero h1', '.hero-actions .button--solid', '.hero-actions .button--ghost', '.hero-index li:last-child a']) {
    const b = bottom(sel);
    if (b > h) problems.push(`${sel} ends at ${Math.round(b)}px, below the ${h}px fold`);
  }
  // Promise: the gift plate (and its hanging tag) must end above the "03" numeral.
  const plate = doc.querySelector('.promise-plate');
  const num3 = doc.querySelector('.promise li:nth-child(3) .promise-num');
  if (!plate || !num3) problems.push('promise plate or 03 numeral missing');
  else {
    const tag = plate.querySelector('.plate-tag');
    const plateBottom = Math.max(plate.getBoundingClientRect().bottom, tag ? tag.getBoundingClientRect().bottom : 0);
    const numTop = num3.getBoundingClientRect().top;
    if (plateBottom > numTop + 0.5) problems.push(`promise plate ends at ${Math.round(plateBottom)}px, overlapping 03 at ${Math.round(numTop)}px`);
  }
  // Collections: each category name must not run into its note.
  const overlaps = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;
  for (const row of doc.querySelectorAll('.index a')) {
    const name = row.querySelector('.index-name'), note = row.querySelector('.index-note');
    if (!name || !note) continue;
    const r = doc.createRange(); r.selectNodeContents(name);
    if (overlaps(r.getBoundingClientRect(), note.getBoundingClientRect())) problems.push(`collections: "${name.textContent.trim()}" overlaps its note`);
  }
  // Care: advice text must keep a readable measure (at least 15rem) or sit full width on phones.
  for (const p of doc.querySelectorAll('.care-list p')) {
    const pw = p.getBoundingClientRect().width;
    if (pw < Math.min(240, w * 0.6)) problems.push(`care text squeezed to ${Math.round(pw)}px`);
  }
  const sw = doc.documentElement.scrollWidth;
  if (sw > w) problems.push(`page scrolls sideways: ${sw}px wide in a ${w}px viewport`);
  out.textContent = JSON.stringify({ w, h, ok: problems.length === 0, problems });
};
document.body.prepend(frame);
