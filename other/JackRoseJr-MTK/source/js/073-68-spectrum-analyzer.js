// Produced by Jack Orville Rose Jr
/* ================= 68 SPECTRUM ANALYZER ================= */
$('#spSrc').insertAdjacentHTML('beforeend','<optgroup label="Test: waveforms at 220 Hz">'+Object.entries(WAVEFORMS).map(([k,v])=>`<option value="wv:${k}">Wave: ${v.name}</option>`).join('')+'</optgroup><optgroup label="Test: instruments">'+['piano','organ','violin','trumpet','flute','clarinet','oboe','altosax','choirah','glock','vibes','marimba','tubular','steeldrum','sitar','nylon','supersaw','acidbass','harmonica','bagpipe'].filter(k=>INSTR[k]).map(k=>`<option value="in:${k}">Instrument: ${INSTR[k].name}</option>`).join('')+'</optgroup>');
lazyTool('spectrum',()=>{
const sp={on:false,an:null,stream:null,nodes:[],raf:0,hold:null,mx:-1,gram:null};
function spStopSrc(){sp.nodes.forEach(n=>{try{n.stop&&n.stop();}catch(e){}try{n.disconnect();}catch(e){}});sp.nodes=[];if(sp.stream){sp.stream.getTracks().forEach(t=>t.stop());sp.stream=null;}if(sp.pianoT){clearInterval(sp.pianoT);sp.pianoT=0;}}
function spStop(){spStopSrc();sp.on=false;$('#spGo').textContent='▶ Start';$('#spGo').classList.remove('on');}
async function spStart(){A.init();spStopSrc();const c=A.ctx;if(!sp.an){sp.an=c.createAnalyser();sp.an.fftSize=8192;sp.an.smoothingTimeConstant=.6;sp.fd=new Float32Array(4096);sp.td=new Float32Array(8192);}sp.hold=null;$('#spMsg').textContent='';const s=$('#spSrc').value;
 if(s==='mic'){try{sp.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const src=c.createMediaStreamSource(sp.stream);src.connect(sp.an);sp.nodes.push(src);}catch(e){$('#spMsg').textContent='The microphone isn’t available here. Try a test sound, or open the HTML file directly.';return;}}
 else{const g=c.createGain();g.gain.value=.18;g.connect(sp.an);g.connect(A.master);sp.nodes.push(g);
  if(s.startsWith('wv:')){const o=c.createOscillator();setWave(o,s.slice(3));o.frequency.value=220;o.connect(g);o.start();sp.nodes.push(o);}
  else if(s.startsWith('in:')){const inst=s.slice(3),play=()=>{[57,64].forEach((m,i)=>voice(m,{inst,when:c.currentTime+i*.9,dur:.85,vel:.7,out:g}));};play();sp.pianoT=setInterval(play,1800);}
  else if(s==='saw'){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=220;o.connect(g);o.start();sp.nodes.push(o);}
  else if(s==='sweep'){const o=c.createOscillator();o.type='sine';const t=c.currentTime;o.frequency.setValueAtTime(40,t);for(let k=0;k<40;k++){o.frequency.exponentialRampToValueAtTime(k%2?40:8000,t+(k+1)*6);}o.connect(g);o.start();sp.nodes.push(o);}
  else if(s==='noise'){const n=c.createBufferSource();n.buffer=A.noise;n.loop=true;n.connect(g);n.start();sp.nodes.push(n);}
  else{const play=()=>{[48,55,64,67,72].forEach((m,i)=>voice(m,{when:c.currentTime+i*.02,dur:2.2,vel:.6,out:g}));};play();sp.pianoT=setInterval(play,2500);}}
 sp.on=true;$('#spGo').textContent='■ Stop';$('#spGo').classList.add('on');}
$('#spGo').onclick=()=>sp.on?spStop():spStart();$('#spSrc').onchange=()=>{if(sp.on)spStart();};$('#spHold').onchange=()=>{sp.hold=null;};$('#spView').onchange=()=>{sp.gram=null;};
const spCan=$('#spCan'),spCx=spCan.getContext('2d'),F0=30,F1=16000;
const fx=(f,w)=>40+Math.log(f/F0)/Math.log(F1/F0)*(w-50),xf=(x,w)=>F0*Math.pow(F1/F0,(x-40)/(w-50));
spCan.addEventListener('pointermove',e=>{sp.mx=e.offsetX;});spCan.addEventListener('pointerleave',()=>{sp.mx=-1;$('#spHover').textContent='–';});
function spDraw(){sp.raf=requestAnimationFrame(spDraw);const[w,h]=fitCanvas(spCan,spCx);const gram=$('#spView').value==='gram';
 if(sp.mx>=40){const f=xf(sp.mx,w),mf=69+12*Math.log2(f/440),n=Math.round(mf);$('#spHover').textContent=`${f<1000?f.toFixed(0)+' Hz':(f/1000).toFixed(2)+' kHz'} · ${noteName(n)}`;}
 if(!gram||!sp.on){spCx.fillStyle='#0b0b0b';spCx.fillRect(0,0,w,h);spCx.fillStyle='#555';spCx.font='11px JetBrains Mono,monospace';for(let o=1;o<=9;o++){const f=mtof(12*(o+1)),x=fx(f,w);if(x<40||x>w)continue;spCx.fillRect(x,0,1,h-14);spCx.fillText('C'+o,x+2,h-3);}
  if(!gram)for(let db=-20;db>=-100;db-=20){const y=(-db-10)/100*(h-16);spCx.fillRect(40,y,w-40,1);spCx.fillText(db+'',4,y+4);}}
 if(!sp.on||!sp.an){spCx.fillStyle='#8a8a8a';spCx.font='15px Archivo,sans-serif';spCx.fillText('Press Start',w/2-40,h/2);return;}
 const fd=sp.fd,sr=A.ctx.sampleRate,N=sp.an.fftSize;sp.an.getFloatFrequencyData(fd);sp.an.getFloatTimeDomainData(sp.td);
 if($('#spHold').checked){if(!sp.hold||sp.hold.length!==fd.length)sp.hold=Float32Array.from(fd);else for(let i=0;i<fd.length;i++)if(fd[i]>sp.hold[i])sp.hold[i]=fd[i];}
 let pk=-200,pi=0;for(let i=2;i<fd.length;i++)if(fd[i]>pk){pk=fd[i];pi=i;}
 let rms=0;for(let i=0;i<sp.td.length;i++)rms+=sp.td[i]*sp.td[i];rms=Math.sqrt(rms/sp.td.length);$('#spLvl').textContent=rms>0?(20*Math.log10(rms)).toFixed(0)+' dB':'–';
 const pf=pi*sr/N;$('#spPeak').textContent=pk>-90?`${pf<1000?pf.toFixed(0)+' Hz':(pf/1000).toFixed(2)+' kHz'}`:'–';
 const p=detectPitch(sp.td,sr);if(p&&p>40&&p<2000){const mf=69+12*Math.log2(p/440),n=Math.round(mf),c=Math.round((mf-n)*100);$('#spPitch').textContent=`${noteName(n)} ${c>0?'+':''}${c}¢`;}else $('#spPitch').textContent='–';
 if(gram){if(!sp.gram||sp.gram.width!==spCan.width||sp.gram.height!==spCan.height){sp.gram=document.createElement('canvas');sp.gram.width=spCan.width;sp.gram.height=spCan.height;}const g=sp.gram.getContext('2d'),W=sp.gram.width,H=sp.gram.height;g.drawImage(sp.gram,-2,0);
  for(let y=0;y<H;y++){const f=F0*Math.pow(F1/F0,1-y/H),i=Math.min(fd.length-1,Math.round(f*N/sr)),v=Math.max(0,Math.min(1,(fd[i]+100)/80));g.fillStyle=`rgb(${Math.round(255*Math.min(1,v*1.6))},${Math.round(176*v*v)},${Math.round(40*(1-v))})`;g.fillRect(W-2,y,2,1);}
  spCx.drawImage(sp.gram,0,0,w,h);return;}
 const plot=(arr,col)=>{spCx.strokeStyle=col;spCx.lineWidth=1.6;spCx.beginPath();let first=true;for(let x=40;x<w;x+=1){const f=xf(x,w),i=Math.min(arr.length-1,Math.max(1,Math.round(f*N/sr))),y=(-arr[i]-10)/100*(h-16);if(first){spCx.moveTo(x,y);first=false;}else spCx.lineTo(x,y);}spCx.stroke();};
 if(sp.hold)plot(sp.hold,'rgba(63,208,201,.6)');plot(fd,'#ffb000');if(pk>-90){spCx.fillStyle='#fff';spCx.fillRect(fx(pf,w),0,1,h-14);}}
stoppers.push(spStop);
hooks.spectrum={toggle:()=>$('#spGo').click(),show(){cancelAnimationFrame(sp.raf);spDraw();},hide(){cancelAnimationFrame(sp.raf);spStop();}};
});

