import puppeteer from 'puppeteer-core'; import fs from 'fs';
const plans = JSON.parse(fs.readFileSync('out_plans.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
for (const id of Object.keys(plans)) { if (/-4$/.test(id)) continue; const r = await p.evaluate((id, c) => window.__game.replay(id, c, { noEnemies: false, god: true }), id, plans[id]); console.log(id, r.won ? 'WON' : 'FAIL', r.frames, JSON.stringify(r)); }
await b.close();
