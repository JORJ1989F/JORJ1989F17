import puppeteer from 'puppeteer-core';
const [,, id, kind, v, out] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
const r = await p.evaluate((id, kind, v) => { const g = window.__game; g.load(id); const e = g.lv.ents.find(e => e.t === kind && (e.v === v || e.sw === v)); if (!e) return 'none'; g.tp(e.x - 200, e.y - 60); g.step(2); if (kind === 'gull') { g.tp(e.bx - 20, e.by + 180); g.step(70); } else g.step(30); g.banner(); g.render(); return [e.x, e.y, e.sw || e.v]; }, id, kind, v);
console.log(r); await p.screenshot({ path: out }); await b.close();
