// Produced by Jack Orville Rose Jr
/* ================= 43 HARMONIC ANALYZER ================= */
const HA_EX=['C Am F G7','C E7 Am F Fm C G7 C','G D/F# Em C D','Am F C G','Dm7 G7 Cmaj7 A7 Dm7 G7 C','C Bb F C','D A Bm G A7 D','Em C G D B7 Em','F Dm Gm C7 F D7 Gm C7 F','C Ab Bb C'];
['G D Em C','D A Bm G','A E F#m D','E B C#m A','C G Am Em F C F G','D A Bm F#m G D G A','F C Dm Bb','Em C G D','C F G F','G C D C','D G A G','E A B A','A D E D','C Am Dm G','G Em Am D','F Dm Gm C','Bb Gm Cm F','C F Am G','D Bm G A','C G/B Am G F C/E Dm G','C C/B Am Am/G F G C','G G/F# Em Em/D C D G','Am Am/G D/F# F E','Dm Dm/C Bb A7','Em D C B7','Am G F E','Dm C Bb A','Bm A G F#','D C G D','G F C G','A G D A','E D A E','C Eb Bb F','Em G D A','Am C G D','C E Am C7 F Fm C','F G Em Am','Dm7 G7 Cmaj7 Fmaj7 Bm7b5 E7 Am','Cmaj7 Am7 Dm7 G7','Fmaj7 Em7 Dm7 Cmaj7','Am7 D7 Gmaj7 Cmaj7 F#m7b5 B7 Em','Bbmaj7 Gm7 Cm7 F7','Ebmaj7 Cm7 Fm7 Bb7','Cm7 F7 Bbmaj7 Ebmaj7 Am7b5 D7 Gm','Dm7b5 G7 Cm','Em7b5 A7 Dm','Bm7b5 E7 Am','C A7 Dm G7','C C7 F Fm C G7 C','G B7 Em G7 C Cm G D7 G','F A7 Dm F7 Bb Bbm F C7 F','C Cmaj7 C7 F','Am Am/G# Am/G D/F#','D Dmaj7 D7 G','C C+ C6 C7','A7 D7 A7 A7 D7 D7 A7 A7 E7 D7 A7 E7','E7 A7 E7 E7 A7 A7 E7 E7 B7 A7 E7 B7','G7 C7 G7 G7 C7 C7 G7 E7 Am7 D7 G7 D7','F7 Bb7 F7 Cm7 F7 Bb7 Bdim7 F7 D7 Gm7 C7 F7 C7','Am7 Dm7 Am7 Am7 Dm7 Dm7 Am7 Am7 F7 E7 Am7 E7','C C/E F F#dim7 C/G A7 Dm7 G7 C','F Bb/F F C/E Dm C Bb C','C F/C C G/B Am F G C','Bb Eb/Bb Bb F/A Gm Eb F Bb','C F G7 C','C Am F G7 C','C Dm G7 C','C F Dm G7 C','Am Dm E7 Am','Am E7 Am Dm E7 Am','Dm A7 Dm Gm A7 Dm','C G7/D C/E F G C','C C#dim7 Dm7 G7','C Ebdim7 Dm7 G7','C F F#dim7 C/G A7 Dm7 G7 C','Dm7 G7','G F','Em F','C D','Am D','Am G','C Ab C E','C Eb Ab Bb','C Fm C Fm','C Bb Ab G','E G A E','A C D A','C G Am F C G F F','Ebmaj7 Dm7 Cm7 Bbmaj7','Dm9 G13 Cmaj9','Abmaj7 G7 Cm7','Cmaj7 E7 Am7 C7 Fmaj7 Fm6 Cmaj7','Cmaj7 Eb7 Abmaj7 B7 Emaj7 G7 Cmaj7','Bb G7 Cm7 F7 Bb G7 Cm7 F7','Bb Bb7 Eb Ebm Bb F7 Bb','Dm7 Db7 Cmaj7','Fm7 Bb7 Cmaj7','Gsus4 G Csus2 C','Dsus4 D Asus4 A'].forEach(x=>{if(!HA_EX.includes(x))HA_EX.push(x);});
$('#haKey').innerHTML='<option value="auto">Auto-detect</option>'+[0,1,2,3,4,5,6,7,8,9,10,11].flatMap(k=>[`<option value="${k},major">${pretty(MAJ_KEYS[k])} major</option>`,`<option value="${k},minor">${pretty(MIN_KEYS[k])} minor</option>`]).join('');
$('#haEx').innerHTML='<option value="">Choose…</option>'+HA_EX.map(x=>`<option>${x}</option>`).join('');
const DEG_NM=['I','♭II','II','♭III','III','IV','♯IV','V','♭VI','VI','♭VII','VII'];
function haQual(suf){const iv=chordIvs(suf).map(mod12),s=new Set(iv);const t=s.has(4)&&s.has(8)&&!s.has(7)?'aug':s.has(3)&&s.has(6)&&!s.has(7)?'dim':(s.has(3)&&!s.has(4))?'min':/sus/.test(suf)?'sus':'maj';const sev=s.has(11)?'maj7':s.has(10)?'7':t==='dim'&&s.has(9)?'dim7':null;return{t,sev};}
function haDia(k,mode){const sc=mode==='major'?MAJOR:NATMIN;return[0,1,2,3,4,5,6].map(d=>{const r=mod12(k+sc[d]),i3=mod12(sc[(d+2)%7]-sc[d]),i5=mod12(sc[(d+4)%7]-sc[d]),i7=mod12(sc[(d+6)%7]-sc[d]);const t=i3===4&&i5===7?'maj':i3===3&&i5===7?'min':i3===3&&i5===6?'dim':'aug';return{d,r,t,sev:i7===11?'maj7':i7===10?(t==='dim'?'ø':'7'):null};});}
function haRn(base,t,sev,suf){let r=t==='min'||t==='dim'?base.toLowerCase():base;if(t==='dim')r+=sev==='7'?'ø7':sev==='dim7'?'°7':'°';else if(t==='aug')r+='+';if(t!=='dim'&&sev)r+=sev==='maj7'?'maj7':'7';if(t==='sus')r+='sus';if(/9/.test(suf)&&sev)r=r.replace(/7$/,'9');return r;}
const FUNC={major:['Tonic: home','Pre-dominant: leads toward V','Tonic colour (weak)','Pre-dominant: leads toward V','Dominant: pulls back to I','Tonic colour: the relative minor','Dominant: leading-tone chord'],minor:['Tonic: home','Pre-dominant','Relative major colour','Pre-dominant: leads toward v/V','Dominant (minor v is soft)','Subdominant colour','Leads back to i or to III']};
function haAnalyze(chs,k,mode){const dia=haDia(k,mode),par=haDia(k,mode==='major'?'minor':'major'),out=[];
 chs.forEach((c,i)=>{const q=haQual(c.suf),semi=mod12(c.pc-k);let o={c,q,kind:'x',rn:haRn(DEG_NM[semi],q.t,q.sev,c.suf),fn:'Chromatic chord'};
  const dd=dia.find(x=>x.r===c.pc&&(x.t===q.t||(q.t==='sus'&&x.t!=='dim')));
  const sevOk=dd&&(!q.sev||q.sev===dd.sev||(dd.sev==='ø'&&q.sev==='7'));
  if(dd&&sevOk){o.kind='d';o.rn=haRn(RN[dd.d],dd.t,q.sev==='7'&&dd.t==='dim'?'7':q.sev,c.suf);o.fn=FUNC[mode][dd.d];}
  else if(mode==='minor'&&semi===7&&q.t==='maj'){o.kind='d';o.rn=haRn('V',q.t,q.sev,c.suf);o.fn='Dominant (from harmonic minor): strong pull to i';}
  else if(mode==='minor'&&semi===11&&q.t==='dim'){o.kind='d';o.rn=haRn('VII',q.t,q.sev,c.suf).replace('vii','vii');o.fn='Leading-tone chord (harmonic minor)';}
  else{const tgt=dia.find(x=>x.t!=='dim'&&x.d!==0&&mod12(x.r+7)===c.pc);
   if(tgt&&q.t==='maj'&&(!q.sev||q.sev==='7')){const tr=haRn(RN[tgt.d],tgt.t,null,'');o.kind='s';o.rn=`${q.sev?'V7':'V'}/${tr}`;const nx=chs[i+1];o.fn=`Secondary dominant: points to ${tr}${nx&&nx.pc===tgt.r?' (and resolves there next)':''}`;}
   else{const pd=par.find(x=>x.r===c.pc&&x.t===q.t);if(pd){o.kind='b';o.fn=`Borrowed from ${pretty((mode==='major'?MIN_KEYS:MAJ_KEYS)[k])} ${mode==='major'?'minor':'major'}`;}
    else if(semi===1&&q.t==='maj'){o.kind='b';o.fn='Neapolitan (♭II): dark pre-dominant';}}}
  out.push(o);});return out;}
function haScore(chs,k,mode){let s=0;const an=haAnalyze(chs,k,mode);an.forEach(o=>{s+=o.kind==='d'?2:o.kind==='s'?1:o.kind==='b'?.7:0;});const tq=mode==='major'?'maj':'min',f=haQual(chs[0].suf),l=haQual(chs[chs.length-1].suf);
 if(chs[0].pc===k&&f.t===tq)s+=1.5;if(chs[chs.length-1].pc===k&&l.t===tq)s+=1.5;return s;}
const ha={chs:[],an:[],k:0,mode:'major'};
function haCad(an,i,k,mode){if(i<1)return'';const a=an[i-1],b=an[i],sa=mod12(a.c.pc-k),sb=mod12(b.c.pc-k),tq=mode==='major'?'maj':'min',isI=sb===0&&b.q.t===tq,last=i===an.length-1;
 if((sa===7&&a.q.t==='maj'||sa===11&&a.q.t==='dim')&&isI)return'Perfect cadence (V → I)';if(sa===5&&isI)return'Plagal cadence (IV → I)';
 if(sa===7&&a.q.t==='maj'&&((mode==='major'&&sb===9)||(mode==='minor'&&sb===8)))return'Deceptive cadence (V → vi)';if(last&&sb===7&&b.q.t==='maj')return'Half cadence (ends on V)';return'';}
function haRender(){const toks=$('#haIn').value.split(/[\s,|]+/).filter(Boolean),chs=[],bad=[];toks.forEach(t=>{const c=parseChord(t);if(c){c.tok=t;chs.push(c);}else bad.push(t);});ha.chs=chs;
 if(!chs.length){$('#haTab').innerHTML='';$('#haKeyOut').textContent='Type some chords above.';return;}
 let k,mode;if($('#haKey').value==='auto'){let best=-1;for(let kk=0;kk<12;kk++)for(const md of['major','minor']){const sc=haScore(chs,kk,md);if(sc>best+1e-9){best=sc;k=kk;mode=md;}}}else{[k,mode]=$('#haKey').value.split(',');k=+k;}
 ha.k=k;ha.mode=mode;ha.an=haAnalyze(chs,k,mode);
 $('#haKeyOut').innerHTML=`Key: <span style="color:var(--accent)">${pretty((mode==='major'?MAJ_KEYS:MIN_KEYS)[k])} ${mode}</span>${bad.length?` <span class="muted" style="font-size:14px">(skipped: ${esc(bad.join(' '))})</span>`:''}`;
 const TAG={d:['d','Diatonic'],s:['s','Secondary dominant'],b:['b','Borrowed'],x:['x','Chromatic']};
 ha.an.forEach((o,i)=>{o.cad=haCad(ha.an,i,k,mode);});
 $('#haTab').innerHTML=`<thead><tr><th>Chord</th><th>Roman numeral</th><th>What it does</th><th>Cadence</th></tr></thead><tbody>${ha.an.map((o,i)=>`<tr data-i="${i}"><td class="ch">${esc(o.c.tok)}</td><td class="rn">${esc(o.rn)}</td><td><span class="tag ${TAG[o.kind][0]}">${TAG[o.kind][1]}</span><br>${esc(o.fn)}</td><td>${o.cad?`<span class="tag d" style="background:#2a2a2a;color:var(--accent)">${esc(o.cad)}</span>`:''}</td></tr>`).join('')}</tbody>`;}
$('#haCopy').onclick=()=>{if(!ha.an.length){toast('Type some chords first');return;}const w=Math.max(...ha.an.map(o=>o.c.tok.length))+2,rw=Math.max(...ha.an.map(o=>o.rn.length))+2;copyTxt(`Key: ${(ha.mode==='major'?MAJ_KEYS:MIN_KEYS)[ha.k]} ${ha.mode}\n`+ha.an.map(o=>o.c.tok.padEnd(w)+o.rn.padEnd(rw)+o.fn+(o.cad?` [${o.cad}]`:'')).join('\n'),'Copied the analysis');};
$('#haIn').addEventListener('input',haRender);$('#haKey').onchange=haRender;$('#haEx').onchange=e=>{if(e.target.value){$('#haIn').value=e.target.value;$('#haKey').value='auto';haRender();}e.target.value='';};
const haBeat=()=>60/Math.max(40,Math.min(200,+$('#haBpm').value||96));
const haClock=new Clock(()=>haBeat(),(s,t)=>{const per=+$('#haPer').value;if(s%per)return;const n=ha.chs.length;if(!n)return;const i=s/per;if(i>=n){if(!ha.end){ha.end=true;setTimeout(()=>haClock.stop(),Math.max(0,(t-A.ctx.currentTime)*1000)+50);}return;}
 const c=ha.chs[i],r=48+c.pc,ms=chordIvs(c.suf).map(x=>r+x);playChord(ms,t,{dur:per*haBeat()*.95,style:'strum',inst:'epiano'});if(c.bass!=null)voice(36+c.bass,{inst:'bass',when:t,dur:per*haBeat()*.9,vel:.7});});
haClock.onVisual=s=>{const per=+$('#haPer').value;if(s%per)return;const i=s/per;document.querySelectorAll('#haTab tbody tr').forEach((r,k)=>r.classList.toggle('on',k===i));};
haClock.onStop=()=>document.querySelectorAll('#haTab tr.on').forEach(r=>r.classList.remove('on'));
{const o=haClock.start.bind(haClock);haClock.start=()=>{ha.end=false;o();};}
const haToggle=bindPlay(haClock,$('#haPlay'),'▶ Play');
haRender();
hooks.harm={toggle:haToggle};

