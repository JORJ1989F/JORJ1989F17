// Produced by Jack Orville Rose Jr
/* ================= 60 CHORD QUALITY DRILL ================= */
lazyTool('qdrill',()=>{
const QD=[['Major',[0,4,7]],['Minor',[0,3,7]],['Diminished',[0,3,6]],['Augmented',[0,4,8]],['Dominant 7',[0,4,7,10]],['Major 7',[0,4,7,11]],['Minor 7',[0,3,7,10]]];
const QD_N=[2,4,7];
const qd={on:false,end:0,score:0,right:0,q:null,t0:0,tick:0,best:store.get('qdBest',0),busy:false};
function qdAns(){$('#qdAns').innerHTML=QD.slice(0,QD_N[+$('#qdLevel').value]).map(([n],i)=>`<button class="btn" data-q="${i}">${i+1} · ${n}</button>`).join('');}
function qdPlayQ(){if(!qd.q)return;A.init();const ms=QD[qd.q.k][1].map(i=>qd.q.r+i);if($('#qdStyle').value==='arp')ms.forEach((m,i)=>voice(m,{when:A.ctx.currentTime+i*.13,dur:1-i*.1,vel:.55}));else playChord(ms,A.ctx.currentTime,{dur:1.2});}
function qdNext(){qd.busy=false;document.querySelectorAll('#qdAns .btn').forEach(b=>b.classList.remove('good','bad'));const n=QD_N[+$('#qdLevel').value];let k;do{k=Math.floor(Math.random()*n);}while(qd.q&&k===qd.q.k&&Math.random()<.6);qd.q={k,r:52+Math.floor(Math.random()*10)};qd.t0=performance.now();qdPlayQ();}
function qdShow(){$('#qdScore').textContent=qd.score;$('#qdRight').textContent=qd.right;$('#qdBest').textContent=qd.best;}
function qdEnd(){qd.on=false;clearInterval(qd.tick);$('#qdTime').textContent='0';$('#qdGo').textContent='▶ Start round';$('#qdGo').classList.remove('on');$('#qdReplay').disabled=true;statScore('qdrill',qd.score);
 let nb='';if(qd.score>qd.best){qd.best=qd.score;store.set('qdBest',qd.best);nb=' New best!';}qdShow();$('#qdMsg').textContent=`Time! ${qd.score} points, ${qd.right} right.${nb}`;}
function qdAnswer(i){if(!qd.on||qd.busy||!qd.q||i>=QD_N[+$('#qdLevel').value])return;qd.busy=true;const ok=i===qd.q.k,b=$('#qdAns').children[i],dt=(performance.now()-qd.t0)/1000;
 if(ok){const pts=10+Math.max(0,Math.round(10-dt*4));qd.score+=pts;qd.right++;b.classList.add('good');$('#qdMsg').textContent=`✓ +${pts}`;stat('qdrill',true);setTimeout(()=>{if(qd.on)qdNext();},250);}
 else{qd.score=Math.max(0,qd.score-1);b.classList.add('bad');$('#qdAns').children[qd.q.k].classList.add('good');$('#qdMsg').textContent=`✗ It was ${QD[qd.q.k][0]}`;stat('qdrill',false);setTimeout(()=>{if(qd.on)qdNext();},900);}qdShow();}
$('#qdAns').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)qdAnswer(+b.dataset.q);});
$('#qdGo').onclick=()=>{if(qd.on){qdEnd();return;}qdAns();Object.assign(qd,{on:true,score:0,right:0,q:null,end:performance.now()+60000});qdShow();$('#qdMsg').textContent='Go!';$('#qdGo').textContent='■ End round';$('#qdGo').classList.add('on');$('#qdReplay').disabled=false;
 clearInterval(qd.tick);qd.tick=setInterval(()=>{const left=Math.max(0,(qd.end-performance.now())/1000);$('#qdTime').textContent=Math.ceil(left);if(left<=0)qdEnd();},100);qdNext();};
$('#qdReplay').onclick=qdPlayQ;$('#qdLevel').onchange=()=>{if(!qd.on)qdAns();};
document.addEventListener('keydown',e=>{if(current!=='qdrill'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-7]$/.test(e.key)){e.preventDefault();qdAnswer(+e.key-1);}else if(e.key.toLowerCase()==='r'&&qd.on){e.preventDefault();qdPlayQ();}});
qdAns();qdShow();stoppers.push(()=>{if(qd.on)qdEnd();});
hooks.qdrill={hide(){if(qd.on)qdEnd();}};
});

