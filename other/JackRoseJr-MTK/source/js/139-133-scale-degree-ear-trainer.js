// Produced by Jack Orville Rose Jr
/* ================= 133 SCALE-DEGREE EAR TRAINER ================= */
lazyTool('degree',()=>{
const SET=[[0,4,7],[0,2,4,5,7,9,11],[0,2,3,5,7,8,10],[0,1,2,3,4,5,6,7,8,9,10,11]];const NUM=['1','♭2','2','♭3','3','4','♯4','5','♭6','6','♭7','7'],SOL=['do','ra','re','me','mi','fa','fi','sol','le','la','te','ti'];
const sd={q:null,answered:false,score:0,total:0,streak:0};
function buttons(){const lv=+$('#sdLevel').value,L=$('#sdNames').value==='solf'?SOL:NUM;$('#sdAns').innerHTML=SET[lv].map(s=>`<button class="btn" data-s="${s}">${L[s]}</button>`).join('');}
function cadence(t){const q=sd.q,minor=+$('#sdLevel').value===2,r=48+q.key;const ch=minor?[[0,3,7],[5,8,12],[7,11,14],[0,3,7]]:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]];ch.forEach((c,i)=>{voice(r-12+c[0],{when:t+i*.6,dur:.55,vel:.5,inst:'bass'});c.forEach(x=>voice(r+12+x,{when:t+i*.6,dur:.55,vel:.35}));});return t+2.6;}
function playNote(t){voice(sd.q.m,{when:t,dur:1.2,vel:.65});}
$('#sdNew').onclick=()=>{const lv=+$('#sdLevel').value,s=SET[lv][Math.floor(Math.random()*SET[lv].length)],key=Math.floor(Math.random()*12);let m=60+key+s;while(m>74)m-=12;sd.q={key,s,m};sd.answered=false;buttons();['#sdKeyBtn','#sdNote','#sdRes'].forEach(id=>$(id).disabled=false);$('#sdMsg').textContent='Which scale degree?';A.init();playNote(cadence(A.ctx.currentTime+.05));};
$('#sdKeyBtn').onclick=()=>{if(!sd.q)return;A.init();cadence(A.ctx.currentTime+.05);};$('#sdNote').onclick=()=>{if(!sd.q)return;A.init();playNote(A.ctx.currentTime+.02);};
$('#sdRes').onclick=()=>{if(!sd.q)return;A.init();const q=sd.q,minor=+$('#sdLevel').value===2,sc=minor?NATMIN:MAJOR,tonic=q.m-q.s;let path=[];const idx=sc.indexOf(q.s);if(idx<0){path=[q.m,q.m+(q.s===6||q.s===8||q.s===10?1:-1)];const nx=path[1]-tonic;const j=sc.indexOf(mod12(nx));if(j>=0)for(let k=j;k>=0&&j<=3;k--)path.push(tonic+sc[k]);if(j>3)for(let k=j+1;k<=7;k++)path.push(tonic+(k===7?12:sc[k]));}else if(idx<=3)for(let k=idx;k>=0;k--)path.push(tonic+sc[k]);else for(let k=idx;k<=7;k++)path.push(tonic+(k===7?12:sc[k]));const t=A.ctx.currentTime+.05;[...new Set(path)].forEach((m,i)=>voice(m,{when:t+i*.35,dur:.33,vel:.55}));};
$('#sdAns').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b||!sd.q||sd.answered)return;sd.answered=true;sd.total++;const ok=+b.dataset.s===sd.q.s;stat('degree',ok);if(ok){sd.score++;sd.streak++;b.classList.add('good');}else{sd.streak=0;b.classList.add('bad');[...$('#sdAns').children].forEach(x=>{if(+x.dataset.s===sd.q.s)x.classList.add('good');});}
 $('#sdMsg').textContent=`${ok?'✓':'✗'} It was ${NUM[sd.q.s]} (${SOL[sd.q.s]}): ${noteName(sd.q.m)} in ${pretty((+$('#sdLevel').value===2?MIN_KEYS:MAJ_KEYS)[sd.q.key])} ${+$('#sdLevel').value===2?'minor':'major'}.`;$('#sdScore').textContent=sd.score+'/'+sd.total;$('#sdStreak').textContent=sd.streak;$('#sdRes').click();});
['#sdLevel','#sdNames'].forEach(id=>$(id).addEventListener('change',buttons));buttons();
hooks.degree={toggle:()=>sd.q&&!sd.answered?$('#sdNote').click():$('#sdNew').click()};
});

