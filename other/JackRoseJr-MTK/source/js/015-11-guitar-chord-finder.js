// Produced by Jack Orville Rose Jr
/* ================= 11 GUITAR CHORD FINDER ================= */
const GC_TYPES=[['','Major',[0,4,7]],['m','Minor',[0,3,7]],['7','Dominant 7th',[0,4,7,10]],['maj7','Major 7th',[0,4,7,11]],['m7','Minor 7th',[0,3,7,10]],['sus2','Sus2',[0,2,7]],['sus4','Sus4',[0,5,7]],['6','6th',[0,4,7,9]],['m6','Minor 6th',[0,3,7,9]],['add9','Add9',[0,4,7,14]],['9','9th',[0,4,7,10,14]],['dim','Diminished',[0,3,6]],['dim7','Diminished 7th',[0,3,6,9]],['m7♭5','Half-diminished',[0,3,6,10]],['aug','Augmented',[0,4,8]]];
const GTUNE=[40,45,50,55,59,64];
const IV_DEG={0:[0,0],1:[1,1],2:[1,2],3:[2,3],4:[2,4],5:[3,5],6:[4,6],7:[4,7],8:[4,8],9:[5,9],10:[6,10],11:[6,11]};
$('#gcRoot').innerHTML=ROOTS.map(r=>`<option value="${r}">${pretty(r)}</option>`).join('');
CHORD_LIB.forEach(c=>{if(!GC_TYPES.some(t=>t[0]===c.sym))GC_TYPES.push([c.sym,c.name,c.iv,c.gtr,c.bass]);});
$('#gcType').innerHTML=GC_TYPES.map((t,i)=>`<option value="${i}">${t[1]}</option>`).join('');
const gc={cur:[],names:{}};
function gcVoicings(rp,ivs,bIv,loose){
 const bpc=bIv==null?rp:mod12(rp+bIv),pcs=[...new Set(ivs.map(i=>mod12(rp+i)).concat([bpc]))];const req=new Set(pcs);if(pcs.length>=4&&bpc!==mod12(rp+7))req.delete(mod12(rp+7));
 const res=new Map(),cur=[];
 const evalV=v=>{
  const first=v.findIndex(f=>f>=0);if(first<0||first>2)return;let last=5;if(loose){while(last>first&&v[last]<0)last--;if(last-first<2)return;}for(let i=first;i<=last;i++)if(v[i]<0)return;
  if(mod12(GTUNE[first]+v[first])!==bpc)return;
  const snd=new Set();v.forEach((f,i)=>{if(f>=0)snd.add(mod12(GTUNE[i]+f));});for(const p of req)if(!snd.has(p))return;
  const fr=v.filter(f=>f>0);const minF=fr.length?Math.min(...fr):0,maxF=fr.length?Math.max(...fr):0;if(maxF-minF>3)return;
  let fingers=fr.length;
  if(fingers>4){const bi=v.indexOf(minF);if(fr.filter(f=>f===minF).length<2||v.some((f,i)=>f===0&&i>bi))return;fingers=1+fr.filter(f=>f>minF).length;if(fingers>4)return;}
  const opens=v.filter(f=>f===0).length;
  const score=minF*1.1+(maxF-minF)*1.4+first*2.5-opens*.7+fingers*.5+(opens&&maxF>=4?3:0)+(opens&&minF>=5?5:0);
  const key=v.join(',');if(!res.has(key))res.set(key,{v:v.slice(),score,minF});};
 for(let b=0;b<=12;b++){
  const opts=GTUNE.map(o=>{const a=[-1];if(pcs.includes(mod12(o)))a.push(0);for(let f=Math.max(1,b);f<=b+3;f++)if(pcs.includes(mod12(o+f)))a.push(f);return a;});
  const rec=si=>{if(si===6){evalV(cur);return;}for(const f of opts[si]){cur[si]=f;rec(si+1);}};rec(0);}
 const out=[...res.values()].sort((a,b)=>a.score-b.score);return out.length||loose?out:gcVoicings(rp,ivs,bIv,true);
}
function gcFingers(v){const fr=v.filter(f=>f>0);if(!fr.length)return{};const minF=Math.min(...fr),out={},barre=fr.length>4;
 const notes=v.map((f,s)=>({s,f})).filter(n=>n.f>0).sort((a,b)=>a.f-b.f||a.s-b.s);let fing=0,last=0;
 if(barre){notes.forEach(n=>{if(n.f===minF)out[n.s]=1;});fing=1;last=minF;}
 notes.forEach(n=>{if(out[n.s])return;fing=Math.max(fing+1,(barre?1:0)+n.f-minF+(barre?0:1));if(fing>4)fing=4;out[n.s]=fing;last=n.f;});return out;}
function gcSvg(v,rp){
 const fr=v.filter(f=>f>0);const minF=fr.length?Math.min(...fr):1,maxF=fr.length?Math.max(...fr):1;const st=maxF<=4?1:minF;const L=$('#gcLefty').checked,FG=$('#gcFing').checked?gcFingers(v):{};
 const X=i=>24+(L?5-i:i)*18,Y=f=>36+(f-st+.5)*24;let s='<svg viewBox="0 0 138 178" aria-hidden="true">';
 for(let k=0;k<=5;k++)s+=`<line x1="24" x2="114" y1="${36+k*24}" y2="${36+k*24}" stroke="#666" stroke-width="${k===0&&st===1?5:1.2}"/>`;
 for(let i=0;i<6;i++)s+=`<line x1="${X(i)}" x2="${X(i)}" y1="36" y2="156" stroke="#8a8a8a" stroke-width="1.2"/>`;
 if(st>1)s+=`<text x="2" y="${Y(st)+4}" fill="#9a9a9a" font-size="11">${st}fr</text>`;
 if(fr.length>4){const bi=v.indexOf(minF),xa=Math.min(X(bi),X(5)),xb=Math.max(X(bi),X(5));s+=`<rect x="${xa-7}" y="${Y(minF)-7}" width="${xb-xa+14}" height="14" fill="#ffb000" opacity=".5"/>`;}
 v.forEach((f,i)=>{const isR=f>=0&&mod12(GTUNE[i]+f)===rp;
  if(f<0)s+=`<text x="${X(i)}" y="27" text-anchor="middle" fill="#ff5a4f" font-size="15" font-weight="700">×</text>`;
  else if(f===0)s+=`<rect x="${X(i)-5}" y="15" width="10" height="10" fill="none" stroke="${isR?'#3fd0c9':'#ececec'}" stroke-width="1.8"/>`;
  else s+=`<rect x="${X(i)-7}" y="${Y(f)-7}" width="14" height="14" fill="${isR?'#3fd0c9':'#ffb000'}"/>`+(FG[i]?`<text x="${X(i)}" y="${Y(f)+4}" text-anchor="middle" fill="#111" font-size="11" font-weight="700">${FG[i]}</text>`:'');
  if(f>=0)s+=`<text x="${X(i)}" y="173" text-anchor="middle" fill="#9a9a9a" font-size="10">${gc.names[mod12(GTUNE[i]+f)]||''}</text>`;});
 return s+'</svg>';}
function gcRender(){
 const root=$('#gcRoot').value,T=GC_TYPES[+$('#gcType').value]||GC_TYPES[0],[suf,,ivs]=T,bIv=T[4]??null,rp=pcOf(root);
 gc.names={};ivs.concat(bIv==null?[]:[bIv]).forEach(i=>{const[d,s]=IV_DEG[mod12(i)];gc.names[mod12(rp+i)]=pretty(spellDeg(root,d,s));});const bn=bIv==null?'':gc.names[mod12(rp+bIv)];
 $('#gcName').textContent=pretty(root)+(bIv==null?suf:suf.split('/')[0]+'/'+bn);$('#gcNotes').textContent='Notes: '+(bIv==null?'':bn+' (bass) · ')+ivs.map(i=>gc.names[mod12(rp+i)]).join(' · ');
 const pick=[];for(const x of gcVoicings(rp,T[3]||ivs,bIv)){if(pick.length>=8)break;if(pick.some(p=>Math.abs(p.minF-x.minF)<=1&&p.v.filter((f,i)=>f===x.v[i]).length>=4))continue;pick.push(x);}
 pick.sort((a,b)=>a.minF-b.minF);gc.cur=pick;
 $('#gcList').innerHTML=pick.length?pick.map((p,i)=>`<div class="card" tabindex="0" role="button" aria-label="Strum shape ${p.v.map(f=>f<0?'x':f).join(' ')}" data-i="${i}">${gcSvg(p.v,rp)}<div class="muted mono" style="font-size:12px">${($('#gcLefty').checked?p.v.slice().reverse():p.v).map(f=>f<0?'x':f).join(' ')}</div></div>`).join(''):'<p class="muted">No comfortable shapes found for this chord.</p>';}
function gcStrum(i){const p=gc.cur[i];if(!p)return;A.init();const t=A.ctx.currentTime;let k=0;p.v.forEach((f,s)=>{if(f>=0)voice(GTUNE[s]+f,{inst:'pluck',when:t+(k++)*.04,dur:2.2,vel:.55});});}
$('#gcList').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)gcStrum(+c.dataset.i);});
$('#gcList').addEventListener('keydown',e=>{const c=e.target.closest('.card');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();gcStrum(+c.dataset.i);}});
$('#gcRoot').onchange=gcRender;$('#gcType').onchange=gcRender;$('#gcFing').onchange=gcRender;$('#gcLefty').onchange=gcRender;
gcRender();
hooks.gchord={};

