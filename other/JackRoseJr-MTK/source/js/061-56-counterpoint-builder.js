// Produced by Jack Orville Rose Jr
/* ================= 56 COUNTERPOINT BUILDER ================= */
lazyTool('counter',()=>{
const CP_LO=28,CP_HI=44;
const cpM=i=>idxMidi(i);
function cpGenCF(){const n=8+Math.floor(Math.random()*3);for(let tries=0;tries<200;tries++){const cf=[28];let p=28;for(let k=1;k<n-2;k++){let st=[1,1,-1,-1,2,-2,3,-1,1][Math.floor(Math.random()*9)];p=Math.max(24,Math.min(35,p+st));cf.push(p);}cf.push(29);cf.push(28);
 const ok=cf.every((x,k)=>!k||(x!==cf[k-1]&&Math.abs(x-cf[k-1])<=4))&&new Set(cf).size>=4&&Math.max(...cf)-Math.min(...cf)<=7&&!cf.slice(1,-1).some((x,k)=>Math.abs(cpM(x)-cpM(cf[k]))===6);if(ok)return cf;}return[28,29,31,30,29,31,32,30,29,28];}
let cpS=store.get('counter',null);if(!cpS||!Array.isArray(cpS.cf))cpS={cf:cpGenCF(),cp:[]};
const cpSave=()=>store.set('counter',cpS);
const IVN={0:'unison/octave',1:'minor 2nd',2:'major 2nd',3:'minor 3rd',4:'major 3rd',5:'perfect 4th',6:'tritone',7:'perfect 5th',8:'minor 6th',9:'major 6th',10:'minor 7th',11:'major 7th'};
function cpCheck(){const cf=cpS.cf,cp=cpS.cp,n=cf.length,out=[],bad=new Set();const add=(i,t,lvl)=>{out.push({i,t,lvl});if(lvl==='err')bad.add(i);};let run=0,runT=null;
 for(let i=0;i<n;i++){if(cp[i]==null)continue;const a=cpM(cp[i]),b=cpM(cf[i]),iv=a-b,ic=mod12(iv);
  if(iv<0)add(i,`Note ${i+1}: your line crosses below the cantus firmus.`,'err');
  if([1,2,5,6,10,11].includes(ic))add(i,`Note ${i+1}: a ${IVN[ic]} is a dissonance here. Use a 3rd, 5th, 6th or octave.`,'err');
  if((i===0||i===n-1)&&![0,7].includes(ic))add(i,`Note ${i+1}: ${i?'end':'start'} on a perfect interval (unison, 5th or octave).`,'err');
  if(i===n-1&&ic!==0)add(i,`Last note: end on the same note as the cantus firmus (unison or octave).`,'err');
  if(i>0&&cp[i-1]!=null){const pa=cpM(cp[i-1]),pb=cpM(cf[i-1]),pic=mod12(pa-pb),ma=a-pa,mb=b-pb;
   if([0,7].includes(ic)&&ic===pic&&Math.sign(ma)===Math.sign(mb)&&ma!==0)add(i,`Notes ${i}–${i+1}: parallel ${ic?'5ths':'octaves'}. Approach a perfect interval by contrary motion.`,'err');
   else if([0,7].includes(ic)&&Math.sign(ma)===Math.sign(mb)&&ma!==0&&Math.abs(ma)>2)add(i,`Notes ${i}–${i+1}: hidden ${ic?'5th':'octave'} (both voices leap the same way into it).`,'warn');
   if(Math.abs(ma)>12)add(i,`Notes ${i}–${i+1}: a leap bigger than an octave.`,'err');else if(Math.abs(ma)===6)add(i,`Notes ${i}–${i+1}: avoid leaping a tritone.`,'err');else if([10,11].includes(Math.abs(ma)))add(i,`Notes ${i}–${i+1}: avoid leaping a 7th.`,'warn');
   if(ma===0)add(i,`Notes ${i}–${i+1}: repeated note. Allowed, but use it sparingly.`,'warn');}
  const t=[3,4].includes(ic)?'3rds':[8,9].includes(ic)?'6ths':null;if(t&&t===runT)run++;else{run=t?1:0;runT=t;}if(run===4)add(i,`Notes ${i-2}–${i+1}: four ${runT} in a row. Mix in some contrary motion.`,'warn');}
 if(cp.length===n&&cp.every(x=>x!=null)){const mx=Math.max(...cp);if(cp.filter(x=>x===mx).length>1)out.push({i:-1,t:'Your line’s highest note appears more than once. A single high point sounds stronger.',lvl:'warn'});
  const leaps=cp.slice(1).filter((x,k)=>Math.abs(x-cp[k])>2).length;if(leaps>n/2)out.push({i:-1,t:'Lots of leaps. Counterpoint flows best mostly by step.',lvl:'warn'});}
 return{out,bad};}
function cpRender(){const cf=cpS.cf,n=cf.length,G=$('#cpGrid'),{out,bad}=cpCheck();G.style.gridTemplateColumns=`52px repeat(${n},minmax(44px,1fr))`;let h='<div></div>'+cf.map((_,i)=>`<div class="cph${bad.has(i)?' bad':''}">${i+1}</div>`).join('');
 for(let r=CP_HI;r>=24;r--){const m=cpM(r);h+=`<div class="cpl mono${LET[r%7]==='C'?' c':''}">${LET[r%7]}${Math.floor(r/7)}</div>`;for(let i=0;i<n;i++){const isCF=cf[i]===r,isCP=cpS.cp[i]===r;h+=`<div class="cpc${r%2?'':' line'}${isCF?' cf':''}${isCP?' cp':''}${isCP&&bad.has(i)?' bad':''}" data-c="${i}" data-r="${r}"></div>`;}}
 G.innerHTML=h;const filled=cpS.cp.filter(x=>x!=null).length;const errs=out.filter(o=>o.lvl==='err').length;
 $('#cpMsgs').innerHTML=out.length?out.map(o=>`<div class="${o.lvl}">${o.lvl==='err'?'✗':'!'} ${esc(o.t)}</div>`).join(''):`<div class="ok">${filled?'✓ No problems so far.':'Click a cell above each teal note to start your line.'}</div>`;
 $('#cpScore').textContent=`${filled}/${n} notes · ${errs} problem${errs===1?'':'s'}`;if(filled===n&&!errs)$('#cpScore').textContent+=' · ✓ Complete';}
$('#cpGrid').addEventListener('pointerdown',e=>{const c=e.target.closest('[data-c]');if(!c)return;e.preventDefault();const i=+c.dataset.c,r=+c.dataset.r;if(cpS.cf[i]===r&&cpS.cp[i]!==r){A.init();voice(cpM(r),{dur:.5,vel:.5});return;}cpS.cp[i]=cpS.cp[i]===r?null:r;A.init();if(cpS.cp[i]!=null){voice(cpM(cpS.cf[i]),{dur:.8,vel:.4});voice(cpM(r),{dur:.8,vel:.5});}cpSave();cpRender();});
$('#cpNew').onclick=()=>{cpS={cf:cpGenCF(),cp:[]};cpSave();cpRender();};$('#cpClear').onclick=()=>{cpS.cp=[];cpSave();cpRender();};
$('#cpHint').onclick=()=>{const n=cpS.cf.length,i=[...Array(n).keys()].find(k=>cpS.cp[k]==null);if(i==null){toast('Your line is complete');return;}const prev=i?cpS.cp[i-1]:null,cands=[];
 for(let r=cpS.cf[i];r<=CP_HI;r++){cpS.cp[i]=r;const{bad}=cpCheck();if(!bad.has(i))cands.push({r,d:prev==null?0:Math.abs(r-prev)});}cpS.cp[i]=null;if(!cands.length){toast('No rule-following note fits here. Try changing the note before it.');return;}cands.sort((a,b)=>(a.d===0?5:a.d)-(b.d===0?5:b.d));cpS.cp[i]=cands[0].r;cpSave();cpRender();};
let cpTimers=[];function cpStop(){cpTimers.forEach(clearTimeout);cpTimers=[];$('#cpPlay').textContent='▶ Play both';$('#cpPlay').classList.remove('on');document.querySelectorAll('#cpGrid .now').forEach(x=>x.classList.remove('now'));}
$('#cpPlay').onclick=()=>{if(cpTimers.length){cpStop();return;}A.init();const beat=60/Math.max(30,Math.min(160,+$('#cpBpm').value||70)),t0=A.ctx.currentTime+.1;cpS.cf.forEach((r,i)=>{voice(cpM(r),{inst:'organ',when:t0+i*beat,dur:beat*.95,vel:.45});if(cpS.cp[i]!=null)voice(cpM(cpS.cp[i]),{inst:'organ',when:t0+i*beat,dur:beat*.95,vel:.5});
 cpTimers.push(setTimeout(()=>{document.querySelectorAll('#cpGrid .now').forEach(x=>x.classList.remove('now'));document.querySelectorAll(`#cpGrid [data-c="${i}"]`).forEach(x=>x.classList.add('now'));},(t0-A.ctx.currentTime+i*beat)*1000));});
 cpTimers.push(setTimeout(cpStop,(cpS.cf.length*beat+.4)*1000));$('#cpPlay').textContent='■ Stop';$('#cpPlay').classList.add('on');};
stoppers.push(cpStop);cpRender();
hooks.counter={toggle:()=>$('#cpPlay').click(),hide:cpStop};
});

