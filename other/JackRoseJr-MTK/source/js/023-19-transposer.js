// Produced by Jack Orville Rose Jr
/* ================= 19 TRANSPOSER ================= */
const SH=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],FL=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const EASY=new Set(['C','A','G','E','D','Am','Em','Dm','A7','B7','C7','D7','E7','G7','Am7','Dm7','Em7','Cmaj7','Fmaj7','Amaj7','Dmaj7','Gmaj7','Asus2','Asus4','Dsus2','Dsus4','Esus4','Cadd9','Gadd9','E5','A5','D5']);
const CH_RE=/^([A-G])([#b♯♭]?)((?:maj|min|dim|aug|sus|add|alt|m|M|[0-9]|[+\-°øΔ()#b♯♭])*)(?:\/([A-G])([#b♯♭]?))?$/;
const accPc=(L,a)=>mod12(NAT[L]+(a==='#'||a==='♯'?1:a==='b'||a==='♭'?-1:0));
const NV=['1','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];
function tpSimpSuf(s){if(!$('#tpSimp').checked)return s;return /dim7|°7/.test(s)?'°7':/dim|°/.test(s)?'°':/aug|\+/.test(s)?'+':/^5$/.test(s)?'5':isMinorSuf(s)||/ø|m7b5|m7♭5/.test(s)?'m':'';}
function tpFmt(c,shift,names){const suf=tpSimpSuf(c.suf),bass=$('#tpSimp').checked?null:c.bass;if(tp.nash!=null)return NV[mod12(c.pc-tp.nash)]+suf+(bass!=null?'/'+NV[mod12(bass-tp.nash)]:'');return names[mod12(c.pc+shift)]+suf+(bass!=null?'/'+names[mod12(bass+shift)]:'');}
const parseChord=tok=>{const m=CH_RE.exec(tok);return m?{pc:accPc(m[1],m[2]),suf:m[3]||'',bass:m[4]?accPc(m[4],m[5]):null}:null;};
const isMinorSuf=s=>/^(m(?!aj)|min|-)/.test(s);
function isChordLine(line){const t=line.trim().split(/\s+/).filter(Boolean);if(!t.length)return false;const n=t.filter(x=>parseChord(x)).length;const neutral=t.filter(x=>/^[|:%x.\-\/]+$/.test(x)).length;return n>0&&n/Math.max(1,t.length-neutral)>=.6;}
function tLine(line,shift,names){let out='',debt=0;
 for(const p of line.split(/(\s+)/)){if(!p)continue;
  if(/^\s+$/.test(p)){let len=p.length;if(debt>0){const take=Math.min(debt,len-1);len-=take;debt-=take;}else if(debt<0){len-=debt;debt=0;}out+=' '.repeat(len);continue;}
  const c=parseChord(p);if(!c){out+=p;continue;}const nt=tp.fmt?tpFmt(c,shift,names):names[mod12(c.pc+shift)]+c.suf+(c.bass!=null?'/'+names[mod12(c.bass+shift)]:'');debt+=nt.length-p.length;out+=nt;}
 return out;}
const tpChords=text=>{const out=[];text.split('\n').forEach(l=>{if(isChordLine(l))l.trim().split(/\s+/).forEach(x=>{const c=parseChord(x);if(c)out.push(c);});});return out;};
function tpNames(pc,minor){const a=$('#tpAcc').value;if(a==='sharp')return SH;if(a==='flat')return FL;return(minor?[2,7,0,5,10,3]:[5,10,3,8,1]).includes(pc)?FL:SH;}
const TP_SAMPLE='[Verse]\nG          D          Em         C\nSample words for the first line here\nG          D          C\nAnd a second sample line below\n\n[Chorus]\nC      G/B      Am7      D\nEm     C        G        D';
const tp={shift:0,handles:[],nash:null,fmt:false};
$('#tpIn').value=store.get('tpIn',TP_SAMPLE);
fillKeys('#tpTo',0);
$('#tpCapo').innerHTML=Array.from({length:10},(_,i)=>`<option value="${i}">${i?'Capo '+i:'No capo'}</option>`).join('');
function tpRender(){
 const text=$('#tpIn').value;store.set('tpIn',text);const chords=tpChords(text),first=chords[0],capo=+$('#tpCapo').value;
 $('#tpSemi').textContent=(tp.shift>0?'+':'')+tp.shift;
 if(!first){$('#tpFrom').textContent='?';$('#tpOut').textContent=text;$('#tpOutLab').textContent='Transposed (no chords found)';$('#tpEasy').innerHTML='<span class="muted">No chord lines found.</span>';return;}
 const minor=isMinorSuf(first.suf),newPc=mod12(first.pc+tp.shift),names=tpNames(newPc,minor),kn=pretty(names[newPc])+(minor?'m':'');
 $('#tpFrom').textContent=pretty((minor?MIN_KEYS:MAJ_KEYS)[first.pc])+(minor?'m':'');$('#tpTo').value=newPc;
 const nash=$('#tpNash').checked;tp.nash=nash?first.pc:null;tp.fmt=true;
 $('#tpOut').textContent=text.split('\n').map(l=>isChordLine(l)?tLine(l,tp.shift-capo,capo?SH:names):l).join('\n');tp.fmt=false;tp.nash=null;
 $('#tpOutLab').textContent=nash?`Nashville numbers (1 = ${kn})`:capo?`Shapes to play with capo ${capo} (sounds in ${kn})`:`Transposed to ${kn}`;
 const sc=[];for(let c=0;c<=7;c++)sc.push({c,n:chords.filter(ch=>EASY.has(SH[mod12(ch.pc+tp.shift-c)]+tpSimpSuf(ch.suf))).length});
 sc.sort((a,b)=>b.n-a.n||a.c-b.c);
 $('#tpEasy').innerHTML=sc.slice(0,3).map(x=>`<button class="btn${x.c===capo?' on':''}" data-capo="${x.c}">${x.c?'Capo '+x.c:'No capo'}: ${x.n} of ${chords.length} chords are easy shapes</button>`).join('');}
const tpShift=d=>{tp.shift=mod12(tp.shift+d+5)-5;tpRender();};
$('#tpUp').onclick=()=>tpShift(1);$('#tpDn').onclick=()=>tpShift(-1);
$('#tpTo').onchange=e=>{const f=tpChords($('#tpIn').value)[0];if(!f)return;tp.shift=mod12(+e.target.value-f.pc+5)-5;tpRender();};
$('#tpIn').addEventListener('input',tpRender);$('#tpAcc').onchange=tpRender;$('#tpNash').onchange=tpRender;$('#tpSimp').onchange=tpRender;$('#tpCapo').onchange=tpRender;
$('#tpEasy').addEventListener('click',e=>{const b=e.target.closest('[data-capo]');if(b){$('#tpCapo').value=b.dataset.capo;tpRender();}});
$('#tpCopy').onclick=()=>copyTxt($('#tpOut').textContent,'Copied the chord sheet');
function chordIvs(suf){const s=suf.replace(/[()]/g,'');let iv=[0,4,7];if(isMinorSuf(s))iv=[0,3,7];if(/dim|°/.test(s))iv=[0,3,6];if(/aug|\+/.test(s))iv=[0,4,8];if(/sus2/.test(s))iv=[0,2,7];else if(/sus/.test(s))iv=[0,5,7];
 if(/maj7|M7|Δ/.test(s))iv=[...iv,11];else if(/dim7|°7/.test(s))iv=[0,3,6,9];else if(/ø|m7b5|m7♭5/.test(s))iv=[0,3,6,10];else if(/7|9|11|13/.test(s))iv=[...iv,10];
 if(/6/.test(s)&&!/7/.test(s))iv=[...iv,9];if(/9/.test(s))iv=[...iv,14];return iv;}
function tpStop(){tp.handles.forEach(h=>h.stop());tp.handles=[];}
$('#tpPlay').onclick=()=>{tpStop();A.init();const t0=A.ctx.currentTime+.05;tpChords($('#tpIn').value).slice(0,48).forEach((c,k)=>{const r=48+mod12(c.pc+tp.shift),t=t0+k*.9;
 chordIvs(c.suf).forEach((i,j)=>tp.handles.push(voice(r+i,{inst:'pluck',when:t+j*.03,dur:.85,vel:.5})));
 tp.handles.push(voice(c.bass!=null?36+mod12(c.bass+tp.shift):r-12,{inst:'pluck',when:t,dur:.85,vel:.6}));});};
stoppers.push(tpStop);
tpRender();
hooks.transpose={};

