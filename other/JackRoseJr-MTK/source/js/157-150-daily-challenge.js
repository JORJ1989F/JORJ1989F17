// Produced by Jack Orville Rose Jr
/* ================= 150 DAILY CHALLENGE ================= */
lazyTool('daily',()=>{
const today=()=>ymdL(new Date());let D=store.get('daily',null);if(!D||!D.days)D={days:{},best:0};
function rng(seed){let s=0;for(const c of seed)s=(s*31+c.charCodeAt(0))>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const IVN=[[3,'Minor 3rd'],[4,'Major 3rd'],[5,'Perfect 4th'],[7,'Perfect 5th'],[9,'Major 6th'],[12,'Octave']],QN=[['Major',[0,4,7]],['Minor',[0,3,7]],['Diminished',[0,3,6]],['Augmented',[0,4,8]]],KS=[['G',1,'♯'],['D',2,'♯'],['A',3,'♯'],['E',4,'♯'],['B',5,'♯'],['F',1,'♭'],['B♭',2,'♭'],['E♭',3,'♭'],['A♭',4,'♭'],['D♭',5,'♭']];
function make(seed){const R=rng(seed),pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};const Q=[];
 const clef=R()<.5?'treble':'bass',B=clef==='treble'?30:18,i=B-2+Math.floor(R()*12),L='CDEFGAB'[((i-28)%7+7)%7];Q.push({kind:'note',clef,i,text:`Name this note (${clef} clef).`,opts:'CDEFGAB'.split(''),ans:L});
 const iv=pick(IVN),b=55+Math.floor(R()*10);Q.push({kind:'iv',b,s:iv[0],text:'Which interval do you hear?',opts:IVN.map(x=>x[1]),ans:iv[1]});
 const q=pick(QN),r=52+Math.floor(R()*10);Q.push({kind:'chord',r,ivs:q[1],text:'What kind of chord is this?',opts:QN.map(x=>x[0]),ans:q[0]});
 const k=pick(KS),others=shuf(KS.filter(x=>x!==k)).slice(0,3);Q.push({kind:'key',text:`Which major key has ${k[1]} ${k[2]==='♯'?'sharp':'flat'}${k[1]>1?'s':''}?`,opts:shuf([k,...others]).map(x=>x[0]+' major'),ans:k[0]+' major'});
 const deg=pick([0,2,4,5,7,9,11]),key=Math.floor(R()*12);Q.push({kind:'deg',key,deg,text:'After the chords, which scale degree is the last note?',opts:['1','2','3','4','5','6','7'],ans:String([0,2,4,5,7,9,11].indexOf(deg)+1)});return Q;}
const dl={Q:null,i:0,right:0,practice:false};
function sound(q){A.init();const t=A.ctx.currentTime+.05;if(q.kind==='iv'){voice(q.b,{when:t,dur:.6});voice(q.b+q.s,{when:t+.65,dur:.9});}else if(q.kind==='chord'){q.ivs.forEach(x=>voice(q.r+x,{when:t,dur:1.4,vel:.45}));q.ivs.forEach((x,k)=>voice(q.r+x,{when:t+1.5+k*.3,dur:.3,vel:.45}));}else if(q.kind==='deg'){const r=48+q.key;[[0,4,7],[5,9,12],[7,11,14],[0,4,7]].forEach((c,k)=>c.forEach(x=>voice(r+12+x,{when:t+k*.55,dur:.5,vel:.35})));let m=60+q.key+q.deg;if(m>74)m-=12;voice(m,{when:t+2.4,dur:1,vel:.6});}}
function show(){const q=dl.Q[dl.i];$('#dlProg').innerHTML=dl.Q.map((x,k)=>`<i class="${k<dl.i?(x.ok?'good':'bad'):k===dl.i?'cur':''}"></i>`).join('');$('#dlQ').innerHTML=`<p class="dlt">${dl.i+1}. ${q.text}</p>`+(q.kind==='note'?staffSvg({W:420,clef:q.clef,notes:[{i:q.i,d:4,x:230}]}).replace(/^/,'<svg class="stsvg" viewBox="0 0 420 170">')+'</svg>':'');$('#dlMsg').textContent='';$('#dlAns').innerHTML=q.opts.map(o=>`<button class="btn" data-o="${esc(o)}">${esc(o)}</button>`).join('');$('#dlAgain').hidden=!['iv','chord','deg'].includes(q.kind);if(!$('#dlAgain').hidden)sound(q);}
$('#dlAns').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b||!dl.Q)return;const q=dl.Q[dl.i];if(q.done)return;q.done=true;q.ok=b.dataset.o===q.ans;if(q.ok)dl.right++;b.classList.add(q.ok?'good':'bad');if(!q.ok)[...$('#dlAns').children].forEach(x=>{if(x.dataset.o===q.ans)x.classList.add('good');});$('#dlMsg').textContent=q.ok?'✓ Right!':`✗ It was ${q.ans}.`;if(q.kind==='note'){A.init();voice(idxMidi(q.i),{dur:.6});}
 setTimeout(()=>{dl.i++;if(dl.i<dl.Q.length)show();else finish();},q.ok?900:1800);});
function finish(){const sc=dl.right;$('#dlProg').innerHTML=dl.Q.map(x=>`<i class="${x.ok?'good':'bad'}"></i>`).join('');$('#dlQ').innerHTML=`<p class="dlt">${sc} out of 5${sc===5?': perfect!':''}</p>`;$('#dlAns').innerHTML='';$('#dlAgain').hidden=true;
 if(!dl.practice){D.days[today()]=sc;statRec('daily',sc,5,sc*20);store.set('daily',D);$('#dlMsg').textContent='Come back tomorrow for a new set.';}else $('#dlMsg').textContent='Practice round finished (today’s score is unchanged).';$('#dlGo').textContent='Practise with a random set';$('#dlGo').hidden=false;stats();}
function streak(){let n=0;const d=new Date();if(D.days[ymdL(d)]==null)d.setDate(d.getDate()-1);while(D.days[ymdL(d)]!=null){n++;d.setDate(d.getDate()-1);}return n;}
function stats(){const s=streak();if(s>(D.best||0)){D.best=s;store.set('daily',D);}$('#dlStreak').textContent=s;$('#dlBest').textContent=D.best||0;$('#dlToday').textContent=D.days[today()]!=null?D.days[today()]+'/5':'Not yet';
 const cells=[];const d=new Date();d.setDate(d.getDate()-34);for(let k=0;k<35;k++){const key=ymdL(d),v=D.days[key];cells.push(`<i title="${key}${v!=null?': '+v+'/5':''}" style="background:${v==null?'#1d1d1d':`rgba(255,176,0,${.25+v*.15})`}"></i>`);d.setDate(d.getDate()+1);}$('#dlCal').innerHTML=cells.join('');}
$('#dlGo').onclick=()=>{const done=D.days[today()]!=null;dl.practice=done;dl.Q=make(done?String(Math.random()):today());dl.i=0;dl.right=0;$('#dlGo').hidden=true;show();};
$('#dlAgain').onclick=()=>{if(dl.Q&&dl.Q[dl.i])sound(dl.Q[dl.i]);};
if(D.days[today()]!=null){$('#dlGo').textContent='Practise with a random set';$('#dlQ').innerHTML=`<p class="dlt">Today’s challenge is done: ${D.days[today()]} out of 5.</p>`;}
stats();
hooks.daily={show:stats};
});

