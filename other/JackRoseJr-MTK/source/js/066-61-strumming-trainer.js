// Produced by Jack Orville Rose Jr
/* ================= 61 STRUMMING TRAINER ================= */
lazyTool('strum',()=>{
const ST_PAT={'Quarter notes':'D-D-D-D-','Eighth notes':'DUDUDUDU','Folk / pop':'D-DU-UDU','Rock push':'D-DUDUDU','Off-beats (reggae)':'-U-U-U-U','Island':'D-D-UDU-','Ballad':'D---D-DU'};
const ST_CH={G:[43,47,50,55,59,67],C:[48,52,55,60,64],D:[50,57,62,66],Em:[40,47,52,55,59,64],Am:[45,52,57,60,64],F:[41,48,53,57,60,65],A:[45,52,57,61,64],E:[40,47,52,56,59,64]};
Object.assign(ST_CH,{Dm:[50,57,62,65],Bm:[47,54,59,62,66],B7:[47,51,57,59,66],E7:[40,47,50,56,59,64],A7:[45,52,55,61,64],D7:[50,57,60,66],G7:[43,47,50,55,59,65],C7:[48,52,58,60,64],
 Cmaj7:[48,52,55,59,64],Fmaj7:[53,57,60,64],Am7:[45,52,55,60,64],Em7:[40,47,50,55,59,64],Dsus4:[50,57,62,67],Dsus2:[50,57,62,64],Asus4:[45,52,57,62,64],Asus2:[45,52,57,59,64],Bb:[46,53,58,62,65],
 'F#m':[42,49,54,57,61,66],Cadd9:[48,52,55,62,64],'G/B':[47,50,55,59,67],Dm7:[50,57,60,65],Gsus4:[43,48,50,55,60,67],Esus4:[40,47,52,57,59,64],Am:ST_CH.Am});
{const named={'All downstrokes (punk)':'DDDDDDDD','Bo Diddley (3+3+2)':'D--U--D-','Country boom-chick':'D-D-D-DU','Push on 4&':'D-D-D--U','Skip beat 3':'D-DU--DU','Driving rock':'D-DUDUD-',
  'Pop ballad':'D---D-D-','Half-time':'D-----D-','Gallop':'D-DUD-DU','Reggae chop':'--D---D-','Funk 8ths':'DU-UDU-U','Calypso':'D-DU-UD-','Waltz feel (in 4)':'D-U-D-U-','Anticipation':'D-DU-U-U',
  'Shuffle feel':'D-DUD-DU','Two strums per bar':'D---D---','Downs on 1 and 3':'D---D---','Ups only':'-U-U-U-U'};
 const seen=new Set(Object.values(ST_PAT));Object.entries(named).forEach(([n,p])=>{if(!seen.has(p)){seen.add(p);ST_PAT[n]=p;}});
 const gen=[];for(let n=0;n<128;n++){const p=['D',...Array.from({length:7},(_,i)=>(n>>(6-i))&1?((i+1)%2?'U':'D'):'-')].join('');const k=[...p].filter(c=>c!=='-').length;if(k>=3&&!seen.has(p))gen.push([k,p]);}
 gen.sort((a,b)=>a[0]-b[0]);gen.slice(0,52).forEach(([,p])=>{seen.add(p);ST_PAT['Pattern '+p.replace(/D/g,'↓').replace(/U/g,'↑').replace(/-/g,'·')]=p;});}
$('#stPat').innerHTML=Object.keys(ST_PAT).map(k=>`<option>${k}</option>`).join('');$('#stPat').value='Folk / pop';
const st={exp:[],timers:[],phase:'idle',extras:0,step:.25};
$('#stChords').insertAdjacentHTML('beforeend',['G Em C D','D A Bm G','C G Am F','Am F C G','G D Em C','E A B7 E','A E F#m D','D G A D','Em Am B7 Em','Am Dm E7 Am','C F G C','G C D7 G','A D E7 A','C Am Dm G','F C G Am','Dm Bb C Dm','G Cadd9 Em D','C G/B Am G','Cmaj7 Fmaj7 Cmaj7 Fmaj7','Am7 Dm7 G7 Cmaj7','Em7 A7 Dsus4 D','G Gsus4 G Gsus4','D Dsus4 D Dsus2','A Asus4 A Asus2','E Esus4 E A','G7 C7 G7 D7','A7 D7 A7 E7','Em D C D','Am G F E','Bm G D A','D Bm G A','F G Am Am','C E7 Am F','G Bm C D','Em C D Bm','Am Em F C','Dm7 G7 Cmaj7 Am7','F#m D A E','E B7 A E','Bb F C Dm'].map(v=>`<option value="${v}">${v}</option>`).join(''));
const stPat=()=>ST_PAT[$('#stPat').value];
function stRender(){const p=stPat();$('#stGrid').innerHTML=[0,1].map(b=>`<div class="stbar">${[...p].map((c,i)=>`<div class="stc${c==='-'?' rest':''}${i%2===0?' beat':''}" id="stc${b}_${i}">${c==='D'?'↓':c==='U'?'↑':'·'}<small>${i%2===0?i/2+1:'&'}</small></div>`).join('')}</div>`).join('');}
function stStrum(t,dir,chord,vel=.6){const ns=ST_CH[chord]||ST_CH.G,seq=dir==='D'?ns:ns.slice().reverse();seq.forEach((m,i)=>voice(m,{inst:'kguitar',when:t+i*.012,dur:.9,vel:vel*(dir==='U'?.75:1)}));}
function stStop(){st.timers.forEach(clearTimeout);st.timers=[];st.phase='idle';document.querySelectorAll('#stGrid .now').forEach(x=>x.classList.remove('now'));}
$('#stGo').onclick=()=>{stStop();stRender();A.init();const p=stPat(),chs=$('#stChords').value.split(' '),beat=60/Math.max(40,Math.min(180,+$('#stBpm').value||80)),step=beat/2,T=A.ctx.currentTime+.3,Y=T+4*beat,g=$('#stGuide').value;st.step=step;st.exp=[];st.extras=0;
 for(let i=0;i<12;i++)toneHit(T+i*beat,i%4===0?1900:1400,i%4===0?1900:1400,.03,i<4?.28:.14,'square');
 [...p].forEach((c,i)=>{if(c==='-')return;if(g!=='off')stStrum(T+i*step,c,chs[0],.35);for(let b=0;b<2;b++){const t=Y+(b*8+i)*step;st.exp.push({t,dir:c,b,i,res:null,ch:chs[b%chs.length]});if(g==='all')stStrum(t,c,chs[b%chs.length],.2);}});
 const at=(s,fn)=>st.timers.push(setTimeout(fn,Math.max(0,(s-A.ctx.currentTime)*1000)));at(T,()=>{$('#stMsg').textContent=g==='off'?'Count-in…':'Count-in: listen to the pattern…';});at(Y-.2*beat,()=>{st.phase='play';st.Y=Y;st.chs=chs;});at(Y,()=>{$('#stMsg').textContent='Strum!';});
 let prev=null;for(let k=0;k<16;k++)at(Y+k*step,()=>{if(prev)prev.classList.remove('now');prev=$(`#stc${Math.floor(k/8)}_${k%8}`);prev&&prev.classList.add('now');});at(Y+16*step+.12,()=>{if(prev)prev.classList.remove('now');stEval();});$('#stGo').textContent='▶ Again';};
function stHit(dir){A.init();const t=A.ctx.currentTime,pad=$(dir==='D'?'#stDn':'#stUp');pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),80);
 const ch=st.phase==='play'?st.chs[Math.max(0,Math.min(1,Math.floor((t-st.Y)/(st.step*8))))%st.chs.length]:($('#stChords').value.split(' ')[0]);stStrum(t,dir,ch,.55);if(st.phase!=='play')return;
 const tol=Math.min(.12,st.step*.45);let best=null,bd=1e9;for(const e of st.exp){if(e.res!=null)continue;const d=Math.abs(e.t-t);if(d<tol&&d<bd){bd=d;best=e;}}if(!best){st.extras++;return;}const el_=$(`#stc${best.b}_${best.i}`);
 if(best.dir!==dir){best.res='wrong';el_&&el_.classList.add('bad');return;}best.res=t-best.t;el_&&el_.classList.add(Math.abs(best.res)<.035?'good':'ok');}
function stEval(){st.phase='idle';let good=0,wrong=0,miss=0;const errs=[];st.exp.forEach(e=>{if(e.res==null){miss++;const x=$(`#stc${e.b}_${e.i}`);x&&x.classList.add('miss');}else if(e.res==='wrong')wrong++;else{good++;errs.push(e.res*1000);}});
 const n=st.exp.length,score=Math.max(0,Math.round(100*good/(n+st.extras))),mean=errs.length?errs.reduce((a,b)=>a+b,0)/errs.length:0,abs=errs.length?errs.reduce((a,b)=>a+Math.abs(b),0)/errs.length:0;statScore('strum',score);
 $('#stScore').textContent=score+'%';$('#stTiming').textContent=errs.length?Math.round(abs)+' ms':'–';const parts=[`${good} of ${n} strums right`];if(wrong)parts.push(`${wrong} in the wrong direction`);if(miss)parts.push(`${miss} missed`);if(st.extras)parts.push(`${st.extras} extra`);
 $('#stMsg').textContent=`${score}% — ${parts.join(', ')}${errs.length&&Math.abs(mean)>18?(mean<0?'. You are rushing a little.':'. You are dragging a little.'):'.'}`;}
['#stDn','#stUp'].forEach((id,k)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();stHit(k?'U':'D');}));
document.addEventListener('keydown',e=>{if(current!=='strum'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toLowerCase();if(k==='f'||k==='arrowdown'){e.preventDefault();stHit('D');}else if(k==='j'||k==='arrowup'){e.preventDefault();stHit('U');}});
$('#stPat').onchange=()=>{stStop();stRender();$('#stGo').textContent='▶ Start';};stRender();stoppers.push(stStop);
hooks.strum={hide:stStop,midi(m,v,on){if(on)stHit(m<60?'D':'U');}};
});

