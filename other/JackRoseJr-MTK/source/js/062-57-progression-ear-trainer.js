// Produced by Jack Orville Rose Jr
/* ================= 57 PROGRESSION EAR TRAINER ================= */
lazyTool('progear',()=>{
const PE_POOL=[[0,3,4],[0,3,4,5],[0,1,2,3,4,5]];
const pe={q:null,ans:[null,null,null],score:0,total:0,streak:0,checked:false};
function peNew(){const pool=PE_POOL[+$('#peLevel').value].filter(d=>d!==0||true),prog=[0];for(let i=1;i<4;i++){let d;do{d=pool[Math.floor(Math.random()*pool.length)];}while(d===prog[i-1]||(i===1&&d===0));prog.push(d);}
 pe.q={prog,key:Math.floor(Math.random()*12)};pe.ans=[null,null,null];pe.checked=false;$('#peReplay').disabled=false;$('#peCheck').disabled=true;$('#peMsg').textContent='Pick the numeral for chords 2, 3 and 4.';peRender();pePlay();}
function pePlay(){if(!pe.q)return;A.init();const dia=diatonic(pe.q.key,'major',3),t=A.ctx.currentTime+.08;pe.q.prog.forEach((d,i)=>{const c=dia[d];playChord(c.midis,t+i*1.25,{dur:1.15,style:'block',inst:$('#peInst').value||'piano',bass:c.midis[0]});});
 pe.timers=(pe.timers||[]).concat([0,1,2,3].map(i=>setTimeout(()=>document.querySelectorAll('#peSlots .peslot').forEach((s,k)=>s.classList.toggle('on',k===i)),(.08+i*1.25)*1000)),[setTimeout(()=>document.querySelectorAll('#peSlots .on').forEach(s=>s.classList.remove('on')),5.2e3)]);}
function peRender(){if(!pe.q){$('#peSlots').innerHTML='';return;}const pool=PE_POOL[+$('#peLevel').value];
 $('#peSlots').innerHTML=[0,1,2,3].map(i=>{if(i===0)return`<div class="peslot"><div class="lbl">Chord 1</div><b>I</b></div>`;const a=pe.ans[i-1],right=pe.q.prog[i];
  return`<div class="peslot${pe.checked?(a===right?' good':' bad'):''}"><div class="lbl">Chord ${i+1}</div><b>${a!=null?RN[a]:'?'}</b>${pe.checked&&a!==right?`<span class="muted">was ${RN[right]}</span>`:''}<div class="peopts">${pool.map(d=>`<button class="btn sm${a===d?' on':''}" data-s="${i-1}" data-d="${d}"${pe.checked?' disabled':''}>${RN[d]}</button>`).join('')}</div></div>`;}).join('');}
$('#peSlots').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b||pe.checked)return;pe.ans[+b.dataset.s]=+b.dataset.d;peRender();$('#peCheck').disabled=pe.ans.some(x=>x==null);A.init();const dia=diatonic(pe.q.key,'major',3),c=dia[+b.dataset.d];playChord(c.midis,A.ctx.currentTime,{dur:.9,inst:$('#peInst').value||'piano',bass:c.midis[0]});});
$('#peCheck').onclick=()=>{if(!pe.q||pe.checked||pe.ans.some(x=>x==null))return;pe.checked=true;const right=pe.ans.filter((a,i)=>a===pe.q.prog[i+1]).length;statRec('progear',right,3,null);pe.total++;
 if(right===3){pe.score++;pe.streak++;}else pe.streak=0;$('#peMsg').textContent=right===3?`✓ All three right: ${pe.q.prog.map(d=>RN[d]).join(' – ')}`:`${right} of 3 right. It was ${pe.q.prog.map(d=>RN[d]).join(' – ')}.`;
 $('#peScore').textContent=pe.score+'/'+pe.total;$('#peStreak').textContent=pe.streak;$('#peCheck').disabled=true;peRender();};
$('#peNew').onclick=peNew;$('#peReplay').onclick=pePlay;$('#peLevel').onchange=()=>{pe.q=null;peRender();$('#peMsg').textContent='Press “New progression”.';};
if(!INSTR[$('#peInst').value])$('#peInst').value='piano';
hooks.progear={toggle:()=>pe.q&&!pe.checked?pePlay():peNew()};
});

