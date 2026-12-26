// Produced by Jack Orville Rose Jr
/* ================= 59 TEMPO MEMORY ================= */
lazyTool('tempomem',()=>{
const tm={bpm:0,phase:'idle',taps:[],timers:[],results:[],click:0};
function tmStop(){tm.timers.forEach(clearTimeout);tm.timers=[];tm.phase='idle';}
function tmClicks(bpm,n){A.init();const b=60/bpm,t=A.ctx.currentTime+.15;for(let i=0;i<n;i++)toneHit(t+i*b,i%4===0?1900:1400,i%4===0?1900:1400,.03,.3,'square');return t+n*b;}
function tmScore(err){return Math.max(0,Math.round(100-err*400));}
function tmDone(score,txt){tm.results.push(score);statScore('tempomem',score);$('#tmLast').textContent=score+'%';$('#tmAvg').textContent=Math.round(tm.results.reduce((a,b)=>a+b,0)/tm.results.length)+'%';$('#tmMsg').textContent=txt;tm.phase='idle';$('#tmGo').textContent='▶ Next';}
$('#tmGo').onclick=()=>{tmStop();const[lo,hi]=$('#tmRange').value.split(',').map(Number);tm.bpm=lo+Math.floor(Math.random()*(hi-lo+1));const mode=$('#tmMode').value;$('#tmGuessRow').hidden=mode!=='guess';$('#tmPad').hidden=mode!=='tap';
 if(mode==='guess'){tmClicks(tm.bpm,8);tm.phase='guess';$('#tmMsg').textContent='Listen… what is the tempo?';$('#tmGuess').value='';setTimeout(()=>$('#tmGuess').focus(),100);}
 else{const end=tmClicks(tm.bpm,8);tm.phase='listen';$('#tmMsg').textContent='Listen to 8 clicks, then keep the beat: tap 8 times after they stop.';tm.timers.push(setTimeout(()=>{tm.phase='tap';tm.taps=[];$('#tmMsg').textContent='Now tap 8 beats at the same tempo…';},(end-A.ctx.currentTime)*1000-200));}};
$('#tmSubmit').onclick=()=>{if(tm.phase!=='guess')return;const g=+$('#tmGuess').value;if(!(g>0)){toast('Type your guess');return;}const err=Math.abs(g-tm.bpm)/tm.bpm;tmDone(tmScore(err),`It was ${tm.bpm} BPM. You said ${g}: ${Math.abs(g-tm.bpm)===0?'spot on!':Math.abs(g-tm.bpm)+' off ('+(err*100).toFixed(1)+'%).'}`);};
$('#tmGuess').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#tmSubmit').click();}});
function tmTap(){A.init();const t=A.ctx.currentTime;toneHit(t,800,700,.05,.25,'triangle');const pad=$('#tmPad');pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),80);if(tm.phase!=='tap')return;tm.taps.push(t);$('#tmMsg').textContent=`Tap ${tm.taps.length} of 8…`;
 if(tm.taps.length>=8){const iv=tm.taps.slice(1).map((x,i)=>x-tm.taps[i]),avg=iv.reduce((a,b)=>a+b,0)/iv.length,bpm=60/avg,err=Math.abs(bpm-tm.bpm)/tm.bpm,h1=(iv[0]+iv[1]+iv[2])/3,h2=(iv[4]+iv[5]+iv[6])/3,drift=(h1-h2)/h1;
  tmDone(tmScore(err),`You tapped ${bpm.toFixed(1)} BPM; it was ${tm.bpm}. ${err<.02?'Excellent!':bpm>tm.bpm?'A little fast.':'A little slow.'}${Math.abs(drift)>.04?(drift>0?' You sped up as you went.':' You slowed down as you went.'):' Nice and steady.'}`);}}
$('#tmPad').addEventListener('pointerdown',e=>{e.preventDefault();tmTap();});
document.addEventListener('keydown',e=>{if(current!=='tempomem'||e.key!==' '||e.repeat)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;e.preventDefault();e.stopImmediatePropagation();tmTap();},true);
$('#tmMode').onchange=()=>{tmStop();$('#tmGuessRow').hidden=$('#tmMode').value!=='guess';$('#tmPad').hidden=$('#tmMode').value!=='tap';$('#tmGo').textContent='▶ Start';$('#tmMsg').textContent='Press Start.';};
$('#tmGuessRow').hidden=true;$('#tmPad').hidden=$('#tmMode').value!=='tap';stoppers.push(tmStop);
hooks.tempomem={hide:tmStop,midi(m,v,on){if(on)tmTap();}};
});

