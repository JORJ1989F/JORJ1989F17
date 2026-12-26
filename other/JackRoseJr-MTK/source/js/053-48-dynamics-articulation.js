// Produced by Jack Orville Rose Jr
/* ================= 48 DYNAMICS & ARTICULATION ================= */
lazyTool('dyn',()=>{
const dy={q:null,answered:false,score:0,total:0,streak:0};
function dyPhrase(){let d=Math.floor(Math.random()*3);const out=[];for(let i=0;i<6;i++){out.push(60+MAJOR[mod12(d)%7]+12*Math.floor(d/7));d=Math.max(0,Math.min(8,d+[-1,1,1,-2,2,0][Math.floor(Math.random()*6)]));}return out;}
function dyPlay(ph,{vel,dur=.9,t0=0}){A.init();const beat=dy.slow?.85:.5,t=A.ctx.currentTime+.08+t0*(dy.slow?1.7:1);ph.forEach((m,i)=>voice(m,{inst:$('#dyInst').value||'piano',when:t+i*beat,dur:beat*dur,vel:Array.isArray(vel)?vel[i]:vel}));}
function dyNew(){let type=$('#dyType').value;if(type==='mix')type=['loud','artic','cresc','accent'][Math.floor(Math.random()*4)];const lv=+$('#dyLevel').value,ph=dyPhrase();const q={type,ph};dy.answered=false;
 if(type==='loud'){const f=[2.4,1.6,1.3][lv],lo=.28;q.ans=Math.random()<.5?'A':'B';q.va=q.ans==='A'?Math.min(.95,lo*f):lo;q.vb=q.ans==='B'?Math.min(.95,lo*f):lo;q.opts=[['A','A was louder'],['B','B was louder']];q.text='Which one was louder, A or B?';q.tip='Volume changes are called dynamics: p (soft), mp, mf, f (loud).';}
 else if(type==='artic'){const sh=[.22,.35,.5][lv],lg=[1.05,1,.92][lv];q.ans=Math.random()<.5?'stac':'leg';q.dur=q.ans==='stac'?sh:lg;q.opts=[['stac','Short (staccato)'],['leg','Smooth (legato)']];q.text='Were the notes short and detached, or smooth and connected?';q.tip='Staccato notes are cut short with gaps between; legato notes join smoothly.';}
 else if(type==='cresc'){const r=[[.12,.85],[.2,.65],[.3,.55]][lv];q.ans=Math.random()<.5?'cr':'de';q.vel=Array.from({length:6},(_,i)=>{const x=i/5;return q.ans==='cr'?r[0]+(r[1]-r[0])*x:r[1]-(r[1]-r[0])*x;});q.opts=[['cr','Getting louder (crescendo)'],['de','Getting softer (decrescendo)']];q.text='Did the phrase get louder or softer?';q.tip='A crescendo grows louder; a decrescendo (or diminuendo) fades.';}
 else{const f=[2.6,1.9,1.45][lv],i=Math.floor(Math.random()*6);q.ans=String(i+1);q.vel=Array.from({length:6},(_,k)=>k===i?Math.min(.95,.3*f):.3);q.opts=Array.from({length:6},(_,k)=>[String(k+1),'Note '+(k+1)]);q.text='Which note had the accent?';q.tip='An accent (>) makes one note stand out by playing it harder.';}
 dy.q=q;$('#dyQ').textContent=q.text;$('#dyTip').textContent='';$('#dyAns').innerHTML=q.opts.map(([v,l])=>`<button class="btn" data-v="${v}">${l}</button>`).join('');
 $('#dyPlays').innerHTML=(type==='loud'?'<button class="btn" data-pl="A">▶ Play A</button><button class="btn" data-pl="B">▶ Play B</button><button class="btn" data-pl="AB">▶ A then B</button>':'<button class="btn" data-pl="1">↻ Play again</button>')+'<button class="btn" data-pl="slow">🐢 Slower</button>';dyHear('AB');}
function dyHear(w){const q=dy.q;if(!q)return;if(q.type==='loud'){if(w==='A')dyPlay(q.ph,{vel:q.va});else if(w==='B')dyPlay(q.ph,{vel:q.vb});else{dyPlay(q.ph,{vel:q.va});dyPlay(q.ph,{vel:q.vb,t0:3.6});}}
 else if(q.type==='artic')dyPlay(q.ph,{vel:.45,dur:q.dur});else dyPlay(q.ph,{vel:q.vel});}
$('#dyPlays').addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(!b)return;if(b.dataset.pl==='slow'){dy.slow=true;dyHear('AB');dy.slow=false;}else dyHear(b.dataset.pl);});
if(!INSTR[$('#dyInst').value])$('#dyInst').value='piano';
$('#dyAns').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!dy.q||dy.answered)return;dy.answered=true;dy.total++;const ok=b.dataset.v===dy.q.ans;stat('dyn',ok);
 if(ok){dy.score++;dy.streak++;b.classList.add('good');}else{dy.streak=0;b.classList.add('bad');[...$('#dyAns').children].forEach(x=>{if(x.dataset.v===dy.q.ans)x.classList.add('good');});}
 $('#dyQ').textContent=ok?'✓ Correct':'✗ Not quite';$('#dyTip').textContent=dy.q.tip;$('#dyScore').textContent=dy.score+'/'+dy.total;$('#dyStreak').textContent=dy.streak;});
$('#dyNew').onclick=dyNew;
hooks.dyn={toggle:()=>dy.q&&!dy.answered?dyHear('AB'):dyNew()};
});

