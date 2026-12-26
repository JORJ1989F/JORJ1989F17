// Produced by Jack Orville Rose Jr
/* ================= 63 SCALE FINDER ================= */
lazyTool('scalefind',()=>{
const SF_COMMON=new Set(['ionian','aeolian','dorian','mixolydian','lydian','phrygian','harmonic','melodic','mpent','npent','blues']);
const sf={pcs:new Set()};
const sfKb=makeKeyboard($('#sfKb'),48,72,{onDown:m=>{A.init();voice(m,{dur:.4,vel:.5});const p=mod12(m);sf.pcs.has(p)?sf.pcs.delete(p):sf.pcs.add(p);sfRender();},onUp:()=>{}});
function sfRender(){$('#sfNotes').innerHTML=SHARPN.map((n,p)=>`<button class="btn${sf.pcs.has(p)?' on':''}" data-p="${p}">${n}</button>`).join('');const hl=[];for(let m=48;m<=72;m++)if(sf.pcs.has(mod12(m)))hl.push(m);sfKb.highlight(hl);
 if(!sf.pcs.size){$('#sfList').innerHTML='<p class="muted">Pick at least two notes.</p>';$('#sfCount').textContent='';return;}const res=[];
 for(const[id,sc]of Object.entries(SCALES)){if($('#sfCommon').checked&&!SF_COMMON.has(id))continue;const sem=sc.notes.map(n=>n[1]);for(let r=0;r<12;r++){const set=new Set(sem.map(s=>mod12(r+s)));if([...sf.pcs].every(p=>set.has(p)))res.push({id,r,extra:set.size-sf.pcs.size,tonic:sf.pcs.has(r)});}}
 const sc_=x=>x.extra+(x.tonic?0:1.5)+(SF_COMMON.has(x.id)?0:.5)+(x.r===[...sf.pcs][0]?-.3:0);res.sort((a,b)=>sc_(a)-sc_(b));$('#sfCount').textContent=`${res.length} scale${res.length===1?'':'s'} fit`;
 $('#sfList').innerHTML=res.slice(0,48).map(x=>{const sc=SCALES[x.id],rn=(sc.minor?MIN_KEYS:MAJ_KEYS)[x.r],names=sc.notes.map(([d,s])=>{const n=spellDeg(rn,d,s);return`<span class="${sf.pcs.has(mod12(x.r+s))?'in':''}">${pretty(n)}</span>`;}).join('');
  return`<div class="sfrow"><b>${pretty(rn)} ${esc(sc.name)}</b><div class="sfn">${names}</div><span class="muted">${x.extra?`+${x.extra} more note${x.extra>1?'s':''}`:'exact fit'}</span><button class="btn sm" data-sp="${x.id},${x.r}">▶</button><button class="btn sm" data-so="${x.id},${rn}">Open in Scales</button></div>`;}).join('')||'<p class="muted">No scale contains all of those notes.</p>';}
$('#sfNotes').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=+b.dataset.p;sf.pcs.has(p)?sf.pcs.delete(p):sf.pcs.add(p);A.init();voice(60+p,{dur:.4,vel:.5});sfRender();});
$('#sfList').addEventListener('click',e=>{const p=e.target.closest('[data-sp]'),o=e.target.closest('[data-so]');if(p){const[id,r]=p.dataset.sp.split(',');A.init();const t=A.ctx.currentTime;SCALES[id].notes.map(n=>n[1]).concat([12]).forEach((s,i)=>voice(60+ +r+s,{when:t+i*.2,dur:.28,vel:.55}));}
 if(o){const[id,rn]=o.dataset.so.split(',');if([...$('#sRoot').options].some(x=>x.value===rn))$('#sRoot').value=rn;$('#sScale').value=id;sRender();show('scales');}});
$('#sfClear').onclick=()=>{sf.pcs.clear();sfRender();};$('#sfCommon').onchange=sfRender;
sf.pcs=new Set([0,2,3,7]);sfRender();
hooks.scalefind={};
});

