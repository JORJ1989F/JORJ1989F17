// Produced by Jack Orville Rose Jr
/* ================= 147 INTERVAL REFERENCE SONGS ================= */
lazyTool('intref',()=>{
const IV=[['m2','Minor 2nd',1],['M2','Major 2nd',2],['m3','Minor 3rd',3],['M3','Major 3rd',4],['P4','Perfect 4th',5],['TT','Tritone',6],['P5','Perfect 5th',7],['m6','Minor 6th',8],['M6','Major 6th',9],['m7','Minor 7th',10],['M7','Major 7th',11],['P8','Octave',12]];
const DEF={up:{m2:'Jaws theme',M2:'Happy Birthday',m3:'Greensleeves',M3:'When the Saints Go Marching In',P4:'Here Comes the Bride',TT:'The Simpsons theme',P5:'Twinkle, Twinkle, Little Star',m6:'The Entertainer (the leap after the opening run)',M6:'My Bonnie Lies over the Ocean',m7:'Star Trek (original series theme)',M7:'Take On Me (chorus)',P8:'Somewhere over the Rainbow'},down:{m2:'Für Elise',M2:'Mary Had a Little Lamb',m3:'Hey Jude',M3:'Swing Low, Sweet Chariot',P4:'Eine kleine Nachtmusik',TT:'',P5:'The Flintstones theme',m6:'',M6:'Nobody Knows the Trouble I’ve Seen',m7:'',M7:'',P8:''}};
let my=store.get('intRefs',{})||{};const ir={q:null,answered:false,score:0,total:0};const dir=()=>$('#irfDir').value;
const ref=k=>(my[dir()]&&my[dir()][k]!=null?my[dir()][k]:DEF[dir()][k]);
function table(){$('#irfTab').innerHTML=`<thead><tr><th></th><th>Interval</th><th>Half steps</th><th>Your reference song</th></tr></thead><tbody>${IV.map(([k,n,s])=>`<tr><td><button class="btn sm" data-p="${s}" aria-label="Play ${n}">▶</button></td><td><b>${n}</b></td><td class="mono">${s}</td><td><input type="text" data-k="${k}" value="${esc(ref(k))}" placeholder="Add a song you know" style="width:100%"></td></tr>`).join('')}</tbody>`;}
function play(s,base){A.init();const t=A.ctx.currentTime+.05,b=base??(dir()==='up'?55+Math.floor(Math.random()*8):67+Math.floor(Math.random()*8)),m2=dir()==='up'?b+s:b-s;voice(b,{when:t,dur:.6,vel:.6});voice(m2,{when:t+.65,dur:.9,vel:.6});return b;}
$('#irfTab').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)play(+b.dataset.p);});
$('#irfTab').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;(my[dir()]=my[dir()]||{})[k]=e.target.value.trim();store.set('intRefs',my);});
$('#irfQuiz').onclick=()=>{const q=IV[Math.floor(Math.random()*IV.length)];ir.q={...q,base:null};ir.answered=false;$('#irfQ').hidden=false;$('#irfAns').innerHTML=IV.map(([k,n])=>`<button class="btn" data-k="${k}">${n}</button>`).join('');$('#irfMsg').textContent='Which interval? Think of your reference songs.';$('#irfAgain').disabled=false;ir.q.base=play(q[2]);};
$('#irfAgain').onclick=()=>{if(ir.q)play(ir.q[2],ir.q.base);};
$('#irfAns').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!ir.q||ir.answered)return;ir.answered=true;ir.total++;const ok=b.dataset.k===ir.q[0];stat('intref',ok);if(ok){ir.score++;b.classList.add('good');}else{b.classList.add('bad');$('#irfAns').querySelector(`[data-k="${ir.q[0]}"]`).classList.add('good');}const r=ref(ir.q[0]);$('#irfMsg').textContent=`${ok?'✓':'✗'} ${ir.q[1]}${r?`: think “${r}”`:''}.`;$('#irfScore').textContent=ir.score+'/'+ir.total;});
$('#irfDir').onchange=()=>{table();$('#irfQ').hidden=true;};table();
hooks.intref={toggle:()=>ir.q&&!ir.answered?$('#irfAgain').click():$('#irfQuiz').click()};
});

