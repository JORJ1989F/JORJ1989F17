// Produced by Jack Orville Rose Jr
/* ================= music theory ================= */
const LET='CDEFGAB', NAT={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const MAJOR=[0,2,4,5,7,9,11], NATMIN=[0,2,3,5,7,8,10];
const MAJ_KEYS=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const MIN_KEYS=['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'];
const KEYLAB=['C','C♯/D♭','D','E♭','E','F','F♯/G♭','G','A♭','A','B♭','B'];
const SHARPN=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const pretty=s=>s[0]+s.slice(1).replace(/#/g,'♯').replace(/b/g,'♭');
const pcOf=n=>{let p=NAT[n[0]];for(const ch of n.slice(1)){if(ch==='#')p++;else if(ch==='b')p--;}return(p+12)%12;};
const mod12=x=>((x%12)+12)%12;
function spellDeg(root,deg,semi){const li=LET.indexOf(root[0]);const L=LET[(li+deg)%7];const tgt=mod12(pcOf(root)+semi);let d=mod12(tgt-NAT[L]);if(d>6)d-=12;return L+(d>0?'#'.repeat(d):'b'.repeat(-d));}
const spellScale=(root,semis)=>semis.map((s,i)=>spellDeg(root,i,s));
function degLabel(d,s){const diff=s-MAJOR[d];return(diff<0?'♭'.repeat(-diff):diff>0?'♯'.repeat(diff):'')+(d+1);}
const isBlack=m=>[1,3,6,8,10].includes(mod12(m));
const mtof=(m,a4=440)=>a4*Math.pow(2,(m-69)/12);
const noteName=m=>SHARPN[mod12(m)]+(Math.floor(m/12)-1);

const SCALES={};
[['ionian','Major (Ionian)','The everyday major scale: bright and settled.'],
 ['dorian','Dorian','A minor scale with a raised 6th. Soulful and a little jazzy.'],
 ['phrygian','Phrygian','A minor scale with a flat 2nd. Dark, with a Spanish or flamenco flavour.'],
 ['lydian','Lydian','A major scale with a raised 4th. Dreamy and floating; common in film music.'],
 ['mixolydian','Mixolydian','A major scale with a flat 7th. The sound of bluesy rock and funk.'],
 ['aeolian','Natural minor (Aeolian)','The plain minor scale: sad and serious.'],
 ['locrian','Locrian','Flat 2nd and flat 5th. Unstable, and rarely used as a home key.']].forEach(([id,name,desc],k)=>{
  SCALES[id]={name,desc,minor:[1,2,5,6].includes(k),notes:[0,1,2,3,4,5,6].map(i=>[i,mod12(MAJOR[(k+i)%7]-MAJOR[k])])};
});
SCALES.harmonic={name:'Harmonic minor',desc:'Natural minor with a raised 7th. Classical drama and Middle-Eastern tension.',minor:true,notes:[[0,0],[1,2],[2,3],[3,5],[4,7],[5,8],[6,11]]};
SCALES.melodic={name:'Melodic minor',desc:'Minor with a raised 6th and 7th. A smooth, jazz-minor sound.',minor:true,notes:[[0,0],[1,2],[2,3],[3,5],[4,7],[5,9],[6,11]]};
SCALES.mpent={name:'Major pentatonic',desc:'Five notes with no half steps. Folk, country and pop melodies.',minor:false,notes:[[0,0],[1,2],[2,4],[4,7],[5,9]]};
SCALES.npent={name:'Minor pentatonic',desc:'The go-to scale for rock and blues solos.',minor:true,notes:[[0,0],[2,3],[3,5],[4,7],[6,10]]};
SCALES.blues={name:'Blues',desc:'Minor pentatonic plus the ♭5 “blue note”.',minor:true,notes:[[0,0],[2,3],[3,5],[4,6],[4,7],[6,10]]};
SCALES.wholetone={name:'Whole tone',desc:'Six notes, all whole steps apart. Dreamy and floating, with no clear home.',minor:false,notes:[[0,0],[1,2],[2,4],[3,6],[4,8],[5,10]]};
SCALES.dimhw={name:'Diminished (half–whole)',desc:'Eight notes alternating half and whole steps. A tense jazz sound over dominant 7♭9 chords.',minor:false,notes:[[0,0],[1,1],[2,3],[2,4],[3,6],[4,7],[5,9],[6,10]]};
SCALES.bebop={name:'Bebop dominant',desc:'Mixolydian with an added major 7th as a passing note, so chord tones land on the beat in fast lines.',minor:false,notes:[[0,0],[1,2],[2,4],[3,5],[4,7],[5,9],[6,10],[6,11]]};
SCALES.hungarian={name:'Hungarian minor',desc:'Harmonic minor with a raised 4th. Two exotic augmented steps give it a dramatic, Eastern European sound.',minor:true,notes:[[0,0],[1,2],[2,3],[3,6],[4,7],[5,8],[6,11]]};
const semisOf=id=>SCALES[id].notes.map(n=>n[1]);

