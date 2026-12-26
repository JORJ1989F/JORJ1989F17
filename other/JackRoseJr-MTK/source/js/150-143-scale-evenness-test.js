// Produced by Jack Orville Rose Jr
/* ================= 143 SCALE EVENNESS TEST ================= */
lazyTool('evenness',()=>{
fillKeys('#evKey',0);const ev={exp:[],got:[],on:false,clk:null};
function expected(){const k=+$('#evKey').value,ty=$('#evType').value,oct=ty==='chrom'?1:+$('#evOct').value,base=(oct===2?48:60)+k;let up=[];if(ty==='chrom')for(let i=0;i<=12;i++)up.push(base+i);else{const sc=ty==='minor'?NATMIN:MAJOR;for(let o=0;o<oct;o++)sc.forEach(s=>up.push(base+12*o+s));up.push(base+12*oct);}return up.concat(up.slice(0,-1).reverse());}
function slots(){$('#evSlots').innerHTML=ev.exp.map((m,i)=>{const g=ev.got[i];return`<span class="${g?(g.ok?'good':'bad'):''}">${SHARPN[mod12(m)]}</span>`;}).join('');}
const kb=makeKeyboard($('#evKb'),36,84,{onDown:m=>input(m,null),onUp:()=>{}});
KBT.evenness={on:m=>{kb.setDown(m,true);input(m,null);},off:m=>kb.setDown(m,false)};
function input(m,v){A.init();voice(m,{dur:.5,vel:v??.6});if(!ev.on)return;const i=ev.got.length;if(i>=ev.exp.length)return;ev.got.push({m,t:performance.now()/1000,v,ok:mod12(m)===mod12(ev.exp[i])});slots();if(i===0)$('#evMsg').textContent='Keep going…';if(ev.got.length===ev.exp.length)finish();}
function finish(){ev.on=false;if(ev.clk)ev.clk.stop();$('#evGo').textContent='Start';$('#evGo').classList.remove('on');const g=ev.got,ioi=g.slice(1).map((x,i)=>x.t-g[i].t),mean=ioi.reduce((a,b)=>a+b,0)/ioi.length,sd=Math.sqrt(ioi.reduce((a,b)=>a+(b-mean)**2,0)/ioi.length),cv=sd/mean;const vs=g.map(x=>x.v).filter(x=>x!=null),vm=vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:0,vsd=vs.length?Math.sqrt(vs.reduce((a,b)=>a+(b-vm)**2,0)/vs.length):0,wrong=g.filter(x=>!x.ok).length;
 const score=Math.max(0,Math.round(100-cv*250-wrong*5));statScore('evenness',score);ev.res={ioi,mean};$('#evMsg').textContent=`${score}%. Timing varied by ${(cv*100).toFixed(0)}% from note to note (about ${(sd*1000).toFixed(0)} ms) at an average of ${(60/mean).toFixed(0)} notes a minute.${vs.length>3?` Velocity varied by ${(vsd*127).toFixed(0)} out of 127.`:' Connect a MIDI keyboard to measure volume evenness too.'}${wrong?` ${wrong} wrong note${wrong>1?'s':''}.`:''}`;draw();}
function draw(){const cv=$('#evCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);if(!ev.res)return;const{ioi,mean}=ev.res,bw=w/ioi.length,half=h*.55,vel=ev.got.map(x=>x.v);cx.font='11px Archivo,sans-serif';cx.fillStyle='#888';cx.fillText('Timing: taller = longer gap than average',6,12);cx.fillStyle='#2a2a2a';cx.fillRect(0,half/2+8,w,1);
 ioi.forEach((d,i)=>{const dev=(d-mean)/mean,hh=Math.max(-1,Math.min(1,dev*3))*(half/2-14);cx.fillStyle=Math.abs(dev)<.08?'#1d7a43':Math.abs(dev)<.2?'#ffb000':'#d93a1f';cx.fillRect(i*bw+2,half/2+8-Math.max(0,hh),bw-4,Math.max(2,Math.abs(hh)));});
 if(vel.some(v=>v!=null)){cx.fillStyle='#888';cx.fillText('Velocity',6,half+14);const vw=w/vel.length;vel.forEach((v,i)=>{if(v==null)return;cx.fillStyle='#3fd0c9';cx.fillRect(i*vw+2,h-v*(h-half-22),vw-4,v*(h-half-22));});}}
$('#evGo').onclick=()=>{if(ev.on){ev.on=false;if(ev.clk)ev.clk.stop();$('#evGo').textContent='Start';$('#evGo').classList.remove('on');return;}ev.exp=expected();ev.got=[];ev.res=null;ev.on=true;slots();draw();$('#evGo').textContent='■ Stop';$('#evGo').classList.add('on');$('#evMsg').textContent=`Play ${ev.exp.length} notes: up and back down.`;
 if($('#evClick').checked){if(!ev.clk)ev.clk=new Clock(()=>60/(+$('#evBpm').value||80),(s,t)=>toneHit(t,s%4?1400:1900,s%4?1400:1900,.03,.25,'square'));ev.clk.start();}};
stoppers.push(()=>{if(ev.clk)ev.clk.stop();});
hooks.evenness={hide(){relKeys();if(ev.clk)ev.clk.stop();},show:draw,midi(m,v,on){if(on)input(m,v>1?v/127:v);}};
});

