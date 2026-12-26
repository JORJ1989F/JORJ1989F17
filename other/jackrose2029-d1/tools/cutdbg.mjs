import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
const r = await p.evaluate(() => { const g = __game; g.playCut('after1'); const out = []; for (let i = 0; i < 1500; i++) { g.tick(1); if (i % 150 === 0) out.push([i, g.scene, window.__cutDone]); if (window.__cutDone) { out.push(['done', i]); break; } } return out; });
console.log(JSON.stringify(r)); await b.close();
