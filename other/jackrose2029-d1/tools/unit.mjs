import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.log('[pageerror]', e.message));
await p.goto('http://localhost:8123/index.html?headless'); await p.waitForFunction(() => window.__game && window.__game.loaded(), { timeout: 60000 });
const R = await p.evaluate(() => {
  const g = window.__game, out = {}, T = 48; const I = (o = {}) => Object.assign({ l: 0, r: 0, jp: 0, j: 0, d: 0 }, o);
  const ground = (L, tx) => { for (let y = 0; y < L.def.H; y++) if ('#'.includes(L.def.rows[y][tx])) return y; };
  // 1 secret nook reveals
  g.load('1-2'); let L = g.lv; const ex = g.find('xexit')[0]; out.nookEntity = !!ex; const r0 = L.sec[0]; out.hiddenBefore = !r0.rev; g.tp(r0.x0 * T + 10, r0.y0 * T - 8); g.step(30, I({ r: 1 })); out.revealed = r0.rev;
  // exit wins
  g.tp(ex[0] - 14, ex[1] - 30); g.step(40, I({ r: 1 })); out.exitWon = L.state === 'win' && L.secretExit; out.exitSaved = !!(g.SAVE().exits && g.SAVE().exits[1]);
  // 2 moving platform carries
  g.load('1-2'); L = g.lv; const mp = L.ents.find(e => e.t === 'mp'); g.tp(mp.x - 10, mp.y - 60); g.step(40); const x1 = L.p.x; out.mpActive = mp.act; g.step(60); out.mpRide = L.ride === mp && Math.abs(L.p.x - x1) > 3;
  // 3 crusher hurts
  g.load('3-2'); L = g.lv; const cr = L.ents.find(e => e.t === 'crush'); L.inv = 0; cr.st = 'slam'; cr.vy = 10; cr.y = cr.y0 + 60; g.tp(cr.x - 13, cr.floor + 8 - 40 + 48 - 8); const h0 = L.hearts; g.step(8); out.crushHurt = L.hearts < h0 || L.state === 'dead';
  // 4 shield absorbs
  g.load('1-1'); L = g.lv; L.shield = true; L.inv = 0; const hh = L.hearts; const sh = g.find('walker')[0] || g.find('snail')[0]; g.tp(sh[0] - 20, sh[1] - 60); g.step(30); out.shieldPop = !L.shield && L.hearts === hh;
  // 5 swim: drop into pool and climb out by tapping jump
  g.load('2-1'); L = g.lv; const wt = g.tile('w')[0]; g.tp(wt[0] * T + 8, (wt[1] - 2) * T); let sw = false; for (let f = 0; f < 400; f++) { const rr = L.p.x > (wt[0] + 4) * T + 40; g.step(1, I({ r: 1, jp: f % 18 === 0 ? 1 : 0, j: f % 18 < 6 ? 1 : 0 })); if (L.p.sw) sw = true; if (L.state === 'dead') break; } out.swam = sw; out.swimExit = L.p.x > (wt[0] + 4) * T && L.state === 'play';
  // 6 conveyor pushes
  g.load('3-1'); L = g.lv; const cv = g.tile('>')[0]; g.tp(cv[0] * T + 10, (cv[1] - 1) * T - 4); g.step(10); const cx0 = L.p.x; g.step(30); out.conveyor = L.p.x - cx0 > 15;
  // 7 pad opens gate
  g.load('1-3'); L = g.lv; const pad = L.ents.find(e => e.t === 'pad'); g.tp(pad.x - 13, pad.y - 41); g.step(20); out.gate = L.gateOpen;
  // 8 warp
  g.load('2-3'); L = g.lv; const wp = L.ents.find(e => e.t === 'warp'); g.tp(wp.x - 13, wp.y - 20); const px0 = L.p.x; g.step(5); out.warp = L.p.x - px0 > 500;
  // 9 chase kills a standing player
  g.load('4-3'); L = g.lv; g.step(260); out.chaseMoved = L.chase.x > -1000; for (let f = 0; f < 900 && L.state === 'play'; f++) g.step(1); out.chaseKills = L.state === 'dead' || L.lives < 3;
  // 10 tide
  g.load('b2'); L = g.lv; for (let f = 0; f < 2500 && L.state === 'play'; f++) g.step(1); out.tideKills = L.state === 'dead' || L.deaths > 0;
  // 11 lives: out of tries restarts level
  g.load('1-1'); L = g.lv; L.lives = 0; L.state = 'dead'; L.st = 0; g.step(40); out.freshPage = g.lv !== L && g.lv.lives === 3;
  // 12 turret fires
  g.load('1-2'); L = g.lv; const tu = L.ents.find(e => e.t === 'turret'); g.tp(tu.x - 300, tu.y - 60); g.step(300); out.turret = L.shots.length > 0 || L.hearts < 3 || L.deaths > 0;
  // 13 dash kills enemy
  g.load('5-1'); L = g.lv; L.shake = 0; const wk = L.ents.find(e => e.t === 'walker' || e.t === 'nib'); if (wk) { L.p.dashT = 0; g.tp(wk.x - 40, wk.y - 41); g.step(2, I({ r: 1, d: 1 })); g.step(6, I({ r: 1 })); out.dashKill = !!wk.dead; } else out.dashKill = 'n/a';
  // 14 dash breaks cracked wall
  g.load('5-1'); L = g.lv; const xw = g.tile('x')[0]; g.tp((xw[0] - 3) * T, (xw[1]) * T - 20); g.step(3, I({ r: 1 })); g.step(3, I({ r: 1, d: 1 })); g.step(12, I({ r: 1 })); out.dwall = L.w.g[xw[1] * L.w.W + xw[0]] === 46;
  return out;
});
console.log(JSON.stringify(R, null, 1)); await b.close();
