// Produced by Jack Orville Rose Jr
/* ================= 110 RETRO SOUND EFFECTS ================= */
lazyTool('sfx',()=>{
const KS=[['f0','Start pitch (Hz)',30,3000,1],['f1','End pitch (Hz)',30,3000,1],['slide','Slide time',.01,1.5,.01],['att','Attack',0,.3,.005],['sus','Hold',0,.8,.01],['dec','Fade',.02,1.5,.01],['vibD','Vibrato depth (cents)',0,300,1],['vibR','Vibrato speed (Hz)',1,30,.5],['arpT','Jump time (0 = off)',0,.5,.01],['arpM','Jump interval (semitones)',-12,24,1],['lp','Filter (Hz)',300,16000,10],['crush','Bit crush',0,1,.01],['vol','Volume',0,1,.01]];
let P={wave:'square',f0:880,f1:880,slide:.1,att:0,sus:.05,dec:.25,vibD:0,vibR:8,arpT:.08,arpM:7,lp:16000,crush:0,vol:.5};const hist=[];
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
const CAT={'Coin':()=>{const f=R(700,1300);return{wave:pick(['square','triangle']),f0:f,f1:f,slide:.1,att:0,sus:R(.02,.08),dec:R(.15,.35),vibD:0,vibR:8,arpT:R(.05,.1),arpM:pick([5,7,12]),lp:16000,crush:0};},
 'Laser':()=>({wave:pick(['square','sawtooth']),f0:R(900,2400),f1:R(80,400),slide:R(.1,.3),att:0,sus:R(0,.05),dec:R(.1,.3),vibD:R(0,60),vibR:R(10,25),arpT:0,arpM:0,lp:16000,crush:R(0,.3)}),
 'Explosion':()=>({wave:'noise',f0:R(300,1000),f1:R(30,90),slide:R(.3,.8),att:0,sus:R(.05,.2),dec:R(.4,1.2),vibD:0,vibR:8,arpT:0,arpM:0,lp:R(1500,5000),crush:R(0,.5)}),
 'Power-up':()=>({wave:pick(['square','triangle','sawtooth']),f0:R(200,500),f1:R(900,2000),slide:R(.3,.6),att:0,sus:R(.2,.4),dec:R(.1,.3),vibD:R(20,80),vibR:R(10,20),arpT:0,arpM:0,lp:16000,crush:0}),
 'Hit':()=>({wave:pick(['noise','square','sawtooth']),f0:R(200,700),f1:R(40,150),slide:R(.05,.15),att:0,sus:0,dec:R(.08,.2),vibD:0,vibR:8,arpT:0,arpM:0,lp:R(3000,9000),crush:R(0,.4)}),
 'Jump':()=>({wave:'square',f0:R(200,400),f1:R(600,1100),slide:R(.1,.25),att:0,sus:R(.02,.08),dec:R(.1,.25),vibD:0,vibR:8,arpT:0,arpM:0,lp:16000,crush:0}),
 'Blip':()=>{const f=R(500,1500);return{wave:pick(['square','sine','triangle']),f0:f,f1:f,slide:.1,att:0,sus:R(.01,.04),dec:R(.04,.1),vibD:0,vibR:8,arpT:0,arpM:0,lp:16000,crush:0};},
 'Game over':()=>({wave:pick(['square','triangle']),f0:R(500,700),f1:R(80,150),slide:R(.8,1.4),att:0,sus:R(.3,.6),dec:R(.3,.8),vibD:R(30,90),vibR:R(5,9),arpT:0,arpM:0,lp:9000,crush:R(0,.3)}),
 'Random':()=>Object.fromEntries([['wave',pick(['square','sawtooth','triangle','sine','noise'])],...KS.filter(k=>k[0]!=='vol').map(([k,,a,b,s])=>[k,Math.round(R(a,b)/s)*s])])};
$('#sfxCats').innerHTML=Object.keys(CAT).map(k=>`<button class="btn" data-c="${k}">${k}</button>`).join('');
$('#sfxWave').insertAdjacentHTML('beforeend','<optgroup label="More waves">'+Object.entries(WAVEFORMS).filter(([,v])=>v.fn).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('')+'</optgroup>');
function knobs(){$('#sfxWave').value=P.wave;$('#sfxKnobs').innerHTML=KS.map(([k,l,a,b,s])=>`<div class="ctl"><label>${l} <span class="mono" data-v="${k}">${+(+P[k]).toFixed(3)}</span></label><input type="range" min="${a}" max="${b}" step="${s}" value="${P[k]}" data-k="${k}"></div>`).join('');}
let nb=null;function noiseBuf(c){if(nb&&nb.sampleRate===c.sampleRate&&nb._c===c)return nb;const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){if(i%8===0)v=Math.random()*2-1;d[i]=v;}b._c=c;nb=b;return b;}
function play(p,t){const c=A.ctx,total=p.att+p.sus+p.dec;let src,fp;if(p.wave==='noise'){src=c.createBufferSource();src.buffer=noiseBuf(c);src.loop=true;fp=src.playbackRate;fp.setValueAtTime(p.f0/1000,t);if(Math.abs(p.f1-p.f0)>1)fp.exponentialRampToValueAtTime(Math.max(.01,p.f1/1000),t+p.slide);}
 else{src=c.createOscillator();setWave(src,p.wave);fp=src.frequency;fp.setValueAtTime(p.f0,t);if(Math.abs(p.f1-p.f0)>1)fp.exponentialRampToValueAtTime(Math.max(20,p.f1),t+p.slide);}
 if(p.arpT>0&&p.arpM)src.detune.setValueAtTime(p.arpM*100,t+p.arpT);
 if(p.vibD>0){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=p.vibR;lg.gain.value=p.vibD;l.connect(lg);lg.connect(src.detune);l.start(t);l.stop(t+total+.05);}
 const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=p.lp;const g=c.createGain(),vol=(p.vol??.5)*(p.wave==='noise'?.8:.35);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.max(.002,p.att));g.gain.setValueAtTime(vol,t+p.att+p.sus);g.gain.linearRampToValueAtTime(0,t+total);
 let last=lp;if(p.crush>0){const sh=c.createWaveShaper(),lv=Math.max(2,Math.round(Math.pow(2,8-p.crush*6.5))),cv=new Float32Array(4096);for(let i=0;i<4096;i++){const x=i/2047.5-1;cv[i]=Math.round(x*lv/2)/(lv/2);}sh.curve=cv;lp.connect(sh);last=sh;}
 src.connect(lp);last.connect(g);g.connect(A.master);src.start(t);src.stop(t+total+.05);return total;}
function go(add){A.init();play(P,A.ctx.currentTime+.01);if(add){hist.unshift({...P,n:add});if(hist.length>10)hist.pop();histR();}}
function histR(){$('#sfxHist').innerHTML=hist.map((h,i)=>`<button class="btn sm" data-h="${i}">▶ ${esc(h.n)}</button>`).join('')||'<span class="muted">Sounds you make appear here.</span>';}
$('#sfxCats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;P={...P,...CAT[b.dataset.c](),vol:P.vol};knobs();go(b.dataset.c+' '+(hist.filter(h=>h.n.startsWith(b.dataset.c)).length+1));});
$('#sfxHist').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;const{n,...p}=hist[+b.dataset.h];P=p;knobs();go();});
$('#sfxKnobs').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;P[k]=+e.target.value;$('#sfxKnobs').querySelector(`[data-v="${k}"]`).textContent=+(+e.target.value).toFixed(3);});
$('#sfxKnobs').addEventListener('change',()=>go());$('#sfxWave').onchange=()=>{P.wave=$('#sfxWave').value;go();};
$('#sfxPlay').onclick=()=>go();$('#sfxMut').onclick=()=>{KS.forEach(([k,,a,b,s])=>{if(k==='vol')return;P[k]=Math.max(a,Math.min(b,Math.round((P[k]+(Math.random()-.5)*(b-a)*.12)/s)*s));});knobs();go('Mutation '+(hist.filter(h=>h.n.startsWith('Mutation')).length+1));};
$('#sfxWav').onclick=async()=>{const tot=P.att+P.sus+P.dec;try{const b=await renderOffline(tot+.3,()=>play(P,.02));saveFile('Sound effect.wav',wavBlob(b));}catch(e){toast('Couldn’t render');}};
knobs();
hooks.sfx={toggle:()=>go()};
});

