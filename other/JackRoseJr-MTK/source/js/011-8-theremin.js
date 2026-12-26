// Produced by Jack Orville Rose Jr
/* ================= 8 THEREMIN ================= */
{const w=$('#thWave').value;$('#thWave').innerHTML=waveOpts();$('#thWave').value=w;}
$('#thScale').innerHTML='<option value="off">Off (smooth)</option><option value="chrom">Chromatic</option><optgroup label="Scales">'+scaleOpts(k=>k!=='chromatic')+'</optgroup>';$('#thScale').value='npent';
lazyTool('theremin',()=>{
const pad=$('#thPad');const pctx=pad.getContext('2d');
const th={on:false,x:.5,y:.5,trail:[],raf:0,cur:null,nodes:null,down:false};
function thSize(){const r=pad.getBoundingClientRect();const dpr=window.devicePixelRatio||1;pad.width=Math.max(1,Math.round(r.width*dpr));pad.height=Math.max(1,Math.round(r.height*dpr));pctx.setTransform(dpr,0,0,dpr,0,0);}
function thMidi(fx){const lo=+$('#thRange').value;const m=lo+fx*24;const sc=$('#thScale').value;if(sc==='off')return m;if(sc==='chrom')return Math.round(m);
 const semis=semisOf(sc),key=+$('#thKey').value;let best=Math.round(m),bd=1e9;for(let k=Math.floor(m)-3;k<=Math.ceil(m)+3;k++){if(semis.includes(mod12(k-key))){const dd=Math.abs(k-m);if(dd<bd){bd=dd;best=k;}}}return best;}
function thStart(){
 const c=A.init(),t=c.currentTime;const n={};
 n.osc=c.createOscillator();setWave(n.osc,$('#thWave').value);n.filt=c.createBiquadFilter();n.filt.type='lowpass';n.filt.Q.value=4;n.gain=c.createGain();
 n.gain.gain.setValueAtTime(0,t);n.gain.gain.linearRampToValueAtTime(.35,t+.05);n.osc.connect(n.filt);n.filt.connect(n.gain);n.gain.connect(A.master);
 if($('#thDelay').checked){n.delay=c.createDelay(1);n.delay.delayTime.value=.32;n.fb=c.createGain();n.fb.gain.value=.38;n.wet=c.createGain();n.wet.gain.value=.3;n.gain.connect(n.delay);n.delay.connect(n.fb);n.fb.connect(n.delay);n.delay.connect(n.wet);n.wet.connect(A.master);}
 if($('#thVib').checked){n.lfo=c.createOscillator();n.lfo.frequency.value=+$('#thVibR').value;n.lfoG=c.createGain();n.lfoG.gain.value=$('#thVibD').value*.6;n.lfo.connect(n.lfoG);n.lfoG.connect(n.osc.detune);n.lfo.start(t);}
 n.osc.start(t);th.nodes=n;th.on=true;thUpdate(true);}
function thUpdate(now){if(!th.on)return;const c=A.ctx,n=th.nodes;const m=thMidi(th.x);const f=mtof(m);const tau=(+$('#thGlide').value)/100*.15+.004;
 if(now)n.osc.frequency.setValueAtTime(f,c.currentTime);else n.osc.frequency.setTargetAtTime(f,c.currentTime,tau);
 n.filt.frequency.setTargetAtTime(200*Math.pow(40,1-th.y),c.currentTime,.02);th.cur=m;
 const r=Math.round(m),cents=Math.round((m-r)*100);$('#thNote').textContent=`${noteName(r)}${$('#thScale').value==='off'&&cents?` ${cents>0?'+':''}${cents}¢`:''}  ·  ${f.toFixed(1)} Hz`;}
function thStop(){if(!th.on)return;const c=A.ctx,t=c.currentTime,n=th.nodes;n.gain.gain.cancelScheduledValues(t);n.gain.gain.setValueAtTime(n.gain.gain.value,t);n.gain.gain.linearRampToValueAtTime(0,t+.08);n.osc.stop(t+.1);if(n.lfo)n.lfo.stop(t+.1);
 setTimeout(()=>['filt','gain','delay','fb','wet','lfoG'].forEach(k=>{if(n[k]){try{n[k].disconnect();}catch(e){}}}),4000);th.on=false;th.nodes=null;th.down=false;}
function thPos(e){const r=pad.getBoundingClientRect();th.x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));th.y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));th.trail.push({x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()});}
pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId);}catch(err){}th.down=true;thPos(e);thStart();thRecEv('on');});
pad.addEventListener('pointermove',e=>{if(!th.down)return;thPos(e);thUpdate(false);thRecEv('mv');});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>pad.addEventListener(ev,()=>{if(th.down){thRecEv('off');thStop();}}));
function thDraw(){
 th.raf=requestAnimationFrame(thDraw);const w=pad.clientWidth,h=pad.clientHeight;const g=pctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1c1608');g.addColorStop(1,'#0a0a0a');pctx.fillStyle=g;pctx.fillRect(0,0,w,h);
 const lo=+$('#thRange').value,sc=$('#thScale').value,key=+$('#thKey').value;const semis=sc==='off'||sc==='chrom'?null:semisOf(sc);
 pctx.font='11px "JetBrains Mono",monospace';pctx.textAlign='center';
 for(let k=0;k<=24;k++){const m=lo+k,pc=mod12(m-key),x=k/24*w;if(semis&&!semis.includes(pc))continue;const root=sc==='off'?mod12(m)===0:pc===0;
  pctx.fillStyle=root?'rgba(63,208,201,.55)':sc==='off'?'rgba(255,255,255,.05)':'rgba(255,255,255,.14)';pctx.fillRect(Math.round(x),0,root?2:1,h);
  if(root||(sc!=='off'&&w/(semis?semis.length*2:24)>26)){pctx.fillStyle=root?'#3fd0c9':'#777';pctx.fillText(SHARPN[mod12(m)],Math.min(w-10,Math.max(10,x)),h-8);}}
 pctx.textAlign='left';pctx.fillStyle='#6b6b6b';pctx.fillText('brighter ↑',8,16);pctx.fillText('mellower ↓',8,h-24);
 const now=performance.now();th.trail=th.trail.filter(p=>now-p.t<1100);
 th.trail.forEach(p=>{const a=1-(now-p.t)/1100;pctx.fillStyle=`rgba(255,176,0,${(a*.5).toFixed(3)})`;pctx.fillRect(p.x-3,p.y-3,6,6);});
 if(th.on){const sx=(th.cur-lo)/24*w,sy=th.y*h;pctx.strokeStyle='#ffb000';pctx.lineWidth=2;pctx.strokeRect(sx-12,sy-12,24,24);pctx.beginPath();pctx.moveTo(sx,0);pctx.lineTo(sx,h);pctx.strokeStyle='rgba(255,176,0,.35)';pctx.lineWidth=1;pctx.stroke();}
 else if(!th.trail.length){pctx.fillStyle='#8a8a8a';pctx.textAlign='center';pctx.font='16px Archivo,system-ui,sans-serif';pctx.fillText('Press and drag here',w/2,h/2);}
}
window.addEventListener('resize',()=>{if(current==='theremin')thSize();});
['#thVibD','#thVibR'].forEach(id=>$(id).addEventListener('input',()=>{[th.nodes,thr.v].forEach(n=>{if(n&&n.lfo){n.lfo.frequency.value=+$('#thVibR').value;(n.lfoG||n.lg).gain.value=$('#thVibD').value*.6;}});}));
const thr={rec:false,t0:0,ev:[],len:0,loop:false,raf:0,i:0,start:0,v:null};
function thRecEv(type){if(thr.rec)thr.ev.push({t:performance.now()-thr.t0,type,x:th.x,y:th.y});}
function thLVoff(){const v=thr.v;if(!v)return;const t=A.ctx.currentTime;v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+.06);v.osc.stop(t+.08);if(v.lfo)v.lfo.stop(t+.08);thr.v=null;}
function thLV(type,x,y){const c=A.init(),t=c.currentTime;
 if(type==='on'){thLVoff();const v=thr.v={};v.osc=c.createOscillator();setWave(v.osc,$('#thWave').value);v.f=c.createBiquadFilter();v.f.type='lowpass';v.f.Q.value=4;v.g=c.createGain();v.g.gain.setValueAtTime(0,t);v.g.gain.linearRampToValueAtTime(.28,t+.05);v.osc.connect(v.f);v.f.connect(v.g);v.g.connect(A.master);
  if($('#thVib').checked){v.lfo=c.createOscillator();v.lfo.frequency.value=+$('#thVibR').value;v.lg=c.createGain();v.lg.gain.value=$('#thVibD').value*.6;v.lfo.connect(v.lg);v.lg.connect(v.osc.detune);v.lfo.start(t);}
  v.osc.frequency.setValueAtTime(mtof(thMidi(x)),t);v.osc.start(t);}
 const v=thr.v;if(!v)return;if(type==='off'){thLVoff();return;}
 if(type==='mv')v.osc.frequency.setTargetAtTime(mtof(thMidi(x)),t,(+$('#thGlide').value)/100*.15+.004);v.f.frequency.setTargetAtTime(200*Math.pow(40,1-y),t,.02);}
function thLoopTick(){if(!thr.loop)return;thr.raf=requestAnimationFrame(thLoopTick);const now=performance.now(),el=now-thr.start;
 while(thr.i<thr.ev.length&&thr.ev[thr.i].t<=el){const e=thr.ev[thr.i++];thLV(e.type,e.x,e.y);th.trail.push({x:e.x*pad.clientWidth,y:e.y*pad.clientHeight,t:now});}
 if(el>=thr.len){thLVoff();thr.start=now;thr.i=0;}}
function thLoopStop(){thr.loop=false;cancelAnimationFrame(thr.raf);thLVoff();$('#thLoop').textContent='▶ Loop';$('#thLoop').classList.remove('on');}
function thRecStop(){if(!thr.rec)return;thr.rec=false;if(th.down)thr.ev.push({t:performance.now()-thr.t0,type:'off',x:th.x,y:th.y});const end=performance.now()-thr.t0;$('#thRec').classList.remove('on');$('#thRec').textContent='● Record';
 if(thr.ev.length){const off=thr.ev[0].t;thr.ev.forEach(e=>e.t-=off);thr.len=Math.max(500,end-off);if(thr.ev[thr.ev.length-1].type!=='off')thr.ev.push({t:thr.len-5,type:'off',x:0,y:0});$('#thLoop').disabled=false;$('#thLoopInfo').textContent=`Loop ready: ${(thr.len/1000).toFixed(1)} seconds.`;}
 else $('#thLoopInfo').textContent='Nothing was played while recording.';}
$('#thRec').onclick=()=>{if(thr.rec){thRecStop();return;}thLoopStop();thr.rec=true;thr.ev=[];thr.t0=performance.now();if(th.on)thRecEv('on');$('#thRec').classList.add('on');$('#thRec').textContent='■ Stop recording';$('#thLoop').disabled=true;$('#thLoopInfo').textContent='Recording… play on the pad.';};
$('#thLoop').onclick=()=>{if(thr.loop){thLoopStop();return;}if(!thr.ev.length)return;A.init();thr.loop=true;thr.i=0;thr.start=performance.now();$('#thLoop').textContent='■ Stop loop';$('#thLoop').classList.add('on');thLoopTick();};
stoppers.push(thLoopStop,thRecStop);
stoppers.push(thStop);
hooks.theremin={show(){thSize();cancelAnimationFrame(th.raf);thDraw();},hide(){cancelAnimationFrame(th.raf);thStop();thLoopStop();thRecStop();}};
});

