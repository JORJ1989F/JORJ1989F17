// Produced by Jack Orville Rose Jr
/* ================= 62 RHYTHM DICTATION ================= */
lazyTool('rdict',()=>{
const RX=[['q','ta','Quarter',1,[0]],['h','ta-a','Half',2,[0]],['e2','ti-ti','Two eighths',1,[0,.5]],['w','ta-a-a-a','Whole',4,[0]],['qr','rest','Quarter rest',1,[]],['dq','ta-i ti','Dotted quarter + eighth',2,[0,1.5]],['er','ti (rest)','Eighth + eighth rest',1,[0]],['s4','ti-ka-ti-ka','Four sixteenths',1,[0,.25,.5,.75]],['es','ti ti-ka','Eighth + two sixteenths',1,[0,.5,.75]],['se','ti-ka ti','Two sixteenths + eighth',1,[0,.25,.5]]];
const RX_LV=[['q','h','e2','w'],['q','h','e2','w','qr','dq','er'],['q','h','e2','w','qr','dq','er','s4','es','se']];
const RXM=Object.fromEntries(RX.map(r=>[r[0],r]));
const rx={q:null,mine:[],checked:false,score:0,total:0,streak:0};
function rxGen(){const pool=RX_LV[+$('#rxLevel').value];for(let k=0;k<50;k++){const out=[];let rem=4;while(rem>0){const ok=pool.filter(id=>RXM[id][3]<=rem&&!(id==='w'&&Math.random()<.7));const id=ok[Math.floor(Math.random()*ok.length)];out.push(id);rem-=RXM[id][3];}const on=rxOnsets(out);if(on.length>=2&&!(out.length===1))return out;}return['q','e2','q','q'];}
function rxOnsets(bl){const o=[];let b=0;bl.forEach(id=>{RXM[id][4].forEach(x=>o.push(+(b+x).toFixed(3)));b+=RXM[id][3];});return o;}
function rxPlay(bl,count=true){A.init();const beat=60/Math.max(40,Math.min(140,+$('#rxBpm').value||80));let t=A.ctx.currentTime+.1;if(count){for(let i=0;i<4;i++)toneHit(t+i*beat,i?1300:1800,i?1300:1800,.03,.22,'square');t+=4*beat;}
 for(let i=0;i<4;i++)toneHit(t+i*beat,2600,2600,.012,.05,'square');rxOnsets(bl).forEach(o=>{toneHit(t+o*beat,900,820,.08,.5,'triangle');noiseHit(t+o*beat,{type:'bandpass',freq:1800,q:3,vol:.12,dec:.02});});}
function rxRender(){const tot=rx.mine.reduce((a,id)=>a+RXM[id][3],0);$('#rxBar').innerHTML=rx.mine.map((id,i)=>`<div class="rxb${rx.checked?(rx.res[i]?' good':' bad'):''}" style="flex:${RXM[id][3]}"><b>${RXM[id][1]}</b><span>${RXM[id][2]}</span></div>`).join('')+(tot<4?`<div class="rxb empty" style="flex:${4-tot}">${4-tot} beat${4-tot===1?'':'s'} left</div>`:'');
 $('#rxBlocks').innerHTML=RX_LV[+$('#rxLevel').value].map(id=>`<button class="btn rxbtn" data-x="${id}"${RXM[id][3]>4-tot||rx.checked?' disabled':''}><b>${RXM[id][1]}</b><span>${RXM[id][2]} · ${RXM[id][3]} beat${RXM[id][3]>1?'s':''}</span></button>`).join('');
 $('#rxCheck').disabled=tot!==4||rx.checked||!rx.q;}
$('#rxBlocks').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;rx.mine.push(b.dataset.x);rxRender();rxPlay([b.dataset.x].concat(RXM[b.dataset.x][3]<4?['qr','qr','qr','qr'].slice(0,4-RXM[b.dataset.x][3]):[]),false);});
$('#rxNew').onclick=()=>{rx.q=rxGen();rx.mine=[];rx.checked=false;$('#rxHear').disabled=false;$('#rxMsg').textContent='Listen, then build the rhythm.';rxRender();rxPlay(rx.q);};
$('#rxHear').onclick=()=>{if(rx.q)rxPlay(rx.q);};$('#rxMine').onclick=()=>{if(!rx.mine.length){toast('Add some blocks first');return;}rxPlay(rx.mine);};
$('#rxUndo').onclick=()=>{if(rx.checked)return;rx.mine.pop();rxRender();};
$('#rxCheck').onclick=()=>{if(!rx.q||rx.checked)return;const a=rxOnsets(rx.mine).join(','),b=rxOnsets(rx.q).join(','),ok=a===b;rx.checked=true;rx.total++;stat('rdict',ok);
 let pos=0,qb=0;const qs=[];rx.q.forEach(id=>{qs.push(qb+'|'+id);qb+=RXM[id][3];});const qon=new Set(rxOnsets(rx.q).map(String));rx.res=rx.mine.map(id=>{const st=pos;pos+=RXM[id][3];return RXM[id][4].every(x=>qon.has(String(+(st+x).toFixed(3))))&&rxOnsets(rx.q).filter(o=>o>=st&&o<st+RXM[id][3]).length===RXM[id][4].length;});
 if(ok){rx.score++;rx.streak++;}else rx.streak=0;$('#rxMsg').textContent=ok?'✓ Exactly right!':`✗ Not quite. It was: ${rx.q.map(id=>RXM[id][1]).join(' | ')}`;$('#rxSc').textContent=rx.score+'/'+rx.total;$('#rxStreak').textContent=rx.streak;rxRender();};
$('#rxLevel').onchange=()=>{rx.q=null;rx.mine=[];rx.checked=false;rxRender();$('#rxMsg').textContent='Press “New rhythm”.';};
rxRender();
hooks.rdict={toggle:()=>rx.q&&!rx.checked?rxPlay(rx.q):$('#rxNew').click()};
});

