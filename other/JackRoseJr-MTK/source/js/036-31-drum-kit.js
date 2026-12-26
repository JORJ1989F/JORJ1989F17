// Produced by Jack Orville Rose Jr
/* ================= 31 DRUM KIT ================= */
lazyTool('kit',()=>{
const KIT=[['crash','Crash','W',150,82,66,'cym'],['ride','Ride','E',680,92,72,'cym'],['cowbell','Cowbell','R',560,40,0,'bell'],['hat','Hi-hat','A',70,215,52,'cym'],['tomHi','High tom','D',315,135,48,'drum'],['tom','Mid tom','F',470,135,50,'drum'],['tomFl','Floor tom','G',650,280,66,'drum'],['snare','Snare','S',205,270,56,'drum'],['kick','Kick','Space',405,300,86,'kick']];
const KIT_X=[['ohat','Open hi-hat','Q'],['clap','Clap','C'],['rim','Rim click','X']];
const KIT_KEYS={w:'crash',e:'ride',r:'cowbell',a:'hat',d:'tomHi',f:'tom',g:'tomFl',s:'snare',' ':'kick',b:'kick',q:'ohat',c:'clap',x:'rim'};
const KIT2DM={kick:'kick',snare:'snare',rim:'snare',clap:'clap',hat:'hat',ohat:'ohat',tomHi:'tom',tom:'tom',tomFl:'tom'};
const kit={rec:null,timers:[]};
(function kitDraw(){let s='<defs><radialGradient id="kcym"><stop offset="0" stop-color="#e8c060"/><stop offset=".7" stop-color="#b8862a"/><stop offset="1" stop-color="#7a5612"/></radialGradient><radialGradient id="kdrum"><stop offset="0" stop-color="#efe9dc"/><stop offset="1" stop-color="#bdb4a2"/></radialGradient></defs>';
 s+='<rect x="0" y="0" width="820" height="400" fill="#141414"/>';
 KIT.forEach(([id,name,key,x,y,r,kind])=>{s+=`<g class="pc" data-d="${id}">`;
  if(kind==='bell')s+=`<rect class="face" x="${x-34}" y="${y-22}" width="68" height="44" fill="#8a8a8a" stroke="#555" stroke-width="3"/>`;
  else if(kind==='kick')s+=`<circle class="face" cx="${x}" cy="${y}" r="${r}" fill="#26324a" stroke="#c9c9c9" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#1b2335"/>`;
  else if(kind==='cym')s+=`<circle class="face" cx="${x}" cy="${y}" r="${r}" fill="url(#kcym)" stroke="#5a3f0c" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r*.16}" fill="#6a4a10"/>`;
  else s+=`<circle cx="${x}" cy="${y}" r="${r+6}" fill="#7a1e1e"/><circle class="face" cx="${x}" cy="${y}" r="${r}" fill="url(#kdrum)" stroke="#9a9a9a" stroke-width="3"/>`;
  const dark=kind==='drum'?'#222':'#fff',dy=kind==='cym'?r*.42:10;
  s+=`<text x="${x}" y="${y-dy}" font-size="14" fill="${dark}">${name}</text><text x="${x}" y="${y+dy}" font-size="13" fill="${dark}" opacity=".8">${key}</text></g>`;});
 $('#kitSvg').innerHTML=s;
 $('#kitX').innerHTML=KIT_X.map(([id,n,k])=>`<button class="btn" data-d="${id}">${n} <span class="muted mono">${k}</span></button>`).join('');})();
function kitHit(id,vel=.85){A.init();const vg=A.ctx.createGain();vg.gain.value=vel;vg.connect(A.master);A.route=vg;try{DRUMS[id](A.ctx.currentTime);}finally{A.route=null;}setTimeout(()=>{try{vg.disconnect();}catch(e){}},4500);$('#kitVel').textContent=`Last hit: ${Math.round(vel*100)}%`;const el_=document.querySelector(`#t-kit [data-d="${id}"]`);if(el_){el_.classList.add('hit');setTimeout(()=>el_.classList.remove('hit'),110);}
 const r=kit.rec;if(r&&KIT2DM[id]){const t=A.ctx.currentTime,pos=(t-r.Y)/r.step;if(pos>-.5&&pos<15.5){const col=Math.round(pos);if(col>=0&&col<16)r.pat[KIT2DM[id]][col]=true;}}}
$('#kitSvg').addEventListener('pointerdown',e=>{const g=e.target.closest('.pc');if(!g)return;e.preventDefault();const f=g.querySelector('.face').getBoundingClientRect(),R=Math.min(f.width,f.height)/2,d=Math.hypot(e.clientX-(f.left+f.width/2),e.clientY-(f.top+f.height/2))/R;kitHit(g.dataset.d,Math.max(.3,1-.65*Math.min(1,d)));});
$('#kitX').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-d]');if(!b)return;e.preventDefault();kitHit(b.dataset.d);});
document.addEventListener('keydown',e=>{if(current!=='kit'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const id=KIT_KEYS[e.key.toLowerCase()];if(id){e.preventDefault();kitHit(id);}},true);
function kitStop(){kit.timers.forEach(clearTimeout);kit.timers=[];kit.rec=null;$('#kitRec').classList.remove('on');$('#kitRec').textContent='● Record 1 bar to Drum Machine';}
$('#kitRec').onclick=()=>{if(kit.rec||kit.timers.length){kitStop();$('#kitMsg').textContent='Recording cancelled.';return;}
 A.init();const beat=60/dm.bpm,step=beat/4,T=A.ctx.currentTime+.2,Y=T+4*beat;for(let i=0;i<8;i++)toneHit(T+i*beat,i%4===0?1900:1400,i%4===0?1900:1400,.03,i<4?.3:.16,'square');
 const base=$('#kitRecMode').value==='add'?JSON.parse(JSON.stringify(dm.pat)):toPat({});
 $('#kitRec').classList.add('on');$('#kitRec').textContent='■ Cancel';const at=(sec,fn)=>kit.timers.push(setTimeout(fn,Math.max(0,(sec-A.ctx.currentTime)*1000)));
 at(T,()=>{$('#kitMsg').textContent='Count-in: 1 · 2 · 3 · 4';kit.rec={Y,step,pat:base};});
 at(Y,()=>{$('#kitMsg').textContent='Recording… play one bar';});
 at(Y+16*step,()=>{const r=kit.rec;kitStop();if(!r)return;dm.pat=r.pat;dmRender();store.set('drums',dm.pat);$('#kitMsg').textContent='Done. Your bar is now in the Drum Machine.';toast('Recorded into the Drum Machine');});};
stoppers.push(kitStop);
const kitClock=new Clock(()=>60/dm.bpm,(s,t)=>toneHit(t,s%4===0?1900:1400,s%4===0?1900:1400,.03,s%4===0?.26:.15,'square'));
$('#kitMet').onchange=()=>{$('#kitMet').checked?kitClock.start():kitClock.stop();};
hooks.kit={hide(){kitStop();kitClock.stop();$('#kitMet').checked=false;},midi(m,v,on){if(on)kitHit(midiDrum(m),.3+.7*v);}};
});

