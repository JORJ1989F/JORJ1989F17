// Produced by Jack Orville Rose Jr
/* ================= 4 EAR TRAINER ================= */
const INTERVALS=[[1,'Minor 2nd'],[2,'Major 2nd'],[3,'Minor 3rd'],[4,'Major 3rd'],[5,'Perfect 4th'],[6,'Tritone'],[7,'Perfect 5th'],[8,'Minor 6th'],[9,'Major 6th'],[10,'Minor 7th'],[11,'Major 7th'],[12,'Octave']];
const CHORD_Q=[['Major',[0,4,7]],['Minor',[0,3,7]],['Diminished',[0,3,6]],['Augmented',[0,4,8]],['Major 7th',[0,4,7,11]],['Dominant 7th',[0,4,7,10]],['Minor 7th',[0,3,7,10]],['Half-diminished',[0,3,6,10]]];
const es={q:null,answered:false,score:0,total:0,streak:0,best:store.get('earBest',0),timer:null};
function earOptions(){const lv=+$('#eLevel').value;
 if($('#eMode').value==='int'){const L=lv===3?earCust():[[3,4,5,7,12],[2,3,4,5,7,9,10,12],INTERVALS.map(x=>x[0])][lv];return INTERVALS.filter(x=>L.includes(x[0])).map(x=>({label:x[1],notes:[0,x[0]]}));}
 return CHORD_Q.slice(0,[2,4,8,8][lv]).map(x=>({label:x[0],notes:x[1]}));}
function earPlay(opt,root){A.init();const t=A.ctx.currentTime+.05;const dir=$('#eDir').value;const ms=opt.notes.map(n=>root+n);
 if(dir==='harm'){ms.forEach(m=>voice(m,{when:t,dur:1.5,vel:.7}));return;}
 const seq=dir==='down'?[...ms].reverse():ms;const gap=$('#eMode').value==='int'?.7:.35;
 seq.forEach((m,i)=>voice(m,{when:t+i*gap,dur:gap+.1,vel:.7}));
 if($('#eMode').value==='chord'){const t2=t+seq.length*gap+.15;ms.forEach(m=>voice(m,{when:t2,dur:1.4,vel:.6}));}}
function earScore(){$('#eScore').textContent=es.score+'/'+es.total;$('#eStreak').textContent=es.streak;$('#eBest').textContent=es.best;}
function earRenderAns(){const opts=earOptions();$('#eAns').innerHTML=opts.map((o,i)=>`<button class="btn" data-i="${i}">${o.label}</button>`).join('');es.opts=opts;}
function earNew(){clearTimeout(es.timer);earRenderAns();const opts=es.opts;const ES=store.get('earStats',{})||{},md=$('#eMode').value,w=opts.map(o=>{const x=ES[md+':'+o.label];return x&&x.t?1+2*(1-x.c/x.t):1.5;});let r=Math.random()*w.reduce((a,b)=>a+b,0),opt=opts[0];for(let i=0;i<opts.length;i++){r-=w[i];if(r<=0){opt=opts[i];break;}}
 es.q={opt,root:55+Math.floor(Math.random()*12)};es.answered=false;$('#eReplay').disabled=false;$('#eNew').textContent='▶ Next question';$('#eMsg').textContent='What did you hear?';earPlay(opt,es.q.root);}
$('#eNew').onclick=earNew;
$('#eReplay').onclick=()=>{if(es.q)earPlay(es.q.opt,es.q.root);};
$('#eAns').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!es.q)return;const o=es.opts[+b.dataset.i];
 if(es.answered){earPlay(o,es.q.root);return;}
 es.answered=true;es.total++;const right=o.label===es.q.opt.label;stat('ear',right);{const ES=store.get('earStats',{})||{},k=$('#eMode').value+':'+es.q.opt.label,x=ES[k]=ES[k]||{c:0,t:0};x.t++;if(right)x.c++;store.set('earStats',ES);earWeak();}
 if(right){es.score++;es.streak++;if(es.streak>es.best){es.best=es.streak;store.set('earBest',es.best);}b.classList.add('good');$('#eMsg').textContent='✓ Correct — '+o.label;es.timer=setTimeout(earNew,1300);}
 else{es.streak=0;b.classList.add('bad');[...$('#eAns').children].forEach((x,i)=>{if(es.opts[i].label===es.q.opt.label)x.classList.add('good');});$('#eMsg').textContent='✗ It was '+es.q.opt.label+'. Click any answer to compare.';}
 earScore();});
['#eMode','#eLevel'].forEach(id=>$(id).addEventListener('change',()=>{clearTimeout(es.timer);es.q=null;$('#eReplay').disabled=true;$('#eNew').textContent='▶ New question';$('#eMsg').textContent='Press “New question” to start.';earRenderAns();}));
function earCust(){const c=(store.get('earCustom',[3,4,5,7,12])||[]).filter(n=>n>=1&&n<=12);return c.length>=2?c:[3,4,5,7,12];}
function earCustRender(){const c=earCust();$('#eCustList').innerHTML=INTERVALS.map(([n,l])=>`<label class="chk" style="min-height:32px"><input type="checkbox" data-iv="${n}"${c.includes(n)?' checked':''}> ${l}</label>`).join('');$('#eCustom').hidden=!($('#eMode').value==='int'&&$('#eLevel').value==='3');}
$('#eCustList').addEventListener('change',()=>{const c=[...$('#eCustList').querySelectorAll('input:checked')].map(x=>+x.dataset.iv);if(c.length<2){toast('Pick at least two intervals');earCustRender();return;}store.set('earCustom',c);es.q=null;earRenderAns();});
function earWeak(){const ES=store.get('earStats',{})||{},md=$('#eMode').value,rows=Object.entries(ES).filter(([k,x])=>k.startsWith(md+':')&&x.t).map(([k,x])=>({l:k.slice(md.length+1),p:x.c/x.t,c:x.c,t:x.t})).sort((a,b)=>a.p-b.p);
 $('#eWeak').innerHTML=rows.length?(rows[0].p<1&&rows[0].t>=2?`<span class="lo">Weakest: ${rows[0].l}</span>`:'')+rows.map(r=>`<span class="${r.p<.6?'lo':r.p>=.85?'hi':''}">${r.l}<b>${Math.round(r.p*100)}%</b> <i class="muted" style="font-style:normal">${r.c}/${r.t}</i></span>`).join(''):'<span class="muted" style="border:0;background:none;padding:0">Answer a few questions to see which ones you find hardest. Questions you miss come up more often.</span>';}
$('#eStReset').onclick=()=>{const ES=store.get('earStats',{})||{},md=$('#eMode').value;for(const k of Object.keys(ES))if(k.startsWith(md+':'))delete ES[k];store.set('earStats',ES);earWeak();};
['#eMode','#eLevel'].forEach(id=>$(id).addEventListener('change',()=>{earCustRender();earWeak();}));
earCustRender();earWeak();
earRenderAns();earScore();
hooks.ear={toggle:()=>es.q&&!es.answered?earPlay(es.q.opt,es.q.root):earNew()};

