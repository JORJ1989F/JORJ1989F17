// Produced by Jack Orville Rose Jr
/* ================= 137 PITCH MATCHING ================= */
lazyTool('pitchmatch',()=>{
const px={m:69,start:0,errs:[],you:null,ref:null,refPlays:0};
const off=()=>px.start+(+$('#pxCoarse').value)+(+$('#pxFine').value);
function tone(c,f,type,t,dur){const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type=type;o.frequency.value=f;lp.type='lowpass';lp.frequency.value=type==='sine'?20000:2500;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(type==='sine'?.22:.12,t+.04);g.gain.setValueAtTime(type==='sine'?.22:.12,t+dur-.08);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(lp);lp.connect(g);g.connect(A.master);o.start(t);o.stop(t+dur+.02);return o;}
const types=()=>$('#pxMode').value==='diff'?['sawtooth','sine']:['triangle','triangle'];
function refPlay(t,dur){if($('#pxMode').value==='mem'&&px.refPlays>=1){toast('From memory: the reference only plays once');return;}px.refPlays++;tone(A.ctx,mtof(px.m),types()[0],t,dur);}
function youPlay(t,dur){px.you=tone(A.ctx,mtof(px.m)*Math.pow(2,off()/1200),types()[1],t,dur);}
$('#pxRef').onclick=()=>{A.init();refPlay(A.ctx.currentTime+.02,1.6);};$('#pxYou').onclick=()=>{A.init();youPlay(A.ctx.currentTime+.02,2.2);};
$('#pxBoth').onclick=()=>{if($('#pxMode').value==='mem'){toast('Not in “from memory” mode');return;}A.init();const t=A.ctx.currentTime+.02;tone(A.ctx,mtof(px.m),types()[0],t,3);youPlay(t,3);};
['#pxCoarse','#pxFine'].forEach(id=>$(id).addEventListener('input',()=>{if(px.you)try{px.you.frequency.setTargetAtTime(mtof(px.m)*Math.pow(2,off()/1200),A.ctx.currentTime,.02);}catch(e){}}));
function next(){px.m=55+Math.floor(Math.random()*20);px.start=(Math.random()<.5?-1:1)*(150+Math.random()*450);$('#pxCoarse').value=0;$('#pxFine').value=0;px.refPlays=0;$('#pxMsg').textContent='Match the reference.';}
$('#pxNext').onclick=()=>{next();$('#pxRef').click();};
$('#pxDone').onclick=()=>{const e=off(),ae=Math.abs(e);px.errs.push(ae);statScore('pitchmatch',Math.max(0,100-ae));$('#pxLast').textContent=(e>0?'+':'')+e.toFixed(1)+'¢';$('#pxAvg').textContent=(px.errs.reduce((a,b)=>a+b,0)/px.errs.length).toFixed(1)+'¢';$('#pxN').textContent=px.errs.length;
 $('#pxMsg').textContent=ae<3?`Spot on: ${ae.toFixed(1)} cents off.`:ae<10?`Very close: ${ae.toFixed(1)} cents ${e>0?'sharp':'flat'}.`:ae<30?`Close: ${ae.toFixed(0)} cents ${e>0?'sharp':'flat'}.`:`${ae.toFixed(0)} cents ${e>0?'sharp':'flat'}. Listen for the wobble when you play both together.`;A.init();const t=A.ctx.currentTime+.05;tone(A.ctx,mtof(px.m),types()[0],t,1);youPlay(t+1.1,1);setTimeout(next,2400);};
next();
hooks.pitchmatch={toggle:()=>$('#pxYou').click()};
});

