// Produced by Jack Orville Rose Jr
/* ================= 35 VOICING EXPLORER ================= */
lazyTool('voicing',()=>{
const VQ=[['maj7','Major 7th',[0,4,7,11]],['7','Dominant 7th',[0,4,7,10]],['m7','Minor 7th',[0,3,7,10]],['m7♭5','Half-diminished',[0,3,6,10]],['dim7','Diminished 7th',[0,3,6,9]],['6','Major 6th',[0,4,7,9]],['m6','Minor 6th',[0,3,7,9]],['','Major triad',[0,4,7]],['m','Minor triad',[0,3,7]],['maj9','Major 9th',[0,4,7,11,14]],['9','Dominant 9th',[0,4,7,10,14]],['m9','Minor 9th',[0,3,7,10,14]]];
const VSTYLE=[['close','Close, root position'],['inv1','1st inversion'],['inv2','2nd inversion'],['inv3','3rd inversion'],['drop2','Drop 2'],['drop3','Drop 3'],['spread','Open / spread'],['shell','Shell (1-3-7)'],['rootA','Rootless A (3-5-7-9)'],['rootB','Rootless B (7-9-3-5)'],['quartal','Quartal (stacked 4ths)']];
['#vRoot','#vlR1','#vlR2'].forEach(id=>{$(id).innerHTML=ROOTS.map(r=>`<option value="${r}">${pretty(r)}</option>`).join('');});
CHORD_LIB.forEach(c=>{if(c.iv.length<3||VQ.some(q=>q[0]===c.sym))return;VQ.push([c.sym,c.name,c.iv,c.bass]);});
['#vQ','#vlQ1','#vlQ2'].forEach(id=>{$(id).innerHTML=VQ.map((q,i)=>`<option value="${i}">${q[1]}</option>`).join('');});
const vSym=(root,q)=>{if(q[3]==null)return pretty(root)+q[0];const[d,s]=IV_DEG[mod12(q[3])];return pretty(root)+q[0].split('/')[0]+'/'+pretty(spellDeg(root,d,s));};
const vBass=(v,pc,q)=>{if(!v||q[3]==null)return v;const bp=mod12(pc+q[3]);let b=Math.min(...v)-1;while(mod12(b)!==bp)b--;return[b,...v];};
{const VL=[['close','Close'],['drop2','Drop 2'],['rootA','Rootless'],['shell','Shell'],['drop3','Drop 3'],['drop24','Drop 2 and 4'],['spread','Spread (root low)'],['rootpos','Root position only'],['nofifth','No 5th'],['top3','3rd on top'],['top5','5th on top'],['top7','7th on top'],['quartal','Quartal'],['triad','Triad only']];
 $('#vlS').innerHTML=VL.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')+'<optgroup label="Low register">'+VL.map(([v,n])=>`<option value="${v}|lo">${n}, low</option>`).join('')+'</optgroup><optgroup label="High register">'+VL.map(([v,n])=>`<option value="${v}|hi">${n}, high</option>`).join('')+'</optgroup>';}
$('#vlR1').value='D';$('#vlQ1').value='2';$('#vlR2').value='G';$('#vlQ2').value='1';
const vInv=(v,k)=>{v=v.slice();for(let i=0;i<k;i++)v.push(v.shift()+12);return v;};
const vSort=v=>v.slice().sort((a,b)=>a-b);
function vDrop(v,k){const s=vSort(v.map(x=>x+12));s[s.length-k]-=12;return vSort(s);}
function vVoice(pc,iv,style){const r=48+pc,four=iv.length>=4,lastIs6=iv[3]===9;let v=iv.map(i=>r+i);
 switch(style){case'close':break;case'inv1':v=vInv(v,1);break;case'inv2':v=vInv(v,2);break;case'inv3':if(!four)return null;v=vInv(v,3);break;
  case'drop2':if(!four)return null;v=vDrop(v,2);break;case'drop3':if(!four)return null;v=vDrop(v,3);break;
  case'spread':v=four?[r-12,r+iv[2],r+iv[3],r+iv[1]+12]:[r-12,r+iv[2],r+iv[1]+12];break;
  case'shell':if(!four)return null;v=[r-12,r+iv[1],r+iv[3]];break;
  case'rootA':if(!four||lastIs6)return null;v=[r+iv[1],r+iv[2],r+iv[3],r+14];break;
  case'rootB':if(!four||lastIs6)return null;v=[r+iv[3]-12,r+2,r+iv[1],r+iv[2]];break;
  case'quartal':if(iv[2]===6||iv[2]===8)return null;v=(iv[1]===3?[0,5,10,15,19]:iv.includes(10)?[-2,4,9,14]:[4,9,14,19]).map(i=>r+i);break;}
 while(Math.max(...v)>84)v=v.map(x=>x-12);while(Math.min(...v)<36)v=v.map(x=>x+12);return vSort(v);}
function vNames(root,iv){const map={};iv.concat([14,5,9]).forEach(i=>{const k=mod12(pcOf(root)+i);if(map[k])return;const[d,s]=IV_DEG[mod12(i)];map[k]=pretty(spellDeg(root,d,s));});return map;}
const vKb=makeKeyboard($('#vKb'),36,84,kbVoices(()=>'epiano'));
const vlKb1=makeKeyboard($('#vlKb1'),36,84,kbVoices(()=>'epiano')),vlKb2=makeKeyboard($('#vlKb2'),36,84,kbVoices(()=>'epiano'));
const vs={style:'close'};
function vPlay(v,t,dur=1.6){A.init();const t0=t??A.ctx.currentTime;v.forEach((m,i)=>voice(m,{inst:'epiano',when:t0+i*.015,dur,vel:.55}));}
function vRender(){const root=$('#vRoot').value,q=VQ[+$('#vQ').value]||VQ[0],pc=pcOf(root),names=vNames(root,q[2].concat(q[3]!=null?[q[3]]:[]));$('#vName').textContent=vSym(root,q);
 $('#vStyles').innerHTML=VSTYLE.map(([id,n])=>{const v=vBass(vVoice(pc,q[2],id),pc,q);return v?`<button class="btn${vs.style===id?' on':''}" data-v="${id}">${n}<small>${v.map(m=>names[mod12(m)]).join(' ')}</small></button>`:'';}).join('');
 const v=vBass(vVoice(pc,q[2],vs.style)||vVoice(pc,q[2],'close'),pc,q);vKb.highlight(v.filter(m=>mod12(m)!==pc),v.filter(m=>mod12(m)===pc));vKb.setLabels(m=>v.includes(m)?names[mod12(m)]:(mod12(m)===0?'C'+(m/12-1):''));}
$('#vStyles').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;vs.style=b.dataset.v;vRender();const q=VQ[+$('#vQ').value],pc=pcOf($('#vRoot').value);vPlay(vBass(vVoice(pc,q[2],vs.style)||vVoice(pc,q[2],'close'),pc,q));});
['#vRoot','#vQ'].forEach(id=>$(id).addEventListener('change',()=>{vRender();}));
function vlCands(pc,iv,style,reg){const out=[];const four=iv.length===4;let ivx=four?iv:iv.concat([12]);
 const bases=[],inv=a=>a.map((_,k)=>vSort(vInv(a.map(i=>48+pc+i),k)));
 if(['drop3','drop24','spread','rootpos','nofifth','top3','top5','top7','quartal','triad'].includes(style)){
  if(style==='drop3'||style==='drop24')inv(ivx).forEach(c=>{if(c.length!==4){bases.push(c);return;}if(style==='drop3')bases.push(vDrop(c,3));else{const d=c.slice();d[2]-=12;d[0]-=12;bases.push(vSort(d));}});
  else if(style==='spread')inv(iv.slice(1)).forEach(c=>bases.push(vSort([48+pc-12,...c.map(x=>x+12)])));
  else if(style==='rootpos')bases.push(vSort(ivx.map(i=>48+pc+i)));
  else if(style==='nofifth'){const a=iv.length>3?iv.filter((x,i)=>i!==2):iv;inv(a).forEach(c=>bases.push(c));}
  else if(style==='triad')inv(iv.slice(0,3)).forEach(c=>bases.push(c));
  else if(style==='quartal'){const q=vVoice(pc,iv,'quartal');if(q)bases.push(q);else inv(ivx).forEach(c=>bases.push(c));}
  else{const tgt=mod12(pc+(style==='top3'?iv[1]:style==='top5'?iv[2]:(iv[3]??12)));const all=inv(ivx);const f=all.filter(c=>mod12(c[c.length-1])===tgt);(f.length?f:all).forEach(c=>bases.push(c));}
  const[lo,hi]=reg==='lo'?[36,67]:reg==='hi'?[52,84]:[36,84];bases.filter(Boolean).forEach(b=>{for(let o=-3;o<=3;o++){const c=b.map(x=>x+12*o);if(Math.min(...c)>=lo&&Math.max(...c)<=hi)out.push(c);}});return out;}if(style==='rootA'&&!(iv[3]===9)&&four){bases.push(vVoice(pc,iv,'rootA'),vVoice(pc,iv,'rootB'));}
 else if(style==='shell'&&four){bases.push(vVoice(pc,iv,'shell'),vSort([48+pc-12,48+pc+iv[3],48+pc+iv[1]+12]));}
 else{for(let k=0;k<ivx.length;k++){let c=vInv(ivx.map(i=>48+pc+i),k);if(style==='drop2'&&ivx.length===4)c=vDrop(c,2);bases.push(vSort(c));}}
 bases.filter(Boolean).forEach(b=>{for(let o=-2;o<=2;o++){const c=b.map(x=>x+12*o);if(Math.min(...c)>=36&&Math.max(...c)<=84)out.push(c);}});return out;}
function vlRender(play){const[s,reg]=$('#vlS').value.split('|'),r1=$('#vlR1').value,r2=$('#vlR2').value,q1=VQ[+$('#vlQ1').value]||VQ[0],q2=VQ[+$('#vlQ2').value]||VQ[0];
 let s1=s;if((s==='rootA'||s==='shell')&&(q1[2].length<4||q1[2][3]===9))s1='close';let s2=s;if((s==='rootA'||s==='shell')&&(q2[2].length<4||q2[2][3]===9))s2='close';
 let A1=vVoice(pcOf(r1),q1[2].length===4?q1[2]:q1[2].concat([12]),s1==='rootA'?'rootA':s1==='shell'?'shell':s1==='drop2'?'drop2':'close');if(!A1)A1=vVoice(pcOf(r1),q1[2],'close');
 const orig=['close','drop2','rootA','shell'].includes(s);if(!orig||reg){const c1=orig?vlCands(pcOf(r1),q1[2],s1).filter(c=>reg==='lo'?Math.max(...c)<=67:Math.min(...c)>=52):vlCands(pcOf(r1),q1[2],s1,reg),mid=reg==='lo'?52:reg==='hi'?70:62;if(c1.length)A1=c1.reduce((a,b)=>Math.abs(b.reduce((x,y)=>x+y,0)/b.length-mid)<Math.abs(a.reduce((x,y)=>x+y,0)/a.length-mid)?b:a);}
 const cands=orig&&!reg?vlCands(pcOf(r2),q2[2],s2):orig?vlCands(pcOf(r2),q2[2],s2).filter(c=>reg==='lo'?Math.max(...c)<=67:Math.min(...c)>=52):vlCands(pcOf(r2),q2[2],s2,reg);let best=null,bc=1e9;cands.forEach(c=>{if(c.length!==A1.length)return;const cost=c.reduce((a,x,i)=>a+Math.abs(x-A1[i]),0);if(cost<bc){bc=cost;best=c;}});
 if(!best){best=vVoice(pcOf(r2),q2[2],'close');}
 const n1=vNames(r1,q1[2]),n2=vNames(r2,q2[2]);
 vlKb1.highlight(A1,[]);vlKb1.setLabels(m=>A1.includes(m)?n1[mod12(m)]:'');
 const common=best.filter(m=>A1.includes(m));vlKb2.highlight(best.filter(m=>!A1.includes(m)),common);vlKb2.setLabels(m=>best.includes(m)?n2[mod12(m)]:'');
 $('#vlLab1').textContent=`Chord 1: ${vSym(r1,q1)}`;$('#vlLab2').textContent=`Chord 2: ${vSym(r2,q2)}`;
 const nm=(m,map)=>`${map[mod12(m)]||SHARPN[mod12(m)]}${Math.floor(m/12)-1}`;
 $('#vlMoves').innerHTML=best.length===A1.length?A1.map((a,i)=>{const b=best[i],d=b-a;return d===0?`<div><span style="color:var(--accent2)">${esc(nm(a,n1))} stays</span></div>`:`<div>${esc(nm(a,n1))} → ${esc(nm(b,n2))} <span class="muted">(${Math.abs(d)===1?'half step':Math.abs(d)===2?'whole step':Math.abs(d)+' half steps'} ${d>0?'up':'down'})</span></div>`;}).join('')+`<div class="muted">Total movement: ${bc} half steps</div>`:'';
 if(play){A.init();const t=A.ctx.currentTime;vPlay(A1,t,1.2);vPlay(best,t+1.3,1.8);}}
['#vlR1','#vlQ1','#vlR2','#vlQ2','#vlS'].forEach(id=>$(id).addEventListener('change',()=>vlRender(false)));
$('#vlPlay').onclick=()=>vlRender(true);
$('#vlIIV').onclick=()=>{const r=$('#vlR1').value;const k=pcOf(r);$('#vlQ1').value='2';$('#vlR2').value=MAJ_KEYS[mod12(k+5)];$('#vlQ2').value='1';vlRender(true);};
$('#vlVI').onclick=()=>{const k=pcOf($('#vlR2').value);$('#vlR1').value=$('#vlR2').value;$('#vlQ1').value='1';$('#vlR2').value=MAJ_KEYS[mod12(k+5)];$('#vlQ2').value='0';vlRender(true);};
vRender();vlRender(false);
hooks.voicing={};
});

