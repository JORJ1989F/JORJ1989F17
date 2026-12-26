// Produced by Jack Orville Rose Jr
/* ================= audio engine ================= */
const A={ctx:null,master:null,noise:null,vol:.8,
 init(){
  if(this.ctx){if(this.ctx.state==='suspended'&&!(window.OfflineAudioContext&&this.ctx instanceof OfflineAudioContext))this.ctx.resume();return this.ctx;}
  const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();
  const comp=this.ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
  this.master=this.ctx.createGain();this.master.gain.value=this.vol;this.master.connect(comp);comp.connect(this.ctx.destination);
  const len=this.ctx.sampleRate;const b=this.ctx.createBuffer(1,len,len);const d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.noise=b;
  return this.ctx;}
};
const INSTR={
 piano:{name:'Piano',waves:[{type:'triangle',gain:1},{type:'sine',mult:2,gain:.3},{type:'sine',mult:3,gain:.08}],cut:6,env:{a:.004,d:1.6,s:.08,r:.35},peak:.42},
 epiano:{name:'Electric piano',waves:[{type:'sine',gain:1},{type:'sine',mult:4,gain:.18}],cut:10,env:{a:.004,d:1.2,s:.15,r:.4},peak:.45},
 organ:{name:'Organ',waves:[{type:'sine',gain:1},{type:'sine',mult:2,gain:.5},{type:'sine',mult:4,gain:.25},{type:'sine',mult:.5,gain:.3}],cut:12,env:{a:.01,d:.1,s:.85,r:.08},peak:.22},
 synth:{name:'Saw synth',waves:[{type:'sawtooth',gain:.6,det:-7},{type:'sawtooth',gain:.6,det:7}],cut:4,q:2,env:{a:.015,d:.35,s:.55,r:.25},peak:.26},
 pluck:{name:'Pluck',waves:[{type:'square',gain:.6},{type:'triangle',mult:2,gain:.3}],cut:3,env:{a:.002,d:.35,s:0,r:.15},peak:.35},
 pad:{name:'Soft pad',waves:[{type:'sawtooth',gain:.35,det:-10},{type:'triangle',gain:.6,det:10}],cut:2.5,env:{a:.35,d:.6,s:.75,r:.9},peak:.3},
 bell:{name:'Bell',waves:[{type:'sine',gain:1},{type:'sine',mult:2.76,gain:.35},{type:'sine',mult:5.4,gain:.12}],cut:20,env:{a:.002,d:2.2,s:0,r:1.2},peak:.33},
 bass:{name:'Bass guitar',waves:[{type:'sawtooth',gain:.45},{type:'sine',gain:.9}],cut:2.2,q:1.5,env:{a:.004,d:.6,s:.35,r:.12},peak:.5},
 kguitar:{name:'Plucked guitar',ks:{decay:.996,bright:.55,len:2.6}},
 kbass:{name:'Plucked bass',ks:{decay:.9975,bright:.3,len:2.2}},
 kharp:{name:'Harp',ks:{decay:.9985,bright:.8,len:3.2}},
 sub:{name:'Sub bass',waves:[{type:'sine',gain:1},{type:'triangle',gain:.3}],cut:6,env:{a:.01,d:.3,s:.8,r:.15},peak:.55}
};
/* waveforms: the four built-in shapes plus a catalog of custom ones (see more-sounds) */
const WAVEFORMS={sine:{name:'Sine'},triangle:{name:'Triangle'},sawtooth:{name:'Sawtooth'},square:{name:'Square'}};
const NATIVE_W=new Set(['sine','triangle','sawtooth','square']);
const pwCache=new WeakMap();
function pwGet(ctx,id){let m=pwCache.get(ctx);if(!m){m={};pwCache.set(ctx,m);}if(m[id])return m[id];const W=WAVEFORMS[id],n=W.n||64,re=new Float32Array(n),im=new Float32Array(n);
 for(let k=1;k<n;k++){const v=W.fn(k);if(Array.isArray(v)){re[k]=v[0];im[k]=v[1];}else im[k]=v||0;}return m[id]=ctx.createPeriodicWave(re,im);}
function setWave(os,id){if(NATIVE_W.has(id))os.type=id;else if(WAVEFORMS[id]&&WAVEFORMS[id].fn)os.setPeriodicWave(pwGet(os.context,id));else os.type='sine';}
const waveOpts=()=>Object.entries(WAVEFORMS).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
function voice(m,o={}){
 const I0=INSTR[o.inst]||INSTR.piano;if(I0.fn)return I0.fn(m,o);if(I0.ks||I0.smp)return voiceBuf(m,o,I0);
 const ctx=A.init();const I=I0;const t=Math.max(o.when??ctx.currentTime,ctx.currentTime);const f=o.freq||mtof(m);const e=I.env;const peak=I.peak*(o.vel??1);
 const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+e.a);g.gain.setTargetAtTime(Math.max(peak*e.s,.0001),t+e.a,e.d/3);
 const lp=ctx.createBiquadFilter();lp.type=I.ft||'lowpass';const fc=Math.min(16000,f*I.cut);lp.Q.value=I.q||.7;
 if(I.fenv){lp.frequency.setValueAtTime(Math.min(18000,Math.max(30,fc*I.fenv.amt)),t);lp.frequency.setTargetAtTime(fc,t+.001,I.fenv.dec/3);}else lp.frequency.value=fc;
 let post=g;const extra=[];
 if(I.trem){const tg=ctx.createGain();tg.gain.value=1-I.trem.depth/2;const lf=ctx.createOscillator();lf.frequency.value=I.trem.rate;const lg=ctx.createGain();lg.gain.value=I.trem.depth/2;lf.connect(lg);lg.connect(tg.gain);lf.start(t);extra.push(lf);g.connect(tg);post=tg;}
 lp.connect(g);post.connect(o.out||A.route||A.master);
 if(I.flfo){const lf=ctx.createOscillator();lf.frequency.value=I.flfo.rate;const lg=ctx.createGain();lg.gain.value=fc*I.flfo.amt;lf.connect(lg);lg.connect(lp.frequency);lf.start(t);extra.push(lf);}
 let vg=null;if(I.vib){const lf=ctx.createOscillator();lf.frequency.value=I.vib.rate;vg=ctx.createGain();vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(I.vib.depth,t+(I.vib.delay||0)+.25);lf.connect(vg);lf.start(t);extra.push(lf);}
 const oscs=I.waves.map(w=>{const os=ctx.createOscillator();setWave(os,w.type);const fw=f*(w.mult||1);
  if(I.penv){os.frequency.setValueAtTime(fw*Math.pow(2,I.penv.semi/12),t);os.frequency.setTargetAtTime(fw,t+.001,I.penv.dec/3);}else os.frequency.value=fw;
  os.detune.value=w.det||0;if(vg)vg.connect(os.detune);const og=ctx.createGain();og.gain.value=w.gain;os.connect(og);og.connect(lp);os.start(t);return os;});
 if(I.noise){const N=I.noise,ns=ctx.createBufferSource();ns.buffer=A.noise;ns.loop=true;const nf=ctx.createBiquadFilter();nf.type=N.type||'bandpass';nf.frequency.value=Math.min(16000,N.rel?f*N.freq:N.freq);nf.Q.value=N.q||1;
  const ng=ctx.createGain();ng.gain.setValueAtTime(N.gain,t);if(N.dec)ng.gain.setTargetAtTime(N.gain*(N.sus??0),t+.002,N.dec/3);ns.connect(nf);nf.connect(ng);ng.connect(g);ns.start(t,Math.random()*.5);extra.push(ns);}
 oscs[0].onended=()=>{try{g.disconnect();post.disconnect();}catch(err){}};
 let stopped=false;
 const h={stop(at){if(stopped)return;stopped=true;const s=Math.max(at??ctx.currentTime,t+.002);
  if(g.gain.cancelAndHoldAtTime)g.gain.cancelAndHoldAtTime(s);else{g.gain.cancelScheduledValues(s);g.gain.setValueAtTime(Math.max(g.gain.value,.0001),s);}
  g.gain.setTargetAtTime(0,s,e.r/4);const end=s+e.r*1.5+.05;oscs.forEach(os=>os.stop(end));extra.forEach(x=>{try{x.stop(end);}catch(err){}});}};
 if(o.dur!=null)h.stop(t+o.dur);
 return h;
}
function noiseHit(t,{type='highpass',freq=7000,q=.7,vol=.4,dec=.05}){const c=A.ctx;const s=c.createBufferSource();s.buffer=A.noise;const f=c.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);s.connect(f);f.connect(g);g.connect(A.route||A.master);s.start(t,Math.random()*.5);s.stop(t+dec+.02);}
function toneHit(t,f0,f1,dec,vol,type='sine'){const c=A.ctx;const o=c.createOscillator();o.type=type;const g=c.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dec*.6);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);o.connect(g);g.connect(A.route||A.master);o.start(t);o.stop(t+dec+.02);}
const DRUMS={
 kick:t=>toneHit(t,150,42,.45,1),
 snare:t=>{noiseHit(t,{type:'highpass',freq:1200,vol:.6,dec:.18});toneHit(t,220,160,.1,.35,'triangle');},
 clap:t=>{[0,.011,.022].forEach(d=>noiseHit(t+d,{type:'bandpass',freq:1500,q:1.2,vol:.7,dec:.03}));noiseHit(t+.03,{type:'bandpass',freq:1400,q:1,vol:.5,dec:.16});},
 hat:t=>noiseHit(t,{type:'highpass',freq:7500,vol:.32,dec:.045}),
 ohat:t=>noiseHit(t,{type:'highpass',freq:7000,vol:.3,dec:.32}),
 tom:t=>toneHit(t,210,95,.32,.7)
};

/* step clock with look-ahead scheduling */
class Clock{
 constructor(stepDur,onStep){this.stepDur=stepDur;this.onStep=onStep;this.running=false;this.q=[];Clock.all.push(this);}
 start(){if(this.running)return;A.init();this.running=true;this.step=0;this.q=[];this.next=A.ctx.currentTime+.08;this.timer=setInterval(()=>this.tick(),25);this.tick();
  const loop=()=>{if(!this.running)return;const ct=A.ctx.currentTime;while(this.q.length&&this.q[0].t<=ct){const x=this.q.shift();this.onVisual&&this.onVisual(x.s);}requestAnimationFrame(loop);};requestAnimationFrame(loop);
  this.onStart&&this.onStart();}
 stop(){if(!this.running)return;this.running=false;clearInterval(this.timer);this.q=[];this.onStop&&this.onStop();}
 restart(){if(this.running){this.stop();this.start();}}
 tick(){if(!this.running)return;const ct=A.ctx.currentTime;if(this.next<ct-.2)this.next=ct+.05;while(this.running&&this.next<ct+.12){const s=this.step;this.onStep(s,this.next);this.q.push({s,t:this.next});this.next+=this.stepDur(s);this.step++;}}
}
Clock.all=[];
function bindPlay(clock,btn,label){const prev=clock.onStop;clock.onStart=()=>{btn.textContent='■ Stop';btn.classList.add('on');};clock.onStop=()=>{btn.textContent=label;btn.classList.remove('on');prev&&prev();};btn.onclick=()=>clock.running?clock.stop():clock.start();return()=>btn.click();}

/* on-screen keyboard */
function makeKeyboard(host,lo,hi,opts={}){
 host.innerHTML='';const box=el('div','kb');host.append(box);const keys={};let whites=0;
 for(let m=lo;m<=hi;m++)if(!isBlack(m))whites++;
 const ww=100/whites;let wi=0;
 for(let m=lo;m<=hi;m++){const k=el('div',isBlack(m)?'b':'w');k.dataset.midi=m;if(isBlack(m)){k.style.left=(wi*ww-ww*.32)+'%';k.style.width=(ww*.64)+'%';}else wi++;k.append(el('span','lab'));keys[m]=k;box.append(k);}
 const active=new Map();
 const press=m=>{keys[m].classList.add('down');opts.onDown&&opts.onDown(m);};
 const release=m=>{keys[m].classList.remove('down');opts.onUp&&opts.onUp(m);};
 box.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-midi]');if(!k)return;e.preventDefault();try{box.setPointerCapture(e.pointerId);}catch(err){}const m=+k.dataset.midi;active.set(e.pointerId,m);press(m);});
 box.addEventListener('pointermove',e=>{if(!active.has(e.pointerId))return;const t=document.elementFromPoint(e.clientX,e.clientY);const k=t&&t.closest?t.closest('[data-midi]'):null;const m=k&&box.contains(k)?+k.dataset.midi:null;const old=active.get(e.pointerId);if(m!==old){if(old!=null)release(old);if(m!=null)press(m);active.set(e.pointerId,m);}});
 const end=e=>{if(!active.has(e.pointerId))return;const old=active.get(e.pointerId);if(old!=null)release(old);active.delete(e.pointerId);};
 box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
 const api={keys,
  setDown(m,on){keys[m]&&keys[m].classList.toggle('down',on);},
  highlight(list,roots=[]){for(const m in keys)keys[m].classList.remove('hl','rt');list.forEach(m=>keys[m]&&keys[m].classList.add('hl'));roots.forEach(m=>keys[m]&&keys[m].classList.add('rt'));},
  setLabels(fn){for(const m in keys)keys[m].firstChild.innerHTML=fn(+m)||'';}};
 api.setLabels(opts.label||(m=>mod12(m)===0?'C'+(m/12-1):''));
 return api;
}
function kbVoices(getInst){const held={};return{onDown:m=>{if(held[m])held[m].stop();held[m]=voice(m,{inst:getInst()});},onUp:m=>{if(held[m]){held[m].stop();delete held[m];}}};}

