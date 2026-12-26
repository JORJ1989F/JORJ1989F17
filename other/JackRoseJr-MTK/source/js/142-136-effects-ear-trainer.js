// Produced by Jack Orville Rose Jr
/* ================= 136 EFFECTS EAR TRAINER ================= */
lazyTool('fxear',()=>{
const FX={reverb:['Reverb','A wash of echoes, like a big room or hall, that keeps ringing after the notes stop.'],delay:['Delay (echo)','Distinct repeats of each note that get quieter.'],distortion:['Distortion','Gritty, fuzzy and compressed: the waveform is clipped.'],tremolo:['Tremolo','The volume pulses up and down regularly.'],chorus:['Chorus','A shimmery doubling, as if several players were slightly out of tune with each other.'],flanger:['Flanger','A sweeping “jet plane” whoosh from a very short, moving delay.'],lowpass:['Low-pass filter','Muffled: the high frequencies are cut, like hearing through a wall.'],crush:['Bit crusher','Harsh, digital, lo-fi graininess from reducing the bit depth.']};
const L0=['reverb','delay','distortion','tremolo'],L1=Object.keys(FX);const fe={q:null,answered:false,score:0,total:0};
function chain(c,kind){const inp=c.createGain(),out=c.createGain();out.connect(A.master);const lfo=(f,amt,dst)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.value=amt;o.connect(g);g.connect(dst);o.start();setTimeout(()=>{try{o.stop();}catch(e){}},8000);};
 if(!kind){inp.connect(out);return inp;}
 if(kind==='reverb'){const cv=c.createConvolver();cv.buffer=mkIR(c,2.6);const w=c.createGain();w.gain.value=1;inp.connect(cv);cv.connect(w);w.connect(out);inp.connect(out);}
 else if(kind==='delay'){const d=c.createDelay(2),fb=c.createGain();d.delayTime.value=.33;fb.gain.value=.45;inp.connect(d);d.connect(fb);fb.connect(d);d.connect(out);inp.connect(out);}
 else if(kind==='distortion'){const sh=c.createWaveShaper(),cv=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;cv[i]=Math.tanh(14*x)/Math.tanh(14);}sh.curve=cv;const g=c.createGain();g.gain.value=.35;inp.connect(sh);sh.connect(g);g.connect(out);}
 else if(kind==='tremolo'){const g=c.createGain();g.gain.value=.55;lfo(6,.45,g.gain);inp.connect(g);g.connect(out);}
 else if(kind==='chorus'){[.018,.026].forEach((t,i)=>{const d=c.createDelay(.1);d.delayTime.value=t;lfo(.7+i*.3,.003,d.delayTime);inp.connect(d);d.connect(out);});inp.connect(out);}
 else if(kind==='flanger'){const d=c.createDelay(.05),fb=c.createGain();d.delayTime.value=.003;lfo(.3,.0022,d.delayTime);fb.gain.value=.75;inp.connect(d);d.connect(fb);fb.connect(d);d.connect(out);inp.connect(out);}
 else if(kind==='lowpass'){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=450;f.Q.value=1;inp.connect(f);f.connect(out);}
 else if(kind==='crush'){const sh=c.createWaveShaper(),cv=new Float32Array(4096);for(let i=0;i<4096;i++){const x=i/2047.5-1;cv[i]=Math.round(x*4)/4;}sh.curve=cv;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;inp.connect(sh);sh.connect(lp);lp.connect(out);}
 return inp;}
function phrase(kind){A.init();const c=A.ctx,inp=chain(c,kind),prev=A.route;A.route=inp;try{const t=c.currentTime+.05,src=$('#feSrc').value,b=.3;if(src!=='drums'){[60,64,67,72,71,67,64,62].forEach((m,i)=>voice(m,{inst:'epiano',when:t+i*b,dur:b*.8,vel:.55}));[48,52,55].forEach(m=>voice(m,{inst:'epiano',when:t+8*b,dur:1.4,vel:.4}));}if(src!=='keys'){const st=b/2;for(let s=0;s<16;s++)playDrumCol(s,t+s*st);}}finally{A.route=prev;}}
$('#feNew').onclick=()=>{const P=+$('#feLevel').value?L1:L0;fe.q=P[Math.floor(Math.random()*P.length)];fe.answered=false;$('#feAns').innerHTML=P.map(k=>`<button class="btn" data-k="${k}">${FX[k][0]}</button>`).join('');$('#feMsg').textContent='Listen to the dry version, then the one with the effect.';$('#feTip').textContent='';$('#feDry').disabled=$('#feWet').disabled=false;phrase(null);setTimeout(()=>{if(fe.q)phrase(fe.q);},3200);};
$('#feDry').onclick=()=>phrase(null);$('#feWet').onclick=()=>{if(fe.q)phrase(fe.q);};
$('#feAns').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b||!fe.q)return;if(fe.answered){phrase(b.dataset.k);return;}fe.answered=true;fe.total++;const ok=b.dataset.k===fe.q;stat('fxear',ok);if(ok){fe.score++;b.classList.add('good');}else{b.classList.add('bad');[...$('#feAns').children].forEach(x=>{if(x.dataset.k===fe.q)x.classList.add('good');});}$('#feMsg').textContent=`${ok?'✓':'✗'} ${FX[fe.q][0]}. Click any effect to compare.`;$('#feTip').textContent=FX[fe.q][1];$('#feScore').textContent=fe.score+'/'+fe.total;});
hooks.fxear={toggle:()=>fe.q?$('#feWet').click():$('#feNew').click()};
});

