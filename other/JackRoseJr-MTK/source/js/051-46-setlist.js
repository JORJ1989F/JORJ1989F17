// Produced by Jack Orville Rose Jr
/* ================= 46 SETLIST ================= */
fillKeys('#slK',0);
const sl={list:store.get('setlist',[]),cur:0,edit:null,clock:null};
if(!Array.isArray(sl.list))sl.list=[];
const slSave=()=>store.set('setlist',sl.list);
const slKeyName=x=>`${pretty((x.m==='minor'?MIN_KEYS:MAJ_KEYS)[x.k])}${x.m==='minor'?'m':''}`;
function slRender(){const tot=sl.list.reduce((a,x)=>a+(+x.min||0),0);$('#slTotal').textContent=`${sl.list.length} song${sl.list.length===1?'':'s'}${tot?` · about ${Math.round(tot)} min`:''}`;
 $('#slList').innerHTML=sl.list.length?sl.list.map((x,i)=>`<div class="slrow${i===sl.cur?' cur':''}${x.done?' done':''}"><span class="num">${i+1}</span><span class="tt" data-cur="${i}" title="Make this the current song">${esc(x.t)}</span><span class="mono">${slKeyName(x)}</span><span class="mono">${x.b} BPM</span><span class="mono muted mins">${x.min?x.min+' min':''}</span><span class="nt muted">${esc(x.n||'')}</span><span class="acts"><button class="btn sm playd${x.done?' on':''}" data-act="done" data-i="${i}" title="Mark as played" aria-pressed="${!!x.done}">✓</button><button class="btn sm" data-act="click" data-i="${i}">▶ Click</button><button class="btn sm" data-act="drone" data-i="${i}">Drone</button><button class="btn sm" data-act="up" data-i="${i}" aria-label="Move up">↑</button><button class="btn sm" data-act="dn" data-i="${i}" aria-label="Move down">↓</button><button class="btn sm" data-act="edit" data-i="${i}">Edit</button><button class="btn sm" data-act="del" data-i="${i}" aria-label="Delete">✕</button></span></div>`).join(''):'<p class="muted">No songs yet. Add your first one below.</p>';}
function slStopAll(){if(sl.clock){sl.clock.stop();}if(drn.on)drStop();}
function slClick(x){slStopAll();A.init();const beat=60/Math.max(30,Math.min(260,+x.b||100));sl.clock=new Clock(()=>beat,(s,t)=>metroClick(t,s%4===0?2:1));sl.clock.start();toast(`Click at ${x.b} BPM`);}
function slDrone(x){slStopAll();$('#drKey').value=x.k;$('#drType').value=x.m==='minor'?'minor':'fifth';drStart();toast(`Drone in ${slKeyName(x)}`);}
$('#slList').addEventListener('click',e=>{const c=e.target.closest('[data-cur]');if(c){sl.cur=+c.dataset.cur;slRender();return;}const b=e.target.closest('[data-act]');if(!b)return;const i=+b.dataset.i,a=b.dataset.act,L=sl.list,x=L[i];
 if(a==='done')x.done=!x.done;
 else if(a==='click'){sl.cur=i;slClick(x);}else if(a==='drone'){sl.cur=i;slDrone(x);}else if(a==='up'&&i>0)[L[i-1],L[i]]=[L[i],L[i-1]];else if(a==='dn'&&i<L.length-1)[L[i+1],L[i]]=[L[i],L[i+1]];
 else if(a==='del'){L.splice(i,1);if(sl.cur>=L.length)sl.cur=Math.max(0,L.length-1);}
 else if(a==='edit'){sl.edit=i;$('#slT').value=x.t;$('#slK').value=x.k;$('#slM').value=x.m;$('#slB').value=x.b;$('#slMin').value=x.min||'';$('#slN').value=x.n||'';$('#slAdd').textContent='Save changes';$('#slCancel').hidden=false;$('#slFormLab').textContent=`Editing “${x.t}”`;$('#slT').focus();}
 slSave();slRender();});
function slResetForm(){sl.edit=null;$('#slT').value='';$('#slN').value='';$('#slAdd').textContent='Add song';$('#slCancel').hidden=true;$('#slFormLab').textContent='Add a song';}
$('#slAdd').onclick=()=>{const t=$('#slT').value.trim();if(!t){toast('Give the song a title');return;}const x={id:Date.now(),t,k:+$('#slK').value,m:$('#slM').value,b:Math.max(30,Math.min(260,Math.round(+$('#slB').value)||100)),min:Math.max(0,+$('#slMin').value||0),n:$('#slN').value.trim()};
 if(sl.edit!=null){x.id=sl.list[sl.edit].id;sl.list[sl.edit]=x;}else sl.list.push(x);slSave();slResetForm();slRender();};
$('#slCancel').onclick=slResetForm;
$('#slNext').onclick=()=>{if(!sl.list.length)return;sl.list[sl.cur].done=true;slSave();sl.cur=Math.min(sl.list.length-1,sl.cur+1);slStopAll();slRender();toast(`Next: ${sl.list[sl.cur].t}`);};
$('#slStop').onclick=slStopAll;
const slText=()=>sl.list.map((x,i)=>`${i+1}. ${x.t} (${slKeyName(x).replace(/♭/g,'b').replace(/♯/g,'#')}, ${x.b} BPM${x.min?`, ${x.min} min`:''})${x.n?` - ${x.n}`:''}`).join('\n');
$('#slCopy').onclick=()=>{if(!sl.list.length){toast('The setlist is empty');return;}copyTxt(slText(),'Copied the setlist');};
$('#slSave').onclick=()=>{if(!sl.list.length){toast('The setlist is empty');return;}saveFile('Setlist.txt',slText()+'\n');};
function slTimeShow(){if(!sl.t0){$('#slTime').textContent='';return;}const s=Math.floor((Date.now()-sl.t0)/1000),plan=Math.round(sl.list.reduce((a,x)=>a+(+x.min||0),0)*60),f=v=>`${Math.floor(v/60)}:${String(v%60).padStart(2,'0')}`;
 const left=sl.list.filter(x=>!x.done).reduce((a,x)=>a+(+x.min||0),0)*60;$('#slTime').innerHTML=`${f(s)}${plan?` / ${f(plan)} planned · ${Math.abs(s+left-plan)<30?'<span style="color:var(--good)">on schedule</span>':s+left>plan?`<span style="color:var(--danger)">${f(Math.round(s+left-plan))} over</span>`:`<span style="color:var(--good)">${f(Math.round(plan-s-left))} spare</span>`}`:''}`;}
$('#slTimer').onclick=()=>{if(sl.t0){if(!sl.armed){sl.armed=true;$('#slTimer').textContent='Click again to end the set';setTimeout(()=>{sl.armed=false;if(sl.t0)$('#slTimer').textContent='■ End set';},3000);return;}sl.armed=false;clearInterval(sl.tick);sl.t0=0;$('#slTimer').textContent='▶ Start set timer';$('#slTimer').classList.remove('on');slTimeShow();return;}
 sl.list.forEach(x=>{x.done=false;});slSave();sl.cur=0;slRender();sl.t0=Date.now();sl.tick=setInterval(slTimeShow,1000);$('#slTimer').textContent='■ End set';$('#slTimer').classList.add('on');slTimeShow();};
slRender();
hooks.setlist={show:slRender};

