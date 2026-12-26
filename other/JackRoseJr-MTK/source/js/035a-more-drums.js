// Produced by Jack Orville Rose Jr
/* ================= more drum and percussion sounds (shared catalog) ================= */
function partials(t,f,ratios,dec,vol,amps){const c=A.ctx,g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dec);g.connect(A.route||A.master);
 ratios.forEach((r,i)=>{const o=c.createOscillator(),og=c.createGain();o.frequency.value=f*r;og.gain.value=amps?amps[i]:1/(i+1);og.gain.setTargetAtTime(0,t,dec/(2+i));o.connect(og);og.connect(g);o.start(t);o.stop(t+dec+.05);});}
function noiseSwell(t,{type='highpass',freq=4000,q=.7,vol=.3,len=.8,f1}){const c=A.ctx,s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=A.noise;s.loop=true;fl.type=type;fl.Q.value=q;
 fl.frequency.setValueAtTime(freq,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+len);g.gain.linearRampToValueAtTime(0,t+len+.02);
 s.connect(fl);fl.connect(g);g.connect(A.route||A.master);s.start(t);s.stop(t+len+.05);}
function vibTone(t,f,dec,vol,rate,depth,type='sine'){const c=A.ctx,o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type=type;o.frequency.value=f;l.frequency.value=rate;lg.gain.value=f*depth;l.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(vol,t);g.gain.setTargetAtTime(0,t+dec*.6,dec/6);o.connect(g);g.connect(A.route||A.master);o.start(t);l.start(t);o.stop(t+dec+.1);l.stop(t+dec+.1);}
const DRUM_LABEL={kick:'Kick',snare:'Snare',clap:'Clap',hat:'Closed hat',ohat:'Open hat',tom:'Mid tom',tomHi:'High tom',tomFl:'Floor tom',rim:'Rim',ride:'Ride',crash:'Crash',cowbell:'Cowbell'};
const DRUM_GRP={kick:'Kicks',snare:'Snares',clap:'Claps & snaps',hat:'Hi-hats',ohat:'Hi-hats',tom:'Toms',tomHi:'Toms',tomFl:'Toms',rim:'Snares',ride:'Cymbals',crash:'Cymbals',cowbell:'Latin percussion'};
{const T=toneHit,N=noiseHit,add=(grp,list)=>list.forEach(([id,name,fn])=>{if(DRUMS[id])return;DRUMS[id]=fn;DRUM_LABEL[id]=name;DRUM_GRP[id]=grp;});
 const claps=(t,offs,freq,tail,vol=.6)=>{offs.forEach(d=>N(t+d,{type:'bandpass',freq,q:1.3,vol,dec:.03}));N(t+offs[offs.length-1]+.01,{type:'bandpass',freq:freq*.93,q:1,vol:vol*.75,dec:tail});};
 add('Kicks',[
  ['k808','808 kick',t=>T(t,120,45,.9,1)],
  ['k909','909 kick',t=>{T(t,180,50,.35,1);N(t,{type:'highpass',freq:3000,vol:.15,dec:.01});}],
  ['kacou','Acoustic kick',t=>{T(t,110,55,.3,1);N(t,{type:'lowpass',freq:300,vol:.3,dec:.06});}],
  ['kdeep','Deep kick',t=>T(t,80,38,.8,1)],
  ['kpunch','Punchy kick',t=>{T(t,220,50,.22,1);N(t,{type:'bandpass',freq:3500,q:1,vol:.25,dec:.01});}],
  ['kshort','Short kick',t=>T(t,160,60,.12,1)],
  ['kdist','Distorted kick',t=>{T(t,150,45,.35,.8,'triangle');T(t,150,45,.2,.18,'square');}],
  ['klofi','Lo-fi kick',t=>T(t,130,50,.3,.8,'triangle')],
  ['ksub','Sub kick',t=>T(t,70,35,1.2,1)],
  ['kclick','Click kick',t=>{T(t,200,55,.2,1);N(t,{type:'bandpass',freq:4000,q:1,vol:.4,dec:.008});}],
  ['kthud','Thud kick',t=>{T(t,100,60,.18,1);N(t,{type:'lowpass',freq:400,vol:.4,dec:.05});}],
  ['kboom','Boomy kick',t=>T(t,90,40,1.4,1)]]);
 add('Snares',[
  ['s808','808 snare',t=>{T(t,240,180,.12,.35,'triangle');T(t,480,330,.08,.15,'triangle');N(t,{type:'highpass',freq:1800,vol:.45,dec:.15});}],
  ['s909','909 snare',t=>{N(t,{type:'highpass',freq:2000,vol:.65,dec:.22});T(t,260,190,.1,.4,'triangle');}],
  ['sacou','Acoustic snare',t=>{N(t,{type:'bandpass',freq:3000,q:.6,vol:.6,dec:.2});T(t,200,170,.08,.4,'triangle');}],
  ['stight','Tight snare',t=>{N(t,{type:'highpass',freq:2500,vol:.5,dec:.09});T(t,300,220,.06,.35,'triangle');}],
  ['sfat','Fat snare',t=>{N(t,{type:'highpass',freq:900,vol:.7,dec:.3});T(t,180,140,.15,.45,'triangle');}],
  ['sbrush','Brush snare',t=>N(t,{type:'bandpass',freq:4000,q:.4,vol:.35,dec:.25})],
  ['spicc','Piccolo snare',t=>{N(t,{type:'highpass',freq:3500,vol:.5,dec:.12});T(t,420,330,.06,.35,'triangle');}],
  ['slofi','Lo-fi snare',t=>{N(t,{type:'bandpass',freq:1800,q:1,vol:.55,dec:.16});T(t,210,170,.08,.3,'triangle');}],
  ['snoise','Noise snare',t=>N(t,{type:'highpass',freq:1000,vol:.7,dec:.25})],
  ['srimshot','Rimshot',t=>{T(t,900,700,.04,.4,'square');N(t,{type:'highpass',freq:2000,vol:.5,dec:.1});}],
  ['ssidestick','Side stick',t=>{T(t,1600,1500,.03,.35,'square');N(t,{type:'bandpass',freq:2000,q:4,vol:.3,dec:.03});}],
  ['sghost','Ghost snare',t=>N(t,{type:'highpass',freq:1500,vol:.18,dec:.08})]]);
 add('Claps & snaps',[
  ['c808','808 clap',t=>claps(t,[0,.01,.02],1100,.2)],
  ['cbig','Big clap',t=>claps(t,[0,.013,.027,.04],1300,.3)],
  ['ctight','Tight clap',t=>claps(t,[0,.008],1500,.1)],
  ['csnap','Finger snap',t=>{N(t,{type:'bandpass',freq:2600,q:2,vol:.6,dec:.04});T(t,1800,1700,.02,.2);}],
  ['cgroup','Group clap',t=>claps(t,[0,.006,.015,.019,.028,.034],1200,.22,.45)]]);
 add('Hi-hats',[
  ['h808','808 closed hat',t=>metal(t,{dec:.06,vol:.18,hp:7000,mult:1.5})],
  ['oh808','808 open hat',t=>metal(t,{dec:.45,vol:.15,hp:7000,mult:1.5})],
  ['hpedal','Pedal hat',t=>{N(t,{type:'highpass',freq:6000,vol:.22,dec:.03});N(t,{type:'bandpass',freq:500,q:2,vol:.1,dec:.03});}],
  ['htight','Tight hat',t=>N(t,{type:'highpass',freq:9000,vol:.3,dec:.025})],
  ['hloose','Loose hat',t=>N(t,{type:'highpass',freq:6500,vol:.3,dec:.15})],
  ['hhalf','Half-open hat',t=>N(t,{type:'highpass',freq:7000,vol:.3,dec:.12})],
  ['htrash','Trashy hat',t=>{metal(t,{dec:.25,vol:.12,hp:5000,mult:1.1});N(t,{type:'highpass',freq:5000,vol:.15,dec:.2});}],
  ['hsizzle','Sizzle hat',t=>N(t,{type:'highpass',freq:8000,vol:.25,dec:.6})]]);
 add('Cymbals',[
  ['china','China cymbal',t=>{metal(t,{dec:1.5,vol:.12,hp:3000,mult:1.3});N(t,{type:'bandpass',freq:3000,q:.6,vol:.3,dec:1.2});}],
  ['splash','Splash cymbal',t=>{metal(t,{dec:.7,vol:.12,hp:5000,mult:1.9});N(t,{type:'highpass',freq:5000,vol:.3,dec:.5});}],
  ['ridebell','Ride bell',t=>{partials(t,2400,[1,1.5,2.3,3.1],1.2,.18);metal(t,{dec:.6,vol:.04,hp:6000,mult:2});}],
  ['crash2','Crash 2',t=>{metal(t,{dec:2.5,vol:.1,hp:3800,mult:1.5});N(t,{type:'highpass',freq:4000,vol:.3,dec:1.5});}],
  ['sizzle','Sizzle cymbal',t=>{metal(t,{dec:2,vol:.08,hp:5000,mult:2.1});N(t,{type:'highpass',freq:7000,vol:.2,dec:2});}],
  ['revcym','Reverse cymbal',t=>noiseSwell(t,{freq:3000,f1:8000,vol:.35,len:1.2})],
  ['gong','Gong',t=>{partials(t,90,[1,1.47,2.09,2.56,3.14,4.2],4,.35);N(t,{type:'lowpass',freq:600,vol:.2,dec:.4});}],
  ['fingercym','Finger cymbal',t=>partials(t,2700,[1,2.4,4.5],2,.15)]]);
 add('Toms',[
  ['t808l','808 low tom',t=>T(t,110,80,.5,.8)],['t808m','808 mid tom',t=>T(t,160,120,.45,.8)],['t808h','808 high tom',t=>T(t,230,170,.4,.8)],
  ['telecl','Electronic tom, low',t=>{T(t,200,70,.35,.8);N(t,{type:'lowpass',freq:1500,vol:.15,dec:.05});}],
  ['telech','Electronic tom, high',t=>{T(t,400,150,.3,.7);N(t,{type:'lowpass',freq:2500,vol:.15,dec:.05});}],
  ['track2','Rack tom 2',t=>{T(t,240,190,.3,.7);N(t,{type:'bandpass',freq:1000,q:1,vol:.15,dec:.05});}],
  ['tfloor2','Floor tom 2',t=>{T(t,110,85,.55,.85);N(t,{type:'bandpass',freq:600,q:1,vol:.15,dec:.06});}],
  ['troto','Roto tom',t=>T(t,330,300,.2,.7)]]);
 add('Latin percussion',[
  ['congah','Conga, high',t=>{T(t,340,320,.25,.6);N(t,{type:'bandpass',freq:1500,q:1,vol:.12,dec:.02});}],
  ['congal','Conga, low',t=>{T(t,220,205,.35,.7);N(t,{type:'bandpass',freq:1000,q:1,vol:.12,dec:.02});}],
  ['congas','Conga slap',t=>{N(t,{type:'bandpass',freq:1800,q:1,vol:.5,dec:.05});T(t,400,350,.08,.4);}],
  ['bongoh','Bongo, high',t=>T(t,520,480,.15,.6)],['bongol','Bongo, low',t=>T(t,380,340,.2,.6)],
  ['timbh','Timbale, high',t=>{T(t,600,560,.3,.5);partials(t,2100,[1,1.6],.3,.06);}],
  ['timbl','Timbale, low',t=>{T(t,420,390,.35,.5);partials(t,1700,[1,1.6],.3,.06);}],
  ['agogoh','Agogô, high',t=>partials(t,900,[1,2.3],.5,.3)],['agogol','Agogô, low',t=>partials(t,650,[1,2.3],.5,.3)],
  ['claves','Claves',t=>T(t,2500,2480,.06,.5)],
  ['guiro','Güiro',t=>{for(let i=0;i<10;i++)N(t+i*.012,{type:'bandpass',freq:3000,q:2,vol:.3,dec:.01});}],
  ['cabasa','Cabasa',t=>N(t,{type:'highpass',freq:5000,vol:.35,dec:.08})],
  ['maracas','Maracas',t=>N(t,{type:'highpass',freq:4000,vol:.4,dec:.05})],
  ['shaker','Shaker',t=>N(t,{type:'bandpass',freq:6000,q:.8,vol:.4,dec:.12})],
  ['tamb','Tambourine',t=>{metal(t,{dec:.3,vol:.12,hp:6000,mult:2.5});N(t,{type:'highpass',freq:7000,vol:.3,dec:.2});}],
  ['wbhigh','Wood block, high',t=>T(t,1300,1250,.05,.5)],['wblow','Wood block, low',t=>T(t,900,870,.06,.5)],
  ['triangle','Triangle',t=>partials(t,3200,[1,2.71,5.4],2,.12)],['mtriangle','Triangle, muted',t=>partials(t,3200,[1,2.71,5.4],.15,.12)],
  ['cuicah','Cuíca, high',t=>T(t,600,1100,.25,.4)],['cuical','Cuíca, low',t=>T(t,350,200,.3,.4)],['whistle','Samba whistle',t=>vibTone(t,2500,.3,.2,30,.03)]]);
 add('World drums',[
  ['djbass','Djembe bass',t=>{T(t,90,60,.4,.9);N(t,{type:'lowpass',freq:500,vol:.2,dec:.04});}],
  ['djtone','Djembe tone',t=>{T(t,300,250,.2,.6);N(t,{type:'bandpass',freq:1200,q:1,vol:.15,dec:.03});}],
  ['djslap','Djembe slap',t=>{N(t,{type:'bandpass',freq:2200,q:1.2,vol:.55,dec:.06});T(t,450,380,.06,.3);}],
  ['tablana','Tabla “na”',t=>partials(t,520,[1,2,3,4],.5,.35,[1,.6,.4,.25])],
  ['tablatin','Tabla “tin”',t=>partials(t,520,[1,2,3],.8,.25,[1,.3,.15])],
  ['bayange','Bayan “ge”',t=>T(t,80,120,.6,.8)],
  ['dhol','Dhol',t=>{T(t,95,70,.4,.9);N(t,{type:'highpass',freq:2500,vol:.3,dec:.06});}],
  ['taiko','Taiko',t=>{T(t,80,50,1,1);N(t,{type:'lowpass',freq:800,vol:.35,dec:.15});}],
  ['doum','Darbuka “doum”',t=>T(t,110,80,.4,.85)],
  ['tek','Darbuka “tek”',t=>{N(t,{type:'highpass',freq:3000,vol:.4,dec:.04});T(t,900,850,.03,.3);}],
  ['cajonb','Cajón bass',t=>{T(t,100,60,.25,.9);N(t,{type:'lowpass',freq:400,vol:.3,dec:.05});}],
  ['cajons','Cajón slap',t=>{N(t,{type:'bandpass',freq:2500,q:.8,vol:.55,dec:.12});T(t,350,300,.04,.25);}],
  ['framedrum','Frame drum',t=>{T(t,130,100,.5,.8);N(t,{type:'bandpass',freq:700,q:.8,vol:.15,dec:.1});}],
  ['udu','Udu',t=>T(t,150,210,.35,.7)],['talkdrum','Talking drum',t=>T(t,180,300,.4,.6)]]);
 add('Electronic hits',[
  ['zap','Zap',t=>T(t,2000,100,.15,.3,'square')],['lasershot','Laser shot',t=>T(t,3000,200,.25,.25,'sawtooth')],
  ['blip','Blip',t=>T(t,1500,1500,.05,.4)],['nburst','Noise burst',t=>N(t,{type:'lowpass',freq:12000,vol:.4,dec:.1})],
  ['vinyl','Vinyl crackle',t=>{for(let i=0;i<6;i++)N(t+Math.random()*.15,{type:'highpass',freq:3000,vol:.15+Math.random()*.2,dec:.004});}],
  ['glitch','Glitch',t=>{for(let i=0;i<5;i++)T(t+i*.02,400+Math.random()*2000,300+Math.random()*1500,.02,.25,'square');}],
  ['bithit','Bit hit',t=>T(t,800,80,.12,.35,'square')],['revsnare','Reverse snare',t=>noiseSwell(t,{freq:1500,vol:.5,len:.4})],
  ['riser','Riser',t=>noiseSwell(t,{type:'bandpass',freq:500,f1:9000,q:2,vol:.4,len:1.5})],
  ['downer','Downer',t=>T(t,800,60,.6,.5,'triangle')],['subdrop','Sub drop',t=>T(t,60,30,1.2,1)],
  ['impact','Impact',t=>{T(t,100,35,.8,1);N(t,{type:'lowpass',freq:2000,vol:.6,dec:.9});}],
  ['pop','Pop',t=>T(t,600,200,.03,.5)],['clang','Metal clang',t=>{metal(t,{dec:.8,vol:.15,hp:1500,mult:1.2});T(t,520,500,.6,.15,'triangle');}],
  ['anvil','Anvil',t=>partials(t,1100,[1,2.4,4.1,6.3],.9,.25)],['chirp','Chirp',t=>T(t,500,3000,.12,.3)],
  ['waterdrop','Water drop',t=>T(t,800,1600,.08,.5)],['bubblepop','Bubble pop',t=>T(t,300,900,.06,.5)],
  ['click','Click',t=>N(t,{type:'bandpass',freq:5000,q:1,vol:.5,dec:.01})],['tick','Tick',t=>T(t,4000,4000,.02,.35)]]);
}
const DRUM_ALL=Object.keys(DRUMS);
const DRUM_GRPS=['Kicks','Snares','Claps & snaps','Hi-hats','Cymbals','Toms','Latin percussion','World drums','Electronic hits'];
function drumOpts(sel,extra){const by={};DRUM_ALL.forEach(id=>{const g=DRUM_GRP[id]||'Other';(by[g]=by[g]||[]).push(`<option value="${id}"${id===sel?' selected':''}>${DRUM_LABEL[id]||id}</option>`);});
 let h=DRUM_GRPS.concat(Object.keys(by).filter(g=>!DRUM_GRPS.includes(g))).filter(g=>by[g]).map(g=>`<optgroup label="${g}">${by[g].join('')}</optgroup>`).join('');if(extra)h+=extra;return h;}
