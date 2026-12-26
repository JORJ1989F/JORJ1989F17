// Produced by Jack Orville Rose Jr
/* ================= 14 SYNTH PLAYGROUND ================= */
const secs=v=>v<1?Math.round(v*1000)+' ms':(+v).toFixed(2)+' s';
const LOGR=(min,max)=>({toS:v=>Math.round(1000*Math.log(v/min)/Math.log(max/min)),fromS:s=>min*Math.pow(max/min,s/1000)});
const WAVES=Object.keys(WAVEFORMS);const SY_LAB={w1:WAVEFORMS,w2:WAVEFORMS,ftype:FILTERS};
const SY_SPEC=[['Oscillators',[['w1','Osc 1 wave',WAVES],['w2','Osc 2 wave',WAVES],['oct2','Osc 2 pitch',[-24,24,1],v=>(v>0?'+':'')+v+' st'],['det','Osc 2 detune',[0,50,1],v=>v+'¢'],['mix','Osc 2 level',[0,1,.01],v=>Math.round(v*100)+'%']]],
 ['Filter',[['ftype','Type',Object.keys(FILTERS)],['cut','Cutoff',LOGR(60,12000),v=>Math.round(v)+' Hz'],['res','Resonance',[0,25,.1],v=>(+v).toFixed(1)],['famt','Env amount',[0,8000,10],v=>Math.round(v)+' Hz']]],
 ['Envelope',[['a','Attack',LOGR(.001,2),secs],['d','Decay',LOGR(.01,3),secs],['s','Sustain',[0,1,.01],v=>Math.round(v*100)+'%'],['r','Release',LOGR(.01,4),secs]]],
 ['LFO',[['ltarget','Target',['pitch','filter','volume']],['lrate','Rate',LOGR(.1,20),v=>(+v).toFixed(1)+' Hz'],['ldepth','Depth',[0,100,1],v=>v+'%']]],
 ['Echo',[['dmix','Echo level',[0,1,.01],v=>Math.round(v*100)+'%'],['dtime','Echo time',LOGR(.05,1.2),secs],['dfb','Repeats',[0,.9,.01],v=>Math.round(v*100)+'%']]]];
const SY_MAP={};SY_SPEC.forEach(([,items])=>items.forEach(([k,,spec,fmt])=>{SY_MAP[k]={spec,fmt};}));
const SY_PRESETS={
 'Warm lead':{w1:'sawtooth',w2:'sawtooth',oct2:0,det:12,mix:.5,ftype:'lowpass',cut:1400,res:4,famt:2500,a:.01,d:.4,s:.6,r:.3,ltarget:'pitch',lrate:5.5,ldepth:12},
 'Fat bass':{w1:'sawtooth',w2:'square',oct2:-12,det:4,mix:.5,ftype:'lowpass',cut:220,res:9,famt:1600,a:.003,d:.22,s:.35,r:.12,ltarget:'pitch',lrate:5,ldepth:0},
 'Soft pad':{w1:'triangle',w2:'sawtooth',oct2:12,det:18,mix:.35,ftype:'lowpass',cut:900,res:2,famt:700,a:.9,d:1,s:.8,r:1.6,ltarget:'filter',lrate:.4,ldepth:25},
 'Pluck':{w1:'square',w2:'sawtooth',oct2:0,det:6,mix:.4,ftype:'lowpass',cut:300,res:6,famt:5000,a:.002,d:.25,s:0,r:.25,ltarget:'pitch',lrate:5,ldepth:0},
 'Brass':{w1:'sawtooth',w2:'sawtooth',oct2:0,det:8,mix:.5,ftype:'lowpass',cut:500,res:1.5,famt:3000,a:.08,d:.5,s:.7,r:.25,ltarget:'pitch',lrate:5,ldepth:6},
 'Wobble bass':{w1:'sawtooth',w2:'square',oct2:-12,det:10,mix:.5,ftype:'lowpass',cut:200,res:14,famt:400,a:.01,d:.3,s:.9,r:.2,ltarget:'filter',lrate:3,ldepth:70},
 'Tremolo organ':{w1:'sine',w2:'sine',oct2:12,det:0,mix:.4,ftype:'lowpass',cut:6000,res:0,famt:0,a:.01,d:.1,s:1,r:.1,ltarget:'volume',lrate:6,ldepth:45}};
[['Square lead','square','square',0,8,.5,'lowpass',2500,2,1500,.005,.3,.7,.15,'pitch',5.5,8],['Chip lead','pulse25','pulse125',12,0,.3,'lowpass',12000,0,0,.002,.1,.9,.05,'pitch',6,0],
 ['Sync lead','brightsaw','sawtooth',7,5,.5,'lp24',1800,8,4000,.005,.25,.6,.15,'pitch',5,6],['Whistle lead','sine','sine2',12,3,.2,'lowpass',4000,1,0,.03,.2,.9,.2,'pitch',6,14],
 ['Reed lead','clar','oboe',0,6,.5,'peak',1200,4,800,.02,.3,.8,.15,'pitch',5,10],['Screamer','sawtooth','brightsq',0,15,.6,'lpres',1500,10,5000,.01,.4,.7,.2,'filter',6,20],
 ['Glass lead','glass','sine',12,4,.4,'highshelf',3000,1,0,.01,.3,.7,.3,'pitch',5,8],['Fifth lead','sawtooth','sawtooth',7,3,.5,'lp24',2200,4,2500,.005,.3,.7,.2,'pitch',5,5],
 ['Nasal lead','oboe','pulse20',0,9,.4,'vowelE',1000,6,0,.02,.3,.8,.15,'pitch',5.5,10],['Soft sine lead','sine','triangle',0,6,.4,'lowpass',3000,0,0,.04,.3,.85,.3,'pitch',5,12],
 ['Buzz lead','buzzy','sawtooth',-12,4,.4,'lp24',2500,6,3000,.005,.25,.7,.15,'pitch',6,6],['Talking lead','sawtooth','sawtooth',0,8,.5,'vowelA',1000,8,0,.01,.3,.8,.2,'filter',2,40],
 ['Sub bass','sine','triangle',-12,0,.3,'lowpass',400,0,100,.005,.4,.9,.15,'pitch',5,0],['Acid bass','sawtooth','sawtooth',0,0,0,'lp24',300,18,3500,.003,.2,.1,.1,'pitch',5,0],
 ['Reese bass','sawtooth','sawtooth',0,25,.6,'lp24',700,3,300,.01,.4,.9,.2,'pitch',5,0],['Square bass','square','sine',-12,0,.5,'lowpass',600,5,1200,.003,.25,.5,.1,'pitch',5,0],
 ['Rubber bass','triangle','sine',-12,0,.5,'lpres',400,6,900,.003,.2,.4,.1,'pitch',5,0],['Growl bass','sawtooth','brightsq',-12,12,.6,'vowelO',800,10,600,.01,.3,.9,.2,'filter',4,60],
 ['Pluck bass','sawtooth','square',-12,5,.4,'lp24',250,8,3000,.002,.18,.1,.1,'pitch',5,0],['80s synth bass','pulse33','sawtooth',-12,8,.5,'lowpass',500,6,2000,.003,.3,.5,.12,'pitch',5,0],
 ['FM-style bass','sine','sine3',0,0,.6,'lowpass',2000,1,1500,.002,.3,.3,.1,'pitch',5,0],['Dub bass','sine','softsaw',-12,0,.3,'lp24',350,2,200,.01,.5,.8,.3,'pitch',5,0],
 ['Wobble bass 2','sawtooth','square',-12,12,.5,'lp24',250,16,600,.01,.3,.9,.2,'filter',4,80],['Distorted bass','brightsaw','brightsq',-12,10,.6,'lowpass',1200,6,1500,.003,.3,.7,.12,'pitch',5,0],
 ['Warm strings pad','sawtooth','sawtooth',0,15,.5,'lowpass',1200,1,600,.8,1,.85,1.5,'pitch',5,4],['Glass pad','glass','sine2',12,10,.4,'highshelf',2000,1,0,.9,1,.8,1.8,'volume',.5,20],
 ['Choir pad','ah','oo',0,12,.5,'lowpass',2500,1,0,1,1,.9,2,'pitch',4.5,6],['Dark pad','softsaw','triangle',-12,10,.5,'lp24',500,2,300,1.2,1,.9,2,'filter',.2,25],
 ['Sweep pad','sawtooth','sawtooth',0,20,.5,'lp24',300,8,3000,1.8,2,.6,2,'filter',.15,40],['Space pad','pulse10','sine',12,15,.4,'peak',1500,6,0,1.5,1,.85,2.5,'filter',.3,30],
 ['Vowel pad','choir','ah',0,10,.5,'vowelO',900,6,300,1,1,.9,2,'filter',.25,35],['Shimmer pad','octaves','glass',12,8,.4,'highpass',300,1,0,1,1,.85,2.5,'volume',4,15],
 ['Bowed pad','string','sawtooth',0,12,.5,'lowpass',1800,2,500,1,1,.85,1.8,'pitch',5,5],['Organ pad','organ8_4','organflute',12,4,.4,'lowpass',4000,0,0,.4,.5,.95,1,'volume',6,20],
 ['Phase pad','sawtooth','sawtooth',0,30,.6,'allpass',800,4,0,1,1,.9,2,'filter',.2,50],['Ice pad','pulse20','pulse40',12,9,.4,'hp24',600,3,0,1,1,.8,2,'volume',3,25],
 ['Harp pluck','triangle','sine',12,0,.3,'lowpass',800,2,6000,.002,.6,0,.6,'pitch',5,0],['Marimba pluck','sine','sine3',0,0,.5,'lowpass',2000,0,0,.002,.4,0,.3,'pitch',5,0],
 ['Bell','sine','fibonacci',24,0,.5,'lowpass',8000,0,0,.002,1.8,0,1.5,'pitch',5,0],['Music box','sine','glass',24,0,.4,'highshelf',3000,1,0,.002,1.2,0,1,'pitch',5,0],
 ['Electric piano','sine','triangle',12,3,.3,'lowpass',2500,0,1500,.003,1.2,.2,.5,'volume',4.5,25],['Clav','pulse25','pulse20',0,5,.4,'bp24',1200,4,2500,.002,.3,.1,.1,'pitch',5,0],
 ['Harpsichord-ish','sawtooth','pulse33',12,3,.4,'hp24',400,2,0,.002,.8,0,.3,'pitch',5,0],['Kalimba','sine','sine3',0,0,.3,'lowpass',3000,0,0,.001,.5,0,.4,'pitch',5,0],
 ['Steel drum','sine','evens',0,0,.5,'peak',1500,4,0,.002,.5,0,.4,'pitch',5,0],['Koto pluck','sawtooth','triangle',0,4,.4,'lowpass',600,6,4000,.002,.5,0,.4,'pitch',6,0],
 ['Synth brass','sawtooth','sawtooth',0,10,.5,'lp24',600,2,3000,.06,.4,.75,.25,'pitch',5,5],['Horn section','brass','sawtooth',0,8,.4,'lowpass',900,1,2000,.08,.4,.8,.25,'pitch',5,6],
 ['Flute','sine','triangle',0,3,.2,'lowpass',2500,0,0,.06,.2,.9,.2,'pitch',5,12],['Clarinet','clar','softsq',0,2,.3,'lowpass',2500,1,500,.03,.2,.9,.15,'pitch',5,6],
 ['Oboe','oboe','pulse40',0,3,.3,'peak',1300,3,0,.03,.2,.9,.15,'pitch',5.5,8],['Harmonica','pulse25','clar',0,6,.4,'bpwide',1500,2,0,.03,.2,.85,.15,'pitch',6,15],
 ['Accordion','sawtooth','pulse33',0,10,.5,'lowpass',3000,1,0,.03,.2,.9,.15,'volume',5,12],['Bagpipe','oboe','sawtooth',0,0,.3,'peak',1800,5,0,.02,.1,.95,.08,'pitch',5,0],
 ['Robot voice','pulse20','sawtooth',0,0,.5,'vowelA',1000,10,0,.01,.2,.9,.15,'filter',3,50],['Ooh voice','oo','sine',0,6,.4,'vowelU',1000,6,0,.1,.3,.9,.4,'pitch',5,10],
 ['Ee voice','ee','sawtooth',0,6,.3,'vowelI',1000,6,0,.1,.3,.9,.4,'pitch',5,10],['Telephone','sawtooth','square',0,5,.5,'telephone',1000,2,0,.01,.2,.9,.15,'pitch',5,0],
 ['AM radio','sawtooth','sine',12,0,.4,'radio',1200,2,0,.01,.2,.9,.15,'volume',8,10],['Wide vibrato','sine','triangle',0,0,.4,'lowpass',5000,0,0,.05,.2,1,.3,'pitch',.5,100],
 ['Laser','square','sawtooth',12,10,.5,'hp24',800,5,0,.001,.3,0,.2,'pitch',12,100],['Seasick','sawtooth','sawtooth',0,30,.6,'lowpass',2000,2,0,.05,.3,.9,.3,'pitch',.8,60],
 ['Tremolo keys','triangle','sine',12,0,.3,'lowpass',3000,0,0,.01,.6,.6,.4,'volume',7,70],['Underwater','triangle','sine',-12,4,.5,'lp48',400,10,200,.1,.5,.9,.6,'filter',.6,40],
 ['Chiptune bass','pulse25','triangle',-12,0,.4,'lowpass',8000,0,0,.002,.1,.9,.05,'pitch',6,0]].forEach(([n,w1,w2,oct2,det,mix,ftype,cut,res,famt,a,d,s_,r,ltarget,lrate,ldepth])=>{if(!SY_PRESETS[n])SY_PRESETS[n]={w1,w2,oct2,det,mix,ftype,cut,res,famt,a,d,s:s_,r,ltarget,lrate,ldepth};});
const SY=Object.assign({dmix:0,dtime:.33,dfb:.35},SY_PRESETS['Warm lead']);
{const saved=store.get('synth',null);if(saved&&typeof saved==='object')for(const k in SY)if(saved[k]!=null&&typeof saved[k]===typeof SY[k])SY[k]=saved[k];}
const sy={out:null,an:null,lfo:null,raf:0,held:{},buf:null};
function syInit(){const c=A.init();if(sy.out)return;sy.out=c.createGain();sy.out.gain.value=.9;sy.an=c.createAnalyser();sy.an.fftSize=2048;sy.out.connect(sy.an);sy.an.connect(A.master);sy.lfo=c.createOscillator();sy.lfo.frequency.value=SY.lrate;sy.lfo.start();
 sy.dl=c.createDelay(2);sy.fb=c.createGain();sy.wet=c.createGain();sy.out.connect(sy.dl);sy.dl.connect(sy.fb);sy.fb.connect(sy.dl);sy.dl.connect(sy.wet);sy.wet.connect(sy.an);syFx();}
function syFx(){if(!sy.dl)return;const t=A.ctx.currentTime;sy.dl.delayTime.setTargetAtTime(SY.dtime,t,.03);sy.fb.gain.setTargetAtTime(SY.dfb,t,.03);sy.wet.gain.setTargetAtTime(SY.dmix*.8,t,.03);}
function syVoice(m,when,dur){
 syInit();const c=A.ctx,t=Math.max(when??c.currentTime,c.currentTime),P={...SY},f=mtof(m);
 const o1=c.createOscillator(),o2=c.createOscillator();setWave(o1,P.w1);setWave(o2,P.w2);o1.frequency.value=f;o2.frequency.value=f*Math.pow(2,P.oct2/12);o2.detune.value=P.det;
 const g1=c.createGain(),g2=c.createGain();g1.gain.value=1-P.mix*.5;g2.gain.value=P.mix;
 const fl=filterChain(c,P.ftype,P.res),top=Math.min(18000,P.cut+P.famt),cl=v=>Math.max(10,Math.min(20000,v));
 fl.each((p,r)=>{p.setValueAtTime(cl(P.cut*r),t);p.linearRampToValueAtTime(cl(top*r),t+P.a);p.setTargetAtTime(cl(Math.min(18000,P.cut+P.famt*P.s)*r),t+P.a,P.d/3);});
 const vca=c.createGain();vca.gain.setValueAtTime(0,t);vca.gain.linearRampToValueAtTime(.28,t+P.a);vca.gain.setTargetAtTime(.28*P.s+.0001,t+P.a,P.d/3);
 const trem=c.createGain();trem.gain.value=1;let lg=null;
 o1.connect(g1);o2.connect(g2);g1.connect(fl.input);g2.connect(fl.input);fl.output.connect(vca);vca.connect(trem);trem.connect(sy.out);
 if(P.ldepth>0){lg=c.createGain();sy.lfo.connect(lg);
  if(P.ltarget==='pitch'){lg.gain.value=P.ldepth;lg.connect(o1.detune);lg.connect(o2.detune);}
  else if(P.ltarget==='filter'){lg.gain.value=P.ldepth*24;fl.detune().forEach(d=>lg.connect(d));}
  else{const d=P.ldepth/100*.5;trem.gain.value=1-d;lg.gain.value=d;lg.connect(trem.gain);}}
 o1.start(t);o2.start(t);
 let done=false;
 const h={stop(at){if(done)return;done=true;const s=Math.max(at??c.currentTime,t+.002);if(vca.gain.cancelAndHoldAtTime)vca.gain.cancelAndHoldAtTime(s);else{vca.gain.cancelScheduledValues(s);vca.gain.setValueAtTime(Math.max(vca.gain.value,.0001),s);}vca.gain.setTargetAtTime(0,s,P.r/4);
  const end=s+P.r*1.5+.05;o1.stop(end);o2.stop(end);o1.onended=()=>{fl.disconnect();[g1,g2,vca,trem,lg].forEach(n=>{if(n){try{n.disconnect();}catch(e){}}});};}};
 if(dur!=null)h.stop(t+dur);return h;
}
function syOn(m){if(sy.held[m])sy.held[m].stop();sy.held[m]=syVoice(m);}
function syOff(m){if(sy.held[m]){sy.held[m].stop();delete sy.held[m];}}
const syKb=makeKeyboard($('#syKb'),48,72,{onDown:syOn,onUp:syOff});
KBT.synth={on:m=>{syKb.setDown(m,true);syOn(m);},off:m=>{syKb.setDown(m,false);syOff(m);}};
function syCtlRender(){
 $('#syCtl').innerHTML=SY_SPEC.map(([g,items])=>`<div class="panel"><h3>${g}</h3>${items.map(([k,lab,spec,fmt])=>{const id='sy_'+k;
  if(typeof spec[0]==='string')return`<div class="knob"><label for="${id}">${lab}</label><select id="${id}" data-k="${k}">${spec.map(o=>`<option value="${o}"${SY[k]===o?' selected':''}>${SY_LAB[k]&&SY_LAB[k][o]?SY_LAB[k][o].name:o}</option>`).join('')}</select><output></output></div>`;
  const lin=Array.isArray(spec);const val=lin?SY[k]:spec.toS(SY[k]);const at=lin?`min="${spec[0]}" max="${spec[1]}" step="${spec[2]}"`:'min="0" max="1000" step="1"';
  return`<div class="knob"><label for="${id}">${lab}</label><input type="range" id="${id}" data-k="${k}" ${at} value="${val}"><output id="${id}_o">${fmt(SY[k])}</output></div>`;}).join('')}</div>`).join('');}
$('#syCtl').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;const{spec,fmt}=SY_MAP[k];
 if(typeof spec[0]==='string')SY[k]=e.target.value;else{SY[k]=Array.isArray(spec)?+e.target.value:spec.fromS(+e.target.value);$('#sy_'+k+'_o').textContent=fmt(SY[k]);}
 if(k==='lrate'&&sy.lfo)sy.lfo.frequency.setTargetAtTime(SY.lrate,A.ctx.currentTime,.02);if(/^d(mix|time|fb)$/.test(k))syFx();
 $('#sySel').value='';store.set('synth',SY);});
function sySelRender(v){const U=store.get('sySaved',{})||{},un=Object.keys(U).sort();$('#sySel').innerHTML='<option value="">Custom</option><optgroup label="Built-in">'+Object.keys(SY_PRESETS).map(k=>`<option value="${k}">${k}</option>`).join('')+'</optgroup>'+(un.length?'<optgroup label="My sounds">'+un.map(k=>`<option value="u:${esc(k)}">${esc(k)}</option>`).join('')+'</optgroup>':'');if(v!=null)$('#sySel').value=v;}
sySelRender();
$('#sySel').onchange=e=>{const v=e.target.value,U=store.get('sySaved',{})||{},p=v.startsWith('u:')?U[v.slice(2)]:SY_PRESETS[v];if(!p)return;Object.assign(SY,p);if(v.startsWith('u:'))$('#syName').value=v.slice(2);syCtlRender();if(sy.lfo)sy.lfo.frequency.value=SY.lrate;syFx();store.set('synth',SY);};
$('#sySave').onclick=()=>{const n=$('#syName').value.trim();if(!n){toast('Type a name for your sound');$('#syName').focus();return;}const U=store.get('sySaved',{})||{};U[n]={...SY};store.set('sySaved',U);sySelRender('u:'+n);toast(`Saved “${n}”`);};
$('#syDel').onclick=()=>{const v=$('#sySel').value;if(!v.startsWith('u:')){toast('Choose one of your saved sounds first');return;}const U=store.get('sySaved',{})||{};delete U[v.slice(2)];store.set('sySaved',U);sySelRender('');toast('Deleted');};
const syScope=$('#syScope'),syCx=syScope.getContext('2d');
function syDraw(){sy.raf=requestAnimationFrame(syDraw);const[w,h]=fitCanvas(syScope,syCx);syCx.fillStyle='#0b0b0b';syCx.fillRect(0,0,w,h);syCx.fillStyle='#222';syCx.fillRect(0,Math.round(h/2),w,1);
 if(!sy.an){syCx.fillStyle='#8a8a8a';syCx.font='14px Archivo,system-ui,sans-serif';syCx.textAlign='center';syCx.fillText('Play a note to see its waveform',w/2,h/2-12);syCx.textAlign='left';return;}
 const d=sy.buf||(sy.buf=new Float32Array(sy.an.fftSize));sy.an.getFloatTimeDomainData(d);let st=0;for(let i=1;i<d.length/2;i++){if(d[i-1]<0&&d[i]>=0){st=i;break;}}
 const n=Math.min(1024,d.length-st);syCx.strokeStyle='#ffb000';syCx.lineWidth=2;syCx.beginPath();for(let i=0;i<n;i++){const x=i/n*w,y=h/2-d[st+i]*h*.42;i?syCx.lineTo(x,y):syCx.moveTo(x,y);}syCx.stroke();}
const syReleaseAll=()=>{relKeys();Object.keys(sy.held).forEach(m=>{syOff(+m);syKb.setDown(+m,false);});};
stoppers.push(syReleaseAll);
syCtlRender();
hooks.synth={show(){cancelAnimationFrame(sy.raf);syDraw();},hide(){cancelAnimationFrame(sy.raf);syReleaseAll();}};

