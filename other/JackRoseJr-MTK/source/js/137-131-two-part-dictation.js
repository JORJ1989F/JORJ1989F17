// Produced by Jack Orville Rose Jr
/* ================= 131 TWO-PART DICTATION ================= */
lazyTool('twopart',()=>{
const tp={q:null,pos:{top:0,bot:0},res:{top:[],bot:[]},score:0,total:0,held:{},done:false};
function gen(){const n=+$('#tpLen').value,key=[0,2,5,7,9][Math.floor(Math.random()*5)],dia=diatonic(key,'major',3),P={3:[[0,4,0]],4:[[0,3,4,0],[0,5,4,0],[0,1,4,0]],6:[[0,5,3,4,4,0],[0,3,1,4,5,0]]}[n],prog=P[Math.floor(Math.random()*P.length)];
 const fitB=m=>{while(m>50)m-=12;while(m<38)m+=12;return m;};const bot=prog.map(d=>fitB(36+mod12(dia[d].midis[0])));const top=[];let prev=null;prog.forEach((d,i)=>{const tones=dia[d].midis.map(m=>mod12(m));const cands=[];for(let m=62;m<=79;m++)if(tones.includes(mod12(m)))cands.push(m);let pick=prev==null?cands[Math.floor(Math.random()*cands.length)]:cands.sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev))[Math.random()<.7?0:1];if(i===prog.length-1){const r=cands.filter(m=>mod12(m)===key);if(r.length)pick=r.sort((a,b)=>Math.abs(a-prev)-Math.abs(b-prev))[0];}top.push(pick);prev=pick;});return{key,top,bot,dia,prog};}
function slots(){['top','bot'].forEach(L=>{$(L==='top'?'#tpTop':'#tpBot').innerHTML=tp.q?tp.q[L].map((m,i)=>{const r=tp.res[L][i];return`<span class="${r||''}">${r?SHARPN[mod12(r==='bad'&&!tp.done?tp.res[L+'W'][i]:m)]:'?'}</span>`;}).join(''):'';});}
function play(which){if(!tp.q)return;A.init();const b=60/72,t0=A.ctx.currentTime+.05;tp.q.top.forEach((m,i)=>{if(which!=='bot')voice(m,{when:t0+i*b,dur:b*.95,vel:.55});if(which!=='top')voice(tp.q.bot[i],{inst:'bass',when:t0+i*b,dur:b*.95,vel:.85});});}
$('#tpNew').onclick=()=>{tp.q=gen();tp.pos={top:0,bot:0};tp.res={top:[],bot:[],topW:[],botW:[]};tp.done=false;['#tpBoth','#tpMel','#tpBass'].forEach(id=>$(id).disabled=false);$('#tpMsg').textContent=`Key of ${pretty(MAJ_KEYS[tp.q.key])} major. Write both lines.`;$('#tpLine').value='top';slots();play('both');};
function input(m){const q=tp.q;if(!q||tp.done)return;const L=$('#tpLine').value,i=tp.pos[L];if(i>=q[L].length){toast('That line is finished; switch to the other one');return;}const ok=mod12(m)===mod12(q[L][i]);tp.res[L][i]=ok?'good':'bad';tp.res[L+'W'][i]=m;tp.pos[L]++;slots();
 if(tp.pos[L]>=q[L].length&&tp.pos[L==='top'?'bot':'top']<q[L==='top'?'bot':'top'].length){$('#tpLine').value=L==='top'?'bot':'top';$('#tpMsg').textContent=`Now the ${L==='top'?'bass':'melody'}.`;}
 if(tp.pos.top>=q.top.length&&tp.pos.bot>=q.bot.length){tp.done=true;const allOk=[...tp.res.top,...tp.res.bot].every(r=>r==='good');tp.total++;if(allOk)tp.score++;stat('twopart',allOk);$('#tpScore').textContent=tp.score+'/'+tp.total;const wrong=[...tp.res.top,...tp.res.bot].filter(r=>r==='bad').length;$('#tpMsg').textContent=allOk?'✓ Both lines right!':`✗ ${wrong} note${wrong>1?'s':''} wrong. The answer is shown; listen again.`;slots();}}
const kb=makeKeyboard($('#tpKb'),36,84,{onDown:m=>{A.init();tp.held[m]=voice(m,{inst:m<55?'bass':'piano'});input(m);},onUp:m=>{if(tp.held[m]){tp.held[m].stop();delete tp.held[m];}}});
KBT.twopart={on:m=>{const mm=$('#tpLine').value==='bot'?m-24:m;kb.setDown(mm,true);A.init();tp.held[mm]=voice(mm,{inst:mm<55?'bass':'piano'});input(mm);},off:m=>{const mm=$('#tpLine').value==='bot'?m-24:m;kb.setDown(mm,false);if(tp.held[mm]){tp.held[mm].stop();delete tp.held[mm];}}};
$('#tpBoth').onclick=()=>play('both');$('#tpMel').onclick=()=>play('top');$('#tpBass').onclick=()=>play('bot');
hooks.twopart={hide:relKeys,toggle:()=>tp.q&&!tp.done?play('both'):$('#tpNew').click(),midi(m,v,on){if(on)input(m);}};
});

