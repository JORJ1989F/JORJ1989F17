// Produced by Jack Orville Rose Jr
/* ================= 82 INVERSION EAR TRAINER ================= */
lazyTool('invear',()=>{
const IE_T=[['major',[0,4,7]],['minor',[0,3,7]],['dominant 7th',[0,4,7,10]],['major 7th',[0,4,7,11]],['minor 7th',[0,3,7,10]]],IE_N=['Root position','1st inversion','2nd inversion','3rd inversion'],IE_B=['the root','the 3rd','the 5th','the 7th'];
const ie={q:null,answered:false,score:0,total:0,streak:0};
const ieVoice=(r,iv,inv)=>{const v=iv.map(i=>r+i);for(let k=0;k<inv;k++)v.push(v.shift()+12);return v;};
function iePlay(ms){A.init();const t=A.ctx.currentTime+.05,st=$('#ieStyle').value;if(st!=='arp')ms.forEach(m=>voice(m,{when:t,dur:1.3,vel:.5}));if(st!=='block'){const t2=st==='both'?t+1.5:t;ms.forEach((m,i)=>voice(m,{when:t2+i*.32,dur:.9,vel:.5}));}}
function ieNew(){const lv=+$('#ieLevel').value,ty=IE_T[Math.floor(Math.random()*(lv?5:2))],n=ty[1].length,inv=Math.floor(Math.random()*n),r=50+Math.floor(Math.random()*10);ie.q={ty,inv,r,ms:ieVoice(r,ty[1],inv)};ie.answered=false;
 $('#ieAns').innerHTML=IE_N.slice(0,lv?4:3).map((l,i)=>`<button class="btn" data-v="${i}">${l}</button>`).join('');$('#ieMsg').textContent='Which inversion?';$('#ieTip').textContent='';$('#ieReplay').disabled=false;$('#ieRoot').disabled=true;iePlay(ie.q.ms);}
$('#ieAns').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!ie.q||ie.answered)return;ie.answered=true;ie.total++;const ok=+b.dataset.v===ie.q.inv;stat('invear',ok);
 if(ok){ie.score++;ie.streak++;b.classList.add('good');}else{ie.streak=0;b.classList.add('bad');[...$('#ieAns').children].forEach(x=>{if(+x.dataset.v===ie.q.inv)x.classList.add('good');});}
 const q=ie.q;$('#ieMsg').textContent=`${ok?'✓':'✗'} ${IE_N[q.inv]} of ${SHARPN[mod12(q.r)]} ${q.ty[0]}`;$('#ieTip').textContent=`Bottom to top: ${q.ms.map(noteName).join(' – ')}. The lowest note is ${IE_B[q.inv]}.`;$('#ieRoot').disabled=false;$('#ieScore').textContent=ie.score+'/'+ie.total;$('#ieStreak').textContent=ie.streak;});
$('#ieNew').onclick=ieNew;$('#ieReplay').onclick=()=>{if(ie.q)iePlay(ie.q.ms);};$('#ieRoot').onclick=()=>{if(ie.q)iePlay(ieVoice(ie.q.r,ie.q.ty[1],0));};
hooks.invear={toggle:()=>ie.q&&!ie.answered?iePlay(ie.q.ms):ieNew()};
});

