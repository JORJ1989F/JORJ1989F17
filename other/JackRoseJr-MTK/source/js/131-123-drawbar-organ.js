// Produced by Jack Orville Rose Jr
/* ================= 123 DRAWBAR ORGAN ================= */
lazyTool('organ',()=>{
const DB=[['16′',.5,'#7a3a1a'],['5⅓′',1.5,'#7a3a1a'],['8′',1,'#ddd'],['4′',2,'#ddd'],['2⅔′',3,'#111'],['2′',4,'#ddd'],['1⅗′',5,'#111'],['1⅓′',6,'#111'],['1′',8,'#ddd']];
const PRE={'Jazz trio':'888000000','Full gospel':'888888888','Soft ballad':'008500000','Bright rock':'888800000','Bluesy':'888000008','Flute':'006000000','Reedy':'806808006','Theatre':'868868868'};
let reg=(store.get('organ','888000000')+'').split('').map(Number);if(reg.length!==9)reg=[8,8,8,0,0,0,0,0,0];
const og={held:{},bus:null,fast:false};
$('#ogPre').innerHTML='<option value="">Load a setting…</option>'+Object.entries(PRE).map(([k,v])=>`<option value="${v}">${k} (${v})</option>`).join('');
function bars(){$('#ogBars').innerHTML=DB.map(([l,,c],i)=>`<div class="ogbar"><input type="range" min="0" max="8" step="1" value="${reg[i]}" data-i="${i}" orient="vertical" aria-label="Drawbar ${l}"><span class="ogcap" style="background:${c};color:${c==='#ddd'?'#111':'#eee'}">${reg[i]}</span><span class="muted">${l}</span></div>`).join('');$('#ogReg').textContent='Registration '+reg.join('');}
function buildBus(){if(og.bus)return;A.init();const c=A.ctx,B={};B.in=c.createGain();B.in.gain.value=.5;B.sh=c.createWaveShaper();B.post=c.createGain();B.in.connect(B.sh);B.sh.connect(B.post);
 B.lo=c.createBiquadFilter();B.lo.type='lowpass';B.lo.frequency.value=800;B.hi=c.createBiquadFilter();B.hi.type='highpass';B.hi.frequency.value=800;B.post.connect(B.lo);B.post.connect(B.hi);
 const rot=(src,depth,dl)=>{const d=c.createDelay(.05),g=c.createGain(),pl=c.createStereoPanner(),l=c.createOscillator(),lg=c.createGain(),la=c.createGain(),lp=c.createGain();d.delayTime.value=.005;lg.gain.value=dl;l.connect(lg);lg.connect(d.delayTime);la.gain.value=depth;l.connect(la);la.connect(g.gain);g.gain.value=1-depth;lp.gain.value=.7;l.connect(lp);lp.connect(pl.pan);src.connect(d);d.connect(g);g.connect(pl);pl.connect(B.out);l.start();return l;};
 B.out=c.createGain();B.out.connect(A.master);B.byp=c.createGain();B.post.connect(B.byp);B.byp.connect(A.master);B.lfoH=rot(B.hi,.35,.0012);B.lfoL=rot(B.lo,.2,.0005);og.bus=B;drive();speed(true);route();}
function drive(){if(!og.bus)return;const k=1+(+$('#ogDrive').value)/100*12,cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cv[i]=Math.tanh(k*x)/Math.tanh(k);}og.bus.sh.curve=cv;og.bus.post.gain.value=1/Math.sqrt(k*.4+.6);}
function speed(now){if(!og.bus)return;const t=A.ctx.currentTime,[h,l]=og.fast?[6.8,5.9]:[.8,.67],ramp=now?.01:og.fast?.6:1.4;og.bus.lfoH.frequency.setTargetAtTime(h,t,ramp);og.bus.lfoL.frequency.setTargetAtTime(l,t,ramp*1.8);}
function route(){if(!og.bus)return;const on=$('#ogRotOn').checked,t=A.ctx.currentTime;og.bus.out.gain.setTargetAtTime(on?1:0,t,.05);og.bus.byp.gain.setTargetAtTime(on?0:1,t,.05);}
function noteOn(m){buildBus();if(og.held[m])noteOff(m,true);const c=A.ctx,t=c.currentTime,f=mtof(m),ng=c.createGain();ng.gain.value=1;ng.connect(og.bus.in);const parts=DB.map(([,r],i)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(reg[i]/8*.11,t+.005);o.connect(g);g.connect(ng);o.start(t);return{o,g};});
 if($('#ogPerc').checked&&!Object.keys(og.held).length){const o=c.createOscillator(),g=c.createGain();o.frequency.value=f*+$('#ogPercH').value;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(og.bus.in);o.start(t);o.stop(t+.5);}
 if($('#ogClick').checked){const s=c.createBufferSource();s.buffer=A.noise;const hp=c.createBiquadFilter();hp.type='bandpass';hp.frequency.value=3000;const g=c.createGain();g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.012);s.connect(hp);hp.connect(g);g.connect(og.bus.in);s.start(t,Math.random()*.5);s.stop(t+.02);}
 og.held[m]={ng,parts};}
function noteOff(m,fast){const h=og.held[m];if(!h)return;delete og.held[m];const t=A.ctx.currentTime;h.ng.gain.setTargetAtTime(0,t,fast?.005:.012);h.parts.forEach(p=>p.o.stop(t+.12));}
const kb=makeKeyboard($('#ogKb'),36,84,{onDown:noteOn,onUp:m=>noteOff(m)});
KBT.organ={on:m=>{kb.setDown(m,true);noteOn(m);},off:m=>{kb.setDown(m,false);noteOff(m);}};
$('#ogBars').addEventListener('input',e=>{const i=e.target.dataset.i;if(i==null)return;reg[+i]=+e.target.value;e.target.parentElement.querySelector('.ogcap').textContent=e.target.value;$('#ogReg').textContent='Registration '+reg.join('');store.set('organ',reg.join(''));const t=A.ctx?A.ctx.currentTime:0;Object.values(og.held).forEach(h=>h.parts[+i].g.gain.setTargetAtTime(reg[+i]/8*.11,t,.01));});
$('#ogPre').onchange=()=>{const v=$('#ogPre').value;if(!v)return;reg=v.split('').map(Number);store.set('organ',v);bars();$('#ogPre').value='';const t=A.ctx?A.ctx.currentTime:0;Object.values(og.held).forEach(h=>h.parts.forEach((p,i)=>p.g.gain.setTargetAtTime(reg[i]/8*.11,t,.01)));};
$('#ogRot').onclick=()=>{og.fast=!og.fast;$('#ogRot').textContent='Rotary: '+(og.fast?'fast':'slow');$('#ogRot').classList.toggle('on',og.fast);speed();};$('#ogRotOn').onchange=route;$('#ogDrive').addEventListener('input',drive);
bars();stoppers.push(()=>Object.keys(og.held).forEach(m=>noteOff(+m,true)));
hooks.organ={hide(){relKeys();Object.keys(og.held).forEach(m=>noteOff(+m));},toggle:()=>$('#ogRot').click(),midi(m,v,o){if(o)noteOn(m);else noteOff(m);}};
});

