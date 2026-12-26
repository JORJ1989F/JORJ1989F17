// Produced by Jack Orville Rose Jr
/* ================= 134 SOUND IDENTIFICATION ================= */
lazyTool('timbre',()=>{
const DESC={piano:'Hammer-like attack that fades steadily.',epiano:'Soft bell-like attack with a round, mellow body.',organ:'Starts instantly and holds at full volume until released.',synth:'Bright and buzzy, rich in high harmonics.',pluck:'Short, snappy attack that dies away quickly.',pad:'Slow fade-in and a soft, washy sustain.',bell:'Clear attack with long, shimmering overtones.',bass:'Low and round, with a firm attack.',kguitar:'Plucked string: bright attack that mellows as it rings.',kbass:'Plucked low string with a woody thump.',kharp:'Bright plucked string that rings for a long time.',sub:'Very deep and pure, felt more than heard.',fmsyn:'Electric, metallic tone from frequency modulation.'};
const L0=['piano','organ','bell','pluck'],L1=['piano','epiano','organ','synth','pad','kharp'];
const ti={q:null,answered:false,score:0,total:0,streak:0};
const pool=()=>{const lv=+$('#tiLevel').value,all=Object.keys(INSTR);return(lv===0?L0:lv===1?L1:all).filter(k=>INSTR[k]);};
const low=k=>['bass','kbass','sub'].includes(k);
function phrase(k){A.init();const t=A.ctx.currentTime+.05,b=low(k)?36:60;[0,4,7,12].forEach((x,i)=>voice(b+x,{inst:k,when:t+i*.32,dur:.3,vel:.6}));[0,4,7].forEach(x=>voice(b+x,{inst:k,when:t+1.4,dur:1.2,vel:.5}));}
$('#tiLib').innerHTML=Object.entries(INSTR).map(([k,v])=>`<button class="btn sm" data-k="${k}">▶ ${esc(v.name)}</button>`).join('');
$('#tiLib').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)phrase(b.dataset.k);});
$('#tiNew').onclick=()=>{const P=pool();ti.q=P[Math.floor(Math.random()*P.length)];ti.answered=false;$('#tiAns').innerHTML=P.map(k=>`<button class="btn" data-k="${k}">${esc(INSTR[k].name)}</button>`).join('');$('#tiMsg').textContent='Which sound is this?';$('#tiTip').textContent='';$('#tiAgain').disabled=false;phrase(ti.q);};
$('#tiAgain').onclick=()=>{if(ti.q)phrase(ti.q);};
$('#tiAns').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!ti.q||ti.answered)return;ti.answered=true;ti.total++;const ok=b.dataset.k===ti.q;stat('timbre',ok);if(ok){ti.score++;ti.streak++;b.classList.add('good');}else{ti.streak=0;b.classList.add('bad');[...$('#tiAns').children].forEach(x=>{if(x.dataset.k===ti.q)x.classList.add('good');});}
 $('#tiMsg').textContent=`${ok?'✓':'✗'} ${INSTR[ti.q].name}`;$('#tiTip').textContent=DESC[ti.q]||'';$('#tiScore').textContent=ti.score+'/'+ti.total;$('#tiStreak').textContent=ti.streak;});
hooks.timbre={toggle:()=>ti.q&&!ti.answered?phrase(ti.q):$('#tiNew').click()};
});

