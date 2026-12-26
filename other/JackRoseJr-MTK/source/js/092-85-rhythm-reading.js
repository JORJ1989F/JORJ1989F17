// Produced by Jack Orville Rose Jr
/* ================= 85 RHYTHM READING ================= */
lazyTool('rread',()=>{
const RR=[['q',1,[0],0],['h',2,[0],0],['e2',1,[0,.5],0],['w',4,[0],0],['qr',1,[],1],['dq',2,[0,1.5],1],['er',1,[0],1],['s4',1,[0,.25,.5,.75],2],['es',1,[0,.5,.75],2],['se',1,[0,.25,.5],2]];const RRM=Object.fromEntries(RR.map(r=>[r[0],r]));
const rr={pat:[],exp:[],taps:[],timers:[],phase:'idle',results:[],Y:0,b:.75};
function rrGen(){const lv=+$('#rrLevel').value,pool=RR.filter(r=>r[3]<=lv),bars=+$('#rrBars').value,out=[];for(let b=0;b<bars;b++){let rem=4;while(rem>0){const ok=pool.filter(r=>r[1]<=rem&&!(r[0]==='w'&&Math.random()<.8));const r=ok[Math.floor(Math.random()*ok.length)];out.push({id:r[0],bar:b});rem-=r[1];}}rr.pat=out;rrDraw();}
function rrOnsets(){const o=[];let beat=0;rr.pat.forEach(x=>{RRM[x.id][2].forEach(v=>o.push(beat+v));beat+=RRM[x.id][1];});return o;}
function rrDraw(hl){const bars=+$('#rrBars').value,W=720,by=70,X0=60,bw=(W-X0-20)/bars;let s=`<line x1="10" x2="${W-10}" y1="${by}" y2="${by}" stroke="#2a2a2a" stroke-width="1.5"/><text x="30" y="${by-8}" font-size="22" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">4</text><text x="30" y="${by+20}" font-size="22" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">4</text>`;
 for(let b=1;b<=bars;b++)s+=`<line x1="${X0+b*bw}" x2="${X0+b*bw}" y1="${by-20}" y2="${by+20}" stroke="#2a2a2a" stroke-width="${b===bars?3:1.5}"/>`;const font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`;let beat=0,ni=0;
 rr.pat.forEach(x=>{const r=RRM[x.id],bx=X0+Math.floor(beat/4)*bw,xOf=v=>bx+14+((beat%4)+v)/4*(bw-28);const col=k=>hl!=null&&hl===k?'#d93a1f':'#111';
  if(x.id==='qr'){s+=`<text x="${xOf(0)-6}" y="${by+10}" font-size="34" fill="#111" ${font}>𝄽</text>`;}
  else{const hs=r[2].map(v=>xOf(v));hs.forEach((hx,k)=>{const filled=!['h','w'].includes(x.id),c=col(ni+k);s+=filled?`<ellipse cx="${hx}" cy="${by}" rx="7.4" ry="5.4" transform="rotate(-20 ${hx} ${by})" fill="${c}"/>`:`<ellipse cx="${hx}" cy="${by}" rx="7.6" ry="5.4" transform="rotate(-20 ${hx} ${by})" fill="none" stroke="${c}" stroke-width="2.2"/>`;if(x.id!=='w')s+=`<line x1="${hx+7}" x2="${hx+7}" y1="${by}" y2="${by-38}" stroke="${c}" stroke-width="1.6"/>`;});
   if(x.id==='dq')s+=`<circle cx="${hs[0]+14}" cy="${by-4}" r="2.4" fill="#111"/>`;
   if(['e2','s4','es','se'].includes(x.id)){s+=`<line x1="${hs[0]+7}" x2="${hs[hs.length-1]+7}" y1="${by-38}" y2="${by-38}" stroke="#111" stroke-width="5"/>`;if(x.id==='s4')s+=`<line x1="${hs[0]+7}" x2="${hs[3]+7}" y1="${by-30}" y2="${by-30}" stroke="#111" stroke-width="5"/>`;if(x.id==='es')s+=`<line x1="${hs[1]+7}" x2="${hs[2]+7}" y1="${by-30}" y2="${by-30}" stroke="#111" stroke-width="5"/>`;if(x.id==='se')s+=`<line x1="${hs[0]+7}" x2="${hs[1]+7}" y1="${by-30}" y2="${by-30}" stroke="#111" stroke-width="5"/>`;}
   if(x.id==='dq')s+=`<path d="M${hs[1]+7} ${by-38} q 9 10 7 22" fill="none" stroke="#111" stroke-width="2.2"/>`;if(x.id==='er'){s+=`<path d="M${hs[0]+7} ${by-38} q 9 10 7 22" fill="none" stroke="#111" stroke-width="2.2"/><text x="${xOf(.5)-4}" y="${by+8}" font-size="30" fill="#111" ${font}>𝄾</text>`;}
   ni+=r[2].length;}beat+=r[1];});$('#rrSvg').innerHTML=s;}
function rrStop(){rr.timers.forEach(clearTimeout);rr.timers=[];rr.phase='idle';}
function rrHearIt(){A.init();const b=60/Math.max(40,Math.min(160,+$('#rrBpm').value||80)),t=A.ctx.currentTime+.1;rrOnsets().forEach(o=>toneHit(t+o*b,900,820,.08,.5,'triangle'));}
$('#rrGo').onclick=()=>{rrStop();A.init();const b=60/Math.max(40,Math.min(160,+$('#rrBpm').value||80)),bars=+$('#rrBars').value,T=A.ctx.currentTime+.2,Y=T+4*b;rr.b=b;rr.Y=Y;rr.taps=[];rr.exp=rrOnsets().map(o=>Y+o*b);
 for(let i=0;i<4+bars*4;i++)toneHit(T+i*b,i%4===0?1900:1400,i%4===0?1900:1400,.03,i<4?.3:.12,'square');const at=(s,f)=>rr.timers.push(setTimeout(f,Math.max(0,(s-A.ctx.currentTime)*1000)));
 at(T,()=>{$('#rrMsg').textContent='Count-in: 1 · 2 · 3 · 4';});at(Y-.2*b,()=>{rr.phase='play';});at(Y,()=>{$('#rrMsg').textContent='Tap!';});at(Y+bars*4*b+.25,rrEval);};
function rrTap(){A.init();const t=A.ctx.currentTime;toneHit(t,900,820,.06,.3,'triangle');$('#rrPad').classList.add('hit');setTimeout(()=>$('#rrPad').classList.remove('hit'),80);if(rr.phase==='play')rr.taps.push(t);}
function rrEval(){rr.phase='idle';const used=new Set(),tol=Math.min(.15,rr.b*.3);let hit=0,err=0;rr.exp.forEach(e=>{let best=-1,bd=1e9;rr.taps.forEach((t,j)=>{if(used.has(j))return;const d=Math.abs(t-e);if(d<tol&&d<bd){bd=d;best=j;}});if(best>=0){used.add(best);hit++;err+=bd;}});
 const extra=rr.taps.length-used.size,score=Math.max(0,Math.round(100*(hit-extra*.5)/rr.exp.length));rr.results.push(score);statScore('rread',score);$('#rrLast').textContent=score+'%';$('#rrAvg').textContent=Math.round(rr.results.reduce((a,b)=>a+b,0)/rr.results.length)+'%';
 $('#rrMsg').textContent=`${score}%: ${hit} of ${rr.exp.length} notes on time${extra?`, ${extra} extra tap${extra>1?'s':''}`:''}${hit?`, ${Math.round(err/hit*1000)} ms off on average`:''}.`;}
$('#rrPad').addEventListener('pointerdown',e=>{e.preventDefault();rrTap();});
document.addEventListener('keydown',e=>{if(current!=='rread'||e.key!==' '||e.repeat)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;e.preventDefault();e.stopImmediatePropagation();rrTap();},true);
$('#rrNew').onclick=()=>{rrStop();rrGen();$('#rrMsg').textContent='Press Start.';};$('#rrHear').onclick=rrHearIt;['#rrLevel','#rrBars'].forEach(id=>$(id).addEventListener('change',()=>{rrStop();rrGen();}));
rrGen();stoppers.push(rrStop);
hooks.rread={hide:rrStop,midi(m,v,on){if(on)rrTap();}};
});

