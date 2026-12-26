// Produced by Jack Orville Rose Jr
/* ================= 1 DRUM MACHINE ================= */
const DM_ROWS=[['kick','Kick'],['snare','Snare'],['clap','Clap'],['hat','Closed hat'],['ohat','Open hat'],['tom','Tom']];
const DM_PRESETS={
 'Rock':{kick:'x.......x.x.....',snare:'....x.......x...',hat:'x.x.x.x.x.x.x.x.'},
 'Hip-hop':{kick:'x......x..x.....',snare:'....x.......x...',hat:'x.x.x.xxx.x.x.x.',ohat:'..............x.'},
 'House':{kick:'x...x...x...x...',clap:'....x.......x...',hat:'x...x...x...x...',ohat:'..x...x...x...x.'},
 'Funk':{kick:'x..x..x...x..x..',snare:'....x..x.x..x...',hat:'xxxxxxxxxxxxxxxx',tom:'..............xx'},
 'Reggaeton':{kick:'x...x...x...x...',snare:'...x..x....x..x.',hat:'x.x.x.x.x.x.x.x.'},
 'Half-time':{kick:'x.........x.....',snare:'........x.......',hat:'x.x.x.x.x.x.x.x.',ohat:'......x.........'}
};
const DM_BPM={Rock:100,'Hip-hop':90,House:124,Funk:104,Reggaeton:95,'Half-time':140};
[["Pop",100,"x.....x.x.......","....x.......x...","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["Disco",118,"x...x...x...x...","....x.......x...","","x.x.x.x.x.x.x.x.","..x...x...x...x.",""],
 ["Philly disco",116,"x...x...x...x...","....x.......x...","","x.xxx.xxx.xxx.xx","..x...x...x...x.",""],
 ["Nu-disco",120,"x...x...x...x...","","....x.......x...","x.xxx.xxx.xxx.xx","..x...x...x...x.",""],
 ["Techno",130,"x...x...x...x...","","....x.......x...","xxxxxxxxxxxxxxxx","..x...x...x...x.",""],
 ["Minimal techno",126,"x...x...x...x...",".......x........","","..x...x...x...x.","","...x.......x..x."],
 ["Trance",138,"x...x...x...x...","","....x.......x...","xxxxxxxxxxxxxxxx","..x...x...x...x.",""],
 ["Deep house",122,"x...x...x...x...","","....x.......x...","x.x.x.x.x.x.x.x.","..x...x...x...x.","...x.......x...."],
 ["Acid house",124,"x...x...x...x...","","....x.......x...","xxxxxxxxxxxxxxxx","",""],
 ["Chicago house",122,"x...x...x...x...","","....x.......x...","","..x...x...x...x.",""],
 ["Garage house",124,"x...x...x...x...","","....x.......x...","x..xx..xx..xx..x","..x...x...x...x.",""],
 ["UK garage (2-step)",132,"x......x...x....","....x.......x...","","..x...x...x...x.","",""],
 ["Speed garage",134,"x...x...x...x...","....x.......x...","","x.xxx.xxx.xxx.xx","..x...x...x...x.",""],
 ["Trap",140,"x......x..x.....","........x.......","........x.......","x.x.x.xxx.x.xxxx","",""],
 ["Trap (rolling hats)",142,"x.........x..x..","........x.......","","xxxx.x.xxxxx.x.x","..............x.",""],
 ["Boom bap",90,"x......x.x......","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Lo-fi hip-hop",80,"x.....x...x..x..","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Laid-back hip-hop",86,"x.....x..x......","....x.......x...","","x.x.x.x.x.x.x.x.","..........x.....",""],
 ["G-funk",94,"x......xx.x.....","....x.......x...","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["New jack swing",104,"x..x..x...x..x..","....x.......x...","","x.xxx.xxx.xxx.xx","",""],
 ["UK drill",142,"x......x.x......","......x......x..","","x..x..x.x..x..x.","",""],
 ["Grime",140,"x.........x.....","........x.......","","x.x.x.x.x.x.x.x.","","....x.......x..."],
 ["Dubstep",140,"x.........x.....","........x.......","","x.x.x.x.x.x.x.x.","......x.......x.",""],
 ["Drum and bass",172,"x.........x.....","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Jungle",165,"x.........x.....","....x..x.x..x.x.","","x.xxx.x.x.xxx.x.","",""],
 ["Half-time drum and bass",170,"x.........x.....","........x.......","","x.x.x.x.x.x.x.x.","..............x.",""],
 ["Breakbeat",130,"x.x.......xx....","....x..x.x..x..x","","x.x.x.x.x.x.x.x.","",""],
 ["Big beat",120,"x.....x...x.....","....x.......x...","","x.x.x.x.x.x.x.x.","..............x.",""],
 ["Electro",128,"x.....x...x.....","....x.......x...","....x.......x...","x.xxx.xxx.xxx.xx","",""],
 ["Electro funk",112,"x..x..x...x.....","....x.......x...","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["Miami bass",130,"x......x..x...x.","....x.......x...","....x.......x...","xxxxxxxxxxxxxxxx","",""],
 ["Footwork",160,"x..x..x...x..x..","........x.......","....x..x....x..x","x.x.x.x.x.x.x.x.","",""],
 ["Jersey club",140,"x...x...x.x.x...","","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["Afrobeats",104,"x..x...x..x.....","","....x.......x...","x.x.xx.xx.x.xx.x","","......x.......x."],
 ["Amapiano",112,"x...x...x...x...","","....x.......x...","x.x.x.x.x.x.x.x.","..x.......x.....","...x..x...x..x.."],
 ["Moombahton",108,"x...x...x...x...","...x..x....x..x.","","x.x.x.x.x.x.x.x.","..x...x...x...x.",""],
 ["Dancehall",96,"x..x..x.x..x..x.","...x..x....x..x.","","x.x.x.x.x.x.x.x.","",""],
 ["Reggae one drop",76,"........x.......","........x.......","","x.x.x.x.x.x.x.x.","",""],
 ["Reggae steppers",78,"x...x...x...x...","........x.......","","x.x.x.x.x.x.x.x.","",""],
 ["Ska",150,"x.......x.......","....x.......x...","","..x...x...x...x.","",""],
 ["Soca",156,"x...x...x...x...","......x.......x.","","x.x.x.x.x.x.x.x.","..x...x...x...x.",""],
 ["Cumbia",95,"x.......x.......","....x.......x...","","xxxxxxxxxxxxxxxx","..x...x...x...x.",""],
 ["Bossa nova",130,"x..xx..xx..xx..x","..x..x....x..x..","","x.x.x.x.x.x.x.x.","",""],
 ["Samba",100,"x..xx..xx..xx..x","x.xx.x.xx.xx.x.x","","xxxxxxxxxxxxxxxx","",""],
 ["Baião",110,"x..x....x..x....","","","x.x.x.x.x.x.x.x.","","....x.......x..."],
 ["Son clave (3-2)",100,"x.......x.......","","","","..x...x...x...x.","x..x..x...x.x..."],
 ["Rumba clave (3-2)",105,"x.......x.......","","","","..x...x...x...x.","x..x...x..x.x..."],
 ["Tresillo groove",100,"x..x..x.x..x..x.","....x.......x...","","x.x.x.x.x.x.x.x.","","x..x..x.x..x..x."],
 ["Second line",100,"x..x..x...x..x..","x.xxx.x.x.xxx.x.","","","",""],
 ["Motown",112,"x.x...x.x.x...x.","....x.......x...","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["Funk (James Brown style)",108,"x.........x..x..","....x..x.x..x..x","","x.x.x.x.x.x.x.x.","",""],
 ["Funk (ghost notes)",100,"x..x......x.....","....x.x.....x.x.","","xxxxxxxxxxxxxxxx","",""],
 ["Neo-soul",86,"x......x..x..x..","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Gospel chops",110,"x......x..x.....","....x..x....x...","....x.......x...","x.x.x.x.x.x.x.x.","",""],
 ["Shuffle blues",96,"x.......x.......","....x.......x...","","x..xx..xx..xx..x","",""],
 ["Jazz swing",140,"x...x...x...x...","..........x.....","","x...x..xx...x..x","....x.......x...",""],
 ["Country train beat",120,"x.......x.......","x.xxx.xxx.xxx.xx","","","",""],
 ["Punk",180,"x...x...x...x...","..x...x...x...x.","","x.x.x.x.x.x.x.x.","",""],
 ["Metal double kick",160,"xxxxxxxxxxxxxxxx","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Blast beat",190,"x.x.x.x.x.x.x.x.",".x.x.x.x.x.x.x.x","","x.x.x.x.x.x.x.x.","",""],
 ["Motorik",130,"x.x...x.x.x...x.","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Synth-pop",118,"x...x...x...x...","....x.......x...","","x.x.x.x.x.x.x.x.","",""],
 ["Industrial",115,"x..x....x..x....","....x.......x..x","....x.......x...","","","x.......x......."],
 ["Tribal toms",110,"x.......x.......","","","","..x...x...x...x.","x..x.x..x..x.x.."],
 ["Jungle toms",120,"x...x...x...x...","","","","x.x.x.x.x.x.x.x.","x..xx..xx..xx..x"],
 ["Marching snare",116,"x.......x.......","x.xxx.x.x.xxx.x.","","","",""]].forEach(([n,bpm,...r])=>{if(DM_PRESETS[n])return;const p={};['kick','snare','clap','hat','ohat','tom'].forEach((id,i)=>{if(r[i])p[id]=r[i];});DM_PRESETS[n]=p;DM_BPM[n]=bpm;});
const toPat=p=>Object.fromEntries(DM_ROWS.map(([id])=>[id,Array.from({length:16},(_,i)=>(p[id]||'')[i]==='x')]));
const dm={pat:store.get('drums',null)||toPat(DM_PRESETS.Rock),mute:{},bpm:100,swing:0};
DM_ROWS.forEach(([id])=>{if(!Array.isArray(dm.pat[id])||dm.pat[id].length!==16)dm.pat[id]=Array(16).fill(false);});
function playDrumCol(col,t){DM_ROWS.forEach(([id])=>{if(dm.pat[id][col]&&!dm.mute[id])DRUMS[id](t);});}
const dmGrid=$('#dmGrid');dmGrid.style.gridTemplateColumns='150px repeat(16,minmax(22px,1fr))';
const dmCells={};
dmGrid.append(el('div'));for(let i=0;i<16;i++)dmGrid.append(el('div','stepn mono',i%4===0?String(i/4+1):'·'));
let paint=null;
document.addEventListener('pointerup',()=>{paint=null;});
function paintCell(c,get,set){c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.releasePointerCapture(e.pointerId);}catch(err){}paint=!get();set(paint);});c.addEventListener('pointerenter',()=>{if(paint!==null&&get()!==paint)set(paint);});}
DM_ROWS.forEach(([id,name])=>{
 const lab=el('div','rl');const nb=el('button','btn sm',name);nb.onclick=()=>{A.init();DRUMS[id](A.ctx.currentTime);};
 const mb=el('button','btn sm','M');mb.title='Mute '+name;mb.setAttribute('aria-label','Mute '+name);mb.onclick=()=>{dm.mute[id]=!dm.mute[id];mb.classList.toggle('on',dm.mute[id]);};
 lab.append(nb,mb);dmGrid.append(lab);dmCells[id]=[];
 for(let i=0;i<16;i++){const c=el('div','cell'+(Math.floor(i/4)%2?' alt':''));
  paintCell(c,()=>dm.pat[id][i],v=>{dm.pat[id][i]=v;c.classList.toggle('on',v);if(v){A.init();DRUMS[id](A.ctx.currentTime);}store.set('drums',dm.pat);});
  dmGrid.append(c);dmCells[id].push(c);}
});
const dmRender=()=>DM_ROWS.forEach(([id])=>dmCells[id].forEach((c,i)=>c.classList.toggle('on',dm.pat[id][i])));
let dmPh=-1;const dmPlayhead=col=>{DM_ROWS.forEach(([id])=>{if(dmPh>=0)dmCells[id][dmPh].classList.remove('ph');if(col>=0)dmCells[id][col].classList.add('ph');});dmPh=col;};
const DM_FILLS=[['snare','snare','tom','tomFl'],['tomHi','tom','tomFl','snare'],['snare','tomHi','tom','kick'],['snare','snare','snare','snare'],['tom','tom','tomFl','tomFl']];
function dmStep(s,t){const col=s%16;if(col===12&&dm.fillArm){dm.fillArm=false;dm.fillOn=DM_FILLS[Math.floor(Math.random()*DM_FILLS.length)];}
 const ht=$('#dmHum').checked?()=>t+(Math.random()-.5)*.018:()=>t;
 if(col===0&&dm.crash){dm.crash=false;DRUMS.crash(ht());}
 if(dm.fillOn&&col>=12){const id=dm.fillOn[col-12];if(col===12&&!dm.mute.kick)DRUMS.kick(ht());DRUMS[id](ht());if(col<15&&Math.random()<.4)DRUMS[id](t+60/dm.bpm/8);
  if(col===15){dm.fillOn=null;dm.crash=true;setTimeout(()=>$('#dmFill').classList.remove('on'),Math.max(0,(t-A.ctx.currentTime)*1000));}return;}
 DM_ROWS.forEach(([id])=>{if(dm.pat[id][col]&&!dm.mute[id])DRUMS[id](ht());});}
const dmClock=new Clock(s=>{const b=60/dm.bpm/4;return s%2===0?b*(1+dm.swing):b*(1-dm.swing);},dmStep);
dmClock.onVisual=s=>dmPlayhead(s%16);dmClock.onStop=()=>{dmPlayhead(-1);dm.fillArm=false;dm.fillOn=null;dm.crash=false;$('#dmFill').classList.remove('on');};
const dmToggle=bindPlay(dmClock,$('#dmPlay'),'▶ Play');
$('#dmBpm').addEventListener('input',e=>{const v=+e.target.value;if(v>=40&&v<=240)dm.bpm=v;});
$('#dmSwing').addEventListener('input',e=>{dm.swing=e.target.value/100/3;$('#dmSwingV').textContent=e.target.value+'%';});
$('#dmPreset').innerHTML='<option value="">Choose…</option>'+Object.keys(DM_PRESETS).map(k=>`<option>${k}</option>`).join('');
$('#dmPreset').onchange=e=>{if(!e.target.value)return;dm.pat=toPat(DM_PRESETS[e.target.value]);dmRender();store.set('drums',dm.pat);};
$('#dmFill').onclick=()=>{dm.fillArm=true;$('#dmFill').classList.add('on');if(!dmClock.running)dmToggle();};
$('#dmClear').onclick=()=>{dm.pat=toPat({});dmRender();store.set('drums',dm.pat);$('#dmPreset').value='';};
dmRender();
hooks.drums={toggle:dmToggle,midi(m,v,on){if(on)DRUMS[midiDrum(m)](A.ctx.currentTime);}};

