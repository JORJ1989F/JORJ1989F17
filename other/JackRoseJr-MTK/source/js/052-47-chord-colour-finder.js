// Produced by Jack Orville Rose Jr
/* ================= 47 CHORD COLOUR FINDER ================= */
lazyTool('colour',()=>{
const CF_Q={'':[0,4,7],m:[0,3,7],add9:[0,4,7,14],sus4:[0,5,7],m7:[0,3,7,10],'7':[0,4,7,10],dim7:[0,3,6,9],'7♭9':[0,4,7,10,13],dim:[0,3,6],aug:[0,4,8],maj7:[0,4,7,11],m9:[0,3,7,10,14],maj9:[0,4,7,11,14],'6':[0,4,7,9],'9':[0,4,7,10,14],'m7♭5':[0,3,6,10],'5':[0,7,12],'maj7♯11':[0,4,7,11,18],'m(maj7)':[0,3,7,11],sus2:[0,2,7],'13':[0,4,10,14,21],'6/9':[0,4,7,9,14]};
const CF={bright:[[0,'add9','Home chord with an added 9th: open and shiny'],[5,'','IV major: lifts and opens up'],[2,'','II major (Lydian lift): borrowed sparkle'],[7,'sus4','Vsus4: hopeful, hanging in the air'],[0,'maj7♯11','Lydian home chord: sunlight through glass']],
 dark:[[8,'','♭VI major: a cinematic shadow'],[5,'m','iv minor (borrowed): instant melancholy'],[3,'','♭III: heavy, rock-dark'],[1,'','♭II (Neapolitan): ominous'],[0,'m','Minor home chord: lights off']],
 tense:[[7,'7','V7: wants to resolve home'],[11,'dim7','vii°7: maximum pull'],[7,'7♭9','V7♭9: dramatic, film-score tension'],[6,'dim','♯iv°: chromatic edge'],[0,'aug','Augmented home chord: rising unease']],
 dreamy:[[0,'maj7','Imaj7: a soft glow'],[5,'maj7','IVmaj7: floating'],[2,'m9','ii9: smooth and airy'],[4,'m7','iii7: hazy memory'],[0,'maj9','Imaj9: lush']],
 warm:[[0,'6','I6: vintage warmth'],[5,'6','IV6: gentle and friendly'],[9,'m7','vi7: tender'],[2,'m7','ii7: relaxed'],[7,'9','V9: soulful']],
 bluesy:[[0,'7','I7: the blues home chord'],[5,'7','IV7: the gritty change'],[7,'7','V7: the turnaround'],[10,'','♭VII: rock-blues swagger'],[3,'7','♭III7: back-porch colour']],
 sad:[[9,'m','vi: the relative minor'],[5,'m','iv minor: borrowed heartache'],[4,'m','iii: quiet and wistful'],[2,'m7♭5','iiø7: bittersweet'],[8,'maj7','♭VImaj7: nostalgic']],
 mysterious:[[0,'m(maj7)','Minor-major 7th: spy-film suspense'],[1,'maj7','♭IImaj7: an exotic, Phrygian haze'],[6,'m7♭5','♯ivø7: a door left ajar'],[8,'aug','♭VI augmented: unsettled shimmer'],[0,'sus2','Isus2: neither major nor minor']],
 jazzy:[[2,'m9','ii9: the start of a ii–V'],[7,'13','V13: rich, singing dominant'],[0,'6/9','I6/9: the classic jazz ending'],[9,'7♭9','VI7♭9: pulls strongly to ii'],[1,'7','♭II7: tritone substitute for V']],
 heroic:[[0,'5','Power chord on I: bold and plain'],[10,'','♭VII: the triumphant step'],[8,'','♭VI: epic sweep'],[7,'sus4','Vsus4: the build-up'],[5,'add9','IVadd9: wide and open']]};
const cf={col:'bright'};fillKeys('#cfKey',0);$('#cfInst').value='epiano';
$('#cfCols').innerHTML=Object.keys(CF).map(k=>`<button class="btn" data-c="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('');
const cfKb=makeKeyboard($('#cfKb'),36,84,kbVoices(()=>$('#cfInst').value));
function cfRoot(semi){const k=+$('#cfKey').value,pc=mod12(k+semi),flatKey=[5,10,3,8,1].includes(k)||$('#cfMode').value==='minor';const useF=[1,3,8,10].includes(semi)?true:semi===6?false:flatKey;return(useF?FL:SH)[pc];}
function cfRn(semi,q){const base=DEG_NM[semi],low=/^m(?!aj)|dim|m7♭5/.test(q);let r=low?base.toLowerCase():base;const suf=q==='m'?'':q.startsWith('m')&&!q.startsWith('maj')?q.slice(1):q==='dim'?'°':q==='dim7'?'°7':q==='aug'?'+':q;return r+suf.replace('7♭5','ø7');}
function cfMidis(semi,q){const r=48+mod12(+$('#cfKey').value+semi);return CF_Q[q].map(i=>r+i);}
function cfRender(){document.querySelectorAll('#cfCols .btn').forEach(b=>b.classList.toggle('on',b.dataset.c===cf.col));
 $('#cfCards').innerHTML=CF[cf.col].map(([semi,q,d],i)=>`<div class="cfc"><h4>${pretty(cfRoot(semi))}${q}<span>${esc(cfRn(semi,q))}</span></h4><p>${esc(d)}</p><div class="row"><button class="btn sm" data-p="${i}">▶ Chord</button><button class="btn sm" data-x="${i}">▶ In context</button></div></div>`).join('');}
function cfShow(ms){cfKb.highlight(ms.slice(1),[ms[0]]);}
$('#cfCards').addEventListener('click',e=>{const p=e.target.closest('[data-p]'),x=e.target.closest('[data-x]');if(!p&&!x)return;A.init();const [semi,q]=CF[cf.col][+(p||x).dataset[p?'p':'x']],ms=cfMidis(semi,q),inst=$('#cfInst').value,t=A.ctx.currentTime;cfShow(ms);
 if(p){playChord(ms,t,{dur:1.8,style:'strum',inst});return;}const home=cfMidis(0,$('#cfMode').value==='minor'?'m':'');playChord(home,t,{dur:1.1,style:'strum',inst});playChord(ms,t+1.2,{dur:1.5,style:'strum',inst});playChord(home,t+2.8,{dur:1.6,style:'strum',inst});});
$('#cfCols').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cf.col=b.dataset.c;cfRender();}});
['#cfKey','#cfMode'].forEach(id=>$(id).addEventListener('change',cfRender));
$('#cfCopy').onclick=()=>{const k=KEYLAB[+$('#cfKey').value],L=CF[cf.col].map(([semi,q,d])=>`${cfRoot(semi).replace(/b/g,'♭').replace(/#/g,'♯')}${q} (${cfRn(semi,q)}): ${d}`);copyTxt(`${cf.col[0].toUpperCase()+cf.col.slice(1)} chords in ${k} ${$('#cfMode').value}\n`+L.join('\n'),'Copied the chord list');};
cfRender();
hooks.colour={};
});

