import { openDemo, closeServer } from '../../core/render/page.mjs'; import fs from 'fs';
const { browser, page } = await openDemo('films/hydra2', { w: 1920, h: 1080, q: 'ss=.2&nogl=1' });
const r = await page.evaluate(() => ({ dur: DUR, ev: EV, T: DBG.T, P: [0, ...Array.from({ length: 26 }, (_, i) => DBG.P(i + 1))] }));
fs.writeFileSync('films/hydra2/events.json', JSON.stringify(r, null, 0)); console.log(r.ev.length, [...new Set(r.ev.map(e => e.type))].join(' ')); await browser.close(); closeServer();
