import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
const r = await p.evaluate(() => { const g = window.__game, out = {};
  g.load('2-1'); const J = g.tile('J'); out.J = J.length; const [tx, ty] = J[3]; g.tp(tx * 48 + 10, ty * 48 - 42); g.step(5); const before = g.lv.w.g[ty * g.lv.w.W + tx]; g.step(60); out.crumbled = before === 74 && g.lv.w.g[ty * g.lv.w.W + tx] === 46; g.step(260); out.back = g.lv.w.g[ty * g.lv.w.W + tx] === 74;
  for (const id of ['2-2', '3-1', '4-2', '5-1']) { g.load(id); const m = {}; for (const e of g.lv.ents) if (e.t === 'walker' || e.t === 'gull') { const k = e.t + ':' + (e.v || e.sw || 'plain'); m[k] = (m[k] || 0) + 1; } out[id] = m; }
  g.load('3-1'); const gl = g.lv.ents.find(e => e.sw); if (gl) { const gx = gl.bx, gy = gl.by; g.tp(gx, gy + 200); out.sw0 = gl.sw; g.step(200); out.sw1 = gl.sw; }
  return out; });
console.log(JSON.stringify(r, null, 1)); await b.close();
