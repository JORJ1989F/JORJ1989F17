// Produced by Jack Orville Rose Jr
/* ================= 138 RUSH & DRAG METER ================= */
lazyTool('rushdrag',()=>{
const rg={taps:[],exp:[],timers:[],phase:'idle',T0:0,b:.6,res:null};
function stop(){rg.timers.forEach(clearTimeout);rg.timers=[];rg.phase='idle';$('#rgGo').textContent='▶ Start';$('#rgGo').classList.remove('on');}
$('#rgGo').onclick=()=>{if(rg.phase!=='idle'){stop();return;}A.init();const bpm=Math.max(40,Math.min(220,+$('#rgBpm').value||100)),b=60/bpm,bars=+$('#rgBars').value,mode=$('#rgMode').value,T=A.ctx.currentTime+.2,Y=T+4*b;rg.b=b;rg.T0=Y;rg.taps=[];rg.exp=[];rg.res=null;
 for(let i=0;i<4;i++)toneHit(T+i*b,i?1400:1900,i?1400:1900,.03,.35,'square');for(let k=0;k<bars*4;k++){const t=Y+k*b;rg.exp.push(t);const audible=mode==='on'||(mode==='drop'&&k<8)||(mode==='off2'&&k%4===0);if(audible)toneHit(t,k%4?1400:1900,k%4?1400:1900,.03,k%4?.2:.32,'square');}
 rg.phase='count';$('#rgGo').textContent='■ Stop';$('#rgGo').classList.add('on');$('#rgMsg').textContent='Count-in: 1 · 2 · 3 · 4';const at=(s,f)=>rg.timers.push(setTimeout(f,Math.max(0,(s-A.ctx.currentTime)*1000)));at(Y-.4*b,()=>{rg.phase='play';});at(Y,()=>{$('#rgMsg').textContent=mode==='drop'?'Tap on every beat. The click stops after 2 bars: keep going!':'Tap on every beat.';});at(Y+(mode==='drop'?8:999)*b,()=>{if(rg.phase==='play')$('#rgMsg').textContent='Keep going on your own…';});at(Y+bars*4*b+.4,evalR);draw();};
function tap(){A.init();const t=A.ctx.currentTime-(+$('#rgLat').value||0)/1000;toneHit(A.ctx.currentTime,800,700,.05,.25,'triangle');$('#rgPad').classList.add('hit');setTimeout(()=>$('#rgPad').classList.remove('hit'),80);if(rg.phase==='play'){rg.taps.push(t);draw();}}
function evalR(){rg.phase='idle';stop();const b=rg.b,pts=[];rg.taps.forEach(t=>{const k=Math.round((t-rg.T0)/b);if(k<0||k>=rg.exp.length)return;const off=(t-rg.exp[k])*1000;if(Math.abs(off)<b*500)pts.push({k,off});});if(pts.length<4){$('#rgMsg').textContent='Not enough taps to measure. Tap on every beat.';return;}
 const n=pts.length,mk=pts.reduce((a,p)=>a+p.k,0)/n,mo=pts.reduce((a,p)=>a+p.off,0)/n,sl=pts.reduce((a,p)=>a+(p.k-mk)*(p.off-mo),0)/(pts.reduce((a,p)=>a+(p.k-mk)**2,0)||1),avgAbs=pts.reduce((a,p)=>a+Math.abs(p.off),0)/n;
 const bpm=60/b,endBpm=60/(b+sl/1000),drift=endBpm-bpm,score=Math.max(0,Math.round(100-avgAbs/1.5-Math.abs(drift)*2));rg.res={pts,mk,mo,sl};statScore('rushdrag',score);
 $('#rgMsg').textContent=`${score}%. On average you were ${Math.abs(mo).toFixed(0)} ms ${mo<0?'early (rushing)':'late (dragging)'}, ${avgAbs.toFixed(0)} ms off per tap. ${Math.abs(drift)<1?'Your tempo stayed steady.':`Your tempo ${drift>0?'sped up':'slowed down'} to about ${endBpm.toFixed(0)} BPM by the end.`}`;draw();}
function draw(){const cv=$('#rgCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx),N=rg.exp.length||32,Y=v=>h/2-Math.max(-120,Math.min(120,v))/120*(h/2-14);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);cx.font='11px Archivo,sans-serif';
 [[120,'120 ms late'],[0,'on the beat'],[-120,'120 ms early']].forEach(([v,l])=>{cx.fillStyle='#2a2a2a';cx.fillRect(0,Y(v),w,1);cx.fillStyle='#777';cx.fillText(l,4,Y(v)+(v>0?12:-3));});for(let k=0;k<N;k+=4){cx.fillStyle='#1d1d1d';cx.fillRect(40+k/N*(w-50),0,1,h);}
 const pts=rg.res?rg.res.pts:rg.taps.map(t=>{const k=Math.round((t-rg.T0)/rg.b);return{k,off:(t-(rg.T0+k*rg.b))*1000};});pts.forEach(p=>{const x=40+(p.k+.5)/N*(w-50),y=Y(p.off);cx.fillStyle=Math.abs(p.off)<20?'#1d7a43':p.off<0?'#ffb000':'#3fd0c9';cx.fillRect(x-4,Math.min(y,h/2),8,Math.max(2,Math.abs(y-h/2)));});
 if(rg.res){const{mk,mo,sl}=rg.res;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(40,Y(mo-sl*mk));cx.lineTo(w-10,Y(mo+sl*(N-mk)));cx.stroke();}}
$('#rgPad').addEventListener('pointerdown',e=>{e.preventDefault();tap();});
document.addEventListener('keydown',e=>{if(current!=='rushdrag'||e.key!==' '||e.repeat)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;e.preventDefault();e.stopImmediatePropagation();tap();},true);
stoppers.push(stop);
hooks.rushdrag={hide:stop,show:draw,midi(m,v,on){if(on)tap();}};
});

