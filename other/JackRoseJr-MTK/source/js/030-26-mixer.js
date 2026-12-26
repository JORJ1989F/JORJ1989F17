// Produced by Jack Orville Rose Jr
/* ================= 26 MIXER ================= */
const MX_DELAYS=[['4','Whole note'],['3','Dotted half'],['2','Half note'],['1.3333','Half-note triplet'],['0.6667','Quarter-note triplet'],['0.3333','8th-note triplet'],['0.375','Dotted 1/16'],['0.1667','16th-note triplet'],['0.125','1/32'],['0.0833','32nd-note triplet'],['0.1875','Dotted 1/32'],['0.0625','1/64'],['2.5','Half + 1/8'],
 ...[[20,'Comb (20 ms)'],[30,'Doubling (30 ms)'],[40,'Doubling (40 ms)'],[50,'Short slap (50 ms)'],[60,'Slapback (60 ms)'],[70,'Slapback (70 ms)'],[80,'Slapback (80 ms)'],[90,'Slapback (90 ms)'],[100,'Rockabilly (100 ms)'],[110,'110 ms'],[120,'Slapback (120 ms)'],[130,'130 ms'],[150,'Short echo (150 ms)'],[175,'175 ms'],[200,'200 ms'],[225,'225 ms'],[250,'Echo (250 ms)'],[300,'300 ms'],[350,'350 ms'],[400,'Echo (400 ms)'],[450,'450 ms'],[500,'Half second'],[600,'600 ms'],[700,'700 ms'],[800,'800 ms'],[900,'900 ms'],[1000,'One second'],[1200,'1.2 seconds'],[1500,'1.5 seconds'],[2000,'Two seconds'],[2500,'Canyon (2.5 seconds)'],[2900,'Longest (2.9 seconds)']].map(([ms,n])=>['ms'+ms,n])];
const MX_CH=[['drums','Drums'],['melody','Melody'],['chords','Chords'],['bass','Bass'],['looper','Looper']];
const mx={ch:{},built:false,raf:0,st:store.get('mixer',{}),buf:new Float32Array(1024)};
if(!mx.st||typeof mx.st!=='object')mx.st={};
MX_CH.forEach(([id])=>{mx.st[id]=Object.assign({on:id!=='looper',vol:.8,pan:0,rev:.15,dly:0,mute:false,solo:false},mx.st[id]||{});});
mx.st.master=Object.assign({vol:.9,size:'medium',time:'0.75',fb:.35,lim:true},mx.st.master||{});
if(!mx.st.snaps||typeof mx.st.snaps!=='object')mx.st.snaps={};
const mxSave=()=>store.set('mixer',mx.st);
const mxBpm=()=>Math.max(40,Math.min(200,+$('#mxBpm').value||100));
const mxStep=()=>60/mxBpm()/4;
function mxBuild(){if(mx.built)return;const c=A.init();mx.built=true;
 mx.master=c.createGain();mx.mAn=c.createAnalyser();mx.mAn.fftSize=1024;mx.lim=c.createDynamicsCompressor();mx.master.connect(mx.lim);mx.lim.connect(mx.mAn);mx.mAn.connect(A.master);
 mx.rev=c.createConvolver();mx.revIn=c.createGain();mx.revIn.connect(mx.rev);mx.rev.connect(mx.master);
 mx.dly=c.createDelay(3);mx.dlyIn=c.createGain();mx.fb=c.createGain();mx.dlf=c.createBiquadFilter();mx.dlf.type='lowpass';mx.dlf.frequency.value=4500;
 mx.dlyIn.connect(mx.dly);mx.dly.connect(mx.dlf);mx.dlf.connect(mx.fb);mx.fb.connect(mx.dly);mx.dlf.connect(mx.master);
 MX_CH.forEach(([id])=>{const s={in:c.createGain(),vol:c.createGain(),gate:c.createGain(),pan:c.createStereoPanner(),an:c.createAnalyser(),rs:c.createGain(),ds:c.createGain()};s.an.fftSize=1024;
  s.in.connect(s.vol);s.vol.connect(s.gate);s.gate.connect(s.pan);s.pan.connect(s.an);s.an.connect(mx.master);s.pan.connect(s.rs);s.pan.connect(s.ds);s.rs.connect(mx.revIn);s.ds.connect(mx.dlyIn);mx.ch[id]=s;});
 mxApply();mxFx();}
function mxApply(){if(!mx.built)return;const t=A.ctx.currentTime,solo=MX_CH.some(([id])=>mx.st[id].solo&&mx.st[id].on);
 MX_CH.forEach(([id])=>{const s=mx.ch[id],v=mx.st[id];s.vol.gain.setTargetAtTime(v.vol,t,.02);s.pan.pan.setTargetAtTime(v.pan,t,.02);s.rs.gain.setTargetAtTime(v.rev,t,.02);s.ds.gain.setTargetAtTime(v.dly,t,.02);s.gate.gain.setTargetAtTime(v.mute||(solo&&!v.solo)?0:1,t,.01);});
 mx.master.gain.setTargetAtTime(mx.st.master.vol,t,.02);
 const L=mx.lim,on=mx.st.master.lim!==false;L.threshold.setValueAtTime(on?-6:0,t);L.knee.setValueAtTime(on?2:0,t);L.ratio.setValueAtTime(on?20:1,t);L.attack.setValueAtTime(.003,t);L.release.setValueAtTime(.12,t);}
function mxFx(){if(!mx.built)return;const c=A.ctx,beat=60/mxBpm(),M=mx.st.master;const dec={small:beat,medium:beat*2,large:beat*4}[M.size]||beat*2;
 let ir;if(REVERBS[M.size])ir=makeIR(c,REVERBS[M.size]);else{const len=Math.max(1,Math.floor((dec+.1)*c.sampleRate));ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);}}
 const tm=String(M.time),dt=tm.startsWith('ms')?+tm.slice(2)/1000:beat*+tm;mx.rev.buffer=ir;mx.dly.delayTime.setTargetAtTime(Math.min(2.9,dt),c.currentTime,.05);mx.fb.gain.setTargetAtTime(M.fb,c.currentTime,.02);}
function mxSrc(id){
 if(id==='drums'){const n=DM_ROWS.reduce((a,[r])=>a+dm.pat[r].filter(Boolean).length,0);return`Drum Machine: ${n} hits in the 16-step beat`;}
 if(id==='melody')return`Melody Maker: ${sq.cells.size} notes`;
 if(id==='chords')return cs.prog.length?`Chord Player: ${cs.prog.map(d=>cs.dia[d].sym).join(' ')}`:'Chord Player: empty';
 if(id==='bass')return`Bass Line Maker: ${Object.keys(bl.cells).length} notes over ${bl.ch.map(c=>c.sym).join(' ')}`;
 const n=lp.tr.reduce((a,tr)=>a+(tr.mute?0:tr.ev.length),0);return`Looper: ${n} notes in a ${$('#lpBars').value}-bar loop`;}
function mxStripsRender(){const M=mx.st.master;
 $('#mxStrips').innerHTML=MX_CH.map(([id,name])=>{const v=mx.st[id];return`<div class="strip${v.on?'':' off'}" data-id="${id}"><h3>${name}<input type="checkbox" data-k="on"${v.on?' checked':''} aria-label="Include ${name}"></h3><div class="src" id="mxSrc_${id}">${esc(mxSrc(id))}</div>
  <div class="fadwrap"><input type="range" class="fader" data-k="vol" min="0" max="1.2" step="0.01" value="${v.vol}" aria-label="${name} volume"><div class="meter"><i id="mxM_${id}"></i></div></div>
  <div class="kn"><label>Pan</label><input type="range" data-k="pan" min="-1" max="1" step="0.01" value="${v.pan}" aria-label="${name} pan"></div>
  <div class="kn"><label>Reverb</label><input type="range" data-k="rev" min="0" max="1" step="0.01" value="${v.rev}" aria-label="${name} reverb send"></div>
  <div class="kn"><label>Delay</label><input type="range" data-k="dly" min="0" max="1" step="0.01" value="${v.dly}" aria-label="${name} delay send"></div>
  <div class="ms"><button class="btn sm${v.mute?' on':''}" data-k="mute">Mute</button><button class="btn sm solo${v.solo?' on':''}" data-k="solo">Solo</button></div></div>`;}).join('')+
 `<div class="strip master" data-id="master"><h3>Master</h3><div class="src">Reverb and delay times follow the tempo.</div>
  <div class="fadwrap"><input type="range" class="fader" data-k="vol" min="0" max="1.2" step="0.01" value="${M.vol}" aria-label="Master volume"><div class="meter"><i id="mxM_master"></i></div></div>
  <div class="kn"><label>Reverb</label><select data-k="size" aria-label="Reverb size"><option value="small"${M.size==='small'?' selected':''}>Room (1/4)</option><option value="medium"${M.size==='medium'?' selected':''}>Hall (1/2)</option><option value="large"${M.size==='large'?' selected':''}>Huge (1 bar)</option>${Object.entries(REVERBS).map(([k,v])=>`<option value="${k}"${M.size===k?' selected':''}>${v.name}</option>`).join('')}</select></div>
  <div class="kn"><label>Delay</label><select data-k="time" aria-label="Delay time">${[['1','1/4'],['0.75','Dotted 1/8'],['0.5','1/8'],['0.25','1/16'],['1.5','Dotted 1/4']].concat(MX_DELAYS).map(([v,n])=>`<option value="${v}"${String(M.time)===v?' selected':''}>${n}</option>`).join('')}</select></div>
  <div class="kn"><label>Repeats</label><input type="range" data-k="fb" min="0" max="0.85" step="0.01" value="${M.fb}" aria-label="Delay feedback"></div>
  <label class="chk" style="min-height:32px;font-size:13px" title="Stops loud peaks from distorting"><input type="checkbox" data-k="lim"${M.lim!==false?' checked':''}> Limiter</label></div>`;
 mxSnapRender();}
$('#mxStrips').addEventListener('input',e=>{const k=e.target.dataset.k,strip=e.target.closest('.strip');if(!k||!strip)return;const id=strip.dataset.id,v=mx.st[id];
 if(k==='on'){v.on=e.target.checked;strip.classList.toggle('off',!v.on);}else if(k==='lim')v.lim=e.target.checked;else if(e.target.type==='range')v[k]=+e.target.value;else v[k]=e.target.value;
 if(id==='master'&&(k==='size'||k==='time'||k==='fb'))mxFx();mxApply();mxSave();});
$('#mxStrips').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const id=b.closest('.strip').dataset.id,k=b.dataset.k;mx.st[id][k]=!mx.st[id][k];b.classList.toggle('on',mx.st[id][k]);mxApply();mxSave();});
$('#mxBpm').addEventListener('change',mxFx);
const mxClock=new Clock(()=>mxStep(),(s,t)=>{const step=mxStep(),use=id=>mx.st[id].on?mx.ch[id].in:null;
 try{let d;
  if((d=use('drums'))){A.route=d;playDrumCol(s%16,t);}
  if((d=use('melody'))){A.route=d;const col=s%16;sq.rows.forEach((row,ri)=>{if(sq.cells.has(ri+','+col))voice(row.m,{inst:$('#sqInst').value,when:t,dur:step*.95,vel:.65});});}
  if((d=use('chords'))&&cs.prog.length){const per=+$('#cBeats').value*4;if(s%per===0){A.route=d;const ch=cs.dia[cs.prog[(s/per)%cs.prog.length]];playChord(ch.midis,t,{style:$('#cStyle').value,dur:per*step*.96,inst:$('#cInst').value,beat:step*4});}}
  if((d=use('bass'))){A.route=d;blPlay(s,t,$('#blInst').value,step);}
  if((d=use('looper'))){A.route=d;const L=lpBeats()*4,pos=s%L,b0=pos/4,b1=(pos+1)/4,bd=step*4;lp.tr.forEach(tr=>{if(tr.mute)return;tr.ev.forEach(ev=>{if(ev.b<b0||ev.b>=b1)return;const when=t+(ev.b-b0)*bd;if(ev.dr)DRUMS[ev.dr](when);else voice(ev.m,{inst:tr.inst,when,dur:Math.max(.08,ev.d*bd),vel:tr.vol});});});}
 }finally{A.route=null;}});
const mxToggle=bindPlay(mxClock,$('#mxPlay'),'▶ Play all');
{const orig=mxClock.start.bind(mxClock);mxClock.start=()=>{mxBuild();mxFx();MX_CH.forEach(([id])=>{const e=$('#mxSrc_'+id);if(e)e.textContent=mxSrc(id);});orig();};}
function mxMeters(){mx.raf=requestAnimationFrame(mxMeters);if(!mx.built)return;const lvl=an=>{an.getFloatTimeDomainData(mx.buf);let p=0;for(let i=0;i<mx.buf.length;i++){const a=Math.abs(mx.buf[i]);if(a>p)p=a;}const db=20*Math.log10(p+1e-6);return Math.max(0,Math.min(100,(db+48)/48*100));};
 MX_CH.forEach(([id])=>{const e=$('#mxM_'+id);if(e)e.style.height=lvl(mx.ch[id].an)+'%';});const m=$('#mxM_master');if(m)m.style.height=lvl(mx.mAn)+'%';}
function mxSnapRender(){const S=mx.st.snaps;$('#mxSnaps').innerHTML=['A','B','C'].map(k=>`<button class="btn sm${S[k]?'':' muted'}" data-snap="${k}" ${S[k]?'':'disabled'} title="${S[k]?'Recall snapshot '+k:'Empty'}">${k}</button><button class="btn sm" data-store="${k}" title="Store the current mix in ${k}">Store ${k}</button>`).join('');}
const mxSnapKeys=()=>MX_CH.map(([id])=>id).concat(['master']);
$('#mxSnaps').addEventListener('click',e=>{const s=e.target.closest('[data-snap]'),w=e.target.closest('[data-store]');
 if(w){const k=w.dataset.store,o={};mxSnapKeys().forEach(id=>{o[id]={...mx.st[id]};});mx.st.snaps[k]=o;mxSave();mxSnapRender();toast(`Stored the mix in ${k}`);return;}
 if(s){const o=mx.st.snaps[s.dataset.snap];if(!o)return;mxSnapKeys().forEach(id=>{if(o[id])mx.st[id]={...o[id]};});mxStripsRender();mxApply();mxFx();mxSave();toast(`Recalled ${s.dataset.snap}`);}});
mxStripsRender();
hooks.mixer={toggle:mxToggle,show(){MX_CH.forEach(([id])=>{const e=$('#mxSrc_'+id);if(e)e.textContent=mxSrc(id);});cancelAnimationFrame(mx.raf);mxMeters();},hide(){cancelAnimationFrame(mx.raf);}};

