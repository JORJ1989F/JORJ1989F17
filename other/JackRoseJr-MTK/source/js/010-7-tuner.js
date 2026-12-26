// Produced by Jack Orville Rose Jr
/* ================= 7 TUNER ================= */
const TU_PRESETS={chromatic:['Chromatic (any note)',[69]],guitar:['Guitar (standard)',[40,45,50,55,59,64]],dropd:['Guitar (drop D)',[38,45,50,55,59,64]],dropc:['Guitar (drop C)',[36,43,48,53,57,62]],half:['Guitar (half step down)',[39,44,49,54,58,63]],dadgad:['Guitar (DADGAD)',[38,45,50,55,57,62]],openg:['Guitar (open G)',[38,43,50,55,59,62]],opend:['Guitar (open D)',[38,45,50,54,57,62]],opene:['Guitar (open E)',[40,47,52,56,59,64]],bass5:['Bass (5-string)',[23,28,33,38,43]],bass:['Bass (4-string)',[28,33,38,43]],uke:['Ukulele (GCEA)',[67,60,64,69]],violin:['Violin',[55,62,69,76]],cello:['Cello',[36,43,50,57]]};
const TU_GRP=[['Common',Object.keys(TU_PRESETS)],['Guitar tunings',GTR6.map(([id,n,m])=>{TU_PRESETS['g_'+id]=['Guitar: '+n,m];return'g_'+id;})]].concat(TUN_MORE.map(([g,L])=>[g,L.map(([id,n,m])=>{TU_PRESETS['t_'+id]=[n,m];return't_'+id;})]));
$('#tuPreset').innerHTML=TU_GRP.map(([g,ids])=>`<optgroup label="${g}">`+ids.map(k=>`<option value="${k}"${k==='guitar'?' selected':''}>${TU_PRESETS[k][0]}</option>`).join('')+'</optgroup>').join('');
const tu={on:false,stream:null,src:null,an:null,buf:null,raf:0,last:0,smooth:0,silent:0};
const tuA4=()=>{const v=+$('#tuA4').value;return v>=415&&v<=466?v:440;};
function tuStrings(){const[,notes]=TU_PRESETS[$('#tuPreset').value];$('#tuStrings').innerHTML='<span class="lbl" style="align-self:center">Reference tones:</span>'+notes.map(m=>`<button class="btn" data-m="${m}">${pretty(noteName(m).replace('♯','#'))}</button>`).join('');}
$('#tuStrings').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;voice(+b.dataset.m,{inst:'pluck',freq:mtof(+b.dataset.m,tuA4()),dur:2.4});});
$('#tuPreset').onchange=tuStrings;
function detectPitch(buf,sr){
 const N=buf.length;let rms=0;for(let i=0;i<N;i++)rms+=buf[i]*buf[i];if(Math.sqrt(rms/N)<.008)return-1;
 const minLag=Math.floor(sr/1400),maxLag=Math.min(Math.floor(sr/26),N>>1),W=N-maxLag;const d=new Float32Array(maxLag+2);
 for(let tau=1;tau<=maxLag+1;tau++){let s=0;for(let i=0;i<W;i++){const x=buf[i]-buf[i+tau];s+=x*x;}d[tau]=s;}
 let run=0;for(let tau=1;tau<=maxLag+1;tau++){run+=d[tau];d[tau]=run?d[tau]*tau/run:1;}
 let tau=-1;for(let t=minLag;t<=maxLag;t++){if(d[t]<.12){while(t+1<=maxLag&&d[t+1]<d[t])t++;tau=t;break;}}
 if(tau<0){let mv=1e9;for(let t=minLag;t<=maxLag;t++)if(d[t]<mv){mv=d[t];tau=t;}if(mv>.3)return-1;}
 const a=d[tau-1],b=d[tau],c=d[tau+1],den=a+c-2*b;let T=tau;if(den>0)T=tau+(a-c)/(2*den);
 return sr/T;
}
function tuShow(f){
 const needle=$('#tuNeedle');document.querySelectorAll('#tuStrings .btn').forEach(b=>b.classList.remove('on'));
 if(!f){$('#tuNote').textContent='–';$('#tuOct').textContent='';$('#tuFreq').textContent='— Hz';$('#tuCents').textContent='0¢';needle.style.left='50%';needle.className='needle';$('#tuMsg').textContent=tu.on?'Listening… play a single note.':'';return;}
 const mf=69+12*Math.log2(f/tuA4());const preset=$('#tuPreset').value;let target=Math.round(mf);
 if(preset!=='chromatic'){const notes=TU_PRESETS[preset][1];target=notes.reduce((b,m)=>Math.abs(m-mf)<Math.abs(b-mf)?m:b,notes[0]);const btn=$(`#tuStrings [data-m="${target}"]`);if(btn)btn.classList.add('on');}
 const cents=Math.round((mf-target)*100);const shown=Math.max(-50,Math.min(50,cents));
 $('#tuNote').textContent=SHARPN[mod12(target)];$('#tuOct').textContent=Math.floor(target/12)-1;$('#tuFreq').textContent=f.toFixed(1)+' Hz';$('#tuCents').textContent=(cents>0?'+':'')+cents+'¢';
 needle.style.left=(50+shown)+'%';const ok=Math.abs(cents)<5;needle.className='needle '+(ok?'good':'off');
 $('#tuMsg').textContent=ok?'✓ In tune':Math.abs(cents)>300?'Far off — check which string you are playing':cents<0?'Too low — tune up':'Too high — tune down';
}
function tuLoop(){if(!tu.on)return;tu.raf=requestAnimationFrame(tuLoop);const now=performance.now();if(now-tu.last<55)return;tu.last=now;
 tu.an.getFloatTimeDomainData(tu.buf);const f=detectPitch(tu.buf,A.ctx.sampleRate);
 if(f>25&&f<2000){tu.smooth=tu.smooth&&Math.abs(f/tu.smooth-1)<.05?tu.smooth*.6+f*.4:f;tu.silent=0;tuShow(tu.smooth);}
 else if(++tu.silent>14){tu.smooth=0;tuShow(0);}}
async function tuStart(){
 A.init();$('#tuMsg').textContent='Asking for microphone…';
 try{tu.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});}
 catch(err){$('#tuMsg').textContent='The microphone isn’t available on this page (the browser or the page’s frame blocked it). Open the HTML file directly in Chrome or Edge, or host it on your own site, and allow the mic. The reference tones below work everywhere.';return;}
 tu.src=A.ctx.createMediaStreamSource(tu.stream);tu.an=A.ctx.createAnalyser();tu.an.fftSize=4096;tu.src.connect(tu.an);tu.buf=new Float32Array(tu.an.fftSize);
 tu.on=true;$('#tuStart').textContent='■ Stop tuner';$('#tuStart').classList.add('on');tuShow(0);tuLoop();}
function tuStop(){if(!tu.on&&!tu.stream)return;tu.on=false;cancelAnimationFrame(tu.raf);if(tu.stream)tu.stream.getTracks().forEach(t=>t.stop());tu.stream=null;if(tu.src){try{tu.src.disconnect();}catch(e){}}tu.src=null;$('#tuStart').textContent='Start tuner';$('#tuStart').classList.remove('on');tuShow(0);}
$('#tuStart').onclick=()=>tu.on?tuStop():tuStart();
function tuStage(on){$('.tuner').classList.toggle('stage',on);$('#tuStageX').hidden=!on;if(on&&!tu.on)tuStart();}
$('#tuStage').onclick=()=>tuStage(true);$('#tuStageX').onclick=()=>tuStage(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.tuner').classList.contains('stage'))tuStage(false);});
stoppers.push(tuStop);
tuStrings();tuShow(0);
hooks.tuner={hide(){tuStop();tuStage(false);}};

