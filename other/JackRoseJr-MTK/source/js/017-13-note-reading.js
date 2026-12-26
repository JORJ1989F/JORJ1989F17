// Produced by Jack Orville Rose Jr
/* ================= 13 NOTE READING ================= */
const NR={treble:{bottom:30,lo:28,hi:40},bass:{bottom:18,lo:16,hi:28}};
const nr={q:null,score:0,total:0,streak:0,times:[],t0:0,busy:false,chal:null,tick:0,best:store.get('nrBest',0)};
const idxMidi=i=>12*(Math.floor(i/7)+1)+NAT[LET[i%7]];
const nrV=kbVoices(()=>'piano');const nrKb=makeKeyboard($('#nrKb'),36,84,{onDown:m=>{nrV.onDown(m);if($('#nrKbAns').checked)nrAnswerM(m);},onUp:nrV.onUp});
$('#nrBtns').innerHTML=[...'CDEFGAB'].map(L=>`<button class="btn" data-l="${L}">${L}</button>`).join('');
function nrDraw(clef,idx){
 const C=NR[clef],by=130,g=15,p=idx-C.bottom,y=by-p*g/2,x=190;let s='';
 for(let k=0;k<5;k++)s+=`<line x1="14" x2="306" y1="${by-k*g}" y2="${by-k*g}" stroke="#2a2a2a" stroke-width="1.5"/>`;
 const font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`;
 s+=clef==='treble'?`<text x="22" y="${by+16}" font-size="84" fill="#1a1a1a" ${font}>𝄞</text>`:`<text x="22" y="${by-g*1.05}" font-size="54" fill="#1a1a1a" ${font}>𝄢</text>`;
 s+=`<text x="16" y="182" font-size="11" fill="#6a6a6a" font-family="Archivo,sans-serif">${clef==='treble'?'Treble clef':'Bass clef'}</text>`;
 for(let q=-2;q>=p;q-=2)s+=`<line x1="${x-17}" x2="${x+17}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.5"/>`;
 for(let q=10;q<=p;q+=2)s+=`<line x1="${x-17}" x2="${x+17}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.5"/>`;
 s+=p<4?`<line x1="${x+8.5}" x2="${x+8.5}" y1="${y-2}" y2="${y-46}" stroke="#111" stroke-width="1.8"/>`:`<line x1="${x-8.5}" x2="${x-8.5}" y1="${y+2}" y2="${y+46}" stroke="#111" stroke-width="1.8"/>`;
 return s+`<ellipse cx="${x}" cy="${y}" rx="9.5" ry="6.6" transform="rotate(-20 ${x} ${y})" fill="#111"/>`;}
function nrStats(){$('#nrScore').textContent=nr.score+'/'+nr.total;$('#nrStreak').textContent=nr.streak;const t=nr.times.slice(-20);$('#nrTime').textContent=t.length?(t.reduce((a,b)=>a+b,0)/t.length/1000).toFixed(1)+' s':'–';$('#nrBest').textContent=nr.best;}
function nrNext(){const sel=$('#nrClef').value;const clef=sel==='both'?(Math.random()<.5?'treble':'bass'):sel;const C=NR[clef];let idx;
 const NS=store.get('nrStats',{})||{},foc=$('#nrFocus').checked;do{if(foc){const ids=[];for(let i=C.lo;i<=C.hi;i++)ids.push(i);const w=ids.map(i=>{const x=NS[clef+':'+i];return x&&x.t?1+3*(1-x.c/x.t)+Math.min(2,(x.ms/x.t)/2500):1.6;});let r=Math.random()*w.reduce((a,b)=>a+b,0);idx=ids[ids.length-1];for(let k=0;k<ids.length;k++){r-=w[k];if(r<=0){idx=ids[k];break;}}}
  else idx=C.lo+Math.floor(Math.random()*(C.hi-C.lo+1));}while(nr.q&&idx===nr.q.idx&&clef===nr.q.clef);
 nr.q={clef,idx};$('#nrSvg').innerHTML=nrDraw(clef,idx);nr.t0=performance.now();nr.busy=false;
 [...$('#nrBtns').children].forEach(b=>b.classList.remove('good','bad'));nrKb.highlight([]);}
function nrAnswerM(mm){if(!nr.q||nr.busy)return;const L={0:'C',2:'D',4:'E',5:'F',7:'G',9:'A',11:'B'}[mod12(mm)];const target=idxMidi(nr.q.idx);if(mm===target)nrAnswer(LET[nr.q.idx%7]);else if(L)nrAnswer(L===LET[nr.q.idx%7]?'__oct':L);else nrAnswer('__sharp');}
function nrAnswer(L){
 if(!nr.q||nr.busy)return;A.init();nr.busy=true;const right=LET[nr.q.idx%7],oct=Math.floor(nr.q.idx/7),m=idxMidi(nr.q.idx);nr.total++;stat('notes',L===right);
 {const NS=store.get('nrStats',{})||{},k=nr.q.clef+':'+nr.q.idx,x=NS[k]=NS[k]||{c:0,t:0,ms:0};x.t++;if(L===right){x.c++;x.ms+=Math.min(8000,performance.now()-nr.t0);}else x.ms+=8000;store.set('nrStats',NS);}
 if(L==='__oct'||L==='__sharp'){nr.streak=0;const btns=[...$('#nrBtns').children];btns.find(b=>b.dataset.l===right).classList.add('good');$('#nrMsg').textContent=L==='__oct'?`✗ Right letter, wrong octave: it was ${right}${oct}`:`✗ That was ${right}${oct}`;nrKb.highlight([],[m]);if($('#nrSound').checked)voice(m,{dur:.7,vel:.6});nrStats();nrWeak();setTimeout(nrNext,1500);return;}
 const btns=[...$('#nrBtns').children],B=l=>btns.find(b=>b.dataset.l===l);
 if(L===right){nr.score++;nr.streak++;nr.times.push(performance.now()-nr.t0);B(L).classList.add('good');$('#nrMsg').textContent=`✓ ${right}${oct}`;}
 else{nr.streak=0;B(L).classList.add('bad');B(right).classList.add('good');$('#nrMsg').textContent=`✗ That was ${right}${oct}`;}
 nrKb.highlight([],[m]);if($('#nrSound').checked)voice(m,{dur:.7,vel:.6});nrStats();nrWeak();setTimeout(nrNext,L===right?450:1300);}
function nrWeak(){const NS=store.get('nrStats',{})||{},rows=Object.entries(NS).filter(([,x])=>x.t).map(([k,x])=>{const[cl,i]=k.split(':');return{n:LET[i%7]+Math.floor(i/7),cl:cl==='treble'?'treble':'bass',p:x.c/x.t,s:x.c?((x.ms-(x.t-x.c)*8000)/x.c/1000):null,t:x.t};}).sort((a,b)=>a.p-b.p||(b.s||0)-(a.s||0)).slice(0,8);
 $('#nrWeak').innerHTML=rows.length?rows.map(r=>`<span class="${r.p<.6?'lo':r.p>=.9?'hi':''}">${r.n} <i class="muted" style="font-style:normal">${r.cl}</i><b>${Math.round(r.p*100)}%</b>${r.s!=null?` <i class="muted" style="font-style:normal">${r.s.toFixed(1)} s</i>`:''}</span>`).join(''):'<span class="muted" style="border:0;background:none;padding:0">Answer some notes to see which ones slow you down.</span>';}
$('#nrStReset').onclick=()=>{store.set('nrStats',{});nrWeak();};
$('#nrBtns').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b)nrAnswer(b.dataset.l);});
document.addEventListener('keydown',e=>{if(current!=='notes'||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toUpperCase();if(/^[A-G]$/.test(k)){e.preventDefault();nrAnswer(k);}});
$('#nrClef').onchange=()=>{nr.q=null;$('#nrMsg').innerHTML='&nbsp;';nrNext();};
$('#nrChal').onclick=()=>{nr.score=nr.total=nr.streak=0;nr.times=[];nr.chal=performance.now()+60000;clearInterval(nr.tick);
 nr.tick=setInterval(()=>{const left=Math.ceil((nr.chal-performance.now())/1000);
  if(left<=0){clearInterval(nr.tick);if(nr.score>nr.best){nr.best=nr.score;store.set('nrBest',nr.best);}$('#nrMsg').textContent=`Time! ${nr.score} right out of ${nr.total}${nr.total?` (${Math.round(100*nr.score/nr.total)}% accuracy)`:''}`;$('#nrChal').textContent='60-second challenge';nrStats();}
  else $('#nrChal').textContent=`⏱ ${left} s left`;},250);
 $('#nrMsg').innerHTML='&nbsp;';nrStats();nrNext();};
nrStats();nrWeak();
hooks.notes={show(){if(!nr.q)nrNext();},midi(m,v,on){if(!on)return;if($('#nrKbAns').checked){nrAnswerM(m);return;}const L={0:'C',2:'D',4:'E',5:'F',7:'G',9:'A',11:'B'}[mod12(m)];if(L)nrAnswer(L);}};

