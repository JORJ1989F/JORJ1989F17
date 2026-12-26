// Produced by Jack Orville Rose Jr
/* ================= 140 ALTO & TENOR CLEF READING ================= */
lazyTool('clefs',()=>{
const CB={treble:30,bass:18,alto:24,tenor:22};const cl={q:null,on:false,t:0,times:[],score:0,total:0,lock:false};
$('#clAns').innerHTML='CDEFGAB'.split('').map(l=>`<button class="btn" data-l="${l}">${l}</button>`).join('');
function next(){const mode=$('#clClef').value,pool=mode==='mix'?['alto','tenor']:mode==='all'?['alto','tenor','treble','bass']:[mode],clef=pool[Math.floor(Math.random()*pool.length)],B=CB[clef],wide=+$('#clRange').value;let i;do{i=B+(wide?-3+Math.floor(Math.random()*15):Math.floor(Math.random()*9));}while(cl.q&&i===cl.q.i&&clef===cl.q.clef);
 cl.q={clef,i};cl.t=performance.now();cl.lock=false;$('#clSvg').innerHTML=staffSvg({W:420,clef,notes:[{i,d:4,x:240}]})+`<text x="400" y="24" text-anchor="end" font-size="13" fill="#777" font-family="Archivo,sans-serif">${clef[0].toUpperCase()+clef.slice(1)} clef</text>`;$('#clMsg').textContent='Name the note.';}
$('#clGo').onclick=()=>{cl.on=true;cl.score=cl.total=0;cl.times=[];$('#clScore').textContent='0/0';$('#clTime').textContent='–';next();};
$('#clAns').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||!cl.q||cl.lock)return;cl.lock=true;const L='CDEFGAB'[((cl.q.i-28)%7+7)%7],ok=b.dataset.l===L,dt=(performance.now()-cl.t)/1000;cl.total++;stat('clefs',ok);if(ok){cl.score++;cl.times.push(dt);}
 b.classList.add(ok?'good':'bad');if(!ok)$('#clAns').querySelector(`[data-l="${L}"]`).classList.add('good');const m=idxMidi(cl.q.i);$('#clMsg').textContent=`${ok?'✓':'✗'} ${L}${Math.floor((m)/12)-1} (${dt.toFixed(1)} s)`;if($('#clHear').checked){A.init();voice(m,{dur:.6,vel:.5});}
 $('#clScore').textContent=cl.score+'/'+cl.total;if(cl.times.length)$('#clTime').textContent=(cl.times.reduce((a,c)=>a+c,0)/cl.times.length).toFixed(1)+' s';setTimeout(()=>{[...$('#clAns').children].forEach(x=>x.classList.remove('good','bad'));next();},ok?550:1300);});
document.addEventListener('keydown',e=>{if(current!=='clefs'||!cl.q||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(['INPUT','SELECT','TEXTAREA'].includes(tag))return;const L=e.key.toUpperCase();if(!/^[A-G]$/.test(L))return;e.preventDefault();e.stopImmediatePropagation();const b=$('#clAns').querySelector(`[data-l="${L}"]`);if(b)b.click();},true);
$('#clSvg').innerHTML=staffSvg({W:420,clef:'alto',notes:[]});
hooks.clefs={toggle:()=>$('#clGo').click()};
});

