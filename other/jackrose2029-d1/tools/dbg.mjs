import puppeteer from 'puppeteer-core'; import fs from 'fs';
const plans = JSON.parse(fs.readFileSync('out_plans.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
for (const id of process.argv.slice(2)) {
  const r = await p.evaluate((id, c) => { const g = window.__game; const o = g.replay(id, c); const L = g.lv; const tx = Math.floor(L.p.x / 48), ty = Math.floor(L.p.y / 48); const rows = []; for (let y = Math.max(0, ty - 6); y < Math.min(L.def.H, ty + 6); y++) rows.push(L.def.rows[y].slice(Math.max(0, tx - 14), tx + 14)); return { o, tx, ty, rows, mp: L.ents.filter(e => e.t === 'mp').map(e => [Math.round(e.x), Math.round(e.y), e.act]) }; }, id, plans[id]);
  console.log(id, JSON.stringify(r.o), r.tx, r.ty); console.log(r.rows.join('\n'));
}
await b.close();
