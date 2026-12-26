// Produced by Jack Orville Rose Jr
/* ================= 70 SHEET MUSIC WRITER ================= */
lazyTool('score',()=>{
const SC_D=[['w','Whole',4],['h','Half',2],['q','Quarter',1],['e','Eighth',.5],['s','16th',.25]];
const sw={notes:[],dur:1,dot:false,rest:false,acc:0,sel:-1,timers:[]};
{const S=store.get('scoreW',null);if(S&&Array.isArray(S.notes)){sw.notes=S.notes;$('#scTitle').value=S.title||'';$('#scClef').value=S.clef||'treble';}else sw.notes=[{d:1,r:30},{d:1,r:31},{d:1,r:32},{d:1,r:30},{d:2,r:32},{d:2,r:34},{d:.5,r:35},{d:.5,r:34},{d:1,r:33},{d:2,r:32}];}
const swSave=()=>store.set('scoreW',{notes:sw.notes,title:$('#scTitle').value,clef:$('#scClef').value});
$('#scDur').innerHTML=SC_D.map(([k,n,b])=>`<button class="btn sm${b===1?' on':''}" data-d="${b}">${n}</button>`).join('');
$('#scAcc').innerHTML=[[0,'None'],[1,'♯'],[-1,'♭']].map(([v,n])=>`<button class="btn sm${v===0?' on':''}" data-a="${v}">${n}</button>`).join('');
const swB=()=>$('#scClef').value==='bass'?18:30;
const swMidi=n=>idxMidi(n.r)+(n.a||0);
function swLayout(){const bars=[];let cur=[],used=0;sw.notes.forEach((n,i)=>{if(used+n.d>4+1e-9){bars.push(cur);cur=[];used=0;}cur.push({n,i,beat:used});used+=n.d;});bars.push(cur);return bars;}
const SYS_H=170,BPL=4,X0=90,W=1000;
function swRender(){const bars=swLayout(),sys=Math.max(1,Math.ceil(bars.length/BPL)),H=sys*SYS_H+40,B=swB(),g=14,font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`;$('#scSvg').setAttribute('viewBox',`0 0 ${W} ${H}`);
 let s=`<text x="${W/2}" y="30" text-anchor="middle" font-size="22" font-weight="800" fill="#1a1a1a" font-family="Archivo,sans-serif">${esc($('#scTitle').value||'Untitled')}</text>`;const barW=(W-X0-20)/BPL;sw.pos=[];
 for(let k=0;k<sys;k++){const by=40+k*SYS_H+110;for(let l=0;l<5;l++)s+=`<line x1="20" x2="${W-20}" y1="${by-l*g}" y2="${by-l*g}" stroke="#2a2a2a" stroke-width="1.3"/>`;
  s+=$('#scClef').value==='bass'?`<text x="26" y="${by-g*2.9}" font-size="50" fill="#1a1a1a" ${font}>𝄢</text>`:`<text x="22" y="${by+14}" font-size="78" fill="#1a1a1a" ${font}>𝄞</text>`;
  if(k===0)s+=`<text x="${X0-18}" y="${by-g*2.4}" font-size="26" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">4</text><text x="${X0-18}" y="${by-g*.4}" font-size="26" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">4</text>`;
  for(let j=1;j<=BPL;j++){const bi=k*BPL+j-1;if(bi>=bars.length&&j>1)break;const x=X0+j*barW;s+=`<line x1="${x}" x2="${x}" y1="${by-4*g}" y2="${by}" stroke="#2a2a2a" stroke-width="${bi===bars.length-1?3:1.3}"/>`;}
  sw.pos.push({by,k});}
 bars.forEach((bar,bi)=>{const k=Math.floor(bi/BPL),by=40+k*SYS_H+110,bx=X0+(bi%BPL)*barW;bar.forEach(({n,i,beat})=>{const x=bx+18+beat/4*(barW-30),col=i===sw.sel?'#d93a1f':'#111';n._x=x;n._y=by;
  if(n.r==null){const gl={4:'𝄻',2:'𝄼',1:'𝄽',.5:'𝄾',.25:'𝄿'}[n.dt||n.d]||'𝄽';s+=`<text x="${x-6}" y="${by-g*2+(n.d>=2?-2:12)}" font-size="${n.d>=2?30:40}" fill="${col}" ${font} data-n="${i}">${gl}</text>`;if(n.dot)s+=`<circle cx="${x+18}" cy="${by-g*2.5}" r="2.6" fill="${col}"/>`;return;}
  const p=n.r-B,y=by-p*g/2,up=p<4,base=n.dot?n.d/1.5:n.d;for(let q=-2;q>=p;q-=2)s+=`<line x1="${x-14}" x2="${x+14}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.3"/>`;for(let q=10;q<=p;q+=2)s+=`<line x1="${x-14}" x2="${x+14}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.3"/>`;
  if(n.a)s+=`<text x="${x-24}" y="${y+6}" font-size="22" fill="${col}" ${font}>${n.a>0?'♯':'♭'}</text>`;
  s+=base>=2?`<ellipse cx="${x}" cy="${y}" rx="8" ry="5.6" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${col}" stroke-width="2.2" data-n="${i}"/>`:`<ellipse cx="${x}" cy="${y}" rx="8.4" ry="6" transform="rotate(-20 ${x} ${y})" fill="${col}" data-n="${i}"/>`;
  s+=`<rect x="${x-12}" y="${y-9}" width="24" height="18" fill="transparent" data-n="${i}"/>`;if(n.dot)s+=`<circle cx="${x+14}" cy="${p%2===0?y-5:y}" r="2.4" fill="${col}"/>`;
  if(base<4){const sx=up?x+7.5:x-7.5,ey=up?y-40:y+40;s+=`<line x1="${sx}" x2="${sx}" y1="${y}" y2="${ey}" stroke="${col}" stroke-width="1.7"/>`;const fl=base===.5?1:base===.25?2:0;for(let f=0;f<fl;f++)s+=`<path d="M${sx} ${ey+(up?f*8:-f*8)} q 10 ${up?12:-12} 8 ${up?24:-24}" fill="none" stroke="${col}" stroke-width="2.2"/>`;}});});
 $('#scSvg').innerHTML=s;const tot=sw.notes.reduce((a,n)=>a+n.d,0);$('#scInfo').textContent=`${sw.notes.length} notes · ${Math.ceil(tot/4)||0} bar${Math.ceil(tot/4)===1?'':'s'}`;swSave();}
function swPt(e){const sv=$('#scSvg'),pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(sv.getScreenCTM().inverse());}
$('#scSvg').addEventListener('pointerdown',e=>{const hit=e.target.closest('[data-n]');if(hit){sw.sel=+hit.dataset.n;swRender();const n=sw.notes[sw.sel];if(n.r!=null){A.init();voice(swMidi(n),{dur:.5,vel:.55});}return;}
 const P=swPt(e),sysI=sw.pos.findIndex(q=>P.y>q.by-SYS_H+40&&P.y<=q.by+60);if(sysI<0)return;const by=sw.pos[sysI].by,g=14,p=Math.round((by-P.y)/(g/2)),r=Math.max(swB()-8,Math.min(swB()+16,swB()+p));
 const used=sw.notes.reduce((a,n)=>a+n.d,0)%4,d=sw.dot?sw.dur*1.5:sw.dur;if(used>0&&used+d>4+1e-9){toast(`Only ${4-used} beat${4-used===1?'':'s'} left in this bar. Pick a shorter note.`);return;}
 sw.notes.push({d,dt:sw.dur,dot:sw.dot,r:sw.rest?null:r,a:sw.rest?0:sw.acc});sw.sel=-1;swRender();if(!sw.rest){A.init();voice(swMidi(sw.notes[sw.notes.length-1]),{dur:.45,vel:.55});}});
document.addEventListener('keydown',e=>{if(current!=='score'||sw.sel<0)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const n=sw.notes[sw.sel];if(!n)return;
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){if(n.r==null)return;e.preventDefault();n.r+=e.key==='ArrowUp'?1:-1;swRender();A.init();voice(swMidi(n),{dur:.4,vel:.5});}else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();sw.notes.splice(sw.sel,1);sw.sel=-1;swRender();}else if(e.key==='Escape'){sw.sel=-1;swRender();}});
$('#scDur').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;sw.dur=+b.dataset.d;[...$('#scDur').children].forEach(x=>x.classList.toggle('on',x===b));if(sw.sel>=0){const n=sw.notes[sw.sel];n.d=sw.dur*(n.dot?1.5:1);n.dt=sw.dur;swRender();}});
$('#scAcc').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sw.acc=+b.dataset.a;[...$('#scAcc').children].forEach(x=>x.classList.toggle('on',x===b));if(sw.sel>=0&&sw.notes[sw.sel].r!=null){sw.notes[sw.sel].a=sw.acc;swRender();}});
$('#scDot').onclick=()=>{sw.dot=!sw.dot;$('#scDot').classList.toggle('on',sw.dot);};$('#scRest').onclick=()=>{sw.rest=!sw.rest;$('#scRest').classList.toggle('on',sw.rest);};
$('#scDel').onclick=()=>{sw.notes.pop();sw.sel=-1;swRender();};let swArm=false;$('#scClear').onclick=()=>{if(!swArm){swArm=true;$('#scClear').textContent='Click again to clear';setTimeout(()=>{swArm=false;$('#scClear').textContent='Clear';},3000);return;}swArm=false;$('#scClear').textContent='Clear';sw.notes=[];sw.sel=-1;swRender();};
$('#scTitle').addEventListener('input',swRender);$('#scClef').onchange=()=>{const d=$('#scClef').value==='bass'?-12:12;sw.notes.forEach(n=>{if(n.r!=null)n.r+=d;});swRender();};
function swStop(){sw.timers.forEach(clearTimeout);sw.timers=[];$('#scPlay').textContent='▶ Play';$('#scPlay').classList.remove('on');if(sw.playSel!=null){sw.sel=-1;swRender();sw.playSel=null;}}
$('#scPlay').onclick=()=>{if(sw.timers.length){swStop();return;}if(!sw.notes.length)return;A.init();const beat=60/Math.max(30,Math.min(220,+$('#scBpm').value||90));let t=A.ctx.currentTime+.1;const t0=t;
 sw.notes.forEach((n,i)=>{if(n.r!=null)voice(swMidi(n),{when:t,dur:n.d*beat*.92,vel:.6});sw.timers.push(setTimeout(()=>{sw.sel=i;sw.playSel=i;swRender();},(t-A.ctx.currentTime)*1000));t+=n.d*beat;});sw.timers.push(setTimeout(swStop,(t-t0+.2)*1000));$('#scPlay').textContent='■ Stop';$('#scPlay').classList.add('on');};
$('#scSeq').onclick=()=>{const cols={};for(const k of sq.cells){const[r,c]=k.split(',').map(Number);if(cols[c]==null||sq.rows[r].m>sq.rows[cols[c]].m)cols[c]=r;}const out=[];for(let c=0;c<16;c++){if(cols[c]==null){out.push({d:.25,dt:.25,r:null});continue;}let len=1;while(c+len<16&&cols[c+len]==null&&len<4)len++;const m=sq.rows[cols[c]].m,pc=mod12(m),nat=[0,2,4,5,7,9,11].includes(pc)?pc:pc-1,L='CDEFGAB'['024579B'.indexOf(nat.toString(12).toUpperCase())]||'C';
 const r=7*(Math.floor(m/12)-1)+LET.indexOf(L);out.push({d:len/4,dt:len/4,r,a:pc===nat?0:1});c+=len-1;}
 const merged=[];out.forEach(n=>{const p=merged[merged.length-1];if(n.r==null&&p&&p.r==null&&p.d+n.d<=1){p.d+=n.d;p.dt=p.d;}else merged.push(n);});merged.forEach(n=>{if(![4,2,1,.5,.25].includes(n.dt)){n.dot=[3,1.5,.75].includes(n.d);n.dt=n.dot?n.d/1.5:n.d;if(![4,2,1,.5,.25].includes(n.dt)){n.dt=.25;}}});sw.notes=sw.notes.concat(merged);swRender();toast('Added the Melody Maker bar');};
async function swLoadJsPDF(){if(window.jspdf)return;await new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=res;s.onerror=()=>rej(new Error('load'));document.head.append(s);});}
$('#scPdf').onclick=async()=>{const prev=sw.sel;sw.sel=-1;swRender();try{await swLoadJsPDF();const sv=$('#scSvg'),vb=sv.viewBox.baseVal,xml=new XMLSerializer().serializeToString(sv).replace('<svg','<svg width="'+vb.width+'" height="'+vb.height+'"');
 const img=new Image();await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);});const c=document.createElement('canvas');c.width=vb.width*2;c.height=vb.height*2;const cx=c.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,c.width,c.height);cx.drawImage(img,0,0,c.width,c.height);
 const doc=new window.jspdf.jsPDF({unit:'pt',format:'a4'}),pw=doc.internal.pageSize.getWidth()-60,ph=pw*vb.height/vb.width;doc.addImage(c.toDataURL('image/png'),'PNG',30,30,pw,ph);const blob=doc.output('blob');await saveFile(($('#scTitle').value.trim()||'Untitled').replace(/[^\w \-]+/g,'').trim()+'.pdf',blob);}
 catch(e){toast(e&&e.message==='load'?'The PDF maker couldn’t load (no internet?)':'The PDF couldn’t be made');}finally{sw.sel=prev;swRender();}};
stoppers.push(swStop);swRender();
hooks.score={toggle:()=>$('#scPlay').click(),hide:swStop};
});

