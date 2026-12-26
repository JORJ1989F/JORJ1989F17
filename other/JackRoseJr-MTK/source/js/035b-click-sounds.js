// Produced by Jack Orville Rose Jr
/* ================= click sounds for the Metronome and Click Track Builder (shared catalog) ================= */
/* lv: 0 = accent (bar start), 1 = beat, 2 = subdivision. vol: 0..1 */
const CLICKS={};
{const tone=(t,out,f0,f1,dec,vol,wave='sine')=>{const c=A.ctx,o=c.createOscillator(),g=c.createGain();setWave(o,wave);o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dec*.7);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.002);g.gain.exponentialRampToValueAtTime(.001,t+dec);o.connect(g);g.connect(out);o.start(t);o.stop(t+dec+.03);},
 nz=(t,out,type,f,q,dec,vol)=>{const c=A.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=A.noise;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.5);s.stop(t+dec+.02);},
 bell=(t,out,f,ratios,dec,vol)=>ratios.forEach((r,i)=>tone(t,out,f*r,f*r,dec/(1+i*.6),vol/(i+1))),
 C=(id,name,fn)=>{CLICKS[id]={name,fn};},P=(a,lv)=>a[Math.min(lv,a.length-1)];
 C('sinehi','Sine blip (high)',(t,lv,v,o)=>tone(t,o,P([2000,1500,1200],lv),P([2000,1500,1200],lv),.05,.5*v));
 C('sinelo','Sine blip (low)',(t,lv,v,o)=>tone(t,o,P([880,660,520],lv),P([880,660,520],lv),.07,.6*v));
 C('sqtick','Square tick',(t,lv,v,o)=>tone(t,o,P([2400,1800,1400],lv),P([2400,1800,1400],lv),.02,.25*v,'square'));
 C('tripip','Triangle pip',(t,lv,v,o)=>tone(t,o,P([1500,1100,900],lv),P([1500,1100,900],lv),.05,.6*v,'triangle'));
 C('sawbuzz','Saw buzz',(t,lv,v,o)=>tone(t,o,P([700,500,400],lv),P([700,500,400],lv),.04,.25*v,'sawtooth'));
 C('watch','Digital watch',(t,lv,v,o)=>{tone(t,o,4000,4000,.015,.2*v,'square');if(lv===0)tone(t+.06,o,4000,4000,.015,.2*v,'square');});
 C('oldmetro','Old wind-up metronome',(t,lv,v,o)=>{nz(t,o,'bandpass',P([3500,3000,2600],lv),2,.015,1.2*v);tone(t,o,P([1300,1000,900],lv),P([1300,1000,900],lv),.025,.2*v,'triangle');if(lv===0)bell(t,o,2200,[1,2.7],.3,.12*v);});
 C('seiko','Electronic beeper',(t,lv,v,o)=>tone(t,o,P([1760,880,880],lv),P([1760,880,880],lv),.08,.4*v,'square'));
 C('pulse','Pulse beep',(t,lv,v,o)=>tone(t,o,P([1000,800,700],lv),P([1000,800,700],lv),.06,.35*v,'pulse25'));
 C('glassping','Glass ping',(t,lv,v,o)=>tone(t,o,P([1600,1200,1000],lv),P([1600,1200,1000],lv),.25,.45*v,'glass'));
 C('bell','Bell',(t,lv,v,o)=>bell(t,o,P([1800,1200,1000],lv),[1,2.76],.5,.4*v));
 C('triangle','Orchestral triangle',(t,lv,v,o)=>bell(t,o,3200,[1,2.71,5.4],lv?.25:.7,.25*v));
 C('cowbell2','Cowbell (bright)',(t,lv,v,o)=>{tone(t,o,P([840,700,620],lv),P([840,700,620],lv),.15,.25*v,'square');tone(t,o,P([1260,1050,930],lv),P([1260,1050,930],lv),.12,.15*v,'square');});
 C('claves','Claves',(t,lv,v,o)=>tone(t,o,P([2500,2200,2000],lv),P([2500,2200,2000],lv),.06,.7*v));
 C('rimshot','Rimshot',(t,lv,v,o)=>{tone(t,o,P([1000,900,800],lv),P([800,700,650],lv),.04,.35*v,'square');nz(t,o,'highpass',2000,.7,.06,.5*v);});
 C('sidestick','Side stick',(t,lv,v,o)=>{tone(t,o,1600,1500,.03,.3*v,'square');nz(t,o,'bandpass',P([2200,2000,1800],lv),4,.03,.6*v);});
 C('hatc','Closed hi-hat',(t,lv,v,o)=>nz(t,o,'highpass',P([7000,8000,9000],lv),.7,lv?.03:.08,.6*v));
 C('shaker','Shaker',(t,lv,v,o)=>nz(t,o,'bandpass',P([5000,6000,7000],lv),.8,.08,.8*v));
 C('tamb','Tambourine',(t,lv,v,o)=>{nz(t,o,'highpass',7000,.7,.18,.6*v);bell(t,o,5200,[1,1.3],.15,.06*v);});
 C('snap','Finger snap',(t,lv,v,o)=>{nz(t,o,'bandpass',P([2800,2600,2400],lv),2,.04,1.1*v);tone(t,o,1800,1700,.02,.2*v);});
 C('clap','Hand clap',(t,lv,v,o)=>{[0,.01,.02].forEach(d=>nz(t+d,o,'bandpass',P([1300,1200,1100],lv),1.3,.03,1*v));nz(t+.03,o,'bandpass',1150,1,.12,.6*v);});
 C('kickhat','Kick on 1, hat on the rest',(t,lv,v,o)=>{if(lv===0)tone(t,o,150,45,.35,.9*v);else nz(t,o,'highpass',7500,.7,.04,.6*v);});
 C('kicksnare','Kick and snare',(t,lv,v,o)=>{if(lv===0)tone(t,o,150,45,.35,.9*v);else if(lv===1){nz(t,o,'highpass',1500,.7,.14,.6*v);tone(t,o,220,170,.08,.3*v,'triangle');}else nz(t,o,'highpass',7500,.7,.03,.4*v);});
 C('cow808','808 cowbell',(t,lv,v,o)=>{tone(t,o,540,540,.2,.2*v,'square');tone(t,o,800,800,.2,.15*v,'square');});
 C('woodhi','Wood block (high)',(t,lv,v,o)=>tone(t,o,P([1400,1250,1100],lv),P([1350,1200,1050],lv),.05,.7*v));
 C('woodlo','Wood block (low)',(t,lv,v,o)=>tone(t,o,P([900,800,700],lv),P([870,780,680],lv),.06,.7*v));
 C('logdrum','Log drum',(t,lv,v,o)=>tone(t,o,P([400,330,280],lv),P([360,300,250],lv),.15,.7*v));
 C('ticktock','Tick-tock',(t,lv,v,o)=>tone(t,o,P([1800,1200,900],lv),P([1800,1200,900],lv),.03,.5*v,'triangle'));
 C('pingpong','Ping-pong',(t,lv,v,o)=>tone(t,o,P([1400,1100,900],lv),P([900,700,600],lv),.07,.6*v));
 C('drop','Water drop',(t,lv,v,o)=>tone(t,o,P([900,800,700],lv),P([1800,1600,1400],lv),.08,.6*v));
 C('bubble','Bubble',(t,lv,v,o)=>tone(t,o,P([350,300,260],lv),P([1000,900,800],lv),.07,.6*v));
 C('laser','Laser blip',(t,lv,v,o)=>tone(t,o,P([3000,2500,2200],lv),P([800,700,600],lv),.06,.25*v,'square'));
 C('chirp','Chirp',(t,lv,v,o)=>tone(t,o,P([600,500,450],lv),P([2600,2200,1900],lv),.05,.45*v));
 C('typewriter','Typewriter',(t,lv,v,o)=>{nz(t,o,'bandpass',2000,3,.02,1.2*v);if(lv===0)bell(t+.01,o,2100,[1,2.4],.35,.15*v);});
 C('clock','Mechanical clock',(t,lv,v,o)=>{nz(t,o,'bandpass',P([4500,4000,3500],lv),5,.01,1.4*v);nz(t+.012,o,'bandpass',3000,5,.01,.8*v);});
 C('coin','Coin',(t,lv,v,o)=>{tone(t,o,987.8,987.8,.06,.25*v,'square');if(lv===0)tone(t+.06,o,1318.5,1318.5,.15,.25*v,'square');});
 C('thump','Low thump',(t,lv,v,o)=>tone(t,o,P([170,150,130],lv),P([60,55,50],lv),.12,.9*v));
 C('conga','Conga',(t,lv,v,o)=>tone(t,o,P([340,260,220],lv),P([330,250,215],lv),.2,.7*v));
 C('bongo','Bongo',(t,lv,v,o)=>tone(t,o,P([520,400,380],lv),P([500,385,365],lv),.12,.7*v));
 C('agogo','Agogô',(t,lv,v,o)=>bell(t,o,P([900,650,650],lv),[1,2.3],.4,.35*v));
 C('crystal','Crystal',(t,lv,v,o)=>bell(t,o,P([2600,2000,1700],lv),[1,3.98],.35,.35*v));
 C('sticks','Drumsticks',(t,lv,v,o)=>{nz(t,o,'bandpass',3000,1,.02,1*v);tone(t,o,P([2200,2000,1800],lv),P([2200,2000,1800],lv),.02,.25*v);});
 C('felt','Soft felt',(t,lv,v,o)=>tone(t,o,P([600,500,450],lv),P([600,500,450],lv),.09,.6*v,'softsq'));
 C('muted','Muted thud',(t,lv,v,o)=>nz(t,o,'lowpass',P([1000,800,700],lv),.7,.04,1.4*v));
 C('organ','Organ blip',(t,lv,v,o)=>tone(t,o,P([1046.5,784,659.3],lv),P([1046.5,784,659.3],lv),.08,.35*v,'organfull'));
 C('chipclick','Chiptune blip',(t,lv,v,o)=>tone(t,o,P([1568,1175,988],lv),P([1568,1175,988],lv),.04,.25*v,'pulse125'));}
function clickPlay(id,t,lv,vol,out){const C=CLICKS[id];if(C)C.fn(t,lv,vol,out||A.route||A.master);}
const clickOpts=()=>Object.entries(CLICKS).map(([k,v])=>`<option value="${k}">${v.name}</option>`).join('');
$('#mSound').insertAdjacentHTML('beforeend','<optgroup label="More sounds">'+clickOpts()+'</optgroup>');
