// Produced by Jack Orville Rose Jr
/* ================= 77 BEAT SLICER ================= */
lazyTool('slicer',()=>{
const bs={buf:null,seq:[...Array(16).keys()].map(i=>({s:i,rev:false,mute:false,rpt:false})),sel:0,ph:-1,revCache:new Map(),bpm0:100};
function bsSliceBuf(i,rev){const b=bs.buf,n=Math.floor(b.length/16),key=i+'|'+rev;if(bs.revCache.has(key))return bs.revCache.get(key);const out=new AudioBuffer({length:n,sampleRate:b.sampleRate,numberOfChannels:b.numberOfChannels});
 for(let c=0;c<b.numberOfChannels;c++){const s=b.getChannelData(c).subarray(i*n,(i+1)*n),d=out.getChannelData(c);for(let k=0;k<n;k++)d[k]=rev?s[n-1-k]:s[k];const f=Math.min(64,n);for(let k=0;k<f;k++){d[k]*=k/f;d[n-1-k]*=k/f;}}bs.revCache.set(key,out);return out;}
function bsPlaySlice(i,t,rev,dur){if(!bs.buf)return;const b=bsSliceBuf(i,rev),s=A.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=(+$('#bsBpm').value||100)/bs.bpm0;const g=A.ctx.createGain();g.gain.value=.9;s.connect(g);g.connect(A.master);s.start(t,0,dur!=null?Math.min(b.duration,dur*s.playbackRate.value):undefined);}
function bsRender(){$('#bsSlices').innerHTML=Array.from({length:16},(_,i)=>`<button class="btn bss" data-sl="${i}">${i+1}</button>`).join('');
 $('#bsSeq').innerHTML=bs.seq.map((x,i)=>`<button class="btn bsq${i===bs.sel?' sel':''}${x.mute?' mute':''}" data-q="${i}">${x.mute?'–':x.s+1}${x.rev?'↺':''}${x.rpt?'×2':''}</button>`).join('');bsDraw();}
const bsCan=$('#bsWave'),bsCx=bsCan.getContext('2d');
function bsDraw(hl){const[w,h]=fitCanvas(bsCan,bsCx);bsCx.fillStyle='#0b0b0b';bsCx.fillRect(0,0,w,h);if(!bs.buf){bsCx.fillStyle='#777';bsCx.font='14px Archivo,sans-serif';bsCx.fillText('Load a loop or use the Drum Machine beat',12,h/2);return;}
 const d=bs.buf.getChannelData(0),per=Math.max(1,Math.floor(d.length/w));for(let x=0;x<w;x++){let lo=0,hi=0;for(let i=0;i<per;i+=Math.max(1,per>>6)){const v=d[x*per+i]||0;if(v<lo)lo=v;if(v>hi)hi=v;}bsCx.fillStyle=hl!=null&&Math.floor(x/w*16)===hl?'#fff':'#ffb000';bsCx.fillRect(x,h/2-hi*h*.45,1,Math.max(1,(hi-lo)*h*.45));}
 bsCx.fillStyle='#3fd0c9';for(let i=1;i<16;i++)bsCx.fillRect(Math.round(i/16*w),0,1,h);}
async function bsSet(buf,bpm0,label){bs.buf=buf;bs.bpm0=bpm0;bs.revCache.clear();$('#bsBpm').value=Math.round(bpm0);$('#bsInfo').textContent=label;bsRender();}
$('#bsFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{A.init();const b=await A.ctx.decodeAudioData(await f.arrayBuffer()),bars=+$('#bsBars').value,bpm=Math.round(bars*4*60/b.duration);await bsSet(b,bpm,`${f.name}: ${b.duration.toFixed(2)} s, about ${bpm} BPM as ${bars} bar${bars>1?'s':''}`);}catch(err){toast('That file couldn’t be read as audio');}};
$('#bsBars').onchange=()=>{if(bs.buf){const bars=+$('#bsBars').value;bs.bpm0=bars*4*60/bs.buf.duration;$('#bsBpm').value=Math.round(bs.bpm0);$('#bsInfo').textContent=`Treated as ${bars} bar${bars>1?'s':''}: about ${Math.round(bs.bpm0)} BPM`;}};
$('#bsDm').onclick=async()=>{$('#bsInfo').textContent='Rendering the Drum Machine beat…';const st=60/dm.bpm/4;try{const b=await renderOffline(16*st,()=>{for(let s=0;s<16;s++)playDrumCol(s,.0+s*st);});$('#bsBars').value='1';await bsSet(b,dm.bpm,`Drum Machine beat at ${dm.bpm} BPM`);}catch(e){$('#bsInfo').textContent='Couldn’t render the beat.';}};
$('#bsSlices').addEventListener('click',e=>{const b=e.target.closest('[data-sl]');if(!b)return;const i=+b.dataset.sl;A.init();if(bs.buf)bsPlaySlice(i,A.ctx.currentTime,false);bs.seq[bs.sel].s=i;bs.seq[bs.sel].mute=false;bs.sel=(bs.sel+1)%16;bsRender();});
$('#bsSeq').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;bs.sel=+b.dataset.q;bsRender();const x=bs.seq[bs.sel];if(bs.buf&&!x.mute){A.init();bsPlaySlice(x.s,A.ctx.currentTime,x.rev);}});
$('#bsRev').onclick=()=>{bs.seq[bs.sel].rev=!bs.seq[bs.sel].rev;bsRender();};$('#bsMute').onclick=()=>{bs.seq[bs.sel].mute=!bs.seq[bs.sel].mute;bsRender();};$('#bsRpt').onclick=()=>{bs.seq[bs.sel].rpt=!bs.seq[bs.sel].rpt;bsRender();};
$('#bsShuf').onclick=()=>{bs.seq.forEach((x,i)=>{x.s=i%4===0?i:Math.floor(Math.random()*16);x.rev=Math.random()<.12;x.rpt=Math.random()<.1;x.mute=false;});bsRender();};
$('#bsReset').onclick=()=>{bs.seq=[...Array(16).keys()].map(i=>({s:i,rev:false,mute:false,rpt:false}));bsRender();};
const bsStep=()=>60/Math.max(50,Math.min(200,+$('#bsBpm').value||100))*(+$('#bsBars').value)/4;
const bsClock=new Clock(()=>bsStep(),(s,t)=>{if(!bs.buf)return;const x=bs.seq[s%16];if(x.mute)return;if(x.rpt){bsPlaySlice(x.s,t,x.rev,bsStep()/2);bsPlaySlice(x.s,t+bsStep()/2,x.rev,bsStep()/2);}else bsPlaySlice(x.s,t,x.rev,bsStep());});
bsClock.onVisual=s=>{const i=s%16;document.querySelectorAll('#bsSeq .bsq').forEach((b,k)=>b.classList.toggle('ph',k===i));bsDraw(bs.seq[i].mute?null:bs.seq[i].s);};
bsClock.onStop=()=>{document.querySelectorAll('#bsSeq .ph').forEach(b=>b.classList.remove('ph'));bsDraw();};
{const o=bsClock.start.bind(bsClock);bsClock.start=()=>{if(!bs.buf){toast('Load a loop first');return;}o();};}
const bsToggle=bindPlay(bsClock,$('#bsPlay'),'▶ Play');window.addEventListener('resize',()=>{if(current==='slicer')bsDraw();});
bsRender();
hooks.slicer={toggle:bsToggle,show(){bsDraw();}};
});

