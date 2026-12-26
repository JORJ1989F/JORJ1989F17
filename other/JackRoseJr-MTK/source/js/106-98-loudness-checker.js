// Produced by Jack Orville Rose Jr
/* ================= 98 LOUDNESS CHECKER ================= */
lazyTool('loudness',()=>{
const TGT=[['Spotify',-14],['Apple Music',-16],['YouTube',-14],['Amazon Music',-14],['Tidal',-14],['Deezer',-15],['Podcasts (common target)',-16],['Broadcast, Europe (EBU R128)',-23],['Broadcast, US (ATSC A/85)',-24]];
$('#ldTarget').innerHTML=TGT.map(([n,v],i)=>`<option value="${i}">${n}: ${v} LUFS</option>`).join('');
const ld={buf:null,res:null,name:''};
function biq(x,fs,type,f0,G,Q){const K=Math.tan(Math.PI*f0/fs);let b0,b1,b2,a1,a2;const A_=Math.pow(10,G/40),w=2*Math.PI*f0/fs,cs=Math.cos(w),al=Math.sin(w)/(2*Q);
 if(type==='shelf'){const sA=Math.sqrt(A_),a0=(A_+1)-(A_-1)*cs+2*sA*al;b0=A_*((A_+1)+(A_-1)*cs+2*sA*al)/a0;b1=-2*A_*((A_-1)+(A_+1)*cs)/a0;b2=A_*((A_+1)+(A_-1)*cs-2*sA*al)/a0;a1=2*((A_-1)-(A_+1)*cs)/a0;a2=((A_+1)-(A_-1)*cs-2*sA*al)/a0;}
 else{const a0=1+al;b0=(1+cs)/2/a0;b1=-(1+cs)/a0;b2=(1+cs)/2/a0;a1=-2*cs/a0;a2=(1-al)/a0;}
 const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const xi=x[i],yi=b0*xi+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=xi;y2=y1;y1=yi;y[i]=yi;}return y;}
async function truePeak(buf){const sr=buf.sampleRate,up=sr*4<=384000?4:sr*2<=384000?2:1,ch=Math.min(2,buf.numberOfChannels),seg=Math.floor(sr*15),pad=Math.floor(sr*.01);let mx=0;if(up===1)return null;
 for(let s=0;s<buf.length;s+=seg){const a=Math.max(0,s-pad),b=Math.min(buf.length,s+seg+pad),len=b-a,sub=new AudioBuffer({length:len,sampleRate:sr,numberOfChannels:ch});for(let c=0;c<ch;c++)sub.copyToChannel(buf.getChannelData(c).subarray(a,b),c);
  const oc=new OfflineAudioContext(ch,len*up,sr*up),src=oc.createBufferSource();src.buffer=sub;src.connect(oc.destination);src.start();const r=await oc.startRendering();for(let c=0;c<ch;c++){const d=r.getChannelData(c);for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>mx)mx=v;}}}return mx;}
async function measure(buf){const fs=buf.sampleRate,ch=Math.min(2,buf.numberOfChannels),hop=Math.round(fs*.1),nh=Math.floor(buf.length/hop),E=new Float64Array(nh);let sp=0;
 for(let c=0;c<ch;c++){const x=buf.getChannelData(c);for(let i=0;i<x.length;i++){const v=Math.abs(x[i]);if(v>sp)sp=v;}const y=biq(biq(x,fs,'shelf',1500,4,Math.SQRT1_2),fs,'hp',38,0,.5);for(let h=0;h<nh;h++){let s=0;const o=h*hop;for(let i=0;i<hop;i++)s+=y[o+i]*y[o+i];E[h]+=s;}await new Promise(r=>setTimeout(r,0));}
 const L=z=>-0.691+10*Math.log10(z||1e-12),win=n=>{const z=[];for(let h=0;h+n<=nh;h++){let s=0;for(let k=0;k<n;k++)s+=E[h+k];z.push(s/(n*hop));}return z;};
 const blk=win(4),ga=blk.filter(z=>L(z)>-70);let I=-Infinity;if(ga.length){const rel=L(ga.reduce((a,b)=>a+b,0)/ga.length)-10,g2=ga.filter(z=>L(z)>rel);if(g2.length)I=L(g2.reduce((a,b)=>a+b,0)/g2.length);}
 const st=win(30),stL=st.map(L),sMax=stL.length?Math.max(...stL):-Infinity;let LRA=0;const sa=st.filter(z=>L(z)>-70);if(sa.length>1){const rel=L(sa.reduce((a,b)=>a+b,0)/sa.length)-20,v=sa.filter(z=>L(z)>rel).map(L).sort((a,b)=>a-b);if(v.length>1){const q=p=>v[Math.min(v.length-1,Math.max(0,Math.round(p*(v.length-1))))];LRA=q(.95)-q(.1);}}
 const tp=await truePeak(buf);return{I,sMax,LRA,sp,tp:tp==null?sp:Math.max(tp,sp),stL,dur:buf.duration};}
const db=v=>v>0?20*Math.log10(v):-Infinity,f1=v=>isFinite(v)?v.toFixed(1):'–∞';
function ldDraw(){const cv=$('#ldCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);const Y=v=>h-12-(Math.max(-40,Math.min(0,v))+40)/40*(h-24);cx.font='11px Archivo,sans-serif';
 for(let v=0;v>=-40;v-=10){cx.fillStyle='#2a2a2a';cx.fillRect(34,Y(v),w-34,1);cx.fillStyle='#8a8a8a';cx.fillText(String(v),4,Y(v)+4);}if(!ld.res){cx.fillStyle='#8a8a8a';cx.fillText('Load a file to see its loudness over time',44,h/2);return;}
 const s=ld.res.stL,tg=TGT[+$('#ldTarget').value][1];cx.strokeStyle='#ffb000';cx.lineWidth=2;cx.beginPath();s.forEach((v,i)=>{const x=34+(w-40)*(i/(Math.max(1,s.length-1))),y=Y(isFinite(v)?v:-40);i?cx.lineTo(x,y):cx.moveTo(x,y);});cx.stroke();
 cx.setLineDash([6,5]);cx.strokeStyle='#3fd0c9';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(34,Y(tg));cx.lineTo(w,Y(tg));cx.stroke();cx.setLineDash([]);if(isFinite(ld.res.I)){cx.strokeStyle='rgba(255,255,255,.5)';cx.beginPath();cx.moveTo(34,Y(ld.res.I));cx.lineTo(w,Y(ld.res.I));cx.stroke();}}
function ldShow(){const r=ld.res;$('#ldI').textContent=f1(r.I);$('#ldS').textContent=f1(r.sMax);$('#ldR').textContent=r.LRA.toFixed(1);$('#ldTP').textContent=f1(db(r.tp));$('#ldSP').textContent=f1(db(r.sp));$('#ldTP').style.color=db(r.tp)>-1?'var(--danger)':'';
 $('#ldTab').innerHTML=`<thead><tr><th>Where it’s played</th><th>Reference level</th><th>Change</th><th>What happens</th></tr></thead><tbody>${TGT.map(([n,v])=>{const g=v-r.I,pk=db(r.tp)+g;return`<tr><td><b>${n}</b></td><td class="mono">${v} LUFS</td><td class="mono" style="color:${g<-.5?'var(--danger)':g>.5?'var(--accent2)':'var(--muted)'}">${isFinite(g)?(g>0?'+':'')+g.toFixed(1)+' dB':'–'}</td><td class="muted">${!isFinite(g)?'Too quiet to measure':Math.abs(g)<=.5?'About right as it is':g<0?`Turned down ${(-g).toFixed(1)} dB, so extra loudness is lost`:`Quieter than the reference. Some services turn it up${pk>-1?', but its peaks leave little room':''}; others leave it as it is`}</td></tr>`;}).join('')}</tbody>`;
 $('#ldStat').textContent=`${ld.name} · ${fmtTime(r.dur)}`;$('#ldNorm').disabled=!isFinite(r.I);ldDraw();}
async function ldRun(buf,name){ld.buf=buf;ld.name=name;$('#ldStat').textContent='Measuring…';$('#ldDropTxt').textContent=name;try{ld.res=await measure(buf);ldShow();}catch(e){$('#ldStat').textContent='Couldn’t measure that file.';}}
async function ldFile(f){if(!f)return;A.init();$('#ldStat').textContent='Decoding…';try{const ab=await f.arrayBuffer(),b=await A.ctx.decodeAudioData(ab);await ldRun(b,f.name);}catch(e){$('#ldStat').textContent='That file couldn’t be read. Try WAV, MP3, M4A or OGG.';}}
$('#ldFile').onchange=e=>ldFile(e.target.files[0]);const dz=$('#ldDrop');['dragenter','dragover'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over');}));['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over');}));dz.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(f)ldFile(f);});
$('#ldDm').onclick=async()=>{const st=60/dm.bpm/4;$('#ldStat').textContent='Rendering the Drum Machine beat…';try{const b=await renderOffline(64*st+.5,()=>{for(let s=0;s<64;s++)playDrumCol(s%16,.02+s*st);});await ldRun(b,`Drum Machine beat (${dm.bpm} BPM, 4 bars)`);}catch(e){$('#ldStat').textContent='Couldn’t render the beat.';}};
$('#ldTarget').onchange=ldDraw;
$('#ldNorm').onclick=()=>{if(!ld.buf||!ld.res)return;const tg=TGT[+$('#ldTarget').value],g=Math.pow(10,(tg[1]-ld.res.I)/20),b=ld.buf,out=new AudioBuffer({length:b.length,sampleRate:b.sampleRate,numberOfChannels:b.numberOfChannels});for(let c=0;c<b.numberOfChannels;c++){const s=b.getChannelData(c),d=out.getChannelData(c);for(let i=0;i<s.length;i++)d[i]=s[i]*g;}
 const pk=db(ld.res.tp)+20*Math.log10(g);saveFile(ld.name.replace(/\.[^.]+$/,'').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()+` ${tg[1]} LUFS.wav`,wavBlob(out));if(pk>-1)toast(`Peaks would reach ${pk.toFixed(1)} dBTP: use a limiter to avoid distortion`);};
hooks.loudness={show:ldDraw};
});

