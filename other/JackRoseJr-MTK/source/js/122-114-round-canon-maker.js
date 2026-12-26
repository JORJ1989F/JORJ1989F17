// Produced by Jack Orville Rose Jr
/* ================= 114 ROUND & CANON MAKER ================= */
lazyTool('round',()=>{
const ro={timers:[],ph:-1};const GAP={row:12,frere:16};
GAP.threemice=24;GAP.canon=16;
{/* original rounds: every segment fits the same repeating chord cycle, so any voices stacked at the gap agree on the beat */
 let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;},pick=a=>a[Math.floor(rnd()*a.length)];
 const NM=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],nm=m=>NM[mod12(m)]+(Math.floor(m/12)-1);
 const CH={C:[0,4,7],F:[5,9,0],G7:[7,11,2,5],G:[7,11,2],Am:[9,0,4],E7:[4,8,11,2],Dm:[2,5,9],A7:[9,1,4,7],C7:[0,4,7,10],Bb:[10,2,5],Em:[4,7,11]};
 const RH=[[[8],[4,4]],[[4,4],[2,2,4],[4,2,2],[6,2]],[[2,2,2,2],[2,2,4],[4,2,2],[1,1,2,2,2]],[[8],[4,4],[6,2]]];
 const R=[['Bell tower round','C G7',['C','D','E','F','G','A','B'],20],['Busy bees round','C G7',0,21],['Evening round','C F G7 C',0,22],['Hilltop round','C Am F G',0,23],['Raindrop round','Am E7',['A','B','C','D','E','F','G#'],24],['Lantern round','Am Dm E7 Am',['A','B','C','D','E','F','G#'],25],
  ['River round','F C7',['F','G','A','A#','C','D','E'],26],['Morning round','C G7',0,27],['Shepherd’s round','C F C G7',0,28],['Harvest round','F Bb C7 F',['F','G','A','A#','C','D','E'],29],['Night watch round','Dm A7',['D','E','F','G','A','A#','C#'],30],
  ['Stepping stones round','C G7',0,31],['Clock tower round','C Am Dm G7',0,32],['Meadow round','C F G7 C',0,33],['Lighthouse round','Am E7',['A','B','C','D','E','F','G#'],34],['Sparrow round','C G7',0,35]];
 const opts=[];R.forEach(([title,prog,scaleNames,sd],ri)=>{seed=sd*7919;const bars=prog.split(' '),sc=(scaleNames||['C','D','E','F','G','A','B']).map(n=>pcOf(n.replace('#','#'))),toks=[];
  [76,72,67,60].forEach((center,k)=>{let prev=center;bars.forEach((cn,bi)=>{const ct=CH[cn];for(let h=1;h<2;h++){const rh=pick(RH[k]);rh.forEach((d,j)=>{let m;
     const near=set=>{let best=null;for(let x=center-8;x<=center+8;x++)if(set.includes(mod12(x))&&(best==null||Math.abs(x-prev)<Math.abs(best-prev)||(Math.abs(x-prev)===Math.abs(best-prev)&&rnd()<.5)))best=x;return best;};
     if(j===0)m=near(ct);else{const strong=(rh.slice(0,j).reduce((a,b)=>a+b,0))%2===0&&d>=2;if(strong||rnd()<.35)m=near(ct.filter(p=>mod12(p)!==mod12(prev))).valueOf();else{let st=prev+(rnd()<.5?1:-1);for(let q=0;q<3&&!sc.includes(mod12(st));q++)st+=(st>prev?1:-1);m=sc.includes(mod12(st))?st:prev;}}
     if(k===3&&bi===bars.length-1&&h===1&&j===rh.length-1)m=near([ct[0]]);toks.push(nm(m)+':'+d);prev=m;});}});});
  const id='orig'+ri;TUNES[id]=toks.join(' ');GAP[id]=bars.length*8;opts.push(`<option value="${id}">${title} (original, ${bars.join('–')})</option>`);});
 $('#roPre').querySelector('[value="custom"]').insertAdjacentHTML('beforebegin',`<option value="threemice">Three Blind Mice</option><option value="canon">Pachelbel’s Canon (opening)</option>`+opts.join(''));}

$('#roGap').innerHTML=[1,2,3,4,6,8,12,16,24,32].map(g=>`<option value="${g}">${g} eighth${g>1?'s':''}${g%8===0?` (${g/8} bar${g>8?'s':''} of 4/4)`:g%6===0?` (${g/6} bar${g>6?'s':''} of 6/8)`:''}</option>`).join('');
function load(){const v=$('#roPre').value;if(TUNES[v]){$('#roText').value=TUNES[v];$('#roGap').value=String(GAP[v]);}draw();}
const mel=()=>parseMel($('#roText').value);
function grid(m){const g=[];let t=0;m.forEach(n=>{for(let k=0;k<n.d;k++)g.push(n.m);t+=n.d;});return g;}
function voices(gap,nv,times){const g=grid(mel()),L=g.length,V=[];for(let v=0;v<nv;v++){const arr=[];for(let k=0;k<v*gap;k++)arr.push(null);for(let r=0;r<times;r++)arr.push(...g);V.push(arr);}return V;}
function clashes(gap,nv){const V=voices(gap,nv,2),T=Math.max(...V.map(a=>a.length));let bad=0,tot=0;for(let t=(nv-1)*gap;t<Math.min(T,(nv-1)*gap+grid(mel()).length);t++){const ns=V.map(a=>a[t]).filter(x=>x!=null);for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++){tot++;const iv=mod12(ns[i]-ns[j]);if([1,2,6,10,11].includes(iv))bad++;}}return tot?bad/tot:0;}
function draw(){const cv=$('#roCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx),nv=+$('#roVoices').value,gap=+$('#roGap').value,V=voices(gap,nv,+$('#roTimes').value),T=Math.max(1,...V.map(a=>a.length)),lh=h/nv,cols=['#ffb000','#3fd0c9','#ff7a59','#b48cff'],all=V.flat().filter(x=>x!=null),lo=Math.min(...all,60),hi=Math.max(...all,72);
 cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);V.forEach((a,v)=>{const y0=v*lh;cx.fillStyle='#1a1a1a';cx.fillRect(0,y0+lh-1,w,1);a.forEach((m,t)=>{if(m==null)return;const y=y0+4+(hi-m)/(hi-lo+1)*(lh-10);cx.fillStyle=cols[v];cx.fillRect(t/T*w,y,Math.max(1,w/T),4);});cx.fillStyle='#888';cx.font='11px Archivo,sans-serif';cx.fillText('Voice '+(v+1),4,y0+12);});
 for(let t=0;t<T;t++){const ns=V.map(a=>a[t]).filter(x=>x!=null);let bad=false;for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++)if([1,2,6,10,11].includes(mod12(ns[i]-ns[j])))bad=true;if(bad){cx.fillStyle='rgba(217,58,31,.25)';cx.fillRect(t/T*w,0,Math.max(1,w/T),h);}}
 if(ro.ph>=0){cx.fillStyle='#fff';cx.fillRect(ro.ph/T*w,0,2,h);}const c=clashes(gap,nv);$('#roMsg').textContent=`Red shows clashes (seconds, sevenths and tritones). At this entry distance ${Math.round(c*100)}% of the note pairs clash: ${c<.12?'it works well as a round':c<.25?'it mostly works, with some spice':'it’s quite dissonant'}.`;}
function stop(){ro.timers.forEach(clearTimeout);ro.timers=[];ro.ph=-1;$('#roPlay').textContent='▶ Play the round';$('#roPlay').classList.remove('on');draw();}
function sched(t0,st,vis){const nv=+$('#roVoices').value,gap=+$('#roGap').value,times=+$('#roTimes').value,insts=['piano','epiano','kharp','organ'],m=mel();let end=0;
 for(let v=0;v<nv;v++){const oct=$('#roOct').checked?[0,12,-12,24][v]:0;let t=t0+v*gap*st;for(let r=0;r<times;r++)m.forEach(n=>{if(n.m!=null)voice(n.m+oct,{inst:insts[v],when:t,dur:n.d*st*.95,vel:.45});t+=n.d*st;});end=Math.max(end,t);}
 if(vis){const T=Math.round((end-t0)/st);for(let k=0;k<T;k+=2)ro.timers.push(setTimeout(()=>{ro.ph=k;draw();},(t0+k*st-A.ctx.currentTime)*1000));}return end-t0;}
$('#roPlay').onclick=()=>{if(ro.timers.length){stop();return;}A.init();const st=60/(+$('#roBpm').value||240),d=sched(A.ctx.currentTime+.05,st,true);$('#roPlay').textContent='■ Stop';$('#roPlay').classList.add('on');ro.timers.push(setTimeout(stop,d*1000+300));};
$('#roBest').onclick=()=>{const nv=+$('#roVoices').value,res=[...$('#roGap').options].map(o=>[+o.value,clashes(+o.value,nv)]).sort((a,b)=>a[1]-b[1]);$('#roMsg').textContent='Least clashing entry distances: '+res.slice(0,4).map(([g,c])=>`${g} eighths (${Math.round(c*100)}%)`).join(', ')+'. Most clashing: '+res.slice(-2).map(([g,c])=>`${g} (${Math.round(c*100)}%)`).join(', ')+'.';};
$('#roMidi').onclick=()=>{const nv=+$('#roVoices').value,gap=+$('#roGap').value,times=+$('#roTimes').value,m=mel(),tr=[];for(let v=0;v<nv;v++){const oct=$('#roOct').checked?[0,12,-12,24][v]:0,notes=[];let t=v*gap;for(let r=0;r<times;r++)m.forEach(n=>{if(n.m!=null)notes.push({t:t/2,d:n.d/2*.95,m:n.m+oct,v:.75});t+=n.d;});tr.push({name:'Voice '+(v+1),ch:v,prog:[0,4,46,19][v],notes});}saveFile('Round.mid',new Blob([mkMidi(tr,(+$('#roBpm').value||240)/2)],{type:'audio/midi'}));};
$('#roPre').onchange=load;['#roVoices','#roGap','#roTimes','#roOct'].forEach(id=>$(id).addEventListener('change',draw));$('#roText').addEventListener('input',()=>{$('#roPre').value='custom';draw();});
load();stoppers.push(stop);
hooks.round={show:draw,hide:stop,toggle:()=>$('#roPlay').click()};
});

