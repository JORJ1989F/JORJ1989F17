// Produced by Jack Orville Rose Jr
/* ================= 53 SAMPLER PADS ================= */
lazyTool('pads',()=>{
const PD_KEYS=['1','2','3','4','q','w','e','r','a','s','d','f','z','x','c','v'];
const PD_DEF=['kick','snare','clap','hat','ohat','rim','tomHi','tom','tomFl','ride','crash','cowbell','t:bass','t:stab','t:bell','t:lead'];
const PD_NM={kick:'Kick',snare:'Snare',clap:'Clap',hat:'Hi-hat',ohat:'Open hat',rim:'Rim',tomHi:'High tom',tom:'Mid tom',tomFl:'Floor tom',ride:'Ride',crash:'Crash',cowbell:'Cowbell','t:bass':'Bass note','t:stab':'Chord stab','t:bell':'Bell','t:lead':'Synth note'};
const pd={pads:store.get('pads',null),sel:0,bufs:{},rev:new Map(),act:{}};
if(!Array.isArray(pd.pads)||pd.pads.length!==16)pd.pads=PD_DEF.map(id=>({src:'b:'+id,name:PD_NM[id],start:0,end:100,pitch:0,vol:85,rev:false,choke:false}));
const pdSave=()=>store.set('pads',pd.pads);
async function pdBuiltins(){for(const id of PD_DEF){const k='b:'+id;if(pd.bufs[k])continue;try{pd.bufs[k]=await renderOffline(id.startsWith('t:')?1.6:2.2,()=>{
 if(id==='t:bass')voice(36,{inst:'bass',when:0,dur:.8,vel:.9});else if(id==='t:stab')[60,64,67,72].forEach(m=>voice(m,{inst:'epiano',when:0,dur:.5,vel:.6}));else if(id==='t:bell')voice(76,{inst:'bell',when:0,dur:1.2,vel:.7});else if(id==='t:lead')voice(67,{inst:'synth',when:0,dur:.6,vel:.7});else DRUMS[id](0.005);});}catch(e){}}pdDraw();}
async function pdUserLoad(){let recs=[];try{recs=(await idbAll()).filter(r=>r.kind==='pad');}catch(e){return;}for(const r of recs){try{pd.bufs['u:'+r.id]=await smpDecode(r.bytes);}catch(e){}}pdRender();pdDraw();}
function pdRevBuf(b){if(pd.rev.has(b))return pd.rev.get(b);const r=new AudioBuffer({length:b.length,sampleRate:b.sampleRate,numberOfChannels:b.numberOfChannels});for(let c=0;c<b.numberOfChannels;c++){const s=b.getChannelData(c),d=r.getChannelData(c);for(let i=0,n=s.length;i<n;i++)d[i]=s[n-1-i];}pd.rev.set(b,r);return r;}
function pdPlay(i,vel=1){const p=pd.pads[i],b=pd.bufs[p.src];const cell=document.querySelector(`#pdGrid [data-p="${i}"]`);if(cell){cell.classList.add('hit');setTimeout(()=>cell.classList.remove('hit'),100);}
 if(!b){toast('Still preparing the sounds…');return;}A.init();const c=A.ctx,buf=p.rev?pdRevBuf(b):b,D=b.duration,s0=p.start/100*D,s1=Math.max(s0+.005,p.end/100*D),off=p.rev?D-s1:s0;
 const src=c.createBufferSource();src.buffer=buf;src.playbackRate.value=Math.pow(2,p.pitch/12);const g=c.createGain();g.gain.value=p.vol/100*vel;src.connect(g);g.connect(A.master);src.start(c.currentTime,off,s1-s0);
 if(pd.act[i])pdStopPad(i,true);pd.act[i]={src,g};src.onended=()=>{if(pd.act[i]&&pd.act[i].src===src)delete pd.act[i];};}
function pdStopPad(i,force){const a=pd.act[i];if(!a)return;if(!force&&!pd.pads[i].choke)return;const t=A.ctx.currentTime;a.g.gain.setTargetAtTime(0,t,.02);try{a.src.stop(t+.1);}catch(e){}delete pd.act[i];}
function pdRender(){$('#pdGrid').innerHTML=pd.pads.map((p,i)=>`<button class="pad${i===pd.sel?' sel':''}${p.src.startsWith('u:')?' user':''}" data-p="${i}"><b>${esc(p.name)}</b><span class="mono">${PD_KEYS[i].toUpperCase()}</span></button>`).join('');pdCtl();}
function pdCtl(){const p=pd.pads[pd.sel],sn=$('#pdSelName');if(sn)sn.textContent=`Pad ${pd.sel+1}: ${p.name}`;[['pdStart','start','%'],['pdEnd','end','%'],['pdPitch','pitch',''],['pdVol','vol','']].forEach(([id,k,u])=>{$('#'+id).value=p[k];const v=$('#'+id+'V');if(v)v.textContent=(k==='pitch'&&p[k]>0?'+':'')+p[k]+u;});$('#pdRev').checked=p.rev;$('#pdChoke').checked=p.choke;pdDraw();}
const pdCan=$('#pdWave'),pdCx=pdCan.getContext('2d');
function pdDraw(){const[w,h]=fitCanvas(pdCan,pdCx);pdCx.fillStyle='#0b0b0b';pdCx.fillRect(0,0,w,h);const p=pd.pads[pd.sel],b=pd.bufs[p.src];if(!b){pdCx.fillStyle='#777';pdCx.font='14px Archivo,sans-serif';pdCx.fillText('Preparing…',10,h/2);return;}
 const d=b.getChannelData(0),per=Math.max(1,Math.floor(d.length/w));const x0=p.start/100*w,x1=p.end/100*w;pdCx.fillStyle='rgba(63,208,201,.15)';pdCx.fillRect(x0,0,x1-x0,h);
 for(let x=0;x<w;x++){let lo=0,hi=0;const o=(p.rev?(w-1-x):x)*per;for(let i=0;i<per;i+=Math.max(1,per>>6)){const v=d[o+i]||0;if(v<lo)lo=v;if(v>hi)hi=v;}pdCx.fillStyle=x>=x0&&x<=x1?'#ffb000':'#5a4610';pdCx.fillRect(x,h/2-hi*h*.45,1,Math.max(1,(hi-lo)*h*.45));}
 pdCx.fillStyle='#3fd0c9';pdCx.fillRect(x0,0,2,h);pdCx.fillRect(x1-2,0,2,h);}
$('#pdGrid').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-p]');if(!b)return;e.preventDefault();const i=+b.dataset.p;pd.sel=i;document.querySelectorAll('#pdGrid .pad').forEach((x,k)=>x.classList.toggle('sel',k===i));pdCtl();pdPlay(i);});
['pointerup','pointerleave'].forEach(ev=>$('#pdGrid').addEventListener(ev,e=>{const b=e.target.closest('[data-p]');if(b)pdStopPad(+b.dataset.p);}));
const pdHeld=new Set();
document.addEventListener('keydown',e=>{if(current!=='pads'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT'||tag==='TEXTAREA')return;const i=PD_KEYS.indexOf(e.key.toLowerCase());if(i<0)return;e.preventDefault();e.stopPropagation();pdHeld.add(i);pdPlay(i);},true);
document.addEventListener('keyup',e=>{if(current!=='pads')return;const i=PD_KEYS.indexOf(e.key.toLowerCase());if(i>=0){pdHeld.delete(i);pdStopPad(i);}});
[['pdStart','start'],['pdEnd','end'],['pdPitch','pitch'],['pdVol','vol']].forEach(([id,k])=>$('#'+id).addEventListener('input',e=>{const p=pd.pads[pd.sel];p[k]=+e.target.value;if(k==='start'&&p.start>=p.end)p.end=Math.min(100,p.start+1);if(k==='end'&&p.end<=p.start)p.start=Math.max(0,p.end-1);pdCtl();pdSave();}));
['pdStart','pdEnd','pdPitch'].forEach(id=>$('#'+id).addEventListener('change',()=>pdPlay(pd.sel)));
$('#pdRev').onchange=()=>{pd.pads[pd.sel].rev=$('#pdRev').checked;pdSave();pdDraw();pdPlay(pd.sel);};$('#pdChoke').onchange=()=>{pd.pads[pd.sel].choke=$('#pdChoke').checked;pdSave();};
$('#pdFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const bytes=await f.arrayBuffer(),b=await smpDecode(bytes),id='pad'+Date.now();pd.bufs['u:'+id]=b;const p=pd.pads[pd.sel];Object.assign(p,{src:'u:'+id,name:f.name.replace(/\.[^.]+$/,'').slice(0,24),start:0,end:100,pitch:0,rev:false});pdSave();pdRender();pdPlay(pd.sel);
 try{await idbPut({id,kind:'pad',name:p.name,bytes});}catch(err){toast('Loaded for this visit only (this browser blocks saving)');}}catch(err){toast('That file couldn’t be read as audio');}};
$('#pdReset').onclick=()=>{const id=PD_DEF[pd.sel];Object.assign(pd.pads[pd.sel],{src:'b:'+id,name:PD_NM[id],start:0,end:100,pitch:0,rev:false});pdSave();pdRender();pdPlay(pd.sel);};
$('#pdRename').onclick=()=>{const p=pd.pads[pd.sel];const inp=document.createElement('input');inp.type='text';inp.value=p.name;inp.maxLength=24;inp.style.cssText='width:180px';$('#pdSelName').replaceWith(inp);inp.id='pdSelNameIn';inp.focus();inp.select();const done=()=>{p.name=inp.value.trim()||p.name;pdSave();const b=document.createElement('b');b.id='pdSelName';b.style.fontSize='18px';inp.replaceWith(b);pdRender();};inp.addEventListener('blur',done);inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')inp.blur();});};
document.querySelectorAll('#t-pads [data-chop]').forEach(b=>b.onclick=()=>{const n=+b.dataset.chop,p=pd.pads[pd.sel],span=(p.end-p.start)/n;for(let k=0;k<n;k++){const i=(pd.sel+k)%16;pd.pads[i]=Object.assign({},p,{name:`${p.name.replace(/ \d+$/,'')} ${k+1}`,start:Math.round(p.start+k*span),end:Math.round(p.start+(k+1)*span)});}pdSave();pdRender();toast(`Chopped into ${n} pads`);});
window.addEventListener('resize',()=>{if(current==='pads')pdDraw();});
pdRender();
hooks.pads={show(){pdBuiltins();pdDraw();},midi(m,v,on){const i=m>=36&&m<=51?m-36:mod12(m)+(m%24>=12?4:0)%16;if(on)pdPlay(i%16,.4+.6*v);else pdStopPad(i%16);}};
pdUserLoad();
});

