// Produced by Jack Orville Rose Jr
/* ================= 135 EQ EAR TRAINER ================= */
lazyTool('eqear',()=>{
const B0=[125,500,2000,8000],B1=[63,125,250,500,1000,2000,4000,8000,16000];
const eq={q:null,answered:false,score:0,total:0,src:null,flt:null,g:null,boosted:true,bufs:{}};
const bands=()=>+$('#eqLevel').value?B1:B0,lab=f=>f>=1000?(f/1000)+' kHz':f+' Hz';
async function srcBuf(kind){if(eq.bufs[kind])return eq.bufs[kind];A.init();let b;if(kind==='pink'){const c=A.ctx,n=c.sampleRate*4;b=c.createBuffer(1,n,c.sampleRate);const d=b.getChannelData(0);let b0=0,b1=0,b2=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.08;}}
 else{const bpm=100,st=60/bpm/4;b=await renderOffline(32*st,()=>{for(let s=0;s<32;s++){const t=s*st,c=s%16;if(kind==='drums')playDrumCol(c,t);else{if([0,8].includes(c))DRUMS.kick(t);if([4,12].includes(c))DRUMS.snare(t);if(c%2===0)DRUMS.hat(t);if(c===0){const ch=s<16?[48,52,55,60,64]:[45,52,57,60,64];ch.forEach(m=>voice(m,{inst:'epiano',when:t,dur:st*15,vel:.35}));voice(s<16?36:33,{inst:'bass',when:t,dur:st*7,vel:.8});voice(s<16?43:40,{inst:'bass',when:t+8*st,dur:st*7,vel:.7});}if(c%4===2)voice([72,74,76,79][(s/4|0)%4],{inst:'synth',when:t,dur:st*1.5,vel:.25});}}});}
 eq.bufs[kind]=b;return b;}
function stop(){if(eq.src){try{eq.src.stop();}catch(e){}eq.src=null;}$('#eqPlay').textContent='▶ Play';$('#eqPlay').classList.remove('on');}
async function start(){stop();const b=await srcBuf($('#eqSrc').value),c=A.ctx;eq.flt=c.createBiquadFilter();eq.flt.type='peaking';eq.flt.Q.value=1.4;eq.flt.frequency.value=eq.q||1000;eq.g=c.createGain();eq.g.gain.value=+$('#eqGain').value>0?.6:.9;eq.flt.connect(eq.g);eq.g.connect(A.master);setGain();eq.src=c.createBufferSource();eq.src.buffer=b;eq.src.loop=true;eq.src.connect(eq.flt);eq.src.start();$('#eqPlay').textContent='■ Stop';$('#eqPlay').classList.add('on');}
function setGain(){if(eq.flt)eq.flt.gain.setTargetAtTime(eq.boosted?+$('#eqGain').value:0,A.ctx.currentTime,.02);$('#eqAB').textContent=eq.boosted?'Now: boosted':'Now: flat';$('#eqAB').classList.toggle('on',eq.boosted);}
$('#eqNew').onclick=()=>{const B=bands();eq.q=B[Math.floor(Math.random()*B.length)];eq.answered=false;eq.boosted=true;$('#eqAns').innerHTML=B.map(f=>`<button class="btn" data-f="${f}">${lab(f)}</button>`).join('');$('#eqMsg').textContent=`Which band is ${+$('#eqGain').value>0?'boosted':'cut'}?`;$('#eqPlay').disabled=$('#eqAB').disabled=false;start();};
$('#eqPlay').onclick=()=>eq.src?stop():start();$('#eqAB').onclick=()=>{eq.boosted=!eq.boosted;setGain();};$('#eqSrc').onchange=()=>{if(eq.src)start();};
$('#eqAns').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b||!eq.q)return;if(eq.answered){if(eq.flt){eq.flt.frequency.setTargetAtTime(+b.dataset.f,A.ctx.currentTime,.02);eq.boosted=true;setGain();}else{eq.q=+b.dataset.f;start();}return;}eq.answered=true;eq.total++;const ok=+b.dataset.f===eq.q;stat('eqear',ok);if(ok){eq.score++;b.classList.add('good');}else{b.classList.add('bad');[...$('#eqAns').children].forEach(x=>{if(+x.dataset.f===eq.q)x.classList.add('good');});}$('#eqMsg').textContent=`${ok?'✓':'✗'} It was ${lab(eq.q)}. Click any band to hear it ${+$('#eqGain').value>0?'boosted':'cut'}.`;$('#eqScore').textContent=eq.score+'/'+eq.total;});
stoppers.push(stop);
hooks.eqear={hide:stop,toggle:()=>$('#eqAB').disabled?$('#eqNew').click():$('#eqAB').click()};
});

