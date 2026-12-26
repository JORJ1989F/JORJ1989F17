// Produced by Jack Orville Rose Jr
/* ================= 80 VOICE CHANGER ================= */
lazyTool('voice',()=>{
const VC_FX=[['robot','Robot','Metallic ring modulation'],['monster','Monster','An octave down'],['chip','Chipmunk','An octave up'],['harm','Harmony','Adds a 3rd and 5th above'],['radio','Old radio','Thin, crackly and distorted'],['echo','Canyon','Big echo and reverb']];
const vc={fx:'robot',on:false,src:null,stream:null,nodes:[],test:null,raf:0,buf:new Float32Array(1024)};
$('#vcFx').innerHTML=VC_FX.map(([k,n,d])=>`<button class="vcb${k===vc.fx?' on':''}" data-fx="${k}"><b>${n}</b><span>${d}</span></button>`).join('');
function vcModBuf(c,up){const L=4096,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=up?1-i/L:i/L;return b;}
function vcFadeBuf(c){const L=4096,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=Math.sin(Math.PI*i/L);return b;}
function vcShift(c,input,ratio,out,keep){const W=.1,f=Math.abs(ratio-1)/W,up=ratio>1,mb=vcModBuf(c,up),fb=vcFadeBuf(c),rate=f*4096/c.sampleRate,t=c.currentTime+.02;
 [0,.5].forEach(ph=>{const dl=c.createDelay(1),m=c.createBufferSource(),mg=c.createGain(),fs=c.createBufferSource(),fg=c.createGain();m.buffer=mb;m.loop=true;m.playbackRate.value=rate;mg.gain.value=W;m.connect(mg);mg.connect(dl.delayTime);fs.buffer=fb;fs.loop=true;fs.playbackRate.value=rate;fg.gain.value=0;fs.connect(fg.gain);
  input.connect(dl);dl.connect(fg);fg.connect(out);const off=ph*mb.duration;m.start(t,off);fs.start(t,off);keep.push(dl,m,mg,fs,fg);});}
function vcBuild(){const c=A.init();vcTear();const inp=c.createGain(),wet=c.createGain(),dry=c.createGain(),out=c.createGain(),an=c.createAnalyser();an.fftSize=1024;const amt=+$('#vcAmt').value/100;wet.gain.value=amt;dry.gain.value=vc.fx==='harm'||vc.fx==='echo'?1:1-amt;out.gain.value=+$('#vcVol').value/100;
 inp.connect(dry);dry.connect(out);wet.connect(out);out.connect(an);an.connect(A.master);const K=[inp,wet,dry,out,an];vc.in=inp;vc.out=out;vc.wet=wet;vc.dry=dry;vc.an=an;
 if(vc.fx==='robot'){const rm=c.createGain(),o=c.createOscillator();o.frequency.value=50;o.type='sine';rm.gain.value=0;o.connect(rm.gain);inp.connect(rm);const ws=c.createWaveShaper(),n=1024,cu=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;cu[i]=Math.tanh(3*x);}ws.curve=cu;rm.connect(ws);ws.connect(wet);o.start();K.push(rm,o,ws);}
 else if(vc.fx==='monster'||vc.fx==='chip'){const lp=c.createBiquadFilter();lp.type=vc.fx==='monster'?'lowpass':'highpass';lp.frequency.value=vc.fx==='monster'?3000:150;vcShift(c,inp,vc.fx==='monster'?.5:2,lp,K);lp.connect(wet);K.push(lp);}
 else if(vc.fx==='harm'){const g=c.createGain();g.gain.value=.6;vcShift(c,inp,Math.pow(2,4/12),g,K);vcShift(c,inp,Math.pow(2,7/12),g,K);g.connect(wet);K.push(g);}
 else if(vc.fx==='radio'){const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1600;bp.Q.value=1.2;const ws=c.createWaveShaper(),n=1024,cu=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;cu[i]=Math.tanh(6*x)*.7;}ws.curve=cu;inp.connect(bp);bp.connect(ws);ws.connect(wet);const ns=c.createBufferSource();ns.buffer=A.noise;ns.loop=true;const ng=c.createGain();ng.gain.value=.012;ns.connect(ng);ng.connect(wet);ns.start();K.push(bp,ws,ns,ng);}
 else{const dl=c.createDelay(2),fb=c.createGain(),cv=c.createConvolver();dl.delayTime.value=.42;fb.gain.value=.45;cv.buffer=mkIR(c,3);inp.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);inp.connect(cv);cv.connect(wet);K.push(dl,fb,cv);}
 vc.nodes=K;}
function vcTear(){vc.nodes.forEach(n=>{try{n.stop&&n.stop();}catch(e){}try{n.disconnect();}catch(e){}});vc.nodes=[];}
function vcConnect(){if(vc.src)vc.src.connect(vc.in);if(vc.test)vc.test.connect(vc.in);}
async function vcStart(){vcBuild();try{vc.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false}});vc.src=A.ctx.createMediaStreamSource(vc.stream);vcConnect();vc.on=true;$('#vcGo').textContent='■ Stop microphone';$('#vcGo').classList.add('on');$('#vcMsg').textContent='Live. Use headphones.';}
 catch(e){$('#vcMsg').textContent='The microphone isn’t available here. Try “Test with a built-in voice”, or open the HTML file directly.';vcTear();}}
function vcStop(){if(vc.stream)vc.stream.getTracks().forEach(t=>t.stop());vc.stream=null;if(vc.src){try{vc.src.disconnect();}catch(e){}vc.src=null;}vcTestStop();vcTear();vc.on=false;$('#vcGo').textContent='▶ Start microphone';$('#vcGo').classList.remove('on');}
function vcTestStop(){if(vc.testT){clearInterval(vc.testT);vc.testT=0;}if(vc.test){try{vc.test.disconnect();}catch(e){}vc.test=null;}$('#vcTest').textContent='▶ Test with a built-in voice';$('#vcTest').classList.remove('on');}
$('#vcTest').onclick=()=>{if(vc.test){vcTestStop();if(!vc.on)vcTear();return;}if(!vc.nodes.length)vcBuild();const c=A.ctx;vc.test=c.createGain();vc.test.gain.value=1;vcConnect();const sing=()=>{const t=c.currentTime;[57,60,64,62,60,57].forEach((m,i)=>{voice(m,{inst:'organ',when:t+i*.45,dur:.42,vel:.55,out:vc.test});});};sing();vc.testT=setInterval(sing,2900);$('#vcTest').textContent='■ Stop test';$('#vcTest').classList.add('on');};
$('#vcGo').onclick=()=>vc.on?vcStop():vcStart();
$('#vcFx').addEventListener('click',e=>{const b=e.target.closest('[data-fx]');if(!b)return;vc.fx=b.dataset.fx;document.querySelectorAll('#vcFx .vcb').forEach(x=>x.classList.toggle('on',x===b));if(vc.nodes.length){vcBuild();vcConnect();}});
['#vcAmt','#vcVol'].forEach(id=>$(id).addEventListener('input',()=>{if(!vc.nodes.length)return;const amt=+$('#vcAmt').value/100;vc.wet.gain.value=amt;vc.dry.gain.value=vc.fx==='harm'||vc.fx==='echo'?1:1-amt;vc.out.gain.value=+$('#vcVol').value/100;}));
const vcCan=$('#vcScope'),vcCx=vcCan.getContext('2d');
function vcDraw(){vc.raf=requestAnimationFrame(vcDraw);const[w,h]=fitCanvas(vcCan,vcCx);vcCx.fillStyle='#0b0b0b';vcCx.fillRect(0,0,w,h);if(!vc.an||!vc.nodes.length)return;vc.an.getFloatTimeDomainData(vc.buf);vcCx.strokeStyle='#3fd0c9';vcCx.lineWidth=2;vcCx.beginPath();for(let i=0;i<vc.buf.length;i++){const x=i/vc.buf.length*w,y=h/2-vc.buf[i]*h*.45;i?vcCx.lineTo(x,y):vcCx.moveTo(x,y);}vcCx.stroke();}
stoppers.push(vcStop);
hooks.voice={show(){cancelAnimationFrame(vc.raf);vcDraw();},hide(){cancelAnimationFrame(vc.raf);vcStop();}};
});

