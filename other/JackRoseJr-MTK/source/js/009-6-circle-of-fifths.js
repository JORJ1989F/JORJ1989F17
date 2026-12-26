// Produced by Jack Orville Rose Jr
/* ================= 6 CIRCLE OF FIFTHS ================= */
lazyTool('circle',()=>{
const COF_MAJ=['C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'];
const COF_MIN=['A','E','B','F#','C#','G#','Eb','Bb','F','C','G','D'];
const cof={i:store.get('cof',0),minor:false};if(!(cof.i>=0&&cof.i<12))cof.i=0;
const NS='http://www.w3.org/2000/svg';
const sv=(tag,at)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);return e;};
function arc(r1,r2,a0,a1){const p=(r,a)=>[(200+r*Math.cos(a*Math.PI/180)).toFixed(2),(200+r*Math.sin(a*Math.PI/180)).toFixed(2)];const[x1,y1]=p(r2,a0),[x2,y2]=p(r2,a1),[x3,y3]=p(r1,a1),[x4,y4]=p(r1,a0);return`M${x1} ${y1}A${r2} ${r2} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r1} ${r1} 0 0 0 ${x4} ${y4}Z`;}
const svg=$('#cofSvg');const segs={maj:[],min:[]},txt={maj:[],min:[]};
for(let i=0;i<12;i++){const a0=-105+i*30;
 const pm=sv('path',{d:arc(130,194,a0,a0+30),class:'seg'});pm.onclick=()=>{if(cofQCheck(i,false))return;cof.i=i;cof.minor=false;cofRender();};
 const pn=sv('path',{d:arc(80,130,a0,a0+30),class:'seg'});pn.onclick=()=>{if(cofQCheck(i,true))return;cof.i=i;cof.minor=true;cofRender();};
 svg.append(pm,pn);segs.maj.push(pm);segs.min.push(pn);}
for(let i=0;i<12;i++){const mid=(-90+i*30)*Math.PI/180;
 const t1=sv('text',{x:200+162*Math.cos(mid),y:200+162*Math.sin(mid),'font-size':i===6?13:17});t1.textContent=i===6?'F♯/G♭':pretty(COF_MAJ[i]);
 const t2=sv('text',{x:200+105*Math.cos(mid),y:200+105*Math.sin(mid),'font-size':i===6?10:12});t2.textContent=i===6?'D♯m/E♭m':pretty(COF_MIN[i])+'m';
 svg.append(t1,t2);txt.maj.push(t1);txt.min.push(t2);}
svg.append(sv('circle',{cx:200,cy:200,r:78,fill:'#141414'}));
const cTitle=sv('text',{x:200,y:190,'font-size':26,fill:'#ececec'}),cSub=sv('text',{x:200,y:220,'font-size':12,fill:'#9a9a9a'});svg.append(cTitle,cSub);
const SH_ORDER='FCGDAEB',FL_ORDER='BEADGCF';
function cofRender(){
 const i=cof.i,mi=cof.minor,maj=COF_MAJ[i],min=COF_MIN[i];
 for(let j=0;j<12;j++){const nb=j===(i+1)%12||j===(i+11)%12;
  segs.maj[j].setAttribute('fill',!mi&&j===i?'#ffb000':!mi&&nb?'#5a4610':mi&&j===i?'#3a3a3a':'#242424');
  segs.min[j].setAttribute('fill',mi&&j===i?'#3fd0c9':mi&&nb?'#17504c':!mi&&j===i?'#333':'#1d1d1d');
  txt.maj[j].setAttribute('fill',!mi&&j===i?'#111':'#e8e8e8');txt.min[j].setAttribute('fill',mi&&j===i?'#111':'#c8c8c8');}
 const majScale=spellScale(maj,MAJOR);const sharps=majScale.filter(n=>n.includes('#')).sort((a,b)=>SH_ORDER.indexOf(a[0])-SH_ORDER.indexOf(b[0]));const flats=majScale.filter(n=>n.includes('b')).sort((a,b)=>FL_ORDER.indexOf(a[0])-FL_ORDER.indexOf(b[0]));
 const sig=sharps.length?`${sharps.length} sharp${sharps.length>1?'s':''}: ${sharps.map(pretty).join(' ')}`:flats.length?`${flats.length} flat${flats.length>1?'s':''}: ${flats.map(pretty).join(' ')}`:'No sharps or flats';
 const name=mi?pretty(min)+' minor':pretty(maj)+' major';const pc=pcOf(mi?min:maj);const scale=mi?spellScale(min,NATMIN):majScale;
 const dia=diatonic(pc,mi?'minor':'major',3);const L=(i+11)%12,R=(i+1)%12;
 const nbTxt=mi?`${pretty(COF_MIN[L])}m (iv) and ${pretty(COF_MIN[R])}m (v)`:`${pretty(COF_MAJ[L])} (IV) and ${pretty(COF_MAJ[R])} (V)`;
 const enh=i===6?(mi?'<dt>Same sound as</dt><dd>D♯ minor (6 sharps)</dd>':'<dt>Same sound as</dt><dd>G♭ major (6 flats)</dd>'):'';
 cTitle.textContent=mi?pretty(min)+'m':pretty(maj);cSub.textContent=sharps.length?sharps.length+'♯':flats.length?flats.length+'♭':'no ♯/♭';
 $('#cofInfo').innerHTML=`<h3>${name}</h3><dl class="kv"><dt>${mi?'Relative major':'Relative minor'}</dt><dd>${mi?pretty(maj)+' major':pretty(min)+' minor'}</dd><dt>Key signature</dt><dd>${sig}</dd>${enh}<dt>Scale</dt><dd>${scale.map(pretty).join(' · ')}</dd><dt>Closest keys</dt><dd>${nbTxt}</dd></dl>
 <div class="lbl" style="margin-bottom:6px">Chords in this key (click to hear)</div><div class="minibtns">${dia.map((c,k)=>`<button class="btn sm" data-c="${k}"><b>${c.rn}</b> ${c.sym}</button>`).join('')}</div>
 <div class="minibtns"><button class="btn" id="cofScale">▶ Play scale</button><button class="btn" id="cofCad">▶ Play ${mi?'i–iv–v–i':'I–IV–V–I'}</button></div>`;
 $('#cofInfo').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{A.init();playChord(dia[+b.dataset.c].midis,A.ctx.currentTime,{dur:1.3,style:'strum'});});
 $('#cofScale').onclick=()=>{A.init();const t=A.ctx.currentTime;const s=mi?NATMIN:MAJOR;[...s,12].forEach((x,k)=>voice(60+pc+x,{when:t+k*.25,dur:.3}));};
 $('#cofCad').onclick=()=>{A.init();const t=A.ctx.currentTime;[0,3,4,0].forEach((d,k)=>playChord(dia[d].midis,t+k*.7,{dur:.68}));};
 store.set('cof',i);
}
const cq={on:false,i:0,min:false,s:0,t:0,busy:false,timers:[]};
function cofSigTxt(i){return i===0?'no sharps or flats':i<6?`${i} sharp${i>1?'s':''}`:`${12-i} flat${12-i>1?'s':''}`;}
function cofQNew(){let i;do{i=Math.floor(Math.random()*12);}while(i===6||(i===cq.i&&cq.t));cq.i=i;cq.min=Math.random()<.35;cq.busy=false;$('#cofQ').textContent=`Which ${cq.min?'minor':'major'} key has ${cofSigTxt(i)}? Click it on the circle.`;}
function cofQCheck(i,min){if(!cq.on)return false;if(cq.busy)return true;cq.busy=true;cq.t++;const ok=i===cq.i&&min===cq.min;if(ok)cq.s++;stat('circle',ok);
 const nm=cq.min?pretty(COF_MIN[cq.i])+' minor':pretty(COF_MAJ[cq.i])+' major';$('#cofQ').textContent=ok?`✓ Yes: ${nm} has ${cofSigTxt(cq.i)}.`:`✗ It's ${nm}.`;$('#cofQS').textContent=`${cq.s}/${cq.t}`;
 cof.i=cq.i;cof.minor=cq.min;cofRender();setTimeout(()=>{if(cq.on)cofQNew();},ok?1200:2200);return true;}
$('#cofQuiz').onclick=()=>{cq.on=!cq.on;$('#cofQuiz').classList.toggle('on',cq.on);$('#cofQuiz').textContent=cq.on?'Stop quiz':'Key signature quiz';if(cq.on){cq.s=cq.t=0;$('#cofQS').textContent='0/0';cofQNew();}else{$('#cofQ').textContent='';$('#cofQS').textContent='';}};
function cofAroundStop(){cq.timers.forEach(clearTimeout);cq.timers=[];$('#cofAround').textContent='▶ Play around the circle';$('#cofAround').classList.remove('on');}
$('#cofAround').onclick=()=>{if(cq.timers.length){cofAroundStop();return;}A.init();const gap=750;cof.minor=false;
 for(let k=0;k<=12;k++){const i=(cof.i+k)%12;cq.timers.push(setTimeout(()=>{const r=48+pcOf(COF_MAJ[i]);playChord([r,r+4,r+7],A.ctx.currentTime,{dur:.72,style:'strum'});cof.i=i;cof.minor=false;cofRender();},k*gap));}
 cq.timers.push(setTimeout(cofAroundStop,13*gap));$('#cofAround').textContent='■ Stop';$('#cofAround').classList.add('on');};
stoppers.push(cofAroundStop);
cofRender();
hooks.circle={hide(){cofAroundStop();}};
});

