// Produced by Jack Orville Rose Jr
/* ================= 87 SIGHT-SINGING ================= */
lazyTool('ssing',()=>{
const SOLF2=['do','di','re','ri','mi','fa','fi','sol','si','la','li','ti'];
const ss={mel:[],pos:0,mic:null,raf:0,hold:0,last:0,done:0};
const ssKey=()=>+$('#ssKeySel').value,ssBass=()=>$('#ssClef').value==='bass';
function ssGen(){const n=+$('#ssLen').value,key=ssKey(),sc=MAJOR,tonicIdx=(ssBass()?21:28)+'CDEFGAB'.indexOf(MAJ_KEYS[key][0]),out=[];const B=ssBass()?18:30,dLo=Math.max(-3,B-3-tonicIdx),dHi=Math.min(9,B+10-tonicIdx);let d=[0,2,4][Math.floor(Math.random()*3)];
 for(let i=0;i<n;i++){if(i){let st=[-2,-1,-1,1,1,2,-3,3][Math.floor(Math.random()*8)];if(i===n-1){const opts=[0,7].map(x=>x-d);st=opts.reduce((a,c)=>Math.abs(c)<Math.abs(a)?c:a);}d=Math.max(dLo,Math.min(dHi,d+st));}const i7=((d%7)+7)%7;out.push({d,idx:tonicIdx+d,m:(ssBass()?48:60)+key+sc[i7]+12*Math.floor(d/7),solf:['do','re','mi','fa','sol','la','ti'][i7]});}
 ss.mel=out;ss.pos=0;ssDraw();$('#ssMsg').textContent=ss.mic?'Sing the first note.':'Sing it, then check with “Hear the answer”.';ssKeyChord();}
function ssDraw(){const key=ssKey(),acc={0:{},7:{F:1},5:{B:-1},2:{F:1,C:1}}[key],sig={0:[],7:[[1,38]],5:[[-1,34]],2:[[1,38],[1,35]]}[key];const W=620,X0=120+sig.length*14;let s=staffSvg({W,clef:$('#ssClef').value,notes:ss.mel.map((n,i)=>({i:n.idx,d:1,x:X0+i*((W-X0-30)/ss.mel.length),col:i<ss.pos?'#1d7a43':i===ss.pos&&ss.mic?'#d93a1f':'#111',lab:$('#ssSolf').checked?n.solf:'',labCol:i<ss.pos?'#1d7a43':'#555'}))});
 const font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`,by=110,g=12,B=ssBass()?18:30;sig.forEach(([a,i],k)=>{s+=`<text x="${70+k*14}" y="${by-((i-(ssBass()?14:0))-B)*g/2+(a<0?4:7)}" font-size="24" fill="#1a1a1a" ${font}>${a<0?'♭':'♯'}</text>`;});$('#ssSvg').innerHTML=s;}
function ssKeyChord(){A.init();const k=ssKey(),r=(ssBass()?48:60)+k,t=A.ctx.currentTime+.05;[r,r+4,r+7].forEach(m=>voice(m,{when:t,dur:1.4,vel:.4}));voice(r,{when:t+1.6,dur:.8,vel:.5});}
function ssLoop(){ss.raf=requestAnimationFrame(ssLoop);if(!ss.mic||ss.pos>=ss.mel.length)return;ss.mic.an.getFloatTimeDomainData(ss.mic.buf);const f=detectPitch(ss.mic.buf,A.ctx.sampleRate),now=performance.now(),dt=Math.min(100,now-(ss.last||now));ss.last=now;
 if(f&&f>60&&f<1400){const mf=69+12*Math.log2(f/440),tgt=ss.mel[ss.pos].m,diff=((mf-tgt)%12+18)%12-6,n=Math.round(mf);$('#ssNow').textContent=`Hearing ${noteName(n)} (${SOLF2[mod12(n-ssKey())]})`;if(Math.abs(diff)<.5){ss.hold+=dt;if(ss.hold>280){ss.hold=0;ss.pos++;ssDraw();if(ss.pos>=ss.mel.length){ss.done++;$('#ssScore').textContent=ss.done;stat('ssing',true);$('#ssMsg').textContent='✓ Well sung! Press “New melody”.';}else $('#ssMsg').textContent=`✓ Next: ${ss.mel[ss.pos].solf}`;}}else ss.hold=Math.max(0,ss.hold-dt);}else $('#ssNow').textContent='';}
$('#ssMic').onclick=async()=>{if(ss.mic){ss.mic.close();ss.mic=null;cancelAnimationFrame(ss.raf);$('#ssMic').textContent='🎤 Check me with the mic';ssDraw();return;}try{ss.mic=await openMic(2048);$('#ssMic').textContent='■ Stop microphone';$('#ssMsg').textContent=`Sing ${ss.mel[ss.pos]?ss.mel[ss.pos].solf:'the first note'}…`;ssDraw();ssLoop();}catch(e){$('#ssMsg').textContent='The microphone isn’t available here. Sing it, then press “Hear the answer” to check.';}};
$('#ssHelp').onclick=()=>{const n=ss.mel[Math.min(ss.pos,ss.mel.length-1)];if(n){A.init();voice(n.m,{dur:.8,vel:.55});}};
$('#ssAnswer').onclick=()=>{A.init();const t=A.ctx.currentTime+.05;ss.mel.forEach((n,i)=>voice(n.m,{when:t+i*.55,dur:.5,vel:.55}));if(!ss.mic){ss.done++;$('#ssScore').textContent=ss.done;}};
$('#ssNew').onclick=ssGen;$('#ssKey').onclick=ssKeyChord;['#ssLen','#ssKeySel','#ssClef'].forEach(id=>$(id).addEventListener('change',ssGen));$('#ssSolf').onchange=ssDraw;
ssGen();
hooks.ssing={hide(){if(ss.mic){ss.mic.close();ss.mic=null;cancelAnimationFrame(ss.raf);$('#ssMic').textContent='🎤 Check me with the mic';}}};
});

