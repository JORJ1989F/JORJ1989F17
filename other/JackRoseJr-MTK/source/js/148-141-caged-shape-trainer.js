// Produced by Jack Orville Rose Jr
/* ================= 141 CAGED SHAPE TRAINER ================= */
lazyTool('caged',()=>{
const SH={C:[[null,3,2,0,1,0],0],A:[[null,0,2,2,2,0],9],G:[[3,2,0,0,0,3],7],E:[[0,2,2,1,0,0],4],D:[[null,null,0,2,3,2],2]},COL={C:'#ffb000',A:'#3fd0c9',G:'#ff7a59',E:'#5b8def',D:'#b48cff'};
const NM=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];$('#cgRoot').innerHTML=NM.map((n,i)=>`<option value="${i}">${n}</option>`).join('');
const cg={all:false,q:null,score:0,total:0,answered:false};
const frets=(shape,r)=>{const[f,sr]=SH[shape];const n=mod12(r-sr);return f.map(x=>x==null?null:x+n);};
const FX=k=>40+k*53.5,SY=s=>32+(5-s)*34;
function board(){let s='';for(let k=0;k<=15;k++)s+=`<line x1="${FX(k)}" x2="${FX(k)}" y1="${SY(5)}" y2="${SY(0)}" stroke="${k?'#777':'#ddd'}" stroke-width="${k?2:6}"/>`;const mid=k=>(FX(k-1)+FX(k))/2-4;[3,5,7,9,15].forEach(k=>s+=`<rect x="${mid(k)}" y="${(SY(2)+SY(3))/2-4}" width="8" height="8" fill="#5a4a38"/>`);s+=`<rect x="${mid(12)}" y="${(SY(4)+SY(5))/2-4}" width="8" height="8" fill="#5a4a38"/><rect x="${mid(12)}" y="${(SY(0)+SY(1))/2-4}" width="8" height="8" fill="#5a4a38"/>`;
 for(let i=0;i<6;i++)s+=`<line x1="${FX(0)}" x2="${FX(15)}" y1="${SY(i)}" y2="${SY(i)}" stroke="#bbb" stroke-width="${1+(5-i)*.35}"/>`;for(let k=1;k<=15;k++)s+=`<text x="${FX(k)-26}" y="226" text-anchor="middle" font-size="11" fill="#888">${k}</text>`;return s;}
function dots(shape,r,labels,col){const fr=frets(shape,r);let s='';fr.forEach((f,i)=>{if(f==null)return;const x=f?FX(f)-26:FX(0)-14,y=SY(i),m=GTR_OPEN[i]+f,iv=mod12(m-r),lab=!labels?'':$('#cgLab').value==='note'?NM[mod12(m)]:iv===0?'R':iv===4?'3':iv===7?'5':'';s+=`<rect x="${x-13}" y="${y-13}" width="26" height="26" fill="${iv===0&&labels?'#fff':col}" stroke="#111"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="12" font-weight="800" fill="#111">${lab}</text>`;});return s;}
function draw(){const r=+$('#cgRoot').value;let s=board();if($('#cgMode').value==='quiz'&&cg.q)s+=dots(cg.q.shape,cg.q.r,cg.answered,cg.answered?COL[cg.q.shape]:'#ffb000');else if(cg.all)'CAGED'.split('').forEach(k=>s+=dots(k,r,true,COL[k]));else s+=dots($('#cgShape').value,r,true,COL[$('#cgShape').value]);$('#cgSvg').innerHTML=s;}
function strum(shape,r){A.init();const t=A.ctx.currentTime+.03;frets(shape,r).forEach((f,i)=>{if(f!=null)voice(GTR_OPEN[i]+f,{inst:'kguitar',when:t+i*.03,dur:1.6,vel:.6});});}
$('#cgPlay').onclick=()=>{if($('#cgMode').value==='quiz'&&cg.q)strum(cg.q.shape,cg.q.r);else strum($('#cgShape').value,+$('#cgRoot').value);};
$('#cgAll').onclick=()=>{cg.all=!cg.all;$('#cgAll').classList.toggle('on',cg.all);draw();};
function quiz(){const ks='CAGED';cg.q={shape:ks[Math.floor(Math.random()*5)],r:Math.floor(Math.random()*12)};cg.answered=false;$('#cgAns').innerHTML=ks.split('').map(k=>`<button class="btn" data-k="${k}">${k} shape</button>`).join('');$('#cgMsg').textContent='Which CAGED shape is this?';draw();strum(cg.q.shape,cg.q.r);}
$('#cgAns').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||cg.answered)return;cg.answered=true;cg.total++;const ok=b.dataset.k===cg.q.shape;stat('caged',ok);if(ok){cg.score++;b.classList.add('good');}else{b.classList.add('bad');$('#cgAns').querySelector(`[data-k="${cg.q.shape}"]`).classList.add('good');}$('#cgMsg').textContent=`${ok?'✓':'✗'} ${cg.q.shape} shape: ${NM[cg.q.r]} major, root at fret ${frets(cg.q.shape,cg.q.r).find((f,i)=>f!=null&&mod12(GTR_OPEN[i]+f-cg.q.r)===0)}.`;$('#cgScore').textContent=cg.score+'/'+cg.total;draw();});
$('#cgNext').onclick=quiz;$('#cgMode').onchange=()=>{const q=$('#cgMode').value==='quiz';$('#cgQuiz').hidden=!q;if(q)quiz();else draw();};['#cgRoot','#cgShape','#cgLab'].forEach(id=>$(id).addEventListener('change',()=>{cg.all=false;$('#cgAll').classList.remove('on');draw();}));
draw();
hooks.caged={toggle:()=>$('#cgPlay').click()};
});

