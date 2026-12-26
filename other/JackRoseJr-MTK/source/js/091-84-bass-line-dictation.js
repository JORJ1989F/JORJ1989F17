// Produced by Jack Orville Rose Jr
/* ================= 84 BASS LINE DICTATION ================= */
lazyTool('bassdict',()=>{
const bd={rv:0,q:null,pos:0,score:0,total:0,streak:0,held:{},timers:[]};
function bdGen(){const lv=+$('#bdLevel').value,key=Math.floor(Math.random()*12),dia=diatonic(key,'major',3),progs=[[0,3,4,0],[0,5,3,4],[0,4,5,3],[0,3,0,4],[5,3,0,4]],prog=progs[Math.floor(Math.random()*progs.length)];const fit=m=>{while(m>52)m-=12;while(m<36)m+=12;return m;};const notes=[];
 prog.forEach((d,b)=>{const c=dia[d],r=fit(36+mod12(c.midis[0])),nx=fit(36+mod12(dia[prog[(b+1)%4]].midis[0]));if(lv===0)notes.push({m:r,beat:b*4,d:3.8});else if(lv===1){notes.push({m:r,beat:b*4,d:1.8},{m:fit(r+7)>r?r+7:r-5,beat:b*4+2,d:1.8});}
  else{const third=c.midis[1]-c.midis[0],five=c.midis[2]-c.midis[0];[r,r+third,r+five,nx+(Math.random()<.5?-1:1)].forEach((m,k)=>notes.push({m,beat:b*4+k,d:.9}));}});return{key,dia,prog,notes};}
function bdStop(){bd.timers.forEach(clearTimeout);bd.timers=[];}
function bdPlay(bassOnly){if(!bd.q)return;bdStop();A.init();const beat=60/Math.max(50,Math.min(160,+$('#bdBpm').value||90)),t=A.ctx.currentTime+.1;
 bd.q.notes.forEach(n=>voice(n.m,{inst:'bass',when:t+n.beat*beat,dur:n.d*beat,vel:.9}));if(!bassOnly){bd.q.prog.forEach((d,b)=>{bd.q.dia[d].midis.forEach(m=>voice(m+12,{inst:'epiano',when:t+b*4*beat,dur:3.9*beat,vel:.18}));for(let k=0;k<4;k++){const tt=t+(b*4+k)*beat;if(k%2===0)DRUMS.kick(tt);else DRUMS.snare(tt);DRUMS.hat(tt);DRUMS.hat(tt+beat/2);}});}}
function bdSlots(){const q=bd.q;$('#bdSlots').innerHTML=q?q.notes.map((n,i)=>`<span class="${q.res[i]||''}">${q.res[i]?SHARPN[mod12(q.res[i]==='bad'?q.wrong[i]:n.m)]:'?'}</span>`).join(''):'';}
function bdNew(){clearTimeout(bd.rv);bd.q=bdGen();bd.q.res=[];bd.q.wrong=[];bd.pos=0;$('#bdReplay').disabled=$('#bdBassOnly').disabled=false;$('#bdMsg').textContent=`Play back the ${bd.q.notes.length} bass notes. The first chord is the key's home chord (${bd.q.dia[0].sym}).`;bdSlots();bdPlay(false);}
function bdInput(m){const q=bd.q;if(!q||bd.pos>=q.notes.length)return;const exp=q.notes[bd.pos].m,ok=mod12(exp)===mod12(m);if(ok){q.res[bd.pos]='good';bd.pos++;bdSlots();if(bd.pos>=q.notes.length){bd.score++;bd.total++;bd.streak++;stat('bassdict',true);$('#bdMsg').textContent='✓ All correct!';bdEnd();}}
 else{q.res[bd.pos]='bad';q.wrong[bd.pos]=m;bd.total++;bd.streak=0;stat('bassdict',false);bdSlots();bd.pos=q.notes.length;$('#bdMsg').textContent=`✗ That should have been ${SHARPN[mod12(exp)]}. The answer is shown below; listen again.`;bd.rv=setTimeout(()=>{if(bd.q!==q)return;$('#bdSlots').innerHTML=q.notes.map((n,i)=>`<span class="${q.res[i]==='bad'?'bad':'good'}">${SHARPN[mod12(n.m)]}</span>`).join('');bdPlay(true);},500);bdEnd();}}
function bdEnd(){$('#bdScore').textContent=bd.score+'/'+bd.total;$('#bdStreak').textContent=bd.streak;}
const bdKb=makeKeyboard($('#bdKb'),28,60,{onDown:m=>{A.init();if(bd.held[m])bd.held[m].stop();bd.held[m]=voice(m,{inst:'bass'});bdInput(m);},onUp:m=>{if(bd.held[m]){bd.held[m].stop();delete bd.held[m];}}});
KBT.bassdict={on:m=>{const mm=m-24;bdKb.setDown(mm,true);A.init();if(bd.held[mm])bd.held[mm].stop();bd.held[mm]=voice(mm,{inst:'bass'});bdInput(mm);},off:m=>{const mm=m-24;bdKb.setDown(mm,false);if(bd.held[mm]){bd.held[mm].stop();delete bd.held[mm];}}};
$('#bdNew').onclick=bdNew;$('#bdReplay').onclick=()=>bdPlay(false);$('#bdBassOnly').onclick=()=>bdPlay(true);stoppers.push(bdStop);
hooks.bassdict={hide(){relKeys();bdStop();},midi(m,v,on){if(on)bdInput(m);}};
});

