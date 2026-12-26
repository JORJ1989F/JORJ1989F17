// Produced by Jack Orville Rose Jr
/* ================= 113 MELODY REMIXER ================= */
lazyTool('remix',()=>{
const rm={vars:[],timers:[]};
{const c=$('#rmSrc').querySelector('[value="sq"]');c.insertAdjacentHTML('beforebegin',TUNE_NEW.concat(['row']).map(k=>`<option value="${k}">${TUNE_NM[k]}</option>`).join(''));}
function src(){const v=$('#rmSrc').value;if(TUNES[v])return TUNES[v];if(v==='sq'){const cols={};[...sq.cells].forEach(k=>{const[r,c]=k.split(',').map(Number);if(sq.rows[r]&&(cols[c]==null||sq.rows[r].m>cols[c]))cols[c]=sq.rows[r].m;});const ks=Object.keys(cols).map(Number).sort((a,b)=>a-b);if(!ks.length)return'C4:2';return ks.map((c,i)=>{const nx=i<ks.length-1?ks[i+1]:16;return SHARPN[mod12(cols[c])].replace('♯','#')+(Math.floor(cols[c]/12)-1)+':'+Math.max(1,nx-c);}).join(' ');}return $('#rmText').value;}
$('#rmSrc').onchange=()=>{if($('#rmSrc').value!=='custom')$('#rmText').value=src();};
function gen(mel,k,len){const toks=mel.map(n=>(n.m??'r')+'|'+n.d),T={};for(let o=1;o<=k;o++)for(let i=o;i<toks.length;i++){const ctx=toks.slice(i-o,i).join(' ');(T[o+':'+ctx]=T[o+':'+ctx]||[]).push(toks[i]);}
 const out=toks.slice(0,k);let guard=0;while(out.length<len&&guard++<500){let nx=null;for(let o=Math.min(k,out.length);o>=1&&!nx;o--){const opts=T[o+':'+out.slice(-o).join(' ')];if(opts)nx=opts[Math.floor(Math.random()*opts.length)];}if(!nx)nx=toks[Math.floor(Math.random()*toks.length)];out.push(nx);}
 const res=out.map(t=>{const[m,d]=t.split('|');return{m:m==='r'?null:+m,d:+d};});if($('#rmHome').checked){const home=mel.filter(n=>n.m!=null).slice(-1)[0];if(home){let i=res.length-1;while(i>=0&&res[i].m==null)i--;if(i>=0){res[i].m=home.m+12*Math.round((res[i].m-home.m)/12);res[i].d=Math.max(res[i].d,4);}}}return res;}
function play(mel,i){rm.timers.forEach(clearTimeout);rm.timers=[];A.init();const st=60/110/2,inst=$('#rmInst').value||'piano';let t=A.ctx.currentTime+.05;const cv=i>=0?$('#rmOut').querySelectorAll('canvas')[i]:null;mel.forEach((n,j)=>{if(n.m!=null)voice(n.m,{inst,when:t,dur:n.d*st*.95,vel:.55});if(cv)rm.timers.push(setTimeout(()=>melRoll(cv,mel,{hl:j}),(t-A.ctx.currentTime)*1000));t+=n.d*st;});if(cv)rm.timers.push(setTimeout(()=>melRoll(cv,mel),(t-A.ctx.currentTime)*1000));}
function render(){$('#rmOut').innerHTML=rm.vars.map((v,i)=>`<div class="panel rmvar"><div class="row" style="margin:0 0 8px"><b>Variation ${i+1}</b><button class="btn sm" data-p="${i}">▶ Play</button><button class="btn sm" data-c="${i}">Copy notes</button><button class="btn sm" data-u="${i}">Use as the tune</button><button class="btn sm" data-d="${i}">.mid</button></div><canvas class="rmcan"></canvas></div>`).join('');$('#rmOut').querySelectorAll('canvas').forEach((c,i)=>melRoll(c,rm.vars[i]));}
$('#rmGo').onclick=()=>{const mel=parseMel(src());if(mel.filter(n=>n.m!=null).length<4){toast('The tune needs at least 4 notes');return;}if($('#rmSrc').value!=='custom')$('#rmText').value=src();const k=+$('#rmOrder').value,len=+$('#rmLen').value;rm.vars=[0,1,2].map(()=>gen(mel,k,len));render();play(rm.vars[0],0);};
$('#rmOut').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,v=rm.vars[+(d.p??d.c??d.u??d.d)];if(d.p!=null)play(v,+d.p);else if(d.c!=null)copyTxt(melTxt(v),'Copied the notes');else if(d.u!=null){$('#rmSrc').value='custom';$('#rmText').value=melTxt(v);toast('Now remixing this variation');}else{let t=0;saveFile('Melody variation.mid',new Blob([mkMidi([{name:'Variation',ch:0,prog:0,notes:v.map(n=>{const o={t:t/2,d:n.d/2*.95,m:n.m,v:.8};t+=n.d;return o;}).filter(n=>n.m!=null)}],110)],{type:'audio/midi'}));}});
$('#rmPlayO').onclick=()=>play(parseMel(src()),-1);
$('#rmText').value=src();$('#rmInst').value='piano';
hooks.remix={};
});

