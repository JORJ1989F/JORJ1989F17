// Produced by Jack Orville Rose Jr
/* ================= 157 MODAL INTERCHANGE CHART ================= */
lazyTool('interchange',()=>{
const MD=[['Major (Ionian)',[0,2,4,5,7,9,11]],['Dorian',[0,2,3,5,7,9,10]],['Phrygian',[0,1,3,5,7,8,10]],['Lydian',[0,2,4,6,7,9,11]],['Mixolydian',[0,2,4,5,7,9,10]],['Natural minor (Aeolian)',[0,2,3,5,7,8,10]],['Locrian',[0,1,3,5,6,8,10]],['Harmonic minor',[0,2,3,5,7,8,11]],['Melodic minor',[0,2,3,5,7,9,11]]];
const COMMON=new Set(['iv','♭VI','♭VII','♭III','ii°','♭II','iv7','♭VImaj7','♭VII7','♭IIImaj7','iiø7','♭IImaj7','v','v7']);
fillKeys('#miKey',0);let prog=[];const RNU=['I','II','III','IV','V','VI','VII'];
function chordOf(sc,d,size){const ms=[];for(let k=0;k<size;k++){const i=d+2*k;ms.push(sc[i%7]+12*Math.floor(i/7));}const root=ms[0],iv=ms.map(m=>m-root);const third=iv[1],fifth=iv[2],sev=iv[3];let q=third===4?(fifth===8?'+':''):(fifth===6?'°':'m');let suf=q;if(size===4){if(third===4&&fifth===7)suf=sev===11?'maj7':'7';else if(third===3&&fifth===7)suf=sev===11?'m(maj7)':'m7';else if(third===3&&fifth===6)suf=sev===10?'ø7':'°7';else if(third===4&&fifth===8)suf=sev===11?'+maj7':'+7';}
 const acc=root-MAJOR[d];const rn=(acc<0?'♭':acc>0?'♯':'')+(third===3?RNU[d].toLowerCase():RNU[d]);const rnS=rn+(size===4?suf.replace(/^m(?!aj)/,'').replace('m(maj7)','(maj7)'):(q==='°'?'°':q==='+'?'+':''));return{root,iv,suf,rn:rnS};}
function render(){const k=+$('#miKey').value,size=+$('#miSize').value,fl=FLAT_KEYS.has(k)||true;const base=MD[0][1].map((x,d)=>chordOf(MD[0][1],d,size));
 $('#miTab').innerHTML=`<thead><tr><th>Mode</th>${RNU.map(r=>`<th>${r}</th>`).join('')}</tr></thead><tbody>${MD.map(([n,sc],mi)=>`<tr><th>${n}</th>${sc.map((x,d)=>{const c=chordOf(sc,d,size),same=mi===0||(c.root===base[d].root&&c.suf===base[d].suf),com=!same&&$('#miCommon').checked&&COMMON.has(c.rn);return`<td><button class="mic${same?'':' bor'}${com?' com':''}" data-m="${mi}" data-d="${d}"><b>${nmPc(k+c.root,FLAT_KEYS.has(k)||!same)}${c.suf}</b><span>${c.rn}</span></button></td>`;}).join('')}</tr>`).join('')}</tbody>`;}
function ms(mi,d){const k=+$('#miKey').value,c=chordOf(MD[mi][1],d,+$('#miSize').value);let r=48+mod12(k+c.root);if(r>55)r-=12;return{midis:c.iv.map(i=>r+12+i),bass:r,sym:nmPc(k+c.root,true)+c.suf,rn:c.rn};}
$('#miTab').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const c=ms(+b.dataset.m,+b.dataset.d);A.init();playChord(c.midis,A.ctx.currentTime+.02,{dur:1.2,inst:'epiano',bass:c.bass});if(prog.length<16){prog.push(c);chips();}});
function chips(){$('#miProg').innerHTML=prog.length?prog.map((c,i)=>`<div class="chip" data-x="${i}" title="Click to remove"><b>${c.sym}</b><span>${c.rn}</span></div>`).join(''):'<span class="muted">Click chords in the chart to add them.</span>';}
$('#miProg').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(!x)return;prog.splice(+x.dataset.x,1);chips();});
let pt=[];$('#miPlay').onclick=()=>{pt.forEach(clearTimeout);pt=[];if(!prog.length)return;A.init();const b=60/90*2,t0=A.ctx.currentTime+.05;prog.forEach((c,i)=>{playChord(c.midis,t0+i*b,{dur:b*.95,inst:'epiano',bass:c.bass});pt.push(setTimeout(()=>[...$('#miProg').children].forEach((x,j)=>x.classList.toggle('on',j===i)),(t0+i*b-A.ctx.currentTime)*1000));});pt.push(setTimeout(()=>[...$('#miProg').children].forEach(x=>x.classList.remove('on')),(t0+prog.length*b-A.ctx.currentTime)*1000));};
$('#miClear').onclick=()=>{prog=[];chips();};$('#miCopy').onclick=()=>copyTxt(prog.map(c=>c.sym).join(' '),'Copied');
$('#miToSubs').onclick=()=>{if(!prog.length)return;window.location.hash='subs';setTimeout(()=>{$('#suIn').value=prog.map(c=>c.sym.replace(/♭/g,'b').replace(/♯/g,'#').replace('ø7','m7b5').replace('°7','dim7').replace('°','dim')).join(' ');$('#suKey').value=$('#miKey').value;$('#suIn').dispatchEvent(new Event('input'));},120);};
['#miKey','#miSize','#miCommon'].forEach(id=>$(id).addEventListener('change',render));render();chips();
hooks.interchange={};
});

