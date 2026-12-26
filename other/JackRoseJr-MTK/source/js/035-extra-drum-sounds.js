// Produced by Jack Orville Rose Jr
/* ================= extra drum sounds ================= */
function metal(t,{dec=1,vol=.2,hp=6000,mult=1.6}){const c=A.ctx,g=c.createGain(),hpF=c.createBiquadFilter(),bp=c.createBiquadFilter();hpF.type='highpass';hpF.frequency.value=hp;bp.type='bandpass';bp.frequency.value=hp*1.3;bp.Q.value=.5;
 [205.3,304.4,369.6,522.7,540,800].forEach(f=>{const o=c.createOscillator();o.type='square';o.frequency.value=f*mult;o.connect(bp);o.start(t);o.stop(t+dec+.05);});
 bp.connect(hpF);hpF.connect(g);g.connect(A.route||A.master);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);}
Object.assign(DRUMS,{
 tomHi:t=>toneHit(t,290,165,.3,.7),tomFl:t=>toneHit(t,135,68,.55,.85),
 rim:t=>{toneHit(t,1750,1650,.025,.35,'square');noiseHit(t,{type:'bandpass',freq:3200,q:3,vol:.4,dec:.025});},
 ride:t=>{metal(t,{dec:1.4,vol:.1,hp:5200,mult:2.3});toneHit(t,3400,3300,.5,.035,'sine');},
 crash:t=>{metal(t,{dec:1.9,vol:.1,hp:4200,mult:1.7});noiseHit(t,{type:'highpass',freq:4800,vol:.32,dec:.95});},
 cowbell:t=>{const c=A.ctx,g=c.createGain(),bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=800;bp.Q.value=2;[587,845].forEach(f=>{const o=c.createOscillator();o.type='square';o.frequency.value=f;o.connect(bp);o.start(t);o.stop(t+.45);});bp.connect(g);g.connect(A.route||A.master);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);}});

