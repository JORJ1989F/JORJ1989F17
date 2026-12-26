// Produced by Jack Orville Rose Jr
/* ================= 81 INTERVAL READING ================= */
lazyTool('ivread',()=>{
const ir={q:null,answered:false,score:0,total:0,streak:0};
const irSp=(i,a)=>'CDEFGAB'[((i-28)%7+7)%7]+(a>0?'♯':a<0?'♭':'')+(4+Math.floor((i-28)/7));
function irOpts(lv){if(lv===0)return[2,3,4,5,6,7,8].map(n=>[String(n),ORDN[n]]);const o=[];[[2,['m','M']],[3,['m','M']],[4,['P','A']],[5,['d','P']],[6,['m','M']],[7,['m','M']],[8,['P']]].forEach(([n,qs])=>qs.forEach(qq=>o.push([n+qq,IVQN[qq]+' '+ORDN[n]])));if(lv===2)o.push(['2A','Augmented 2nd'],['3d','Diminished 3rd'],['4d','Diminished 4th'],['5A','Augmented 5th'],['6A','Augmented 6th'],['7d','Diminished 7th']);return o;}
function irName(q){const qq=IVQ(q.num,q.semi);return(qq?IVQN[qq]+' ':'')+ORDN[q.num];}
function irNew(){const lv=+$('#irLevel').value,B=$('#irClef').value==='bass'?18:30;for(let k=0;k<100;k++){const lo=B-2+Math.floor(Math.random()*7),num=2+Math.floor(Math.random()*7),hi=lo+num-1;const a1=lv===2&&Math.random()<.35?(Math.random()<.5?1:-1):0,a2=lv===2&&Math.random()<.35?(Math.random()<.5?1:-1):0;
 const m1=idxMidi(lo)+a1,m2=idxMidi(hi)+a2,semi=m2-m1,qq=IVQ(num,semi);if(!qq)continue;if(lv&&!irOpts(lv).some(o=>o[0]===num+qq))continue;ir.q={lo,hi,a1,a2,num,semi,m1,m2,up:Math.random()<.7};break;}
 ir.answered=false;irDraw();irAns();$('#irMsg').textContent='What interval is this?';}
function irDraw(col){const q=ir.q;if(!q){$('#irSvg').innerHTML=staffSvg({clef:$('#irClef').value});return;}const harm=$('#irShape').value==='harm',ns=q.up?[[q.lo,q.a1],[q.hi,q.a2]]:[[q.hi,q.a2],[q.lo,q.a1]];
 const notes=ns.map(([i,a],k)=>({i,acc:a,d:4,x:harm?(q.num===2&&k===(q.up?1:0)?236:220):170+k*110,col:col||'#111',accX:harm&&k?36:22}));$('#irSvg').innerHTML=staffSvg({clef:$('#irClef').value,notes});}
function irAns(){const opts=irOpts(+$('#irLevel').value);
 $('#irAns').innerHTML=opts.map(([v,l])=>`<button class="btn" data-v="${v}">${l}</button>`).join('');}
function irHear(){if(!ir.q)return;A.init();const t=A.ctx.currentTime,harm=$('#irShape').value==='harm',[a,b]=ir.q.up?[ir.q.m1,ir.q.m2]:[ir.q.m2,ir.q.m1];voice(a,{when:t,dur:harm?1.4:.7,vel:.55});voice(b,{when:harm?t:t+.75,dur:.9,vel:.55});}
$('#irAns').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b||!ir.q||ir.answered)return;ir.answered=true;ir.total++;const lv=+$('#irLevel').value,right=lv===0?String(ir.q.num):ir.q.num+IVQ(ir.q.num,ir.q.semi),ok=b.dataset.v===right;stat('ivread',ok);
 if(ok){ir.score++;ir.streak++;b.classList.add('good');}else{ir.streak=0;b.classList.add('bad');[...$('#irAns').children].forEach(x=>{if(x.dataset.v===right)x.classList.add('good');});}
 $('#irMsg').textContent=`${ok?'✓':'✗'} ${irName(ir.q)}: ${ir.q.up?irSp(ir.q.lo,ir.q.a1):irSp(ir.q.hi,ir.q.a2)} to ${ir.q.up?irSp(ir.q.hi,ir.q.a2):irSp(ir.q.lo,ir.q.a1)}, ${ir.q.semi} half step${ir.q.semi===1?'':'s'}`;irDraw(ok?'#1d7a43':'#b23a2a');irHear();$('#irScore').textContent=ir.score+'/'+ir.total;$('#irStreak').textContent=ir.streak;});
$('#irNew').onclick=irNew;$('#irHear').onclick=irHear;['#irLevel','#irClef','#irShape'].forEach(id=>$(id).addEventListener('change',irNew));
irNew();
hooks.ivread={toggle:()=>ir.answered?irNew():irHear()};
});

