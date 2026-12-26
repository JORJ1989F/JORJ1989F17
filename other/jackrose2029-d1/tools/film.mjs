// node tools/film.mjs A|B  -> /tmp/film/segNN_*.mp4
import puppeteer from 'puppeteer-core'; import fs from 'fs'; import { spawn } from 'child_process';
const which = process.argv[2]; const plans = JSON.parse(fs.readFileSync('out_plans.json', 'utf8'));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 1800000, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
await p.evaluate(() => {
  const g = __game, cap = () => { __render(); return document.getElementById('c').toDataURL('image/jpeg', .82).slice(23); };
  window.__film = {
    buf: [], f: 0, tail: 0,
    title() { g.title(); this.n = 0; }, titlePull(n) { const o = []; for (let i = 0; i < n && this.n < 48; i++, this.n++) { g.tick(3); o.push(cap()); } return { frames: o, done: this.n >= 48 }; },
    level(id, codes) { g.flags.noEnemies = true; g.flags.god = false; g.load(id); const L = g.lv; for (const [gx, gy] of L.gates) L.w.g[gy * L.w.W + gx] = 46; this.codes = codes; this.f = 0; this.tail = 0; },
    pull(n) { const o = [], L = g.lv; while (o.length < n) { if (this.f < this.codes.length && L.state === 'play') { const c = this.codes[this.f++]; g.step(1, { l: c & 1, r: c >> 1 & 1, jp: c >> 2 & 1, j: c >> 3 & 1, d: c >> 4 & 1 }); } else { if (this.tail >= 180) return { frames: o, done: true, state: L.state }; g.step(1, null); this.tail++; } if ((this.f + this.tail) % 4 === 0) o.push(cap()); } return { frames: o, done: false }; },
    boss(id) { this.buf = []; g.flags.god = false; const r = g.botBoss(id, 7200, f => { if (f % 4 === 0) this.buf.push(cap()); }); for (let t = 0; t < 180; t++) { g.step(1, null); if ((r.frames + t) % 4 === 0) this.buf.push(cap()); } return r; },
    bufPull(n) { return { frames: this.buf.splice(0, n), done: this.buf.length === 0 }; },
    cut(key) { window.__film_silent = true; g.playCut(key); this.c = 0; this.fc = 0; this.li = -2; this.st = []; }, cutPull(n) { const o = []; while (o.length < n) { g.tick(2); const ci = g.cutIdx(); if (ci !== this.li && !window.__cutDone) { this.li = ci; this.st.push(this.fc / 30); } this.fc++; o.push(cap()); if (window.__cutDone || ++this.c > 6000) return { frames: o, done: true, state: this.st }; } return { frames: o, done: false }; },
    cred() { g.credits(0); this.c = 0; }, credPull(n) { const o = []; while (o.length < n) { g.tick(3); o.push(cap()); if (g.scene !== 'credits' || ++this.c > 1200) return { frames: o, done: true }; } return { frames: o, done: false }; },
  };
});
let seg = 0; const t0 = Date.now();
async function segment(name, startFn, pullFn) {
  const idx = String(seg++).padStart(2, '0'); const out = `/tmp/film/seg${which}${idx}_${name}`; if (fs.existsSync(out + '.mp4')) { console.log('skip', out); return; }
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-r', '30', out + '.part.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise(r => ff.on('close', r)); let n = 0, res = null;
  if (startFn) res = await p.evaluate(startFn.fn, ...(startFn.args || []));
  for (;;) { const r = await p.evaluate(pullFn.fn, ...(pullFn.args || [])); for (const f of r.frames) { if (!ff.stdin.write(Buffer.from(f, 'base64'))) await new Promise(rr => ff.stdin.once('drain', rr)); n++; } if (r.done) { if (r.state) res = r.state; break; } }
  ff.stdin.end(); await done; if (name.startsWith('cut_') && res) fs.writeFileSync(out + '.json', JSON.stringify(res)); fs.renameSync(out + '.part.mp4', out + '.mp4'); console.log(`${name}: ${n} frames, ${res ? JSON.stringify(res) : ''} (${Math.round((Date.now() - t0) / 1000)}s)`);
}
const title = () => segment('title', { fn: () => __film.title() }, { fn: () => __film.titlePull(24) });
const cut = k => segment('cut_' + k, { fn: k => __film.cut(k), args: [k] }, { fn: () => __film.cutPull(30) });
const lvl = id => segment('lv_' + id, { fn: (id, c) => __film.level(id, c), args: [id, plans[id]] }, { fn: () => __film.pull(40) });
const boss = id => segment('boss_' + id, { fn: id => __film.boss(id), args: [id] }, { fn: () => __film.bufPull(60) });
const credits = () => segment('credits', { fn: () => __film.cred() }, { fn: () => __film.credPull(30) });
const world = async w => { for (const k of [1, 2, 3]) await lvl(`${w}-${k}`); await boss(`${w}-4`); if (w < 5) await cut('after' + w); };
if (which === 'A') { await title(); await cut('prologue'); await world(1); await world(2); await world(3); }
else { await world(4); await world(5); await cut('finale'); await cut('epilogue'); await credits(); }
await b.close(); console.log('DONE', which);
