// Produced by Jack Orville Rose Jr
/* ================= 142 PIANO CHORD SHAPES ================= */
lazyTool('pchord',()=>{
const NM=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const T=[[['','major',[0,4,7]],['m','minor',[0,3,7]]],[['','major',[0,4,7]],['m','minor',[0,3,7]],['°','diminished',[0,3,6]],['+','augmented',[0,4,8]],['sus4','sus4',[0,5,7]],['sus2','sus2',[0,2,7]]],[['maj7','major 7th',[0,4,7,11]],['7','dominant 7th',[0,4,7,10]],['m7','minor 7th',[0,3,7,10]],['ø7','half-diminished 7th',[0,3,6,10]],['°7','diminished 7th',[0,3,6,9]]],[['','major',[0,4,7]],['m','minor',[0,3,7]]]];
const pc={q:null,sel:new Set(),held:new Set(),t:0,times:[],score:0,total:0,lock:false};
const kb=makeKeyboard($('#pcKb'),48,84,{onDown:m=>{A.init();voice(m,{dur:.5,vel:.5});if(pc.sel.has(m))pc.sel.delete(m);else pc.sel.add(m);paint();}});
function paint(){kb.highlight([...pc.sel],[]);}
function next(){const lv=+$('#pcLevel').value,ty=T[lv][Math.floor(Math.random()*T[lv].length)],r=Math.floor(Math.random()*12),inv=lv===3?Math.floor(Math.random()*3):0;const pcs=ty[2].map(i=>mod12(r+i)),bass=pcs[inv];pc.q={r,ty,inv,pcs,bass};pc.sel.clear();paint();pc.lock=false;pc.t=performance.now();
 $('#pcQ').innerHTML=`${NM[r]}${ty[0]} <span>${NM[r]} ${ty[1]}${inv?`, ${inv===1?'1st':'2nd'} inversion (${NM[bass]} in the bass)`:''}</span>`;$('#pcMsg').textContent='';}
function check(set,auto){const q=pc.q;if(!q||pc.lock)return;const ms=[...set].sort((a,b)=>a-b);if(!ms.length)return;const got=[...new Set(ms.map(mod12))].sort((a,b)=>a-b).join(),want=[...q.pcs].sort((a,b)=>a-b).join(),okSet=got===want,okBass=!q.inv||mod12(ms[0])===q.bass;
 if(auto&&!okSet)return;const ok=okSet&&okBass;pc.total++;stat('pchord',ok);if(ok){pc.score++;const dt=(performance.now()-pc.t)/1000;pc.times.push(dt);$('#pcMsg').textContent=`✓ ${dt.toFixed(1)} s`;pc.lock=true;A.init();ms.forEach(m=>voice(m,{dur:.8,vel:.5}));setTimeout(next,900);}
 else $('#pcMsg').textContent=okSet?`✗ Right notes, but the lowest note should be ${NM[q.bass]}.`:`✗ Not quite: you have ${[...new Set(ms.map(m=>NM[mod12(m)]))].join(' ')}; the chord is ${q.pcs.map(p=>NM[p]).join(' ')}.`;
 $('#pcScore').textContent=pc.score+'/'+pc.total;if(pc.times.length)$('#pcTime').textContent=(pc.times.reduce((a,b)=>a+b,0)/pc.times.length).toFixed(1)+' s';}
KBT.pchord={on:m=>{pc.held.add(m);kb.setDown(m,true);A.init();voice(m,{dur:.5,vel:.5});if(pc.q&&pc.held.size>=pc.q.pcs.length)check(pc.held,true);},off:m=>{pc.held.delete(m);kb.setDown(m,false);}};
$('#pcGo').onclick=()=>{pc.score=pc.total=0;pc.times=[];$('#pcScore').textContent='0/0';$('#pcTime').textContent='–';next();};$('#pcCheck').onclick=()=>check(pc.sel,false);$('#pcClear').onclick=()=>{pc.sel.clear();paint();};
$('#pcShow').onclick=()=>{const q=pc.q;if(!q)return;let ms=q.pcs.map(p=>60+mod12(p-0)),b=48+q.bass;ms=ms.map(m=>m<b+1?m+12:m);ms=[b,...ms.filter(m=>mod12(m)!==q.bass||m>b+11)];kb.highlight(ms,[b]);A.init();ms.forEach(m=>voice(m,{dur:1,vel:.45}));pc.lock=true;$('#pcMsg').textContent='Here it is. Next one coming up…';setTimeout(next,2200);};
$('#pcLevel').onchange=()=>{if(pc.q)next();};
hooks.pchord={hide(){relKeys();pc.held.clear();},midi(m,v,on){if(on)KBT.pchord.on(m);else KBT.pchord.off(m);}};
});

