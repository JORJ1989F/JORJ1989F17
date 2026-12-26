import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
await p.evaluate(() => { const s = __game.SAVE(); s.seen.prologue = 1; });
const sel = () => p.evaluate(() => __game.titleSel); const press = async k => { await p.keyboard.press(k); await new Promise(r => setTimeout(r, 250)); };
console.log('start', await sel()); await press('ArrowDown'); await press('ArrowDown'); console.log('after 2 down', await sel()); await press('ArrowUp'); console.log('after up', await sel()); await press('KeyW'); console.log('after W', await sel()); await press('ArrowUp'); console.log('wrap', await sel());
await press('ArrowUp'); console.log('sel', await sel()); await press('Enter'); console.log('scene', await p.evaluate(() => __game.scene)); await press('ArrowDown'); console.log('look +4', await p.evaluate(() => __game.lookSel)); await press('ArrowUp'); console.log('look back', await p.evaluate(() => __game.lookSel));
await b.close();
