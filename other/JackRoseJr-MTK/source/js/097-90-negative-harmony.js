// Produced by Jack Orville Rose Jr
/* ================= 90 NEGATIVE HARMONY ================= */
lazyTool('negharm',()=>{
fillKeys('#nhKey',0);
const nh={o:[],n:[]};const nkb=makeKeyboard($('#nhKb'),48,84,kbVoices(()=>'piano'));
const FN=pc=>pretty(FL[pc]||SHARPN[pc]),FNm=m=>FN(mod12(m))+(Math.floor(m/12)-1);
const nhName=ms=>{const nm=chordName(ms);if(!nm)return ms.map(m=>FN(mod12(m))).join('-');const base=nm.split('/')[0],r=/^([A-G][#♯b♭]?)/.exec(base);if(!r)return base;const pc=pcOf(r[1].replace('♯','#').replace('♭','b'));return FN(pc)+base.slice(r[1].length);};
const mir=pc=>mod12(2*(+$('#nhKey').value)+7-pc);
function nhCalc(){const key=+$('#nhKey').value,chords=$('#nhWhat').value==='chords';const toks=$('#nhIn').value.replace(/♭/g,'b').replace(/♯/g,'#').split(/[\s,|]+/).filter(Boolean);nh.o=[];nh.n=[];
 if(chords){toks.forEach(t=>{const c=parseChord(t);if(!c)return;const ms=chordIvs(c.suf).map(i=>60+c.pc+i);const neg=ms.map(m=>{const p=mir(mod12(m));let x=48+p;while(x<55)x+=12;return x;}).sort((a,b)=>a-b);const nm=nhName(neg);nh.o.push({lab:t,ms:ms.map(m=>m>72?m-12:m)});nh.n.push({lab:nm,ms:neg});});
  $('#nhTab').innerHTML=`<thead><tr><th>Chord</th><th>Notes</th><th>→</th><th>Negative</th><th>Notes</th></tr></thead><tbody>${nh.o.map((o,i)=>`<tr><td><b>${esc(o.lab)}</b></td><td class="muted">${o.ms.map(m=>FN(mod12(m))).join(' ')}</td><td>→</td><td><b style="color:var(--accent)">${esc(nh.n[i].lab)}</b></td><td class="muted">${nh.n[i].ms.map(m=>FN(mod12(m))).join(' ')}</td></tr>`).join('')}</tbody>`;}
 else{toks.forEach(t=>{const m=/^([A-Ga-g])([#b]?)(\d)?$/.exec(t);if(!m)return;const p=pcOf(m[1].toUpperCase()+m[2]),oc=m[3]?+m[3]:4,mm=12*(oc+1)+p;nh.o.push({lab:t,ms:[mm]});let nm=2*(12*(oc+1)+key)+7-mm;while(nm<48)nm+=12;while(nm>84)nm-=12;nh.n.push({lab:FNm(nm),ms:[nm]});});
  $('#nhTab').innerHTML=`<thead><tr><th>Note</th><th>→</th><th>Negative</th></tr></thead><tbody>${nh.o.map((o,i)=>`<tr><td><b>${esc(o.lab)}</b></td><td>→</td><td><b style="color:var(--accent)">${esc(nh.n[i].lab)}</b></td></tr>`).join('')}</tbody>`;}
 const k=+$('#nhKey').value;nkb.highlight([mod12(k),mod12(k+7)].flatMap(p=>[48+p,60+p,72+p]).filter(m=>m<=84));}
function nhPlay(list){A.init();const beat=60/Math.max(40,Math.min(200,+$('#nhBpm').value||80)),t=A.ctx.currentTime+.05,chords=$('#nhWhat').value==='chords';list.forEach((c,i)=>{if(chords)playChord(c.ms,t+i*2*beat,{dur:2*beat*.95,inst:'epiano',bass:c.ms[0]});else voice(c.ms[0],{when:t+i*beat,dur:beat*.9,vel:.6});});}
$('#nhPlayO').onclick=()=>nhPlay(nh.o);$('#nhPlayN').onclick=()=>nhPlay(nh.n);$('#nhCopy').onclick=()=>copyTxt(nh.n.map(x=>x.lab).join(' '),'Copied the negative version');
$('#nhIn').addEventListener('input',nhCalc);$('#nhKey').onchange=nhCalc;$('#nhWhat').onchange=()=>{$('#nhIn').value=$('#nhWhat').value==='chords'?'C Am F G7 C':'E4 D4 C4 D4 E4 E4 E4 D4 D4 D4 E4 G4 G4';nhCalc();};
nhCalc();
hooks.negharm={};
});

