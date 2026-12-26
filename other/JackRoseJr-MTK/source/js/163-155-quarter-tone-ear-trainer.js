// Produced by Jack Orville Rose Jr
/* ================= 155 QUARTER-TONE EAR TRAINER ================= */
lazyTool('quarter',()=>{
const MODES={dir:[[50,'Higher'],[-50,'Lower'],[0,'The same']],size:[[50,'Quarter tone (50¢)'],[100,'Half step (100¢)'],[150,'Three-quarter tone (150¢)']],third:[[300,'Minor 3rd (300¢)'],[350,'Neutral 3rd (350¢)'],[400,'Major 3rd (400¢)']],second:[[100,'Half step (100¢)'],[150,'Neutral 2nd (150¢)'],[200,'Whole step (200¢)']]};
const qt={q:null,answered:false,score:0,total:0};
function play(){const q=qt.q;A.init();const t=A.ctx.currentTime+.05,f=mtof(q.m),f2=f*Math.pow(2,q.c/1200),harm=$('#qtPlay').value==='harm',o=(fr,when,d)=>voice(q.m,{inst:'organ',freq:fr,when,dur:d,vel:.5});if(harm){o(f,t,1.6);o(f2,t,1.6);}else{o(f,t,.8);o(f2,t+.9,.9);}}
$('#qtNew').onclick=()=>{const mode=$('#qtMode').value,opts=MODES[mode],x=opts[Math.floor(Math.random()*opts.length)];const sgn=mode==='dir'?1:Math.random()<.5?1:-1;qt.q={m:55+Math.floor(Math.random()*12),c:x[0]*sgn,ans:x[0],mode};qt.answered=false;$('#qtAns').innerHTML=opts.map(([v,l])=>`<button class="btn" data-v="${v}">${l}</button>`).join('');$('#qtMsg').textContent=mode==='dir'?'Is the second note higher, lower or the same?':`The second note is ${sgn>0?'higher':'lower'}. How far?`;$('#qtAgain').disabled=false;play();};
$('#qtAgain').onclick=()=>{if(qt.q)play();};$('#qtPlay').onchange=()=>{if(qt.q)play();};
$('#qtAns').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!qt.q||qt.answered)return;qt.answered=true;qt.total++;const ok=+b.dataset.v===qt.q.ans;stat('quarter',ok);if(ok){qt.score++;b.classList.add('good');}else{b.classList.add('bad');$('#qtAns').querySelector(`[data-v="${qt.q.ans}"]`).classList.add('good');}$('#qtMsg').textContent=`${ok?'✓':'✗'} ${MODES[qt.q.mode].find(x=>x[0]===qt.q.ans)[1]}.`;$('#qtScore').textContent=qt.score+'/'+qt.total;});
hooks.quarter={toggle:()=>qt.q&&!qt.answered?play():$('#qtNew').click()};
});

