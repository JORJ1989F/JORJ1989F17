// Produced by Jack Orville Rose Jr
/* ================= 89 CHORD SUBSTITUTIONS ================= */
lazyTool('subs',()=>{
$('#suKey').innerHTML='<option value="auto">Auto</option>'+MAJ_KEYS.map((k,i)=>`<option value="${i}">${pretty(k)} major</option>`).join('');
const su={orig:[],cur:[],key:0};const NM=pc=>FL[pc]&&[1,3,8,10].includes(pc)?pretty(FL[pc]):SHARPN[pc];
const mk=(pc,suf)=>({pc:mod12(pc),suf,sym:NM(mod12(pc))+suf});
function suParse(){const t=$('#suIn').value.replace(/♭/g,'b').replace(/♯/g,'#').split(/[\s,|]+/).filter(Boolean),out=[];t.forEach(x=>{const c=parseChord(x);if(c)out.push(mk(c.pc,c.suf));});su.orig=out;su.cur=out.map(c=>({...c}));su.key=$('#suKey').value==='auto'?(out.length?out[out.length-1].pc:0):+$('#suKey').value;}
function suOpts(c,i,arr){const k=su.key,deg=mod12(c.pc-k),minor=isMinorSuf(c.suf)&&!/maj/.test(c.suf),dom=/^7|^9|^13/.test(c.suf),out=[];const nx=arr[i+1];
 const add=(cc,why,mode)=>{if(!out.some(o=>o.c.sym===cc.sym&&o.mode===mode))out.push({c:cc,why,mode});};
 const rel={0:[[9,'m','vi: shares two notes, same “home” job'],[4,'m','iii: shares two notes']],5:[[2,'m','ii: same “pre-dominant” job']],2:[[5,'','IV: same pre-dominant job']],9:[[0,'','I: relative major'],[5,'maj7','IVmaj7: shares three notes']],7:[[11,'dim','vii°: same dominant pull']],4:[[0,'','I: shares two notes'],[7,'','V: shares two notes']]};
 (rel[deg]||[]).forEach(([d,s,w])=>add(mk(k+d,s),w,'swap'));
 if(dom||(deg===7&&!minor)){add(mk(c.pc+6,'7'),'Tritone sub: same tritone, chromatic bass line','swap');if(deg===7)add(mk(k+10,'7'),'Backdoor ♭VII7: a softer route home','swap');add(mk(c.pc+7,'m7'),'Split into ii–V: put ii in front','before');}
 if(deg===5&&!minor)add(mk(c.pc,'m'),'iv (borrowed from minor): instant melancholy','swap');if(deg===0&&!minor){add(mk(k+8,''),'♭VI (borrowed): cinematic','swap');add(mk(c.pc,'maj7'),'Imaj7: richer colour','swap');}if(deg===7)add(mk(c.pc,'sus4'),'Vsus4: delay the pull','swap');
 if(i>0)add(mk(c.pc+7,'7'),`Secondary dominant V7/${c.sym}: points into this chord`,'before');if(i>0)add(mk(c.pc-1,'dim7'),'Passing diminished: a half step below','before');
 if(minor&&!dom)add(mk(c.pc,'m7'),'Add the 7th: smoother','swap');if(!minor&&!dom&&deg!==0)add(mk(c.pc,'7'),'Make it a dominant 7th: pushes to the next chord','swap');return out.slice(0,7);}
function suRender(){$('#suCols').innerHTML=su.orig.length?su.orig.map((c,i)=>`<div class="sucol"><div class="sch"><b>${esc(c.sym)}</b><span class="muted">${DEG_NM[mod12(c.pc-su.key)]}</span></div>${suOpts(c,i,su.orig).map((o,k)=>`<button class="btn sm suo" data-i="${i}" data-k="${k}"><b>${o.mode==='before'?'+ ':''}${esc(o.c.sym)}</b><span>${esc(o.why)}</span></button>`).join('')}</div>`).join(''):'<p class="muted">Type some chords.</p>';
 $('#suNew').innerHTML=su.cur.map((c,i)=>`<div class="chip${c.orig===false?' new':''}" data-x="${i}" title="Click to remove"><b>${esc(c.sym)}</b><span>${c.orig===false?'new':'&nbsp;'}</span></div>`).join('');}
$('#suCols').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const i=+b.dataset.i,o=suOpts(su.orig[i],i,su.orig)[+b.dataset.k],tgt=su.cur.findIndex(c=>c.src===i);const c={...o.c,orig:false,src:o.mode==='swap'?i:undefined};
 const pos=tgt>=0?tgt:su.cur.findIndex((x,j)=>j>=i&&x.sym===su.orig[i].sym);const at=pos>=0?pos:i;if(o.mode==='swap')su.cur.splice(at,1,c);else su.cur.splice(at,0,c);suRender();suPlay([...(o.mode==='before'?[c]:[]),o.mode==='swap'?c:su.orig[i]]);});
$('#suNew').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(!x)return;su.cur.splice(+x.dataset.x,1);suRender();});
function suVo(c){const r=48+c.pc;return chordIvs(c.suf).map(i=>r+i).map(m=>m>72?m-12:m);}
let suT=[];function suPlay(list){suT.forEach(clearTimeout);suT=[];A.init();const beat=60/Math.max(40,Math.min(200,+$('#suBpm').value||90)),t=A.ctx.currentTime+.05;list.forEach((c,i)=>{const ms=suVo(c);playChord(ms,t+i*2*beat,{dur:2*beat*.95,style:'block',inst:'epiano',bass:48+c.pc});});}
$('#suPlayO').onclick=()=>suPlay(su.orig);$('#suPlayN').onclick=()=>suPlay(su.cur);$('#suReset').onclick=()=>{su.cur=su.orig.map((c,i)=>({...c,src:i}));suRender();};$('#suCopy').onclick=()=>copyTxt(su.cur.map(c=>c.sym).join(' '),'Copied your version');
$('#suIn').addEventListener('input',()=>{suParse();su.cur.forEach((c,i)=>c.src=i);suRender();});$('#suKey').onchange=()=>{suParse();su.cur.forEach((c,i)=>c.src=i);suRender();};
$('#suFromCP').onclick=()=>{if(!cs.prog.length){toast('The Chord Player progression is empty');return;}$('#suIn').value=cs.prog.map(d=>cs.dia[d].sym.replace(/♭/g,'b').replace(/♯/g,'#')).join(' ');$('#suKey').value=$('#cMode').value==='major'?$('#cKey').value:'auto';suParse();su.cur.forEach((c,i)=>c.src=i);suRender();};
suParse();su.cur.forEach((c,i)=>c.src=i);suRender();
hooks.subs={};
});

