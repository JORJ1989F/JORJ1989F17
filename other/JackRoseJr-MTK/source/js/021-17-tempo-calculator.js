// Produced by Jack Orville Rose Jr
/* ================= 17 TEMPO CALCULATOR ================= */
lazyTool('tempo',()=>{
const TC_NOTES=[['Whole (1/1)',4],['Half (1/2)',2],['Quarter (1/4)',1],['Eighth (1/8)',.5],['Sixteenth (1/16)',.25],['32nd (1/32)',.125],['64th (1/64)',.0625]];
const tcTaps=[];
const tcBpm=()=>Math.max(20,Math.min(400,+$('#tcBpm').value||120));
const tcF=x=>x>=100?x.toFixed(1):x.toFixed(2);
function tcRender(){const q=60000/tcBpm();
 $('#tcTable').innerHTML='<thead><tr><th>Note</th><th>Straight</th><th>Dotted</th><th>Triplet</th><th>LFO rate</th></tr></thead><tbody>'+TC_NOTES.map(([n,b])=>{const ms=q*b;const c=(v,u)=>`<td class="c" data-v="${v}" title="Click to copy">${v} ${u}</td>`;return`<tr><td>${n}</td>${c(tcF(ms),'ms')}${c(tcF(ms*1.5),'ms')}${c(tcF(ms*2/3),'ms')}${c((1000/ms).toFixed(3),'Hz')}</tr>`;}).join('')+'</tbody>';
 const pre=q/16;$('#tcRev').innerHTML=`Pre-delay (1/64): <b>${tcF(pre)} ms</b><br>Short decay (1/4): <b>${tcF(q-pre)} ms</b><br>Medium decay (1/2): <b>${tcF(2*q-pre)} ms</b><br>Long decay (1 bar): <b>${tcF(4*q-pre)} ms</b><br>Compressor release (1/16): <b>${tcF(q/4)} ms</b><br>Compressor release (1/8): <b>${tcF(q/2)} ms</b>`;
 $('#tcPulse').style.setProperty('--beat',(q/1000).toFixed(4)+'s');tcCalc();}
function tcCalc(){const ms=+$('#tcMs').value;$('#tcMsR').textContent=ms>0?(60000/ms).toFixed(2)+' BPM':'–';
 const bars=+$('#tcBars').value,bpb=+$('#tcBpb').value;const tot=Math.round(bars*bpb*60/tcBpm());$('#tcLenR').textContent=bars>0&&bpb>0?`${Math.floor(tot/60)}:${String(tot%60).padStart(2,'0')} at ${tcBpm()} BPM`:'–';
 const sc=+$('#tcSec').value,lb=+$('#tcLBars').value;$('#tcLoopR').textContent=sc>0&&lb>0?(lb*4*60/sc).toFixed(2)+' BPM (in 4/4)':'–';
 const fps=+$('#tcFps').value,fpb=fps*60/tcBpm();$('#tcFpsR').innerHTML=`Frames per beat: <b>${fpb.toFixed(2)}</b><br>Frames per bar (4/4): <b>${(fpb*4).toFixed(2)}</b><br>Frames per 8th note: <b>${(fpb/2).toFixed(2)}</b><br>${Math.abs(fpb-Math.round(fpb))<.02?'✓ Beats land exactly on frames':`Nearest frame-exact tempo: <b>${(fps*60/Math.round(fpb)).toFixed(2)} BPM</b> (${Math.round(fpb)} frames)`}`;}
const tcRef=()=>{const v=+$('#tcRef').value;return v>=400&&v<=480?v:440;};
$('#tcNote').innerHTML=Array.from({length:97},(_,i)=>12+i).map(m=>`<option value="${m}"${m===69?' selected':''}>${noteName(m)}</option>`).join('');
function tcNoteOut(f){if(!(f>0)){$('#tcNoteR').textContent='–';return;}const mf=69+12*Math.log2(f/tcRef()),n=Math.round(mf),c=Math.round((mf-n)*100);$('#tcNoteR').innerHTML=`<b>${f.toFixed(2)} Hz</b> = ${noteName(n)}${c?` ${c>0?'+':''}${c} cents`:''}<br>Period ${tcF(1000/f)} ms · wavelength ${(343/f).toFixed(2)} m`;}
$('#tcNote').onchange=()=>{const f=tcRef()*Math.pow(2,(+$('#tcNote').value-69)/12);$('#tcHz').value=f.toFixed(2);tcNoteOut(f);A.init();voice(+$('#tcNote').value,{freq:f,dur:.8,vel:.6});};
$('#tcHz').addEventListener('input',()=>{const f=+$('#tcHz').value;tcNoteOut(f);const n=Math.round(69+12*Math.log2(f/tcRef()));if(n>=12&&n<=108)$('#tcNote').value=n;});
$('#tcRef').addEventListener('input',()=>tcNoteOut(+$('#tcHz').value));$('#tcFps').onchange=tcCalc;tcNoteOut(440);
$('#tcBpm').addEventListener('input',tcRender);['#tcMs','#tcBars','#tcBpb','#tcSec','#tcLBars'].forEach(id=>$(id).addEventListener('input',tcCalc));
$('#tcTap').onclick=()=>{A.init();toneHit(A.ctx.currentTime,1300,1300,.03,.2,'square');tapTempo(tcTaps,v=>{$('#tcBpm').value=Math.round(v*10)/10;tcRender();});};
$('#tcTable').addEventListener('click',e=>{const c=e.target.closest('td.c');if(c)copyTxt(c.dataset.v,'Copied '+c.textContent);});
tcRender();
hooks.tempo={};
});

