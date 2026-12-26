// Produced by Jack Orville Rose Jr
/* ================= whole-app features ================= */
/* ---- sounds: plucked (Karplus-Strong) instruments and your own samples ---- */
const ksCache=new Map();
function ksBuf(m,P){const key=m+'|'+P.decay+'|'+P.bright;if(ksCache.has(key))return ksCache.get(key);const sr=44100,f=mtof(m),N=Math.max(2,Math.round(sr/f-.5)),len=Math.floor(sr*P.len);
 const b=new AudioBuffer({length:len,sampleRate:sr,numberOfChannels:1}),d=b.getChannelData(0),ring=new Float32Array(N);let lp=0;for(let i=0;i<N;i++){lp+=P.bright*((Math.random()*2-1)-lp);ring[i]=lp;}
 let idx=0,pk=0;for(let i=0;i<len;i++){const cur=ring[idx],nx=ring[(idx+1)%N];d[i]=cur;ring[idx]=P.decay*.5*(cur+nx);idx=(idx+1)%N;const a=Math.abs(cur);if(a>pk)pk=a;}
 const g=pk?.9/pk:1;for(let i=0;i<len;i++)d[i]*=g;b._rate=f/(sr/(N+.5));ksCache.set(key,b);return b;}
function voiceBuf(m,o,I){const ctx=A.init(),t=Math.max(o.when??ctx.currentTime,ctx.currentTime);const buf=I.ks?ksBuf(m,I.ks):I.smp,rate=(I.ks?buf._rate:Math.pow(2,(m-(I.root||60))/12))*(o.freq?o.freq/mtof(m):1);
 const s=ctx.createBufferSource();s.buffer=buf;s.playbackRate.value=rate;const g=ctx.createGain(),pk=(I.ks?.55:.75)*(o.vel??1);g.gain.setValueAtTime(pk,t);s.connect(g);g.connect(o.out||A.route||A.master);s.start(t);
 s.onended=()=>{try{g.disconnect();}catch(e){}};let done=false;
 const h={stop(at){if(done)return;done=true;const st=Math.max(at??ctx.currentTime,t+.01);g.gain.setValueAtTime(pk,st);g.gain.setTargetAtTime(0,st,I.ks?.12:.08);s.stop(st+.6);}};if(o.dur!=null)h.stop(t+o.dur);return h;}
function playBuf(b,t,vel=.9){const c=A.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=vel;s.connect(g);g.connect(A.route||A.master);s.start(t);}
const DRUM_OVR={},DRUM_IDS=['kick','snare','clap','hat','ohat','tom','tomHi','tomFl','rim','ride','crash','cowbell'];
DRUM_IDS.forEach(id=>{const o=DRUMS[id];if(!o)return;DRUMS[id]=t=>{const b=DRUM_OVR[id];if(b)playBuf(b,t);else o(t);};});
const DRUM_NM={kick:'Kick',snare:'Snare',clap:'Clap',hat:'Closed hat',ohat:'Open hat',tom:'Mid tom',tomHi:'High tom',tomFl:'Floor tom',rim:'Rim',ride:'Ride',crash:'Crash',cowbell:'Cowbell'};
function idb(){return new Promise((res,rej)=>{try{const r=indexedDB.open('mtk',1);r.onupgradeneeded=()=>r.result.createObjectStore('samples',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}catch(e){rej(e);}});}
async function idbAll(){const db=await idb();return new Promise((res,rej)=>{const q=db.transaction('samples').objectStore('samples').getAll();q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
async function idbPut(rec){const db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('samples','readwrite');tx.objectStore('samples').put(rec);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);});}
async function idbDel(id){const db=await idb();return new Promise((res,rej)=>{const tx=db.transaction('samples','readwrite');tx.objectStore('samples').delete(id);tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);});}
const smp={list:[]};
async function smpDecode(bytes){const oc=new OfflineAudioContext(1,1,44100);return oc.decodeAudioData(bytes.slice(0));}
function refreshInstSelects(){const opts=instOpts();
 document.querySelectorAll('select.instSel').forEach(s=>{const v=s.value;s.innerHTML=opts;s.value=INSTR[v]?v:Object.keys(INSTR)[0];});
 const ai=$('#arInst');if(ai&&ai.options.length){const v=ai.value;ai.innerHTML='<option value="__synth">Synth Playground sound</option>'+opts;ai.value=v;}if(typeof lpRender==='function')lpRender();}
async function smpLoadAll(){let recs=[];try{recs=await idbAll();}catch(e){$('#smpList').innerHTML='<span class="muted">Saved sounds aren’t available in this browser.</span>';return;}
 for(const r of recs){if(r.kind)continue;try{const b=await smpDecode(r.bytes);smpRegister(r,b);}catch(e){}}smpRender();refreshInstSelects();}
function smpRegister(r,b){if(r.role==='inst')INSTR['u_'+r.id]={name:'My sound: '+r.name,smp:b,root:r.root};else DRUM_OVR[r.role]=b;smp.list=smp.list.filter(x=>x.id!==r.id).concat([{id:r.id,name:r.name,role:r.role,root:r.root}]);}
function smpRender(){$('#smpList').innerHTML=smp.list.length?smp.list.map(x=>`<div class="smprow"><span>${esc(x.name)}</span><span class="muted">${x.role==='inst'?'Instrument, root '+noteName(x.root):'Replaces '+DRUM_NM[x.role]}</span><button class="btn sm" data-smpdel="${esc(x.id)}">Remove</button></div>`).join(''):'<span class="muted">No sounds added yet.</span>';}
$('#smpRole').innerHTML='<option value="inst">Use as an instrument</option>'+DRUM_IDS.map(id=>`<option value="${id}">Replace ${DRUM_NM[id]}</option>`).join('');
$('#smpRoot').innerHTML=Array.from({length:49},(_,i)=>36+i).map(m=>`<option value="${m}"${m===60?' selected':''}>Root ${noteName(m)}</option>`).join('');
$('#smpRole').onchange=()=>{$('#smpRoot').hidden=$('#smpRole').value!=='inst';};
$('#smpFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const bytes=await f.arrayBuffer();const b=await smpDecode(bytes);const r={id:String(Date.now()),name:f.name.replace(/\.[^.]+$/,'').slice(0,40),role:$('#smpRole').value,root:+$('#smpRoot').value,bytes};
 smpRegister(r,b);smpRender();refreshInstSelects();try{await idbPut(r);toast('Sound added');}catch(err){toast('Sound added for this visit only (this browser blocks saving)');}}catch(err){toast('That file couldn’t be read as audio');}};
$('#smpList').addEventListener('click',async e=>{const b=e.target.closest('[data-smpdel]');if(!b)return;const id=b.dataset.smpdel,x=smp.list.find(s=>s.id===id);if(!x)return;if(x.role==='inst')delete INSTR['u_'+id];else delete DRUM_OVR[x.role];smp.list=smp.list.filter(s=>s.id!==id);try{await idbDel(id);}catch(err){}smpRender();refreshInstSelects();});

/* ---- header pop-up panels ---- */
function popToggle(id){['projPop','setPop'].forEach(p=>{const el=$('#'+p);el.hidden=p===id?!el.hidden:true;});if(id==='projPop'&&!$('#projPop').hidden)pjRender();}
$('#projBtn').onclick=e=>{e.stopPropagation();popToggle('projPop');};$('#setBtn').onclick=e=>{e.stopPropagation();popToggle('setPop');};
document.addEventListener('click',e=>{if(e.target.isConnected&&!e.target.closest('.pop')&&!e.target.closest('#projBtn,#setBtn')){$('#projPop').hidden=true;$('#setPop').hidden=true;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#projPop').hidden=true;$('#setPop').hidden=true;}});

/* ---- remembered settings for every tool control ---- */
const UI_EXCL=new Set(['dmPreset','cPreset','haEx','acPre','blPreset','sySel','grBpm','prNote','prDate','prMins','slT','slN','slB','slMin','slK','slM','pjName','navQ','gBpm','gKey','gSync','smpRole','smpRoot','tpIn','shIn','tpTo','fcIn','cSaved','cName','syName','grQ','dsGoal','tcHz','tcNote']);
const ui=(()=>{const u=store.get('ui',{});return u&&typeof u==='object'?u:{};})();let uiT=0;
const uiOk=el=>el&&el.id&&!UI_EXCL.has(el.id)&&!el.id.startsWith('sy_')&&el.type!=='file'&&el.type!=='button'&&!el.dataset.follow&&el.closest&&el.closest('.tool')&&/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName);
function uiSave(){clearTimeout(uiT);uiT=setTimeout(()=>store.set('ui',ui),300);}
['change','input'].forEach(ev=>document.addEventListener(ev,e=>{const el=e.target;if(!uiOk(el))return;ui[el.id]=el.type==='checkbox'?el.checked:el.value;uiSave();}));
function uiRestore(id){const sec=$('#t-'+id);if(!sec)return;sec.querySelectorAll('input[id],select[id],textarea[id]').forEach(el=>{if(!uiOk(el)||!(el.id in ui))return;const v=ui[el.id];
 if(el.type==='checkbox'){if(el.checked!==!!v){el.checked=!!v;el.dispatchEvent(new Event('change',{bubbles:true}));}return;}
 if(String(el.value)===String(v))return;if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===String(v)))return;el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));});}

/* ---- shared tempo and key ---- */
$('#gKey').innerHTML=KEYLAB.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
const SYNC=[['drums','#dmBpm'],['metro','#mBpm'],['chords','#cBpm','#cKey'],['seq','#sqBpm','#sqKey'],['song','#sgBpm','#sgKey'],['looper','#lpBpm'],['solo','#soBpm','#soKey'],['gen','#pgBpm','#pgKey'],['arp','#arBpm'],['bass','#blBpm','#blKey'],['mixer','#mxBpm'],['tempo','#tcBpm'],['acid','#acBpm','#acKey'],['improv','#imBpm','#imKey'],['harm','#haBpm'],['theremin',null,'#thKey'],['drone',null,'#drKey'],['colour',null,'#cfKey'],['scales',null,'#sRoot','name'],['gchord',null,'#gcRoot','name'],['voicing',null,'#vRoot','name'],['routine','#rtBpm','#rtRoot','name'],['sight','#srBpm'],['rud','#rdBpm'],['rhythm','#rhBpm'],['melear','#meBpm'],['form','#fmBpm'],['poly','#poBpm'],['harmz',null,'#hzKey'],['ambient',null,'#amKey']];
const syncOff=new Set(store.get('syncOff',[])||[]);
SYNC.forEach(([id])=>{const sub=document.querySelector('#t-'+id+' .sub');if(!sub)return;const l=document.createElement('label');l.className='chk syncchk';l.innerHTML=`<input type="checkbox" data-follow="${id}"${syncOff.has(id)?'':' checked'}> Follow the header tempo and key`;sub.after(l);});
function setCtl(sel,val){const el=$(sel);if(!el)return;let v=val;if(el.type==='number'||el.type==='range'){const mn=el.min!==''?+el.min:-1e9,mx=el.max!==''?+el.max:1e9;v=Math.max(mn,Math.min(mx,+val));}
 if(el.tagName==='SELECT'&&![...el.options].some(o=>o.value===String(v))){ui[el.id]=v;uiSave();return;}if(String(el.value)===String(v))return;el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}
function syncApply(only){if(!$('#gSync').checked)return;const bpm=Math.max(30,Math.min(260,+$('#gBpm').value||100)),k=+$('#gKey').value;SYNC.forEach(([id,b,ks,kind])=>{if((only&&id!==only)||syncOff.has(id))return;if(b)setCtl(b,bpm);if(ks)setCtl(ks,kind==='name'?MAJ_KEYS[k]:k);});}
document.addEventListener('change',e=>{const f=e.target.dataset&&e.target.dataset.follow;if(!f)return;if(e.target.checked){syncOff.delete(f);syncApply(f);}else syncOff.add(f);store.set('syncOff',[...syncOff]);});
{const g=store.get('gHead',null);if(g&&typeof g==='object'){$('#gBpm').value=g.b||100;$('#gKey').value=g.k||0;$('#gSync').checked=g.s!==false;}}
const gSave=()=>store.set('gHead',{b:+$('#gBpm').value,k:+$('#gKey').value,s:$('#gSync').checked});
let gT=0;$('#gBpm').addEventListener('input',()=>{clearTimeout(gT);gT=setTimeout(()=>{syncApply();gSave();},350);});$('#gKey').addEventListener('change',()=>{syncApply();gSave();});$('#gSync').addEventListener('change',()=>{if($('#gSync').checked)syncApply();gSave();});
$('#gTap').onclick=()=>{A.init();toneHit(A.ctx.currentTime,1400,1400,.03,.2,'square');tapTempo(gTaps,v=>{$('#gBpm').value=Math.round(v);$('#gBpm').dispatchEvent(new Event('input'));});};const gTaps=[];

/* ---- projects ---- */
const PREF=new Set(['plog','fcSR','fcCats','earBest','nrBest','meBest','imBest','rtBests','tool','projects','curProj','stats','usage','goal','recent','favs','navCollapsed','syncOff','shFont','big','cSaved','sySaved','fcDaily','earStats','earCustom','nrStats','grFavs','gHead','rotOk','apStats','qdBest','planner','gear','routines','seLast','daily','ocHist','intRefs','simonBest','gcBest','ctBest','placement','rvDone']);
function pjKeys(){const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('mtk_')&&!PREF.has(k.slice(4)))out.push(k);}}catch(e){}return out;}
function pjSnap(){const d={};pjKeys().forEach(k=>{d[k]=localStorage.getItem(k);});return d;}
let pjArmed=null;
function pjRender(){const P=store.get('projects',{})||{},cur=store.get('curProj',null);$('#pjCur').textContent=cur&&P[cur]?P[cur].name:'Unsaved';if(cur&&P[cur]&&!$('#pjName').value)$('#pjName').value=P[cur].name;
 const ids=Object.keys(P).sort((a,b)=>P[b].saved-P[a].saved);$('#pjList').innerHTML=ids.length?ids.map(id=>`<div class="pjrow${id===cur?' cur':''}"><b>${esc(P[id].name)}</b><span class="muted">${new Date(P[id].saved).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}</span><button class="btn sm" data-pjload="${id}">${pjArmed==='l'+id?'Click again':'Open'}</button><button class="btn sm" data-pjdel="${id}">${pjArmed==='d'+id?'Click again':'Delete'}</button></div>`).join(''):'<p class="muted" style="margin:6px 0">No saved projects yet.</p>';}
$('#pjSave').onclick=()=>{const name=$('#pjName').value.trim()||'Untitled song';const P=store.get('projects',{})||{};let id=Object.keys(P).find(k=>P[k].name===name)||String(Date.now());P[id]={name,saved:Date.now(),data:pjSnap()};
 try{store.set('projects',P);store.set('curProj',id);toast(`Saved “${name}”`);}catch(e){toast('Not enough space to save this project');}pjRender();};
function pjSwitch(data,id){pjKeys().forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});if(data)for(const[k,v]of Object.entries(data)){try{if(k.startsWith('mtk_')&&!PREF.has(k.slice(4)))localStorage.setItem(k,v);}catch(e){}}store.set('curProj',id);toast('Opening…');setTimeout(()=>{try{location.reload();}catch(e){toast('Reload the page to see it');}},500);}
$('#pjList').addEventListener('click',e=>{const l=e.target.closest('[data-pjload]'),d=e.target.closest('[data-pjdel]');const P=store.get('projects',{})||{};
 if(l){const id=l.dataset.pjload;if(pjArmed!=='l'+id){pjArmed='l'+id;pjRender();return;}pjArmed=null;if(P[id])pjSwitch(P[id].data,id);}
 if(d){const id=d.dataset.pjdel;if(pjArmed!=='d'+id){pjArmed='d'+id;pjRender();return;}pjArmed=null;delete P[id];store.set('projects',P);if(store.get('curProj',null)===id)store.set('curProj',null);pjRender();}});
$('#pjNew').onclick=()=>{if(pjArmed!=='new'){pjArmed='new';$('#pjNew').textContent='Click again: unsaved work will be cleared';return;}pjArmed=null;pjSwitch(null,null);};

/* ---- undo and redo ---- */
Object.assign(UNDO.keys,{
 drums:()=>{dm.pat=store.get('drums',dm.pat);DM_ROWS.forEach(([id])=>{if(!Array.isArray(dm.pat[id]))dm.pat[id]=Array(16).fill(false);});dmRender();return'Drum Machine';},
 seq:()=>{sq.cells=new Set(store.get('seq',[]));sqBuild();return'Melody Maker';},
 prog:()=>{cs.prog=store.get('prog',[])||[];cProgRender();return'Chord Player';},
 song:()=>{sg.secs=store.get('song',sg.secs)||[];sgBuild();return'Song Planner';},
 loops:()=>{const t=store.get('loops',null);if(Array.isArray(t)){lp.tr=t;lp.tr.forEach(tr=>{if(!Array.isArray(tr.ev))tr.ev=[];});}lpRender();return'Looper';},
 bass:()=>{bl.cells=store.get('bass',{})||{};blPaint();return'Bass Line Maker';},
 acid:()=>{const a=store.get('acid',null);if(Array.isArray(a))ac.steps=a;acBuild();return'Step Sequencer';},
 setlist:()=>{sl.list=store.get('setlist',[])||[];slRender();return'Setlist Builder';},
 synth:()=>{Object.assign(SY,store.get('synth',{})||{});syCtlRender();return'Synth Playground';},
 plog:()=>{pr.log=store.get('plog',[])||[];prRender();return'Practice Log';}});
function undoBtns(){$('#undoBtn').disabled=!UNDO.stack.length;$('#redoBtn').disabled=!UNDO.redo.length;}
function undoStep(redo){const from=redo?UNDO.redo:UNDO.stack,to=redo?UNDO.stack:UNDO.redo,x=from.pop();if(!x){toast(redo?'Nothing to redo':'Nothing to undo');return;}
 let cur=null;try{cur=localStorage.getItem('mtk_'+x.k);}catch(e){}to.push({k:x.k,prev:cur,t:0});UNDO.applying=true;
 try{if(x.prev==null)localStorage.removeItem('mtk_'+x.k);else localStorage.setItem('mtk_'+x.k,x.prev);toast(`${redo?'Redone':'Undone'}: ${UNDO.keys[x.k]()}`);}catch(e){}finally{UNDO.applying=false;}undoBtns();}
$('#undoBtn').onclick=()=>undoStep(false);$('#redoBtn').onclick=()=>undoStep(true);
document.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();if(k!=='z'&&k!=='y')return;const a=document.activeElement;if(a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&/text|search/.test(a.type))))return;e.preventDefault();undoStep(k==='y'||e.shiftKey);});

/* ---- MIDI input ---- */
const midi={acc:null,held:new Map()};
function midiIn(e){const[st,d1,d2]=e.data,cmd=st&0xf0,ch=st&0x0f;if(cmd===0x90&&d2>0)midiNote(d1,d2/127,true,ch);else if(cmd===0x80||(cmd===0x90&&d2===0))midiNote(d1,0,false,ch);}
function midiNote(m,v,on,ch){A.init();const h=hooks[current]||{};if(h.midi){h.midi(m,v,on,ch);return;}const T=KBT[current];if(T){on?T.on(m):T.off(m);return;}
 if(ch===9&&GM_DRUM[m]){if(on)DRUMS[GM_DRUM[m]](A.ctx.currentTime);return;}if(on){if(midi.held.has(m))midi.held.get(m).stop();midi.held.set(m,voice(m,{inst:'piano',vel:.3+v*.7}));}else if(midi.held.has(m)){midi.held.get(m).stop();midi.held.delete(m);}}
function midiBind(){const names=[];midi.acc.inputs.forEach(inp=>{inp.onmidimessage=midiIn;names.push(inp.name);});$('#midiSt').textContent=names.length?'Connected: '+names.join(', '):'No MIDI devices found. Plug one in; it connects automatically.';$('#midiDot').hidden=!names.length;}
$('#midiBtn').onclick=async()=>{if(!navigator.requestMIDIAccess){$('#midiSt').textContent='This browser has no MIDI support. Try Chrome or Edge.';return;}
 try{midi.acc=await navigator.requestMIDIAccess();midi.acc.onstatechange=midiBind;midiBind();}catch(e){$('#midiSt').textContent='MIDI is blocked on this page. Open the HTML file directly in Chrome or Edge to use a MIDI keyboard.';}};

/* ---- display, accessibility and phone ---- */
function bigApply(){document.body.style.zoom=store.get('big',false)?'1.15':'';$('#bigText').checked=!!store.get('big',false);}
$('#bigText').onchange=()=>{store.set('big',$('#bigText').checked);bigApply();};bigApply();
$('#fsBtn').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('Full screen isn’t allowed here'));}catch(e){toast('Full screen isn’t allowed here');}};
['eMsg','rhMsg','nrMsg','tuMsg','fqMsg','rdMsg','meMsg','mtMsg','dyQ','moMsg','siMsg','fmMsg','imFb','kitMsg','toast','fqQ','rtBest','exStat','bkStat','haKeyOut'].forEach(id=>{const e=document.getElementById(id);if(e){e.setAttribute('role','status');e.setAttribute('aria-live','polite');}});
const A11Y_SEL='.cell,.acgrid .t,.gcd .card,.chip,.scard,.pgc,.glist button';
new MutationObserver(()=>{document.querySelectorAll('.cell:not([tabindex]),.acgrid .t:not([tabindex])').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-pressed',c.classList.contains('on'));});}).observe(document.querySelector('main'),{childList:true,subtree:true});
document.addEventListener('keydown',e=>{const t=e.target;if(!(t instanceof HTMLElement)||(e.key!=='Enter'&&e.key!==' '))return;if(t.matches('.cell')){e.preventDefault();e.stopPropagation();t.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.dispatchEvent(new PointerEvent('pointerup'));t.setAttribute('aria-pressed',t.classList.contains('on'));}else if(t.matches('.acgrid .t')){e.preventDefault();e.stopPropagation();t.click();}},true);
const GRID_TOOLS=new Set(['drums','seq','bass','acid','grooves','looper','kit','fret','song','counter','pads','score']);
function rotTip(){const show=window.innerWidth<600&&window.innerHeight>window.innerWidth&&GRID_TOOLS.has(current)&&!store.get('rotOk',false);$('#rotTip').hidden=!show;}
$('#rotOk').onclick=()=>{store.set('rotOk',true);rotTip();};window.addEventListener('resize',rotTip);

/* ---- install as a desktop app ---- */
(async()=>{try{if(!window.claude||typeof window.claude.use!=='function')return;const d=await window.claude.use('desktop');if(!d)return;
 if(d.app&&d.app.dock){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#121212';x.fillRect(0,0,256,256);x.fillStyle='#ffb000';[40,70,100,70,120,60,90].forEach((h,i)=>x.fillRect(28+i*30,128-h/2,20,h));d.app.dock.setIcon(c.toDataURL('image/png')).catch(()=>{});return;}
 const st=await d.install.state();const b=$('#instBtn');if(st==='available'||(st==='installed'&&d.install.open)){b.hidden=false;b.textContent=st==='installed'?'Open the desktop app':'Install as a desktop app';
  b.onclick=()=>d.install[st==='installed'?'open':'request']().then(r=>{$('#instSt').textContent=r==='installed'?'Installed. Open it from your apps.':r==='opened'?'':'';}).catch(()=>{});}
 else $('#instSt').textContent='In the Claude desktop app you can install this as its own app.';}catch(e){}})();

/* ---- time-in-tool tracking ---- */
setInterval(()=>{if(document.visibilityState!=='visible'||!current)return;let U=store.get('usage',{});if(!U||typeof U!=='object')U={};const d=ymdL(new Date());(U[d]=U[d]||{})[current]=(U[d][current]||0)+15;
 const cut=ymdL(new Date(Date.now()-90*864e5));for(const k of Object.keys(U))if(k<cut)delete U[k];store.set('usage',U);},15000);

/* ---- progress dashboard ---- */
const TRAINERS=[['ear','Ear Trainer','acc'],['notes','Note Reading','acc'],['fret','Fretboard Quiz','acc'],['melear','Melody Ear Trainer','acc'],['meter','Time Signatures','acc'],['cards','Theory Flashcards','acc'],['dyn','Dynamics Trainer','acc'],['modes','Modes Ear Trainer','acc'],['sing','Interval Singing','acc'],['rhythm','Rhythm Trainer','pct'],['rud','Drum Rudiments','pct'],['form','Song Form Quiz','pct'],['improv','Improv Game','pts'],['circle','Key signature quiz','acc'],['progear', 'Progression Ear Trainer', 'acc'],['abspitch', 'Perfect Pitch', 'acc'],['tempomem', 'Tempo Memory Game', 'pct'],['qdrill', 'Chord Quality Drill', 'pts'],['strum', 'Strumming Trainer', 'pct'],['rdict', 'Rhythm Dictation', 'acc'],['ivread', 'Interval Reading', 'acc'],['invear', 'Inversion Ear', 'acc'],['cadear', 'Cadence Ear', 'acc'],['bassdict', 'Bass Dictation', 'acc'],['rread', 'Rhythm Reading', 'pct'],['ssing', 'Sight-Singing', 'acc'],['twopart', 'Two-Part Dictation', 'acc'],['ctsolo', 'Chord-Tone Soloing', 'pts'],['degree', 'Scale-Degree Ear', 'acc'],['timbre', 'Sound Identification', 'acc'],['eqear', 'EQ Ear Trainer', 'acc'],['fxear', 'Effects Ear Trainer', 'acc'],['pitchmatch', 'Pitch Matching', 'pct'],['rushdrag', 'Rush & Drag Meter', 'pct'],['drumread', 'Drum Notation Reading', 'acc'],['clefs', 'Alto & Tenor Clefs', 'acc'],['caged', 'CAGED Shapes', 'acc'],['pchord', 'Piano Chord Shapes', 'acc'],['evenness', 'Scale Evenness', 'pct'],['changes', 'One-Minute Changes', 'pts'],['groovecopy', 'Groove Copy', 'pct'],['simon', 'Melodic Memory', 'pts'],['intref', 'Interval Reference Songs', 'acc'],['handsigns', 'Solf\u00e8ge Hand Signs', 'acc'],['daily', 'Daily Challenge', 'acc'],['oddmeter', 'Odd-Meter Clapping', 'acc'],['swing', 'Swing Feel', 'acc'],['quarter', 'Quarter-Tone Ear', 'acc']];
function dashRender(){const S=store.get('stats',{})||{},U=store.get('usage',{})||{},L=store.get('plog',[])||[],goal=+store.get('goal',120)||120,today=new Date(),days=[];for(let i=13;i>=0;i--){const d=new Date(today);d.setDate(d.getDate()-i);days.push(ymdL(d));}
 const wk=days.slice(7),pmin={};L.forEach(x=>{pmin[x.date]=(pmin[x.date]||0)+(+x.mins||0);});const umin=d=>Math.round(Object.values(U[d]||{}).reduce((a,b)=>a+b,0)/60);
 const pw=wk.reduce((a,d)=>a+(pmin[d]||0),0),uw=wk.reduce((a,d)=>a+umin(d),0);let streak=0;const sd=new Date(today);if(!pmin[ymdL(sd)]&&!umin(ymdL(sd)))sd.setDate(sd.getDate()-1);while(pmin[ymdL(sd)]||umin(ymdL(sd))>=5){streak++;sd.setDate(sd.getDate()-1);}
 let ac=0,at=0;TRAINERS.forEach(([id])=>{const x=S[id];if(!x)return;wk.forEach(d=>{const y=x.days[d];if(y){ac+=y.c;at+=y.t;}});});
 $('#dsTiles').innerHTML=`<div>Practice this week<b>${pw} / ${goal} min</b><span class="dbar"><i style="width:${Math.min(100,pw/goal*100)}%"></i></span></div><div>Time in the toolkit this week<b>${Math.floor(uw/60)} h ${uw%60} min</b></div><div>Streak<b>${streak} day${streak===1?'':'s'}</b></div><div>Answers this week<b>${at}${at?` · ${Math.round(100*ac/at)}%`:''}</b></div>`;
 const mx=Math.max(10,...days.map(d=>Math.max(pmin[d]||0,umin(d))));
 $('#dsChart').innerHTML=days.map((d,i)=>{const p=pmin[d]||0,u=umin(d),dt=new Date(d+'T12:00');return`<div title="${d}: ${p} min logged, ${u} min in the toolkit"><span class="bars"><i class="p" style="height:${p/mx*100}%"></i><i class="u" style="height:${u/mx*100}%"></i></span><em>${i===13?'Today':dt.toLocaleDateString(undefined,{weekday:'narrow'})}</em></div>`;}).join('');
 $('#dsTable').innerHTML=`<thead><tr><th>Trainer</th><th class="n">This week</th><th class="n">All time</th><th class="n">Played</th><th class="n">Best</th><th></th></tr></thead><tbody>${TRAINERS.map(([id,n,kind])=>{const x=S[id];if(!x)return`<tr><td>${n}</td><td class="n muted" colspan="4">Not played yet</td><td><button class="btn sm" data-go="${id}">Open</button></td></tr>`;
  const agg=ds=>ds.reduce((a,d)=>{const y=x.days[d];if(y){a.c+=y.c;a.t+=y.t;a.s+=y.s;a.n+=y.n;}return a;},{c:0,t:0,s:0,n:0});const w=agg(wk),all=agg(Object.keys(x.days));
  const fmt=a=>kind==='acc'?(a.t?Math.round(100*a.c/a.t)+'%':'–'):(a.n?Math.round(a.s/a.n)+(kind==='pct'?'%':' pts'):'–');const played=kind==='acc'?all.t+(all.t===1?' answer':' answers'):all.n+(all.n===1?' round':' rounds');const best=kind==='acc'?'':x.best!=null?x.best+(kind==='pct'?'%':' pts'):'';
  return`<tr><td>${n}</td><td class="n">${fmt(w)}</td><td class="n">${fmt(all)}</td><td class="n">${played}</td><td class="n">${best}</td><td><button class="btn sm" data-go="${id}">Open</button></td></tr>`;}).join('')}</tbody>`;
 const tw={};wk.forEach(d=>{for(const[k,v]of Object.entries(U[d]||{}))tw[k]=(tw[k]||0)+v;});const top=Object.entries(tw).filter(([k])=>k!=='dash'&&TNAME[k]).sort((a,b)=>b[1]-a[1]).slice(0,6);
 $('#dsTop').innerHTML=top.length?top.map(([k,v])=>`<button class="btn" data-go="${k}">${TNAME[k].n} <span class="muted">${Math.round(v/60)} min</span></button>`).join(''):'<span class="muted">Use a few tools and your most-used ones will show here.</span>';
 $('#dsGoal').value=goal;}
$('#t-dash').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)show(b.dataset.go);});
$('#dsGoal').addEventListener('change',()=>{store.set('goal',Math.max(10,+$('#dsGoal').value||120));dashRender();});
hooks.dash={show:dashRender};

/* ---- finish start-up ---- */
TOOLS.forEach(([id])=>{if(hooks[id]&&!hooks[id].__lazy)uiRestore(id);});
smpLoadAll();

/* start */
show((location.hash.slice(1)&&hooks[location.hash.slice(1)])?location.hash.slice(1):store.get('tool','drums'));
UNDO.ready=true;undoBtns();
}
