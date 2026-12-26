// Produced by Jack Orville Rose Jr
/* ================= 121 NOISE & BINAURAL TONES ================= */
lazyTool('noise',()=>{
const nz={on:false,n:null,end:0,iv:0,raf:0};$('#bnCarV').textContent=$('#bnCar').value+' Hz';
function buf(c,col){const n=c.sampleRate*6,b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let b0=0,b1=0,b2=0,br=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(col==='pink'){b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.11;}else if(col==='brown'){br=(br+.02*w)/1.02;d[i]=br*3.5;}else d[i]=w*.5;}}return b;}
function build(){A.init();const c=A.ctx,N={};N.out=c.createGain();N.out.gain.value=0;N.out.gain.setTargetAtTime(1,c.currentTime,.5);N.an=c.createAnalyser();N.an.fftSize=1024;N.out.connect(N.an);N.out.connect(A.master);
 N.ng=c.createGain();N.lp=c.createBiquadFilter();N.lp.type='lowpass';N.ng.connect(N.lp);N.lp.connect(N.out);N.src=null;
 N.tg=c.createGain();N.tg.connect(N.out);N.L=c.createOscillator();N.R=c.createOscillator();N.mg=c.createChannelMerger(2);N.L.connect(N.mg,0,0);N.R.connect(N.mg,0,1);N.bg=c.createGain();N.mg.connect(N.bg);N.bg.connect(N.tg);
 N.iso=c.createOscillator();N.isoG=c.createGain();N.isoG.gain.value=0;N.iso.connect(N.isoG);N.isoG.connect(N.tg);N.lfo=c.createOscillator();N.lfo.type='square';N.lfoG=c.createGain();N.lfoG.gain.value=.5;N.lfo.connect(N.lfoG);N.isoMod=c.createConstantSource();N.isoMod.offset.value=.5;N.isoMod.connect(N.isoG.gain);N.lfoG.connect(N.isoG.gain);
 [N.L,N.R,N.iso,N.lfo,N.isoMod].forEach(o=>o.start());nz.n=N;noiseSrc();upd();}
function noiseSrc(){const N=nz.n,c=A.ctx;if(N.src){try{N.src.stop();}catch(e){}}N.src=c.createBufferSource();N.src.buffer=buf(c,$('#nzCol').value);N.src.loop=true;N.src.connect(N.ng);N.src.start();}
function upd(){const N=nz.n;if(!N)return;const t=A.ctx.currentTime,mode=$('#bnMode').value,car=+$('#bnCar').value,beat=+$('#bnBand').value;N.ng.gain.setTargetAtTime(+$('#nzVol').value/100,t,.1);N.lp.frequency.setTargetAtTime(+$('#nzTone').value,t,.1);
 N.L.frequency.setTargetAtTime(car-beat/2,t,.1);N.R.frequency.setTargetAtTime(car+beat/2,t,.1);N.iso.frequency.setTargetAtTime(car,t,.1);N.lfo.frequency.setTargetAtTime(beat,t,.1);const v=+$('#bnVol').value/100*.25;N.tg.gain.setTargetAtTime(mode==='off'?0:v,t,.2);N.bg.gain.setTargetAtTime(mode==='bin'?1:0,t,.1);N.isoMod.offset.setTargetAtTime(mode==='iso'?.5:0,t,.05);N.lfoG.gain.setTargetAtTime(mode==='iso'?.5:0,t,.05);$('#bnCarV').textContent=car+' Hz';}
function draw(){nz.raf=requestAnimationFrame(draw);const cv=$('#nzCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);if(!nz.n)return;const d=new Uint8Array(nz.n.an.frequencyBinCount);nz.n.an.getByteFrequencyData(d);const bw=w/120;for(let i=0;i<120;i++){const k=Math.floor(Math.pow(i/120,2)*d.length),v=d[k]/255;cx.fillStyle='#3fd0c9';cx.fillRect(i*bw,h-v*h,bw-1,v*h);}
 if(nz.end){const left=(nz.end-Date.now())/1000;$('#nzLeft').textContent=left>0?`Stops in ${fmtTime(left)}`:'';if(left<=0)stop();}}
function stop(){if(!nz.on)return;nz.on=false;cancelAnimationFrame(nz.raf);const N=nz.n,t=A.ctx.currentTime;N.out.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{try{[N.src,N.L,N.R,N.iso,N.lfo,N.isoMod].forEach(o=>o.stop());N.out.disconnect();}catch(e){}},2000);nz.n=null;nz.end=0;$('#nzLeft').textContent='';$('#nzPlay').textContent='▶ Start';$('#nzPlay').classList.remove('on');}
$('#nzPlay').onclick=()=>{if(nz.on){stop();return;}build();nz.on=true;const m=+$('#nzTimer').value;nz.end=m?Date.now()+m*60000:0;$('#nzPlay').textContent='■ Stop';$('#nzPlay').classList.add('on');cancelAnimationFrame(nz.raf);draw();};
['#nzVol','#nzTone','#bnCar','#bnVol'].forEach(id=>$(id).addEventListener('input',upd));['#bnMode','#bnBand'].forEach(id=>$(id).addEventListener('change',upd));$('#nzCol').onchange=()=>{if(nz.n)noiseSrc();};$('#nzTimer').onchange=()=>{const m=+$('#nzTimer').value;nz.end=nz.on&&m?Date.now()+m*60000:0;if(!m)$('#nzLeft').textContent='';};
stoppers.push(stop);
hooks.noise={toggle:()=>$('#nzPlay').click(),show(){if(nz.on){cancelAnimationFrame(nz.raf);draw();}},hide(){cancelAnimationFrame(nz.raf);}};
});

