// Produced by Jack Orville Rose Jr
/* ================= 148 SOLFÈGE HAND SIGNS ================= */
lazyTool('handsigns',()=>{
const HS=[['do',0,'A closed fist, held at waist height.'],['re',2,'Flat hand, fingers together, slanting upwards.'],['mi',4,'Flat hand held level, palm facing down.'],['fa',5,'Fist with the thumb pointing down.'],['sol',7,'Flat hand held upright, palm facing you.'],['la',9,'Relaxed hand drooping down from the wrist.'],['ti',11,'Fist with the index finger pointing up and out.'],['do′',12,'A closed fist, held high, at head height.']];
fillKeys('#hsKey',0);const hs={q:null,answered:false,score:0,total:0};
function icon(i,big){const S=big?140:96,c='currentColor';let g='';const fist=`<rect x="-22" y="-18" width="44" height="36" fill="${c}"/><rect x="-22" y="-18" width="44" height="6" fill="var(--panel2)" opacity=".5"/>`,flat=`<rect x="-14" y="-14" width="28" height="28" fill="${c}"/><rect x="14" y="-12" width="30" height="24" fill="${c}"/>`;
 switch(i%7){case 0:g=fist+`<rect x="-26" y="-6" width="8" height="18" fill="${c}"/>`;break;case 1:g=`<g transform="rotate(-30)">${flat}</g>`;break;case 2:g=`<g transform="rotate(0)">${flat}<rect x="-14" y="10" width="58" height="4" fill="var(--panel2)" opacity=".4"/></g>`;break;case 3:g=fist+`<rect x="-6" y="18" width="10" height="22" fill="${c}"/>`;break;case 4:g=`<g transform="rotate(-90)">${flat}</g>`;break;case 5:g=`<g transform="rotate(45)">${flat}</g>`;break;case 6:g=fist+`<g transform="rotate(-40)"><rect x="-4" y="-50" width="10" height="36" fill="${c}"/></g>`;}
 return`<svg viewBox="-60 -60 120 120" width="${S}" height="${S}" class="hsicon">${g}</svg>`;}
function grid(){$('#hsGrid').innerHTML=HS.map(([n,s,d],i)=>`<button class="hscard" data-i="${i}" style="margin-top:${(7-i)*10}px">${icon(i)}<b>${n}</b><span>${d}</span></button>`).join('');}
const midi=i=>60+(+$('#hsKey').value)-(+$('#hsKey').value>6?12:0)+HS[i][1];
$('#hsGrid').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;A.init();voice(midi(+b.dataset.i),{dur:.7,vel:.55});});
$('#hsScale').onclick=()=>{A.init();const t=A.ctx.currentTime+.05;HS.forEach((x,i)=>{voice(midi(i),{when:t+i*.45,dur:.42,vel:.55});setTimeout(()=>{const c=$('#hsGrid').children[i];if(c){c.classList.add('on');setTimeout(()=>c.classList.remove('on'),400);}},i*450);});};
function quiz(){const mode=$('#hsMode').value,i=Math.floor(Math.random()*7);hs.q=i;hs.answered=false;if(mode==='name'){$('#hsQ').innerHTML=icon(i,true);$('#hsAns').innerHTML=HS.slice(0,7).map(([n],k)=>`<button class="btn" data-k="${k}">${n}</button>`).join('');$('#hsMsg').textContent='Which syllable is this sign?';}
 else{$('#hsQ').innerHTML='';$('#hsAns').innerHTML=HS.slice(0,7).map((x,k)=>`<button class="btn hsbtn" data-k="${k}">${icon(k)}</button>`).join('');$('#hsMsg').textContent='Listen to the key, then the note. Which sign?';A.init();const t=A.ctx.currentTime+.05,r=midi(0);[[0,4,7],[5,9,12],[7,11,14],[0,4,7]].forEach((c,k)=>c.forEach(x=>voice(r-12+x,{when:t+k*.5,dur:.45,vel:.35})));voice(midi(i),{when:t+2.3,dur:1,vel:.6});}}
$('#hsAns').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||hs.q==null||hs.answered)return;hs.answered=true;hs.total++;const ok=+b.dataset.k===hs.q;stat('handsigns',ok);if(ok){hs.score++;b.classList.add('good');}else{b.classList.add('bad');$('#hsAns').querySelector(`[data-k="${hs.q}"]`).classList.add('good');}$('#hsMsg').textContent=`${ok?'✓':'✗'} ${HS[hs.q][0]}: ${HS[hs.q][2]}`;$('#hsScore').textContent=hs.score+'/'+hs.total;A.init();voice(midi(hs.q),{dur:.7,vel:.55});});
$('#hsNext').onclick=quiz;$('#hsMode').onchange=()=>{const q=$('#hsMode').value!=='learn';$('#hsQuiz').hidden=!q;$('#hsGrid').hidden=q;if(q)quiz();};
grid();
hooks.handsigns={};
});

