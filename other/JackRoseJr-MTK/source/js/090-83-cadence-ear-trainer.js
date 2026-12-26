// Produced by Jack Orville Rose Jr
/* ================= 83 CADENCE EAR TRAINER ================= */
lazyTool('cadear',()=>{
const CA=[['perfect','Perfect (V → I)','The dominant resolves home: the strongest, most final ending.'],['plagal','Plagal (IV → I)','The “amen” ending: softer than perfect, a warm settling.'],['half','Half (ends on V)','The phrase stops on V, like a comma or a question waiting for an answer.'],['deceptive','Deceptive (V → vi)','V sets up home, then lands on vi instead: a surprise that keeps the music going.']];
const ca={q:null,answered:false,score:0,total:0,streak:0};
function caNew(){const minor=+$('#caLevel').value&&Math.random()<.5,key=Math.floor(Math.random()*12),ty=CA[Math.floor(Math.random()*4)][0],pre=[[0,3],[0,5],[0,1],[0,3,1]][Math.floor(Math.random()*4)];
 const end=ty==='perfect'?[4,0]:ty==='plagal'?[3,0]:ty==='half'?[[0,4],[1,4],[3,4]][Math.floor(Math.random()*3)]:[4,5];ca.q={key,minor,ty,degs:pre.concat(end)};ca.answered=false;
 $('#caAns').innerHTML=CA.map(([k,l])=>`<button class="btn" data-v="${k}">${l}</button>`).join('');$('#caMsg').textContent='How does the phrase end?';$('#caTip').textContent='';$('#caChips').innerHTML='';$('#caReplay').disabled=false;caPlay();}
function caChords(){const q=ca.q,dia=diatonic(q.key,q.minor?'minor':'major',3);return q.degs.map(d=>{const c=dia[d];if(q.minor&&d===4){const r=c.midis[0];return{midis:[r,r+4,r+7],sym:SHARPN[mod12(r)],rn:'V'};}return c;});}
function caPlay(){if(!ca.q)return;A.init();const t=A.ctx.currentTime+.05,ch=caChords(),inst=$('#caInst').value||'piano';ch.forEach((c,i)=>{const last=i===ch.length-1;playChord(c.midis,t+i*1.1,{dur:last?2:1,style:'block',inst,bass:c.midis[0]});voice(c.midis[(i+1)%3]+12,{when:t+i*1.1,dur:last?2:1,vel:.4,inst});});}
$('#caAns').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!ca.q||ca.answered)return;ca.answered=true;ca.total++;const ok=b.dataset.v===ca.q.ty;stat('cadear',ok);
 if(ok){ca.score++;ca.streak++;b.classList.add('good');}else{ca.streak=0;b.classList.add('bad');[...$('#caAns').children].forEach(x=>{if(x.dataset.v===ca.q.ty)x.classList.add('good');});}
 const C=CA.find(x=>x[0]===ca.q.ty),ch=caChords();$('#caMsg').textContent=`${ok?'✓':'✗'} ${C[1]} in ${pretty((ca.q.minor?MIN_KEYS:MAJ_KEYS)[ca.q.key])} ${ca.q.minor?'minor':'major'}`;$('#caTip').textContent=C[2];$('#caChips').innerHTML=ch.map(c=>`<div class="chip"><b>${c.sym}</b><span>${c.rn}</span></div>`).join('');$('#caScore').textContent=ca.score+'/'+ca.total;$('#caStreak').textContent=ca.streak;});
$('#caNew').onclick=caNew;$('#caReplay').onclick=caPlay;if(!INSTR[$('#caInst').value])$('#caInst').value='piano';
hooks.cadear={toggle:()=>ca.q&&!ca.answered?caPlay():caNew()};
});

