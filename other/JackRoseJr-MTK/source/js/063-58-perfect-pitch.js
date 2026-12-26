// Produced by Jack Orville Rose Jr
/* ================= 58 PERFECT PITCH ================= */
lazyTool('abspitch',()=>{
const AP_SETS={nat:[0,2,4,5,7,9,11],all:[0,1,2,3,4,5,6,7,8,9,10,11],cfg:[0,5,7]};
const ap={q:null,answered:false,score:0,total:0,streak:0,last:null};
function apRenderAns(){$('#apAns').innerHTML=AP_SETS[$('#apSet').value].map(p=>`<button class="btn" data-p="${p}">${SHARPN[p]}</button>`).join('');}
function apPlay(first){if(!ap.q)return;A.init();let t=A.ctx.currentTime+.08;if(first&&$('#apWipe').checked){for(let i=0;i<5;i++)voice(48+Math.floor(Math.random()*30),{when:t+i*.09,dur:.12,vel:.25,inst:'piano'});t+=1.2;}voice(ap.q.m,{when:t,dur:1.6,vel:.6,inst:$('#apInst').value||'piano'});}
function apNew(){const set=AP_SETS[$('#apSet').value];let p;do{p=set[Math.floor(Math.random()*set.length)];}while(set.length>1&&p===ap.last);ap.last=p;ap.q={p,m:48+p+12*Math.floor(Math.random()*2)+(Math.random()<.25?12:0)};ap.answered=false;apRenderAns();$('#apMsg').textContent='Which note is it?';$('#apReplay').disabled=false;apPlay(true);}
function apConf(){const S=store.get('apStats',{})||{},rows=[];for(const[t,o]of Object.entries(S))for(const[a,n]of Object.entries(o))if(a!==t)rows.push({t,a,n});rows.sort((x,y)=>y.n-x.n);
 const tot={};for(const[t,o]of Object.entries(S)){const all=Object.values(o).reduce((a,b)=>a+b,0);tot[t]={all,ok:o[t]||0};}
 $('#apConf').innerHTML=(Object.keys(tot).length?Object.entries(tot).sort((a,b)=>a[1].ok/a[1].all-b[1].ok/b[1].all).map(([t,x])=>`<span class="${x.ok/x.all<.5?'lo':x.ok/x.all>=.85?'hi':''}">${SHARPN[t]}<b>${Math.round(100*x.ok/x.all)}%</b> <i class="muted" style="font-style:normal">${x.ok}/${x.all}</i></span>`).join(''):'')+
  (rows.length?rows.slice(0,6).map(r=>`<span class="lo">You hear ${SHARPN[r.t]} as ${SHARPN[r.a]} <b>${r.n}×</b></span>`).join(''):'')||'<span class="muted" style="border:0;background:none;padding:0">Answer some notes to see your results.</span>';}
$('#apAns').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b||!ap.q||ap.answered)return;ap.answered=true;ap.total++;const a=+b.dataset.p,ok=a===ap.q.p;stat('abspitch',ok);const S=store.get('apStats',{})||{};(S[ap.q.p]=S[ap.q.p]||{})[a]=(S[ap.q.p][a]||0)+1;store.set('apStats',S);
 if(ok){ap.score++;ap.streak++;b.classList.add('good');}else{ap.streak=0;b.classList.add('bad');[...$('#apAns').children].forEach(x=>{if(+x.dataset.p===ap.q.p)x.classList.add('good');});A.init();voice(48+a+12*Math.floor((ap.q.m-48)/12),{dur:.8,vel:.45,when:A.ctx.currentTime+.05});voice(ap.q.m,{dur:1,vel:.55,when:A.ctx.currentTime+.9});}
 $('#apMsg').textContent=ok?`✓ ${noteName(ap.q.m)}`:`✗ It was ${SHARPN[ap.q.p]}. Hear yours, then the real one.`;$('#apScore').textContent=ap.score+'/'+ap.total;$('#apStreak').textContent=ap.streak;apConf();});
$('#apNew').onclick=apNew;$('#apReplay').onclick=()=>apPlay(false);$('#apSet').onchange=()=>{ap.q=null;apRenderAns();};$('#apReset').onclick=()=>{store.set('apStats',{});apConf();};
if(!INSTR[$('#apInst').value])$('#apInst').value='piano';apRenderAns();apConf();
hooks.abspitch={toggle:()=>ap.q&&!ap.answered?apPlay(false):apNew()};
});

