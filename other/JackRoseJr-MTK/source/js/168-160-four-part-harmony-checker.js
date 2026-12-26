// Produced by Jack Orville Rose Jr
/* ================= 160 FOUR-PART HARMONY CHECKER ================= */
lazyTool('satb',()=>{
const EX={good:['E5 D5 C5 C5 B4 C5','G4 G4 E4 F4 D4 E4','C4 B3 A3 A3 G3 G3','C3 G2 A2 F2 G2 C3'],bad:['E5 F5 G5 G5 C5','C5 D5 E5 D5 E5','G4 A4 C5 B4 G4','C3 D3 E3 G2 C3']};
const RANGE=[['Soprano',60,81],['Alto',55,74],['Tenor',48,67],['Bass',40,62]];fillKeys('#sbKey',0);
const ids=['#sbS','#sbA','#sbT','#sbB'];
function load(){const v=$('#sbPre').value;if(v==='c')return;EX[v].forEach((l,i)=>$(ids[i]).value=l);$('#sbKey').value='0';check();}
function parseV(s){return s.trim().split(/\s+/).filter(Boolean).map(t=>{const m=/^([A-Ga-g])([#b♯♭]?)(\d)$/.exec(t);return m?12*(+m[3]+1)+pcOf(m[1].toUpperCase()+m[2].replace('♯','#').replace('♭','b')):null;});}
function check(){const V=ids.map(id=>parseV($(id).value)),n=Math.min(...V.map(v=>v.length)),iss=[],bad={};const mark=(v,i,msg)=>{iss.push({i,msg});(bad[v+','+i]=bad[v+','+i]||[]).push(msg);};const k=+$('#sbKey').value,lt=mod12(k+11);
 if(V.some(v=>v.length!==n))iss.push({i:-1,msg:`The voices have different numbers of notes (${V.map(v=>v.length).join(', ')}). Only the first ${n} chords are checked.`});
 for(let i=0;i<n;i++){const c=V.map(v=>v[i]);if(c.some(x=>x==null)){iss.push({i,msg:`Chord ${i+1}: a note couldn’t be read (use names like C4, F#3, Bb2).`});continue;}
  c.forEach((m,v)=>{const[nm,lo,hi]=RANGE[v];if(m<lo||m>hi)mark(v,i,`${nm} out of range (${noteName(m)})`);});
  for(let v=0;v<3;v++)if(c[v]<c[v+1])mark(v,i,`${RANGE[v][0]} crosses below ${RANGE[v+1][0].toLowerCase()}`);
  if(c[0]-c[1]>12)mark(0,i,'More than an octave between soprano and alto');if(c[1]-c[2]>12)mark(1,i,'More than an octave between alto and tenor');
  if(c.filter(m=>mod12(m)===lt).length>1)mark(0,i,`Doubled leading note (${NM12[lt]})`);
  if(i>0){const p=V.map(v=>v[i-1]);if(p.some(x=>x==null))continue;
   for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){const i1=mod12(p[a]-p[b]),i2=mod12(c[a]-c[b]),moved=p[a]!==c[a]&&p[b]!==c[b];if(moved&&i1===7&&i2===7)mark(a,i,`Parallel 5ths: ${RANGE[a][0]} and ${RANGE[b][0].toLowerCase()} (chords ${i} → ${i+1})`);if(moved&&i1===0&&i2===0&&p[a]!==p[b])mark(a,i,`Parallel octaves: ${RANGE[a][0]} and ${RANGE[b][0].toLowerCase()} (chords ${i} → ${i+1})`);}
   if($('#sbHidden').checked){const s=c[0]-p[0],bb=c[3]-p[3],iv=mod12(c[0]-c[3]);if(s*bb>0&&Math.abs(s)>2&&(iv===7||iv===0)&&!(mod12(p[0]-p[3])===iv))mark(0,i,`Hidden ${iv===7?'5th':'octave'} in the outer voices (soprano leaps in similar motion)`);}
   for(let v=0;v<4;v++){if(Math.abs(c[v]-p[v])>12)mark(v,i,`${RANGE[v][0]} leaps more than an octave`);if(Math.abs(c[v]-p[v])===6||Math.abs(c[v]-p[v])===10&&v<3)mark(v,i,`${RANGE[v][0]} leaps a ${Math.abs(c[v]-p[v])===6?'tritone':'7th'}`);}
   if(mod12(p[0])===lt&&mod12(c[0])!==k&&mod12(c[0])!==mod12(lt-2)&&Math.abs(c[0]-p[0])<=2)mark(0,i,'Leading note in the soprano doesn’t rise to the tonic');}}
 $('#sbGrid').style.gridTemplateColumns=`80px repeat(${n},minmax(54px,1fr))`;let h='<div></div>'+Array.from({length:n},(_,i)=>`<div class="arn mono">${i+1}</div>`).join('');RANGE.forEach(([nm],v)=>{h+=`<div class="arl">${nm}</div>`;for(let i=0;i<n;i++){const m=V[v][i],b=bad[v+','+i];h+=`<div class="sbc${b?' bad':''}" title="${b?esc(b.join('; ')):''}">${m!=null?noteName(m):'?'}</div>`;}});$('#sbGrid').innerHTML=h;
 const real=iss.filter(x=>x.i>=0);$('#sbSum').textContent=real.length?`${real.length} issue${real.length>1?'s':''} found`:'No problems found ✓';$('#sbList').innerHTML=iss.length?iss.map(x=>`<li>${x.i>=0?`<b>Chord ${x.i+1}:</b> `:''}${esc(x.msg)}</li>`).join(''):'<li>Clean part-writing: no parallels, crossings, spacing or range problems.</li>';}
let pt=[];$('#sbPlay').onclick=()=>{pt.forEach(clearTimeout);const V=ids.map(id=>parseV($(id).value)),n=Math.min(...V.map(v=>v.length));A.init();const b=.9,t0=A.ctx.currentTime+.05;for(let i=0;i<n;i++)V.forEach((v,k)=>{if(v[i]!=null)voice(v[i],{inst:'organ',when:t0+i*b,dur:b*.95,vel:.28});});};
$('#sbPre').onchange=load;ids.forEach(id=>$(id).addEventListener('input',()=>{$('#sbPre').value='c';check();}));['#sbKey','#sbHidden'].forEach(id=>$(id).addEventListener('change',check));
load();
hooks.satb={toggle:()=>$('#sbPlay').click()};
});

