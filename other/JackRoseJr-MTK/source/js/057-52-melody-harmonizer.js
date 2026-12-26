// Produced by Jack Orville Rose Jr
/* ================= 52 MELODY HARMONIZER ================= */
lazyTool('harmz',()=>{
fillKeys('#hzKey',0);
const hz={notes:store.get('harmz',null),ov:{},best:[],alts:[],held:{}};if(!Array.isArray(hz.notes))hz.notes=[60,60,67,67,69,69,67,null,65,65,64,64,62,62,60,null];
const hzDia=()=>diatonic(+$('#hzKey').value,$('#hzMode').value,+$('#hzType').value);
const HZ_T={0:{3:.4,4:.4,5:.3,1:.2},1:{4:.6,6:.1},2:{5:.3,3:.2},3:{4:.5,0:.35,1:.2},4:{0:.8,5:.35},5:{3:.4,1:.35,4:.2},6:{0:.6}};
function hzBarScore(d,dia,bn){const pcs=dia[d].midis.map(mod12);let s=0;bn.forEach((m,i)=>{if(m==null)return;const w=i===0?2:i===2?1.4:1;s+=pcs.includes(mod12(m))?w:-.35*w;});if(d===0)s+=.15;if(d===6)s-=.6;return s;}
function hzCalc(){const dia=hzDia(),B=Math.ceil(hz.notes.length/4);hz.best=[];hz.alts=[];if(!B)return;const L=[];
 for(let b=0;b<B;b++){const bn=hz.notes.slice(b*4,b*4+4);const row=[0,1,2,3,4,5,6].map(d=>{let s=hzBarScore(d,dia,bn);if(b===0&&d===0)s+=1;if(b===B-1&&d===0)s+=1;if(B>2&&b===B-2&&d===4)s+=.4;return s;});L.push(row);}
 let V=L[0].slice(),P=[];for(let b=1;b<B;b++){const nv=[],np=[];for(let d=0;d<7;d++){let best=-1e9,bi=0;for(let p=0;p<7;p++){const v=V[p]+((HZ_T[p]||{})[d]||0)-(p===d?.25:0);if(v>best){best=v;bi=p;}}nv.push(best+L[b][d]);np.push(bi);}V=nv;P.push(np);}
 let d=V.indexOf(Math.max(...V));const path=[d];for(let b=B-2;b>=0;b--){d=P[b][d];path.unshift(d);}hz.best=path;
 hz.alts=L.map(row=>row.map((s,d)=>[d,s]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]));}
const hzChosen=()=>hz.best.map((d,b)=>hz.ov[b]!=null?hz.ov[b]:d);
function hzRender(){store.set('harmz',hz.notes);hzCalc();const dia=hzDia(),ch=hzChosen();
 $('#hzMel').innerHTML=hz.notes.length?hz.notes.map((m,i)=>`<span class="${i%4===0?'bt':''}">${m==null?'–':SHARPN[mod12(m)]+(Math.floor(m/12)-1)}</span>`).join(''):'<span class="muted" style="border:0;background:none">Play a melody on the keys, one note per beat.</span>';
 $('#hzBars').innerHTML=ch.map((d,b)=>`<div class="hzbar"><div class="lbl">Bar ${b+1}</div><b>${dia[d].sym}</b><span class="muted mono">${dia[d].rn}</span><div class="hzalt">${hz.alts[b].filter(x=>x!==d).slice(0,3).map(x=>`<button class="btn sm" data-b="${b}" data-d="${x}">${dia[x].sym}</button>`).join('')}${hz.ov[b]!=null?`<button class="btn sm" data-b="${b}" data-d="auto" title="Back to the suggestion">↺</button>`:''}</div></div>`).join('');}
function hzOn(m){A.init();if(hz.held[m])hz.held[m].stop();hz.held[m]=voice(m,{inst:'piano'});if(hz.notes.length>=32){toast('8 bars is the most');return;}hz.notes.push(m);hzRender();}
function hzOff(m){if(hz.held[m]){hz.held[m].stop();delete hz.held[m];}}
const hzKb=makeKeyboard($('#hzKb'),48,84,{onDown:hzOn,onUp:hzOff});
KBT.harmz={on:m=>{hzKb.setDown(m,true);hzOn(m);},off:m=>{hzKb.setDown(m,false);hzOff(m);}};
$('#hzBars').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b)return;const k=+b.dataset.b;if(b.dataset.d==='auto')delete hz.ov[k];else hz.ov[k]=+b.dataset.d;hzRender();A.init();playChord(hzDia()[hzChosen()[k]].midis,A.ctx.currentTime,{dur:1.2,style:'strum'});});
$('#hzRest').onclick=()=>{hz.notes.push(null);hzRender();};$('#hzUndo').onclick=()=>{hz.notes.pop();hzRender();};$('#hzClear').onclick=()=>{hz.notes=[];hz.ov={};hzRender();};
$('#hzSample').onclick=()=>{hz.notes=[60,60,67,67,69,69,67,null,65,65,64,64,62,62,60,null];hz.ov={};$('#hzKey').value='0';$('#hzMode').value='major';hzRender();};
['#hzKey','#hzMode','#hzType'].forEach(id=>$(id).addEventListener('change',()=>{hz.ov={};hzRender();}));
const hzBeat=()=>60/Math.max(40,Math.min(200,+$('#hzBpm').value||96));
const hzClock=new Clock(()=>hzBeat(),(s,t)=>{const n=hz.notes.length;if(s>=Math.ceil(n/4)*4){if(!hz.end){hz.end=true;setTimeout(()=>hzClock.stop(),Math.max(0,(t-A.ctx.currentTime)*1000)+400);}return;}
 const m=hz.notes[s];if(m!=null)voice(m+12,{when:t,dur:hzBeat()*.9,vel:.6,inst:'synth'});if(s%4===0){const d=hzChosen()[s/4],ch=hzDia()[d];playChord(ch.midis,t,{dur:hzBeat()*3.9,style:'block',inst:'epiano',bass:ch.midis[0]});}});
hzClock.onVisual=s=>{const sp=$('#hzMel').children;for(let i=0;i<sp.length;i++)sp[i].classList.toggle('on',i===s);if(s%4===0)document.querySelectorAll('#hzBars .hzbar').forEach((b,k)=>b.classList.toggle('on',k===s/4));};
hzClock.onStop=()=>{document.querySelectorAll('#hzMel .on,#hzBars .on').forEach(x=>x.classList.remove('on'));};
{const o=hzClock.start.bind(hzClock);hzClock.start=()=>{if(!hz.notes.length){toast('Play a melody first');return;}hz.end=false;o();};}
const hzToggle=bindPlay(hzClock,$('#hzPlay'),'▶ Play with chords');
$('#hzToCP').onclick=()=>{if(!hz.best.length){toast('Play a melody first');return;}$('#cKey').value=$('#hzKey').value;$('#cMode').value=$('#hzMode').value;$('#cType').value=$('#hzType').value;cs.prog=hzChosen();cRender();store.set('prog',cs.prog);toast('Sent to the Chord Player');};
hzRender();
hooks.harmz={toggle:hzToggle,hide(){relKeys();}};
});

