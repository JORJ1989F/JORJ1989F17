// Produced by Jack Orville Rose Jr
/* ================= 104 PIANO ROLL ================= */
lazyTool('roll',()=>{
const HI=96,LO=36,RH=14,KW=44,NR=HI-LO+1;
let rl=store.get('roll',null);if(!rl||!Array.isArray(rl.tr))rl={bars:4,bpm:110,tr:[{inst:'synth',mute:false,notes:[{s:0,d:4,m:72},{s:4,d:2,m:74},{s:6,d:2,m:76},{s:8,d:8,m:79}]},{inst:'epiano',mute:false,notes:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]].flatMap((c,i)=>c.map(m=>({s:i*16,d:15,m})))},{inst:'bass',mute:false,notes:[48,45,41,43].map((m,i)=>({s:i*16,d:8,m}))},{inst:'bell',mute:false,notes:[]}]};
let cur=0,selN=null,drag=null;const cv=$('#rlCan'),cx=cv.getContext('2d');
$('#rlBars').value=String(rl.bars);$('#rlBpm').value=rl.bpm;
const T=()=>rl.tr[cur],steps=()=>rl.bars*16,sw=()=>(cv.clientWidth-KW)/steps();
function save(){store.set('roll',rl);$('#rlInfo').textContent=`${T().notes.length} notes on this track`;}
function syncCtl(){$('#rlInst').value=T().inst;if($('#rlInst').value!==T().inst)$('#rlInst').value='piano';$('#rlMute').checked=!!T().mute;}
let ph=-1;function draw(){cv.style.height=NR*RH+'px';const[w,h]=fitCanvas(cv,cx),S=steps(),W=sw();cx.fillStyle='#141414';cx.fillRect(0,0,w,h);
 for(let r=0;r<NR;r++){const m=HI-r,y=r*RH,blk=[1,3,6,8,10].includes(mod12(m));cx.fillStyle=blk?'#101010':'#191919';cx.fillRect(KW,y,w-KW,RH);cx.fillStyle=blk?'#222':'#ddd';cx.fillRect(0,y,KW-2,RH-1);if(mod12(m)===0){cx.fillStyle='#333';cx.fillRect(KW,y+RH-1,w-KW,1);cx.fillStyle='#111';cx.font='10px Archivo,sans-serif';cx.fillText(noteName(m),3,y+RH-3);}}
 for(let s=0;s<=S;s++){cx.fillStyle=s%16===0?'#555':s%4===0?'#2f2f2f':'#202020';cx.fillRect(KW+s*W,0,1,h);}
 if(ph>=0){cx.fillStyle='rgba(255,176,0,.15)';cx.fillRect(KW+ph*W,0,W,h);}
 const col=['#ffb000','#3fd0c9','#ff7a59','#b48cff'];rl.tr.forEach((tr,ti)=>{if(ti===cur||!$('#rlOthers').checked)return;cx.fillStyle=col[ti]+'55';tr.notes.forEach(n=>cx.fillRect(KW+n.s*W+1,(HI-n.m)*RH+2,n.d*W-2,RH-4));});
 T().notes.forEach(n=>{const x=KW+n.s*W,y=(HI-n.m)*RH;cx.fillStyle=col[cur];cx.fillRect(x+1,y+1,n.d*W-2,RH-2);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(x+n.d*W-5,y+1,3,RH-2);if(n===selN){cx.strokeStyle='#fff';cx.lineWidth=2;cx.strokeRect(x+1,y+1,n.d*W-2,RH-2);}});}
function at(e){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return{x,y,s:Math.floor((x-KW)/sw()),m:HI-Math.floor(y/RH)};}
const hitN=p=>T().notes.find(n=>n.m===p.m&&p.s>=n.s&&p.s<n.s+n.d);
cv.addEventListener('pointerdown',e=>{const p=at(e);if(p.x<KW){A.init();voice(p.m,{inst:T().inst,dur:.4});return;}if(p.s<0||p.s>=steps()||p.m<LO||p.m>HI)return;cv.setPointerCapture(e.pointerId);let n=hitN(p);A.init();
 if(n){const right=KW+(n.s+n.d)*sw()-p.x<7;drag={n,mode:right?'len':'move',off:p.s-n.s};}else{n={s:p.s,d:Math.min(+$('#rlLen').value,steps()-p.s),m:p.m};T().notes.push(n);drag={n,mode:'len',off:0,fresh:true};}selN=n;voice(n.m,{inst:T().inst,dur:.3,vel:.5});draw();});
cv.addEventListener('pointermove',e=>{if(!drag)return;const p=at(e),n=drag.n;if(drag.mode==='move'){const s=Math.max(0,Math.min(steps()-n.d,p.s-drag.off)),m=Math.max(LO,Math.min(HI,p.m));if(m!==n.m){n.m=m;A.init();voice(m,{inst:T().inst,dur:.15,vel:.35});}n.s=s;}else if(!drag.fresh||p.s>n.s){n.d=Math.max(1,Math.min(steps()-n.s,p.s-n.s+1));}draw();});
cv.addEventListener('pointerup',()=>{if(drag){drag=null;save();}});
cv.addEventListener('dblclick',e=>{const n=hitN(at(e));if(n){T().notes.splice(T().notes.indexOf(n),1);selN=null;save();draw();}});
$('#rlWrap').addEventListener('keydown',e=>{if((e.key==='Delete'||e.key==='Backspace')&&selN){e.preventDefault();const a=T().notes,i=a.indexOf(selN);if(i>=0)a.splice(i,1);selN=null;save();draw();}else if(selN&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();selN.m=Math.max(LO,Math.min(HI,selN.m+(e.key==='ArrowUp'?1:-1)));A.init();voice(selN.m,{inst:T().inst,dur:.2});save();draw();}});
const clk=new Clock(()=>60/rl.bpm/4,(s,t)=>{const c=s%steps(),st=60/rl.bpm/4;rl.tr.forEach(tr=>{if(tr.mute)return;tr.notes.forEach(n=>{if(n.s===c)voice(n.m,{inst:tr.inst,when:t,dur:n.d*st*.95,vel:.55});});});});
clk.onVisual=s=>{ph=s%steps();draw();};clk.onStop=()=>{ph=-1;draw();};const tog=bindPlay(clk,$('#rlPlay'),'▶ Play');
$('#rlTrack').onchange=()=>{cur=+$('#rlTrack').value;selN=null;syncCtl();save();draw();};$('#rlInst').onchange=()=>{T().inst=$('#rlInst').value;save();};$('#rlMute').onchange=()=>{T().mute=$('#rlMute').checked;save();};$('#rlOthers').onchange=draw;
$('#rlBars').onchange=()=>{rl.bars=+$('#rlBars').value;rl.tr.forEach(tr=>{tr.notes=tr.notes.filter(n=>n.s<steps());tr.notes.forEach(n=>n.d=Math.min(n.d,steps()-n.s));});save();draw();};
$('#rlBpm').addEventListener('change',()=>{rl.bpm=Math.max(40,Math.min(240,+$('#rlBpm').value||110));save();});
$('#rlUp').onclick=()=>{T().notes.forEach(n=>n.m=Math.min(HI,n.m+1));save();draw();};$('#rlDn').onclick=()=>{T().notes.forEach(n=>n.m=Math.max(LO,n.m-1));save();draw();};
$('#rlClr').onclick=()=>{if(!T().notes.length)return;const b=$('#rlClr');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Clear this track?';setTimeout(()=>{delete b.dataset.sure;b.textContent='Clear track';},2500);return;}delete b.dataset.sure;b.textContent='Clear track';T().notes=[];selN=null;save();draw();};
$('#rlFromSq').onclick=()=>{const notes=[];[...sq.cells].forEach(k=>{const[r,c]=k.split(',').map(Number);if(sq.rows[r])for(let b=0;b<rl.bars;b++)notes.push({s:c+b*16,d:1,m:sq.rows[r].m});});if(!notes.length){toast('The Melody Maker is empty');return;}T().notes=notes;save();draw();toast('Copied the Melody Maker pattern into this track');};
$('#rlMidi').onclick=()=>{const P={synth:80,epiano:4,bass:33,bell:14,piano:0,organ:16,pad:88,pluck:24,kguitar:24,kbass:33,kharp:46,sub:38};saveFile('Piano roll.mid',new Blob([mkMidi(rl.tr.map((tr,i)=>({name:'Track '+(i+1),ch:i,prog:P[tr.inst]??0,notes:tr.notes.map(n=>({t:n.s/4,d:n.d/4*.98,m:n.m,v:.8}))})).filter(t=>t.notes.length),rl.bpm)],{type:'audio/midi'}));};
syncCtl();save();stoppers.push(()=>clk.stop());
hooks.roll={toggle:tog,show(){draw();const w=$('#rlWrap');if(!w.dataset.sc){w.scrollTop=(HI-79)*RH;w.dataset.sc=1;}}};
window.addEventListener('resize',()=>{if(current==='roll')draw();});
});

