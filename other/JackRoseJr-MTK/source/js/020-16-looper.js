// Produced by Jack Orville Rose Jr
/* ================= 16 LOOPER ================= */
const DM_IDS=DM_ROWS.map(r=>r[0]);
const lp={tr:store.get('loops',null),armed:-1,t0:0,open:{},held:{},raf:0,hist:[]};
if(!Array.isArray(lp.tr)||lp.tr.length!==4)lp.tr=[0,1,2,3].map(i=>({inst:['piano','synth','pluck','pad'][i],ev:[],mute:false,vol:.8}));
lp.tr.forEach(tr=>{if(!Array.isArray(tr.ev))tr.ev=[];if(!INSTR[tr.inst])tr.inst='piano';tr.vol=+tr.vol||.8;});
const lpBeats=()=>+$('#lpBars').value*4,lpBeat=()=>60/Math.max(50,Math.min(200,+$('#lpBpm').value||100));
const lpSave=()=>store.set('loops',lp.tr.map(tr=>({inst:tr.inst,mute:tr.mute,vol:tr.vol,ev:tr.ev.map(e=>{const{born,...r}=e;return r;})})));
function lpRaw(){const L=lpBeats();const b=(A.ctx.currentTime-lp.t0)/lpBeat();return((b%L)+L)%L;}
function lpNow(){const L=lpBeats(),q=+$('#lpQ').value;let b=lpRaw();if(q)b=(Math.round(b/q)*q)%L;return b;}
const lpRec=()=>lp.armed>=0&&lpClock.running;
function lpAdd(ev){lp.tr[lp.armed].ev.push(ev);lp.hist.push(lp.armed);lpStrip(lp.armed);lpSave();}
function lpOn(m){A.init();const tr=lp.tr[Math.max(0,lp.armed)];if(lp.held[m])lp.held[m].stop();lp.held[m]=voice(m,{inst:tr.inst,vel:tr.vol});if(lpRec())lp.open[m]={b:lpNow(),t:A.ctx.currentTime};}
function lpOff(m){if(lp.held[m]){lp.held[m].stop();delete lp.held[m];}const o=lp.open[m];delete lp.open[m];if(o&&lp.armed>=0)lpAdd({m,b:o.b,d:Math.max(.1,(A.ctx.currentTime-o.t)/lpBeat()),born:o.t});}
function lpDrum(id){A.init();DRUMS[id](A.ctx.currentTime);const p=$(`#lpPads [data-dr="${id}"]`);if(p){p.classList.add('down');setTimeout(()=>p.classList.remove('down'),110);}if(lpRec())lpAdd({dr:id,b:lpNow(),born:A.ctx.currentTime});}
function lpStrip(i){const L=lpBeats(),s=$('#lpS'+i);if(!s)return;let h='';for(let b=1;b<L;b++)h+=`<div class="bl" style="left:${b/L*100}%;${b%4?'opacity:.35':''}"></div>`;
 lp.tr[i].ev.forEach(ev=>{if(ev.b>=L)return;if(ev.dr)h+=`<div class="ev dr" style="left:${ev.b/L*100}%;top:${3+DM_IDS.indexOf(ev.dr)*6}px;height:5px"></div>`;
  else h+=`<div class="ev" style="left:${ev.b/L*100}%;top:${Math.max(2,Math.min(36,36-(ev.m-48)*1.3))}px;height:4px;width:${Math.max(.5,ev.d/L*100)}%"></div>`;});
 s.innerHTML=h+'<div class="ph"></div>';}
function lpRender(){
 $('#lpTracks').innerHTML=lp.tr.map((tr,i)=>`<div class="lptr${lp.armed===i?' armed':''}"><b>Track ${i+1}</b><button class="btn sm rec${lp.armed===i?' on':''}" data-act="arm" data-i="${i}">● Rec</button><button class="btn sm${tr.mute?' on':''}" data-act="mute" data-i="${i}">Mute</button><select data-f="inst" data-i="${i}" aria-label="Track ${i+1} sound">${instOpts().replace('value="'+tr.inst+'"','value="'+tr.inst+'" selected')}</select><input type="range" min="0" max="1" step="0.01" value="${tr.vol}" data-f="vol" data-i="${i}" aria-label="Track ${i+1} volume"><div class="lpstrip" id="lpS${i}"></div><button class="btn sm" data-act="dup" data-i="${i}" title="Copy this track to the next empty track">Duplicate</button><button class="btn sm" data-act="clr" data-i="${i}">Clear</button></div>`).join('');
 lp.tr.forEach((_,i)=>lpStrip(i));}
const lpClock=new Clock(()=>lpBeat()/4,(s,t)=>{const L=lpBeats()*4,pos=s%L;if(s===0)lp.t0=t;
 if($('#lpClick').checked&&pos%4===0)toneHit(t,pos===0?1800:1300,pos===0?1800:1300,.03,.12,'square');
 const b0=pos/4,b1=(pos+1)/4,bd=lpBeat();
 lp.tr.forEach(tr=>{if(tr.mute)return;tr.ev.forEach(ev=>{if(ev.b<b0||ev.b>=b1)return;const when=t+(ev.b-b0)*bd;if(ev.born&&Math.abs(when-ev.born)<.15)return;
  if(ev.dr)DRUMS[ev.dr](when);else voice(ev.m,{inst:tr.inst,when,dur:Math.max(.08,ev.d*bd),vel:tr.vol});});});});
lpClock.onStop=()=>{lp.open={};document.querySelectorAll('#lpTracks .ph').forEach(p=>{p.style.left='0';});};
const lpToggle=bindPlay(lpClock,$('#lpPlay'),'▶ Play loop');
$('#lpTracks').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const i=+b.dataset.i,a=b.dataset.act,tr=lp.tr[i];
 if(a==='arm'){lp.armed=lp.armed===i?-1:i;if(lp.armed>=0&&!lpClock.running)lpClock.start();}
 else if(a==='mute')tr.mute=!tr.mute;else if(a==='clr'){tr.ev=[];lp.hist=lp.hist.filter(x=>x!==i);}
 else if(a==='dup'){if(!tr.ev.length){toast('This track is empty');return;}const j=lp.tr.findIndex((x,k)=>k!==i&&!x.ev.length);if(j<0){toast('No empty track to copy to. Clear one first.');return;}lp.tr[j].ev=tr.ev.map(ev=>{const{born,...r}=ev;return{...r};});lp.tr[j].inst=tr.inst;lp.tr[j].vol=tr.vol;toast(`Copied to track ${j+1}`);}
 lpRender();lpSave();});
$('#lpTracks').addEventListener('change',e=>{const f=e.target.dataset.f,i=+e.target.dataset.i;if(f==='inst'){lp.tr[i].inst=e.target.value;lpSave();}});
$('#lpTracks').addEventListener('input',e=>{const f=e.target.dataset.f,i=+e.target.dataset.i;if(f==='vol'){lp.tr[i].vol=+e.target.value;lpSave();}});
$('#lpPads').innerHTML=DM_ROWS.map(([id,n],i)=>`<button class="btn" data-dr="${id}">${n}<br><span class="muted mono">${i+1}</span></button>`).join('');
$('#lpPads').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-dr]');if(!b)return;e.preventDefault();lpDrum(b.dataset.dr);});
document.addEventListener('keydown',e=>{if(current!=='looper'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;if(/^[1-6]$/.test(e.key)){e.preventDefault();lpDrum(DM_IDS[+e.key-1]);}});
const lpKb=makeKeyboard($('#lpKb'),48,72,{onDown:lpOn,onUp:lpOff});
KBT.looper={on:m=>{lpKb.setDown(m,true);lpOn(m);},off:m=>{lpKb.setDown(m,false);lpOff(m);}};
$('#lpBpm').addEventListener('change',()=>lpClock.restart());
$('#lpBars').addEventListener('change',()=>{lpClock.restart();lp.tr.forEach((_,i)=>lpStrip(i));});
$('#lpUndo').onclick=()=>{const i=lp.hist.pop();if(i==null||!lp.tr[i].ev.length){toast('Nothing to undo');return;}lp.tr[i].ev.pop();lpStrip(i);lpSave();};
$('#lpSnap').onclick=()=>{const q=+$('#lpQ').value||.25,L=lpBeats();let n=0;lp.tr.forEach(tr=>tr.ev.forEach(ev=>{const b=(Math.round(ev.b/q)*q)%L;if(b!==ev.b){ev.b=b;n++;}if(ev.d)ev.d=Math.max(q,Math.round(ev.d/q)*q);delete ev.born;}));lpRender();lpSave();toast(n?`Moved ${n} note${n>1?'s':''} onto the grid`:'Everything is already on the grid');};
$('#lpClearAll').onclick=()=>{lp.tr.forEach(tr=>{tr.ev=[];});lp.hist=[];lpRender();lpSave();};
function lpAnim(){lp.raf=requestAnimationFrame(lpAnim);if(!lpClock.running)return;const p=(lpRaw()/lpBeats()*100).toFixed(2)+'%';document.querySelectorAll('#lpTracks .ph').forEach(x=>{x.style.left=p;});}
lpRender();
hooks.looper={midi(m,v,on,ch){if(ch===9){if(on)lpDrum(midiDrum(m));return;}on?KBT.looper.on(m):KBT.looper.off(m);},toggle:lpToggle,show(){cancelAnimationFrame(lp.raf);lpAnim();},hide(){cancelAnimationFrame(lp.raf);relKeys();}};

