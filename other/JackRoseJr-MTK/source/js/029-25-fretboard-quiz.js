// Produced by Jack Orville Rose Jr
/* ================= 25 FRETBOARD QUIZ ================= */
lazyTool('fret',()=>{
const FQ_INST={guitar:[40,45,50,55,59,64],bass:[28,33,38,43],uke:[67,60,64,69]};
{const add=[['bass5','Bass, 5-string',[23,28,33,38,43]],['bass6','Bass, 6-string',[23,28,33,38,43,48]],['gtr7','7-string guitar',[35,40,45,50,55,59,64]],['gtr8','8-string guitar',[30,35,40,45,50,55,59,64]],
 ['barigtr','Baritone guitar',[35,40,45,50,54,59]],['ukebari','Baritone ukulele',[50,55,59,64]],['ukelow','Ukulele (low G)',[55,60,64,69]],['mandolin','Mandolin',[55,62,69,76]],['mandola','Mandola',[48,55,62,69]],
 ['octmando','Octave mandolin',[43,50,57,64]],['mandocello','Mandocello',[36,43,50,57]],['tenorbanjo','Tenor banjo',[48,55,62,69]],['banjo5','Banjo, 5-string (open G)',[67,50,55,59,62]],['violin','Violin',[55,62,69,76]],
 ['viola','Viola',[48,55,62,69]],['cello','Cello',[36,43,50,57]],['bouzirish','Irish bouzouki',[43,50,57,62]],['bouzgreek','Greek bouzouki',[48,53,57,62]],['balalaika','Balalaika',[64,64,69]],['charango','Charango',[67,72,76,69,76]],
 ['cavaquinho','Cavaquinho',[62,67,71,74]],['cuatro','Cuatro venezolano',[57,62,66,59]],['oud','Oud (Arabic)',[36,41,45,50,55,60]],['pipa','Pipa',[45,50,52,57]],['gtrdropd','Guitar (drop D)',[38,45,50,55,59,64]],
 ['gtrdadgad','Guitar (DADGAD)',[38,45,50,55,57,62]],['gtropeng','Guitar (open G)',[38,43,50,55,59,62]],['lapc6','Lap steel (C6)',[48,52,55,57,60,64]],['tenorgtr','Tenor guitar',[48,55,62,69]],['requinto','Requinto',[45,50,55,60,64,69]],
 ['russian7','Russian 7-string guitar',[38,43,47,50,55,59,62]],['bajosexto','Bajo sexto',[40,45,50,55,60,65]]];
 add.forEach(([id,,m])=>{FQ_INST[id]=m;});$('#fqInst').insertAdjacentHTML('beforeend',add.map(([id,n])=>`<option value="${id}">${n}</option>`).join(''));}
const FQ_CH=[['',[0,4,7]],['m',[0,3,7]],['7',[0,4,7,10]],['m7',[0,3,7,10]],['maj7',[0,4,7,11]]];
const fq={q:null,sel:{},found:new Set(),score:0,total:0,streak:0,busy:false};
const fqTune=()=>FQ_INST[$('#fqInst').value];
const FQF=()=>+$('#fqFrets').value||12;
const fqCell=(s,f)=>$(`#fqNeck [data-s="${s}"][data-f="${f}"]`);
function fqRender(){const tune=fqTune(),cols=`40px 46px repeat(${FQF()},minmax(0,1fr))`;let h='';
 for(let si=tune.length-1;si>=0;si--){h+=`<div class="sl">${SHARPN[mod12(tune[si])]}</div>`;for(let f=0;f<=FQF();f++)h+=`<button class="fc${f===0?' f0':''}" data-s="${si}" data-f="${f}" aria-label="${SHARPN[mod12(tune[si])]} string, fret ${f}"><span></span></button>`;}
 $('#fqNeck').style.gridTemplateColumns=cols;$('#fqNeck').innerHTML=h;
 $('#fqMk').style.gridTemplateColumns=cols;$('#fqMk').innerHTML='<span></span>'+Array.from({length:FQF()+1},(_,f)=>`<span${[3,5,7,9,12,15].includes(f)?' style="color:var(--accent);font-weight:700"':''}>${f}</span>`).join('');fqNames();}
function fqNames(){const tune=fqTune(),show=$('#fqNames').checked;document.querySelectorAll('#fqNeck .fc').forEach(c=>{const marked=['sel','good','bad','show'].some(k=>c.classList.contains(k));c.firstChild.textContent=show||marked?SHARPN[mod12(tune[+c.dataset.s]+(+c.dataset.f))]:'';c.classList.toggle('nm',show);});}
function fqMark(c,cls){if(c){c.classList.add(cls);}fqNames();}
function fqStats(){if(fq._t==null){fq._t=fq.total;fq._s=fq.score;}else if(fq.total>fq._t){statRec('fret',fq.score-fq._s,fq.total-fq._t,null);fq._t=fq.total;fq._s=fq.score;}$('#fqScore').textContent=fq.score+'/'+fq.total;$('#fqStreak').textContent=fq.streak;}
function fqNew(){fq.busy=false;fq.sel={};fq.found=new Set();document.querySelectorAll('#fqNeck .fc').forEach(c=>c.classList.remove('sel','good','bad','show'));fqNames();
 const mode=$('#fqMode').value,tune=fqTune(),pc=Math.floor(Math.random()*12);
 if(mode==='note'){const s=Math.floor(Math.random()*tune.length);fq.q={mode,pc,s};$('#fqQ').textContent=`Find ${SHARPN[pc]} on the ${SHARPN[mod12(tune[s])]} string`;}
 else if(mode==='all'){const targets=[];tune.forEach((o,s)=>{for(let f=0;f<=FQF();f++)if(mod12(o+f)===pc)targets.push(s+','+f);});fq.q={mode,pc,targets,wrong:0};$('#fqQ').textContent=`Find every ${SHARPN[pc]} (frets 0–${FQF()}): ${targets.length} to find`;}
 else{const ty=FQ_CH[Math.floor(Math.random()*(+$('#fqLevel').value?FQ_CH.length:2))];const pcs=ty[1].map(i=>mod12(pc+i));fq.q={mode,pc,pcs,req:ty[1].length>=4?pcs.filter((p,i)=>ty[1][i]!==7):pcs,name:SHARPN[pc]+ty[0]};
  $('#fqQ').textContent=`Build ${SHARPN[pc]}${ty[0]} (${pcs.map(p=>SHARPN[p]).join(' ')}): one note per string on at least 3 strings, then Check`;}
 $('#fqCheck').hidden=mode!=='chord';$('#fqMsg').innerHTML='&nbsp;';}
$('#fqNeck').addEventListener('click',e=>{const c=e.target.closest('.fc');if(!c||!fq.q||fq.busy)return;const s=+c.dataset.s,f=+c.dataset.f,tune=fqTune(),m=tune[s]+f,pc=mod12(m),q=fq.q;A.init();voice(m,{inst:'pluck',dur:1,vel:.6});
 if(q.mode==='note'){fq.busy=true;fq.total++;const ok=s===q.s&&pc===q.pc;
  if(ok){fq.score++;fq.streak++;fqMark(c,'good');$('#fqMsg').textContent='✓ Correct';}
  else{fq.streak=0;c.classList.add('bad');for(let ff=0;ff<=FQF();ff++)if(mod12(tune[q.s]+ff)===q.pc)fqCell(q.s,ff).classList.add('show');fqNames();$('#fqMsg').textContent=`✗ That's ${SHARPN[pc]}${s!==q.s?' on a different string':''}. The right spot is shown in teal.`;}
  fqStats();setTimeout(fqNew,ok?700:1900);}
 else if(q.mode==='all'){const k=s+','+f;
  if(pc===q.pc){if(!fq.found.has(k)){fq.found.add(k);fqMark(c,'good');}const left=q.targets.length-fq.found.size;$('#fqQ').textContent=`Find every ${SHARPN[q.pc]} (frets 0–${FQF()}): ${left} left`;
   if(!left){fq.busy=true;fq.total++;if(q.wrong<=1){fq.score++;fq.streak++;}else fq.streak=0;$('#fqMsg').textContent=`Found them all with ${q.wrong} wrong click${q.wrong===1?'':'s'}.`;fqStats();setTimeout(fqNew,1700);}}
  else{q.wrong++;fqMark(c,'bad');setTimeout(()=>{c.classList.remove('bad');fqNames();},600);}}
 else{if(fq.sel[s]===f){delete fq.sel[s];c.classList.remove('sel');}else{if(fq.sel[s]!=null)fqCell(s,fq.sel[s]).classList.remove('sel');fq.sel[s]=f;c.classList.add('sel');}fqNames();}});
$('#fqCheck').onclick=()=>{const q=fq.q;if(!q||q.mode!=='chord'||fq.busy)return;const tune=fqTune(),ent=Object.entries(fq.sel).map(([s,f])=>[+s,f]);
 if(ent.length<3){$('#fqMsg').textContent='Pick notes on at least 3 strings.';return;}
 const pcs=ent.map(([s,f])=>mod12(tune[s]+f)),bad=ent.filter(([s,f])=>!q.pcs.includes(mod12(tune[s]+f))),missing=q.req.filter(p=>!pcs.includes(p));
 fq.busy=true;fq.total++;A.init();const t=A.ctx.currentTime;ent.slice().sort((a,b)=>(tune[a[0]]+a[1])-(tune[b[0]]+b[1])).forEach(([s,f],k)=>voice(tune[s]+f,{inst:'pluck',when:t+k*.04,dur:1.6,vel:.55}));
 ent.forEach(([s,f])=>{const c=fqCell(s,f);c.classList.remove('sel');c.classList.add(q.pcs.includes(mod12(tune[s]+f))?'good':'bad');});fqNames();
 if(!bad.length&&!missing.length){fq.score++;fq.streak++;$('#fqMsg').textContent=`✓ That's a ${q.name} chord.`;setTimeout(fqNew,1700);}
 else{fq.streak=0;$('#fqMsg').textContent=`✗ ${bad.length?'The red notes are not in the chord. ':''}${missing.length?'Missing: '+missing.map(p=>SHARPN[p]).join(', ')+'. ':''}Press New question to try another.`;}
 fqStats();};
$('#fqNew').onclick=fqNew;$('#fqFrets').onchange=()=>{fqRender();fqNew();};$('#fqLefty').onchange=fqLefty;
function fqLefty(){const r=$('#fqLefty').checked?'rtl':'ltr';$('#fqNeck').style.direction=r;$('#fqMk').style.direction=r;}$('#fqInst').onchange=()=>{fqRender();fqNew();};$('#fqMode').onchange=fqNew;$('#fqLevel').onchange=fqNew;$('#fqNames').onchange=fqNames;
fqRender();fqStats();fqLefty();
hooks.fret={show(){if(!fq.q)fqNew();}};
});

