// Produced by Jack Orville Rose Jr
/* ================= 18 CHORD-TO-SCALE SOLOING HELPER ================= */
const MODE_IDS=['ionian','dorian','phrygian','lydian','mixolydian','aeolian','locrian'];
const MODE_NM=['Ionian (major)','Dorian','Phrygian','Lydian','Mixolydian','Aeolian (minor)','Locrian'];
fillKeys('#soKey',0);$('#soInst').value='synth';
const so={cards:[],sel:0,dia:[],hold:null};
const soKb=kbFor($('#soKb'),48,84,()=>$('#soInst').value,'solo');
function soCalc(){
 const pc=+$('#soKey').value,mode=$('#soMode').value;so.dia=diatonic(pc,mode,3);let degs=parseRoman($('#soProg').value);if(!degs.length)degs=[0];
 if(so.hold!=null&&so.hold>=degs.length){so.hold=null;$('#soHold').classList.remove('on');$('#soHold').textContent='Hold this chord';}
 so.cards=degs.map(d=>{const ch=so.dia[d],dim=ch.rn.includes('°'),lower=ch.rn[0]!==ch.rn[0].toUpperCase();const mi=mode==='major'?d:(d+5)%7;const root=ch.names[0];const msc=SCALES[MODE_IDS[mi]];const pid=dim?null:lower?'npent':'mpent';
  return{ch,root,mode:MODE_NM[mi],semis:msc.notes.map(n=>n[1]),mnotes:msc.notes.map(([dd,s])=>spellDeg(root,dd,s)),pid};});
 const kn=(mode==='major'?MAJ_KEYS:MIN_KEYS)[pc];const pn=id=>SCALES[id].notes.map(([d,s])=>pretty(spellDeg(kn,d,s))).join(' ');
 $('#soSafe').innerHTML=mode==='major'?`<b>Safe over the whole progression:</b> ${pretty(kn)} major pentatonic (${pn('mpent')}), the same notes as ${pretty(MIN_KEYS[mod12(pc+9)])} minor pentatonic.`:`<b>Safe over the whole progression:</b> ${pretty(kn)} minor pentatonic (${pn('npent')}).`;
 $('#soCards').innerHTML=so.cards.map((c,i)=>`<div class="scard" data-i="${i}"><h4>${c.ch.sym}<span>${c.ch.rn}</span></h4><p>Chord tones: <b>${c.ch.names.map(pretty).join(' ')}</b></p><p>Scale: <b>${pretty(c.root)} ${c.mode}</b><br>${c.mnotes.map(pretty).join(' ')}</p><p>${c.pid?`Pentatonic: <b>${pretty(c.root)} ${c.pid==='mpent'?'major':'minor'} pentatonic</b>`:'Pentatonic: none; lean on the chord tones'}</p></div>`).join('');
 soSelect(Math.min(so.sel,so.cards.length-1));}
function soSelect(i){so.sel=i;const c=so.cards[i];if(!c)return;document.querySelectorAll('#soCards .scard').forEach((x,k)=>x.classList.toggle('on',k===i));
 const rp=pcOf(c.root),pcs=c.semis.map(s=>mod12(rp+s)),ct=c.ch.midis.map(mod12),map={};c.semis.forEach((s,k)=>{map[mod12(rp+s)]=pretty(c.mnotes[k]);});
 const hl=[],rt=[];for(let m=48;m<=84;m++){if(ct.includes(mod12(m)))rt.push(m);else if(pcs.includes(mod12(m)))hl.push(m);}soKb.highlight(hl,rt);
 const cr=mod12(c.ch.midis[0]),civ=c.ch.midis.map(m=>mod12(m-cr)),maj3=civ.includes(4),DG={0:'R',1:'♭9',2:'9',3:maj3?'♯9':'♭3',4:'3',5:maj3?'11':'11',6:civ.includes(6)?'♭5':'♯11',7:'5',8:civ.includes(8)?'♯5':'♭13',9:'13',10:'♭7',11:'7'};
 const avoid=iv=>!civ.includes(iv)&&(iv===1||(iv===5&&maj3)||(iv===8&&civ.includes(7)&&!civ.includes(8)));
 for(let m=48;m<=84;m++)soKb.keys[m].classList.toggle('avoid',$('#soLab').value==='deg'&&pcs.includes(mod12(m))&&avoid(mod12(m-cr)));
 soKb.setLabels(m=>!pcs.includes(mod12(m))&&!ct.includes(mod12(m))?'':$('#soLab').value==='deg'?DG[mod12(m-cr)]:map[mod12(m)]||'');}
$('#soLab').onchange=()=>soSelect(so.sel);
$('#soHold').onclick=()=>{so.hold=so.hold==null?so.sel:null;$('#soHold').classList.toggle('on',so.hold!=null);$('#soHold').textContent=so.hold!=null?'Release chord':'Hold this chord';};
$('#soCards').addEventListener('click',e=>{const c=e.target.closest('.scard');if(!c)return;soSelect(+c.dataset.i);if(so.hold!=null)so.hold=+c.dataset.i;A.init();const ch=so.cards[+c.dataset.i].ch;playChord(ch.midis,A.ctx.currentTime,{dur:1.2,style:'strum'});});
['#soKey','#soMode'].forEach(id=>$(id).addEventListener('change',soCalc));$('#soProg').addEventListener('input',soCalc);
$('#soFromCP').onclick=()=>{if(!cs.prog.length){toast('The Chord Player progression is empty');return;}$('#soKey').value=$('#cKey').value;$('#soMode').value=$('#cMode').value;$('#soProg').value=cs.prog.map(d=>RN[d]).join(' ');soCalc();};
const soStep=()=>60/Math.max(40,Math.min(200,+$('#soBpm').value||85))/4;
const soClock=new Clock(()=>soStep(),(s,t)=>{const per4=+$('#soPer').value*4,n=so.cards.length;if(!n)return;const c=so.cards[so.hold!=null&&so.hold<n?so.hold:Math.floor(s/per4)%n];
 if(s%per4===0)c.ch.midis.forEach(m=>voice(m,{inst:'pad',when:t,dur:per4*soStep()*.98,vel:.32}));
 if(s%8===0)voice(c.ch.midis[0]-12,{inst:'pluck',when:t,dur:soStep()*6,vel:.7});
 if($('#soDrums').checked)playDrumCol(s%16,t);});
soClock.onVisual=s=>{const per4=+$('#soPer').value*4;if(s%per4===0&&so.cards.length&&so.hold==null)soSelect(Math.floor(s/per4)%so.cards.length);};
const soToggle=bindPlay(soClock,$('#soPlay'),'▶ Play backing');
soCalc();
hooks.solo={toggle:soToggle,hide:relKeys};

