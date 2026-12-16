import fs from 'fs'; import path from 'path';
// Usage (black-and-white: python3 gray_prep.py stills stills_gray, then GRAY=1 IMG=stills_gray): LEMO=/path/to/lemo-opuscar IMG=/path/to/stills node build.mjs out.pdf
// Stills are rendered with films/ricky/index.html?nohud=1 at the times listed below.
const LEMO = process.env.LEMO || '/tmp/lemo/repo';
const { chromium } = await import(LEMO + '/node_modules/playwright-core/index.mjs');
const IMG = process.env.IMG || '/tmp/lemo/comic', OUT = process.argv[2];
const { VO, CHAPTERS, TITLE } = await import(LEMO + '/films/ricky/story.js');
const times = [3.5, 12.5, 17, 22.5, 27.5, 31.8, 35.3, 42.5, 48.5, 54, 59.5, 61.8, 68.5, 72.5, 78, 85.5, 89.8, 90.8, 95, 101, 109, 112.3, 120.5, 124.6, 127.8, 132, 139.5, 142];
const chStart = { v02: 1, v05: 2, v09: 3, v13: 4, v17: 5, v24: 6 };
const fx = { v06: 'ZAP!', v07: 'BOING!', v12: 'BONK!', v18: 'POOF!', v23: 'CLICK!', v26: 'CLANG!' };
const img = t => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(IMG, `t_${t}.jpg`)).toString('base64');
const font = f => 'data:font/woff2;base64,' + fs.readFileSync(LEMO + '/core/fonts/' + f).toString('base64');
const fcss = fs.readFileSync(LEMO + '/core/fonts/fonts.css', 'utf8').replace(/url\(([^)]+)\)/g, (m, u) => `url(${font(path.basename(u.replace(/['"]/g, '')))})`);
const panel = (v, i) => {
  const c = chStart[v.id], ch = c ? CHAPTERS.find(x => x[1] === c) : null;
  return `<div class="panel">${ch ? `<div class="chap">CHAPTER ${c} · ${ch[2]}</div>` : ''}<div class="pic" style="background-image:url(${img(times[i])})">${fx[v.id] ? `<div class="fx">${fx[v.id]}</div>` : ''}<div class="num">${i + 1}</div></div><div class="cap">${v.text}</div></div>`;
};
const pages = []; for (let i = 0; i < VO.length; i += 6) pages.push(VO.slice(i, i + 6).map((v, k) => panel(v, i + k)).join(''));

const GRAY_CSS = `
.page,.cover{background:#fff}.head{color:#111}.cap{background:#fff}
.chap{background:#fff;color:#111;border:2px solid #111}
.num{background:#111;color:#fff}
.fx{color:#fff;-webkit-text-stroke:2.5px #111;text-shadow:3px 3px 0 #111}
.cover .by{color:#111}.cover .big,.cover .big2{box-shadow:6px 6px 0 #111}
.end{color:#fff;-webkit-text-stroke:3px #111;text-shadow:5px 5px 0 #111}`;
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fcss}
@page{size:Letter;margin:0} *{box-sizing:border-box} body{margin:0;font-family:Fredoka,sans-serif;background:#fff}
.page{width:8.5in;height:11in;padding:.4in .4in .35in;page-break-after:always;display:flex;flex-direction:column;background:#fffaf0}
.head{display:flex;justify-content:space-between;align-items:center;height:.42in;font-weight:700;font-size:15pt;color:#c91a09;border-bottom:3px solid #111;margin-bottom:.12in}
.head span{color:#111;font-weight:600;font-size:11pt}
.grid{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:.16in}
.panel{border:4px solid #111;border-radius:6px;background:#fff;display:flex;flex-direction:column;overflow:hidden;position:relative;box-shadow:4px 4px 0 #111}
.pic{flex:0 0 auto;aspect-ratio:16/9;background-size:cover;background-position:center;border-bottom:4px solid #111;position:relative}
.cap{flex:1;padding:.07in .1in;font-size:12.5pt;line-height:1.22;font-weight:600;color:#111;display:flex;align-items:center;background:#fff6c8}
.chap{position:absolute;z-index:2;top:6px;left:6px;background:#c91a09;color:#fff;font-weight:700;font-size:9pt;padding:3px 8px;border-radius:5px;border:2px solid #111}
.num{position:absolute;right:6px;bottom:6px;background:#111;color:#f2cd37;font-weight:700;font-size:9pt;width:22px;height:22px;border-radius:11px;display:flex;align-items:center;justify-content:center}
.fx{position:absolute;right:8%;top:10%;font-weight:700;font-size:30pt;color:#f2cd37;-webkit-text-stroke:2.5px #111;transform:rotate(-10deg);text-shadow:3px 3px 0 #c91a09;letter-spacing:1px}
.cover{overflow:hidden;justify-content:flex-start;align-items:center;text-align:center;background:#f2cd37}
.cover h1{font-size:44pt;line-height:1.05;margin:.3in 0 .08in;color:#111;-webkit-text-stroke:0;font-weight:700}
.cover .by{font-size:20pt;font-weight:600;color:#c91a09;margin-bottom:.25in}
.cover .big{width:5.9in;aspect-ratio:16/9;border:6px solid #111;border-radius:10px;background-size:cover;background-position:center;box-shadow:8px 8px 0 #111}
.cover .big2{width:5.9in;aspect-ratio:16/9;border:6px solid #111;border-radius:10px;background-size:cover;background-position:center;box-shadow:8px 8px 0 #111;margin-top:.3in}
.cover .star{font-size:15pt;font-weight:600;margin-top:.25in}
.end{grid-column:1/3;display:flex;align-items:center;justify-content:center;font-size:54pt;font-weight:700;color:#c91a09;-webkit-text-stroke:2px #111;letter-spacing:4px}
${process.env.GRAY ? GRAY_CSS : ''}</style></head><body>
<div class="page cover"><h1>${TITLE}</h1><div class="by">A story by Ricky, age 8</div>
<div class="big" style="background-image:url(${img(8)})"></div><div class="big2" style="background-image:url(${img(3.5)})"></div>
<div class="star">Starring Mr. Momo and his legendary sword</div></div>
${pages.map((p, i) => `<div class="page"><div class="head">${TITLE}<span>Page ${i + 1}</span></div><div class="grid">${p}${i === pages.length - 1 ? '<div class="end">THE END</div>' : ''}</div></div>`).join('')}
</body></html>`;
fs.writeFileSync(OUT.replace(/\.pdf$/, '.html'), html);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell' });
const pg = await b.newPage(); await pg.setContent(html, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready);
await pg.pdf({ path: OUT, format: 'Letter', printBackground: true, preferCSSPageSize: true });
await b.close(); console.log('pdf', OUT);
