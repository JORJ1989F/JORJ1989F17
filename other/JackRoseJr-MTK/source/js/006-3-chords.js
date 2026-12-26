// Produced by Jack Orville Rose Jr
/* ================= 3 CHORDS ================= */
function quality(iv){
 const[,t,f,s]=iv;const base=t===4&&f===7?'maj':t===3&&f===7?'min':t===3&&f===6?'dim':t===4&&f===8?'aug':'maj';
 let sym={maj:'',min:'m',dim:'°',aug:'+'}[base],suf={maj:'',min:'',dim:'°',aug:'+'}[base];
 if(s!=null){const k=base+s;const map={maj11:['maj7','maj7'],maj10:['7','7'],min10:['m7','7'],min11:['m(maj7)','(maj7)'],dim10:['ø7','ø7'],dim9:['°7','°7'],aug10:['+7','+7'],aug11:['+maj7','+maj7']};if(map[k])[sym,suf]=map[k];}
 return{base,sym,suf};
}
function diatonic(pc,mode,size){
 const semis=mode==='major'?MAJOR:NATMIN;const names=spellScale((mode==='major'?MAJ_KEYS:MIN_KEYS)[pc],semis);
 return[0,1,2,3,4,5,6].map(d=>{const idx=[d,d+2,d+4,d+6].slice(0,size);const midis=idx.map(k=>48+pc+semis[k%7]+12*Math.floor(k/7));const q=quality(midis.map(m=>m-midis[0]));
  const R=['I','II','III','IV','V','VI','VII'][d];return{midis,names:idx.map(k=>names[k%7]),rn:(q.base==='min'||q.base==='dim'?R.toLowerCase():R)+q.suf,sym:pretty(names[d])+q.sym};});
}
const PLAY_STYLES={};
{const D=(id,name,len,ev,o={})=>{PLAY_STYLES[id]=Object.assign({name,len,ev},o);};
 D('strumdu','Down-up strum (8ths)',1,[[0,.5,'all',.55,.025],[.5,.5,'all',.42,-.02]]);D('slowstrum','Slow strum',999,[[0,999,'all',.55,.09]]);D('upstrum','Upward strum',999,[[0,999,'all',.55,-.035]]);
 D('arpdown','Arpeggio down',0,[],{arp:'down',step:.5});D('arpupdown','Arpeggio up and down',0,[],{arp:'updown',step:.5});D('arp16','Fast arpeggio (16ths)',0,[],{arp:'up',step:.25});
 D('arptrip','Triplet arpeggio',0,[],{arp:'up',step:1/3});D('arprand','Random arpeggio',0,[],{arp:'rand',step:.5});D('alberti','Alberti bass',0,[],{arp:'alberti',step:.5});
 D('waltz','Waltz (oom-pah-pah)',3,[[0,1,'b',.7],[1,1,'up',.45],[2,1,'up',.45]],{nobass:1});D('stride','Stride piano',4,[[0,1,'b',.7],[1,1,'all',.5],[2,1,'b5',.7],[3,1,'all',.5]],{nobass:1});
 D('pulse8','Pulsing 8ths',.5,[[0,.45,'all',.45]]);D('pulse4','Pulsing quarters',1,[[0,.9,'all',.5]]);D('charleston','Charleston',4,[[0,1,'all',.55],[1.5,1,'all',.5]]);
 D('bossa','Bossa nova comp',4,[[0,1.5,'b',.7],[1.5,.5,'b5',.6],[2,1.5,'b5',.7],[3.5,.5,'b',.6],[0,.5,'up',.45],[1.5,.5,'up',.45],[2.5,.5,'up',.45],[3,.5,'up',.4]],{nobass:1});
 D('reggae','Reggae skank (off-beats)',1,[[.5,.25,'up',.5]]);D('ska','Ska upstrokes',1,[[.5,.15,'all',.5,-.01]]);
 D('funk','Funk stabs',4,[[0,.2,'up',.5],[.75,.2,'up',.45],[1.5,.2,'up',.5],[2.25,.2,'up',.45],[2.75,.2,'up',.45],[3.5,.2,'up',.5]]);
 D('gospel','Gospel (octave bass and chords)',2,[[0,2,'b8',.7],[0,1,'all',.5],[1,1,'all',.45]],{nobass:1});D('harp','Harp roll',999,[[0,999,'all+',.5,.06]]);
 D('travis','Travis picking',2,[[0,.5,'b',.65],[.5,.5,'top',.45],[1,.5,'b5',.6],[1.5,.5,1,.45]],{nobass:1});D('pima','Fingerpicking (p-i-m-a)',2,[[0,.5,'b',.65],[.5,.5,0,.45],[1,.5,1,.45],[1.5,.5,2,.45]],{nobass:1});
 D('ballad','Ballad (bass, then rolled chord)',4,[[0,4,'b',.7],[.5,3.5,'all',.45,.04]],{nobass:1});D('tremolo','Tremolo chords',.25,[[0,.22,'all',.32]]);
 D('montuno','Piano montuno',4,[[0,.5,'top',.5],[.5,.5,'up',.45],[1.5,.5,'top',.5],[2,.5,'up',.45],[3,.5,'top',.5],[3.5,.5,'up',.45]]);
 D('power','Rock power chords (8ths)',.5,[[0,.45,'p5',.55]]);D('octaves','Two-hand octaves',2,[[0,2,'b8',.7],[0,2,'all',.5],[1,1,'all+',.4]],{nobass:1});
 D('habanera','Habanera rhythm',2,[[0,.75,'all',.5],[.75,.25,'all',.4],[1,.5,'all',.45],[1.5,.5,'all',.45]]);D('swing','Swung comping',1,[[0,.66,'all',.5],[.66,.34,'all',.35]]);
 D('pedal','Pulsing bass + arpeggio',.5,[[0,.45,'b',.55]],{nobass:1,arp:'up',step:.5});D('clave','Clave stabs (3-2)',4,[[0,.4,'all',.5],[.75,.4,'all',.5],[1.5,.4,'all',.5],[2.5,.4,'all',.5],[3,.4,'all',.5]]);
 D('tresillo','Tresillo (3-3-2)',2,[[0,.7,'all',.5],[.75,.7,'all',.5],[1.5,.5,'all',.5]]);}
const playStyleOpts=()=>Object.entries(PLAY_STYLES).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
function playStyled(S,midis,t,dur,inst,beat,bass){const ms=[...midis].sort((a,b)=>a-b),n=ms.length,bm=(bass??ms[0])-12,end=t+dur-.01;
 if(!S.nobass)voice(bm,{inst,when:t,dur,vel:.75});
 const pick=sel=>sel==='all'?ms:sel==='up'?(n>1?ms.slice(1):ms):sel==='b'?[bm]:sel==='b5'?[bm+7]:sel==='b8'?[bm,bm+12]:sel==='top'?[ms[n-1]]:sel==='p5'?[ms[0],ms[0]+7]:sel==='all+'?[...ms,ms[0]+12]:typeof sel==='number'?[ms[sel%n]+12*Math.floor(sel/n)]:ms;
 if(S.ev.length){const L=S.len;for(let rep=0;rep*L*beat<dur-.01&&rep<400;rep++)for(const[at,len,sel,vel=.55,sp=0]of S.ev){const tt=t+(rep*L+at)*beat;if(tt>=end)continue;const d=Math.max(.05,Math.min(len*beat,end-tt));let ns=pick(sel);if(sp<0)ns=[...ns].reverse();ns.forEach((m,i)=>voice(m,{inst,when:tt+i*Math.abs(sp),dur:Math.max(.05,d-i*Math.abs(sp)),vel}));}}
 if(S.arp){const ext=[...ms,ms[0]+12],seq=S.arp==='down'?[...ext].reverse():S.arp==='updown'?[...ext,...ext.slice(1,-1).reverse()]:S.arp==='alberti'?[ms[0],ms[n-1],ms[Math.min(1,n-1)],ms[n-1]]:ext,st=S.step*beat;
  for(let k=0;k*st<dur-.01&&k<800;k++)voice(S.arp==='rand'?ext[Math.floor(Math.random()*ext.length)]:seq[k%seq.length],{inst,when:t+k*st,dur:st*1.6,vel:.55});}}
function playChord(midis,t,{style='block',dur=1,inst='piano',beat=.5,bass=null}={}){
 if(PLAY_STYLES[style])return playStyled(PLAY_STYLES[style],midis,t,dur,inst,beat,bass);
 voice((bass??midis[0])-12,{inst,when:t,dur,vel:.75});
 if(style==='block')midis.forEach(m=>voice(m,{inst,when:t,dur,vel:.55}));
 else if(style==='strum')midis.forEach((m,i)=>voice(m,{inst,when:t+i*.035,dur:Math.max(.1,dur-i*.035),vel:.55}));
 else{const seq=[...midis,midis[0]+12];const step=beat/2;for(let k=0;k*step<dur-.01;k++)voice(seq[k%seq.length],{inst,when:t+k*step,dur:step*1.6,vel:.6});}
}
function vlead(prev,midis){if(!prev)return midis;const n=midis.length,pc=prev.reduce((a,b)=>a+b,0)/prev.length;let best=midis,bs=1e9;
 for(let inv=0;inv<n;inv++){const base=midis.map((m,i)=>i<inv?m+12:m).sort((a,b)=>a-b);for(const sh of[-12,0,12]){const c=base.map(m=>m+sh);if(c[0]<50||c[n-1]>80)continue;
  const sc=c.reduce((a,m)=>a+Math.min(...prev.map(p=>Math.abs(p-m))),0)+Math.abs(c.reduce((a,b)=>a+b,0)/n-pc)*.3;if(sc<bs){bs=sc;best=c;}}}return best;}
const C_PRESETS=[['Pop: I–V–vi–IV',[0,4,5,3]],['50s: I–vi–IV–V',[0,5,3,4]],['Jazz: ii–V–I',[1,4,0,0]],['Sad pop: vi–IV–I–V',[5,3,0,4]],['Canon: I–V–vi–iii–IV–I–IV–V',[0,4,5,2,3,0,3,4]],['12-bar blues',[0,0,0,0,3,3,0,0,4,3,0,4]],['Andalusian (minor): i–VII–VI–V',[0,6,5,4],'minor'],['Epic (minor): i–VI–III–VII',[0,5,2,6],'minor']];
[['Royal road: IV–V–iii–vi',[3,4,2,5]],['Turnaround: I–vi–ii–V',[0,5,1,4]],['Rock: I–IV–V–IV',[0,3,4,3]],['Three-chord: I–IV–V–V',[0,3,4,4]],['I–V–IV–V',[0,4,3,4]],['I–IV–vi–V',[0,3,5,4]],
 ['I–iii–IV–V',[0,2,3,4]],['I–ii–IV–V',[0,1,3,4]],['I–vi–iii–IV',[0,5,2,3]],['Hymn: I–IV–I–V',[0,3,0,4]],['Pop, 8 bars: I–V–vi–IV–I–V–IV–V',[0,4,5,3,0,4,3,4]],['IV–I–V–vi',[3,0,4,5]],
 ['Cadence: IV–V–I–I',[3,4,0,0]],['Jazz turnaround: ii–V–I–vi',[1,4,0,5]],['Circle: iii–vi–ii–V–I',[2,5,1,4,0]],['Full circle of fifths: I–IV–vii°–iii–vi–ii–V–I',[0,3,6,2,5,1,4,0]],
 ['Descending: I–V–vi–iii',[0,4,5,2]],['Stepwise up: I–ii–iii–IV',[0,1,2,3]],['Stepwise down: I–vii°–vi–V',[0,6,5,4]],['Plagal: I–IV–I–IV',[0,3,0,3]],['Deceptive: I–IV–V–vi',[0,3,4,5]],
 ['Pop-punk (2 bars each): I–V–vi–IV',[0,0,4,4,5,5,3,3]],['Country: I–I–IV–I–V–V–I–I',[0,0,3,0,4,4,0,0]],['Folk: I–IV–I–V–I',[0,3,0,4,0]],['Gospel: I–IV–I–vi–ii–V–I',[0,3,0,5,1,4,0]],
 ['Soul climb: ii–iii–IV–IV',[1,2,3,3]],['Uplifting: IV–V–vi–vi',[3,4,5,5]],['Anthem: vi–V–IV–V',[5,4,3,4]],['Bittersweet: I–iii–vi–IV',[0,2,5,3]],['Two-chord vamp: I–IV',[0,3]],['Two-chord vamp: I–V',[0,4]],
 ['Dorian vamp: ii–V',[1,4]],['Two-chord vamp: vi–IV',[5,3]],['Mixolydian vamp: V–IV',[4,3]],['Phrygian vamp: iii–IV',[2,3]],['Lydian vamp: IV–V',[3,4]],['Three-chord: I–V–vi–vi',[0,4,5,5]],
 ['Climbing: I–ii–iii–IV–V',[0,1,2,3,4]],['Descending: vi–V–IV–iii',[5,4,3,2]],['Hymn cadence: I–IV–V–I',[0,3,4,0]],['Classical: I–ii–V–I',[0,1,4,0]],['Classical: I–IV–ii–V–I',[0,3,1,4,0]],
 ['Classical: I–vi–IV–ii–V–I',[0,5,3,1,4,0]],['Quick-change 12-bar blues',[0,3,0,0,3,3,0,0,4,3,0,4]],['Blues with ii–V turnaround',[0,3,0,0,3,3,0,5,1,4,0,4]],['8-bar blues',[0,4,3,3,0,4,0,4]],
 ['16-bar blues',[0,0,0,0,0,0,0,0,3,3,0,0,4,3,0,4]],['Doo-wop, 8 bars: I–vi–IV–V twice',[0,5,3,4,0,5,3,4]],['Sensitive: vi–IV–I–V–vi–IV–V–V',[5,3,0,4,5,3,4,4]],['Chorus lift: IV–V–iii–vi–ii–V–I–I',[3,4,2,5,1,4,0,0]],
 ['Minor: i–iv–v–i',[0,3,4,0],'minor'],['Minor: i–VI–VII–VII',[0,5,6,6],'minor'],['Minor: i–VII–VI–VII',[0,6,5,6],'minor'],['Minor: i–iv–VII–III',[0,3,6,2],'minor'],['Minor: i–III–VII–VI',[0,2,6,5],'minor'],
 ['Minor: i–v–VI–iv',[0,4,5,3],'minor'],['Minor: i–VI–iv–v',[0,5,3,4],'minor'],['Minor: i–iv–i–v',[0,3,0,4],'minor'],['Aeolian vamp: i–VII',[0,6],'minor'],['Minor vamp: i–VI',[0,5],'minor'],
 ['Minor vamp: i–iv',[0,3],'minor'],['Rising: VI–VII–i–i',[5,6,0,0],'minor'],['Minor circle: iv–VII–III–VI',[3,6,2,5],'minor'],['Full minor circle: i–iv–VII–III–VI–ii°–v–i',[0,3,6,2,5,1,4,0],'minor'],
 ['Minor 12-bar blues',[0,0,0,0,3,3,0,0,4,3,0,4],'minor'],['Minor: i–III–iv–VI',[0,2,3,5],'minor'],['Minor: i–VII–iv–i',[0,6,3,0],'minor'],['Minor: VI–iv–i–v',[5,3,0,4],'minor'],
 ['Minor: i–VI–III–iv',[0,5,2,3],'minor'],['Dark pop: i–VI–VII–i',[0,5,6,0],'minor'],['Minor 8-bar: i–i–iv–iv–i–i–v–i',[0,0,3,3,0,0,4,0],'minor'],['Minor cadence: i–ii°–v–i',[0,1,4,0],'minor'],
 ['Long fall: i–VII–VI–v–iv',[0,6,5,4,3],'minor'],['Minor: i–III–VII–iv',[0,2,6,3],'minor'],['Minor: i–iv–III–VI',[0,3,2,5],'minor'],['Minor ii–v–i',[1,4,0,0],'minor']].forEach(p=>{if(!C_PRESETS.some(q=>q[0]===p[0]))C_PRESETS.push(p);});
const cs={prog:store.get('prog',[0,4,5,3]),dia:[],ending:false,lastV:null,vo:{}};
if(!Array.isArray(cs.prog))cs.prog=[0,4,5,3];
$('#cStyle').insertAdjacentHTML('beforeend',playStyleOpts());
$('#cPreset').innerHTML='<option value="">Load a progression…</option>'+C_PRESETS.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('');
const cKb=makeKeyboard($('#cKb'),48,84,kbVoices(()=>$('#cInst').value));
function cShow(ch,vm){vm=vm||ch.midis;const rp=mod12(ch.midis[0]);cKb.highlight(vm,vm.filter(m=>mod12(m)===rp));const map={};ch.midis.forEach((m,i)=>map[mod12(m)]=pretty(ch.names[i]));cKb.setLabels(m=>vm.includes(m)?map[mod12(m)]:(mod12(m)===0?'C'+(m/12-1):''));$('#cNotes').textContent=`${ch.sym} (${ch.rn}) — notes: ${ch.names.map(pretty).join(' · ')}`;}
function cRender(){
 cs.dia=diatonic(+$('#cKey').value,$('#cMode').value,+$('#cType').value);
 $('#cChords').innerHTML=cs.dia.map((c,i)=>`<button class="chordbtn" data-i="${i}"><span class="rn">${c.rn}</span><span class="sy">${c.sym}</span></button>`).join('');
 cProgRender();
}
function cProgRender(){$('#cProg').innerHTML=cs.prog.length?cs.prog.map((d,i)=>`<div class="chip" data-i="${i}"><b>${cs.dia[d].rn}</b><span>${cs.dia[d].sym}</span></div>`).join(''):'<span class="muted">Empty — click chords above or load a progression.</span>';store.set('prog',cs.prog);}
$('#cChords').addEventListener('click',e=>{const b=e.target.closest('.chordbtn');if(!b)return;const ch=cs.dia[+b.dataset.i];A.init();playChord(ch.midis,A.ctx.currentTime,{inst:$('#cInst').value,dur:1.4,style:$('#cStyle').value==='arp'?'strum':$('#cStyle').value});cShow(ch);
 document.querySelectorAll('.chordbtn').forEach(x=>x.classList.toggle('on',x===b));setTimeout(()=>b.classList.remove('on'),400);
 if($('#cAdd').checked&&cs.prog.length<32){cs.prog.push(+b.dataset.i);cProgRender();}});
$('#cProg').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const ch=cs.dia[cs.prog[+c.dataset.i]];A.init();playChord(ch.midis,A.ctx.currentTime,{inst:$('#cInst').value,dur:1.2});cShow(ch);});
['#cKey','#cMode','#cType'].forEach(id=>$(id).addEventListener('change',cRender));
$('#cPreset').onchange=e=>{const p=C_PRESETS[+e.target.value];if(!p)return;cs.prog=[...p[1]];$('#cMode').value=p[2]||'major';cRender();e.target.value='';};
$('#cUndo').onclick=()=>{cs.prog.pop();cProgRender();};
$('#cClear').onclick=()=>{cClock.stop();cs.prog=[];cProgRender();};
const cBeat=()=>60/Math.max(40,Math.min(200,+$('#cBpm').value||90));
const cClock=new Clock(()=>cBeat(),(s,t)=>{
 const per=+$('#cBeats').value;if(s%per)return;const idx=s/per;const len=cs.prog.length;
 if(!len||(!$('#cLoop').checked&&idx>=len)){if(!cs.ending){cs.ending=true;setTimeout(()=>cClock.stop(),Math.max(0,(t-A.ctx.currentTime)*1000)+30);}return;}
 const ch=cs.dia[cs.prog[idx%len]];const vm=$('#cSmooth').checked?vlead(cs.lastV,ch.midis):ch.midis;cs.lastV=vm;cs.vo[idx%len]=vm;playChord(vm,t,{style:$('#cStyle').value,dur:per*cBeat()*.96,inst:$('#cInst').value,beat:cBeat(),bass:ch.midis[0]});
});
cClock.onVisual=s=>{const per=+$('#cBeats').value;if(s%per||!cs.prog.length)return;const idx=(s/per)%cs.prog.length;if(!$('#cLoop').checked&&s/per>=cs.prog.length)return;document.querySelectorAll('#cProg .chip').forEach((c,i)=>c.classList.toggle('on',i===idx));cShow(cs.dia[cs.prog[idx]],cs.vo[idx]);};
cClock.onStop=()=>document.querySelectorAll('#cProg .chip').forEach(c=>c.classList.remove('on'));
const cToggle0=bindPlay(cClock,$('#cPlay'),'▶ Play');
const cStartOrig=cClock.start.bind(cClock);cClock.start=()=>{cs.ending=false;cs.lastV=null;cs.vo={};cStartOrig();};
function cSavedRender(){const S=store.get('cSaved',{})||{};$('#cSaved').innerHTML='<option value="">Saved progressions…</option>'+Object.keys(S).sort().map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');}
$('#cSave').onclick=()=>{const n=$('#cName').value.trim();if(!n){toast('Type a name first');$('#cName').focus();return;}if(!cs.prog.length){toast('The progression is empty');return;}
 const S=store.get('cSaved',{})||{};S[n]={prog:[...cs.prog],key:+$('#cKey').value,mode:$('#cMode').value,type:$('#cType').value,bpm:+$('#cBpm').value};store.set('cSaved',S);cSavedRender();$('#cSaved').value=n;toast(`Saved “${n}”`);};
$('#cSaved').onchange=e=>{const S=store.get('cSaved',{})||{},p=S[e.target.value];if(!p)return;cs.prog=[...p.prog];$('#cKey').value=p.key;$('#cMode').value=p.mode;$('#cType').value=p.type||'3';if(p.bpm)$('#cBpm').value=p.bpm;$('#cName').value=e.target.value;cRender();};
$('#cDel').onclick=()=>{const n=$('#cSaved').value;if(!n){toast('Choose a saved progression to delete');return;}const S=store.get('cSaved',{})||{};delete S[n];store.set('cSaved',S);cSavedRender();toast(`Deleted “${n}”`);};
cSavedRender();
cRender();cShow(cs.dia[0]);
hooks.chords={toggle:cToggle0};

