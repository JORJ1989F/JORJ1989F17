// Produced by Jack Orville Rose Jr
/* ================= 94 TWELVE-TONE MATRIX ================= */
lazyTool('tonerow',()=>{
const tt={row:null,M:null,timers:[]};
function ttParse(){const toks=$('#ttIn').value.replace(/[,;]/g,' ').trim().split(/\s+/).filter(Boolean),out=[];for(const t of toks){let v=null;if(/^\d+$/.test(t))v=+t;else if(t==='t'||t==='T')v=10;else if(t==='e')v=11;else if(/^[A-Ga-g][#b♯♭]?$/.test(t))v=pcOf(t[0].toUpperCase()+(t[1]||'').replace('♯','#').replace('♭','b'));if(v==null||v>11)return{err:`“${t}” isn’t a note name or a number from 0 to 11.`};out.push(v);}
 if(out.length!==12)return{err:`The row has ${out.length} notes; it needs exactly 12.`};const miss=[...Array(12).keys()].filter(p=>!out.includes(p));if(miss.length)return{err:`Each note must appear once. Missing: ${miss.map(p=>SHARPN[p]).join(', ')}.`};return{row:out};}
const lab=v=>$('#ttShow').value==='d'?(v===10?'t':v===11?'e':String(v)):SHARPN[v];
function ttRender(){const r=ttParse();if(r.err){$('#ttMsg').textContent=r.err;$('#ttMsg').style.color='var(--danger)';$('#ttMat').innerHTML='';tt.M=null;return;}tt.row=r.row;const r0=r.row[0],I=r.row.map(p=>mod12(2*r0-p));tt.M=I.map(ip=>r.row.map(p=>mod12(p+ip-r0)));
 const ivs=r.row.slice(1).map((p,i)=>mod12(p-r.row[i])),ai=new Set(ivs).size===11;$('#ttMsg').style.color='';$('#ttMsg').textContent=`Valid row. Intervals: ${ivs.join(' ')}${ai?' · an all-interval row (every interval appears once)':''}`;
 const rel=v=>mod12(v-r0),D=$('#ttShow').value==='d';let h=`<tr><th></th>${tt.M[0].map((v,j)=>`<th class="ttl" data-f="I" data-n="${j}">I${rel(v)}</th>`).join('')}<th></th></tr>`;
 tt.M.forEach((row,i)=>{h+=`<tr><th class="ttl" data-f="P" data-n="${i}">P${rel(row[0])}</th>${row.map((v,j)=>`<td data-c="${i},${j}"${i===j?' class="dg"':''}>${D?lab(rel(v)):lab(v)}</td>`).join('')}<th class="ttl" data-f="R" data-n="${i}">R${rel(row[0])}</th></tr>`;});
 h+=`<tr><th></th>${tt.M[0].map((v,j)=>`<th class="ttl" data-f="RI" data-n="${j}">RI${rel(v)}</th>`).join('')}<th></th></tr>`;$('#ttMat').innerHTML=h;}
function ttStop(){tt.timers.forEach(clearTimeout);tt.timers=[];document.querySelectorAll('#ttMat td.on,#ttMat th.on').forEach(x=>x.classList.remove('on'));$('#ttNow').textContent='';}
function ttPlay(f,n,th){if(!tt.M)return;ttStop();A.init();const cells=[...Array(12).keys()].map(k=>f==='P'||f==='R'?[n,k]:[k,n]);if(f==='R'||f==='RI')cells.reverse();th.classList.add('on');$('#ttNow').textContent=th.textContent;
 const beat=60/Math.max(40,Math.min(300,+$('#ttBpm').value||120)),t0=A.ctx.currentTime+.06,inst=$('#ttInst').value||'piano',wide=$('#ttWide').checked;
 cells.forEach(([i,j],k)=>{const pc=tt.M[i][j],m=wide?48+pc+12*[1,0,2,1,0,1,2,0,1,2,1,0][k]:60+pc,t=t0+k*beat;voice(m,{inst,when:t,dur:beat*.9,vel:.55});tt.timers.push(setTimeout(()=>{document.querySelectorAll('#ttMat td.on').forEach(x=>x.classList.remove('on'));const td=$('#ttMat').querySelector(`[data-c="${i},${j}"]`);if(td)td.classList.add('on');},(t-A.ctx.currentTime)*1000));});
 tt.timers.push(setTimeout(ttStop,(t0+12*beat-A.ctx.currentTime)*1000+200));}
$('#ttMat').addEventListener('click',e=>{const th=e.target.closest('.ttl');if(th)ttPlay(th.dataset.f,+th.dataset.n,th);});
$('#ttIn').addEventListener('input',()=>{ttStop();ttRender();});$('#ttShow').onchange=ttRender;$('#ttStop').onclick=ttStop;
$('#ttRand').onclick=()=>{const a=[...Array(12).keys()];for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}$('#ttIn').value=a.map(p=>SHARPN[p].replace('♯','#')).join(' ');ttStop();ttRender();};
$('#ttAll').onclick=()=>{$('#ttIn').value='F E C A G D Ab Db Eb Gb Bb B';ttStop();ttRender();toast('Alban Berg’s all-interval row from the Lyric Suite');};
$('#ttCopy').onclick=()=>{if(!tt.M)return;const r0=tt.row[0],D=$('#ttShow').value==='d';copyTxt(tt.M.map(row=>row.map(v=>(D?lab(mod12(v-r0)):lab(v)).padEnd(3)).join('')).join('\n'),'Copied the matrix');};
ttRender();stoppers.push(ttStop);
hooks.tonerow={hide:ttStop};
});

