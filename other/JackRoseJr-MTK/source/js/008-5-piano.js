// Produced by Jack Orville Rose Jr
/* ================= 5 PIANO ================= */
const KEYMAP={a:0,w:1,s:2,e:3,d:4,f:5,t:6,g:7,y:8,h:9,u:10,j:11,k:12,o:13,l:14,p:15,';':16,"'":17};
const pi={base:60,held:{},keyHeld:{},rec:false,recStart:null,events:[],open:{},timers:[],handles:[],sus:[],shift:false};
const piSusOn=()=>$('#pSus').checked||pi.shift;
function piSusRelease(){if(piSusOn())return;pi.sus.forEach(h=>h.stop());pi.sus=[];}
function piChord(){const ms=Object.keys(pi.held).map(Number);$('#pChord').textContent=ms.length>=2?(chordName(ms)||'?'):'–';}
function piOn(m){if(pi.held[m])return;pi.held[m]=voice(m,{inst:$('#pInst').value});pKb.setDown(m,true);$('#pNote').textContent=noteName(m);piChord();
 if(pi.rec){if(pi.recStart==null)pi.recStart=A.ctx.currentTime;pi.open[m]=A.ctx.currentTime-pi.recStart;}}
function piOff(m){const h=pi.held[m];if(h){if(piSusOn())pi.sus.push(h);else h.stop();delete pi.held[m];}pKb.setDown(m,false);piChord();
 if(pi.rec&&pi.open[m]!=null){pi.events.push({m,t0:pi.open[m],t1:A.ctx.currentTime-pi.recStart});delete pi.open[m];}}
const pKb=makeKeyboard($('#pKb'),48,84,{onDown:piOn,onUp:piOff});
function piLabels(){const inv={};for(const k in KEYMAP)inv[KEYMAP[k]]=k.toUpperCase();pKb.setLabels(m=>{const k=inv[m-pi.base];const c=mod12(m)===0?'C'+(m/12-1):'';return(k?`<b>${k}</b>`:'')+(c?`<br>${c}`:'');});$('#pOct').textContent='C'+(pi.base/12-1);}
const KBT={piano:{on:piOn,off:piOff}};
function keyRelease(k){const h=pi.keyHeld[k];if(h){h.T.off(h.m);delete pi.keyHeld[k];}}
function piOct(d){Object.keys(pi.keyHeld).forEach(keyRelease);pi.base=Math.max(36,Math.min(72,pi.base+d));piLabels();}
$('#pOctDn').onclick=()=>piOct(-12);$('#pOctUp').onclick=()=>piOct(12);
document.addEventListener('keydown',e=>{const T=KBT[current];if(!T||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toLowerCase();
 if(k==='z'||k==='x'){e.preventDefault();if(!e.repeat)piOct(k==='z'?-12:12);return;}
 if(k in KEYMAP){e.preventDefault();if(e.repeat||pi.keyHeld[k]!=null)return;const m=pi.base+KEYMAP[k];pi.keyHeld[k]={m,T};T.on(m);}});
document.addEventListener('keyup',e=>keyRelease(e.key.toLowerCase()));
function piReleaseAll(){Object.keys(pi.keyHeld).forEach(keyRelease);Object.keys(pi.held).forEach(m=>piOff(+m));pi.shift=false;pi.sus.forEach(h=>h.stop());pi.sus=[];}
document.addEventListener('keydown',e=>{if(e.key==='Shift'&&current==='piano')pi.shift=true;});
document.addEventListener('keyup',e=>{if(e.key==='Shift'){pi.shift=false;piSusRelease();}});
$('#pSus').addEventListener('change',piSusRelease);
window.addEventListener('blur',piReleaseAll);
function piInfo(){const n=pi.events.length;const len=n?Math.max(...pi.events.map(e=>e.t1)):0;$('#pInfo').textContent=pi.rec?'Recording… play some notes':n?`${n} notes, ${len.toFixed(1)} s`:'Nothing recorded yet';$('#pPlay').disabled=!n||pi.rec;$('#pClear').disabled=!n||pi.rec;}
$('#pRec').onclick=()=>{A.init();if(!pi.rec){piStopPlay();pi.rec=true;pi.events=[];pi.open={};pi.recStart=null;$('#pRec').classList.add('on');$('#pRec').textContent='■ Stop recording';}
 else{for(const m in pi.open)pi.events.push({m:+m,t0:pi.open[m],t1:A.ctx.currentTime-(pi.recStart??A.ctx.currentTime)});pi.open={};pi.rec=false;$('#pRec').classList.remove('on');$('#pRec').textContent='● Record';}piInfo();};
function piStopPlay(){pi.timers.forEach(clearTimeout);pi.timers=[];pi.handles.forEach(h=>h.stop());pi.handles=[];for(const m in pKb.keys)if(!pi.held[m])pKb.setDown(+m,false);$('#pPlay').textContent='▶ Play back';$('#pPlay').classList.remove('on');}
$('#pPlay').onclick=()=>{if(pi.timers.length){piStopPlay();return;}A.init();const base=A.ctx.currentTime+.1;let end=0;
 pi.events.forEach(ev=>{const d=Math.max(.05,ev.t1-ev.t0);pi.handles.push(voice(ev.m,{inst:$('#pInst').value,when:base+ev.t0,dur:d}));
  pi.timers.push(setTimeout(()=>pKb.setDown(ev.m,true),(ev.t0+.1)*1000),setTimeout(()=>pKb.setDown(ev.m,false),(ev.t0+d+.1)*1000));end=Math.max(end,ev.t1);});
 pi.timers.push(setTimeout(piStopPlay,(end+.4)*1000));$('#pPlay').textContent='■ Stop';$('#pPlay').classList.add('on');};
$('#pClear').onclick=()=>{piStopPlay();pi.events=[];piInfo();};
stoppers.push(piStopPlay,piReleaseAll);
piLabels();piInfo();
hooks.piano={hide:piReleaseAll};

