import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
for (const id of (process.argv[2] ? [process.argv[2]] : ['1-4', '2-4', '3-4', '4-4', '5-4'])) { const r = await p.evaluate(id => window.__game.botBoss(id), id); console.log(id, JSON.stringify(r)); }
await b.close();
