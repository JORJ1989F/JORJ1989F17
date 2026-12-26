// Produced by Jack Orville Rose Jr
/* ================= 76 SONG IDEA GENERATOR ================= */
lazyTool('idea',()=>{
const IG_ADJ=['Paper','Electric','Quiet','Golden','Midnight','Broken','Silver','Wild','Hollow','Borrowed','Neon','Lonely','Velvet','Restless','Northern','Summer','Glass','Burning','Little','Secret','Faded','Crooked','Painted','Distant'];
const IG_N=['Lanterns','Harbour','Satellite','Rivers','Engine','Kingdom','Postcards','Thunder','Gardens','Highway','Fireflies','Mirrors','Weather','Promises','Echoes','Machines','Oceans','Ghosts','Avenue','Signal','Window','Horses','Daylight','Letters'];
const IG_FEEL=['hopeful','bittersweet','restless','dreamy','defiant','nostalgic','playful','dark and moody','triumphant','calm','yearning','cheeky'];
const IG_GENRE=['indie pop','folk','synth-pop','soul','alt rock','lo-fi hip hop','country','funk','dream pop','punk','acoustic ballad','disco'];
const IG_PROG={major:['I V vi IV','I vi IV V','IV I V vi','I IV vi V','vi IV I V','I iii IV V','I V IV IV','ii V I I','I IV I V'],minor:['i VI III VII','i iv VII III','i VII VI VII','i iv v i','VI VII i i','i III VII VI','i VI iv v']};
const IG_FORM=['Verse · Chorus · Verse · Chorus · Bridge · Chorus','Intro · Verse · Pre-chorus · Chorus · Verse · Chorus · Outro','Verse · Verse · Chorus · Verse · Chorus','AABA (32 bars)','Verse · Chorus · Verse · Chorus · Chorus (key change up)','12-bar blues, 4 times'];
const IG_LINE=['Start with a place you visited once and never went back to.','Write the chorus as a question you can’t answer.','Every verse ends on the same word.','Tell it from the point of view of an object in the room.','Use only two chords in the verse.','Begin the melody on the 5th of the key.','Put the title in the first line.','Make the bridge the only part in a minor key.'];
const IG_KEYS=['key','tempo','feel','genre','prog','form','title','line'];
const IG_LAB={key:'Key',tempo:'Tempo',feel:'Feel',genre:'Style',prog:'Chords',form:'Form',title:'Title',line:'Writing prompt'};
const pick=a=>a[Math.floor(Math.random()*a.length)];
let ig=store.get('idea',null);const igLock=new Set();
function igRoll(){const n={};n.mode=ig&&igLock.has('key')?ig.mode:(Math.random()<.65?'major':'minor');n.k=ig&&igLock.has('key')?ig.k:Math.floor(Math.random()*12);n.key=`${pretty((n.mode==='major'?MAJ_KEYS:MIN_KEYS)[n.k])} ${n.mode}`;
 n.tempo=ig&&igLock.has('tempo')?ig.tempo:[72,84,92,100,108,116,124,132,140][Math.floor(Math.random()*9)];n.feel=igLock.has('feel')?ig.feel:pick(IG_FEEL);n.genre=igLock.has('genre')?ig.genre:pick(IG_GENRE);
 n.prog=igLock.has('prog')&&ig&&ig.mode===n.mode?ig.prog:pick(IG_PROG[n.mode]);n.form=igLock.has('form')?ig.form:pick(IG_FORM);n.title=igLock.has('title')?ig.title:`${pick(IG_ADJ)} ${pick(IG_N)}`;n.line=igLock.has('line')?ig.line:pick(IG_LINE);ig=n;store.set('idea',ig);igRender();}
function igSyms(){const dia=diatonic(ig.k,ig.mode,3);return parseRoman(ig.prog).map(d=>dia[d].sym).join(' – ');}
function igRender(){$('#igCards').innerHTML=IG_KEYS.map(k=>`<div class="igc${igLock.has(k)?' locked':''}"><div class="lbl">${IG_LAB[k]}<button class="btn sm" data-lk="${k}">${igLock.has(k)?'🔒':'Lock'}</button></div><b>${esc(k==='tempo'?ig.tempo+' BPM':k==='prog'?ig.prog:ig[k])}</b>${k==='prog'?`<span class="muted">${igSyms()}</span>`:''}</div>`).join('');}
$('#igCards').addEventListener('click',e=>{const b=e.target.closest('[data-lk]');if(!b)return;const k=b.dataset.lk;igLock.has(k)?igLock.delete(k):igLock.add(k);igRender();});
$('#igGo').onclick=igRoll;
let igClock=null;$('#igPlay').onclick=()=>{if(igClock&&igClock.running){igClock.stop();return;}const dia=diatonic(ig.k,ig.mode,3),degs=parseRoman(ig.prog),beat=60/ig.tempo;igClock=new Clock(()=>beat/4,(s,t)=>{if(s>=degs.length*16*2){if(!igClock.end){igClock.end=true;setTimeout(()=>igClock.stop(),300);}return;}const st=s%16,c=dia[degs[Math.floor(s/16)%degs.length]];if(st===0)playChord(c.midis,t,{dur:beat*3.9,style:'strum',inst:'epiano'});if(st%4===0)DRUMS.kick(t);if(st===4||st===12)DRUMS.snare(t);if(st%2===0)DRUMS.hat(t);});Clock.all.splice(Clock.all.indexOf(igClock),1);bindPlay(igClock,$('#igPlay'),'▶ Hear the chords');igClock.start();};
$('#igToSong').onclick=()=>{$('#sgKey').value=ig.k;$('#sgMode').value=ig.mode;$('#sgBpm').value=ig.tempo;const secs=ig.form.split(' · ').map(x=>x.replace(/ \(.*\)/,'')).filter(x=>SECT[x]);sg.secs=(secs.length?secs:['Verse','Chorus','Verse','Chorus']).map(t=>({t,p:t==='Chorus'||t==='Verse'?ig.prog:SECT[t][1],r:1,n:''}));sgBuild();toast('Sent to the Song Planner');};
$('#igToCP').onclick=()=>{$('#cKey').value=ig.k;$('#cMode').value=ig.mode;cs.prog=parseRoman(ig.prog);cRender();store.set('prog',cs.prog);$('#cBpm').value=ig.tempo;toast('Sent to the Chord Player');};
function igSavedRender(){const L=store.get('ideas',[])||[];$('#igSaved').innerHTML=L.length?L.map((x,i)=>`<div class="igrow"><b>${esc(x.title)}</b><span class="muted">${esc(x.key)} · ${x.tempo} BPM · ${esc(x.feel)} ${esc(x.genre)} · ${esc(x.prog)}</span><button class="btn sm" data-ld="${i}">Open</button><button class="btn sm" data-rm="${i}" aria-label="Delete">✕</button></div>`).join(''):'<span class="muted">Nothing saved yet.</span>';}
$('#igSave').onclick=()=>{const L=store.get('ideas',[])||[];L.unshift({...ig});store.set('ideas',L.slice(0,50));igSavedRender();toast(`Saved “${ig.title}”`);};
$('#igSaved').addEventListener('click',e=>{const L=store.get('ideas',[])||[],o=e.target.closest('[data-ld]'),r=e.target.closest('[data-rm]');if(o){ig={...L[+o.dataset.ld]};store.set('idea',ig);igRender();}if(r){L.splice(+r.dataset.rm,1);store.set('ideas',L);igSavedRender();}});
if(!ig||!ig.title)igRoll();else igRender();igSavedRender();
hooks.idea={hide(){if(igClock)igClock.stop();}};
});

