// Produced by Jack Orville Rose Jr
/* ================= 36 MELODY EAR TRAINER ================= */
lazyTool('melear',()=>{
const me={q:null,pos:0,score:0,total:0,streak:0,best:store.get('meBest',0),held:{},timer:0};
const meLen=()=>Math.min(6,3+Math.floor(me.streak/3));
function meStats(){if(me._t==null){me._t=me.total;me._s=me.score;}else if(me.total>me._t){statRec('melear',me.score-me._s,me.total-me._t,null);me._t=me.total;me._s=me.score;}$('#meScore').textContent=me.score+'/'+me.total;$('#meStreak').textContent=me.streak;$('#meBest').textContent=me.best;}
function meSlots(){const q=me.q;if(!q){$('#meSlots').innerHTML='';return;}$('#meSlots').innerHTML=q.notes.map((m,i)=>{const s=q.res[i];return`<span class="${s||''}">${s?SHARPN[mod12(s==='bad'?q.wrong[i]:m)]:(i<me.pos?'':'?')}</span>`;}).join('');}
function mePlay(){if(!me.q)return;A.init();const beat=60/Math.max(40,Math.min(180,+$('#meBpm').value||90));let t=A.ctx.currentTime+.08;if($('#meCad').checked&&me.q.tonic!=null){const T=me.q.tonic,sc=me.q.sc;[T-12,T,T+sc[2],T+sc[4]].forEach(m=>voice(m,{when:t,dur:1.1,vel:.45}));t+=1.5;}me.q.notes.forEach((m,i)=>voice(m,{when:t+i*beat,dur:beat*.9,vel:.65}));}
function meNew(){clearTimeout(me.timer);const key=$('#meKey').value==='rand'?Math.floor(Math.random()*12):0,sc=$('#meMode').value==='major'?MAJOR:NATMIN,n=meLen();const tonic=key>6?48+key:60+key;
 const degs=[0];let d=0;for(let i=1;i<n;i++){let st=[-2,-1,-1,1,1,2,3,-3][Math.floor(Math.random()*8)];d=Math.max(-3,Math.min(9,d+st));if(d===degs[i-1])d+=1;degs.push(d);}
 const notes=degs.map(x=>tonic+sc[((x%7)+7)%7]+12*Math.floor(x/7));
 me.q={notes,res:[],wrong:[],tonic,sc};me.pos=0;if($('#meFirst').checked){me.q.res[0]='given';me.pos=1;}
 $('#meReplay').disabled=false;$('#meMsg').textContent=`Play back the ${n}-note melody${$('#meFirst').checked?` (it starts on ${SHARPN[mod12(notes[0])]})`:''}.`;meSlots();mePlay();}
function meInput(m){const q=me.q;if(!q||me.pos>=q.notes.length)return;const exp=q.notes[me.pos],ok=$('#meOct').checked?mod12(exp)===mod12(m):exp===m;
 if(ok){q.res[me.pos]='good';me.pos++;meSlots();if(me.pos>=q.notes.length){me.score++;me.total++;me.streak++;if(me.streak>me.best){me.best=me.streak;store.set('meBest',me.best);}meStats();$('#meMsg').textContent=`✓ Nice! ${meLen()>q.notes.length?'Next one is longer.':''}`;me.timer=setTimeout(meNew,1400);}}
 else{q.res[me.pos]='bad';q.wrong[me.pos]=m;me.total++;me.streak=0;meStats();meSlots();const pv=me.pos>0?q.notes[me.pos-1]:null;me.pos=q.notes.length;
  const ivt=d=>{const a=Math.abs(d)%12||(d?12:0);return d===0?'the same note again':`a ${((INTERVALS.find(x=>x[0]===a)||[0,a+' half steps'])[1]).toLowerCase()} ${d>0?'up':'down'}`;};
  $('#meMsg').textContent=`✗ That note should have been ${SHARPN[mod12(exp)]}`+(pv!=null?`: ${ivt(exp-pv)} from ${SHARPN[mod12(pv)]}. You played ${ivt(($('#meOct').checked?((mod12(m-pv)+6)%12)-6:m-pv))}.`:'.')+' Listen again: the answer is shown below.';
  setTimeout(()=>{$('#meSlots').innerHTML=q.notes.map((x,i)=>`<span class="${q.res[i]==='bad'?'bad':'good'}">${SHARPN[mod12(x)]}</span>`).join('');mePlay();},500);}}
function meOn(m){A.init();if(me.held[m])me.held[m].stop();me.held[m]=voice(m,{inst:'piano'});meInput(m);}
function meOff(m){if(me.held[m]){me.held[m].stop();delete me.held[m];}}
const meKb=makeKeyboard($('#meKb'),48,84,{onDown:meOn,onUp:meOff});
KBT.melear={on:m=>{meKb.setDown(m,true);meOn(m);},off:m=>{meKb.setDown(m,false);meOff(m);}};
$('#meNew').onclick=meNew;$('#meReplay').onclick=mePlay;meStats();
hooks.melear={hide:()=>{clearTimeout(me.timer);relKeys();}};
});

