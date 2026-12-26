// Produced by Jack Orville Rose Jr
/* ================= 64 CHORD IDENTIFIER ================= */
lazyTool('chordid',()=>{
const ci={notes:[]};
const IVN2={1:'the ♭9',2:'the 9th',5:'the 4th (11th)'};
function ciParse(str){const out=[];let last=47;str.replace(/♯/g,'#').replace(/♭/g,'b').split(/[\s,]+/).filter(Boolean).forEach(t=>{const m=/^([A-Ga-g])([#b]*)$/.exec(t);if(!m)return;let p=pcOf(m[1].toUpperCase()+m[2]);let n=48+p;while(n<=last)n+=12;out.push(n);last=n;});return out;}
const ciKb=makeKeyboard($('#ciKb'),36,84,{onDown:m=>{A.init();const i=ci.notes.indexOf(m);if(i>=0)ci.notes.splice(i,1);else{ci.notes.push(m);voice(m,{dur:.5,vel:.5});}ci.notes.sort((a,b)=>a-b);$('#ciIn').value=ci.notes.map(n=>SHARPN[mod12(n)].replace('♯','#')).join(' ');ciRender();},onUp:()=>{}});
function ciRender(){const ms=ci.notes;ciKb.highlight(ms.slice(1),ms.slice(0,1));ciKb.setLabels(m=>ms.includes(m)?SHARPN[mod12(m)]:(mod12(m)===0?'C'+(m/12-1):''));
 if(ms.length<2){$('#ciOut').innerHTML='<p class="muted">Add at least two notes.</p>';return;}const pcs=[...new Set(ms.map(mod12))],bass=mod12(ms[0]),exact=[],near=[];
 const invName=bi=>bi===0?'root position':[3,4].includes(bi)?'1st inversion (3rd in the bass)':[6,7,8].includes(bi)?'2nd inversion (5th in the bass)':[9,10,11].includes(bi)?'3rd inversion (7th or 6th in the bass)':`${IVN2[bi]} in the bass`;
 for(const r of pcs){const set=pcs.map(p=>(p-r+12)%12).sort((a,b)=>a-b);CH_TPL.forEach(([s,t])=>{const T=[...new Set(t.map(x=>x%12))].sort((a,b)=>a-b);if(T.length===set.length&&T.every((x,i)=>x===set[i]))exact.push({n:SHARPN[r]+s+(r===bass?'':'/'+SHARPN[bass]),inv:invName((bass-r+12)%12),root:r===bass});});}
 for(const r of pcs){const set=new Set(pcs.map(p=>(p-r+12)%12));CH_TPL.forEach(([s,t])=>{const T=new Set(t.map(x=>x%12));const miss=[...T].filter(x=>!set.has(x)),extra=[...set].filter(x=>!T.has(x));if(miss.length+extra.length===1&&T.size>=3){near.push(miss.length?`${SHARPN[r]}${s} without its ${SHARPN[mod12(r+miss[0])]}`:`${SHARPN[r]}${s} plus ${SHARPN[mod12(r+extra[0])]}`);}});}
 exact.sort((a,b)=>b.root-a.root);
 $('#ciOut').innerHTML=(exact.length?`<div class="cibig">${esc(exact[0].n)}</div><div class="lbl" style="margin:6px 0">${exact.length>1?'Every possible name':'Name'}</div>`+exact.map(x=>`<div class="cirow"><b>${esc(x.n)}</b><span class="muted">${esc(x.inv)}</span><button class="btn sm" data-cn="${esc(x.n)}">Copy</button></div>`).join(''):'<div class="cibig" style="font-size:22px">No standard chord name</div>')+
  (near.length&&!exact.length?`<div class="lbl" style="margin:12px 0 6px">${exact.length?'Also close to':'Closest chords'}</div><div class="ewk">${[...new Set(near)].slice(0,10).map(n=>`<span>${esc(n)}</span>`).join('')}</div>`:'');}
$('#ciOut').addEventListener('click',e=>{const b=e.target.closest('[data-cn]');if(b)copyTxt(b.dataset.cn,'Copied '+b.dataset.cn);});
$('#ciIn').addEventListener('input',()=>{ci.notes=ciParse($('#ciIn').value);ciRender();});
$('#ciClear').onclick=()=>{ci.notes=[];$('#ciIn').value='';ciRender();};
$('#ciPlay').onclick=()=>{if(!ci.notes.length)return;A.init();const t=A.ctx.currentTime;ci.notes.forEach((m,i)=>voice(m,{when:t+i*.03,dur:1.6,vel:.5}));};
$('#ciIn').value='E G C';ci.notes=ciParse('E G C');ciRender();
hooks.chordid={};
});

