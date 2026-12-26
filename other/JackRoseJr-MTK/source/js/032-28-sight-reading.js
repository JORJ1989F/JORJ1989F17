// Produced by Jack Orville Rose Jr
/* ================= 28 SIGHT-READING ================= */
lazyTool('sight',()=>{
const SR_KEY={C:{acc:{},sig:[],tonic:[28,35]},G:{acc:{F:1},sig:[['♯',38]],tonic:[32,39]},F:{acc:{B:-1},sig:[['♭',34]],tonic:[31,38]}};
const sr={ev:[],timers:[]};
const srMidi=i=>idxMidi(i)+(SR_KEY[$('#srKey').value].acc[LET[i%7]]||0);
const srBass=()=>$('#srClef').value==='bass',srB=()=>srBass()?18:30;
function srGen(){const lv=+$('#srLevel').value,K0=SR_KEY[$('#srKey').value],K={...K0,tonic:K0.tonic.map(i=>srBass()?i-7:i)},lo=srBass()?16:28,hi=srBass()?[23,25,28][lv]:[35,37,40][lv],leap=[2,4,5][lv];
 const opts=[[[1],[2],[1],[2],[4]],[[1],[1],[2],[.5,.5],['r1'],[1]],[[1],[2],[.5,.5],['r1'],[1.5,.5],[.5,.5]]][lv];
 let p=K.tonic[0]+[0,2,4][Math.floor(Math.random()*3)];const ev=[];let beam=0;
 for(let b=0;b<+$('#srBars').value;b++){let rem=4;while(rem>0){const ok=opts.filter(o=>{const len=o.reduce((a,x)=>a+(x==='r1'?1:x),0);return len<=rem&&!(o[0]===1.5&&rem%1)&&!(o.length===2&&o[0]===.5&&rem%1);});const o=ok[Math.floor(Math.random()*ok.length)]||[rem];
  const bid=o.length===2&&o[0]===.5?++beam:0;
  o.forEach(x=>{if(x==='r1'){ev.push({d:1,idx:null,bar:b});return;}let step=Math.round((Math.random()*2-1)*leap*(Math.random()<.65?.5:1));if(!step&&Math.random()<.6)step=Math.random()<.5?1:-1;p=Math.max(lo,Math.min(hi,p+step));ev.push({d:x,idx:p,bar:b,beam:bid});});
  rem-=o.reduce((a,x)=>a+(x==='r1'?1:x),0);}}
 let last=ev.length-1;while(last>=0&&ev[last].idx==null)last--;if(last>=0){const t=K.tonic.reduce((a,c)=>Math.abs(c-ev[last].idx)<Math.abs(a-ev[last].idx)?c:a);ev[last].idx=t;}
 sr.ev=ev;srDraw(-1);}
function srDraw(hl){
 const NB=+$('#srBars').value,W=NB===4?1300:720,B=srB(),by=125,g=15,K=SR_KEY[$('#srKey').value],X0=112+K.sig.length*16,barW=(W-15-X0)/NB,font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`;let s='';
 $('#srSvg').setAttribute('viewBox',`0 0 ${W} 190`);$('#srSvg').setAttribute('aria-label',`${NB}-bar melody on a ${srBass()?'bass':'treble'} staff`);
 for(let k=0;k<5;k++)s+=`<line x1="10" x2="${W-10}" y1="${by-k*g}" y2="${by-k*g}" stroke="#2a2a2a" stroke-width="1.5"/>`;
 s+=srBass()?`<text x="20" y="${by-g*1.05}" font-size="54" fill="#1a1a1a" ${font}>𝄢</text>`:`<text x="16" y="${by+16}" font-size="84" fill="#1a1a1a" ${font}>𝄞</text>`;
 K.sig.forEach(([a,i],k)=>{s+=`<text x="${76+k*16}" y="${by-(i-(srBass()?14:0)-B)*g/2+(a==='♭'?5:8)}" font-size="${a==='♭'?30:28}" fill="#1a1a1a" ${font}>${a}</text>`;});
 s+=`<text x="${X0-28}" y="${by-g*2.5}" font-size="30" font-weight="800" fill="#1a1a1a" font-family="Archivo,serif" text-anchor="middle">4</text><text x="${X0-28}" y="${by-g*.5}" font-size="30" font-weight="800" fill="#1a1a1a" font-family="Archivo,serif" text-anchor="middle">4</text>`;
 for(let k=1;k<NB;k++)s+=`<line x1="${X0+k*barW}" x2="${X0+k*barW}" y1="${by-4*g}" y2="${by}" stroke="#2a2a2a" stroke-width="1.5"/>`;s+=`<line x1="${X0+NB*barW-6}" x2="${X0+NB*barW-6}" y1="${by-4*g}" y2="${by}" stroke="#2a2a2a" stroke-width="1.5"/><rect x="${X0+NB*barW-3}" y="${by-4*g}" width="4" height="${4*g}" fill="#2a2a2a"/>`;
 let beat=0,bar=0;const pos=sr.ev.map(e=>{if(e.bar!==bar){bar=e.bar;beat=0;}const x=X0+e.bar*barW+18+beat/4*(barW-36);beat+=e.d;return x;});
 const beams={};
 sr.ev.forEach((e,i)=>{const x=pos[i],col=i===hl?'#d93a1f':'#111';
  if(e.idx==null){s+=`<text x="${x-6}" y="${by-g*2+14}" font-size="44" fill="${col}" ${font}>𝄽</text>`;return;}
  const p=e.idx-B,y=by-p*g/2,up=p<4;
  for(let q=-2;q>=p;q-=2)s+=`<line x1="${x-15}" x2="${x+15}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.5"/>`;
  for(let q=10;q<=p;q+=2)s+=`<line x1="${x-15}" x2="${x+15}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.5"/>`;
  const hollow=e.d>=2;s+=hollow?`<ellipse cx="${x}" cy="${y}" rx="8.5" ry="6" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${col}" stroke-width="2.4"/>`:`<ellipse cx="${x}" cy="${y}" rx="9" ry="6.4" transform="rotate(-20 ${x} ${y})" fill="${col}"/>`;
  if(e.d===1.5)s+=`<circle cx="${x+15}" cy="${p%2===0?y-5:y}" r="2.6" fill="${col}"/>`;
  if(e.beam){(beams[e.beam]=beams[e.beam]||[]).push({x,y,p,col});}
  else if(e.d<4){const sx=up?x+8:x-8;s+=`<line x1="${sx}" x2="${sx}" y1="${y}" y2="${up?y-44:y+44}" stroke="${col}" stroke-width="1.8"/>`;if(e.d===.5)s+=`<path d="M${sx} ${up?y-44:y+44} q 10 ${up?12:-12} 8 ${up?26:-26}" fill="none" stroke="${col}" stroke-width="2.4"/>`;}
  if($('#srNames').checked)s+=`<text x="${x}" y="${by+46}" text-anchor="middle" font-size="14" font-weight="700" fill="#555" font-family="Archivo,sans-serif">${LET[e.idx%7]}${(SR_KEY[$('#srKey').value].acc[LET[e.idx%7]]===1?'♯':SR_KEY[$('#srKey').value].acc[LET[e.idx%7]]===-1?'♭':'')}</text>`;});
 Object.values(beams).forEach(ns=>{if(ns.length<2)return;const up=(ns[0].p+ns[1].p)/2<4;const sx=n=>up?n.x+8:n.x-8;const by2=up?Math.min(ns[0].y,ns[1].y)-40:Math.max(ns[0].y,ns[1].y)+40;
  ns.forEach(n=>{s+=`<line x1="${sx(n)}" x2="${sx(n)}" y1="${n.y}" y2="${by2}" stroke="${n.col}" stroke-width="1.8"/>`;});s+=`<line x1="${sx(ns[0])-1}" x2="${sx(ns[1])+1}" y1="${by2}" y2="${by2}" stroke="#111" stroke-width="5"/>`;});
 $('#srSvg').innerHTML=s;}
function srStop(){sr.timers.forEach(clearTimeout);sr.timers=[];}
$('#srPlay').onclick=()=>{srStop();A.init();const beat=60/Math.max(40,Math.min(160,+$('#srBpm').value||80));let t=A.ctx.currentTime+.15;
 if($('#srCount').checked){for(let i=0;i<4;i++)toneHit(t+i*beat,i?1300:1800,i?1300:1800,.03,.25,'square');t+=4*beat;}
 const at=(sec,fn)=>sr.timers.push(setTimeout(fn,Math.max(0,(sec-A.ctx.currentTime)*1000)));
 sr.ev.forEach((e,i)=>{if(e.idx!=null)voice(srMidi(e.idx),{when:t,dur:e.d*beat*.9,vel:.65});at(t,()=>srDraw(i));t+=e.d*beat;});at(t,()=>srDraw(-1));};
$('#srFirst').onclick=()=>{const f=sr.ev.find(e=>e.idx!=null);if(f)voice(srMidi(f.idx),{dur:1,vel:.65});};
$('#srNew').onclick=()=>{srStop();srGen();};['#srLevel','#srKey','#srClef','#srBars'].forEach(id=>$(id).addEventListener('change',()=>{srStop();srGen();}));$('#srNames').onchange=()=>srDraw(-1);
stoppers.push(srStop);srGen();
hooks.sight={toggle:()=>$('#srPlay').click(),hide:srStop};
});

