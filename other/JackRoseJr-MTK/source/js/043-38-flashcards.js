// Produced by Jack Orville Rose Jr
/* ================= 38 FLASHCARDS ================= */
lazyTool('cards',()=>{
const FC_ROOTS=['C','G','D','A','E','B','F#','F','Bb','Eb','Ab','Db'];
const FC_IV=[['minor 2nd',1,1],['major 2nd',1,2],['minor 3rd',2,3],['major 3rd',2,4],['perfect 4th',3,5],['augmented 4th',3,6],['perfect 5th',4,7],['minor 6th',5,8],['major 6th',5,9],['minor 7th',6,10],['major 7th',6,11]];
const FC_CH=[['major',[[0,0],[2,4],[4,7]]],['minor',[[0,0],[2,3],[4,7]]],['diminished',[[0,0],[2,3],[4,6]]],['augmented',[[0,0],[2,4],[4,8]]],['major 7th',[[0,0],[2,4],[4,7],[6,11]]],['dominant 7th',[[0,0],[2,4],[4,7],[6,10]]],['minor 7th',[[0,0],[2,3],[4,7],[6,10]]]];
const FC_CATS=[['iv','Interval above a note'],['ivn','Name the interval'],['ch','Chord spelling'],['ks','Key signatures'],['rel','Relative keys'],['deg','Scale degrees']];
const ORD=['','2nd','3rd','4th','5th','6th','7th'];
const FC=[];
FC_ROOTS.forEach(r=>{const R=pretty(r);
 FC_IV.forEach(([n,d,s])=>{const x=pretty(spellDeg(r,d,s));FC.push({id:`iv|${r}|${n}`,c:'iv',q:`What's a ${n} above ${R}?`,a:x,snd:[pcOf(r),s]});FC.push({id:`ivn|${r}|${n}`,c:'ivn',q:`${R} up to ${x} is a…?`,a:n,snd:[pcOf(r),s]});});
 FC_CH.forEach(([n,ns])=>FC.push({id:`ch|${r}|${n}`,c:'ch',q:`Notes in ${R} ${n}?`,a:ns.map(([d,s])=>pretty(spellDeg(r,d,s))).join(' '),chord:[pcOf(r),ns.map(x=>x[1])]}));
 for(let d=1;d<7;d++)FC.push({id:`deg|${r}|${d}`,c:'deg',q:`What's the ${ORD[d]} note of ${R} major?`,a:pretty(spellDeg(r,d,MAJOR[d]))});});
['C','G','D','A','E','B','F#','C#','F','Bb','Eb','Ab','Db','Gb','Cb'].forEach(k=>{const sc=spellScale(k,MAJOR),sh_=sc.filter(n=>n.includes('#')),fl=sc.filter(n=>n.includes('b'));const n=sh_.length||fl.length;const ord=(arr,o)=>arr.sort((a,b)=>o.indexOf(a[0])-o.indexOf(b[0])).map(pretty).join(' ');
 FC.push({id:`ks|${k}`,c:'ks',q:`How many sharps or flats in ${pretty(k)} major?`,a:n?`${n} ${sh_.length?'sharp':'flat'}${n>1?'s':''}: ${sh_.length?ord(sh_,'FCGDAEB'):ord(fl,'BEADGCF')}`:'None'});});
MAJ_KEYS.forEach((k,i)=>{const mn=MIN_KEYS[mod12(i+9)];FC.push({id:`rel|${k}`,c:'rel',q:`Relative minor of ${pretty(k)} major?`,a:`${pretty(mn)} minor`});FC.push({id:`relm|${mn}`,c:'rel',q:`Relative major of ${pretty(mn)} minor?`,a:`${pretty(k)} major`});});
const fc={sr:store.get('fcSR',{}),cats:store.get('fcCats',FC_CATS.map(c=>c[0])),cur:null,flipped:false};
if(!fc.sr||typeof fc.sr!=='object')fc.sr={};if(!Array.isArray(fc.cats))fc.cats=FC_CATS.map(c=>c[0]);
const FC_INT=[0,30e3,10*60e3,60*60e3,24*3600e3,4*24*3600e3];
$('#fcCats').innerHTML=FC_CATS.map(([k,n])=>`<label class="chk"><input type="checkbox" data-c="${k}"${fc.cats.includes(k)?' checked':''}> ${n}</label>`).join('');
function fcPool(){return FC.filter(c=>fc.cats.includes(c.c));}
function fcStats(){const pool=fcPool(),now=Date.now();const due=pool.filter(c=>fc.sr[c.id]&&fc.sr[c.id].n<=now).length,learned=pool.filter(c=>fc.sr[c.id]&&fc.sr[c.id].b>=4).length,seen=pool.filter(c=>fc.sr[c.id]).length;
 $('#fcStats').innerHTML=`<span>Due <b>${due}</b></span><span>Seen <b>${seen}/${pool.length}</b></span><span>Learned <b>${learned}</b></span>`;}
function fcNext(){const pool=fcPool(),now=Date.now();if(!pool.length){fc.cur=null;$('#fcCard').innerHTML='<div class="q">Pick at least one card type below.</div>';fcStats();return;}
 const due=pool.filter(c=>fc.sr[c.id]&&fc.sr[c.id].n<=now&&(!fc.cur||c.id!==fc.cur.id||pool.length===1)).sort((a,b)=>fc.sr[a.id].n-fc.sr[b.id].n);
 let card=due[0];if(!card){const fresh=pool.filter(c=>!fc.sr[c.id]);card=fresh.length?fresh[Math.floor(Math.random()*fresh.length)]:pool.slice().sort((a,b)=>fc.sr[a.id].n-fc.sr[b.id].n)[0];}
 fc.cur=card;fc.flipped=false;$('#fcCard').innerHTML=`<div><div class="q">${esc(card.q)}</div><div class="hint">${$('#fcTyped').checked?'Type your answer below':'Tap or press Space to see the answer'}</div></div>`;if($('#fcTyped').checked){$('#fcIn').value='';$('#fcIn').disabled=false;setTimeout(()=>{if(current==='cards')$('#fcIn').focus();},30);}$('#fcMiss').disabled=$('#fcGot').disabled=true;fcStats();}
function fcFlip(){if(!fc.cur||fc.flipped)return;fc.flipped=true;const c=fc.cur;$('#fcCard').innerHTML=`<div><div class="q">${esc(c.q)}</div><div class="a">${esc(c.a)}</div></div>`;$('#fcMiss').disabled=$('#fcGot').disabled=false;
 A.init();const t=A.ctx.currentTime;if(c.snd){const r=60+c.snd[0]-(c.snd[0]>6?12:0);voice(r,{when:t,dur:.6,vel:.6});voice(r+c.snd[1],{when:t+.6,dur:.9,vel:.6});}else if(c.chord){const r=48+c.chord[0];c.chord[1].forEach((s,i)=>voice(r+s,{when:t+i*.04,dur:1.2,vel:.5}));}}
function fcGrade(ok){if(!fc.cur||!fc.flipped)return;stat('cards',ok);fcDayAdd();const s=fc.sr[fc.cur.id]||{b:0,n:0};s.b=ok?Math.min(5,s.b+1):1;s.n=Date.now()+FC_INT[s.b];fc.sr[fc.cur.id]=s;store.set('fcSR',fc.sr);fcNext();}
$('#fcCard').addEventListener('click',fcFlip);$('#fcCard').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fcFlip();}});
$('#fcMiss').onclick=()=>fcGrade(false);$('#fcGot').onclick=()=>fcGrade(true);
document.addEventListener('keydown',e=>{if(current!=='cards'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.activeElement===$('#fcIn'))return;if(e.key==='1'){e.preventDefault();fcGrade(false);}else if(e.key==='2'){e.preventDefault();fcGrade(true);}});
$('#fcCats').addEventListener('change',()=>{fc.cats=[...document.querySelectorAll('#fcCats input:checked')].map(x=>x.dataset.c);store.set('fcCats',fc.cats);fcNext();});
let fcResetArmed=false;$('#fcReset').onclick=()=>{if(!fcResetArmed){fcResetArmed=true;$('#fcReset').textContent='Click again to reset';setTimeout(()=>{fcResetArmed=false;$('#fcReset').textContent='Reset my progress';},3000);return;}fc.sr={};store.set('fcSR',fc.sr);fcResetArmed=false;$('#fcReset').textContent='Reset my progress';fcNext();toast('Progress reset');};
const fcNorm=s=>String(s).toLowerCase().replace(/♯/g,'#').replace(/♭/g,'b').replace(/[\s,.:;–-]+/g,' ').trim();
function fcCheckTyped(){if(!fc.cur||fc.flipped)return;const v=fcNorm($('#fcIn').value);if(!v){toast('Type an answer first');return;}const a=fcNorm(fc.cur.a),parts=a.split(' ');
 let ok=v===a||v===fcNorm(fc.cur.a.split(':')[0])||(fc.cur.c==='ch'&&v.split(' ').sort().join(' ')===parts.slice().sort().join(' '))||v.replace(/ (major|minor)$/,'')===a.replace(/ (major|minor)$/,'');
 if(fc.cur.c==='ks'&&/^none|^0/.test(a)&&/^(none|0|no)/.test(v))ok=true;
 $('#fcIn').disabled=true;fcFlip();$('#fcCard .q').insertAdjacentHTML('afterend',`<div class="hint" style="color:${ok?'var(--good)':'var(--danger)'}">${ok?'✓ Correct':'✗ You wrote “'+esc($('#fcIn').value)+'”'}</div>`);setTimeout(()=>fcGrade(ok),ok?900:2200);}
$('#fcCheck').onclick=fcCheckTyped;$('#fcIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();fcCheckTyped();}});
$('#fcTyped').onchange=()=>{$('#fcTypeRow').hidden=!$('#fcTyped').checked;fcNext();};$('#fcTypeRow').hidden=!$('#fcTyped').checked;
function fcDay(){let d=store.get('fcDaily',null);const td=ymdL(new Date());if(!d||d.date!==td)d={date:td,n:0};return d;}
function fcDayShow(){const d=fcDay(),g=+$('#fcGoal').value;$('#fcDay').textContent=`Today ${d.n}/${g}${d.n>=g?' ✓':''}`;}
function fcDayAdd(){const d=fcDay(),g=+$('#fcGoal').value;d.n++;store.set('fcDaily',d);if(d.n===g)toast(`Daily goal reached: ${g} cards!`);fcDayShow();}
$('#fcGoal').onchange=fcDayShow;fcDayShow();
hooks.cards={toggle:fcFlip,show(){if(!fc.cur)fcNext();else fcStats();}};
});

