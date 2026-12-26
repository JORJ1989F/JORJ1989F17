// Produced by Jack Orville Rose Jr
/* ================= 96 GUITAR TAB EDITOR ================= */
lazyTool('tab',()=>{
const TB_T={std:['Standard (E A D G B E)',[40,45,50,55,59,64]],half:['Half step down (E♭)',[39,44,49,54,58,63]],dropd:['Drop D',[38,45,50,55,59,64]],dadgad:['DADGAD',[38,45,50,55,57,62]],openg:['Open G',[38,43,50,55,59,62]],opend:['Open D',[38,45,50,54,57,62]],dropc:['Drop C',[36,43,48,53,57,62]]};
GTR6.forEach(([id,n,m])=>{if(!TB_T[id])TB_T[id]=[n,m];});TUN_MORE.forEach(([,L])=>L.forEach(([id,n,m])=>{if(m.length===6&&!TB_T[id])TB_T[id]=[n,m];}));
$('#tbTune').innerHTML=Object.entries(TB_T).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('');
const PER=8,BPL=4;let tb=store.get('tabCur',null);if(!tb||!Array.isArray(tb.cells))tb={title:'',tune:'std',bpm:100,bars:4,cells:Array.from({length:6},()=>Array(32).fill(''))};
const cur={s:0,c:0,typed:0},play={timers:[],on:false,col:-1};
const tune=()=>TB_T[tb.tune]?TB_T[tb.tune][1]:TB_T.std[1];const strLab=k=>{const m=tune()[5-k],n=SHARPN[mod12(m)];return k===0&&n==='E'?'e':n;};
function tbSave(){store.set('tabCur',tb);tbAscii();}
function tbRender(){const cols=tb.bars*PER;let h='';for(let L=0;L*BPL*PER<cols;L++){const c0=L*BPL*PER,c1=Math.min(cols,c0+BPL*PER);h+=`<div class="tbline" style="grid-template-columns:30px repeat(${c1-c0},minmax(26px,1fr))">`;
 for(let s=0;s<6;s++){h+=`<div class="tbs">${strLab(s)}</div>`;for(let c=c0;c<c1;c++){const v=tb.cells[s][c];h+=`<div class="tbc${c%PER===0?' bl':''}${s===cur.s&&c===cur.c?' cur':''}${c===play.col?' pl':''}" data-s="${s}" data-c="${c}">${v?esc(v):''}</div>`;}}h+='</div>';}
 $('#tbGrid').innerHTML=h;}
function tbAscii(){const cols=tb.bars*PER,lines=[];if(tb.title)lines.push(tb.title);lines.push(`Tuning: ${TB_T[tb.tune][0]}   Tempo: ${tb.bpm} BPM`,'');
 for(let L=0;L*BPL*PER<cols;L++){const c0=L*BPL*PER,c1=Math.min(cols,c0+BPL*PER);const w=[];for(let c=c0;c<c1;c++)w.push(Math.max(1,...tb.cells.map(r=>r[c].length)));
  for(let s=0;s<6;s++){let row=strLab(s).padEnd(2)+'|';for(let c=c0;c<c1;c++){const v=tb.cells[s][c];row+='-'+(v||'').padEnd(w[c-c0],'-');if((c+1)%PER===0)row+='-|';}lines.push(row);}lines.push('');}
 $('#tbPre').textContent=lines.join('\n');return lines.join('\n');}
function setCols(n){tb.cells.forEach(r=>{while(r.length<n)r.push('');r.length=n;});}
function mv(ds,dc){cur.s=Math.max(0,Math.min(5,cur.s+ds));cur.c=Math.max(0,Math.min(tb.bars*PER-1,cur.c+dc));cur.typed=0;tbRender();}
$('#tbGrid').addEventListener('pointerdown',e=>{const c=e.target.closest('[data-s]');if(!c)return;cur.s=+c.dataset.s;cur.c=+c.dataset.c;cur.typed=0;tbRender();setTimeout(()=>$('#tbGrid').focus({preventScroll:true}),0);});
$('#tbGrid').addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,cell=()=>tb.cells[cur.s][cur.c];let used=true;
 if(k==='ArrowLeft')mv(0,-1);else if(k==='ArrowRight')mv(0,1);else if(k==='ArrowUp')mv(-1,0);else if(k==='ArrowDown')mv(1,0);
 else if(k==='Backspace'||k==='Delete'){tb.cells[cur.s][cur.c]='';tbRender();tbSave();}
 else if(/^\d$/.test(k)){const now=performance.now(),v=cell(),seg=(v.match(/(\d+)$/)||[''])[0];if(v.length<6&&/[hpbr\/\\~]$/.test(v))tb.cells[cur.s][cur.c]=v+k;else if(cur.typed&&now-cur.typed<900&&seg.length===1&&+(seg+k)<=24)tb.cells[cur.s][cur.c]=v+k;else tb.cells[cur.s][cur.c]=k;cur.typed=now;A.init();const f=+((tb.cells[cur.s][cur.c].match(/(\d+)$/)||[0,0])[1]);voice(tune()[5-cur.s]+f,{inst:'kguitar',dur:.8,vel:.6});tbRender();tbSave();}
 else if(/^[hpbrx\/\\~]$/i.test(k)){const v=cell();if(v.length<6)tb.cells[cur.s][cur.c]=(k.toLowerCase()==='x'&&!v?'x':v+k.toLowerCase());cur.typed=performance.now();tbRender();tbSave();}
 else if(k===' '){used=false;}else used=false;if(used)e.preventDefault();});
function tbStop(){play.timers.forEach(clearTimeout);play.timers=[];play.on=false;play.col=-1;$('#tbPlay').textContent='▶ Play';$('#tbPlay').classList.remove('on');tbRender();}
$('#tbPlay').onclick=()=>{if(play.on){tbStop();return;}A.init();play.on=true;$('#tbPlay').textContent='■ Stop';$('#tbPlay').classList.add('on');const step=30/Math.max(30,Math.min(260,tb.bpm)),cols=tb.bars*PER;let last=0;for(let c=0;c<cols;c++)if(tb.cells.some(r=>r[c]))last=c;
 const t0=A.ctx.currentTime+.08,start=cur.c<=last?Math.min(cur.c,last):0;for(let c=start;c<=last;c++){const t=t0+(c-start)*step;for(let s=0;s<6;s++){const v=tb.cells[s][c],f=parseInt(v);if(v==='x'||/^x/.test(v)){noiseHit(t,{type:'bandpass',freq:2500,q:1,vol:.15,dec:.03});continue;}if(isNaN(f))continue;let hold=1;while(c+hold<=last&&!tb.cells[s][c+hold]&&hold<8)hold++;voice(tune()[5-s]+f,{inst:'kguitar',when:t,dur:Math.max(step,hold*step)*.98,vel:.6});}
  play.timers.push(setTimeout(()=>{play.col=c;tbRender();const el=$('#tbGrid').querySelector(`[data-c="${c}"]`);if(el&&el.scrollIntoView&&$('#tbGrid').scrollWidth>$('#tbGrid').clientWidth)el.scrollIntoView({block:'nearest',inline:'nearest'});},(t-A.ctx.currentTime)*1000));}
 play.timers.push(setTimeout(tbStop,(t0+(last-start+1)*step-A.ctx.currentTime)*1000+150));};
$('#tbAddBar').onclick=()=>{if(tb.bars>=32){toast('That’s the maximum length');return;}tb.bars++;setCols(tb.bars*PER);tbRender();tbSave();};
$('#tbDelBar').onclick=()=>{if(tb.bars<=1)return;const lastBar=tb.cells.some(r=>r.slice((tb.bars-1)*PER).some(Boolean));if(lastBar&&!$('#tbDelBar').dataset.sure){$('#tbDelBar').dataset.sure=1;$('#tbDelBar').textContent='Remove bar with notes?';setTimeout(()=>{delete $('#tbDelBar').dataset.sure;$('#tbDelBar').textContent='− Bar';},2500);return;}delete $('#tbDelBar').dataset.sure;$('#tbDelBar').textContent='− Bar';tb.bars--;setCols(tb.bars*PER);cur.c=Math.min(cur.c,tb.bars*PER-1);tbRender();tbSave();};
$('#tbInsCol').onclick=()=>{const n=tb.bars*PER;if(tb.cells.some(r=>r[n-1])){tb.bars++;setCols(tb.bars*PER);}tb.cells.forEach(r=>{r.splice(cur.c,0,'');r.length=tb.bars*PER;});tbRender();tbSave();};
$('#tbDelCol').onclick=()=>{tb.cells.forEach(r=>{r.splice(cur.c,1);r.push('');});tbRender();tbSave();};
$('#tbClear').onclick=()=>{if(!$('#tbClear').dataset.sure){$('#tbClear').dataset.sure=1;$('#tbClear').textContent='Clear everything?';setTimeout(()=>{delete $('#tbClear').dataset.sure;$('#tbClear').textContent='Clear';},2500);return;}delete $('#tbClear').dataset.sure;$('#tbClear').textContent='Clear';tb.cells=Array.from({length:6},()=>Array(tb.bars*PER).fill(''));tbRender();tbSave();};
$('#tbTitle').addEventListener('input',e=>{tb.title=e.target.value;tbSave();});$('#tbTune').onchange=e=>{tb.tune=e.target.value;tbRender();tbSave();};$('#tbBpm').addEventListener('change',e=>{tb.bpm=Math.max(30,Math.min(260,+e.target.value||100));tbSave();});
const fname=ext=>(tb.title.trim()||'Guitar tab').replace(/[^\p{L}\p{N} ._-]/gu,'').trim()+ext;
$('#tbCopy').onclick=()=>copyTxt(tbAscii(),'Copied the tab as text');$('#tbTxt').onclick=()=>saveFile(fname('.txt'),new Blob([tbAscii()],{type:'text/plain'}));
$('#tbPdf').onclick=async()=>{try{await loadJsPdf();}catch(e){toast('Couldn’t load the PDF maker; try Save .txt instead');return;}const{jsPDF}=window.jspdf,doc=new jsPDF({unit:'pt',format:'a4'}),txt=tbAscii().split('\n');doc.setFont('courier','normal');let y=56;
 if(tb.title){doc.setFont('courier','bold');doc.setFontSize(16);doc.text(tb.title,40,y);y+=24;txt.shift();doc.setFont('courier','normal');}doc.setFontSize(9.5);txt.forEach(l=>{if(y>800){doc.addPage();y=56;}doc.text(l,40,y);y+=12;});saveFile(fname('.pdf'),doc.output('blob'));};
const saved=()=>store.get('tabs',{})||{};function tbSavedRender(){const S=saved();$('#tbSaved').innerHTML='<option value="">Saved tabs…</option>'+Object.keys(S).sort().map(n=>`<option>${esc(n)}</option>`).join('');}
$('#tbSave').onclick=()=>{const n=tb.title.trim()||'Untitled riff';const S=saved();S[n]=JSON.parse(JSON.stringify(tb));store.set('tabs',S);tbSavedRender();$('#tbSaved').value=n;toast('Saved “'+n+'”');};
$('#tbSaved').onchange=()=>{const S=saved(),n=$('#tbSaved').value;if(!n||!S[n])return;tbStop();tb=JSON.parse(JSON.stringify(S[n]));$('#tbTitle').value=tb.title;$('#tbTune').value=tb.tune;$('#tbBpm').value=tb.bpm;cur.s=0;cur.c=0;tbRender();tbSave();};
$('#tbDel').onclick=()=>{const S=saved(),n=$('#tbSaved').value;if(!n){toast('Pick a saved tab first');return;}delete S[n];store.set('tabs',S);tbSavedRender();toast('Deleted');};
$('#tbTitle').value=tb.title;$('#tbTune').value=tb.tune;$('#tbBpm').value=tb.bpm;if(tb.cells.every(r=>r.every(v=>!v))){[[5,0,'0'],[5,2,'3'],[5,4,'5'],[4,6,'3'],[4,7,'5'],[5,8,'0'],[5,10,'3'],[5,12,'6'],[5,13,'5']].forEach(([s,c,v])=>tb.cells[s][c]=v);}
tbSavedRender();tbRender();tbAscii();stoppers.push(tbStop);
hooks.tab={toggle:()=>$('#tbPlay').click(),hide:tbStop,show(){setTimeout(()=>{if(current==='tab')$('#tbGrid').focus({preventScroll:true});},30);}};
});

