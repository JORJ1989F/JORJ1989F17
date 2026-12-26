// Produced by Jack Orville Rose Jr
/* ================= 49 MODES EAR TRAINER ================= */
lazyTool('modes',()=>{
const MO=[['ionian','Ionian (major)',6,'the major 7th: plain, happy major'],['dorian','Dorian',5,'the natural 6th: a minor sound with a bright, soulful lift'],['mixolydian','Mixolydian',6,'the flat 7th: a major sound with a bluesy, rock edge'],['aeolian','Aeolian (natural minor)',5,'the flat 6th: plain, sad minor'],['lydian','Lydian',3,'the sharp 4th: a major sound that floats and shimmers'],['phrygian','Phrygian',1,'the flat 2nd: a dark, Spanish-flavoured minor'],['locrian','Locrian',4,'the flat 2nd and flat 5th: unstable and tense'],['harmonic','Harmonic minor',6,'the raised 7th in a minor scale: classical, exotic drama'],['melodic','Melodic minor',5,'the raised 6th and 7th: a smooth, jazzy minor']];
const MO_LV=[4,6,7,9];
const mo={q:null,answered:false,score:0,total:0,streak:0};
const MO_FIG={};[['Arpeggio up and down','0 2 4 6 7 6 4 2 0','epiano',.36],['Signature note highlighted','0 s 0 s 4 s 0','piano',.4],['In thirds','0 2 1 3 2 4 3 5 4 6 5 7','piano',.3],['Scale down','7 6 5 4 3 2 1 0','piano',.36],
 ['Five-note run','0 1 2 3 4 3 2 1 0','piano',.3],['Melody A','0 1 2 s 2 1 0 4 s 4 0','epiano',.38],['Melody B (slow)','4 s 4 2 0 s 0','epiano',.6],['Folk tune shape','0 0 4 4 5 5 4 3 3 2 2 1 1 0','piano',.3],
 ['Bass line','-7 -7 -3 -7 s-7 -3 -7 -7','bass',.4],['Chords','0/2/4 s/s2/s4 0/2/4 s/s2/s4 0/2/4','piano',.9],['Sitar phrase','0 1 2 s 4 s 2 1 0','sitar',.4],['Flute melody','4 5 s 4 2 s 0','flute',.45],
 ['Guitar riff','0 2 4 2 s 2 0 4','nylon',.3],['Organ chords','0/2/4 s/s2/s4 0/2/4','organ',1.1],['Bell melody','7 6 s 4 2 s 0','glock',.4],['Jazz line','0 2 4 6 s 4 2 0','vibes',.25],
 ['Marimba ostinato','0 4 s 4 0 4 s 4 0 4 s 4 0','marimba',.25],['Call and answer','0 2 s 2 0 4 s 7','piano',.35]].forEach(([n,seq,inst,st],i)=>{MO_FIG['f'+i]=[n,seq,INSTR[inst]?inst:'piano',st];$('#moStyle').insertAdjacentHTML('beforeend',`<option value="f${i}">${n}</option>`);});
function moPlay(){const q=mo.q;if(!q)return;A.init();const t=A.ctx.currentTime+.08,r=q.root,sc=SCALES[q.id].notes.map(n=>n[1]),N=d=>r+sc[mod12(d)%7]+12*Math.floor(d/7);
 voice(r-12,{inst:'pad',when:t,dur:6.2,vel:.35});voice(r-5,{inst:'pad',when:t,dur:6.2,vel:.22});
 const F=MO_FIG[$('#moStyle').value];if(F){const[,seq,inst,st]=F,sg=q.sig;seq.split(' ').forEach((tok,i,arr)=>tok.split('/').forEach(x=>{const d=x[0]==='s'?sg+(+x.slice(1)||0):+x;voice(N(d),{inst,when:t+.4+i*st,dur:i===arr.length-1?1.2:st*.95,vel:.55});}));return;}
 if($('#moStyle').value==='scale'){const seq=[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0];seq.forEach((d,i)=>voice(N(d),{when:t+.4+i*.36,dur:.34,vel:.55}));}
 else{const sg=q.sig;const seq=[0,2,4,sg,4,sg,2,0,sg+(sg<3?7:0),7];seq.forEach((d,i)=>voice(N(d),{inst:'epiano',when:t+.4+i*.42,dur:i===9?1.4:.4,vel:.6}));}}
function moNew(){const n=MO_LV[+$('#moLevel').value],pick=MO.slice(0,n)[Math.floor(Math.random()*n)];mo.q={id:pick[0],name:pick[1],sig:pick[2],desc:pick[3],root:55+Math.floor(Math.random()*7)};mo.answered=false;
 $('#moAns').innerHTML=MO.slice(0,n).map(m=>`<button class="btn" data-m="${m[0]}">${m[1]}</button>`).join('');$('#moMsg').textContent='Which mode is this?';$('#moTip').textContent='';$('#moReplay').disabled=false;$('#moHint').disabled=false;moPlay();}
$('#moAns').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||!mo.q||mo.answered)return;mo.answered=true;mo.total++;const ok=b.dataset.m===mo.q.id;stat('modes',ok);
 if(ok){mo.score++;mo.streak++;b.classList.add('good');}else{mo.streak=0;b.classList.add('bad');[...$('#moAns').children].forEach(x=>{if(x.dataset.m===mo.q.id)x.classList.add('good');});}
 const f=SCALES[mo.q.id].notes.map(([d,s])=>degLabel(d,s)).join(' ');$('#moMsg').textContent=ok?`✓ ${mo.q.name}`:`✗ It was ${mo.q.name}`;$('#moTip').textContent=`Signature note: ${mo.q.desc}. Formula: ${f}.`;
 $('#moScore').textContent=mo.score+'/'+mo.total;$('#moStreak').textContent=mo.streak;$('#moCmp').disabled=false;});
$('#moNew').onclick=()=>{$('#moCmp').disabled=true;moNew();};
$('#moCmp').onclick=()=>{const q=mo.q;if(!q)return;A.init();const maj=SCALES[q.id].notes[2][1]===4,par=maj?'ionian':'aeolian',t=A.ctx.currentTime+.08,r=q.root;
 [[par,t],[q.id,t+3.4]].forEach(([id,t0])=>{const sc=SCALES[id].notes.map(n=>n[1]).concat([12]);voice(r-12,{inst:'pad',when:t0,dur:3.2,vel:.3});sc.forEach((s,i)=>voice(r+s,{when:t0+.2+i*.36,dur:.34,vel:.55}));});
 $('#moTip').textContent=`First ${maj?'plain major (Ionian)':'natural minor (Aeolian)'}, then ${q.name}. Listen for ${q.desc.split(':')[0]}.`;};$('#moReplay').onclick=moPlay;
$('#moHint').onclick=()=>{if(!mo.q)return;const s=SCALES[mo.q.id].notes[2][1];$('#moTip').textContent=`Hint: the 3rd is ${s===4?'major, so it is one of Ionian, Lydian or Mixolydian':'minor, so it is one of Dorian, Aeolian, Phrygian or Locrian'}.`;};
hooks.modes={toggle:()=>mo.q&&!mo.answered?moPlay():moNew()};
});

