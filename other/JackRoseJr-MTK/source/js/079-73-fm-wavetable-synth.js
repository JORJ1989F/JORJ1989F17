// Produced by Jack Orville Rose Jr
/* ================= 73 FM & WAVETABLE SYNTH ================= */
const FW_PRE={'Glass bell':{mode:'fm',ratio:3.5,index:6,mdec:1.8,att:.002,dec:2.5,sus:0,rel:1.2,wa:'sine',wb:'saw',morph:0,lfo:0},'Electric piano':{mode:'fm',ratio:1,index:3,mdec:.6,att:.003,dec:1.6,sus:.15,rel:.4,wa:'sine',wb:'saw',morph:0,lfo:0},
 'Metal hit':{mode:'fm',ratio:1.41,index:14,mdec:.5,att:.001,dec:1,sus:0,rel:.6,wa:'sine',wb:'saw',morph:0,lfo:0},'FM bass':{mode:'fm',ratio:.5,index:4,mdec:.25,att:.002,dec:.5,sus:.5,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0},
 'Brass':{mode:'fm',ratio:1,index:5,mdec:.15,att:.06,dec:.3,sus:.7,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0},'Marimba':{mode:'fm',ratio:4,index:3,mdec:.08,att:.001,dec:.6,sus:0,rel:.3,wa:'sine',wb:'saw',morph:0,lfo:0},
 'Evolving pad':{mode:'wt',ratio:1,index:0,mdec:1,att:.8,dec:1,sus:.8,rel:1.6,wa:'organ',wb:'vocal',morph:.3,lfo:.15},'Morphing lead':{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.7,rel:.3,wa:'square',wb:'saw',morph:.5,lfo:1.5},'Choir':{mode:'wt',ratio:1,index:0,mdec:1,att:.4,dec:.5,sus:.8,rel:1,wa:'vocal',wb:'vocalO',morph:.5,lfo:.4}};
const FW_SPEC=[['ratio','Modulator ratio',.5,8,.25,'fm'],['index','FM amount',0,20,.1,'fm'],['mdec','FM decay (s)',.02,4,.01,'fm'],['wa','Wave A',null,null,null,'wt'],['wb','Wave B',null,null,null,'wt'],['morph','Morph A → B',0,1,.01,'wt'],['lfo','Morph motion (Hz)',0,4,.05,'wt'],['att','Attack (s)',.001,3,.001],['dec','Decay (s)',.05,4,.01],['sus','Sustain',0,1,.01],['rel','Release (s)',.02,4,.01]];
const FW_W=['sine','triangle','saw','square','organ','vocal','vocalO'],FW_WN={sine:'Sine',triangle:'Triangle',saw:'Saw',square:'Square',organ:'Organ',vocal:'Voice “ah”',vocalO:'Voice “oo”'};
Object.entries(WAVEFORMS).forEach(([k,v])=>{if(v.fn&&!FW_W.includes(k)){FW_W.push(k);FW_WN[k]=v.name;}});
[['Tubular bell',{mode:'fm',ratio:3.5,index:4,mdec:2,att:.002,dec:4,sus:0,rel:2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Church bell',{mode:'fm',ratio:2.75,index:8,mdec:3,att:.002,dec:4,sus:0,rel:3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Handbell',{mode:'fm',ratio:2.5,index:3,mdec:1.2,att:.002,dec:2.5,sus:0,rel:1.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Celesta',{mode:'fm',ratio:4,index:2,mdec:.3,att:.002,dec:1.2,sus:0,rel:.8,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Glockenspiel',{mode:'fm',ratio:5,index:3,mdec:.4,att:.001,dec:1.6,sus:0,rel:1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Music box',{mode:'fm',ratio:6,index:2.5,mdec:.2,att:.001,dec:1.5,sus:0,rel:1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Vibraphone',{mode:'fm',ratio:4,index:1.5,mdec:1,att:.002,dec:2.5,sus:0,rel:1.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Xylophone',{mode:'fm',ratio:3,index:4,mdec:.05,att:.001,dec:.4,sus:0,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Kalimba',{mode:'fm',ratio:5,index:2,mdec:.06,att:.001,dec:.8,sus:0,rel:.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Steel drum',{mode:'fm',ratio:1.5,index:3,mdec:.3,att:.002,dec:.9,sus:0,rel:.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Wood block',{mode:'fm',ratio:3.5,index:6,mdec:.02,att:.001,dec:.15,sus:0,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Gong',{mode:'fm',ratio:1.25,index:10,mdec:3,att:.002,dec:4,sus:0,rel:3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Crystal',{mode:'fm',ratio:7,index:1.5,mdec:2,att:.005,dec:3,sus:0,rel:2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Wind chime',{mode:'fm',ratio:5.5,index:3,mdec:1,att:.001,dec:3,sus:0,rel:2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Tine piano',{mode:'fm',ratio:1,index:2.5,mdec:.8,att:.002,dec:1.8,sus:.1,rel:.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Bright electric piano',{mode:'fm',ratio:1,index:5,mdec:.4,att:.002,dec:1.4,sus:.15,rel:.4,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Soft electric piano',{mode:'fm',ratio:1,index:1.5,mdec:1,att:.004,dec:2,sus:.1,rel:.6,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Clavinet',{mode:'fm',ratio:1,index:6,mdec:.15,att:.001,dec:.6,sus:.1,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Harpsichord',{mode:'fm',ratio:3,index:5,mdec:.3,att:.001,dec:1,sus:0,rel:.3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Toy piano',{mode:'fm',ratio:4,index:3,mdec:.2,att:.001,dec:.8,sus:0,rel:.3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['FM organ',{mode:'fm',ratio:1,index:1.2,mdec:4,att:.01,dec:.2,sus:.95,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Rock organ',{mode:'fm',ratio:2,index:2,mdec:4,att:.01,dec:.2,sus:.9,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Accordion',{mode:'fm',ratio:1,index:3,mdec:4,att:.03,dec:.3,sus:.85,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Pluck',{mode:'fm',ratio:1,index:6,mdec:.08,att:.001,dec:.5,sus:0,rel:.3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Harp',{mode:'fm',ratio:1,index:2,mdec:.3,att:.001,dec:1.5,sus:0,rel:1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Koto',{mode:'fm',ratio:2,index:4,mdec:.15,att:.001,dec:1,sus:0,rel:.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Banjo-ish',{mode:'fm',ratio:3,index:5,mdec:.1,att:.001,dec:.6,sus:0,rel:.3,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Muted pluck',{mode:'fm',ratio:1,index:3,mdec:.03,att:.001,dec:.2,sus:0,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Sitar-ish buzz',{mode:'fm',ratio:1,index:9,mdec:.8,att:.002,dec:2,sus:0,rel:1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Slap bass',{mode:'fm',ratio:1,index:7,mdec:.08,att:.001,dec:.5,sus:.4,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Sub bass',{mode:'fm',ratio:.5,index:1,mdec:.2,att:.005,dec:.5,sus:.8,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Wood bass',{mode:'fm',ratio:1,index:2,mdec:.2,att:.002,dec:.8,sus:.2,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Synth bass',{mode:'fm',ratio:.5,index:6,mdec:.3,att:.002,dec:.4,sus:.5,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Growl bass',{mode:'fm',ratio:.5,index:12,mdec:1.5,att:.01,dec:.6,sus:.7,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Rubber bass',{mode:'fm',ratio:1,index:3,mdec:.1,att:.002,dec:.4,sus:.3,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Trumpet',{mode:'fm',ratio:1,index:4,mdec:.2,att:.05,dec:.3,sus:.75,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['French horn',{mode:'fm',ratio:1,index:2.5,mdec:.4,att:.08,dec:.4,sus:.8,rel:.25,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Trombone',{mode:'fm',ratio:1,index:3.5,mdec:.3,att:.07,dec:.4,sus:.8,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Saxophone',{mode:'fm',ratio:1,index:5,mdec:.25,att:.04,dec:.3,sus:.75,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Flute',{mode:'fm',ratio:1,index:.8,mdec:.3,att:.08,dec:.3,sus:.85,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Clarinet',{mode:'fm',ratio:2,index:2,mdec:1,att:.05,dec:.3,sus:.85,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Oboe',{mode:'fm',ratio:3,index:3,mdec:.6,att:.04,dec:.3,sus:.85,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Bassoon',{mode:'fm',ratio:.5,index:4,mdec:.6,att:.05,dec:.3,sus:.85,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Harmonica',{mode:'fm',ratio:1,index:6,mdec:.6,att:.03,dec:.3,sus:.8,rel:.15,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Sci-fi zap',{mode:'fm',ratio:7.5,index:15,mdec:.15,att:.001,dec:.4,sus:0,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Laser',{mode:'fm',ratio:8,index:20,mdec:.08,att:.001,dec:.3,sus:0,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Robot voice',{mode:'fm',ratio:1.5,index:8,mdec:4,att:.02,dec:.3,sus:.9,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Bright lead',{mode:'fm',ratio:1,index:7,mdec:2,att:.01,dec:.3,sus:.8,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Hollow lead',{mode:'fm',ratio:2,index:2,mdec:4,att:.01,dec:.3,sus:.85,rel:.2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Bell pad',{mode:'fm',ratio:3.5,index:2,mdec:3,att:.5,dec:2,sus:.6,rel:2,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Metallic drone',{mode:'fm',ratio:1.5,index:10,mdec:4,att:1,dec:2,sus:.9,rel:2.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Noise burst',{mode:'fm',ratio:7.75,index:20,mdec:.05,att:.001,dec:.2,sus:0,rel:.1,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Plucked metal',{mode:'fm',ratio:2.75,index:8,mdec:.2,att:.001,dec:1,sus:0,rel:.5,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['Tine',{mode:'fm',ratio:7,index:1.5,mdec:.3,att:.001,dec:1.2,sus:0,rel:.7,wa:'sine',wb:'saw',morph:0,lfo:0}],
 ['String pad',{mode:'wt',ratio:1,index:0,mdec:1,att:.8,dec:1,sus:.85,rel:1.5,wa:'string',wb:'softsaw',morph:.4,lfo:.2}],
 ['Glass pad',{mode:'wt',ratio:1,index:0,mdec:1,att:.6,dec:1,sus:.8,rel:1.8,wa:'glass',wb:'sine2',morph:.5,lfo:.3}],
 ['Ah to ooh',{mode:'wt',ratio:1,index:0,mdec:1,att:.3,dec:.5,sus:.9,rel:.8,wa:'vocal',wb:'vocalO',morph:.5,lfo:.6}],
 ['Ee to ah',{mode:'wt',ratio:1,index:0,mdec:1,att:.3,dec:.5,sus:.9,rel:.8,wa:'ee',wb:'ah',morph:.5,lfo:.5}],
 ['Organ swell',{mode:'wt',ratio:1,index:0,mdec:1,att:.5,dec:.5,sus:.95,rel:.4,wa:'organ',wb:'organfull',morph:.4,lfo:.2}],
 ['Pulse-width sweep',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.8,rel:.2,wa:'pulse10',wb:'pulse40',morph:.5,lfo:1}],
 ['Saw brightness',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.75,rel:.3,wa:'mellowsaw',wb:'brightsaw',morph:.5,lfo:.8}],
 ['Square brightness',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.75,rel:.3,wa:'mellowsq',wb:'brightsq',morph:.5,lfo:.8}],
 ['Reed morph',{mode:'wt',ratio:1,index:0,mdec:1,att:.03,dec:.3,sus:.85,rel:.2,wa:'clar',wb:'oboe',morph:.5,lfo:.4}],
 ['Brass swell',{mode:'wt',ratio:1,index:0,mdec:1,att:.1,dec:.4,sus:.8,rel:.3,wa:'brass',wb:'saw',morph:.4,lfo:.3}],
 ['Metallic morph',{mode:'wt',ratio:1,index:0,mdec:1,att:.4,dec:1,sus:.75,rel:1.5,wa:'metallic',wb:'fibonacci',morph:.5,lfo:.7}],
 ['Hollow drift',{mode:'wt',ratio:1,index:0,mdec:1,att:.5,dec:1,sus:.85,rel:1.5,wa:'hollow',wb:'evens',morph:.5,lfo:.25}],
 ['Chip morph',{mode:'wt',ratio:1,index:0,mdec:1,att:.005,dec:.1,sus:.9,rel:.05,wa:'pulse125',wb:'pulse25',morph:.5,lfo:3}],
 ['Vowel talk',{mode:'wt',ratio:1,index:0,mdec:1,att:.02,dec:.3,sus:.85,rel:.2,wa:'ah',wb:'ee',morph:.5,lfo:2}],
 ['Soft sine pad',{mode:'wt',ratio:1,index:0,mdec:1,att:1,dec:1,sus:.85,rel:2,wa:'sine',wb:'halfsine',morph:.5,lfo:.2}],
 ['Choir drift',{mode:'wt',ratio:1,index:0,mdec:1,att:.6,dec:1,sus:.9,rel:1.5,wa:'choir',wb:'vocalO',morph:.5,lfo:.3}],
 ['Parabola pad',{mode:'wt',ratio:1,index:0,mdec:1,att:.5,dec:1,sus:.85,rel:1.5,wa:'parabola',wb:'trapezoid',morph:.5,lfo:.4}],
 ['Octave shimmer',{mode:'wt',ratio:1,index:0,mdec:1,att:.6,dec:1,sus:.85,rel:2,wa:'octaves',wb:'glass',morph:.5,lfo:.5}],
 ['Buzz to sine',{mode:'wt',ratio:1,index:0,mdec:1,att:.02,dec:.4,sus:.8,rel:.3,wa:'buzzy',wb:'sine',morph:.5,lfo:.6}],
 ['Bowed glass',{mode:'wt',ratio:1,index:0,mdec:1,att:.7,dec:1,sus:.85,rel:2,wa:'string',wb:'glass',morph:.5,lfo:.15}],
 ['Sync-style sweep',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.8,rel:.2,wa:'saw',wb:'spike',morph:.5,lfo:1.2}],
 ['Dark to bright pad',{mode:'wt',ratio:1,index:0,mdec:1,att:1,dec:1,sus:.85,rel:2,wa:'softsaw',wb:'brightsaw',morph:.5,lfo:.1}],
 ['Formant pad',{mode:'wt',ratio:1,index:0,mdec:1,att:.6,dec:1,sus:.9,rel:1.6,wa:'oh',wb:'eh',morph:.5,lfo:.35}],
 ['Nasal lead',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.8,rel:.2,wa:'oboe',wb:'pulse20',morph:.5,lfo:1.5}],
 ['Hollow square lead',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.8,rel:.15,wa:'hollow',wb:'square',morph:.5,lfo:2}],
 ['Tremolo organ',{mode:'wt',ratio:1,index:0,mdec:1,att:.01,dec:.3,sus:.95,rel:.2,wa:'organflute',wb:'organ8_4',morph:.5,lfo:4}],
 ['Twelfth stack',{mode:'wt',ratio:1,index:0,mdec:1,att:.3,dec:.6,sus:.85,rel:1,wa:'sine3',wb:'sine2',morph:.5,lfo:.5}],
 ['Harmonic sweep',{mode:'wt',ratio:1,index:0,mdec:1,att:.4,dec:1,sus:.85,rel:1.5,wa:'peak2',wb:'peak8',morph:.5,lfo:.3}],
 ['Thin to full',{mode:'wt',ratio:1,index:0,mdec:1,att:.05,dec:.4,sus:.8,rel:.4,wa:'saw2',wb:'saw16',morph:.5,lfo:.6}]].forEach(([n,p])=>{if(!FW_PRE[n])FW_PRE[n]=p;});
const FW=Object.assign({},FW_PRE['Glass bell'],store.get('fwSynth',{})||{});const fwWaves={};
function fwWave(c,name){if(WAVEFORMS[name]&&WAVEFORMS[name].fn)return pwGet(c,name);const key=name;if(fwWaves[key]&&fwWaves[key].ctx===c)return fwWaves[key].w;const n=48,re=new Float32Array(n),im=new Float32Array(n);
 for(let k=1;k<n;k++){let a=0;if(name==='sine')a=k===1?1:0;else if(name==='triangle')a=k%2?(((k-1)/2)%2?-1:1)/(k*k):0;else if(name==='saw')a=1/k;else if(name==='square')a=k%2?1/k:0;else if(name==='organ')a=[0,1,.7,.5,.4,0,.3,0,.25][k]||0;
  else if(name==='vocal'){const f=k*130;a=(Math.exp(-Math.pow((f-730)/140,2))+.6*Math.exp(-Math.pow((f-1090)/160,2))+.25*Math.exp(-Math.pow((f-2440)/240,2)))/Math.sqrt(k)+.02/k;}else if(name==='vocalO'){const f=k*130;a=(Math.exp(-Math.pow((f-300)/100,2))+.5*Math.exp(-Math.pow((f-870)/150,2))+.15*Math.exp(-Math.pow((f-2240)/240,2)))/Math.sqrt(k)+.02/k;}im[k]=a;}
 const w=c.createPeriodicWave(re,im);fwWaves[key]={ctx:c,w};return w;}
function fwVoice(m,o={}){const c=A.init(),P=FW,t=Math.max(o.when??c.currentTime,c.currentTime),f=o.freq||mtof(m),vel=(o.vel??.8),out=c.createGain(),pk=.32*vel;out.connect(o.out||A.route||A.master);const nodes=[];
 out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(pk,t+P.att);out.gain.setTargetAtTime(pk*P.sus,t+P.att,P.dec/3);
 if(P.mode==='fm'){const car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain();car.frequency.value=f;mod.frequency.value=f*P.ratio;const dev=f*P.index;mg.gain.setValueAtTime(dev,t);mg.gain.setTargetAtTime(dev*.08,t,P.mdec/3);mod.connect(mg);mg.connect(car.frequency);car.connect(out);nodes.push(car,mod);}
 else{const a=c.createOscillator(),b=c.createOscillator(),ga=c.createGain(),gb=c.createGain();a.setPeriodicWave(fwWave(c,P.wa));b.setPeriodicWave(fwWave(c,P.wb));a.frequency.value=b.frequency.value=f;b.detune.value=4;ga.gain.value=1-P.morph;gb.gain.value=P.morph;a.connect(ga);b.connect(gb);ga.connect(out);gb.connect(out);nodes.push(a,b);
  if(P.lfo>0){const l=c.createOscillator(),la=c.createGain(),lb=c.createGain();l.frequency.value=P.lfo;la.gain.value=-Math.min(P.morph,1-P.morph);lb.gain.value=Math.min(P.morph,1-P.morph);l.connect(la);l.connect(lb);la.connect(ga.gain);lb.connect(gb.gain);nodes.push(l);}}
 nodes.forEach(n=>n.start(t));let done=false;const h={stop(at){if(done)return;done=true;const st=Math.max(at??c.currentTime,t+.005);out.gain.cancelScheduledValues(st);out.gain.setTargetAtTime(0,st,P.rel/4);nodes.forEach(n=>{try{n.stop(st+P.rel*1.5+.05);}catch(e){}});setTimeout(()=>{try{out.disconnect();}catch(e){}},(st-c.currentTime+P.rel*1.5+.2)*1000);}};
 if(o.dur!=null)h.stop(t+o.dur);return h;}
INSTR.fmsyn={name:'FM / wavetable synth',fn:fwVoice};refreshInstSelects();
lazyTool('fm',()=>{
$('#fwPre').innerHTML='<option value="">Custom</option>'+Object.keys(FW_PRE).map(k=>`<option>${k}</option>`).join('');
function fwCtl(){$('#fwMode').value=FW.mode;$('#fwCtl').innerHTML=FW_SPEC.filter(s=>!s[5]||s[5]===FW.mode).map(([k,n,lo,hi,st])=>lo==null?`<div class="ctl"><label>${n}</label><select data-k="${k}">${FW_W.map(w=>`<option value="${w}"${FW[k]===w?' selected':''}>${FW_WN[w]}</option>`).join('')}</select></div>`:`<div class="ctl"><label>${n} <span class="mono" id="fwv_${k}">${(+FW[k]).toFixed(st<.01?3:2)}</span></label><input type="range" data-k="${k}" min="${lo}" max="${hi}" step="${st}" value="${FW[k]}"></div>`).join('');}
const fwSave=()=>store.set('fwSynth',FW);
$('#fwCtl').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;FW[k]=e.target.tagName==='SELECT'?e.target.value:+e.target.value;const v=$('#fwv_'+k);if(v)v.textContent=(+FW[k]).toFixed(+e.target.step<.01?3:2);$('#fwPre').value='';fwSave();});
$('#fwCtl').addEventListener('change',e=>{if(e.target.tagName==='SELECT'){A.init();fwVoice(60,{dur:.8});}});
$('#fwMode').onchange=()=>{FW.mode=$('#fwMode').value;fwCtl();fwSave();};
$('#fwPre').onchange=e=>{const p=FW_PRE[e.target.value];if(!p)return;Object.assign(FW,p);fwCtl();fwSave();A.init();fwVoice(60,{dur:1});};
const fwHeld={};const fwKb=makeKeyboard($('#fwKb'),48,84,{onDown:m=>{A.init();if(fwHeld[m])fwHeld[m].stop();fwHeld[m]=fwVoice(m);},onUp:m=>{if(fwHeld[m]){fwHeld[m].stop();delete fwHeld[m];}}});
KBT.fm={on:m=>{fwKb.setDown(m,true);A.init();if(fwHeld[m])fwHeld[m].stop();fwHeld[m]=fwVoice(m);},off:m=>{fwKb.setDown(m,false);if(fwHeld[m]){fwHeld[m].stop();delete fwHeld[m];}}};
fwCtl();
hooks.fm={hide:relKeys};
});

