import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [,, urlq, out, ...cmds] = process.argv;
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
p.on('console', m => { const t = m.text(); if (!/GL Driver|GPU stall/.test(t)) console.log('[page]', t); }); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless&' + urlq); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
for (const c of cmds) { const r = await p.evaluate(c); if (r !== undefined) console.log('=>', JSON.stringify(r)); }
await p.evaluate(() => window.__render()); await p.screenshot({ path: out }); await b.close();
