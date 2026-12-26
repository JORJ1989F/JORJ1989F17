// Produced by Jack Orville Rose Jr
/* ================= 42 SONG FORM QUIZ ================= */
lazyTool('form',()=>{
const FORM_T=[['Intro','Verse','Chorus','Verse','Chorus','Bridge','Chorus'],['Intro','Verse','Verse','Chorus','Bridge','Chorus','Outro'],['Verse','Chorus','Verse','Chorus','Bridge','Chorus','Outro'],['Intro','Verse','Chorus','Bridge','Chorus','Outro']];
const FORM_P={Intro:[0,4,0,4],Verse:[0,5,3,4],Chorus:[3,0,4,5],Bridge:[5,3,1,4],Outro:[3,4,0,0]};
const FORM_C={Intro:'#5b8def',Verse:'#3fd0c9',Chorus:'#ffb000',Bridge:'#ff7a59',Outro:'#9a9a9a'};
const FORM_L=['Intro','Verse','Chorus','Bridge','Outro'];
const fm={song:null,marks:[],t0:0,results:[],raf:0};
$('#fmBtns').innerHTML=FORM_L.map((l,i)=>`<button class="btn" data-l="${l}" style="border-top:4px solid ${FORM_C[l]}">${l}<br><span class="muted mono" style="font-size:12px">${i+1}</span></button>`).join('');
function fmMotif(){return Array.from({length:6},(_,i)=>({st:[0,3,6,8,10,12][i],ti:Math.floor(Math.random()*3),up:Math.random()<.3?1:0}));}
function fmGen(){const T=FORM_T[Math.floor(Math.random()*FORM_T.length)],key=Math.floor(Math.random()*12);return{T,key,dia:diatonic(key,'major',3),mv:fmMotif(),mc:fmMotif(),mb:fmMotif(),bars:4};}
const fmStep=()=>60/Math.max(90,Math.min(170,+$('#fmBpm').value||128))/4;
const FM_HINT={Intro:'Just a soft pad, no full beat yet.',Verse:'Rim clicks, electric piano and a quieter tune.',Chorus:'A crash, claps and strummed chords: the fullest part, with the catchiest tune.',Bridge:'Ride cymbal, a bell tune and chords you have not heard yet.',Outro:'The beat drops out and the pads fade.'};
const fmClock=new Clock(()=>fmStep(),(s,t)=>{if(fm.replay){const per=fm.song.bars*16;if(s>=per){if(!fm.ending){fm.ending=true;setTimeout(()=>fmClock.stop(),Math.max(0,(t-A.ctx.currentTime)*1000)+200);}return;}fmStepFn(s+fm.replay.si*per,t);return;}fmStepFn(s,t);});
function fmStepFn(s,t){const S=fm.song,per=S.bars*16,si=Math.floor(s/per);if(s===0)fm.t0=t;
 if(!fm.replay&&s%per===0&&si<S.T.length&&$('#fmHint').checked){const sec=S.T[si];fm.hinted=true;setTimeout(()=>{if(fmClock.running)$('#fmHintTx').textContent=`New section: ${FM_HINT[sec]}`;},Math.max(0,(t-A.ctx.currentTime)*1000));}
 if(si>=S.T.length){if(!fm.ending){fm.ending=true;setTimeout(()=>{fmClock.stop();fmEnd();},Math.max(0,(t-A.ctx.currentTime)*1000)+300);}return;}
 const sec=S.T[si],bar=Math.floor((s%per)/16),st=s%16,ch=S.dia[FORM_P[sec][bar]],step=fmStep();
 if(sec==='Intro'||sec==='Outro'){if(st===0)ch.midis.forEach(m=>voice(m+12,{inst:'pad',when:t,dur:16*step*.98,vel:sec==='Outro'?.3-bar*.05:.3}));if(st%4===0)noiseHit(t,{type:'highpass',freq:7500,vol:.15,dec:.04});if(sec==='Intro'&&bar>=2&&st%4===0)DRUMS.kick(t);return;}
 if(sec==='Verse'){if(st%2===0)DRUMS.hat(t);if(st===0||st===8)DRUMS.kick(t);if(st===4||st===12)DRUMS.rim(t);if(st%4===0)voice(ch.midis[0]-12,{inst:'bass',when:t,dur:step*3.6,vel:.7});if(st===0)ch.midis.forEach(m=>voice(m,{inst:'epiano',when:t,dur:16*step*.95,vel:.28}));}
 if(sec==='Chorus'){if(st===0&&bar===0)DRUMS.crash(t);if(st%2===0)(st%4===2?DRUMS.ohat:DRUMS.hat)(t);if(st%4===0)DRUMS.kick(t);if(st===4||st===12){DRUMS.snare(t);DRUMS.clap(t);}if(st%2===0)voice(ch.midis[0]-12,{inst:'bass',when:t,dur:step*1.8,vel:.75});if(st%4===0)playChord(ch.midis.map(m=>m+12),t,{style:'strum',dur:step*3.6,inst:'pluck'});}
 if(sec==='Bridge'){if(st===0)DRUMS.kick(t);if(st===8)DRUMS.snare(t);if(st%4===0)DRUMS.ride(t);if(st===0)ch.midis.forEach(m=>voice(m+12,{inst:'pad',when:t,dur:16*step*.98,vel:.32}));if(st===0||st===10)voice(ch.midis[0]-12,{inst:'bass',when:t,dur:step*5,vel:.7});}
 const mot=sec==='Verse'?S.mv:sec==='Chorus'?S.mc:S.mb,oct=sec==='Chorus'?24:12;mot.forEach(n=>{if(n.st===st)voice(ch.midis[n.ti]+oct+12*n.up,{inst:sec==='Bridge'?'bell':'synth',when:t,dur:step*1.7,vel:sec==='Chorus'?.55:.4});});}
fmClock.onStop=()=>{cancelAnimationFrame(fm.raf);$('#fmGo').textContent='▶ Start a song';$('#fmGo').classList.remove('on');if(fm.replay){fm.replay=null;document.querySelectorAll('#fmLine .blk.on').forEach(b=>b.classList.remove('on'));}};
$('#fmLine').addEventListener('click',e=>{const b=e.target.closest('.blk[data-si]');if(!b||!fm.song)return;if(fmClock.running&&!fm.replay)return;fmClock.stop();A.init();fm.replay={si:+b.dataset.si};fm.ending=false;b.classList.add('on');fmClock.start();$('#fmGo').textContent='■ Stop';$('#fmGo').classList.add('on');});
function fmTotal(){return fm.song.T.length*fm.song.bars*16*fmStep();}
function fmAnim(){fm.raf=requestAnimationFrame(fmAnim);if(!fmClock.running)return;const el_=Math.max(0,A.ctx.currentTime-fm.t0),tot=fmTotal();$('#fmPh').style.left=Math.min(100,el_/tot*100)+'%';$('#fmTime').textContent=`${Math.floor(el_/60)}:${String(Math.floor(el_%60)).padStart(2,'0')} / ${Math.floor(tot/60)}:${String(Math.round(tot%60)).padStart(2,'0')}`;}
function fmDraw(reveal){const tot=fmTotal(),secDur=tot/fm.song.T.length;let h=`<div class="ph" id="fmPh" style="left:${reveal?100:0}%"></div>`;
 if(reveal)h+=fm.song.T.map((s,i)=>`<div class="blk" data-si="${i}" title="Click to hear this ${s} again" style="cursor:pointer;left:${i*secDur/tot*100}%;width:${secDur/tot*100}%;background:${FORM_C[s]}">${s}</div>`).join('');
 else h+='<div class="blk" style="left:0;width:100%;background:#262626;color:#777">Sections are hidden until the end</div>';
 h+=fm.marks.map(m=>`<div class="mk ${m.res||''}" style="left:${Math.min(97,m.t/tot*100)}%">${m.l}</div>`).join('');$('#fmLine').innerHTML=h;}
function fmMark(l){if(!fmClock.running||!fm.song||fm.replay)return;const t=A.ctx.currentTime-fm.t0;if(t<0)return;fm.marks.push({t,l});fmDraw(false);toneHit(A.ctx.currentTime,1200,1200,.03,.12,'sine');}
function fmEnd(){const S=fm.song,secDur=fmTotal()/S.T.length;let hit=0;const used=new Set();
 S.T.forEach((sec,i)=>{const st=i*secDur;let best=-1,bd=1e9;fm.marks.forEach((m,j)=>{if(used.has(j)||m.l!==sec)return;const d=m.t-st;if(d>-1.5&&d<3&&Math.abs(d)<bd){bd=Math.abs(d);best=j;}});if(best>=0){used.add(best);hit++;fm.marks[best].res='good';}});
 fm.marks.forEach((m,j)=>{if(!used.has(j))m.res='bad';});const extra=fm.marks.length-used.size,score=Math.max(0,Math.round(100*(hit-extra*.5)/S.T.length));fm.results.push(score);statScore('form',score);
 fmDraw(true);$('#fmLast').textContent=score+'%';$('#fmAvg').textContent=Math.round(fm.results.reduce((a,b)=>a+b,0)/fm.results.length)+'%';
 $('#fmMsg').textContent=`${score}%${fm.hinted?' (with hints)':''}: you caught ${hit} of ${S.T.length} section starts${extra?`, with ${extra} wrong or extra mark${extra>1?'s':''}`:''}. The song was ${S.T.join(' → ')}. Click a section to hear it again.`;$('#fmHintTx').textContent='';}
$('#fmGo').onclick=()=>{if(fmClock.running){fmClock.stop();$('#fmMsg').textContent='Stopped.';return;}A.init();fm.song=fmGen();fm.marks=[];fm.ending=false;fm.replay=null;fm.hinted=false;$('#fmHintTx').textContent='';fmDraw(false);$('#fmMsg').textContent='Listening… mark each new section as it starts.';fmClock.start();$('#fmGo').textContent='■ Stop';$('#fmGo').classList.add('on');cancelAnimationFrame(fm.raf);fmAnim();};
$('#fmBtns').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)fmMark(b.dataset.l);});
document.addEventListener('keydown',e=>{if(current!=='form'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[1-5]$/.test(e.key)){e.preventDefault();fmMark(FORM_L[+e.key-1]);}});
hooks.form={hide(){fmClock.stop();}};
});

