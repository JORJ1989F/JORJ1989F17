// Produced by Jack Orville Rose Jr
/* ================= 145 GROOVE COPY ================= */
lazyTool('groovecopy',()=>{
const DR=['kick','snare','hat'],KEY={f:'kick',j:'snare',k:'hat'};const gc={q:null,phase:'idle',hits:[],timers:[],T0:0,st:0,best:store.get('gcBest',null)};if(gc.best!=null)$('#gcBest').textContent=gc.best+'%';
function gen(){const lv=+$('#gcLevel').value,p={kick:[],snare:[],hat:[]};const K=[[[0,8],[0,6,8],[0,8,10]],[[0,6,10],[0,3,8,10],[0,7,10],[0,8,11,14]],[[0,3,6,10],[0,7,10,13],[0,2,7,10,14],[0,6,9,11]]][lv];p.kick=K[Math.floor(Math.random()*K.length)];p.snare=lv===2&&Math.random()<.6?[4,12,7].slice(0,2+Math.floor(Math.random()*2)):[4,12];
 p.hat=lv===2?[...Array(16).keys()].filter(i=>i%2===0||Math.random()<.4):[0,2,4,6,8,10,12,14];if(lv>=1&&Math.random()<.4)p.hat=p.hat.filter(i=>i!==14);return p;}
const bt=()=>60/(+$('#gcBpm').value||90);
function playP(p,t0){const st=bt()/4;DR.forEach(d=>p[d].forEach(s=>DRUMS[d](t0+s*st)));}
function grid(res){const st=16;let h='<div></div>'+Array.from({length:16},(_,i)=>`<div class="arn mono">${i%4===0?i/4+1:''}</div>`).join('');DR.forEach(d=>{h+=`<div class="arl">${d==='hat'?'Hi-hat':d[0].toUpperCase()+d.slice(1)}</div>`;for(let s=0;s<16;s++){const exp=gc.q&&gc.q[d].includes(s);let cls=exp?'exp':'';if(res){const r=res[d][s];if(r)cls+=' '+r;}h+=`<div class="gcc ${cls}${s%4===0?' b4':''}"></div>`;}});$('#gcGrid').innerHTML=h;}
$('#gcNew').onclick=()=>{gc.q=gen();$('#gcHear').disabled=$('#gcRec').disabled=false;$('#gcMsg').textContent='Listen, then press “Play it back”.';grid();$('#gcHear').click();};
$('#gcHear').onclick=()=>{if(!gc.q)return;A.init();const t0=A.ctx.currentTime+.05,b=bt();playP(gc.q,t0);playP(gc.q,t0+4*b);};
const hit=d=>{A.init();DRUMS[d](A.ctx.currentTime);const el=document.querySelector(`.gcpad[data-d="${d}"]`);if(el){el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),80);}if(gc.phase==='rec')gc.hits.push({d,t:A.ctx.currentTime});};
document.querySelectorAll('.gcpad').forEach(p=>p.addEventListener('pointerdown',e=>{e.preventDefault();hit(p.dataset.d);}));
document.addEventListener('keydown',e=>{if(current!=='groovecopy'||e.repeat||e.ctrlKey||e.metaKey)return;const d=KEY[e.key.toLowerCase()];if(!d)return;const tag=(document.activeElement||{}).tagName;if(['INPUT','SELECT','TEXTAREA'].includes(tag))return;e.preventDefault();e.stopImmediatePropagation();hit(d);},true);
$('#gcRec').onclick=()=>{if(!gc.q||gc.phase!=='idle')return;A.init();const b=bt(),T=A.ctx.currentTime+.15;gc.st=b/4;gc.T0=T+4*b;gc.hits=[];for(let i=0;i<4;i++)toneHit(T+i*b,i?1400:1900,i?1400:1900,.03,.3,'square');for(let i=0;i<4;i++)toneHit(gc.T0+i*b,1200,1200,.02,.08,'square');gc.phase='count';$('#gcMsg').textContent='Count-in: 1 · 2 · 3 · 4';
 const at=(s,f)=>gc.timers.push(setTimeout(f,Math.max(0,(s-A.ctx.currentTime)*1000)));at(gc.T0-b*.25,()=>{gc.phase='rec';$('#gcMsg').textContent='Play!';});at(gc.T0+4*b+b*.3,evalG);};
function evalG(){gc.phase='idle';const tol=Math.min(.12,gc.st*.45),res={kick:{},snare:{},hat:{}},used=new Set();let ok=0,exp=0;DR.forEach(d=>gc.q[d].forEach(s=>{exp++;const t=gc.T0+s*gc.st;let bi=-1,bd=1e9;gc.hits.forEach((h,j)=>{if(used.has(j)||h.d!==d)return;const dd=Math.abs(h.t-t);if(dd<tol&&dd<bd){bd=dd;bi=j;}});if(bi>=0){used.add(bi);ok++;res[d][s]='hitok';}else res[d][s]='miss';}));
 let extra=0;gc.hits.forEach((h,j)=>{if(used.has(j))return;extra++;const s=Math.round((h.t-gc.T0)/gc.st);if(s>=0&&s<16&&!res[h.d][s])res[h.d][s]='extra';});const sc=Math.max(0,Math.round(100*(ok-extra*.5)/exp));statScore('groovecopy',sc);$('#gcLast').textContent=sc+'%';if(gc.best==null||sc>gc.best){gc.best=sc;store.set('gcBest',sc);$('#gcBest').textContent=sc+'%';}
 $('#gcMsg').textContent=`${sc}%: ${ok} of ${exp} hits right${extra?`, ${extra} extra`:''}. Green = right, red outline = missed, red fill = extra.`;grid(res);}
grid();stoppers.push(()=>{gc.timers.forEach(clearTimeout);gc.timers=[];gc.phase='idle';});
hooks.groovecopy={toggle:()=>gc.q?$('#gcRec').click():$('#gcNew').click(),midi(m,v,on){if(!on)return;const d=midiDrum(m);hit(d==='kick'?'kick':d==='snare'||d==='clap'||d==='rim'?'snare':'hat');}};
});

