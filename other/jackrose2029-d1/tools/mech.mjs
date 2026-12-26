// screenshot each mechanic: node tools/mech.mjs level kind index outfile
import puppeteer from 'puppeteer-core';
const process_steps_ph = 0; const [,, lv, kind, idx, out, dx = '0', dy = '0'] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('[pageerror]', e.message)); p.on('console', m => { if (m.type() === 'error' && !/404|GL Driver/.test(m.text())) console.log('[console]', m.text()); });
await p.goto('http://localhost:8123/index.html?headless&level=' + lv); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
const pos = await p.evaluate((k, i) => { const g = window.__game; const e = g.find(k)[i] || g.tile(k)[i]; return e; }, kind, +idx); console.log(kind, 'at', pos);
await p.evaluate((pos, dx, dy, steps) => { const g = window.__game; const x = pos[0] > 400 ? pos[0] : pos[0] * 48; const y = pos[0] > 400 ? pos[1] : pos[1] * 48; g.tp(x - 120 + +dx, y - 20 + +dy); g.step(steps); g.banner(); g.render(); }, pos, dx, dy, +(process.env.STEPS || 70));
await p.screenshot({ path: out }); await b.close();
