// Renders each plate to assets/<name>-<theme>.svg (looping animation, font embedded) and a static
// assets/<name>-<theme>.png preview. GitHub shows SVG in <img>, where CSS animation works
// but scripts and external files do not, so the DOM is serialized after the plate's script ran.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = fs.readFileSync(path.join(root, 'plates/fonts/plus-jakarta-sans-latin-wght-normal.woff2')).toString('base64');
const css = fs.readFileSync(path.join(root, 'plates/shared.css'), 'utf8')
  .replace(/@font-face\{[^}]*\}/, `@font-face{font-family:PJS;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800}`)
  .replace(/:root\.dark\{/g, '.wrap.dark{').replace(/:root\{/g, '.wrap{').replace(/:root\.dark /g, '.wrap.dark ')
  .replace(/\bbody\{/g, '.wrap{').replace(/\*\{box-sizing/, '.wrap *{box-sizing');
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['hero','timeline','llm','attention','whisper','hybrid-rag','routing'];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 960, height: 800 }, deviceScaleFactor: 2 });
for (const n of names) for (const theme of ['light', 'dark']) {
  await page.goto('file://' + path.join(root, 'plates', n + '.html') + '?' + theme);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  const { markup, h, loops } = await page.evaluate(() => {
    document.querySelectorAll('canvas').forEach((c) => {
      const img = document.createElement('img'); img.src = c.toDataURL(); img.setAttribute('style', c.getAttribute('style') || ''); c.replaceWith(img);
    });
    document.querySelectorAll('script').forEach((s) => s.remove());
    // Turn each one-shot entrance into its own looping keyframes: build up in order, hold,
    // undo, start again. Inline styles survive serialization; reduced motion still stops all.
    const C = 12;
    const FROM = { rise: 'opacity:0;transform:translateY(10px)', grow: 'transform:scaleX(0)', draw: 'stroke-dashoffset:1', pop: 'opacity:0;transform:scale(.85)' };
    const TO = { rise: 'opacity:1;transform:none', grow: 'transform:scaleX(1)', draw: 'stroke-dashoffset:0', pop: 'opacity:1;transform:none' };
    const pct = (t) => (Math.min(t / C, 0.88) * 100).toFixed(2) + '%';
    let loopCss = '', n = 0;
    for (const el of document.querySelectorAll('#plate *')) {
      const cs = getComputedStyle(el);
      const name = cs.animationName;
      if (!FROM[name]) continue;
      const d = parseFloat(cs.animationDelay) || 0, u = parseFloat(cs.animationDuration) || 0.7;
      const k = 'l' + n++;
      loopCss += `@keyframes ${k}{0%,${pct(d)}{${FROM[name]};animation-timing-function:cubic-bezier(.16,1,.3,1)}${pct(d + u)},90%{${TO[name]};animation-timing-function:ease-in}97%,100%{${FROM[name]}}}`;
      el.style.animation = `${k} ${C}s linear infinite`;
    }
    document.getElementById('plate').setAttribute('data-loops', loopCss);
    const el = document.getElementById('plate');
    const loops = el.getAttribute('data-loops'); el.removeAttribute('data-loops');
    return { markup: new XMLSerializer().serializeToString(el), h: Math.ceil(el.getBoundingClientRect().height), loops };
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${h}" viewBox="0 0 960 ${h}"><foreignObject width="960" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" class="wrap${theme === 'dark' ? ' dark' : ''}"><style>${css}${loops}</style>${markup}</div></foreignObject></svg>`;
  fs.writeFileSync(path.join(root, 'assets', `${n}-${theme}.svg`), svg);
  if (process.env.PREVIEW) {
  // static preview of the final frame
  await page.goto('file://' + path.join(root, 'assets', `${n}-${theme}.svg`));
  await page.waitForTimeout(4200);
  await page.screenshot({ path: path.join(root, 'assets', `${n}-${theme}.png`), clip: { x: 0, y: 0, width: 960, height: h } });
  }
  console.log(n, theme, (fs.statSync(path.join(root, 'assets', `${n}-${theme}.svg`)).size / 1024).toFixed(0) + ' KB');
}
await browser.close();
