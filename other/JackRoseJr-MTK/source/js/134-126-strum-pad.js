// Produced by Jack Orville Rose Jr
/* ================= 126 STRUM PAD ================= */
lazyTool('strumpad',()=>{
const ROOTS=[3,10,5,0,7,2,9,4,11,6],TYPES=[['',[0,4,7],'Major'],['m',[0,3,7],'Minor'],['7',[0,4,7,10],'7th']];
const sp={cur:null,pad:[],last:-1,on:false};
$('#spChords').innerHTML=TYPES.map(([suf,,lab],ti)=>`<div class="sprow"><span class="muted">${lab}</span>${ROOTS.map(r=>`<button class="spb" data-r="${r}" data-t="${ti}">${nmPc(r,[3,10,5].includes(r))}${suf}</button>`).join('')}</div>`).join('');
$('#spStrip').innerHTML=Array.from({length:16},(_,i)=>`<i data-z="${i}"></i>`).join('');
const zoneM=z=>{if(!sp.cur)return null;const ivs=sp.cur.ivs,n=ivs.length;return 48+sp.cur.r+ivs[z%n]+12*Math.floor(z/n);};
function padOff(){sp.pad.forEach(h=>h.stop());sp.pad=[];}
function pick(r,t,btn){sp.cur={r,ivs:TYPES[t][1],t};document.querySelectorAll('#spChords .spb').forEach(b=>b.classList.toggle('on',b===btn));A.init();padOff();const inst=$('#spPad').value;if(inst!=='off')sp.pad=TYPES[t][1].map(i=>voice(48+r+i+(r>6?-12:0),{inst,vel:.25}));}
$('#spChords').addEventListener('pointerdown',e=>{const b=e.target.closest('.spb');if(!b)return;e.preventDefault();pick(+b.dataset.r,+b.dataset.t,b);});
function pluck(z){const m=zoneM(z);if(m==null){toast('Press a chord button first');return;}A.init();voice(m,{inst:$('#spSnd').value,dur:2,vel:.5});const el=$('#spStrip').children[z];el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),120);}
let down=false;$('#spStrip').addEventListener('pointerdown',e=>{down=true;$('#spStrip').setPointerCapture(e.pointerId);const z=zoneAt(e);if(z!=null){sp.last=z;pluck(z);}});
$('#spStrip').addEventListener('pointermove',e=>{if(!down)return;const z=zoneAt(e);if(z!=null&&z!==sp.last){const dir=z>sp.last?1:-1;for(let k=sp.last+dir;k!==z+dir;k+=dir)pluck(k);sp.last=z;}});
$('#spStrip').addEventListener('pointerup',()=>{down=false;sp.last=-1;});
const zoneAt=e=>{const r=$('#spStrip').getBoundingClientRect(),z=Math.floor((e.clientX-r.left)/r.width*16);return z>=0&&z<16?z:null;};
const STY={rock:{n:8,kick:[0,4],sn:[2,6],hat:[0,1,2,3,4,5,6,7],bass:[0,3,4],sw:0},waltz:{n:6,kick:[0],sn:[2,4],hat:[0,2,4],bass:[0],sw:0},swing:{n:8,kick:[0,4],sn:[2,6],hat:[0,2,3,4,6,7],bass:[0,2,4,6],sw:.33},bossa:{n:16,kick:[0,3,8,11],sn:[0,3,6,10,13],hat:[0,2,4,6,8,10,12,14],bass:[0,3,8,11],sw:0},march:{n:8,kick:[0,4],sn:[2,3,6,7],hat:[],bass:[0,2,4,6],sw:0}};
let ph=0;const clk=new Clock(s=>{const S=STY[$('#spStyle').value],b=60/(+$('#spBpm').value||100)*(S.n===16?.25:.5);return S.sw?(s%2?b*(1-S.sw):b*(1+S.sw)):b;},(s,t)=>{const S=STY[$('#spStyle').value],c=s%S.n;if(S.kick.includes(c))DRUMS.kick(t);if(S.sn.includes(c))(S.n===16?DRUMS.rim:DRUMS.snare)(t);if(S.hat.includes(c))DRUMS.hat(t);
 if(sp.cur){if(S.bass.includes(c)){const alt=S.bass.indexOf(c)%2&&S!==STY.rock;voice(36+sp.cur.r+(alt?7:0),{inst:'bass',when:t,dur:.3,vel:.75});}const beat=S.n===16?c%4===0:c%2===0;if($('#spAuto').checked&&beat){const ivs=sp.cur.ivs;ivs.concat(12).forEach((iv,i)=>voice(60+sp.cur.r+iv-(sp.cur.r>6?12:0),{inst:$('#spSnd').value,when:t+i*.025,dur:.8,vel:.35}));}}});
const tog=bindPlay(clk,$('#spRhy'),'▶ Auto rhythm');
stoppers.push(()=>{clk.stop();padOff();});
hooks.strumpad={toggle:tog,hide:padOff};
});

