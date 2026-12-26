// Closed-loop bot: follows an A* plan through the REAL game code with enemies ON and replans whenever it drifts.
import puppeteer from 'puppeteer-core'; import fs from 'fs';
const planSrc = fs.readFileSync('tools/plan.js', 'utf8').replace(/\nmodule\.exports[^\n]*\n/g, '\n').replace(/function reachAll[\s\S]*$/, '');
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 900000, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
await p.evaluate(src => { const module = { exports: {} }; const require = n => n.includes('physics') ? window.Phys : n.includes('levels') ? { LEVELS: [] } : {}; window.__plan = new Function('module', 'require', src + '\nreturn plan;')(module, require); }, planSrc);
const ids = process.argv[2] ? [process.argv[2]] : [];
const all = await p.evaluate(() => window.__game.ids());
let won = 0, n = 0;
for (const id of (ids.length ? ids : all.filter(i => !/-4$/.test(i)))) {
  const r = await p.evaluate(id => window.__game.botPlan(id, window.__plan), id); n++; if (r.won) won++;
  console.log(id, r.won ? 'WON ' : 'FAIL', 'frames', r.frames, 'deaths', r.deaths, 'hits', r.hits, 'replans', r.replans, 'drops', r.got + '/' + r.total, r.won ? '' : JSON.stringify(r));
}
console.log(won + '/' + n + ' regular levels beaten by the replanning bot with enemies ON'); await b.close();
