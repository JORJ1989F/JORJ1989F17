// Produced by Jack Orville Rose Jr
/* ================= 32 KEY & CAPO FINDER ================= */
lazyTool('keyfind',()=>{
const kf={notes:[],held:{}};
const KF_EASY={major:[[0,'C'],[7,'G'],[2,'D'],[9,'A'],[4,'E']],minor:[[9,'Am'],[4,'Em'],[2,'Dm']]};
function kfOn(m){A.init();if(kf.held[m])kf.held[m].stop();kf.held[m]=voice(m,{inst:'piano'});kf.notes.push(m);kfRender();}
function kfOff(m){if(kf.held[m]){kf.held[m].stop();delete kf.held[m];}}
const kfKb=makeKeyboard($('#kfKb'),48,84,{onDown:kfOn,onUp:kfOff});
KBT.keyfind={on:m=>{kfKb.setDown(m,true);kfOn(m);},off:m=>{kfKb.setDown(m,false);kfOff(m);}};
const kfSem=mode=>mode==='major'?MAJOR:mode==='minor'?NATMIN:semisOf(mode);
const kfName=(k,mode)=>mode==='major'||mode==='minor'?pretty((mode==='major'?MAJ_KEYS:MIN_KEYS)[k])+' '+mode:pretty(MAJ_KEYS[k])+' '+SCALES[mode].name.toLowerCase();
function kfRender(){
 $('#kfNotes').innerHTML=kf.notes.length?kf.notes.map(m=>`<span>${SHARPN[mod12(m)]}</span>`).join(''):'<span class="muted" style="background:none;border:0">No notes yet. Play a few on the keys below.</span>';
 if(kf.notes.length<3){$('#kfChP').hidden=true;$('#kfList').innerHTML=kf.notes.length?'<p class="muted">Play a few more notes (5 or more gives a good answer).</p>':'';kfKb.highlight([]);return;}
 const cnt=new Array(12).fill(0);kf.notes.forEach(m=>cnt[mod12(m)]++);const tot=kf.notes.length,used=cnt.map((c,i)=>c?i:-1).filter(i=>i>=0);
 const first=mod12(kf.notes[0]),last=mod12(kf.notes[kf.notes.length-1]);const res=[];
 const MODES=['major','minor'].concat($('#kfModes').checked?['dorian','phrygian','lydian','mixolydian']:[]);
 for(let k=0;k<12;k++)for(const mode of MODES){const sc=kfSem(mode).map(s=>mod12(k+s));const inn=used.reduce((a,p)=>a+(sc.includes(p)?cnt[p]:0),0);
  let score=inn/tot+(cnt[k]?.04:0)+(last===k?.06:0)+(first===k?.02:0)-(mode==='major'||mode==='minor'?0:.012);res.push({k,mode,fit:inn/tot,score,out:used.filter(p=>!sc.includes(p))});}
 res.sort((a,b)=>b.score-a.score);const top=res.slice(0,6);
 $('#kfList').innerHTML=top.map((r,i)=>{const name=kfName(r.k,r.mode);
  const caps=[];for(let c=0;c<=7&&caps.length<2&&KF_EASY[r.mode];c++){const e=KF_EASY[r.mode].find(([p])=>p===mod12(r.k-c));if(e)caps.push(c?`capo ${c}, play ${e[1]} shapes`:`no capo, ${e[1]} shapes`);}
  return`<div class="kfrow${i?'':' top'}"><b>${name}</b><div class="kfbar" title="${Math.round(r.fit*100)}% of your notes fit"><i style="width:${Math.round(r.fit*100)}%"></i></div><div class="muted">${Math.round(r.fit*100)}% fit${r.out.length?` · outside: ${r.out.map(p=>SHARPN[p]).join(' ')}`:''}${KF_EASY[r.mode]?`<br>Guitar: ${caps.join(' or ')||'no easy capo shape'}`:''}</div><div class="acts" style="display:flex;gap:4px"><button class="btn sm" data-kp="${r.k},${r.mode}">▶ Scale</button><button class="btn sm" data-ko="${r.k},${r.mode}">Open in Scales</button></div></div>`;}).join('');
 const best=top[0],sc=kfSem(best.mode).map(s=>mod12(best.k+s));{const sem=kfSem(best.mode),R=['I','II','III','IV','V','VI','VII'];$('#kfChP').hidden=false;$('#kfChKey').textContent=kfName(best.k,best.mode);
  $('#kfChords').innerHTML=sem.map((_,i)=>{const ms=[0,2,4].map(j=>48+best.k+sem[(i+j)%7]+12*Math.floor((i+j)/7));const suf=chordSufAt(ms)??'';const low=/^(m(?!aj)|°|ø)/.test(suf);return`<button class="btn sm" data-kc="${ms.join(',')}"><b>${low?R[i].toLowerCase():R[i]}${suf==='°'?'°':''}</b> ${SHARPN[mod12(ms[0])]}${suf}</button>`;}).join('');}const hl=[],rt=[];for(let m=48;m<=84;m++){if(mod12(m)===best.k)rt.push(m);else if(sc.includes(mod12(m)))hl.push(m);}kfKb.highlight(hl,rt);}
$('#kfList').addEventListener('click',e=>{const p=e.target.closest('[data-kp]'),o=e.target.closest('[data-ko]');
 if(p){const[k,mode]=p.dataset.kp.split(',');A.init();const t=A.ctx.currentTime;[...kfSem(mode),12].forEach((s,i)=>voice(60+ +k+s,{when:t+i*.22,dur:.3,vel:.6}));}
 if(o){const[k,mode]=o.dataset.ko.split(',');const name=(mode==='minor'?MIN_KEYS:MAJ_KEYS)[+k];if([...$('#sRoot').options].some(x=>x.value===name))$('#sRoot').value=name;$('#sScale').value=mode==='major'?'ionian':mode==='minor'?'aeolian':mode;sRender();show('scales');}});
$('#kfModes').onchange=kfRender;
$('#kfChords').addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(!b)return;A.init();const ms=b.dataset.kc.split(',').map(Number);playChord(ms,A.ctx.currentTime,{dur:1.2,style:'strum',bass:ms[0]});kfKb.highlight(ms.slice(1),[ms[0]]);});
$('#kfUndo').onclick=()=>{kf.notes.pop();kfRender();};$('#kfClear').onclick=()=>{kf.notes=[];kfRender();};
$('#kfPlay').onclick=()=>{A.init();const t=A.ctx.currentTime;kf.notes.forEach((m,i)=>voice(m,{when:t+i*.3,dur:.35,vel:.6}));};
kfRender();
hooks.keyfind={hide:relKeys};
});

