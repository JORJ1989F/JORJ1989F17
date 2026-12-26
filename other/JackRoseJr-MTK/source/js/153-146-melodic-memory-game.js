// Produced by Jack Orville Rose Jr
/* ================= 146 MELODIC MEMORY GAME ================= */
lazyTool('simon',()=>{
const NOTES={4:[60,64,67,72],6:[60,62,64,67,69,72],8:[60,62,64,65,67,69,71,72],ears:[60,62,64,65,67,69,71,72]},COL=['#ffb000','#3fd0c9','#ff7a59','#5b8def','#b48cff','#7bd36b','#ff5fa2','#e0e0e0'];
const sm={seq:[],pos:0,phase:'idle',best:+store.get('simonBest',0)||0,timers:[]};$('#smBest').textContent=sm.best;
const N=()=>NOTES[$('#smMode').value],lights=()=>$('#smMode').value!=='ears';
function pads(){const n=N();$('#smPads').style.gridTemplateColumns=`repeat(${n.length>4?4:2},1fr)`;$('#smPads').innerHTML=n.map((m,i)=>`<button class="smpad" data-i="${i}" style="--c:${COL[i]}"><span>${SHARPN[mod12(m)]}</span></button>`).join('');}
function flash(i,dur){const p=$('#smPads').children[i];if(!p)return;p.classList.add('lit');setTimeout(()=>p.classList.remove('lit'),dur);}
function playSeq(){sm.phase='show';const sp=+$('#smSpeed').value,step=.55/sp;A.init();const t0=A.ctx.currentTime+.4;sm.seq.forEach((i,k)=>{const t=t0+k*step;voice(N()[i],{inst:'bell',when:t,dur:step*.8,vel:.5});if(lights())sm.timers.push(setTimeout(()=>flash(i,step*700),(t-A.ctx.currentTime)*1000));});sm.timers.push(setTimeout(()=>{sm.phase='input';sm.pos=0;$('#smMsg').textContent='Your turn.';},(t0+sm.seq.length*step-A.ctx.currentTime)*1000));$('#smMsg').textContent='Listen…';}
function addRound(){sm.seq.push(Math.floor(Math.random()*N().length));$('#smLen').textContent=sm.seq.length;playSeq();}
$('#smPads').addEventListener('pointerdown',e=>{const p=e.target.closest('[data-i]');if(!p)return;e.preventDefault();const i=+p.dataset.i;A.init();voice(N()[i],{inst:'bell',dur:.4,vel:.5});flash(i,200);if(sm.phase!=='input')return;
 if(i===sm.seq[sm.pos]){sm.pos++;if(sm.pos===sm.seq.length){sm.phase='wait';$('#smMsg').textContent='✓ Nice!';if(sm.seq.length>sm.best){sm.best=sm.seq.length;store.set('simonBest',sm.best);$('#smBest').textContent=sm.best;}sm.timers.push(setTimeout(addRound,900));}}
 else{sm.phase='idle';toneHit(A.ctx.currentTime+.05,140,90,.6,.4,'sawtooth');const L=sm.seq.length-1;statScore('simon',L);$('#smMsg').textContent=`✗ Game over. You remembered ${L} note${L===1?'':'s'}. The note was ${SHARPN[mod12(N()[sm.seq[sm.pos]])]}.`;flash(sm.seq[sm.pos],900);$('#smGo').textContent='▶ Start';$('#smGo').classList.remove('on');}});
function stop(){sm.timers.forEach(clearTimeout);sm.timers=[];sm.phase='idle';$('#smGo').textContent='▶ Start';$('#smGo').classList.remove('on');}
$('#smGo').onclick=()=>{stop();sm.seq=[];$('#smGo').textContent='Restart';$('#smGo').classList.add('on');addRound();};$('#smMode').onchange=()=>{stop();pads();$('#smMsg').textContent='Press Start.';$('#smLen').textContent=0;};
pads();stoppers.push(stop);
hooks.simon={hide:stop};
});

