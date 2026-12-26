// Produced by Jack Orville Rose Jr
/* ================= 156 CHORD-SCALE EXPLORER ================= */
lazyTool('chordscale',()=>{
const CT={maj7:['maj7',[0,4,7,11],[['Ionian (major)',[0,2,4,5,7,9,11],[5],'The home sound. The 4th clashes with the 3rd, so pass through it.'],['Lydian',[0,2,4,6,7,9,11],[],'Raised 4th: modern and bright, with no avoid notes.'],['Major pentatonic',[0,2,4,7,9],[],'Five safe notes; impossible to clash.']]],
 '7':['7 (dominant)',[0,4,7,10],[['Mixolydian',[0,2,4,5,7,9,10],[5],'The basic dominant sound; the 4th is the avoid note.'],['Lydian dominant',[0,2,4,6,7,9,10],[],'Raised 4th: the sound of 7♯11 chords and tritone subs.'],['Blues scale',[0,3,5,6,7,10],[],'Bluesy grit: the ♭3 rubs against the chord’s 3rd on purpose.'],['Half-whole diminished',[0,1,3,4,6,7,9,10],[],'Tense and symmetrical: for 7♭9 chords.'],['Whole-tone',[0,2,4,6,8,10],[],'Dreamy and unresolved: for 7♯5 chords.']]],
 '7alt':['7alt',[0,4,10,13,15],[['Altered (super Locrian)',[0,1,3,4,6,8,10],[],'Every tension altered: maximum pull to the next chord.'],['Phrygian dominant',[0,1,4,5,7,8,10],[5],'Spanish/Middle-Eastern flavour; good for 7♭9♭13.']]],
 m7:['m7',[0,3,7,10],[['Dorian',[0,2,3,5,7,9,10],[],'The go-to minor 7th sound: smooth and soulful.'],['Aeolian (natural minor)',[0,2,3,5,7,8,10],[8],'Darker; the ♭6 is an avoid note.'],['Minor pentatonic',[0,3,5,7,10],[],'Five safe notes for any minor 7th.'],['Phrygian',[0,1,3,5,7,8,10],[1,8],'Dark and exotic; the ♭2 and ♭6 clash.']]],
 m7b5:['m7♭5 (half-diminished)',[0,3,6,10],[['Locrian',[0,1,3,5,6,8,10],[1],'The diatonic sound; the ♭2 clashes.'],['Locrian ♮2',[0,2,3,5,6,8,10],[],'From melodic minor: smoother, no avoid notes.']]],
 dim7:['°7 (diminished 7th)',[0,3,6,9],[['Whole-half diminished',[0,2,3,5,6,8,9,11],[],'Eight notes, all chord tones plus a note a whole step above each.']]],
 mMaj7:['m(maj7)',[0,3,7,11],[['Melodic minor',[0,2,3,5,7,9,11],[],'The film-noir sound.'],['Harmonic minor',[0,2,3,5,7,8,11],[8],'Classical and exotic; the ♭6 is an avoid note.']]],
 sus:['7sus4',[0,5,7,10],[['Mixolydian',[0,2,4,5,7,9,10],[4],'Over a sus chord the 4th is fine and the 3rd is the avoid note.'],['Dorian (from the 5th below)',[0,2,3,5,7,9,10],[3],'Gives a modal, open sound.']]],
 maj7s5:['maj7♯5',[0,4,8,11],[['Lydian augmented',[0,2,4,6,8,9,11],[],'From melodic minor: bright and floating.']]]};
fillKeys('#ksRoot',0);$('#ksType').innerHTML=Object.entries(CT).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');const kb=makeKeyboard($('#ksKb'),48,84,kbVoices(()=>'piano'));let sel=0,timers=[];
const r=()=>+$('#ksRoot').value,T=()=>CT[$('#ksType').value];
function list(){$('#ksList').innerHTML=T()[2].map((s,i)=>`<button class="ksitem${i===sel?' on':''}" data-i="${i}"><b>${s[0]}</b><span class="mono">${s[1].map(x=>NM12[mod12(r()+x)]).join(' ')}</span><span>${s[3]}</span>${s[2].length?`<span class="ksav">Avoid: ${s[2].map(x=>NM12[mod12(r()+x)]).join(', ')}</span>`:''}</button>`).join('');hl();}
function hl(){const s=T()[2][sel],ch=T()[1].map(x=>mod12(r()+x)),sc=s[1].map(x=>mod12(r()+x)),av=s[2].map(x=>mod12(r()+x)),L=[],R=[];for(let m=48;m<=84;m++){const p=mod12(m);if(ch.includes(p))R.push(m);else if(sc.includes(p))L.push(m);}kb.highlight(L,R);for(let m=48;m<=84;m++)if(kb.keys[m])kb.keys[m].classList.toggle('avoid',av.includes(mod12(m)));}
function chord(t){A.init();T()[1].forEach(x=>voice(48+r()+x,{when:t,dur:2.2,vel:.35,inst:'epiano'}));voice(36+r(),{when:t,dur:2.2,vel:.6,inst:'bass'});}
$('#ksChord').onclick=()=>{A.init();chord(A.ctx.currentTime+.05);};
$('#ksList').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;sel=+b.dataset.i;list();timers.forEach(clearTimeout);timers=[];A.init();const t0=A.ctx.currentTime+.05,s=T()[2][sel][1].concat(12),st=60/(+$('#ksBpm').value||160);chord(t0);[...s,...s.slice(0,-1).reverse()].forEach((x,i)=>{const m=60+r()+x;voice(m,{when:t0+.3+i*st,dur:st*.9,vel:.5});timers.push(setTimeout(()=>{kb.setDown(m,true);setTimeout(()=>kb.setDown(m,false),st*900);},(t0+.3+i*st-A.ctx.currentTime)*1000));});});
['#ksRoot','#ksType'].forEach(id=>$(id).addEventListener('change',()=>{if(id==='#ksType')sel=0;list();}));list();
hooks.chordscale={hide:relKeys};
});

