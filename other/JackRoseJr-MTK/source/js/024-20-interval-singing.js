// Produced by Jack Orville Rose Jr
/* ================= 20 INTERVAL SINGING ================= */
lazyTool('sing',()=>{
const SOLF=['do','ra','re','me','mi','fa','fi','sol','le','la','te','ti'];const siTol=()=>+$('#siTol').value||.35;const siSolf=m=>SOLF[mod12(m-(sing.q?sing.q.root:0))];
const sing={mic:null,on:false,q:null,trail:[],hold:0,last:0,score:0,raf:0,mrf:0,done:false};
const siCan=$('#siCan'),siCx=siCan.getContext('2d');
function siNew(){A.init();const L=[[3,4,5,7,12],[2,3,4,5,7,9,10,12],INTERVALS.map(x=>x[0])][+$('#siLevel').value];const iv=L[Math.floor(Math.random()*L.length)];
 let dir=$('#siDir').value;if(dir==='mix')dir=Math.random()<.5?'up':'down';const base=+$('#siRange').value;
 const root=dir==='up'?base+Math.floor(Math.random()*5):base+iv+Math.floor(Math.random()*5),target=dir==='up'?root+iv:root-iv;
 sing.q={root,target,name:INTERVALS.find(x=>x[0]===iv)[1],dir};sing.done=false;sing.hold=0;sing.trail=[];
 $('#siPrompt').textContent=`Sing a ${sing.q.name} ${dir} from ${noteName(root)}`+($('#siLab').value==='solf'?` (do → ${SOLF[mod12(target-root)]})`:'');$('#siMsg').textContent=sing.on?'Sing now and hold the note.':'Start the microphone, then sing.';
 $('#siRoot').disabled=false;$('#siHint').disabled=false;voice(root,{dur:1.3,vel:.7});}
function siLoop(){if(!sing.on)return;sing.mrf=requestAnimationFrame(siLoop);const now=performance.now();if(now-sing.last<40)return;const dt=Math.min(.1,(now-sing.last)/1000);sing.last=now;
 sing.mic.an.getFloatTimeDomainData(sing.mic.buf);const f=detectPitch(sing.mic.buf,A.ctx.sampleRate);let m=null;const q=sing.q;
 if(f>60&&f<1200){m=69+12*Math.log2(f/440);if(q&&$('#siOct').checked){while(m-q.target>6)m-=12;while(q.target-m>6)m+=12;}}
 sing.trail.push({t:now,m});if(!q||sing.done)return;
 if(m!=null&&Math.abs(m-q.target)<siTol()){sing.hold+=dt;if(sing.hold>=.6){sing.done=true;sing.score++;stat('sing',true);$('#siScore').textContent=sing.score;$('#siMsg').textContent='✓ Nailed it! Next one coming…';voice(q.target+12,{inst:'bell',dur:1,vel:.5});setTimeout(()=>{if(current==='sing'&&sing.q===q)siNew();},1800);return;}}
 else sing.hold=Math.max(0,sing.hold-dt*2);
 if(m!=null){const c=Math.round((m-q.target)*100);$('#siMsg').textContent=`You: ${$('#siLab').value==='solf'?siSolf(Math.round(m)):noteName(Math.round(m))} · ${Math.abs(c)<siTol()*100?'on target, hold it…':Math.abs(c)>=100?(c<0?'too low by ':'too high by ')+(Math.abs(c)/100).toFixed(1)+' semitones':(c<0?'a little low':'a little high')+` (${c>0?'+':''}${c}¢)`}`;}}
function siDraw(){sing.raf=requestAnimationFrame(siDraw);const[w,h]=fitCanvas(siCan,siCx);siCx.fillStyle='#0b0b0b';siCx.fillRect(0,0,w,h);
 const q=sing.q,base=+$('#siRange').value;const lo=q?Math.min(q.root,q.target)-3:base-2,hi=q?Math.max(q.root,q.target)+3:base+14;const Y=m=>h-10-((m-lo)/(hi-lo))*(h-20);
 siCx.font='11px "JetBrains Mono",monospace';siCx.textAlign='left';
 for(let m=Math.ceil(lo);m<=hi;m++){siCx.fillStyle=isBlack(m)?'#191919':'#242424';siCx.fillRect(52,Math.round(Y(m)),w-52,1);if(!isBlack(m)||hi-lo<14){siCx.fillStyle='#6a6a6a';siCx.fillText($('#siLab').value==='solf'&&q?siSolf(m):noteName(m),6,Y(m)+4);}}
 if(q){const tl=siTol();siCx.fillStyle='rgba(63,208,201,.2)';siCx.fillRect(52,Y(q.target+tl),w-52,Y(q.target-tl)-Y(q.target+tl));siCx.fillStyle='#3fd0c9';siCx.fillRect(52,Y(q.target)-1,w-52,2);siCx.fillText('target',w-50,Y(q.target)-8);
  siCx.fillStyle='#8a8a8a';siCx.fillRect(52,Y(q.root)-1,w-52,2);siCx.fillText('start',w-44,Y(q.root)-8);}
 const now=performance.now();sing.trail=sing.trail.filter(p=>now-p.t<5000);siCx.lineWidth=3;let prev=null;
 for(const p of sing.trail){if(p.m==null||p.m<lo-1||p.m>hi+1){prev=null;continue;}const x=52+(1-(now-p.t)/5000)*(w-52),y=Y(p.m);
  if(prev){siCx.strokeStyle=q&&Math.abs(p.m-q.target)<siTol()?'#35b36b':'#ffb000';siCx.beginPath();siCx.moveTo(prev.x,prev.y);siCx.lineTo(x,y);siCx.stroke();}prev={x,y};}
 if(!sing.on){siCx.fillStyle='#8a8a8a';siCx.font='15px Archivo,system-ui,sans-serif';siCx.textAlign='center';siCx.fillText('Start the microphone to see your pitch here',(w+52)/2,h/2);siCx.textAlign='left';}}
function siMicStop(){sing.on=false;cancelAnimationFrame(sing.mrf);if(sing.mic)sing.mic.close();sing.mic=null;$('#siMic').textContent='Start microphone';$('#siMic').classList.remove('on');}
$('#siMic').onclick=async()=>{if(sing.on){siMicStop();return;}
 try{sing.mic=await openMic(2048);}catch(e){$('#siMsg').textContent='The microphone isn’t available on this page (the browser or the page’s frame blocked it). Open the HTML file directly in Chrome or Edge, or host it yourself, to use this tool. “Hear the answer” still works for practising by ear.';return;}
 sing.on=true;sing.last=performance.now();$('#siMic').textContent='■ Stop microphone';$('#siMic').classList.add('on');if(!sing.q)siNew();else $('#siMsg').textContent='Sing now and hold the note.';siLoop();};
$('#siNew').onclick=siNew;
$('#siRoot').onclick=()=>{if(sing.q)voice(sing.q.root,{dur:1.3,vel:.7});};
$('#siHint').onclick=()=>{if(!sing.q)return;A.init();const t=A.ctx.currentTime;voice(sing.q.root,{when:t,dur:.8,vel:.7});voice(sing.q.target,{when:t+.85,dur:1.1,vel:.7});};
hooks.sing={show(){cancelAnimationFrame(sing.raf);siDraw();},hide(){cancelAnimationFrame(sing.raf);siMicStop();}};
});

