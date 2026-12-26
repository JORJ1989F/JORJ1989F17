// Produced by Jack Orville Rose Jr
/* ================= 15 SONG PLANNER ================= */
const SECT={Intro:['#5b8def','I V'],Verse:['#3fd0c9','I vi IV V'],'Pre-chorus':['#a77de0','ii IV V'],Chorus:['#ffb000','IV I V vi'],Bridge:['#ff7a59','vi IV I V'],Solo:['#35b36b','I V vi IV'],Outro:['#9a9a9a','IV V I']};
const SECT_ORIG=Object.keys(SECT);
{const C={i:'#5b8def',v:'#3fd0c9',p:'#a77de0',c:'#ffb000',b:'#ff7a59',s:'#35b36b',o:'#9a9a9a',x:'#e05fa0',d:'#c9a227',f:'#6fa8dc'};
 `Cold open|i|I|Count-in|i|I|Fade-in intro|i|I IV|Riff intro|i|I IV I V|Ambient intro|i|I IV|Spoken intro|i|I|Prelude|i|I IV V I|Head (jazz theme)|f|ii V I vi|
 Rap verse|v|vi IV I V|Half-time verse|v|I vi IV V|Quiet verse|v|I IV|Minor verse|v|vi IV V vi|Spoken-word section|v|I|A section|v|I vi ii V|Exposition|v|I IV V I|
 Build-up|p|IV V|Riser|p|IV V|Lift|p|ii iii IV V|Ramp|p|IV V vi V|Build|p|vi IV V V|
 Hook|c|I V vi IV|Refrain|c|IV V I|Post-chorus|c|I V|Double chorus|c|IV I V vi|Final chorus|c|IV I V vi|Chant|c|vi IV|Drop|c|vi IV I V|Shout chorus|c|I vi ii V|Big chorus (key change)|c|IV I V vi|Outro chorus|c|IV I V vi|
 Middle 8|b|vi iii IV V|Breakdown|b|vi IV|Interlude|b|IV I|Instrumental|b|I V vi IV|Key change|b|V|Turnaround|b|ii V|Stop-time|b|I|Call and response|b|I IV|B section|b|IV iii ii V|C section|b|vi V IV V|Development|b|vi ii V I|Modulation|b|ii V|Pedal-point section|b|I IV I V|Dub section|b|I|Dub breakdown|b|vi|
 Guitar solo|s|I V vi IV|Keys solo|s|ii V I vi|Sax solo|s|I IV|Bass solo|s|I vi ii V|Drum break|s|I|Trading fours|s|ii V I vi|Cadenza|s|V|Ad-lib section|s|I IV|Groove section|s|I IV|Montuno|s|I IV V IV|Mambo section|s|I IV V IV|
 Gospel vamp|x|IV V iii vi|Vamp|x|I IV|Choir section|x|I IV I V|A cappella section|x|I IV V I|String interlude|x|vi IV I V|Piano interlude|x|I iii IV V|Unplugged section|x|I IV|Reprise|x|I V vi IV|Theme|x|I V vi IV|
 Tag|o|IV V I|Coda|o|IV I|Fade-out|o|I V vi IV|Ending|o|V I|Postlude|o|IV I|Recapitulation|o|I IV V I|Send-off|o|V I|Silence / full stop|o|I`.trim().split('|').map(x=>x.trim()).reduce((a,x,i,arr)=>{if(i%3===0)a.push([x,arr[i+1],arr[i+2]]);return a;},[]).forEach(([n,c,pr])=>{if(!SECT[n])SECT[n]=[C[c],pr];});}
const sg={secs:store.get('song',null),list:[],dia:[],from:0,ending:false,loopSec:null,nt:0};
if(!Array.isArray(sg.secs)||!sg.secs.length)sg.secs=['Intro','Verse','Chorus','Verse','Chorus','Bridge','Chorus','Outro'].map(t=>({t,p:SECT[t][1],r:['Verse','Chorus'].includes(t)?2:1}));
sg.secs.forEach(s=>{if(!SECT[s.t])s.t='Verse';s.r=Math.max(1,Math.min(4,+s.r||1));s.p=String(s.p||'');s.n=String(s.n||'');});
fillKeys('#sgKey',0);
const sgDia=()=>diatonic(+$('#sgKey').value,$('#sgMode').value,3);
const sgSave=()=>store.set('song',sg.secs);
const sgBars=s=>parseRoman(s.p).length*s.r*(+$('#sgPer').value)/4;
function sgSyms(s,dia){const d=parseRoman(s.p);return d.length?d.map(x=>`<b>${dia[x].sym}</b>`).join(' · ')+(s.r>1?` (×${s.r})`:''):'Type chords like I vi IV V';}
function sgLine(){const tot=sg.secs.reduce((a,s)=>a+sgBars(s),0);
 $('#sgLine').innerHTML=sg.secs.map((s,i)=>`<div data-i="${i}" style="flex:${Math.max(.5,sgBars(s))} 1 0;background:${SECT[s.t][0]}" title="Play from this ${s.t}">${s.t}</div>`).join('');
 const sec=Math.round(tot*4*60/Math.max(40,+$('#sgBpm').value||100));$('#sgLen').textContent=`${+tot.toFixed(1)} bars · ${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;}
function sgBuild(){const dia=sgDia();
 $('#sgRows').innerHTML=sg.secs.map((s,i)=>`<div class="secrow" data-row="${i}" style="border-left-color:${SECT[s.t][0]}"><select data-i="${i}" data-f="t" aria-label="Section ${i+1} type">${Object.keys(SECT).map(k=>`<option${k===s.t?' selected':''}>${k}</option>`).join('')}</select><input type="text" data-i="${i}" data-f="p" value="${esc(s.p)}" aria-label="Section ${i+1} chords" spellcheck="false"><select data-i="${i}" data-f="r" aria-label="Section ${i+1} repeats">${[1,2,3,4].map(n=>`<option value="${n}"${n===s.r?' selected':''}>×${n}</option>`).join('')}</select><div class="acts" style="display:flex;gap:4px"><button class="btn sm" data-act="cp" data-i="${i}" title="Use the Chord Player's progression">Chord Player</button><button class="btn sm${sg.loopSec===i?' on':''}" data-act="loop" data-i="${i}" title="Loop just this section">⟳ Loop</button><button class="btn sm" data-act="up" data-i="${i}" aria-label="Move up">↑</button><button class="btn sm" data-act="dn" data-i="${i}" aria-label="Move down">↓</button><button class="btn sm" data-act="del" data-i="${i}" aria-label="Remove section">✕</button></div><div class="syms" id="sgSy${i}">${sgSyms(s,dia)}</div><textarea class="secnote" data-i="${i}" data-f="n" rows="1" placeholder="Lyrics or notes for this section" aria-label="Section ${i+1} lyrics or notes">${esc(s.n||'')}</textarea></div>`).join('')||'<p class="muted">No sections yet. Add one below.</p>';
 sgLine();sgSave();}
$('#sgAdd').insertAdjacentHTML('beforeend',SECT_ORIG.map(k=>`<button class="btn sm" data-add="${k}" style="border-left:5px solid ${SECT[k][0]}">${k}</button>`).join('')+`<select id="sgAddMore" aria-label="Add another kind of section"><option value="">More sections…</option>${Object.keys(SECT).filter(k=>!SECT_ORIG.includes(k)).map(k=>`<option>${k}</option>`).join('')}</select>`);
$('#sgAddMore').onchange=e=>{const k=e.target.value;if(!k)return;sg.secs.push({t:k,p:SECT[k][1],r:1,n:''});e.target.value='';sgBuild();};
$('#sgAdd').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;sg.secs.push({t:b.dataset.add,p:SECT[b.dataset.add][1],r:1,n:''});sgBuild();});
$('#sgRows').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const i=+b.dataset.i,a=b.dataset.act,S=sg.secs;
 if(a==='up'&&i>0)[S[i-1],S[i]]=[S[i],S[i-1]];else if(a==='dn'&&i<S.length-1)[S[i+1],S[i]]=[S[i],S[i+1]];else if(a==='del')S.splice(i,1);
 else if(a==='cp'){if(!cs.prog.length){toast('The Chord Player progression is empty');return;}S[i].p=cs.prog.map(d=>RN[d]).join(' ');}
 else if(a==='loop'){const was=sg.loopSec===i;if(sgClock.running)sgClock.stop();sg.loopSec=was?null:i;sgBuild();if(!was)sgClock.start();return;}
 if(a==='del'||a==='up'||a==='dn')sg.loopSec=null;
 sgBuild();});
$('#sgRows').addEventListener('input',e=>{if(e.target.dataset.f==='n'){sg.secs[+e.target.dataset.i].n=e.target.value;clearTimeout(sg.nt);sg.nt=setTimeout(sgSave,400);return;}if(e.target.dataset.f!=='p')return;const i=+e.target.dataset.i;sg.secs[i].p=e.target.value;$('#sgSy'+i).innerHTML=sgSyms(sg.secs[i],sgDia());sgLine();sgSave();});
$('#sgRows').addEventListener('change',e=>{const f=e.target.dataset.f,i=+e.target.dataset.i;if(f==='t'){const s=sg.secs[i];if(s.p===SECT[s.t][1])s.p=SECT[e.target.value][1];s.t=e.target.value;sgBuild();}else if(f==='r'){sg.secs[i].r=+e.target.value;sgBuild();}});
['#sgKey','#sgMode','#sgPer'].forEach(id=>$(id).addEventListener('change',sgBuild));
$('#sgBpm').addEventListener('input',sgLine);
const sgStep=()=>60/Math.max(40,Math.min(200,+$('#sgBpm').value||100))/4;
const sgClock=new Clock(()=>sgStep(),(s,t)=>{const per4=+$('#sgPer').value*4;let k=Math.floor(s/per4);if(sg.loopSec!=null&&sg.list.length)k%=sg.list.length;
 if(k>=sg.list.length){if(!sg.ending){sg.ending=true;setTimeout(()=>sgClock.stop(),Math.max(0,(t-A.ctx.currentTime)*1000)+30);}return;}
 if($('#sgDrums').checked)playDrumCol(s%16,t);
 if(s%per4===0){const ch=sg.dia[sg.list[k].d];playChord(ch.midis,t,{dur:per4*sgStep()*.95,inst:$('#sgInst').value,style:'strum'});}});
function sgMark(i,txt){document.querySelectorAll('#sgRows .secrow').forEach(r=>r.classList.toggle('on',+r.dataset.row===i));[...$('#sgLine').children].forEach((d,k)=>d.classList.toggle('on',k===i));$('#sgNow').textContent=txt||'';}
sgClock.onVisual=s=>{const per4=+$('#sgPer').value*4;if(s%per4)return;const it=sg.list[sg.loopSec!=null&&sg.list.length?(s/per4)%sg.list.length:s/per4];if(it)sgMark(it.i,`${sg.secs[it.i]?sg.secs[it.i].t:''} · ${sg.dia[it.d].sym}`);};
sgClock.onStop=()=>{sgMark(-1);if(sg.loopSec!=null){sg.loopSec=null;document.querySelectorAll('#sgRows [data-act="loop"]').forEach(b=>b.classList.remove('on'));}};
const sgToggle=bindPlay(sgClock,$('#sgPlay'),'▶ Play song');
{const orig=sgClock.start.bind(sgClock);sgClock.start=()=>{sg.dia=sgDia();sg.list=[];if(sg.loopSec!=null&&!sg.secs[sg.loopSec])sg.loopSec=null;sg.secs.forEach((s,i)=>{if(i<sg.from||(sg.loopSec!=null&&i!==sg.loopSec))return;const d=parseRoman(s.p);for(let r=0;r<s.r;r++)d.forEach(x=>sg.list.push({i,d:x}));});sg.from=0;sg.ending=false;if(!sg.list.length){toast('Add some chords first');return;}orig();};}
$('#sgLine').addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(!d)return;sg.from=+d.dataset.i;if(sgClock.running)sgClock.stop();sgClock.start();});
sgBuild();
hooks.song={toggle:sgToggle};

