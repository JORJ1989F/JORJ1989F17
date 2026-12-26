// Produced by Jack Orville Rose Jr
/* ================= 91 FAMOUS PROGRESSIONS ================= */
lazyTool('proglib',()=>{
const PL=[
 ['The “four chords”','Pop','major','I V vi IV','Probably the most-used progression in pop since the 2000s. Starting on I sounds bright; the same loop started on vi sounds sadder.','Let It Be, With or Without You, No Woman No Cry'],
 ['’50s / doo-wop','Pop','major','I vi IV V','The sound of 1950s ballads and doo-wop. Each chord moves smoothly to the next and V pulls straight back to I.','Stand By Me, Earth Angel'],
 ['Pachelbel’s Canon','Classical','major','I V vi iii IV I IV V','From a 1680s canon by Johann Pachelbel. The bass walks down step by step, which is why it fits so many melodies.','Canon in D'],
 ['12-bar blues','Blues','major','I7 I7 I7 I7 IV7 IV7 I7 I7 V7 IV7 I7 V7','The backbone of blues, early rock ’n’ roll and a lot of jazz. Three dominant 7th chords over 12 bars; the last bar (the turnaround) sends you back to the top.','Countless blues and rock ’n’ roll songs'],
 ['Minor blues','Blues','minor','i7 i7 i7 i7 iv7 iv7 i7 i7 VI7 V7 i7 V7','The 12-bar form in a minor key: darker and moodier, popular in jazz and slow blues.','The Thrill Is Gone (a close variant)'],
 ['ii – V – I','Jazz','major','ii7 V7 Imaj7 Imaj7','The most important move in jazz: three chords that roll down the circle of fifths to the home chord. Standards are built from chains of these.','Autumn Leaves, Tune Up'],
 ['Minor ii – V – i','Jazz','minor','iiø7 V7 i7 i7','The minor-key version, with a half-diminished ii and a major V borrowed from harmonic minor.','Autumn Leaves (second half), Blue Bossa'],
 ['Rhythm changes (A section)','Jazz','major','Imaj7 vi7 ii7 V7 Imaj7 vi7 ii7 V7','From George Gershwin’s “I Got Rhythm” (1930). Jazz musicians wrote hundreds of new tunes over these chords.','I Got Rhythm, Oleo, Anthropology'],
 ['Circle progression','Classical','major','I IV vii° iii vi ii V I','Every root falls a fifth (or rises a fourth) through all seven chords of the key. Baroque composers used it for sequences; it still sounds inevitable.','Baroque sequences, Fly Me to the Moon (close variant)'],
 ['Andalusian cadence','Flamenco','minor','i VII VI V','Four chords stepping down to a major V. Heard in flamenco, surf rock and lots of pop.','Hit the Road Jack, Walk Don’t Run'],
 ['Epic minor','Pop','minor','i VI III VII','A minor-key loop that feels big and dramatic. Common in film, games and rock anthems.','Zombie (The Cranberries)'],
 ['Sad pop (vi IV I V)','Pop','major','vi IV I V','The “four chords” started on vi, so the loop feels wistful instead of bright.','Many pop-punk and ballad choruses'],
 ['Royal road (Ōkan)','J-pop','major','IVmaj7 V7 iii7 vi','The 王道進行 “royal road” progression, a favourite in Japanese pop and anime music. It starts away from home and lands on vi, so it keeps pushing forward.','Many J-pop and anime theme songs'],
 ['Mixolydian rock vamp','Rock','major','I bVII IV I','A ♭VII chord borrowed from the Mixolydian mode gives a classic-rock swagger.','Sweet Child o’ Mine (verse), Hey Jude (coda)'],
 ['“Mario” cadence','Rock','major','I bVI bVII I','♭VI to ♭VII to I is a triumphant ending, heard in rock and in video-game fanfares.','Super Mario Bros. course-clear fanfare'],
 ['Major to minor iv','Rock','major','I III IV iv','The major IV turning into a minor iv is instantly bittersweet.','Creep (Radiohead)'],
 ['Line cliché','Jazz','minor','i imaj7 i7 i6','The chord stays the same while one inner note slides down a half step each bar.','My Funny Valentine, the intro of Stairway to Heaven (similar idea)'],
 ['Coltrane changes','Jazz','major','Imaj7 bIII7 bVImaj7 VII7 IIImaj7 V7 Imaj7 Imaj7','John Coltrane’s 1959 system that splits the octave into three equal key centres, each a major third apart. A real workout for improvisers.','Giant Steps, Countdown'],
 ['Backdoor ii – V','Jazz','major','iv7 bVII7 Imaj7 Imaj7','Comes home from a whole step below instead of from V: a softer, soulful resolution.','Lady Bird, many R&B ballads'],
 ['Neo-soul turnaround','R&B','minor','VImaj7 V7 i7 i7','Known as the “Just the Two of Us” progression: lush and smooth, now everywhere in R&B and lo-fi.','Just the Two of Us'],
 ['Dorian vamp','Latin','minor','i7 IV7 i7 IV7','Minor i with a major IV gives the Dorian mode’s bright-but-minor colour. Great for jamming.','Oye Como Va'],
 ['Lydian float','Film','major','I II I II','The major II chord brings in the Lydian ♯4. Film composers use it for wonder and flight.','Film scores for wonder and flying scenes'],
 ['Folk and country I–IV–V','Folk','major','I IV I V','Just three chords, the starting point for folk, country, gospel and early rock.','Countless folk and country songs'],
 ['Amen (plagal) cadence','Classical','major','I IV I IV I','IV to I is the “Amen” at the end of hymns: softer than V to I.','Hymn endings, gospel']];
const pl={sel:0,timers:[],playing:false,hl:-1};
$('#fpCat').innerHTML='<option value="">All styles</option>'+[...new Set(PL.map(p=>p[1]))].map(c=>`<option>${c}</option>`).join('');fillKeys('#fpKey',0);
const plKey=()=>+$('#fpKey').value;
function plChords(i=pl.sel){const p=PL[i],k=plKey(),mode=p[2];return p[3].split(' ').map(tok=>{const half=/ø/.test(tok),c=romanParse(half?tok.replace(/ø7?/,''):tok,k,mode);if(!c)return null;const suf=half?'m7b5':c.suf;const flat=FLAT_KEYS.has(k)||/^[b♭]/.test(tok)||(mode==='minor'&&FLAT_KEYS.has(mod12(k+3)));const sym=nmPc(c.pc,flat)+suf.replace('mmaj7','m(maj7)').replace('m7b5','ø7').replace('dim7','°7').replace('dim','°');return{tok,pc:c.pc,suf,sym,rn:tok.replace(/^b/,'♭').replace('dim','°')};}).filter(Boolean);}
function plList(){const q=$('#fpQ').value.trim().toLowerCase(),cat=$('#fpCat').value;$('#fpList').innerHTML=PL.map((p,i)=>[p,i]).filter(([p])=>(!cat||p[1]===cat)&&(!q||(p.join(' ')).toLowerCase().includes(q))).map(([p,i])=>`<button class="plitem${i===pl.sel?' on':''}" data-i="${i}"><b>${esc(p[0])}</b><span>${esc(p[3].replace(/\bb/g,'♭'))}</span></button>`).join('')||'<p class="muted" style="padding:10px">No matches.</p>';}
function plDet(){const p=PL[pl.sel],ch=plChords();$('#fpDet').innerHTML=`<h3 style="margin-top:0">${esc(p[0])}</h3><p class="muted" style="margin:0 0 8px">${esc(p[1])} · ${p[2]} key</p><div class="prog" id="fpChips">${ch.map((c,i)=>`<div class="chip${i===pl.hl?' on':''}"><b>${esc(c.sym)}</b><span>${esc(c.rn)}</span></div>`).join('')}</div><p style="margin:10px 0 6px">${esc(p[4])}</p><p class="muted" style="margin:0">Heard in: ${esc(p[5])}</p>`;}
function plStop(){pl.timers.forEach(clearTimeout);pl.timers=[];pl.playing=false;pl.hl=-1;$('#fpPlay').textContent='▶ Play';$('#fpPlay').classList.remove('on');plDet();}
function plRun(){A.init();const ch=plChords(),beat=60/Math.max(40,Math.min(220,+$('#fpBpm').value||96)),bar=4*beat,t0=A.ctx.currentTime+.08,inst=$('#fpInst').value||'piano',st=$('#fpStyle').value;
 ch.forEach((c,i)=>{let r=48+c.pc;if(c.pc<4)r+=12;const ms=chordIvs(c.suf).map(x=>r+x);const t=t0+i*bar;playChord(ms,t,{style:st,dur:bar*.96,inst,beat,bass:36+c.pc});if(st!=='arp')playChord(ms,t+2*beat,{style:st,dur:bar*.46,inst,beat,bass:36+c.pc});
  pl.timers.push(setTimeout(()=>{pl.hl=i;[...$('#fpChips').children].forEach((x,j)=>x.classList.toggle('on',j===i));},(t-A.ctx.currentTime)*1000));});
 pl.timers.push(setTimeout(()=>{if(!pl.playing)return;if($('#fpLoop').checked){pl.timers=[];plRun();}else plStop();},(t0+ch.length*bar-A.ctx.currentTime)*1000-30));}
$('#fpPlay').onclick=()=>{if(pl.playing){plStop();return;}pl.playing=true;$('#fpPlay').textContent='■ Stop';$('#fpPlay').classList.add('on');plRun();};
$('#fpList').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const was=pl.playing;plStop();pl.sel=+b.dataset.i;plList();plDet();if(was)$('#fpPlay').click();});
$('#fpQ').addEventListener('input',plList);$('#fpCat').onchange=plList;$('#fpKey').onchange=()=>{const was=pl.playing;plStop();plDet();if(was)$('#fpPlay').click();};
$('#fpCopy').onclick=()=>copyTxt(plChords().map(c=>c.sym).join(' '),'Copied the chords');
$('#fpToSubs').onclick=()=>{plStop();const ch=plChords();show('subs');$('#suIn').value=ch.map(c=>c.sym.replace(/♭/g,'b').replace(/♯/g,'#').replace('ø7','m7b5').replace('°7','dim7').replace('°','dim')).join(' ');$('#suKey').value=PL[pl.sel][2]==='major'?String(plKey()):'auto';$('#suIn').dispatchEvent(new Event('input'));};
$('#fpToCP').onclick=()=>{const p=PL[pl.sel],k=plKey(),ch=plChords(),size=ch.some(c=>chordIvs(c.suf).length>3)?4:3,dia=diatonic(k,p[2],size),degs=[];for(const c of ch){const ivs=chordIvs(c.suf),iv=ivs.join(),d=dia.findIndex(x=>mod12(x.midis[0])===c.pc&&x.midis.map(m=>m-x.midis[0]).slice(0,ivs.length).join()===iv);if(d<0){toast('This one uses chords from outside the key, so try Chord Substitutions instead');return;}degs.push(d);}
 plStop();$('#cKey').value=k;$('#cMode').value=p[2];$('#cType').value=String(size);if($('#cMode').value!==p[2]){toast('The Chord Player can’t load this mode');return;}cs.prog=degs.slice(0,32);cRender();show('chords');toast('Loaded into the Chord Player');};
plList();plDet();stoppers.push(plStop);
hooks.proglib={toggle:()=>$('#fpPlay').click(),hide:plStop};
});

