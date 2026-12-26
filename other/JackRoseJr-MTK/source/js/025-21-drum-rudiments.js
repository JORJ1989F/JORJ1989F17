// Produced by Jack Orville Rose Jr
/* ================= 21 DRUM RUDIMENTS ================= */
lazyTool('rud',()=>{
const RUDS=[['Single stroke roll',4,'R L R L R L R L R L R L R L R L'],['Double stroke roll',4,'R R L L R R L L R R L L R R L L'],['Single paradiddle',4,'R L R R L R L L R L R R L R L L'],['Double paradiddle',3,'R L R L R R L R L R L L'],['Triple paradiddle',4,'R L R L R L R R L R L R L R L L'],['Paradiddle-diddle',3,'R L R R L L R L R R L L'],['Five-stroke roll',4,'R R L L R - - - L L R R L - - -'],['Flams (alternating)',1,'fR fL fR fL'],['Flam taps',4,'fR R fL L fR R fL L fR R fL L fR R fL L'],['Inverted paradiddle',4,'R L L R L R R L R L L R L R R L'],['Paradiddle triplets (doubles)',3,'R R L L R R L L R R L L'],['Six-stroke roll',3,'R L L R R L R L L R R L'],['Seven-stroke roll',4,'R R L L R R L - L L R R L L R -'],['Flam accent',3,'fR L R fL R L fR L R fL R L'],['Flam paradiddle',4,'fR L R R fL R L L fR L R R fL R L L'],['Single stroke four',3,'R L R L - - L R L R - -']];
const RD_GRP=[['Standard rudiments',0,RUDS.length]];
{const std=[['Nine-stroke roll',4,'R R L L R R L L R - - - - - - -'],['Ten-stroke roll',4,'R R L L R R L L R L - - - - - -'],['Eleven-stroke roll',4,'R R L L R R L L R R L - - - - -'],
 ['Thirteen-stroke roll',4,'R R L L R R L L R R L L R - - -'],['Fifteen-stroke roll',4,'R R L L R R L L R R L L R R L -'],['Seventeen-stroke roll',6,'R R L L R R L L R R L L R R L L R - - - - - - -'],
 ['Triple stroke roll',3,'R R R L L L R R R L L L'],['Single stroke seven',6,'R L R L R L R - - - - - L R L R L R L - - - - -'],['Flamacue',4,'fR L R L fR - - - fL R L R fL - - -'],['Single flammed mill',4,'fR R L R fL L R L fR R L R fL L R L'],
 ['Flam paradiddle-diddle',6,'fR L R R L L fL R L L R R fR L R R L L fL R L L R R'],['Pataflafla',4,'fR L R fL fR L R fL fR L R fL fR L R fL'],['Swiss army triplet',3,'fR R L fR R L fR R L fR R L'],['Inverted flam tap',4,'fR L fL R fR L fL R fR L fL R fR L fL R'],
 ['Drag',4,'dR - - - dL - - - dR - - - dL - - -'],['Single drag tap',4,'dR - L - dL - R - dR - L - dL - R -'],['Double drag tap',3,'dR dR L dL dL R dR dR L dL dL R'],['Lesson 25',4,'dR L R - dL R L - dR L R - dL R L -'],
 ['Single dragadiddle',4,'dR L R R dL R L L dR L R R dL R L L'],['Drag paradiddle #1',4,'R dR L R R - - - L dL R L L - - -'],['Drag paradiddle #2',4,'R dR dR L R R - - L dL dL R L L - -'],
 ['Single ratamacue',4,'dR L R L R - - - dL R L R L - - -'],['Double ratamacue',4,'dR dR L R L R - - dL dL R L R L - -'],['Triple ratamacue',4,'dR dR dR L R L R - dL dL dL R L R L -']];
 const hyb=[['Cheese (flammed diddles)',4,'fR R fL L fR R fL L fR R fL L fR R fL L'],['Flam fives',5,'fR L R L R fL R L R L fR L R L R fL R L R L'],['Grandma',4,'R L L R L L R L L R L L R L L R'],['Egyptian',3,'R L L R R L L R R L L R'],
  ['Flam rolls',4,'fR R L L fL L R R fR R L L fL L R R'],['Inverted paradiddle-diddle',3,'R L L R R L R L L R R L'],['Paradiddle with flams on every beat',4,'fR L R R fL R L L fR L R R fL R L L'],['Double stroke triplets',3,'R R L L R R L L R R L L'],
  ['Fives (RLRLL)',5,'R L R L L L R L R R R L R L L L R L R R'],['Sevens (RLRLRLL)',7,'R L R L R L L L R L R L R R R L R L R L L L R L R L R R'],['Doubles in fives (RRLLR)',5,'R R L L R L L R R L R R L L R L L R R L'],['Mill stroke (RRLR)',4,'R R L R L L R L R R L R L L R L'],
  ['Delayed paradiddle',4,'R L R - R L R L - L R L R - R L'],['Paradiddle in triplets',3,'R L R R L R L L R L R R'],['Flam accent in fours',4,'fR L R L fL R L R fR L R L fL R L R']];
 const add=(g,L)=>{const a=RUDS.length;L.forEach(r=>RUDS.push(r));RD_GRP.push([g,a,RUDS.length]);};add('More standard rudiments',std);add('Hybrid rudiments',hyb);
 const seen=new Set(RUDS.map(r=>r[2].split(' ').slice(0,8).join(' ')));const p8=[],p6=[];
 for(let n=0;n<128;n++){const st=Array.from({length:8},(_,i)=>i===0?'R':(n>>(7-i))&1?'L':'R');const k=st.join(' ');if(seen.has(k))continue;seen.add(k);p8.push([`Sticking: ${st.slice(0,4).join('')} ${st.slice(4).join('')}`,4,(k+' '+k)]);}
 for(let n=0;n<32;n++){const st=Array.from({length:6},(_,i)=>i===0?'R':(n>>(5-i))&1?'L':'R');const k=st.join(' ');p6.push([`Triplet sticking: ${st.slice(0,3).join('')} ${st.slice(3).join('')}`,3,k+' '+k]);}
 add('Sticking patterns (8 notes)',p8);add('Sticking patterns (triplets)',p6);}
$('#rdSel').innerHTML=RD_GRP.map(([g,a,b])=>`<optgroup label="${g}">`+RUDS.slice(a,b).map((r,j)=>`<option value="${a+j}">${r[0]}</option>`).join('')+'</optgroup>').join('');
const rd={exp:[],timers:[],phase:'idle',extras:0,st:.2};
const rdTok=()=>RUDS[+$('#rdSel').value][2].split(' ');
function rdRender(){const tk=rdTok(),sub=RUDS[+$('#rdSel').value][1];
 $('#rdStick').innerHTML=[0,1].map(b=>`<div class="bar" style="grid-template-columns:repeat(${tk.length},minmax(0,1fr))">${tk.map((t,i)=>{const h=t.replace(/^[fd]/,'');return`<div class="t ${t==='-'?'rest':h}${i%sub===0?' beat':''}" id="rd${b}_${i}">${t==='-'?'·':(t[0]==='f'||t[0]==='d'?`<small style="font-size:11px">${t[0]}</small>`:'')+h}</div>`;}).join('')}</div>`).join('');}
const rdSnd=(t,h,v)=>toneHit(t,h==='R'?1100:800,h==='R'?1000:720,.05,v,'triangle');
function rdGuide(t,h,flam,v,drag){if(drag){rdSnd(t-.07,h==='R'?'L':'R',v*.4);rdSnd(t-.035,h==='R'?'L':'R',v*.4);}else if(flam)rdSnd(t-.035,h==='R'?'L':'R',v*.45);rdSnd(t,h,v);}
function rdStop(){rd.timers.forEach(clearTimeout);rd.timers=[];rd.phase='idle';document.querySelectorAll('#rdStick .now').forEach(x=>x.classList.remove('now'));}
function rdRun(){
 rdStop();rdRender();A.init();const tk=rdTok(),sub=RUDS[+$('#rdSel').value][1],beat=60/Math.max(30,Math.min(200,+$('#rdBpm').value||70)),st=beat/sub,T=A.ctx.currentTime+.3,Y=T+4*beat,g=$('#rdGuide').value;
 for(let i=0;i<12;i++)toneHit(T+i*beat,i%4===0?1900:1400,i%4===0?1900:1400,.03,i<4?.28:.14,'square');
 rd.exp=[];rd.extras=0;rd.st=st;
 tk.forEach((t,i)=>{if(t==='-')return;const h=t.replace(/^[fd]/,''),flam=t[0]==='f'||t[0]==='d',dr=t[0]==='d';if(g!=='off')rdGuide(T+i*st,h,flam,.3,dr);
  for(let b=0;b<2;b++){const tt=Y+(b*tk.length+i)*st;rd.exp.push({t:tt,h,flam,dr,gn:0,b,i,res:null,grace:false});if(g==='all')rdGuide(tt,h,flam,.12,dr);}});
 const at=(sec,fn)=>rd.timers.push(setTimeout(fn,Math.max(0,(sec-A.ctx.currentTime)*1000)));
 at(T,()=>{$('#rdMsg').textContent=g==='off'?'Count-in…':'Count-in: listen to the sticking…';});
 at(Y-.25*beat,()=>{rd.phase='play';});at(Y,()=>{$('#rdMsg').textContent='Play!';});
 let prev=null;for(let k=0;k<tk.length*2;k++)at(Y+k*st,()=>{if(prev)prev.classList.remove('now');prev=$(`#rd${Math.floor(k/tk.length)}_${k%tk.length}`);prev&&prev.classList.add('now');});
 at(Y+8*beat+Math.min(.15,st),()=>{if(prev)prev.classList.remove('now');rdEval();});
 $('#rdStart').textContent='▶ Again';
}
function rdHit(h){
 A.init();const t=A.ctx.currentTime;const pad=$(h==='L'?'#rdL':'#rdR');pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),80);rdSnd(t,h,.3);
 if(rd.phase!=='play')return;const tol=Math.min(.12,rd.st*.45);
 const fl=rd.exp.find(e=>e.flam&&(e.dr?e.gn<2:!e.grace)&&e.res==null&&e.h!==h&&e.t-t>=.006&&e.t-t<=(e.dr?.15:.1));if(fl){fl.gn++;fl.grace=true;return;}
 let best=null,bd=1e9;for(const e of rd.exp){if(e.res!=null)continue;const d=Math.abs(e.t-t);if(d<tol&&d<bd){bd=d;best=e;}}
 if(!best){rd.extras++;return;}const el=$(`#rd${best.b}_${best.i}`);
 if(best.h!==h){best.res='wrong';el&&el.classList.add('bad');return;}
 best.res=t-best.t;el&&el.classList.add(Math.abs(best.res)<.03?'good':'ok');}
function rdEval(){
 rd.phase='idle';let good=0,wrong=0,miss=0,flat=0;const errs=[];
 rd.exp.forEach(e=>{const el=$(`#rd${e.b}_${e.i}`);if(e.res==null){miss++;el&&el.classList.add('miss');}else if(e.res==='wrong')wrong++;else{good++;errs.push(e.res*1000);if(e.flam&&!e.grace)flat++;}});
 const n=rd.exp.length,score=Math.max(0,Math.round(100*(good-flat*.5)/(n+rd.extras)));
 const mean=errs.length?errs.reduce((a,b)=>a+b,0)/errs.length:0,abs=errs.length?errs.reduce((a,b)=>a+Math.abs(b),0)/errs.length:0,sd=errs.length>1?Math.sqrt(errs.reduce((a,b)=>a+(b-mean)**2,0)/(errs.length-1)):0;
 $('#rdScore').textContent=score+'%';statScore('rud',score);$('#rdTiming').textContent=errs.length?Math.round(abs)+' ms':'–';$('#rdEven').textContent=errs.length>1?'±'+Math.round(sd)+' ms':'–';
 const parts=[`${good} of ${n} strokes on time`];if(wrong)parts.push(`${wrong} with the wrong hand`);if(miss)parts.push(`${miss} missed`);if(rd.extras)parts.push(`${rd.extras} extra`);if(flat)parts.push(`${flat} flam${flat>1?'s':''} with no grace note`);
 let up='';if($('#rdAuto').checked&&score>=90){const nb=Math.min(200,(+$('#rdBpm').value||70)+5);$('#rdBpm').value=nb;$('#rdBpm').dispatchEvent(new Event('change',{bubbles:true}));up=` Great: tempo up to ${nb} BPM.`;}
 $('#rdMsg').textContent=`${score}% — ${parts.join(', ')}${errs.length&&Math.abs(mean)>15?(mean<0?'. You are rushing a little.':'. You are dragging a little.'):'.'}`+up;}
$('#rdL').addEventListener('pointerdown',e=>{e.preventDefault();rdHit('L');});$('#rdR').addEventListener('pointerdown',e=>{e.preventDefault();rdHit('R');});
document.addEventListener('keydown',e=>{if(current!=='rud'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toLowerCase();if(k==='f'||k==='j'){e.preventDefault();rdHit(k==='f'?'L':'R');}});
$('#rdStart').onclick=rdRun;$('#rdSel').onchange=()=>{rdStop();rdRender();$('#rdStart').textContent='▶ Start';$('#rdMsg').textContent='Press Start when ready.';};
stoppers.push(rdStop);rdRender();
hooks.rud={hide:rdStop,midi(m,v,on){if(on)rdHit(m<60?'L':'R');}};
});

