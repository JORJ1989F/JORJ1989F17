// Produced by Jack Orville Rose Jr
/* ================= 88 TRANSCRIPTION HELPER ================= */
lazyTool('transcribe',()=>{
const tr={el:new Audio(),src:null,an:null,buf:null,peaks:null,a:null,b:null,drag:null,raf:0,fd:null,td:null,hist:[],last:null,lastT:0};tr.el.preservesPitch=true;tr.el.preload='auto';
const trCan=$('#trWave'),trCx=trCan.getContext('2d');
async function trLoad(f){if(!f)return;$('#trDropTxt').textContent=`Loading ${f.name}…`;A.init();try{const ab=await f.arrayBuffer();tr.buf=await A.ctx.decodeAudioData(ab.slice(0));}catch(e){$('#trDropTxt').textContent='That file couldn’t be read.';return;}
 if(tr.url)URL.revokeObjectURL(tr.url);tr.url=URL.createObjectURL(f);tr.el.src=tr.url;tr.el.playbackRate=+$('#trSpeed').value/100;
 if(!tr.src){tr.src=A.ctx.createMediaElementSource(tr.el);tr.an=A.ctx.createAnalyser();tr.an.fftSize=8192;tr.an.smoothingTimeConstant=.7;tr.src.connect(tr.an);tr.an.connect(A.master);tr.fd=new Float32Array(4096);tr.td=new Float32Array(8192);}
 tr.peaks=null;tr.a=tr.b=null;tr.hist=[];$('#trPlay').disabled=false;$('#trDropTxt').textContent=`${f.name}: drop another file to replace it`;}
$('#trFile').onchange=e=>trLoad(e.target.files[0]);const dz=$('#trDrop');['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over');}));['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over');}));dz.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)trLoad(f);});
$('#trPlay').onclick=()=>{if(!tr.buf)return;A.init();if(tr.el.paused){if($('#trLoop').checked&&tr.a!=null&&(tr.el.currentTime<tr.a||tr.el.currentTime>=tr.b))tr.el.currentTime=tr.a;tr.el.play().catch(()=>toast('Playback was blocked; click Play again'));}else tr.el.pause();};
tr.el.addEventListener('play',()=>{$('#trPlay').textContent='❚❚ Pause';$('#trPlay').classList.add('on');});tr.el.addEventListener('pause',()=>{$('#trPlay').textContent='▶ Play';$('#trPlay').classList.remove('on');});
$('#trSpeed').addEventListener('input',e=>{tr.el.playbackRate=+e.target.value/100;$('#trSpeedV').textContent=e.target.value+'%';});$('#trBack').onclick=()=>{tr.el.currentTime=Math.max(0,tr.el.currentTime-2);};
const x2t=x=>tr.buf?Math.max(0,Math.min(tr.buf.duration,x/trCan.clientWidth*tr.buf.duration)):0;
trCan.addEventListener('pointerdown',e=>{if(!tr.buf)return;trCan.setPointerCapture(e.pointerId);tr.drag={x0:e.offsetX,x1:e.offsetX};});trCan.addEventListener('pointermove',e=>{if(tr.drag)tr.drag.x1=e.offsetX;});
trCan.addEventListener('pointerup',()=>{const d=tr.drag;tr.drag=null;if(!d)return;if(Math.abs(d.x1-d.x0)<5){tr.el.currentTime=x2t(d.x0);return;}tr.a=x2t(Math.min(d.x0,d.x1));tr.b=x2t(Math.max(d.x0,d.x1));$('#trLoop').checked=true;tr.el.currentTime=tr.a;});
$('#trChroma').innerHTML=SHARPN.map((n,i)=>`<div><i id="trc${i}"></i><span>${n}</span></div>`).join('');
const trKb=makeKeyboard($('#trKb'),36,84,kbVoices(()=>'piano'));
function trDraw(){tr.raf=requestAnimationFrame(trDraw);const[w,h]=fitCanvas(trCan,trCx);trCx.fillStyle='#0b0b0b';trCx.fillRect(0,0,w,h);if(!tr.buf){trCx.fillStyle='#8a8a8a';trCx.font='15px Archivo,sans-serif';trCx.fillText('Load a recording to see it here',12,h/2);return;}
 if(!tr.peaks||tr.peaks.w!==Math.round(w)){const d=tr.buf.getChannelData(0),W=Math.round(w),per=Math.max(1,Math.floor(d.length/W)),p=new Float32Array(W);for(let x=0;x<W;x++){let m=0;for(let i=0;i<per;i+=Math.max(1,per>>7))m=Math.max(m,Math.abs(d[x*per+i]||0));p[x]=m;}tr.peaks={w:W,p};}
 const D=tr.buf.duration,T=tr.el.currentTime;if($('#trLoop').checked&&tr.a!=null&&!tr.el.paused&&T>=tr.b)tr.el.currentTime=tr.a;$('#trTime').textContent=`${Math.floor(T/60)}:${(T%60).toFixed(1).padStart(4,'0')}`;
 const sel=tr.drag?[Math.min(tr.drag.x0,tr.drag.x1),Math.max(tr.drag.x0,tr.drag.x1)]:tr.a!=null?[tr.a/D*w,tr.b/D*w]:null;if(sel){trCx.fillStyle='rgba(63,208,201,.18)';trCx.fillRect(sel[0],0,sel[1]-sel[0],h);}
 const px=T/D*w;for(let x=0;x<tr.peaks.w;x++){trCx.fillStyle=x<px?'#ffb000':'#7a5a12';trCx.fillRect(x,h/2-tr.peaks.p[x]*h*.46,1,Math.max(1,tr.peaks.p[x]*h*.92));}trCx.fillStyle='#fff';trCx.fillRect(Math.round(px),0,2,h);
 if(!tr.an||tr.el.paused)return;tr.an.getFloatFrequencyData(tr.fd);tr.an.getFloatTimeDomainData(tr.td);const sr=A.ctx.sampleRate,N=8192,ch=new Float32Array(12);for(let k=4;k<2000;k++){const f=k*sr/N;if(f<55||f>2000)continue;const v=Math.pow(10,tr.fd[k]/20);ch[mod12(Math.round(12*Math.log2(f/440))+69)]+=v*v;}
 const mx=Math.max(...ch)||1;ch.forEach((v,i)=>{$('#trc'+i).style.height=Math.round(Math.sqrt(v/mx)*100)+'%';});const top=[...ch.keys()].sort((a,b)=>ch[b]-ch[a]).slice(0,3).filter(i=>ch[i]>mx*.35);
 const f=detectPitch(tr.td,sr);let note=null;if(f&&f>40&&f<2000){const mf=69+12*Math.log2(f/440),n=Math.round(mf),c=Math.round((mf-n)*100);note=n;$('#trNote').textContent=`${noteName(n)}${Math.abs(c)>8?` ${c>0?'+':''}${c}¢`:''}`;}else $('#trNote').textContent='–';
 const hl=[];for(let m=36;m<=84;m++)if(top.includes(mod12(m)))hl.push(m);trKb.highlight(hl,note!=null&&note>=36&&note<=84?[note]:[]);
 const now=performance.now();if(note!=null&&note!==tr.last&&now-tr.lastT>120){tr.hist.push(noteName(note));if(tr.hist.length>14)tr.hist.shift();tr.last=note;tr.lastT=now;$('#trHist').textContent=tr.hist.join(' ');}}
stoppers.push(()=>tr.el.pause());
hooks.transcribe={toggle:()=>$('#trPlay').click(),show(){cancelAnimationFrame(tr.raf);trDraw();},hide(){cancelAnimationFrame(tr.raf);tr.el.pause();}};
});

