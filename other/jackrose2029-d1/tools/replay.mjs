import puppeteer from 'puppeteer-core'; import fs from 'fs';
const plans = JSON.parse(fs.readFileSync('out_plans.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
let ok = 0; const res = {};
for (const id of Object.keys(plans)) { const r = await p.evaluate((id, codes) => window.__game.replay(id, codes), id, plans[id]); res[id] = r; console.log(id, r.won ? 'WON ' : 'FAIL', 'frames', r.frames, 'drops', r.got + '/' + r.total, r.won ? '' : JSON.stringify(r)); if (r.won) ok++; }
console.log(ok + '/' + Object.keys(plans).length + ' levels beaten by replay in the real game code'); fs.writeFileSync('out_replay.json', JSON.stringify(res)); await b.close();
