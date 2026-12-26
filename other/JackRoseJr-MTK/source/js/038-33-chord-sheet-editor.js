// Produced by Jack Orville Rose Jr
/* ================= 33 CHORD SHEET EDITOR ================= */
lazyTool('sheet',()=>{
const SH_SAMPLE='{title: River Road}\n{artist: Sample song}\n\nVerse:\n[G]Morning comes down the [D]river road\n[Em]Carry the light where the [C]water goes\n[G]Every mile is a [D]story told\n[C]Bringing me [D]home\n\nChorus:\n[C]Hold on, [G]hold on\n[D]We were never [Em]far from home\n[C]Hold on, [G]hold [D]on';
const sh={shift:0,scroll:false,raf:0,last:0,font:store.get('shFont',16)};
$('#shIn').value=store.get('sheet',SH_SAMPLE);
if(window.self===window.top)$('#shPrint').hidden=false;
function shFirst(text){const m=/\[([^\]]+)\]/.exec(text);return m?parseChord(m[1]):null;}
function shNames(){const f=shFirst($('#shIn').value);if(!f)return SH;const minor=isMinorSuf(f.suf),pc=mod12(f.pc+sh.shift);return(minor?[2,7,0,5,10,3]:[5,10,3,8,1]).includes(pc)?FL:SH;}
function shTf(tok,names){const c=parseChord(tok);if(c&&sh.np!=null)return NV[mod12(c.pc-sh.np)]+c.suf+(c.bass!=null?'/'+NV[mod12(c.bass-sh.np)]:'');return c?names[mod12(c.pc+sh.shift)]+c.suf+(c.bass!=null?'/'+names[mod12(c.bass+sh.shift)]:''):tok;}
function shPair(line,names){const parts=line.split(/(\[[^\]]+\])/);let cl='',ly='',pend=null;const segs=[];
 for(const p of parts){if(/^\[[^\]]+\]$/.test(p)){if(pend!=null)segs.push([pend,'']);pend=shTf(p.slice(1,-1),names);}else if(p||pend!=null){segs.push([pend||'',p]);pend=null;}}
 if(pend!=null)segs.push([pend,'']);
 for(const[c,t]of segs){const L=Math.max(cl.length,ly.length);cl=cl.padEnd(L);ly=ly.padEnd(L);if(c)cl+=c+' ';ly+=t;}
 return[cl.trimEnd(),ly.trimEnd()];}
function shBuild(){const names=shNames(),out=[],txt=[];{const f=shFirst($('#shIn').value);sh.np=$('#shNash').checked&&f?f.pc:null;}
 $('#shIn').value.split('\n').forEach(line=>{const d=/^\s*\{(\w+)\s*:\s*(.*)\}\s*$/.exec(line);
  if(d){const k=d[1].toLowerCase();if(k==='title'||k==='t'){out.push(`<h3>${esc(d[2])}</h3>`);txt.push(d[2]);}else if(k==='artist'||k==='subtitle'||k==='st'){out.push(`<div class="ar">${esc(d[2])}</div>`);txt.push(d[2]);}return;}
  if(/^[^\[\]]+:\s*$/.test(line)){out.push(`<div class="sec">${esc(line.trim())}</div>`);txt.push('',line.trim());return;}
  if(/\[[^\]]+\]/.test(line)){const[c,l]=shPair(line,names);out.push(`<div class="cl">${esc(c)||' '}</div>${l.trim()?`<div class="ly">${esc(l)}</div>`:''}`);txt.push(c);if(l.trim())txt.push(l);return;}
  out.push(line.trim()?`<div class="ly">${esc(line)}</div>`:'<div class="ly"> </div>');txt.push(line);});
 return{html:out.join(''),text:txt.join('\n').replace(/\n{3,}/g,'\n\n').trim()};}
function shRender(){store.set('sheet',$('#shIn').value);const b=shBuild();$('#shOut').innerHTML=b.html;$('#shOut').style.fontSize=(sh.stage?Math.round(sh.font*1.7):sh.font)+'px';$('#shSemi').textContent=(sh.shift>0?'+':'')+sh.shift;
 const f=shFirst($('#shIn').value);$('#shKeyLab').textContent=f&&sh.np!=null?`Sheet · Nashville numbers (1 = ${pretty(shNames()[mod12(f.pc+sh.shift)])})`:f?`Sheet · key of ${pretty(shNames()[mod12(f.pc+sh.shift)])}${isMinorSuf(f.suf)?'m':''}${sh.shift?` (moved ${sh.shift>0?'up':'down'} ${Math.abs(sh.shift)} half step${Math.abs(sh.shift)>1?'s':''})`:''}`:'Sheet';return b;}
$('#shIn').addEventListener('input',shRender);
$('#shUp').onclick=()=>{sh.shift=mod12(sh.shift+1+5)-5;shRender();};$('#shDn').onclick=()=>{sh.shift=mod12(sh.shift-1+5)-5;shRender();};
$('#shApply').onclick=()=>{if(!sh.shift){toast('Transpose first, then write it in');return;}const names=shNames();sh.np=null;$('#shIn').value=$('#shIn').value.replace(/\[([^\]]+)\]/g,(m,c)=>'['+shTf(c,names)+']');sh.shift=0;shRender();toast('The text now uses the new key');};
$('#shFm').onclick=()=>{sh.font=Math.max(12,sh.font-1);store.set('shFont',sh.font);shRender();};$('#shFp').onclick=()=>{sh.font=Math.min(30,sh.font+1);store.set('shFont',sh.font);shRender();};
function shTick(ts){sh.raf=requestAnimationFrame(shTick);if(!sh.scroll){sh.last=ts;return;}const dt=Math.min(.1,(ts-(sh.last||ts))/1000);sh.last=ts;const o=$('#shOut');sh.acc=(sh.acc||0)+(+$('#shSpeed').value)*dt;const px=Math.floor(sh.acc);if(px){o.scrollTop+=px;sh.acc-=px;}if(o.scrollTop+o.clientHeight>=o.scrollHeight-1)shScroll(false);}
function shScroll(on){sh.scroll=on;$('#shBScroll').textContent=on?'■ Stop':'▶ Scroll';$('#shScroll').textContent=on?'■ Stop scrolling':'▶ Auto-scroll';$('#shScroll').classList.toggle('on',on);if(on&&$('#shOut').scrollTop+$('#shOut').clientHeight>=$('#shOut').scrollHeight-1)$('#shOut').scrollTop=0;}
$('#shScroll').onclick=()=>shScroll(!sh.scroll);
function shStage(on){sh.stage=on;$('#shOut').classList.toggle('stage',on);$('#shBar').hidden=!on;shRender();}
$('#shStage').onclick=()=>shStage(true);$('#shBX').onclick=()=>{shStage(false);shScroll(false);};$('#shBScroll').onclick=()=>shScroll(!sh.scroll);
$('#shBm').onclick=()=>$('#shFm').click();$('#shBp').onclick=()=>$('#shFp').click();$('#shNash').onchange=shRender;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.stage){shStage(false);shScroll(false);}});
$('#shCopy').onclick=()=>copyTxt(shBuild().text,'Copied the chord sheet');
$('#shSave').onclick=()=>{const b=shBuild(),t=(/\{title:\s*([^}]*)\}/.exec($('#shIn').value)||[])[1]||'Chord sheet';saveFile(t.replace(/[^\w \-]+/g,'').trim()+'.txt',b.text+'\n');};
$('#shPrint').onclick=()=>{try{window.print();}catch(e){toast('Printing is not available here');}};
$('#shToTp').onclick=()=>{$('#tpIn').value=shBuild().text;tp.shift=0;tpRender();show('transpose');};
$('#shFromTp').onclick=()=>{const L=$('#tpIn').value.split('\n'),out=[];for(let i=0;i<L.length;i++){const l=L[i];
  if(isChordLine(l)){const nx=L[i+1];const toks=[];const re=/\S+/g;let m;while((m=re.exec(l)))toks.push([m.index,m[0]]);
   if(nx!=null&&nx.trim()&&!isChordLine(nx)&&!/^\[.*\]$/.test(nx.trim())){let ly=nx.padEnd(Math.max(nx.length,toks.length?toks[toks.length-1][0]:0));for(let k=toks.length-1;k>=0;k--){const[ix,c]=toks[k];ly=ly.slice(0,ix)+'['+c+']'+ly.slice(ix);}out.push(ly.trimEnd());i++;}
   else out.push(toks.map(t=>'['+t[1]+']').join(' '));}
  else{const s=/^\s*\[([^\]]+)\]\s*$/.exec(l);out.push(s&&!parseChord(s[1])?s[1]+':':l);}}
 $('#shIn').value=out.join('\n');sh.shift=0;shRender();toast('Imported from the Transposer');};
shRender();
hooks.sheet={show(){cancelAnimationFrame(sh.raf);sh.raf=requestAnimationFrame(shTick);},hide(){cancelAnimationFrame(sh.raf);shScroll(false);if(sh.stage)shStage(false);}};
});

