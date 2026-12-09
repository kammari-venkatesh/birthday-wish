// Regenerates the four handwritten-style note slips used in the scrapbook
// (public/assets/elements/text1..4.png). Edit MESSAGES, then run:  node tools/make-note-slips.mjs
// (needs `npm i -D playwright`). Slip width fits the message (wraps at MAX_W); font size is fixed.
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/elements');
const MAX_W = 340; // max slip width in canvas px (canvas sizes below match the original artwork)
const MESSAGES = [
  { n: 1, w: 500, h: 500, text: 'My favourite view is you.' },          // page 2, left, below the polaroid
  { n: 2, w: 480, h: 480, text: 'You make my world beautiful.' },       // page 2, right, above the kitten
  { n: 3, w: 500, h: 500, text: 'My favourite kind of happiness.' },    // page 6, left, above the vinyl
  { n: 4, w: 710, h: 351, text: "I'd choose you, every time." },        // page 6, right, above the polaroids
];

const b = await chromium.launch();
for (const { n, w, h, text } of MESSAGES) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<body style="margin:0;background:transparent;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center">
    <div style="font:italic 30px/1.25 Georgia,serif;color:#4a3b2c;background:#e8cfa8;padding:10px 18px;opacity:.9;max-width:${MAX_W}px;width:fit-content;text-align:center;text-wrap:balance">${text.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</div></body>`);
  await p.screenshot({ path: path.join(OUT, `text${n}.png`), omitBackground: true });
  await p.close();
}
await b.close();
