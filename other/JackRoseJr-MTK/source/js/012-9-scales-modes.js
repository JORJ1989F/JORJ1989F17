// Produced by Jack Orville Rose Jr
/* ================= 9 SCALES & MODES ================= */
const ROOTS=['C','C#','Db','D','Eb','E','F','F#','Gb','G','G#','Ab','A','Bb','B'];
$('#sRoot').innerHTML=ROOTS.map(r=>`<option value="${r}">${pretty(r)}</option>`).join('');
$('#sScale').innerHTML=Object.entries(SCALES).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
const sKb=makeKeyboard($('#sKb'),60,84,kbVoices(()=>$('#sInst').value));
const sTimers=[];const STEP={1:'H',2:'W',3:'W+H',4:'2W',5:'2W+H',6:'3W'};
function sRender(){
 const root=$('#sRoot').value,sc=SCALES[$('#sScale').value],rp=pcOf(root);
 const names=sc.notes.map(([d,s])=>spellDeg(root,d,s)),steps=sc.notes.map((n,i)=>(i+1<sc.notes.length?sc.notes[i+1][1]:12)-n[1]);
 let h='';sc.notes.forEach(([d,s],i)=>{h+=`<div class="snote${i?'':' r'}"><b>${pretty(names[i])}</b><span>${degLabel(d,s)}</span></div><div class="sstep mono">${STEP[steps[i]]}</div>`;});
 h+=`<div class="snote r"><b>${pretty(root)}</b><span>8</span></div>`;$('#sLine').innerHTML=h;
 $('#sPat').textContent='Step pattern: '+steps.map(s=>STEP[s]).join(' – ')+'   (W = whole step, H = half step)';$('#sDesc').textContent=sc.desc;
 const pcs=sc.notes.map(n=>mod12(rp+n[1])),map={};sc.notes.forEach((n,i)=>map[mod12(rp+n[1])]=pretty(names[i]));
 const midis=[];for(let m=60;m<=84;m++)if(pcs.includes(mod12(m)))midis.push(m);
 sKb.highlight(midis,midis.filter(m=>mod12(m)===rp));sKb.setLabels(m=>map[mod12(m)]||'');
 const n=sc.notes.length,sz=+$('#sChType').value;
 if(n===7){$('#sChords').innerHTML=sc.notes.map((_,i)=>{const ms=[0,2,4,6].slice(0,sz).map(k=>{const j=i+k;return 60+rp+sc.notes[j%7][1]+12*Math.floor(j/7);});const suf=chordSufAt(ms);const R=['I','II','III','IV','V','VI','VII'][i];
  const low=suf!=null&&/^(m(?!aj)|°|ø)/.test(suf);return`<button class="btn sm" data-sc="${ms.join(',')}"><b>${low?R.toLowerCase():R}</b> ${pretty(names[i])}${suf==null?'<span class="muted">(unusual)</span>':suf}</button>`;}).join('');}
 else $('#sChords').innerHTML='<span class="muted">Chord charts are shown for seven-note scales.</span>';
}
$('#sChType').onchange=()=>sRender();
$('#sChords').addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(!b)return;A.init();const ms=b.dataset.sc.split(',').map(Number);playChord(ms,A.ctx.currentTime,{inst:$('#sInst').value,dur:1.3,style:'strum',bass:ms[0]});sKb.highlight(ms,[ms[0]]);});
function sStop(){sTimers.forEach(clearTimeout);sTimers.length=0;for(const m in sKb.keys)sKb.setDown(+m,false);}
$('#sPlay').onclick=()=>{sStop();A.init();const sc=SCALES[$('#sScale').value],rp=pcOf($('#sRoot').value);const up=[...sc.notes.map(n=>60+rp+n[1]),72+rp];const seq=[...up,...up.slice(0,-1).reverse()];const t=A.ctx.currentTime+.05,gap=.26;
 seq.forEach((m,k)=>{voice(m,{inst:$('#sInst').value,when:t+k*gap,dur:gap*1.2});sTimers.push(setTimeout(()=>sKb.setDown(m,true),(k*gap+.05)*1000),setTimeout(()=>sKb.setDown(m,false),((k+1)*gap+.02)*1000));});};
$('#sRoot').onchange=sRender;$('#sScale').onchange=sRender;
stoppers.push(sStop);
sRender();
hooks.scales={toggle:()=>$('#sPlay').click()};

