// Produced by Jack Orville Rose Jr
/* ================= 75 MELODY GENERATOR ================= */
lazyTool('melgen',()=>{
fillKeys('#mgKey',0);
const mg={notes:[],locked:[],chords:[]};
const MG_RHY=[[[1,1,1,1],[2,1,1],[1,1,2],[2,2],[1,.5,.5,1,1]],[[1,.5,.5,1,1],[.5,.5,.5,.5,1,1],[1,1,.5,.5,1],[1.5,.5,1,1],[.5,.5,1,.5,.5,1],[1,.5,.5,.5,.5,1]],[[.5,.25,.25,.5,.5,1,1],[.25,.25,.5,1,.5,.5,1],[1,.25,.25,.25,.25,1,1],[.5,.5,.25,.25,.5,1,1]]];
function mgChords(){const key=+$('#mgKey').value,mode=$('#mgMode').value,dia=diatonic(key,mode,3);return parseRoman($('#mgProg').value).map(d=>dia[d]).slice(0,16);}
function mgScale(){const key=+$('#mgKey').value,sc=$('#mgMode').value==='major'?MAJOR:NATMIN,out=[];for(let m=40;m<=96;m++)if(sc.includes(mod12(m-key)))out.push(m);return out;}
function mgBar(b,prev){const ch=mg.chords[b],sc=mgScale(),ctr=+$('#mgRange').value,leapP=+$('#mgLeap').value,rhy=MG_RHY[+$('#mgRhy').value],R=rhy[Math.floor(Math.random()*rhy.length)],last=b===mg.chords.length-1;const pcs=ch.midis.map(mod12),out=[];let beat=0,p=prev??(ctr+((ch.midis[0]%12)-(ctr%12)+12)%12);
 R.forEach((d,i)=>{const strong=beat%1===0&&(beat===0||beat===2);let cand=sc.filter(m=>Math.abs(m-p)<=(Math.random()<leapP?7:2)&&m!==p&&Math.abs(m-ctr)<=9);if(strong){const ct=cand.filter(m=>pcs.includes(mod12(m)));if(ct.length)cand=ct;else cand=sc.filter(m=>pcs.includes(mod12(m))&&Math.abs(m-p)<=7);}
  if(Math.random()<.12&&i>0)cand=[p];if(!cand.length)cand=[p];let m=cand.sort((a,c)=>(Math.abs(a-ctr)-Math.abs(c-ctr))*.15+(Math.random()-.5))[0];
  if(last&&i===R.length-1){const tn=sc.filter(x=>mod12(x-(+$('#mgKey').value))===0);m=tn.reduce((a,c)=>Math.abs(c-p)<Math.abs(a-p)?c:a);d=Math.max(d,1);}out.push({m,d,b:beat});p=m;beat+=d;});
 const tot=out.reduce((a,n)=>a+n.d,0);if(tot!==4)out[out.length-1].d+=4-tot;return out;}
function mgGen(){mg.chords=mgChords();if(!mg.chords.length){toast('Type some Roman numerals');return;}const n=mg.chords.length;mg.locked=mg.locked.slice(0,n);let prev=null;const nn=[];for(let b=0;b<n;b++){nn[b]=mg.locked[b]&&mg.notes[b]?mg.notes[b]:mgBar(b,prev);prev=nn[b][nn[b].length-1].m;}mg.notes=nn;mgRender();store.set('melgen',{notes:mg.notes,prog:$('#mgProg').value});}
function mgRender(){const all=mg.notes.flat(),lo=Math.min(...all.map(n=>n.m))-1,hi=Math.max(...all.map(n=>n.m))+1;$('#mgRoll').innerHTML=mg.notes.map((bar,b)=>`<div class="mgbar${mg.locked[b]?' locked':''}"><div class="mgh"><b>${mg.chords[b]?mg.chords[b].sym:''}</b><button class="btn sm" data-lock="${b}">${mg.locked[b]?'Locked':'Lock'}</button><button class="btn sm" data-re="${b}" title="New melody for this bar">↻</button></div><div class="mgnotes">${bar.map(n=>`<span style="left:${n.b/4*100}%;width:${n.d/4*100}%;bottom:${(n.m-lo)/(hi-lo+1)*100}%">${SHARPN[mod12(n.m)]}</span>`).join('')}</div></div>`).join('');}
$('#mgRoll').addEventListener('click',e=>{const l=e.target.closest('[data-lock]'),r=e.target.closest('[data-re]');if(l){const b=+l.dataset.lock;mg.locked[b]=!mg.locked[b];mgRender();}if(r){const b=+r.dataset.re;mg.notes[b]=mgBar(b,b?mg.notes[b-1].slice(-1)[0].m:null);mgRender();mgPlay(b);}});
const mgBeat=()=>60/Math.max(40,Math.min(200,+$('#mgBpm').value||100));let mgT=[];
function mgStop(){mgT.forEach(clearTimeout);mgT=[];(mg.h||[]).forEach(h=>h.stop());mg.h=[];$('#mgPlay').textContent='▶ Play with chords';$('#mgPlay').classList.remove('on');document.querySelectorAll('#mgRoll .on').forEach(x=>x.classList.remove('on'));}
function mgPlay(only){mgStop();if(!mg.notes.length)return;A.init();const beat=mgBeat(),t0=A.ctx.currentTime+.1;mg.h=[];const bars=only!=null?[only]:mg.notes.map((_,i)=>i);
 bars.forEach((b,k)=>{const t=t0+k*4*beat,ch=mg.chords[b];ch.midis.forEach(m=>mg.h.push(voice(m-12,{inst:'epiano',when:t,dur:4*beat*.95,vel:.22})));mg.notes[b].forEach(n=>mg.h.push(voice(n.m,{inst:$('#mgInst').value||'synth',when:t+n.b*beat,dur:n.d*beat*.92,vel:.6})));
  mgT.push(setTimeout(()=>{document.querySelectorAll('#mgRoll .mgbar').forEach((x,j)=>x.classList.toggle('on',j===b));},(t-A.ctx.currentTime)*1000));});mgT.push(setTimeout(mgStop,(bars.length*4*beat+.3)*1000));$('#mgPlay').textContent='■ Stop';$('#mgPlay').classList.add('on');}
$('#mgPlay').onclick=()=>mgT.length?mgStop():mgPlay();$('#mgGen').onclick=mgGen;
$('#mgFromCP').onclick=()=>{if(!cs.prog.length){toast('The Chord Player progression is empty');return;}$('#mgKey').value=$('#cKey').value;$('#mgMode').value=$('#cMode').value;$('#mgProg').value=cs.prog.map(d=>RN[d]).join(' ');mg.locked=[];mgGen();};
$('#mgMidi').onclick=()=>{if(!mg.notes.length)return;const mel=[],chd=[];mg.notes.forEach((bar,b)=>{bar.forEach(n=>mel.push({t:b*4+n.b,d:n.d*.95,m:n.m,v:.8}));mg.chords[b].midis.forEach(m=>chd.push({t:b*4,d:3.9,m:m-12,v:.6}));});saveFile('Melody.mid',new Blob([mkMidi([{name:'Melody',ch:0,prog:80,notes:mel},{name:'Chords',ch:1,prog:4,notes:chd}],+$('#mgBpm').value||100)],{type:'audio/midi'}));};
$('#mgCopy').onclick=()=>copyTxt(mg.notes.map((bar,b)=>`${mg.chords[b].sym}: ${bar.map(n=>noteName(n.m)).join(' ')}`).join('\n'),'Copied the melody');
['#mgKey','#mgMode','#mgRhy','#mgRange'].forEach(id=>$(id).addEventListener('change',()=>{mg.locked=[];mgGen();}));
if(!INSTR[$('#mgInst').value])$('#mgInst').value='synth';
{const S=store.get('melgen',null);if(S&&Array.isArray(S.notes)&&S.notes.length){$('#mgProg').value=S.prog||$('#mgProg').value;mg.chords=mgChords();if(mg.chords.length===S.notes.length){mg.notes=S.notes;mgRender();}else mgGen();}else mgGen();}
stoppers.push(mgStop);
hooks.melgen={toggle:()=>$('#mgPlay').click(),hide:mgStop};
});

