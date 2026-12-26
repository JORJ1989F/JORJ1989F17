// Produced by Jack Orville Rose Jr
/* ================= 112 PHASING MACHINE ================= */
lazyTool('phasing',()=>{
$('#phInst').value=INSTR.epiano?'epiano':'piano';
const ph={on:false,tm:0,raf:0,pat:[],t0:0,a:{i:0,next:0},b:{i:0,next:0},k:0,lock:0,lockEnd:0,panA:null,panB:null,hits:[]};
const parse=()=>$('#phPat').value.trim().split(/\s+/).map(x=>{const m=/^([A-Ga-g])([#b]?)(\d)$/.exec(x);return m?12*(+m[3]+1)+pcOf(m[1].toUpperCase()+m[2]):null;}).filter(x=>x!=null);
const stA=()=>60/(+$('#phBpm').value||140)/2;
function stop(){ph.on=false;clearInterval(ph.tm);cancelAnimationFrame(ph.raf);$('#phPlay').textContent='▶ Play';$('#phPlay').classList.remove('on');}
function tick(){const c=A.ctx,ahead=c.currentTime+.15,n=ph.pat.length,sa=stA(),inst=$('#phInst').value||'piano',d=+$('#phDrift').value/1000,mode=$('#phMode').value;
 while(ph.a.next<ahead){voice(ph.pat[ph.a.i%n],{inst,when:ph.a.next,dur:sa*.9,vel:.45,out:ph.panA});ph.hits.push({p:'a',i:ph.a.i%n,t:ph.a.next});ph.a.i++;ph.a.next+=sa;}
 while(ph.b.next<ahead){const aGrid=(ph.b.next-ph.t0)/sa,lead=ph.b.i-aGrid;
  if(ph.lock){if(ph.a.i>=ph.lockEnd)ph.lock=0;}
  else if(mode==='step'&&Math.floor(lead+1e-6)>ph.k){ph.k=Math.floor(lead+1e-6);const g=Math.ceil(aGrid-1e-6);ph.b.next=ph.t0+g*sa;ph.b.i=g+ph.k;ph.lock=1;ph.lockEnd=g+n*Math.max(1,+$('#phHold').value||4);if(ph.k%n===0)ph.k=0,ph.b.i=g,ph.t0=ph.t0;}
  voice(ph.pat[ph.b.i%n],{inst,when:ph.b.next,dur:sa*.9,vel:.45,out:ph.panB});ph.hits.push({p:'b',i:ph.b.i%n,t:ph.b.next});ph.b.i++;ph.b.next+=ph.lock?sa:sa/(1+d);}}
function draw(){ph.raf=requestAnimationFrame(draw);const cv=$('#phCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx),n=ph.pat.length||1,now=A.ctx?A.ctx.currentTime:0;cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);
 while(ph.hits.length&&ph.hits[0].t<now-1)ph.hits.shift();let la=-1,lb=-1;ph.hits.forEach(x=>{if(x.t<=now){if(x.p==='a')la=x.i;else lb=x.i;}});
 [['a',w*.27,'#ffb000',la,'Player A (left)'],['b',w*.73,'#3fd0c9',lb,'Player B (right)']].forEach(([p,cxp,col,cur,lab])=>{const R=Math.min(h*.36,w*.18),cy=h/2;cx.strokeStyle='#333';cx.lineWidth=2;cx.beginPath();cx.arc(cxp,cy,R,0,Math.PI*2);cx.stroke();
  ph.pat.forEach((m,i)=>{const a=-Math.PI/2+i/n*Math.PI*2,x=cxp+Math.cos(a)*R,y=cy+Math.sin(a)*R,on=i===cur;cx.fillStyle=on?col:'#2a2a2a';cx.fillRect(x-10,y-10,20,20);cx.fillStyle=on?'#111':'#aaa';cx.font='10px Archivo,sans-serif';cx.textAlign='center';cx.fillText(SHARPN[mod12(m)],x,y+4);});cx.fillStyle='#ddd';cx.font='13px Archivo,sans-serif';cx.fillText(lab,cxp,h-8);});cx.textAlign='left';
 if(ph.on){const sa=stA(),lead=ph.b.i-(ph.b.next-ph.t0)/sa,off=((lead%n)+n)%n;$('#phMsg').textContent=ph.lock?`Locked: B is ${ph.k} note${ph.k===1?'':'s'} ahead of A`:off<.05?'In unison':`Drifting: B is ${off.toFixed(2)} notes ahead`;}}
$('#phPlay').onclick=()=>{if(ph.on){stop();return;}ph.pat=parse();if(ph.pat.length<2){toast('Type at least two notes, like C4 E4 G4');return;}A.init();const c=A.ctx;ph.panA=c.createStereoPanner();ph.panA.pan.value=-.7;ph.panA.connect(A.master);ph.panB=c.createStereoPanner();ph.panB.pan.value=.7;ph.panB.connect(A.master);
 ph.t0=c.currentTime+.1;ph.a={i:0,next:ph.t0};ph.b={i:0,next:ph.t0};ph.k=0;ph.lock=1;ph.lockEnd=ph.pat.length*Math.max(1,+$('#phHold').value||4);ph.hits=[];ph.on=true;$('#phPlay').textContent='■ Stop';$('#phPlay').classList.add('on');tick();ph.tm=setInterval(tick,25);cancelAnimationFrame(ph.raf);draw();};
$('#phPre').onchange=()=>{if($('#phPre').value){$('#phPat').value=$('#phPre').value;if(ph.on){stop();$('#phPlay').click();}}$('#phPre').value='';};
stoppers.push(stop);
hooks.phasing={toggle:()=>$('#phPlay').click(),hide(){stop();},show(){ph.pat=parse();cancelAnimationFrame(ph.raf);draw();setTimeout(()=>{if(!ph.on)cancelAnimationFrame(ph.raf);},100);}};
});

