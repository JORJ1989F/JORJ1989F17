// Produced by Jack Orville Rose Jr
/* ================= 27 PRACTICE LOG ================= */
const pr={log:store.get('plog',[]),run:false,start:0,acc:0,tick:0,goalHit:false};
if(!Array.isArray(pr.log))pr.log=[];
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const prElapsed=()=>pr.acc+(pr.run?Date.now()-pr.start:0);
const prFmt=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60,ss=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${ss}`:`${m}:${ss}`;};
$('#prWhat').innerHTML=['Instrument practice','Songs','Technique','Theory','Ear training','Writing'].concat(TOOLS.map(t=>t[1])).map(n=>`<option>${esc(n)}</option>`).join('');
$('#prDate').value=ymd(new Date());
function prTick(){const ms=prElapsed(),goal=+$('#prGoal').value*60000;$('#prTime').textContent=prFmt(ms);$('#prBar').style.width=Math.min(100,ms/goal*100)+'%';
 const hd=$('#hdrTimer');hd.style.display=pr.run?'inline':'none';hd.textContent='Practising '+prFmt(ms);
 if(pr.run&&!pr.goalHit&&ms>=goal){pr.goalHit=true;A.init();const t=A.ctx.currentTime;voice(79,{inst:'bell',when:t,dur:1.4,vel:.5});voice(84,{inst:'bell',when:t+.25,dur:1.6,vel:.5});toast('Goal reached. Nice work!');}}
$('#prGo').onclick=()=>{if(pr.run){pr.acc+=Date.now()-pr.start;pr.run=false;clearInterval(pr.tick);$('#prGo').textContent='▶ Resume';$('#prGo').classList.remove('on');}
 else{pr.start=Date.now();pr.run=true;clearInterval(pr.tick);pr.tick=setInterval(prTick,250);$('#prGo').textContent='❚❚ Pause';$('#prGo').classList.add('on');}prTick();};
function prResetTimer(){pr.run=false;pr.acc=0;pr.goalHit=false;clearInterval(pr.tick);$('#prGo').textContent='▶ Start';$('#prGo').classList.remove('on');prTick();}
$('#prReset').onclick=prResetTimer;$('#prGoal').onchange=()=>{pr.goalHit=prElapsed()>=+$('#prGoal').value*60000;prTick();};
function prAdd(date,mins,what,note){pr.log.push({id:Date.now()+Math.random(),date,mins,what,note});store.set('plog',pr.log);prRender();}
$('#prSave').onclick=()=>{const mins=Math.round(prElapsed()/60000);if(mins<1){toast('Practise for at least a minute before saving');return;}prAdd(ymd(new Date()),mins,$('#prWhat').value,$('#prNote').value.trim());$('#prNote').value='';prResetTimer();toast(`Saved ${mins} min`);};
$('#prAdd').onclick=()=>{const d=$('#prDate').value,m=Math.round(+$('#prMins').value);if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!(m>0)){toast('Pick a date and minutes');return;}prAdd(d,m,$('#prWhat').value,$('#prNote').value.trim());toast('Session added');};
$('#prLog').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;pr.log=pr.log.filter(x=>String(x.id)!==b.dataset.del);store.set('plog',pr.log);prRender();});
function prRender(){const by={};pr.log.forEach(x=>{by[x.date]=(by[x.date]||0)+(+x.mins||0);});const today=new Date(),days=[];for(let i=6;i>=0;i--){const d=new Date(today);d.setDate(d.getDate()-i);days.push(d);}
 const week=days.reduce((a,d)=>a+(by[ymd(d)]||0),0);let streak=0;const d=new Date(today);if(!by[ymd(d)])d.setDate(d.getDate()-1);while(by[ymd(d)]){streak++;d.setDate(d.getDate()-1);}
 $('#prStats').innerHTML=`<div>Today<b>${by[ymd(today)]||0} min</b></div><div>Last 7 days<b>${week} min</b></div><div>Streak<b>${streak} day${streak===1?'':'s'}</b></div><div>Sessions logged<b>${pr.log.length}</b></div>`;
 const max=Math.max(10,...days.map(x=>by[ymd(x)]||0));
 $('#prWeek').innerHTML=days.map((x,i)=>{const v=by[ymd(x)]||0;return`<div class="${i===6?'today':''}"><em>${v||''}</em><i style="height:${v/max*100}%"></i>${x.toLocaleDateString(undefined,{weekday:'short'})}</div>`;}).join('');
 {const end=new Date(today);end.setDate(end.getDate()+(6-end.getDay()));const start=new Date(end);start.setDate(start.getDate()-26*7+1);let h='';
  for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){const k=ymd(d),v=by[k]||0,fut=d>today,l=fut?'fut':v===0?'l0':v<15?'l1':v<30?'l2':v<60?'l3':'l4';h+=`<i class="${l}" title="${k}: ${v} min"></i>`;}
  $('#prHeat').innerHTML=h;$('#prHeat').scrollLeft=1e5;}
 const rows=pr.log.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id).slice(0,40);
 $('#prLog').innerHTML=rows.length?`<thead><tr><th>Date</th><th>What</th><th>Note</th><th class="n">Minutes</th><th></th></tr></thead><tbody>${rows.map(x=>`<tr><td style="white-space:nowrap">${esc(x.date)}</td><td>${esc(x.what)}</td><td>${esc(x.note||'')}</td><td class="n">${+x.mins||0}</td><td><button class="btn sm" data-del="${esc(x.id)}" aria-label="Delete session">✕</button></td></tr>`).join('')}</tbody>`:'<tbody><tr><td class="muted">No sessions yet. Start the timer, then save your first session.</td></tr></tbody>';}
$('#prCsv').onclick=()=>{if(!pr.log.length){toast('Nothing logged yet');return;}const q=v=>{v=String(v??'');return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};const csv='Date,Minutes,What,Note\n'+pr.log.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(x=>[x.date,+x.mins||0,x.what,x.note||''].map(q).join(',')).join('\n');saveFile(`Practice log ${ymd(new Date())}.csv`,new Blob([csv],{type:'text/csv'}));};
prRender();prTick();
hooks.practice={show(){prRender();}};

