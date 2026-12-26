// Produced by Jack Orville Rose Jr
/* ================= 22 PROGRESSION GENERATOR ================= */
lazyTool('gen',()=>{
const MOODS={
 happy:{mode:'major',size:3,style:'strum',start:[[0,5],[3,1]],T:{0:{3:3,4:3,5:2,1:1},1:{4:4,3:1},2:{5:2,3:2},3:{4:3,0:3,1:1,5:1},4:{0:4,5:2,3:1},5:{3:3,1:2,4:2}},end:[4,3],why:'Bright major chords. The last chord is V or IV, so it pulls back to I when it loops.'},
 sad:{mode:'minor',size:3,style:'strum',start:[[0,5]],T:{0:{5:3,3:3,6:2,4:1},2:{5:2,6:2,3:1},3:{0:3,6:2,4:2,5:1},4:{0:4,5:2},5:{2:2,6:3,3:2,0:1},6:{2:3,0:3,5:1}},end:[4,6,3],why:'Natural minor. The iv and VI chords bring the sad colour; ending on v, VII or iv leads back home to i.'},
 epic:{mode:'minor',size:3,style:'block',start:[[0,5]],T:{0:{5:4,6:2,2:2},5:{2:3,6:4,3:1},2:{6:4,5:1},6:{0:4,2:1,5:1},3:{5:2,6:2}},end:[6,3],why:'The i–VI–III–VII family heard in film and game scores: big major chords inside a minor key.'},
 dreamy:{mode:'major',size:4,style:'arp',start:[[0,3],[3,2]],T:{0:{3:4,5:2,2:2},3:{0:3,2:2,5:2},2:{5:3,3:2},5:{3:3,1:2,2:1},1:{4:2,3:2,2:1},4:{0:2,3:2}},end:[3,1],why:'Soft seventh chords drifting between I and IV, without strong V–I pulls.'},
 jazzy:{mode:'major',size:4,style:'block',start:[[0,3],[1,3],[5,1]],T:{0:{5:4,3:2,1:2},5:{1:5},1:{4:6},4:{0:5,5:1},3:{6:2,2:2,1:2},2:{5:4},6:{2:3}},end:[4],why:'Seventh chords and ii–V–I moves, the backbone of jazz standards.'},
 lofi:{mode:'major',size:4,style:'arp',start:[[3,3],[1,3],[0,2],[5,2]],T:{0:{5:3,3:3,1:2},1:{4:4,2:2},2:{5:4,1:1},3:{2:3,4:2,1:2,0:1},4:{0:3,2:2,5:1},5:{1:4,3:2,2:1}},end:[4,1,2],why:'Lazy seventh chords that keep drifting (IVmaj7–iii7–vi7, ii7–V7) without ever landing hard. Play it slow.'},
 mysterious:{mode:'minor',size:4,style:'arp',start:[[0,5]],T:{0:{5:3,1:3,3:2},5:{1:3,0:2,3:2,6:1},1:{4:3,0:2,5:1},3:{1:2,0:3,6:1},4:{0:4,5:1},6:{5:2,0:2}},end:[1,4],why:'Minor sevenths and the half-diminished ii chord hover without resolving, so it sounds unsettled and secretive.'}};
const pg={mood:'happy',prog:[],locked:[],hist:[]};
fillKeys('#pgKey',0);
$('#pgMoods').innerHTML=Object.keys(MOODS).map(k=>`<button class="btn" data-m="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('');
function wpick(o){const e=Object.entries(o);let r=Math.random()*e.reduce((a,[,w])=>a+w,0);for(const[k,w]of e){if((r-=w)<0)return+k;}return+e[0][0];}
const pgDia=()=>{const M=MOODS[pg.mood];return diatonic(+$('#pgKey').value,M.mode,M.size);};
function pgGen(){const M=MOODS[pg.mood],n=+$('#pgLen').value,out=[];if(pg.prog.length){pg.hist.push({mood:pg.mood,prog:pg.prog.slice(),locked:pg.locked.slice()});if(pg.hist.length>30)pg.hist.shift();}
 for(let i=0;i<n;i++){if(pg.locked[i]&&pg.prog[i]!=null){out.push(pg.prog[i]);continue;}let d;
  if(i===0)d=wpick(Object.fromEntries(M.start));
  else{const T=M.T[out[i-1]]||M.T[0];if(i===n-1){const c=Object.fromEntries(Object.entries(T).filter(([k])=>M.end.includes(+k)));d=Object.keys(c).length?wpick(c):M.end[Math.floor(Math.random()*M.end.length)];}else d=wpick(T);}
  out.push(d);}
 pg.prog=out;pg.locked=pg.locked.slice(0,n);pgRender();}
function pgRender(){const dia=pgDia();document.querySelectorAll('#pgMoods .btn').forEach(b=>b.classList.toggle('on',b.dataset.m===pg.mood));
 $('#pgCards').innerHTML=pg.prog.map((d,i)=>`<div class="pgc${pg.locked[i]?' locked':''}" data-i="${i}"><b>${dia[d].sym}</b><span>${dia[d].rn}</span><button data-lock="${i}">${pg.locked[i]?'Locked':'Lock'}</button></div>`).join('');
 $('#pgWhy').textContent=MOODS[pg.mood].why;$('#pgBack').disabled=!pg.hist.length;}
$('#pgMoods').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;pg.mood=b.dataset.m;pg.locked=[];pgGen();});
$('#pgCards').addEventListener('click',e=>{const l=e.target.closest('[data-lock]');if(l){const i=+l.dataset.lock;pg.locked[i]=!pg.locked[i];pgRender();return;}const c=e.target.closest('.pgc');if(!c)return;A.init();playChord(pgDia()[pg.prog[+c.dataset.i]].midis,A.ctx.currentTime,{dur:1.3,style:'strum',inst:$('#pgInst').value});});
$('#pgGen').onclick=pgGen;$('#pgBack').onclick=()=>{const h=pg.hist.pop();if(!h)return;pg.mood=h.mood;pg.prog=h.prog;pg.locked=h.locked;if(+$('#pgLen').value!==pg.prog.length)$('#pgLen').value=String(pg.prog.length);pgRender();};$('#pgLen').onchange=pgGen;$('#pgKey').onchange=pgRender;
const pgBeat=()=>60/Math.max(40,Math.min(200,+$('#pgBpm').value||96));
const pgClock=new Clock(()=>pgBeat(),(s,t)=>{if(s%4||!pg.prog.length)return;const dia=pgDia(),ch=dia[pg.prog[(s/4)%pg.prog.length]];playChord(ch.midis,t,{dur:4*pgBeat()*.96,inst:$('#pgInst').value,style:MOODS[pg.mood].style,beat:pgBeat()});});
pgClock.onVisual=s=>{if(s%4)return;const i=(s/4)%pg.prog.length;document.querySelectorAll('#pgCards .pgc').forEach((c,k)=>c.classList.toggle('on',k===i));};
pgClock.onStop=()=>document.querySelectorAll('#pgCards .pgc').forEach(c=>c.classList.remove('on'));
const pgToggle=bindPlay(pgClock,$('#pgPlay'),'▶ Play');
const pgRoman=()=>{const dia=pgDia();return pg.prog.map(d=>dia[d].rn).join(' ');};
$('#pgToCP').onclick=()=>{const M=MOODS[pg.mood];$('#cKey').value=$('#pgKey').value;$('#cMode').value=M.mode;$('#cType').value=String(M.size);cs.prog=[...pg.prog];cRender();toast('Sent to the Chord Player');};
$('#pgToSong').onclick=()=>{$('#sgKey').value=$('#pgKey').value;$('#sgMode').value=MOODS[pg.mood].mode;sg.secs.push({t:'Verse',p:pgRoman(),r:2});sgBuild();toast('Added to the Song Planner as a new Verse');};
$('#pgToSolo').onclick=()=>{$('#soKey').value=$('#pgKey').value;$('#soMode').value=MOODS[pg.mood].mode;$('#soProg').value=pgRoman();soCalc();toast('Sent to the Soloing Helper');};
$('#pgToBass').onclick=()=>{$('#blKey').value=$('#pgKey').value;$('#blMode').value=MOODS[pg.mood].mode;$('#blProg').value=pgRoman();blCalc();toast('Sent to the Bass Line Maker');};
pgGen();
hooks.gen={toggle:pgToggle};
});

