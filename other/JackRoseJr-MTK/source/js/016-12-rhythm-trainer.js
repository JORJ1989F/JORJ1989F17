// Produced by Jack Orville Rose Jr
/* ================= 12 RHYTHM TRAINER ================= */
lazyTool('rhythm',()=>{
const RH_CELLS=[[0],[0,.5],[],[0,.25,.5,.75],[0,.75],[.5],[0,.5,.75],[0,.25,.5],[.25,.5,.75],[0,1/3,2/3],[0,2/3]];
const RH_LV=[[0,1,2,0,1],[0,1,2,3,4,5,6,7,8],[0,1,2,3,4,5,6,7,8,9,10]];
const rh={pat:null,phase:'idle',taps:[],exp:[],timers:[],results:[],Y:0,b:.75,leans:[],good:0};
$('#rhBeats').innerHTML=Array.from({length:12},()=>'<div></div>').join('');
function rhGen(){const L=RH_LV[+$('#rhLevel').value];let on;do{on=[];for(let b=0;b<4;b++)RH_CELLS[L[Math.floor(Math.random()*L.length)]].forEach(o=>on.push(b+o));}while(on.length<3);return on;}
function rhStrip(id,marks){$(id).innerHTML=[1,2,3].map(b=>`<div class="bl" style="left:${b*25}%"></div>`).join('')+marks.map(m=>`<div class="mk ${m.c||''}" style="left:${Math.max(1,Math.min(99,m.b/4*100))}%"></div>`).join('');}
const rhClick=(t,acc)=>toneHit(t,acc?1900:1400,acc?1900:1400,.03,acc?.3:.18,'square');
const rhWood=t=>{toneHit(t,950,880,.08,.7,'triangle');noiseHit(t,{type:'bandpass',freq:2500,q:4,vol:.5,dec:.03});};
function rhStop(){rh.timers.forEach(clearTimeout);rh.timers=[];rh.phase='idle';$('#rhPad').classList.remove('live');[...$('#rhBeats').children].forEach(d=>d.classList.remove('lit'));}
function rhRun(again){
 rhStop();A.init();if(!again||!rh.pat)rh.pat=rhGen();const b=60/Math.max(50,Math.min(160,+$('#rhBpm').value||80));const T=A.ctx.currentTime+.3;
 rh.b=b;rh.taps=[];rh.phase='count';rh.Y=T+8*b;rh.exp=rh.pat.map(o=>rh.Y+o*b);
 for(let i=0;i<12;i++)rhClick(T+i*b,i%4===0);rh.pat.forEach(o=>rhWood(T+4*b+o*b));
 rhStrip('#rhPat',$('#rhShow').checked?rh.pat.map(x=>({b:x})):[]);rhStrip('#rhYou',[]);
 const at=(sec,fn)=>rh.timers.push(setTimeout(fn,Math.max(0,(sec-A.ctx.currentTime)*1000)));
 for(let i=0;i<12;i++)at(T+i*b,()=>[...$('#rhBeats').children].forEach((d,k)=>d.classList.toggle('lit',k<=i)));
 at(T,()=>{$('#rhMsg').textContent='Count-in: 1 · 2 · 3 · 4';});
 at(T+4*b,()=>{rh.phase='listen';$('#rhMsg').textContent='Listen…';});
 at(T+7.7*b,()=>{rh.phase='you';$('#rhPad').classList.add('live');});
 at(T+8*b,()=>{$('#rhMsg').textContent='Your turn — tap it back!';});
 at(T+12.3*b,rhEval);
 $('#rhStart').textContent='▶ New rhythm';$('#rhAgain').disabled=false;
}
function rhEval(){
 rh.phase='idle';rh.timers=[];$('#rhPad').classList.remove('live');const tol=Math.min(.14,rh.b*.3);const used=new Set();let hits=0,err=0,lean=0;const marks=[];
 rh.exp.forEach((e,i)=>{let bj=-1,bd=1e9;rh.taps.forEach((t,j)=>{if(!used.has(j)&&Math.abs(t-e)<bd){bd=Math.abs(t-e);bj=j;}});
  if(bj>=0&&bd<=tol){used.add(bj);hits++;err+=bd;lean+=rh.taps[bj]-e;marks.push({b:(rh.taps[bj]-rh.Y)/rh.b,c:bd<.05?'good':'ok'});}else marks.push({b:rh.pat[i],c:'miss'});});
 rh.taps.forEach((t,j)=>{if(!used.has(j))marks.push({b:(t-rh.Y)/rh.b,c:'extra'});});
 const extras=rh.taps.length-used.size;const score=Math.round(100*hits/(rh.exp.length+extras));
 rhStrip('#rhPat',rh.pat.map(x=>({b:x})));rhStrip('#rhYou',marks);
 rh.results.push(score);statScore('rhythm',score);$('#rhLast').textContent=score+'%';$('#rhAvg').textContent=Math.round(rh.results.reduce((a,c)=>a+c,0)/rh.results.length)+'%';
 const ms=hits?Math.round(err/hits*1000):0,ln=hits?lean/hits*1000:0;if(hits>=2){rh.leans.push(ln);if(rh.leans.length>8)rh.leans.shift();}
 let up='';if($('#rhAuto').checked){rh.good=score>=90?rh.good+1:0;if(rh.good>=3){rh.good=0;const lv=+$('#rhLevel').value;if(lv<2){$('#rhLevel').value=lv+1;$('#rhLevel').dispatchEvent(new Event('change',{bubbles:true}));up=' Level up!';}else{const nb=Math.min(160,(+$('#rhBpm').value||80)+5);$('#rhBpm').value=nb;$('#rhBpm').dispatchEvent(new Event('change',{bubbles:true}));up=` Tempo up to ${nb}!`;}}}
 $('#rhMsg').textContent=`${score}% — ${hits} of ${rh.exp.length} hit${extras?`, ${extras} extra tap${extras>1?'s':''}`:''}${hits?`, ${ms} ms off on average${Math.abs(ln)>20?(ln<0?' (a little early)':' (a little late)'):''}`:''}`+up;
 [...$('#rhBeats').children].forEach(d=>d.classList.remove('lit'));
}
function rhTap(){A.init();const t=A.ctx.currentTime-(+$('#rhLat').value||0)/1000;const pad=$('#rhPad');pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),90);toneHit(t,700,650,.05,.22,'sine');if(rh.phase==='you')rh.taps.push(t);}
$('#rhPad').addEventListener('pointerdown',e=>{e.preventDefault();rhTap();});
document.addEventListener('keydown',e=>{if(current!=='rhythm'||e.code!=='Space')return;e.preventDefault();if(!e.repeat)rhTap();},true);
document.addEventListener('keyup',e=>{if(current==='rhythm'&&e.code==='Space')e.preventDefault();},true);
$('#rhLatSet').onclick=()=>{if(rh.leans.length<2){toast('Play at least two rounds first');return;}const avg=rh.leans.reduce((a,b)=>a+b,0)/rh.leans.length;const v=Math.round(((+$('#rhLat').value||0)+avg)/5)*5;$('#rhLat').value=v;$('#rhLat').dispatchEvent(new Event('change',{bubbles:true}));rh.leans=[];toast(`Tap delay correction set to ${v} ms`);};
$('#rhStart').onclick=()=>rhRun(false);$('#rhAgain').onclick=()=>rhRun(true);
stoppers.push(rhStop);
rhStrip('#rhPat',[]);rhStrip('#rhYou',[]);
hooks.rhythm={hide:rhStop,midi(m,v,on){if(on)rhTap();}};
});

