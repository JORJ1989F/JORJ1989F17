// Produced by Jack Orville Rose Jr
/* ================= more sounds: waveforms and instruments (shared catalog) ================= */
/* ---- waveforms, defined by the strength of each harmonic k (1, 2, 3 ...) ---- */
{const P=Math.PI,odd=k=>k%2===1,form=(k,base,F)=>F.reduce((a,[fr,bw,amp])=>a+amp*Math.exp(-Math.pow((k*base-fr)/bw,2)),0)/Math.sqrt(k),
 pulse=d=>k=>Math.sin(P*k*d)/k,only=(set)=>k=>set[k]||0,D=(id,name,fn,n)=>{WAVEFORMS[id]={name,fn,n};};
 D('pulse10','Pulse 10%',pulse(.1));D('pulse125','Pulse 12.5% (chip)',pulse(.125));D('pulse20','Pulse 20%',pulse(.2));D('pulse25','Pulse 25% (chip)',pulse(.25));
 D('pulse33','Pulse 33%',pulse(1/3));D('pulse40','Pulse 40%',pulse(.4));D('spike','Spike (pulse 5%)',pulse(.05));
 D('softsaw','Soft saw',k=>1/Math.pow(k,1.6));D('brightsaw','Bright saw',k=>1/Math.pow(k,.7),48);D('mellowsaw','Mellow saw (8 harmonics)',k=>k<=8?1/k:0);
 D('softsq','Soft square',k=>odd(k)?1/Math.pow(k,1.6):0);D('brightsq','Bright square',k=>odd(k)?1/Math.pow(k,.7):0,48);D('mellowsq','Mellow square (5 harmonics)',k=>odd(k)&&k<=9?1/k:0);
 D('hollow','Hollow (1, 3, 5)',only({1:1,3:.5,5:.3}));D('sine2','Sine + octave',only({1:1,2:.5}));D('sine3','Sine + twelfth',only({1:1,3:.45}));
 D('organ8_4','Organ 8′ + 4′',only({1:1,2:.7,4:.35}));D('organfull','Full organ',only({1:1,2:.9,3:.8,4:.6,6:.45,8:.4,10:.2,12:.2,16:.15}));D('organflute','Flute organ',only({1:1,2:.25,3:.1}));
 D('octaves','Octave stack',only({1:1,2:.7,4:.5,8:.35,16:.25}));D('clar','Reed (clarinet)',k=>odd(k)?1/k:.04/k);D('oboe','Nasal (oboe)',k=>Math.exp(-Math.pow((k-4.5)/2.6,2))+.25/k);
 D('brass','Brassy',k=>(k<=6?.6+.08*k:1.08*Math.pow(.82,k-6))/Math.sqrt(k));D('string','Bowed string',k=>(1+.4*Math.exp(-Math.pow(k-3,2)))/k*(k%2?1:-1));
 D('ah','Vowel “ah”',k=>form(k,180,[[730,120,1],[1090,140,.6],[2440,220,.25]]));D('ee','Vowel “ee”',k=>form(k,180,[[270,80,1],[2290,200,.45],[3010,250,.25]]));
 D('oo','Vowel “oo”',k=>form(k,180,[[300,90,1],[870,120,.35],[2240,220,.1]]));D('oh','Vowel “oh”',k=>form(k,180,[[570,100,1],[840,120,.5],[2410,220,.15]]));
 D('eh','Vowel “eh”',k=>form(k,180,[[530,100,1],[1840,180,.5],[2480,220,.25]]));
 D('halfsine','Half-wave sine',k=>k===1?[0,.5]:k%2===0?[-2/(P*(k*k-1)),0]:0);D('parabola','Parabola',k=>[(k%2?-1:1)/(k*k),0]);D('trapezoid','Trapezoid',k=>odd(k)?Math.sin(k*P/4)/(k*k):0);
 D('glass','Glassy (1, 4, 9, 16)',only({1:1,4:.6,9:.4,16:.3,25:.2}));D('buzzy','Buzz (flat spectrum)',k=>k<=40?.25:0);D('evens','Even harmonics',k=>k===1?1:k%2?0:1/k);
 D('fibonacci','Fibonacci partials',only({1:1,2:.6,3:.5,5:.35,8:.25,13:.15,21:.1}));D('metallic','Metallic (prime partials)',only({1:1,7:.5,11:.4,13:.35,17:.25,19:.2}));
 [2,3,4,5,6,10,12,16].forEach(n=>D('saw'+n,`Saw, ${n} harmonics`,k=>k<=n?1/k:0));[3,7,11,13,15].forEach(n=>D('sq'+n,`Square, ${n} harmonics`,k=>k<=n&&odd(k)?1/k:0));
 [15,30,35,45].forEach(w=>D('pw'+w,`Pulse ${w}%`,pulse(w/100)));[2,3,4,5,6,8,10,12].forEach(h=>D('peak'+h,`Resonant peak at harmonic ${h}`,k=>Math.exp(-Math.pow((k-h)/1.2,2))+.15/k));
 D('choir','Choir blend',k=>.6*form(k,180,[[730,120,1],[1090,140,.6]])+.5*form(k,180,[[300,90,1],[870,120,.35]]));}
/* ---- instruments ---- */
INSTR.piano.grp=INSTR.epiano.grp=INSTR.organ.grp='Keys & organs';INSTR.synth.grp=INSTR.pluck.grp='Synth leads';INSTR.pad.grp='Synth pads';INSTR.bell.grp='Bells & mallets';
INSTR.bass.grp=INSTR.sub.grp=INSTR.kbass.grp='Bass';INSTR.kguitar.grp=INSTR.kharp.grp='Plucked strings';
{const W=s=>s.split(' ').map(x=>{const[type,mult,gain,det]=x.split(':');return{type,mult:+mult||1,gain:gain==null?1:+gain,det:+det||0};});
 const add=(grp,list)=>list.forEach(([id,name,w,cut,env,peak,x])=>{if(INSTR[id])return;INSTR[id]=Object.assign({name,grp,waves:W(w),cut,env:{a:env[0],d:env[1],s:env[2],r:env[3]},peak},x||{});});
 const ks=(grp,list)=>list.forEach(([id,name,decay,bright,len])=>{if(!INSTR[id])INSTR[id]={name,grp,ks:{decay,bright,len}};});
 add('Keys & organs',[
  ['brightpiano','Bright piano','triangle:1:1 sawtooth:1:.15 sine:2:.35 sine:3:.12',9,[.003,1.4,.08,.35],.4],
  ['mellowpiano','Mellow piano','triangle:1:1 sine:2:.2',3.5,[.006,1.8,.06,.4],.45],
  ['honkytonk','Honky-tonk piano','triangle:1:.8:-14 triangle:1:.8:14 sine:2:.3',6,[.003,1.3,.08,.3],.36],
  ['toypiano','Toy piano','sine:1:1 sine:3.9:.5 sine:8.1:.2',20,[.001,.7,0,.3],.35],
  ['harpsi','Harpsichord','sawtooth:1:.7 square:2:.2',9,[.002,1.1,0,.25],.3,{fenv:{amt:2.5,dec:.15}}],
  ['clav','Clavinet','pulse25:1:1',7,[.002,.6,.1,.08],.32,{q:3,fenv:{amt:3,dec:.12}}],
  ['wurly','Wurly electric piano','sine:1:1 triangle:1:.3 sine:3:.15',8,[.003,1.1,.2,.3],.45,{trem:{rate:5.5,depth:.35}}],
  ['fmep','FM electric piano','sine:1:1 sine:14:.12 sine:2:.1',18,[.002,1.4,.12,.4],.42],
  ['glassep','Glass electric piano','sine:1:1 sine:7:.1 sine:3:.08',16,[.002,1.8,.1,.5],.42,{trem:{rate:4.5,depth:.2}}],
  ['celesta','Celesta','sine:1:1 sine:4:.25 sine:10.3:.06',20,[.002,1.2,0,.6],.38],
  ['musicbox','Music box','sine:1:1 sine:5.9:.3 sine:11.2:.1',20,[.001,1.5,0,.8],.34],
  ['accordion','Accordion','sawtooth:1:.5:-6 pulse33:1:.5:6',5,[.03,.2,.85,.12],.22,{trem:{rate:4.8,depth:.12}}],
  ['harmonium','Harmonium','clar:1:.7 sawtooth:1:.25:5',4,[.06,.2,.9,.2],.22],
  ['rockorgan','Rock organ','organfull:1:1',14,[.005,.1,.9,.06],.24,{trem:{rate:6.5,depth:.25}}],
  ['churchorgan','Church organ','organ8_4:1:.8 sine:.5:.5 sine:3:.25',12,[.08,.2,.95,.5],.22],
  ['reedorgan','Reed organ','oboe:1:.7 sine:.5:.3',6,[.05,.2,.9,.2],.22],
  ['comboorgan','Combo organ','pulse20:1:.7 square:2:.2',6,[.004,.1,.9,.05],.2,{vib:{rate:6,depth:10}}]]);
 add('Bells & mallets',[
  ['vibes','Vibraphone','sine:1:1 sine:4:.25 sine:10:.05',14,[.002,2.2,0,1.2],.38,{trem:{rate:5,depth:.45}}],
  ['marimba','Marimba','sine:1:1 sine:4:.12 sine:9.9:.04',10,[.002,.45,0,.3],.5],
  ['xylo','Xylophone','sine:1:1 sine:3:.35 sine:6.2:.1',16,[.001,.22,0,.15],.45],
  ['glock','Glockenspiel','sine:1:1 sine:2.76:.35 sine:5.4:.2 sine:8.9:.1',24,[.001,1.6,0,.9],.3],
  ['tubular','Tubular bells','sine:1:1 sine:2:.4 sine:3:.3 sine:4.2:.25 sine:5.4:.15',20,[.002,3.5,0,2],.3],
  ['churchbell','Church bell','sine:.5:.5 sine:1:1 sine:1.19:.4 sine:1.5:.3 sine:2:.4 sine:2.52:.2',20,[.002,4,0,2.5],.28],
  ['handbell','Handbell','sine:1:1 sine:2.4:.3 sine:3:.2',18,[.002,2.4,0,1.2],.35],
  ['crystal','Crystal','sine:1:1 sine:3.98:.4 sine:9.02:.2',24,[.004,2.8,0,1.6],.3,{vib:{rate:5,depth:4,delay:.2}}],
  ['glassharp','Glass harmonica','sine:1:1 sine:2:.2 sine:3:.08',8,[.15,1,.7,1],.32,{trem:{rate:5.5,depth:.15}}],
  ['steeldrum','Steel drum','sine:1:1 sine:2:.5 sine:3:.25 sine:4.1:.15',12,[.002,.9,0,.4],.42],
  ['bonang','Gamelan gong-chime','sine:1:1 sine:2.32:.4 sine:4.25:.25 sine:6.63:.1',18,[.002,2.5,0,1.5],.33],
  ['kalimba','Kalimba','sine:1:1 sine:5.4:.15 sine:13:.03',14,[.001,.8,0,.5],.45],
  ['windchime','Wind chime','sine:1:1 sine:2.72:.4 sine:5.06:.2 sine:7.6:.1',24,[.001,3,0,2],.25],
  ['tonguedrum','Tongue drum','sine:1:1 sine:2:.15 sine:3.1:.05',8,[.003,1.6,0,.9],.48],
  ['woodblockp','Wood block (pitched)','sine:1:1 sine:2.7:.3',10,[.001,.08,0,.06],.5,{penv:{semi:3,dec:.02}}]]);
 ks('Plucked strings',[['nylon','Nylon guitar',.9965,.4,2.6],['steelgtr','Steel-string guitar',.997,.75,3],['jazzgtr','Jazz guitar',.995,.25,2.2],['cleangtr','Clean electric guitar',.998,.6,3.2],
  ['mutedgtr','Muted guitar',.97,.45,.5],['banjo','Banjo',.992,.95,1.4],['mandolin','Mandolin',.993,.9,1.5],['uke','Ukulele',.99,.7,1.2],['koto','Koto',.996,.85,2.4],['shamisen','Shamisen',.988,.98,1],
  ['sitar','Sitar',.9985,.95,3.5],['lute','Lute',.994,.45,2],['oud','Oud',.993,.55,1.8],['bouzouki','Bouzouki',.9975,.88,2.6],['pizz','Pizzicato strings',.985,.5,.6],['guzheng','Guzheng',.997,.8,3],
  ['dulcimer','Hammered dulcimer',.9982,.9,3],['celticharp','Celtic harp',.999,.6,3.5],['balalaika','Balalaika',.99,.85,1.2],['brightpluck','Bright pluck',.994,.99,1]]);
 ks('Bass',[['uprightbass','Upright bass',.995,.2,1.6],['pickbass','Picked bass',.9965,.55,1.8],['mutedbass','Muted bass',.98,.25,.5]]);
 add('Strings',[
  ['violin','Violin','sawtooth:1:1 string:1:.4',9,[.06,.3,.85,.2],.22,{vib:{rate:5.6,depth:14,delay:.25}}],
  ['viola','Viola','sawtooth:1:.9 string:1:.4',7,[.07,.3,.85,.22],.22,{vib:{rate:5.2,depth:12,delay:.25}}],
  ['cello','Cello','sawtooth:1:.9 string:1:.5',6,[.08,.3,.85,.25],.25,{vib:{rate:5,depth:12,delay:.3}}],
  ['contrabass','Contrabass (bowed)','sawtooth:1:.9 sine:1:.5',4,[.1,.3,.85,.3],.3,{vib:{rate:4.5,depth:10,delay:.35}}],
  ['strings','String section','sawtooth:1:.5:-9 sawtooth:1:.5:9 sawtooth:2:.15:3',5,[.25,.5,.8,.6],.2,{vib:{rate:5,depth:6,delay:.4}}],
  ['slowstrings','Slow strings','sawtooth:1:.5:-7 sawtooth:1:.5:7',3.5,[.7,.8,.8,1.2],.2],
  ['tremstrings','Tremolo strings','sawtooth:1:.5:-8 sawtooth:1:.5:8',5,[.05,.3,.8,.4],.22,{trem:{rate:11,depth:.6}}],
  ['synthstrings','Synth strings','sawtooth:1:.4:-12 sawtooth:1:.4:12 sawtooth:1:.4',4,[.3,.6,.8,.8],.18],
  ['erhu','Erhu','sawtooth:1:.8 oboe:1:.4',7,[.08,.3,.8,.2],.24,{vib:{rate:6,depth:25,delay:.15}}],
  ['fiddle','Fiddle','sawtooth:1:1 pulse40:1:.3',10,[.03,.2,.85,.12],.22,{vib:{rate:6,depth:10,delay:.3}}]]);
 add('Brass',[
  ['trumpet','Trumpet','brass:1:1',6,[.03,.2,.8,.1],.25,{fenv:{amt:2,dec:.12},vib:{rate:5.5,depth:8,delay:.4}}],
  ['mutedtpt','Muted trumpet','brass:1:.7 oboe:1:.5',5,[.02,.2,.75,.1],.22,{q:4}],
  ['trombone','Trombone','brass:1:1',4,[.05,.2,.8,.15],.28,{fenv:{amt:1.8,dec:.15}}],
  ['horn','French horn','brass:1:.6 triangle:1:.5',2.5,[.07,.3,.85,.2],.32],
  ['tuba','Tuba','brass:1:.7 sine:1:.6',2.5,[.06,.3,.85,.2],.38],
  ['flugel','Flugelhorn','triangle:1:1 brass:1:.4',3.5,[.05,.25,.8,.15],.3,{vib:{rate:5,depth:7,delay:.4}}],
  ['brasssec','Brass section','sawtooth:1:.5:-8 sawtooth:1:.5:8 brass:1:.4',5,[.04,.25,.8,.15],.2,{fenv:{amt:2.2,dec:.15}}],
  ['synthbrass','Synth brass','sawtooth:1:.6:-10 sawtooth:1:.6:10',3,[.02,.3,.7,.2],.22,{fenv:{amt:4,dec:.25}}],
  ['brassstab','Brass stab','sawtooth:1:.6:-6 sawtooth:1:.6:6',3,[.005,.25,0,.1],.26,{fenv:{amt:5,dec:.1}}]]);
 const breath=(g,s)=>({type:'bandpass',freq:1,rel:1,q:2,gain:g,dec:.12,sus:s});
 add('Woodwinds',[
  ['flute','Flute','sine:1:1 sine:2:.15 sine:3:.05',8,[.06,.2,.85,.12],.35,{noise:breath(.12,.3),vib:{rate:5,depth:10,delay:.3}}],
  ['piccolo','Piccolo','sine:1:1 sine:2:.08',10,[.04,.2,.85,.1],.3,{noise:breath(.1,.3),vib:{rate:5.5,depth:9,delay:.2}}],
  ['panflute','Pan flute','sine:1:1 sine:3:.08',6,[.05,.2,.8,.15],.35,{noise:breath(.3,.25)}],
  ['recorder','Recorder','triangle:1:1 sine:2:.1',6,[.03,.1,.9,.08],.35],
  ['ocarina','Ocarina','sine:1:1 triangle:1:.2',4,[.04,.1,.9,.1],.4,{vib:{rate:5,depth:6,delay:.3}}],
  ['clarinet','Clarinet','clar:1:1',5,[.04,.2,.85,.1],.26],
  ['bassclar','Bass clarinet','clar:1:1',3.5,[.05,.2,.85,.12],.3],
  ['oboe','Oboe','oboe:1:1',8,[.03,.2,.85,.1],.22,{vib:{rate:5.5,depth:8,delay:.3}}],
  ['bassoon','Bassoon','oboe:1:.8 sawtooth:1:.2',4,[.04,.2,.85,.12],.26],
  ['altosax','Alto sax','brass:1:.6 clar:1:.4',6,[.03,.2,.8,.12],.24,{vib:{rate:5,depth:12,delay:.35},fenv:{amt:1.6,dec:.1}}],
  ['tenorsax','Tenor sax','brass:1:.6 clar:1:.5',4.5,[.03,.2,.8,.12],.26,{vib:{rate:4.8,depth:12,delay:.35},fenv:{amt:1.6,dec:.1}}],
  ['sopsax','Soprano sax','clar:1:.6 oboe:1:.4',7,[.03,.2,.8,.12],.22,{vib:{rate:5.4,depth:10,delay:.3}}],
  ['barisax','Baritone sax','brass:1:.7 sawtooth:1:.3',3.5,[.03,.2,.8,.12],.28,{fenv:{amt:1.8,dec:.1}}],
  ['harmonica','Harmonica','pulse25:1:.7 clar:1:.3',5,[.03,.15,.8,.1],.25,{vib:{rate:6,depth:15,delay:.2}}],
  ['bagpipe','Bagpipe chanter','oboe:1:.8 pulse20:1:.3',9,[.02,.1,.95,.05],.2],
  ['shakuhachi','Shakuhachi','sine:1:1 sine:2:.1',5,[.08,.3,.75,.2],.35,{noise:breath(.35,.3),vib:{rate:5,depth:15,delay:.35}}],
  ['whistle','Tin whistle','sine:1:1 sine:2:.05',12,[.02,.1,.9,.08],.32,{noise:breath(.06,.4),vib:{rate:6,depth:8,delay:.2}}]]);
 add('Voices',[
  ['choirah','Choir “aah”','ah:1:.5:-8 ah:1:.5:8',6,[.25,.4,.85,.5],.22,{vib:{rate:5,depth:8,delay:.3}}],
  ['choiroo','Choir “ooh”','oo:1:.5:-8 oo:1:.5:8',5,[.25,.4,.85,.5],.24,{vib:{rate:5,depth:8,delay:.3}}],
  ['voxee','Voice “ee”','ee:1:1',9,[.08,.3,.85,.3],.22,{vib:{rate:5.5,depth:12,delay:.25}}],
  ['voxoh','Voice “oh”','oh:1:1',7,[.08,.3,.85,.3],.24,{vib:{rate:5.5,depth:12,delay:.25}}],
  ['synthvox','Synth voice','eh:1:.5:-5 ah:1:.5:5',5,[.15,.4,.8,.5],.22],
  ['breathchoir','Breathy choir','choir:1:.5:-6 choir:1:.5:6',5,[.4,.5,.8,.7],.22,{noise:{type:'bandpass',freq:2,rel:1,q:1,gain:.08,dec:.5,sus:.6}}]]);
 add('Synth leads',[
  ['sqlead','Square lead','square:1:.6:-4 square:1:.6:4',6,[.005,.2,.7,.1],.22],
  ['sawlead','Saw lead','sawtooth:1:.6:-6 sawtooth:1:.6:6',8,[.005,.25,.7,.1],.22,{q:3}],
  ['supersaw','Supersaw','sawtooth:1:.3:-24 sawtooth:1:.3:-10 sawtooth:1:.3 sawtooth:1:.3:10 sawtooth:1:.3:24',7,[.01,.3,.75,.3],.16],
  ['chip12','Chip pulse 12.5%','pulse125:1:1',20,[.002,.05,.85,.03],.3],
  ['chip25','Chip pulse 25%','pulse25:1:1',20,[.002,.05,.85,.03],.28],
  ['chiptri','Chip triangle','triangle:1:1',20,[.002,.05,.95,.03],.4],
  ['sinelead','Sine lead','sine:1:1 sine:2:.1',10,[.01,.2,.8,.15],.4,{vib:{rate:6,depth:10,delay:.3}}],
  ['calliope','Calliope','sine:1:1 sine:2:.3',8,[.03,.1,.9,.1],.35,{noise:breath(.15,.3)}],
  ['fifths','Fifths lead','sawtooth:1:.5 sawtooth:1.5:.4',6,[.01,.3,.7,.15],.2],
  ['synclead','Sync-style lead','brightsaw:1:.7 sawtooth:2:.3',10,[.005,.3,.7,.12],.2,{q:6,fenv:{amt:3,dec:.2}}],
  ['acidlead','Acid lead','sawtooth:1:1',3,[.003,.3,.5,.1],.24,{q:12,fenv:{amt:6,dec:.18}}],
  ['hoover','Hoover','sawtooth:1:.4:-30 sawtooth:1:.4:30 sawtooth:.5:.4',5,[.02,.4,.8,.3],.18,{penv:{semi:-3,dec:.15}}],
  ['thereminlead','Theremin lead','sine:1:1',10,[.06,.2,.9,.3],.42,{vib:{rate:6,depth:25,delay:.2}}],
  ['buzzlead','Buzzy lead','buzzy:1:1',8,[.005,.2,.75,.1],.55],
  ['plucksynth','Pluck synth','sawtooth:1:.6:-8 sawtooth:1:.6:8',2,[.002,.3,0,.2],.26,{fenv:{amt:8,dec:.15}}],
  ['bellsynth','Bell synth','sine:1:1 sine:3.5:.4 sine:7:.2',14,[.002,1.2,.1,.6],.34]]);
 add('Synth pads',[
  ['warmpad','Warm pad','sawtooth:1:.35:-12 sawtooth:1:.35:12 triangle:.5:.3',2,[.6,1,.8,1.2],.25],
  ['glasspad','Glass pad','glass:1:.6:-6 sine:2:.3:6',8,[.5,1,.75,1.2],.25],
  ['choirpad','Choir pad','ah:1:.4:-10 oo:1:.4:10',4,[.8,1,.85,1.4],.22],
  ['bowedpad','Bowed pad','string:1:.5:-9 sawtooth:1:.3:9',3,[1,1,.8,1.5],.2],
  ['metalpad','Metallic pad','metallic:1:.5:-7 sine:1:.5:7',6,[.7,1,.75,1.4],.2],
  ['halopad','Halo pad','sine:1:.5 sine:2:.3:7 sine:3:.2:-7 sine:4:.1',10,[1,1,.8,1.8],.28],
  ['sweeppad','Sweep pad','sawtooth:1:.4:-10 sawtooth:1:.4:10',6,[.4,1,.8,1.4],.2,{fenv:{amt:.12,dec:2.5}}],
  ['darkpad','Dark pad','triangle:1:.5:-6 sawtooth:1:.3:6',1.2,[.9,1,.85,1.5],.3],
  ['polysynth','Polysynth','sawtooth:1:.4:-7 pulse40:1:.4:7',4,[.02,.5,.6,.4],.32,{fenv:{amt:3,dec:.4}}],
  ['spacepad','Space pad','softsaw:1:.5:-9 sine:2:.3:9',4,[1.2,1,.85,2],.26,{vib:{rate:.3,depth:15}}],
  ['icepad','Ice pad','pulse10:1:.5 sine:2:.4',6,[.6,1,.75,1.4],.22,{trem:{rate:3,depth:.2}}],
  ['dreampad','Dream pad','mellowsaw:1:.4:-8 sine:1:.5:8 sine:3:.1',3,[.9,1,.8,1.8],.26,{trem:{rate:.5,depth:.25}}]]);
 add('Bass',[
  ['synbass1','Synth bass 1','sawtooth:1:.7 square:.5:.4',2.5,[.003,.4,.4,.1],.4,{q:4,fenv:{amt:5,dec:.2}}],
  ['synbass2','Synth bass 2','square:1:.6 sine:1:.6',3,[.003,.4,.5,.1],.4,{q:2,fenv:{amt:3,dec:.15}}],
  ['acidbass','Acid bass','sawtooth:1:1',2,[.003,.3,.3,.08],.35,{q:14,fenv:{amt:7,dec:.2}}],
  ['reese','Reese bass','sawtooth:1:.5:-14 sawtooth:1:.5:14',3,[.01,.4,.85,.15],.3],
  ['fmbass','FM bass','sine:1:1 sine:2:.5 sine:3:.3',5,[.002,.4,.3,.1],.45,{fenv:{amt:3,dec:.1}}],
  ['wobble','Wobble bass','sawtooth:1:.6:-8 sawtooth:1:.6:8',2.5,[.01,.4,.85,.15],.3,{q:8,flfo:{rate:3,amt:.9}}],
  ['bass808','808 bass','sine:1:1',8,[.002,1.5,.3,.4],.6,{penv:{semi:12,dec:.06}}],
  ['rubber','Rubber bass','triangle:1:1 sine:1:.5',3,[.003,.5,.3,.12],.5,{penv:{semi:5,dec:.04}}],
  ['fretless','Fretless bass','sine:1:1 triangle:1:.4',3,[.03,.5,.6,.2],.5,{vib:{rate:4.5,depth:8,delay:.4}}],
  ['slapbass','Slap bass','sawtooth:1:.6 sine:1:.6 square:2:.2',6,[.002,.4,.3,.1],.45,{fenv:{amt:4,dec:.06}}],
  ['analogbass','Analog bass','sawtooth:1:.6 sawtooth:1:.6:-5 square:.5:.3',2,[.003,.4,.5,.1],.32,{q:5,fenv:{amt:6,dec:.25}}]]);
 add('Sound effects',[
  ['scifi','Sci-fi','sine:1:1 square:2.01:.2',6,[.01,.4,.6,.3],.3,{vib:{rate:8,depth:40}}],
  ['raindrop','Raindrop','sine:1:1',20,[.001,.15,0,.1],.5,{penv:{semi:12,dec:.03}}],
  ['laser','Laser','square:1:.5',12,[.001,.3,0,.1],.2,{penv:{semi:24,dec:.1}}],
  ['bubble','Bubble','sine:1:1',10,[.002,.2,0,.1],.45,{penv:{semi:-7,dec:.05}}],
  ['atmosphere','Atmosphere','sine:1:.5 metallic:1:.3',6,[.8,1,.7,1.6],.25,{noise:{type:'bandpass',freq:3,rel:1,q:4,gain:.08,dec:1,sus:.5}}],
  ['echodrops','Echo drops','sine:1:1 sine:2:.2',10,[.002,1,0,.8],.4,{trem:{rate:8,depth:.6}}],
  ['goblin','Goblin','sawtooth:1:.5 sine:1.5:.3',4,[.3,.6,.7,.8],.22,{vib:{rate:.7,depth:40}}],
  ['wind','Wind','sine:1:.05',4,[.6,1,.8,1.2],1.2,{noise:{type:'bandpass',freq:1,rel:1,q:6,gain:1,dec:1,sus:.8}}],
  ['starlight','Starlight','sine:1:1 sine:4:.3 sine:8:.2',20,[.002,1.4,0,.9],.3,{trem:{rate:12,depth:.5}}]]);
}
const INST_GRPS=['Keys & organs','Bells & mallets','Plucked strings','Strings','Brass','Woodwinds','Voices','Synth leads','Synth pads','Bass','Sound effects','My sounds'];
function instOpts(){const by={};for(const[k,v]of Object.entries(INSTR)){const g=v.grp||(k.startsWith('u_')?'My sounds':'Synth leads');(by[g]=by[g]||[]).push(`<option value="${k}">${esc(v.name)}</option>`);}
 return[...INST_GRPS,...Object.keys(by).filter(g=>!INST_GRPS.includes(g))].filter(g=>by[g]).map(g=>`<optgroup label="${g}">${by[g].join('')}</optgroup>`).join('');}
/* fill shared selects */
document.querySelectorAll('.instSel').forEach(s=>{s.innerHTML=instOpts();});
['#cKey','#thKey','#sqKey'].forEach(id=>{$(id).innerHTML=KEYLAB.map((n,i)=>`<option value="${i}">${n}</option>`).join('');});
$('#sqInst').value='pluck';$('#sInst').value='piano';$('#thKey').value='9';$('#sqKey').value='0';
/* ---- filters: each is a chain of stages; freq is the cutoff times r, q is the resonance control or a fixed value ---- */
const FILTERS={};
{const F=(id,name,st)=>{FILTERS[id]={name,st};},S=(type,r=1,q='res',gain=0)=>({type,r,q,gain});
 F('lowpass','Low-pass 12 dB',[S('lowpass')]);F('highpass','High-pass 12 dB',[S('highpass')]);F('bandpass','Band-pass',[S('bandpass')]);
 F('lp24','Low-pass 24 dB',[S('lowpass'),S('lowpass',1,.7)]);F('lp36','Low-pass 36 dB',[S('lowpass'),S('lowpass',1,.7),S('lowpass',1,.7)]);F('lp48','Low-pass 48 dB',[S('lowpass'),S('lowpass',1,.7),S('lowpass',1,.7),S('lowpass',1,.7)]);
 F('hp24','High-pass 24 dB',[S('highpass'),S('highpass',1,.7)]);F('hp36','High-pass 36 dB',[S('highpass'),S('highpass',1,.7),S('highpass',1,.7)]);F('hp48','High-pass 48 dB',[S('highpass'),S('highpass',1,.7),S('highpass',1,.7),S('highpass',1,.7)]);
 F('bp24','Band-pass 24 dB (narrow)',[S('bandpass'),S('bandpass',1,'res')]);F('bpwide','Band-pass (wide)',[S('highpass',.5,.7),S('lowpass',2,'res')]);
 F('notch','Notch',[S('notch')]);F('notch2','Double notch',[S('notch'),S('notch',2)]);F('lpnotch','Low-pass + notch',[S('lowpass',2,.7),S('notch')]);
 F('peak','Peak boost',[S('peaking',1,'res',12)]);F('peakcut','Peak cut',[S('peaking',1,'res',-18)]);F('twinpeak','Twin peaks',[S('peaking',1,'res',12),S('peaking',1.5,'res',12)]);
 F('lowshelf','Low shelf boost',[S('lowshelf',1,.7,12)]);F('highshelf','High shelf boost',[S('highshelf',1,.7,12)]);F('lowshelfcut','Low shelf cut (thin)',[S('lowshelf',1,.7,-18)]);F('highshelfcut','High shelf cut (dark)',[S('highshelf',1,.7,-18)]);
 F('lpres','Low-pass + resonant peak',[S('lowpass',1,.7),S('peaking',1,'res',15)]);F('hplp','High-pass into low-pass',[S('highpass',.25,.7),S('lowpass')]);
 F('telephone','Telephone (narrow band)',[S('highpass',.5,1),S('lowpass',2,1),S('peaking',1,'res',6)]);F('radio','AM radio',[S('highpass',.3,.7),S('lowpass',3,.7),S('peaking',1,1.5,8)]);
 F('allpass','All-pass blend (phasey)',[S('allpass'),S('lowpass',4,.7)]);
 [['A',[730,1090,2440]],['E',[530,1840,2480]],['I',[270,2290,3010]],['O',[570,840,2410]],['U',[300,870,2240]]].forEach(([v,fs])=>F('vowel'+v,`Vowel “${v}” formant`,[S('lowpass',fs[2]/1000*1.3,.7),S('peaking',fs[0]/1000,'res',14),S('peaking',fs[1]/1000,'res',12)]));}
function filterChain(c,id,res){const sp=(FILTERS[id]||FILTERS.lowpass).st,stages=sp.map(s=>{const f=c.createBiquadFilter();f.type=s.type;f.Q.value=s.q==='res'?(s.type==='peaking'?Math.max(.5,res/2):res):s.q;if(s.gain)f.gain.value=s.gain;return{f,r:s.r,q:s.q};});
 for(let i=1;i<stages.length;i++)stages[i-1].f.connect(stages[i].f);
 return{input:stages[0].f,output:stages[stages.length-1].f,stages,each(fn){stages.forEach(s=>fn(s.f.frequency,s.r,s.f));},detune(){return stages.map(s=>s.f.detune);},setRes(res,t){stages.forEach(s=>{if(s.q==='res')s.f.Q.setTargetAtTime(s.f.type==='peaking'?Math.max(.5,res/2):res,t,.01);});},disconnect(){stages.forEach(s=>{try{s.f.disconnect();}catch(e){}});}};}
const filterOpts=sel=>Object.entries(FILTERS).map(([k,v])=>`<option value="${k}"${k===sel?' selected':''}>${v.name}</option>`).join('');
/* ---- reverb spaces (impulse responses made from shaped noise) ---- */
const REVERBS={};
{const R=(id,name,P)=>{REVERBS[id]=Object.assign({name},P);};
 R('smallroom','Small room',{t:.4,pow:3,lp:9000,er:6});R('bedroom','Bedroom',{t:.3,pow:3,lp:5000,er:4});R('bathroom','Bathroom (tiles)',{t:.9,pow:2,lp:11000,er:10});R('kitchen','Kitchen',{t:.6,pow:2.5,lp:9000,er:6});
 R('liveroom','Studio live room',{t:.7,pow:3,lp:8000,er:8});R('drumroom','Drum room',{t:.5,pow:2.2,lp:9000,er:14});R('booth','Vocal booth',{t:.15,pow:4,lp:4000,er:2});R('garage','Garage',{t:1,pow:2.5,lp:7000,er:8});
 R('stairwell','Stairwell',{t:2,pow:2,lp:10000,er:6,flutter:.045});R('smallhall','Small hall',{t:1.4,pow:3,lp:7000,er:6,pre:.012});R('hall','Concert hall',{t:2.2,pow:3,lp:6500,er:8,pre:.02});
 R('largehall','Large hall',{t:3,pow:3,lp:6000,er:8,pre:.03});R('church','Church',{t:3.5,pow:2.6,lp:5000,er:6,pre:.03});R('cathedral','Cathedral',{t:6,pow:2.4,lp:4000,er:6,pre:.05});
 R('chamber','Echo chamber',{t:1.2,pow:2.5,lp:7500,er:10});R('plate','Plate',{t:1.8,pow:2,lp:12000});R('brightplate','Bright plate',{t:1.2,pow:2,lp:16000});R('darkplate','Dark plate',{t:2.4,pow:2,lp:4500});
 R('spring','Spring',{t:1.5,pow:2.2,lp:6000,ring:1300,flutter:.033});R('gated','Gated (80s drums)',{t:.35,gate:1,lp:9000});R('reverse','Reverse',{t:1.5,rev:1,lp:8000});R('ambience','Ambience',{t:.25,pow:3,lp:10000,er:4});
 R('arena','Arena',{t:4,pow:2.6,lp:5500,pre:.06,er:4});R('canyon','Canyon',{t:5,pow:2,lp:4000,echoes:[.25,.5,.8,1.2]});R('cave','Cave',{t:4,pow:2.2,lp:3000,echoes:[.12,.3,.55]});
 R('tunnel','Tunnel',{t:2.5,pow:2.2,lp:6000,flutter:.06});R('forest','Forest',{t:1,pow:4,lp:6000,echoes:[.09,.21,.33],sparse:1});R('shimmer','Endless shimmer',{t:9,pow:1.6,lp:12000});
 R('tincan','Tin can',{t:.2,pow:2,lp:14000,ring:2400});R('underwater','Underwater',{t:2,pow:2,lp:900});R('lofi','Lo-fi room',{t:1,pow:2.5,lp:2500,er:6});}
function makeIR(c,P){const sr=c.sampleRate,pre=Math.floor((P.pre||0)*sr),len=Math.max(1,pre+Math.floor(P.t*sr)),ir=c.createBuffer(2,len,sr),a=Math.exp(-2*Math.PI*(P.lp||8000)/sr);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;for(let i=pre;i<len;i++){const x=(i-pre)/(len-pre);lp=(1-a)*(Math.random()*2-1)+a*lp;let env=P.gate?(x<.85?1:Math.max(0,1-(x-.85)/.15)):P.rev?Math.pow(x,2):Math.pow(1-x,P.pow||3);
   if(P.sparse&&Math.random()<.85)env*=.1;let v=lp*env*(P.lp<3000?2.5:1);if(P.ring)v+=.35*env*Math.sin(2*Math.PI*P.ring*(i-pre)/sr)*(Math.random()*.5+.5);d[i]=v;}
  if(P.er)for(let k=0;k<P.er;k++){const at=pre+Math.floor((.004+Math.random()*.04*(1+k/4))*sr);if(at<len)d[at]+=(Math.random()<.5?-1:1)*(.9-k*.05);}
  if(P.flutter)for(let k=1;k*P.flutter<P.t;k++){const at=pre+Math.floor(k*P.flutter*sr)+ch*7;if(at<len)d[at]+=.6*Math.pow(1-k*P.flutter/P.t,2);}
  if(P.echoes)P.echoes.forEach((e,k)=>{const at=pre+Math.floor(e*sr)+ch*31;for(let j=0;j<400&&at+j<len;j++)d[at+j]+=(Math.random()*2-1)*.5*Math.pow(.75,k)*(1-j/400);});}
 return ir;}
