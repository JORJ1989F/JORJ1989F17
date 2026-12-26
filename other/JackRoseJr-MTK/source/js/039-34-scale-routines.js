// Produced by Jack Orville Rose Jr
/* ================= 34 SCALE ROUTINES ================= */
lazyTool('routine',()=>{
const rt={timers:[],bests:store.get('rtBests',{})};if(!rt.bests||typeof rt.bests!=='object')rt.bests={};
$('#rtRoot').innerHTML=ROOTS.map(r=>`<option value="${r}">${pretty(r)}</option>`).join('');
$('#rtScale').innerHTML=Object.entries(SCALES).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
const rtKb=makeKeyboard($('#rtKb'),48,84,kbVoices(()=>'piano'));
const RT_EX={};[['In seconds (pairs)','0 1',1],['In fifths','0 4',1],['In sevenths','0 6',1],['In octaves','0 n',1],['In tenths','0 n2',1],['Broken thirds, inverted','2 0',1],['Broken fourths, inverted','3 0',1],['Broken fifths, inverted','4 0',1],['Broken sixths, inverted','5 0',1],['Groups of 5','0 1 2 3 4',1],['Groups of 6','0 1 2 3 4 5',1],['Groups of 7','0 1 2 3 4 5 6',1],['Groups of 8','0 1 2 3 4 5 6 7',1],['Groups of 3, turned around','2 1 0',1],['Groups of 4, turned around','3 2 1 0',1],['Up three, back one','0 1 2 1',1],['Upper and lower neighbours','1 0 -1 0',1],['Neighbour turn','0 1 0 -1',1],['Zigzag thirds','0 2 1 3',1],['Third, then step back','0 2 1',1],['Trill figure','0 1 0',1],['Arpeggio up and back','0 2 4 2',1],['Seventh arpeggios','0 2 4 6',1],['Ninth arpeggios','0 2 4 6 8',1],['Triads from the top','4 2 0',1],['Triads: root, fifth, third','0 4 2',1],['Triads: third, root, fifth','2 0 4',1],['Triads: third, fifth, root','2 4 0',1],['Triads: fifth, root, third','4 0 2',1],['Stacked fourths','0 3 6',1],['Stacked fifths','0 4 8',1],['Triad plus octave','0 2 4 n',1],['1-2-3-5 cells','0 1 2 4',1],['5-3-2-1 cells','4 2 1 0',1],['Zigzag fourths','0 3 1 4',1],['Five up and back','0 1 2 3 4 3 2 1',1],['Six up and back','0 1 2 3 4 5 4 3 2 1',1],['Arpeggio pyramid','0 2 4 2 0',1],['Trill pairs','0 1 0 1',1],['Each note twice','0 0',1],['Each note three times','0 0 0',1],['Chain of thirds','0 2 1 3 2 4',1],['Wide zigzag','0 4 1 5',1],['Sixths in a chain','0 5 1 6',1],['Groups of 4, moving in thirds','0 1 2 3',2],['Groups of 3, moving in thirds','0 1 2',2],['Thirds, moving in thirds','0 2',2],['Arpeggios, moving in thirds','0 2 4',2],['Seventh arpeggios, from the top','6 4 2 0',1],['Seventh arpeggios up and back','0 2 4 6 4 2',1],['Ninth arpeggios, from the top','8 6 4 2 0',1],['Shell (1-3-7)','0 2 6',1],['Root, fifth, octave','0 4 n',1],['Broken triad (1-5-3-5)','0 4 2 4',1],['Alberti-style (1-3-2-3)','0 2 1 2',1],['Up a third, back down','0 2 0',1],['Step up, then below','0 1 -1',1],['Two steps, then a skip','0 1 3',1],['Skip, then two steps','0 2 3',1],['Three steps and a leap','0 1 2 5',1],['Leap, then step back','0 3 2',1],['Enclosure (above, below, target)','1 -1 0',1],['Double enclosure','2 1 -1 0',1],['Third, then fourth','0 2 5',1]].forEach(([n,c,st],i)=>{const id='x'+i;RT_EX[id]={c:c.split(' ').map(v=>isNaN(+v)?v:+v),st};$('#rtEx').insertAdjacentHTML('beforeend',`<option value="${id}">${n}</option>`);});
const rtKey=()=>[$('#rtRoot').value,$('#rtScale').value,$('#rtEx').value,$('#rtOct').value,$('#rtNpb').value].join('|');
function rtLabel(k){const[r,s,e,o,n]=k.split('|');return`${pretty(r)} ${SCALES[s]?SCALES[s].name:s} · ${$('#rtEx').querySelector(`[value="${e}"]`)?.textContent||e} · ${o} oct · ${n}/beat`;}
function rtSeq(){const root=$('#rtRoot').value,sc=SCALES[$('#rtScale').value],oct=+$('#rtOct').value;let base=60+pcOf(root);if(oct===2&&base>62)base-=12;
 const lad=[];for(let o=0;o<oct;o++)sc.notes.forEach(([d,s])=>lad.push({m:base+s+12*o,n:spellDeg(root,d,s)}));lad.push({m:base+12*oct,n:root});
 const L=lad.length,ex=$('#rtEx').value,up=[],dn=[];const grp=(k)=>{for(let i=0;i+k-1<L;i++)for(let j=0;j<k;j++)up.push(lad[i+j]);for(let i=L-1;i-k+1>=0;i--)for(let j=0;j<k;j++)dn.push(lad[i-j]);};
 const X=RT_EX[ex];if(X){const n=sc.notes.length,off=X.c.map(o=>o==='n'?n:o==='n2'?n+2:o),st=X.st||1,ok=i=>off.every(o=>i+o>=0&&i+o<L),okd=i=>off.every(o=>i-o>=0&&i-o<L);
  for(let i=0;i<L;i+=st)if(ok(i))off.forEach(o=>up.push(lad[i+o]));for(let i=L-1;i>=0;i-=st)if(okd(i))off.forEach(o=>dn.push(lad[i-o]));if(!up.length){up.push(...lad);dn.push(...lad.slice(0,-1).reverse());}}
 else if(ex==='straight'){up.push(...lad);dn.push(...lad.slice(0,-1).reverse());}
 else if(ex==='thirds'){for(let i=0;i+2<L;i++)up.push(lad[i],lad[i+2]);for(let i=L-1;i-2>=0;i--)dn.push(lad[i],lad[i-2]);}
 else if(ex==='fourths'||ex==='sixths'){const k=ex==='fourths'?3:5;for(let i=0;i+k<L;i++)up.push(lad[i],lad[i+k]);for(let i=L-1;i-k>=0;i--)dn.push(lad[i],lad[i-k]);}
 else if(ex==='g3')grp(3);else if(ex==='g4')grp(4);
 else{for(let i=0;i+4<L;i++)up.push(lad[i],lad[i+2],lad[i+4]);for(let i=L-1;i-4>=0;i--)dn.push(lad[i],lad[i-2],lad[i-4]);}
 const seq=up.concat(dn);if(seq[seq.length-1].m!==lad[0].m)seq.push(lad[0]);return seq;}
function rtRender(){const seq=rtSeq(),npb=+$('#rtNpb').value;$('#rtSeq').innerHTML=seq.map((x,i)=>`<span class="${i%npb===0?'bt':''}">${pretty(x.n)}</span>`).join('');
 const b=rt.bests[rtKey()];$('#rtBest').textContent=b?`Best clean run: ${b} BPM`:'Best: none yet';$('#rtBpmV').textContent=$('#rtBpm').value;
 const ks=Object.keys(rt.bests);$('#rtBests').innerHTML=ks.length?ks.slice(-12).reverse().map(k=>`<div>${esc(rtLabel(k))}: <b style="color:var(--text)">${rt.bests[k]} BPM</b></div>`).join(''):'None yet.';
 const pcs=new Set(seq.map(x=>mod12(x.m))),rp=pcOf($('#rtRoot').value),hl=[],r2=[];for(let m=48;m<=84;m++){if(mod12(m)===rp)r2.push(m);else if(pcs.has(mod12(m)))hl.push(m);}rtKb.highlight(hl,r2);}
function rtStop(){rt.timers.forEach(clearTimeout);rt.timers=[];$('#rtPlay').textContent='▶ Start';$('#rtPlay').classList.remove('on');document.querySelectorAll('#rtSeq .on').forEach(x=>x.classList.remove('on'));for(const m in rtKb.keys)rtKb.setDown(+m,false);}
$('#rtPlay').onclick=()=>{if(rt.timers.length){rtStop();return;}A.init();$('#rtRate').classList.remove('show');const seq=rtSeq(),npb=+$('#rtNpb').value,bpm=Math.max(30,Math.min(260,+$('#rtBpm').value||80)),beat=60/bpm,st=beat/npb,T=A.ctx.currentTime+.2,Y=T+4*beat,beats=Math.ceil(seq.length/npb);
 for(let i=0;i<4+beats;i++)toneHit(T+i*beat,i%4===0?1900:1400,i%4===0?1900:1400,.03,i<4?.3:.14,'square');
 const at=(sec,fn)=>rt.timers.push(setTimeout(fn,Math.max(0,(sec-A.ctx.currentTime)*1000)));const spans=$('#rtSeq').children;
 const sw=npb===3?0:+$('#rtSwing').value;seq.forEach((x,i)=>{const t=Y+i*st+(i%2?st*sw:0);if($('#rtGuide').checked)voice(x.m,{when:t,dur:st*.9,vel:.55});at(t,()=>{if(spans[i-1])spans[i-1].classList.remove('on');if(spans[i])spans[i].classList.add('on');if(i)rtKb.setDown(seq[i-1].m,false);rtKb.setDown(x.m,true);});});
 at(Y+seq.length*st+.1,()=>{rtStop();$('#rtRate').classList.add('show');});$('#rtPlay').textContent='■ Stop';$('#rtPlay').classList.add('on');};
const rtSetBpm=v=>{$('#rtBpm').value=Math.max(30,Math.min(260,v));rtRender();};
$('#rtClean').onclick=()=>{const k=rtKey(),b=+$('#rtBpm').value;if(!rt.bests[k]||b>rt.bests[k]){rt.bests[k]=b;store.set('rtBests',rt.bests);toast(`New best: ${b} BPM`);}rtSetBpm(b+ +$('#rtStep').value);$('#rtRate').classList.remove('show');};
$('#rtAgain').onclick=()=>{$('#rtRate').classList.remove('show');$('#rtPlay').click();};
$('#rtSlow').onclick=()=>{rtSetBpm(+$('#rtBpm').value-+$('#rtStep').value);$('#rtRate').classList.remove('show');};
['#rtRoot','#rtScale','#rtEx','#rtOct','#rtNpb'].forEach(id=>$(id).addEventListener('change',()=>{rtStop();rtRender();}));$('#rtBpm').addEventListener('input',()=>{$('#rtBpmV').textContent=$('#rtBpm').value;});
stoppers.push(rtStop);rtRender();
hooks.routine={toggle:()=>$('#rtPlay').click(),hide:rtStop};
});

