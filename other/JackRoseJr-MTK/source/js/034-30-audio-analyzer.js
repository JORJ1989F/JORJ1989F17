// Produced by Jack Orville Rose Jr
/* ================= 30 AUDIO ANALYZER ================= */
lazyTool('audio',()=>{
const au={buf:null,peaks:null,url:null,el:new Audio(),a:null,b:null,drag:null,raf:0,slots:[null,null,null]};
au.el.preservesPitch=true;au.el.mozPreservesPitch=true;au.el.webkitPreservesPitch=true;au.el.preload='auto';
const auCan=$('#auWave'),auCx=auCan.getContext('2d');
const tfmt=(s,dec)=>{s=Math.max(0,s||0);const m=Math.floor(s/60),r=s-m*60;return`${m}:${dec?r.toFixed(1).padStart(4,'0'):String(Math.floor(r)).padStart(2,'0')}`;};
function fftIP(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
 for(let len=2;len<=n;len<<=1){const ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang),half=len>>1;for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let j=0;j<half;j++){const a=i+j,b=a+half,xr=re[b]*cr-im[b]*ci,xi=re[b]*ci+im[b]*cr;re[b]=re[a]-xr;im[b]=im[a]-xi;re[a]+=xr;im[a]+=xi;const t=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=t;}}}}
function auKey(mono,sr){const N=8192,re=new Float64Array(N),im=new Float64Array(N),win=new Float64Array(N),chroma=new Float64Array(12);for(let i=0;i<N;i++)win[i]=.5-.5*Math.cos(2*Math.PI*i/(N-1));
 const bin=new Int8Array(N/2).fill(-1);for(let k=1;k<N/2;k++){const f=k*sr/N;if(f>=55&&f<=2000)bin[k]=mod12(Math.round(12*Math.log2(f/440))+69);}
 const maxS=Math.min(mono.length,sr*150),hop=Math.max(N,Math.floor(maxS/180));
 for(let p=0;p+N<=maxS;p+=hop){for(let i=0;i<N;i++){re[i]=mono[p+i]*win[i];im[i]=0;}fftIP(re,im);for(let k=1;k<N/2;k++){const c=bin[k];if(c>=0)chroma[c]+=Math.sqrt(re[k]*re[k]+im[k]*im[k]);}}
 const MAJ_P=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],MIN_P=[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
 const corr=(x,y)=>{const mx_=x.reduce((a,b)=>a+b,0)/12,my=y.reduce((a,b)=>a+b,0)/12;let n=0,dx=0,dy=0;for(let i=0;i<12;i++){n+=(x[i]-mx_)*(y[i]-my);dx+=(x[i]-mx_)**2;dy+=(y[i]-my)**2;}return n/Math.sqrt(dx*dy||1);};
 const res=[];for(let k=0;k<12;k++){const rot=P=>Array.from({length:12},(_,i)=>P[mod12(i-k)]);res.push({k,minor:false,r:corr(chroma,rot(MAJ_P))},{k,minor:true,r:corr(chroma,rot(MIN_P))});}
 res.sort((a,b)=>b.r-a.r);return res;}
function auTempo(mono,sr){const hop=512,maxS=Math.min(mono.length,sr*120),n=Math.floor(maxS/hop);if(n<50)return 0;const env=new Float64Array(n);let prev=0;
 for(let i=0;i<n;i++){let s=0;const o=i*hop;for(let j=0;j<hop;j++){const v=mono[o+j]-prev;prev=mono[o+j];s+=v*v;}env[i]=Math.log(1e-7+s);}
 const d0=new Float64Array(n);for(let i=1;i<n;i++)d0[i]=Math.max(0,env[i]-env[i-1]);const on0=new Float64Array(n);let run=0;for(let i=0;i<n;i++){run+=d0[i];if(i>=16)run-=d0[i-16];on0[i]=Math.max(0,d0[i]-run/Math.min(i+1,16));}
 const K=[1,2,3,2,1],on=new Float64Array(n);for(let i=0;i<n;i++){let s=0;for(let k=0;k<5;k++){const q=i+k-2;if(q>=0&&q<n)s+=K[k]*on0[q];}on[i]=s/9;}
 const fps=sr/hop,res=[];for(let bpm=60;bpm<=200;bpm+=.5){const lag=60*fps/bpm,l0=Math.floor(lag),fr=lag-l0;let s=0;for(let i=0;i+l0+1<n;i++)s+=on[i]*(on[i+l0]*(1-fr)+on[i+l0+1]*fr);s/=Math.max(1,n-l0-1);res.push({bpm,raw:s,w:s*Math.exp(-.5*Math.pow(Math.log2(bpm/115)/.8,2))});}
 const best=res.reduce((a,b)=>b.w>a.w?b:a);if(!(best.raw>0))return 0;const win=res.filter(r=>Math.abs(r.bpm-best.bpm)<=6),mx=Math.max(...win.map(r=>r.raw)),top=win.filter(r=>r.raw>=.995*mx);
 return Math.round(top.reduce((a,r)=>a+r.bpm,0)/top.length);}
function auPeaks(){if(!au.buf)return;const w=Math.max(200,Math.round(auCan.clientWidth)),d=au.mono,per=Math.max(1,Math.floor(d.length/w)),pk=new Float32Array(w*2);
 for(let x=0;x<w;x++){let lo=0,hi=0;const o=x*per;for(let i=0;i<per;i+=Math.max(1,per>>8)){const v=d[o+i]||0;if(v<lo)lo=v;if(v>hi)hi=v;}pk[x*2]=lo;pk[x*2+1]=hi;}au.peaks=pk;au.pw=w;}
async function auLoad(file){if(!file)return;$('#auDropTxt').textContent=`Loading ${file.name}…`;A.init();
 try{const ab=await file.arrayBuffer();const buf=await A.ctx.decodeAudioData(ab);au.buf=buf;const n=buf.length,mono=new Float32Array(n);for(let c=0;c<buf.numberOfChannels;c++){const d=buf.getChannelData(c);for(let i=0;i<n;i++)mono[i]+=d[i]/buf.numberOfChannels;}au.mono=mono;}
 catch(e){$('#auDropTxt').textContent='That file could not be read. Try an MP3 or WAV file.';return;}
 if(au.url)URL.revokeObjectURL(au.url);au.url=URL.createObjectURL(file);au.el.src=au.url;au.a=au.b=null;au.slots=[null,null,null];auSlotsRender();$('#auLoopOn').checked=false;
 $('#auDropTxt').textContent=`${file.name} — drop another file to replace it`;$('#auStats').hidden=false;$('#auLen').textContent=tfmt(au.buf.duration);$('#auBpm').textContent='…';$('#auKey').textContent='…';$('#auBpmAlt').textContent='';$('#auKeyAlt').textContent='';$('#auLoop').textContent='none';$('#auPlay').disabled=false;
 auPeaks();setTimeout(()=>{const sr=au.buf.sampleRate,bpm=auTempo(au.mono,sr);$('#auBpm').textContent=bpm?`≈ ${bpm} BPM`:'unclear';$('#auBpmAlt').textContent=bpm?`or ${Math.round(bpm/2)} / ${bpm*2} if it feels half or double`:'';
  setTimeout(()=>{const ks=auKey(au.mono,sr),nm=x=>`${pretty((x.minor?MIN_KEYS:MAJ_KEYS)[x.k])} ${x.minor?'minor':'major'}`;$('#auKey').textContent=nm(ks[0]);$('#auKeyAlt').textContent=`next guess: ${nm(ks[1])}`;},30);},40);}
$('#auFile').onchange=e=>auLoad(e.target.files[0]);
const drop=$('#auDrop');['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over');}));['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over');}));
drop.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)auLoad(f);});
function auToggle(){if(!au.buf)return;if(au.el.paused){if(au.a!=null&&$('#auLoopOn').checked&&(au.el.currentTime<au.a||au.el.currentTime>=au.b))au.el.currentTime=au.a;au.el.play().catch(()=>toast('Playback was blocked; click Play again'));}else au.el.pause();}
au.el.addEventListener('play',()=>{$('#auPlay').textContent='❚❚ Pause';$('#auPlay').classList.add('on');});au.el.addEventListener('pause',()=>{$('#auPlay').textContent='▶ Play';$('#auPlay').classList.remove('on');});
$('#auPlay').onclick=auToggle;
function auSpeed(v){au.el.playbackRate=v/100;$('#auSpeed').value=v;$('#auSpeedV').textContent=v+'%';}
$('#auSpeed').addEventListener('input',e=>auSpeed(+e.target.value));document.querySelectorAll('#t-audio [data-sp]').forEach(b=>b.onclick=()=>auSpeed(+b.dataset.sp));
function auSetLoop(a,b){au.a=a;au.b=b;$('#auLoop').textContent=a==null?'none':`${tfmt(a,1)} – ${tfmt(b,1)}`;}
function auSlotsRender(){$('#auSlots').innerHTML=au.slots.map((s,i)=>s?`<button class="btn sm" data-slot="${i}" title="Recall loop ${i+1}">${i+1}: ${tfmt(s[0],1)}–${tfmt(s[1],1)}</button><button class="btn sm" data-slotx="${i}" aria-label="Forget loop ${i+1}">✕</button>`:`<button class="btn sm" data-slot="${i}" title="Save the current loop here">${i+1}: save</button>`).join('');}
$('#auSlots').addEventListener('click',e=>{const b=e.target.closest('[data-slot]'),x=e.target.closest('[data-slotx]');if(x){au.slots[+x.dataset.slotx]=null;auSlotsRender();return;}if(!b)return;const i=+b.dataset.slot,s=au.slots[i];
 if(s){auSetLoop(s[0],s[1]);$('#auLoopOn').checked=true;au.el.currentTime=s[0];}else{if(au.a==null){toast('Drag across the waveform to choose a loop first');return;}au.slots[i]=[au.a,au.b];toast(`Saved as loop ${i+1}`);}auSlotsRender();});
document.querySelectorAll('#t-audio [data-nudge]').forEach(b=>b.onclick=()=>{if(au.a==null||!au.buf){toast('Choose a loop first');return;}const[k,d]=b.dataset.nudge.split(','),st=+$('#auNudge').value*(+d),dur=au.buf.duration;let a=au.a,bb=au.b;if(k==='a')a=Math.max(0,Math.min(bb-.05,a+st));else bb=Math.min(dur,Math.max(a+.05,bb+st));auSetLoop(a,bb);if(k==='a')au.el.currentTime=a;});
auSlotsRender();
$('#auClear').onclick=()=>{auSetLoop(null,null);$('#auLoopOn').checked=false;};
const auX2t=x=>au.buf?Math.max(0,Math.min(au.buf.duration,x/auCan.clientWidth*au.buf.duration)):0;
auCan.addEventListener('pointerdown',e=>{if(!au.buf)return;auCan.setPointerCapture(e.pointerId);const x=e.offsetX;au.drag={x0:x,x1:x};});
auCan.addEventListener('pointermove',e=>{if(au.drag)au.drag.x1=e.offsetX;});
auCan.addEventListener('pointerup',()=>{const d=au.drag;au.drag=null;if(!d)return;if(Math.abs(d.x1-d.x0)<5){au.el.currentTime=auX2t(d.x0);return;}const a=auX2t(Math.min(d.x0,d.x1)),b=auX2t(Math.max(d.x0,d.x1));auSetLoop(a,b);$('#auLoopOn').checked=true;au.el.currentTime=a;});
function auDraw(){au.raf=requestAnimationFrame(auDraw);const[w,h]=fitCanvas(auCan,auCx);auCx.fillStyle='#0b0b0b';auCx.fillRect(0,0,w,h);
 if(!au.buf){auCx.fillStyle='#8a8a8a';auCx.font='15px Archivo,system-ui,sans-serif';auCx.textAlign='center';auCx.fillText('The waveform appears here once a file is loaded',w/2,h/2);auCx.textAlign='left';return;}
 if(!au.peaks||au.pw!==Math.round(w))auPeaks();const dur=au.buf.duration,T=au.el.currentTime;
 if($('#auLoopOn').checked&&au.a!=null&&!au.el.paused&&T>=au.b)au.el.currentTime=au.a;
 const sel=au.drag?[Math.min(au.drag.x0,au.drag.x1),Math.max(au.drag.x0,au.drag.x1)]:au.a!=null?[au.a/dur*w,au.b/dur*w]:null;
 if(sel){auCx.fillStyle='rgba(63,208,201,.18)';auCx.fillRect(sel[0],0,sel[1]-sel[0],h);auCx.fillStyle='#3fd0c9';auCx.fillRect(sel[0],0,2,h);auCx.fillRect(sel[1]-2,0,2,h);}
 const px=T/dur*w;for(let x=0;x<au.pw;x++){const lo=au.peaks[x*2],hi=au.peaks[x*2+1];auCx.fillStyle=x<px?'#ffb000':'#7a5a12';auCx.fillRect(x,h/2-hi*h*.46,1,Math.max(1,(hi-lo)*h*.46));}
 auCx.fillStyle='#fff';auCx.fillRect(Math.round(px),0,2,h);$('#auTime').textContent=`${tfmt(T,1)} / ${tfmt(dur)}`;}
window.addEventListener('resize',()=>{au.peaks=null;});
stoppers.push(()=>au.el.pause());
hooks.audio={toggle:auToggle,show(){cancelAnimationFrame(au.raf);auDraw();},hide(){cancelAnimationFrame(au.raf);}};
});

