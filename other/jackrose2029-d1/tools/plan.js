// A* macro-action planner over the shared physics: proves each level is beatable (geometry only, enemies ignored).
const Phys = require('../src/physics.js'), { LEVELS } = require('../src/levels.js');
const T = 48, N = 6;
const ACTS = [];
for (const d of [1, 0, -1]) for (const a of ['J', 'H', 'h', 'N', 'D']) ACTS.push({ d, a });
function frames(act, hold) {   // per-frame inputs for one macro
  const out = []; for (let f = 0; f < N; f++) {
    const i = { l: act.d < 0 ? 1 : 0, r: act.d > 0 ? 1 : 0, jp: 0, j: 0, d: 0 };
    if (act.a === 'J') { i.jp = f === 0 ? 1 : 0; i.j = 1; } else if (act.a === 'H') { i.j = 1; } else if (act.a === 'h') { i.jp = f === 0 ? 1 : 0; i.j = f < 2 ? 1 : 0; } else if (act.a === 'D') { i.d = f === 0 ? 1 : 0; }
    out.push(i);
  } return out;
}
function clone(p) { const q = Object.assign({}, p); q.ev = []; return q; }
function plan(lv, maxNodes = 500000, target, from, wld) {
  const w = wld || Phys.makeWorld(lv.rows); let P0, G;
  if (!from) for (let y = 0; y < lv.H; y++) for (let x = 0; x < lv.W; x++) { const c = lv.rows[y][x]; if (c === 'P') P0 = [x, y]; if (c === 'G') G = [x, y]; }
  if (target) G = target;
  // blank non-terrain entity chars so physics sees them as air
  const p0 = from ? Object.assign(Phys.newPlayer(0, 0), from, { ev: [] }) : Phys.newPlayer(P0[0] * T + 11, P0[1] * T + 8);
  const gx = G[0] * T + 24, gy = G[1] * T + 24;
  const key = p => [Math.floor(p.x / 4), Math.floor(p.y / 4), Math.round(p.vx * 2), Math.round(p.vy), p.on ? 1 : 0, p.air, p.canDash ? 1 : 0, p.dashT, p.cut ? 1 : 0, p.coy > 0 ? 1 : 0].join(',');
  const heap = []; const push = n => { heap.push(n); let i = heap.length - 1; while (i > 0) { const j = (i - 1) >> 1; if (heap[j].f <= heap[i].f) break;[heap[j], heap[i]] = [heap[i], heap[j]]; i = j; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let a = 2 * i + 1, b = a + 1, m = i; if (a < heap.length && heap[a].f < heap[m].f) m = a; if (b < heap.length && heap[b].f < heap[m].f) m = b; if (m === i) break;[heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
  const seen = new Set([key(p0)]); push({ p: p0, g: 0, f: 0, par: null, act: null });
  let nodes = 0, best = 0;
  while (heap.length && nodes < maxNodes) {
    const n = pop(); nodes++;
    if (n.p.x > best) best = n.p.x;
    if (Math.abs(n.p.x + 13 - gx) < 34 && Math.abs(n.p.y + 20 - gy) < 38) {
      const acts = []; for (let q = n; q.par; q = q.par) acts.push(q.act); acts.reverse();
      const fr = []; for (const a of acts) fr.push(...frames(a)); return { ok: true, nodes, macros: acts.length, frames: fr };
    }
    for (const act of ACTS) {
      if (act.a === 'D' && !lv.abilities.dash) continue;
      const p = clone(n.p); let dead = false;
      for (const i of frames(act)) { Phys.step(w, p, i, lv.abilities); if (p.dead) { dead = true; break; } }
      if (dead) continue;
      if (p.x < 0 || p.x > lv.W * T) continue;
      const k = key(p); if (seen.has(k)) continue; seen.add(k);
      const h = Math.max(0, Math.hypot(gx - p.x, (gy - p.y) * .5)) / (4.2 * N);
      push({ p, g: n.g + 1, f: n.g + 1 + h * 1.2, par: n, act });
    }
  }
  return { ok: false, nodes, bestX: Math.round(best / T) };
}
module.exports = { plan };
function reachAll(lv) {   // every swatch and heart must be reachable too
  const out = []; for (let y = 0; y < lv.H; y++) for (let x = 0; x < lv.W; x++) { const c = lv.rows[y][x]; if (c === '*' || c === 'h') out.push([x, y, c]); }
  const bad = []; for (const [x, y, c] of out) { const r = plan(lv, 250000, [x, y]); if (!r.ok) bad.push(c + '@' + x + ',' + y); } return { n: out.length, bad };
}
module.exports.reachAll = reachAll;
if (require.main === module) {
  const only = process.argv[2]; const res = {};
  for (const lv of LEVELS) {
    if (only && lv.id !== only) continue;
    const t = Date.now(), r = plan(lv);
    console.log(lv.id, r.ok ? 'OK  ' : 'FAIL', 'nodes', r.nodes, r.ok ? 'frames ' + r.frames.length + ' (' + (r.frames.length / 60).toFixed(1) + 's)' : 'bestX tile ' + r.bestX + '/' + lv.W, (Date.now() - t) + 'ms');
    if (r.ok && process.env.COLL) { const q = reachAll(lv); console.log('   collectibles', q.n, 'unreachable', JSON.stringify(q.bad)); }
    if (r.ok) res[lv.id] = r.frames.map(i => (i.l ? 1 : 0) | (i.r ? 2 : 0) | (i.jp ? 4 : 0) | (i.j ? 8 : 0) | (i.d ? 16 : 0));
  }
  require('fs').writeFileSync('out_plans.json', JSON.stringify(res));
}
