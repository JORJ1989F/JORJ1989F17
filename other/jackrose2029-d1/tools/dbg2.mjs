import puppeteer from 'puppeteer-core'; import fs from 'fs';
const plans = JSON.parse(fs.readFileSync('out_plans.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
for (const id of process.argv.slice(2)) {
  const r = await p.evaluate((id, codes) => {
    const g = window.__game; g.load(id); const L = g.lv; g.setFlags && g.setFlags({ noEnemies: true });
    g.flags.noEnemies = true; for (const [gx, gy] of L.gates) L.w.g[gy * L.w.W + gx] = 46;
    const w = Phys.makeWorld(L.def.rows); const sh = Phys.newPlayer(L.p.x, L.p.y); let first = null;
    for (let f = 0; f < codes.length; f++) { const c = codes[f], i = { l: c & 1, r: c >> 1 & 1, jp: c >> 2 & 1, j: c >> 3 & 1, d: c >> 4 & 1 }; Phys.step(w, sh, i, L.def.abilities); g.step(1, i); if (!first && (Math.abs(sh.x - L.p.x) > .5 || Math.abs(sh.y - L.p.y) > .5)) { first = { f, sh: [sh.x, sh.y, sh.vx, sh.vy], g: [L.p.x, L.p.y, L.p.vx, L.p.vy], tx: Math.floor(sh.x / 48), ty: Math.floor(sh.y / 48), st: L.state }; break; } }
    return first;
  }, id, plans[id]);
  console.log(id, JSON.stringify(r));
}
await b.close();
