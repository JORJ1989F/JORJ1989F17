// Produced by Jack Orville Rose Jr
/* ================= 108 TRAP HI-HAT ROLLS ================= */
lazyTool('hats',()=>{
const SYM=['','•','‖','³','⫴'],N=[0,1,2,3,4];let hh=store.get('hats',null);if(!Array.isArray(hh)||hh.length!==32)hh=Array.from({length:32},(_,i)=>i%2===0?1:0);
let ph=-1;function grid(){$('#hhGrid').innerHTML=hh.map((v,i)=>`<button class="hhc${v?' on':''}${i%4===0?' b4':''}${i===ph?' ph':''}" data-i="${i}" aria-label="Step ${i+1}">${SYM[v]}</button>`).join('');}
function save(){store.set('hats',hh);}
$('#hhGrid').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;hh[i]=(hh[i]+1)%5;save();grid();A.init();hatStep(hh[i],A.ctx.currentTime+.01,60/(+$('#hhBpm').value||140)/4);});
function hat(t,v,pm){noiseHit(t,{type:'highpass',freq:Math.min(14000,6500*pm),vol:.3*v,dec:.035});}
function hatStep(v,t,st){if(!v)return;const k=N[v],mode=+$('#hhPitch').value;const dir=mode===2?(Math.random()<.5?1:-1):mode;for(let i=0;i<k;i++){const f=k>1?i/(k-1):0;hat(t+i*st/k,k>1?.55+.45*f:1,1+(dir*.45*f));}}
const KICK=[[0,10],[0,6,11]];function beat(c,t,st){if(!$('#hhBeat').checked)return;const bar=Math.floor(c/16),s=c%16;if(KICK[bar].includes(s)){DRUMS.kick(t);voice(36,{inst:'sub',when:t,dur:st*(s===0?6:3),vel:.9});}if(s===8)DRUMS.clap(t);}
const clk=new Clock(()=>60/(+$('#hhBpm').value||140)/4,(s,t)=>{const c=s%32,st=60/(+$('#hhBpm').value||140)/4;hatStep(hh[c],t,st);beat(c,t,st);});
clk.onVisual=s=>{const o=$('#hhGrid').querySelector('.ph');if(o)o.classList.remove('ph');ph=s%32;const n=$('#hhGrid').children[ph];if(n)n.classList.add('ph');};clk.onStop=()=>{ph=-1;grid();};
const tog=bindPlay(clk,$('#hhPlay'),'▶ Play');
$('#hhGen').onclick=()=>{const b=+$('#hhBusy').value/100;hh=Array.from({length:32},(_,i)=>{if(i%2===0)return Math.random()<.92?1:0;return Math.random()<.2+b*.5?1:0;});for(let i=0;i<32;i++){const endBeat=i%4===3||i%8===6;if(Math.random()<b*(endBeat?.6:.15))hh[i]=[2,2,3,4][Math.floor(Math.random()*(b>.6?4:3))];}save();grid();};
$('#hhClear').onclick=()=>{hh=Array(32).fill(0);save();grid();};
$('#hhMidi').onclick=()=>{const notes=[];hh.forEach((v,i)=>{const k=N[v];for(let j=0;j<k;j++)notes.push({t:i/4+j/(4*k),d:1/(4*k)*.9,m:42,v:k>1?.55+.45*(j/(k-1||1)):.9});});const kick=[],cl=[];for(let i=0;i<32;i++){if(KICK[Math.floor(i/16)].includes(i%16))kick.push({t:i/4,d:.2,m:36,v:.95});if(i%16===8)cl.push({t:i/4,d:.2,m:39,v:.9});}
 saveFile('Hi-hat rolls.mid',new Blob([mkMidi([{name:'Hats',ch:9,prog:0,notes:notes.concat(kick,cl)}],+$('#hhBpm').value||140)],{type:'audio/midi'}));};
$('#hhToDm').onclick=()=>{dm.pat.hat=hh.slice(0,16).map(v=>v>0);dmRender();store.set('drums',dm.pat);toast('Sent bar 1 to the Drum Machine (rolls become single hits)');};
grid();stoppers.push(()=>clk.stop());
hooks.hats={toggle:tog};
});

