// Produced by Jack Orville Rose Jr
/* ================= 10 MELODY MAKER ================= */
moreScales('#sqScale');
const sq={cells:new Set(store.get('seq',['7,0','9,2','11,4','9,6','7,8','4,10','5,12','4,14'])),rows:[],cellEls:[],ph:-1};
function sqRowsCalc(){const id=$('#sqScale').value,sc=SCALES[id],key=+$('#sqKey').value,rootName=(sc.minor?MIN_KEYS:MAJ_KEYS)[key];const rows=[];
 for(let o=0;o<2;o++)sc.notes.forEach(([d,s])=>rows.push({m:48+key+s+12*o,name:pretty(spellDeg(rootName,d,s)),root:s===0}));
 rows.push({m:72+key,name:pretty(rootName),root:true});return rows;}
function sqBuild(){
 sq.rows=sqRowsCalc();for(const k of[...sq.cells]){if(+k.split(',')[0]>=sq.rows.length)sq.cells.delete(k);}
 const g=$('#sqGrid');g.innerHTML='';g.style.gridTemplateColumns='52px repeat(16,minmax(22px,1fr))';sq.cellEls=[];
 g.append(el('div'));for(let i=0;i<16;i++)g.append(el('div','stepn mono',i%4===0?String(i/4+1):'·'));
 for(let r=sq.rows.length-1;r>=0;r--){const row=sq.rows[r];g.append(el('div','rl mono',`<span style="color:${row.root?'var(--accent2)':'var(--muted)'};font-size:13px">${row.name}${Math.floor(row.m/12)-1}</span>`));sq.cellEls[r]=[];
  for(let c=0;c<16;c++){const k=r+','+c;const cell=el('div','cell'+(Math.floor(c/4)%2?' alt':'')+(row.root?' rr':'')+(sq.cells.has(k)?' on':''));cell.style.minHeight='24px';
   paintCell(cell,()=>sq.cells.has(k),v=>{if(v){sq.cells.add(k);A.init();voice(row.m,{inst:$('#sqInst').value,dur:.25,vel:.7});}else sq.cells.delete(k);cell.classList.toggle('on',v);store.set('seq',[...sq.cells]);});
   g.append(cell);sq.cellEls[r][c]=cell;}}
 sq.ph=-1;
}
const sqStep=()=>60/Math.max(40,Math.min(220,+$('#sqBpm').value||110))/4;
const sqClock=new Clock(()=>sqStep(),(s,t)=>{const col=s%16;sq.rows.forEach((row,r)=>{if(sq.cells.has(r+','+col))voice(row.m,{inst:$('#sqInst').value,when:t,dur:sqStep()*.95,vel:.65});});if($('#sqDrums').checked)playDrumCol(col,t);});
const sqPlayhead=col=>{sq.cellEls.forEach(rw=>{if(sq.ph>=0)rw[sq.ph].classList.remove('ph');if(col>=0)rw[col].classList.add('ph');});sq.ph=col;};
sqClock.onVisual=s=>sqPlayhead(s%16);sqClock.onStop=()=>sqPlayhead(-1);
const sqToggle=bindPlay(sqClock,$('#sqPlay'),'▶ Play');
['#sqKey','#sqScale'].forEach(id=>$(id).addEventListener('change',sqBuild));
$('#sqClear').onclick=()=>{sq.cells.clear();store.set('seq',[]);sqBuild();};
$('#sqRand').onclick=()=>{sq.cells.clear();const n=SCALES[$('#sqScale').value].notes.length;let r=n;
 for(let c=0;c<16;c++){if(c===0||c%4===0||Math.random()<.55){r=c===0||c===12?n:Math.max(0,Math.min(sq.rows.length-1,r+Math.floor(Math.random()*5)-2));sq.cells.add(r+','+c);}}
 store.set('seq',[...sq.cells]);sqBuild();};
function sqMove(dr,dc){const n=sq.rows.length,next=new Set();let lost=0;for(const k of sq.cells){const[r,c]=k.split(',').map(Number),r2=r+dr;if(r2<0||r2>=n){lost++;continue;}next.add(r2+','+((c+dc+16)%16));}
 if(lost){toast(`${lost} note${lost>1?'s':''} went off the grid`);}sq.cells=next;store.set('seq',[...sq.cells]);sqBuild();}
$('#sqLeft').onclick=()=>sqMove(0,-1);$('#sqRight').onclick=()=>sqMove(0,1);$('#sqUp').onclick=()=>sqMove(1,0);$('#sqDn').onclick=()=>sqMove(-1,0);
sqBuild();
hooks.seq={toggle:sqToggle};


