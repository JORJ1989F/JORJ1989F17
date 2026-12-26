// Produced by Jack Orville Rose Jr
/* ================= 144 ONE-MINUTE CHORD CHANGES ================= */
lazyTool('changes',()=>{
const ks=Object.keys(OPEN_CH);$('#ocA').innerHTML=ks.map(k=>`<option>${k}</option>`).join('');$('#ocB').innerHTML=$('#ocA').innerHTML;$('#ocA').value='C';$('#ocB').value='G';
const oc={on:false,n:0,end:0,raf:0,tm:[]};const pair=()=>[$('#ocA').value,$('#ocB').value].sort().join(' – ');
function boxes(){chordBox('#ocSvgA',$('#ocA').value);chordBox('#ocSvgB',$('#ocB').value);hist();}
function hist(){const H=(store.get('ocHist',{})||{})[pair()]||[];const cv=$('#ocCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);if(!H.length){$('#ocHist').textContent=`No attempts yet for ${pair()}.`;return;}const L=H.slice(-20),mx=Math.max(...L.map(x=>x.n/(x.s||60)*60),10),bw=w/20;
 L.forEach((x,i)=>{const v=x.n/(x.s||60)*60,bh=v/mx*(h-22);cx.fillStyle=i===L.length-1?'#ffb000':'#3fd0c9';cx.fillRect(i*bw+3,h-bh,bw-6,bh);cx.fillStyle='#ddd';cx.font='11px JetBrains Mono,monospace';cx.textAlign='center';cx.fillText(Math.round(v),i*bw+bw/2,h-bh-4);});cx.textAlign='left';
 const best=Math.max(...H.map(x=>x.n/(x.s||60)*60));$('#ocHist').textContent=`${H.length} attempt${H.length>1?'s':''} for ${pair()} · best ${Math.round(best)} changes a minute · first ${Math.round(H[0].n/(H[0].s||60)*60)}, latest ${Math.round(H[H.length-1].n/(H[H.length-1].s||60)*60)}.`;}
function tick(){oc.raf=requestAnimationFrame(tick);const left=Math.max(0,(oc.end-performance.now())/1000);$('#ocTime').textContent=fmtTime(Math.ceil(left));if(left<=0)finish();}
function finish(){if(!oc.on)return;oc.on=false;cancelAnimationFrame(oc.raf);A.init();toneHit(A.ctx.currentTime,880,880,.6,.35,'square');const s=+$('#ocLen').value,H=store.get('ocHist',{})||{};(H[pair()]=H[pair()]||[]).push({d:ymdL(new Date()),n:oc.n,s});store.set('ocHist',H);statScore('changes',oc.n*60/s);$('#ocGo').textContent='▶ Start';$('#ocGo').classList.remove('on');toast(`${oc.n} changes!`);hist();}
function stop(){oc.tm.forEach(clearTimeout);oc.tm=[];oc.on=false;cancelAnimationFrame(oc.raf);$('#ocGo').textContent='▶ Start';$('#ocGo').classList.remove('on');$('#ocTime').textContent=fmtTime(+$('#ocLen').value);}
$('#ocGo').onclick=()=>{if(oc.on||oc.tm.length){stop();return;}A.init();oc.n=0;$('#ocCount').textContent='0';$('#ocGo').textContent='■ Stop';$('#ocGo').classList.add('on');[3,2,1].forEach((k,i)=>oc.tm.push(setTimeout(()=>{$('#ocTime').textContent=String(k);toneHit(A.ctx.currentTime,1200,1200,.05,.3,'square');},i*700)));
 oc.tm.push(setTimeout(()=>{oc.tm=[];oc.on=true;oc.end=performance.now()+(+$('#ocLen').value)*1000;toneHit(A.ctx.currentTime,1800,1800,.1,.35,'square');tick();},2100));};
function tap(){if(!oc.on)return;oc.n++;$('#ocCount').textContent=oc.n;$('#ocPad').classList.add('hit');setTimeout(()=>$('#ocPad').classList.remove('hit'),80);}
$('#ocPad').addEventListener('pointerdown',e=>{e.preventDefault();tap();});
document.addEventListener('keydown',e=>{if(current!=='changes'||e.key!==' '||e.repeat)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;e.preventDefault();e.stopImmediatePropagation();tap();},true);
['#ocA','#ocB'].forEach(id=>$(id).addEventListener('change',boxes));$('#ocLen').onchange=()=>{$('#ocTime').textContent=fmtTime(+$('#ocLen').value);};
boxes();stoppers.push(stop);
hooks.changes={show:hist,hide:stop,midi(m,v,on){if(on)tap();}};
});

