// Produced by Jack Orville Rose Jr
/* ================= 101 MODULAR PATCH BAY ================= */
lazyTool('patch',()=>{
const WV=Object.keys(WAVEFORMS),FT=Object.keys(FILTERS),LAB=o=>(WAVEFORMS[o]||FILTERS[o]||{name:o}).name;
const MODS=[
 {id:'osc1',name:'Oscillator 1',outs:['out'],ins:['fm'],ctl:[['wave','Wave',WV,'sawtooth'],['oct','Octave',-2,2,1,0],['fine','Fine (cents)',-50,50,1,0],['fm','FM amount',0,2000,1,300]]},
 {id:'osc2',name:'Oscillator 2',outs:['out'],ins:['fm'],ctl:[['wave','Wave',WV,'square'],['oct','Octave',-2,2,1,0],['fine','Fine (cents)',-50,50,1,7],['fm','FM amount',0,2000,1,300]]},
 {id:'lfo',name:'LFO',outs:['out'],ins:[],ctl:[['wave','Wave',WV,'sine'],['rate','Rate (Hz)',.05,20,.05,2]]},
 {id:'noise',name:'Noise',outs:['out'],ins:[],ctl:[['lvl','Level',0,1,.01,.5]]},
 {id:'env',name:'Envelope',outs:['out'],ins:[],ctl:[['a','Attack',.001,2,.001,.01],['d','Decay',.01,3,.01,.4],['s','Sustain',0,1,.01,.4],['r','Release',.01,4,.01,.5]]},
 {id:'vcf',name:'Filter',outs:['out'],ins:['in','cv'],ctl:[['type','Type',FT,'lowpass'],['cut','Cutoff (Hz)',40,12000,1,900],['res','Resonance',.1,20,.1,5],['cv','CV amount (Hz)',0,8000,1,3000]]},
 {id:'vca',name:'Amplifier',outs:['out'],ins:['in','cv'],ctl:[['lvl','Level',0,1,.01,.7]]},
 {id:'dly',name:'Delay',outs:['out'],ins:['in'],ctl:[['time','Time (s)',.02,1,.01,.3],['fb','Feedback',0,.9,.01,.4],['mix','Wet',0,1,.01,.4]]},
 {id:'out',name:'Output',outs:[],ins:['in'],ctl:[['vol','Volume',0,1,.01,.6]]}];
const MN=Object.fromEntries(MODS.map(m=>[m.id,m.name])),JN={out:'out',in:'in',fm:'FM in',cv:'CV in'};
const defP=()=>Object.fromEntries(MODS.map(m=>[m.id,Object.fromEntries(m.ctl.map(c=>[c[0],Array.isArray(c[2])?c[3]:c[5]]))]));
const PRE={'Classic subtractive':{c:[['osc1.out','vcf.in'],['osc2.out','vcf.in'],['vcf.out','vca.in'],['env.out','vca.cv'],['env.out','vcf.cv'],['vca.out','out.in']],p:{vcf:{cut:500,res:6,cv:4000}}},
 'Wobble bass':{c:[['osc1.out','vcf.in'],['osc2.out','vcf.in'],['lfo.out','vcf.cv'],['vcf.out','vca.in'],['env.out','vca.cv'],['vca.out','out.in']],p:{osc1:{oct:-1},osc2:{oct:-1,wave:'sawtooth',fine:12},lfo:{rate:3},vcf:{cut:400,res:10,cv:1500},env:{s:.9}}},
 'FM bell':{c:[['osc2.out','osc1.fm'],['osc1.out','vca.in'],['env.out','vca.cv'],['vca.out','dly.in'],['dly.out','out.in']],p:{osc1:{wave:'sine',fm:700},osc2:{wave:'sine',oct:1,fine:40},env:{a:.003,d:1.6,s:0,r:1.2}}},
 'Wind':{c:[['noise.out','vcf.in'],['lfo.out','vcf.cv'],['vcf.out','out.in']],p:{vcf:{type:'bandpass',cut:700,res:9,cv:500},lfo:{rate:.2,wave:'triangle'},noise:{lvl:.8}}},
 'Delay pluck':{c:[['osc1.out','vcf.in'],['vcf.out','vca.in'],['env.out','vca.cv'],['env.out','vcf.cv'],['vca.out','dly.in'],['dly.out','out.in']],p:{osc1:{wave:'square'},env:{a:.002,d:.25,s:0,r:.3},vcf:{cut:300,res:8,cv:5000},dly:{time:.375,fb:.5,mix:.5}}},
 'Siren':{c:[['lfo.out','osc1.fm'],['osc1.out','out.in']],p:{lfo:{rate:.5,wave:'triangle'},osc1:{fm:250,wave:'triangle'}}},
 'Empty':{c:[],p:{}}};
{const CON={sub:'osc1.out>vcf.in osc2.out>vcf.in vcf.out>vca.in env.out>vca.cv env.out>vcf.cv vca.out>out.in',subd:'osc1.out>vcf.in osc2.out>vcf.in vcf.out>vca.in env.out>vca.cv env.out>vcf.cv vca.out>dly.in dly.out>out.in',
 wob:'osc1.out>vcf.in osc2.out>vcf.in lfo.out>vcf.cv vcf.out>vca.in env.out>vca.cv vca.out>out.in',wobd:'osc1.out>vcf.in osc2.out>vcf.in lfo.out>vcf.cv vcf.out>vca.in env.out>vca.cv vca.out>dly.in dly.out>out.in',
 fm:'osc2.out>osc1.fm osc1.out>vca.in env.out>vca.cv vca.out>out.in',fmd:'osc2.out>osc1.fm osc1.out>vca.in env.out>vca.cv vca.out>dly.in dly.out>out.in',
 fmf:'osc2.out>osc1.fm osc1.out>vcf.in vcf.out>vca.in env.out>vca.cv env.out>vcf.cv vca.out>out.in',vib:'lfo.out>osc1.fm osc1.out>vcf.in vcf.out>vca.in env.out>vca.cv vca.out>out.in',
 noise:'noise.out>vcf.in lfo.out>vcf.cv vcf.out>out.in',noisee:'noise.out>vcf.in vcf.out>vca.in env.out>vca.cv env.out>vcf.cv vca.out>out.in',
 noisemix:'osc1.out>vcf.in noise.out>vcf.in vcf.out>vca.in env.out>vca.cv env.out>vcf.cv vca.out>out.in',trem:'osc1.out>vcf.in osc2.out>vcf.in vcf.out>vca.in lfo.out>vca.cv vca.out>out.in',
 one:'osc1.out>vca.in env.out>vca.cv vca.out>out.in',oned:'osc1.out>vca.in env.out>vca.cv vca.out>dly.in dly.out>out.in',sir:'lfo.out>osc1.fm osc1.out>vcf.in vcf.out>out.in',
 ring:'osc2.out>osc1.fm lfo.out>osc2.fm osc1.out>vcf.in vcf.out>vca.in env.out>vca.cv vca.out>dly.in dly.out>out.in',zap:'lfo.out>osc1.fm osc1.out>vca.in env.out>vca.cv vca.out>out.in',drone:'osc1.out>vcf.in osc2.out>vcf.in vcf.out>out.in'};
 [['Brass stab','sub','osc2.fine=10 vcf.cut=400 vcf.res=2 vcf.cv=5000 env.a=.04 env.d=.3 env.s=.6 env.r=.2'],['Soft pad','sub','osc1.wave=triangle osc2.wave=sawtooth osc2.fine=15 vcf.cut=600 vcf.res=1 vcf.cv=1200 env.a=1.2 env.d=1 env.s=.8 env.r=2'],
  ['Echo pluck','subd','osc1.wave=square osc2.wave=sawtooth osc2.oct=1 vcf.cut=200 vcf.res=8 vcf.cv=6000 env.a=.002 env.d=.3 env.s=0 env.r=.3 dly.time=.25 dly.fb=.35 dly.mix=.35'],
  ['Deep bass','sub','osc1.oct=-1 osc2.oct=-2 osc2.wave=sine vcf.cut=200 vcf.res=4 vcf.cv=1200 env.a=.005 env.d=.4 env.s=.6 env.r=.15'],
  ['Acid squelch','sub','osc1.oct=-1 osc2.oct=-1 osc2.wave=sawtooth osc2.fine=0 vcf.type=lp24 vcf.cut=150 vcf.res=18 vcf.cv=4000 env.a=.003 env.d=.25 env.s=.1 env.r=.1'],
  ['Sync-style lead','sub','osc1.wave=brightsaw osc2.oct=1 osc2.wave=sawtooth osc2.fine=5 vcf.type=lpres vcf.cut=1500 vcf.res=10 vcf.cv=3000 env.a=.01 env.d=.4 env.s=.7 env.r=.2'],
  ['Chip square','one','osc1.wave=pulse25 env.a=.002 env.d=.1 env.s=.9 env.r=.05'],['Chip echo','oned','osc1.wave=pulse125 env.a=.002 env.d=.15 env.s=.5 env.r=.1 dly.time=.18 dly.fb=.5 dly.mix=.45'],
  ['Organ','one','osc1.wave=organfull env.a=.01 env.d=.1 env.s=1 env.r=.08'],['Theremin','vib','osc1.wave=sine lfo.rate=6 osc1.fm=8 vcf.cut=4000 vcf.res=.5 env.a=.08 env.s=1 env.r=.3'],
  ['Slow siren','sir','lfo.rate=.3 lfo.wave=triangle osc1.fm=400 osc1.wave=square vcf.cut=3000 vcf.res=1'],
  ['FM electric piano','fmd','osc1.wave=sine osc2.wave=sine osc2.oct=2 osc1.fm=250 env.a=.003 env.d=1.2 env.s=.1 env.r=.6 dly.time=.3 dly.fb=.2 dly.mix=.2'],
  ['FM bass','fm','osc1.wave=sine osc1.oct=-1 osc2.wave=sine osc2.oct=-1 osc1.fm=500 env.a=.003 env.d=.4 env.s=.4 env.r=.1'],
  ['FM gong','fmd','osc1.wave=sine osc2.wave=sine osc2.fine=37 osc1.fm=900 env.a=.003 env.d=3 env.s=0 env.r=2 dly.time=.45 dly.fb=.3 dly.mix=.3'],
  ['FM growl','fmf','osc1.wave=sawtooth osc2.wave=sine osc2.oct=-1 osc1.fm=600 vcf.cut=600 vcf.res=6 vcf.cv=2500 env.a=.01 env.d=.5 env.s=.6 env.r=.2'],
  ['Metallic clang','fm','osc1.wave=sine osc2.wave=square osc2.fine=50 osc2.oct=1 osc1.fm=1500 env.a=.002 env.d=.8 env.s=0 env.r=.5'],
  ['Fast wobble','wob','osc1.oct=-1 osc2.oct=-1 osc2.wave=sawtooth osc2.fine=12 lfo.rate=6 vcf.cut=300 vcf.res=12 vcf.cv=1800 env.s=.9'],
  ['Slow wobble','wob','osc1.oct=-1 osc2.oct=-1 osc2.wave=sawtooth osc2.fine=8 lfo.rate=1 vcf.type=lp24 vcf.cut=250 vcf.res=10 vcf.cv=1500 env.s=.9'],
  ['Auto-wah','wobd','lfo.rate=2 lfo.wave=triangle vcf.type=bandpass vcf.res=8 vcf.cut=800 vcf.cv=700 env.s=.8 dly.time=.3 dly.fb=.3 dly.mix=.25'],
  ['Fast wah','wob','lfo.rate=4 lfo.wave=sine vcf.type=bp24 vcf.res=6 vcf.cut=900 vcf.cv=600 env.s=.8'],
  ['Talking bass','wob','osc1.oct=-1 osc2.oct=-1 vcf.type=vowelA vcf.cut=1000 vcf.res=8 vcf.cv=500 lfo.rate=1.5 env.s=.9'],
  ['Vowel lead','wob','osc2.wave=pulse33 osc2.oct=1 vcf.type=vowelO vcf.cut=1000 vcf.res=8 vcf.cv=400 lfo.rate=.8 env.s=.85'],
  ['Ocean waves','noise','noise.lvl=.9 vcf.cut=500 vcf.res=1 vcf.cv=900 lfo.rate=.12'],['Rain','noise','noise.lvl=.6 vcf.type=highpass vcf.cut=3000 vcf.res=1 vcf.cv=500 lfo.rate=.5'],
  ['Howling wind','noise','noise.lvl=.9 vcf.type=bp24 vcf.cut=500 vcf.res=12 vcf.cv=400 lfo.rate=.3 lfo.wave=triangle'],
  ['Jet engine','noise','noise.lvl=.9 vcf.type=lp24 vcf.cut=300 vcf.res=6 vcf.cv=2000 lfo.rate=.05 lfo.wave=sawtooth'],
  ['Radio static','noise','noise.lvl=.7 vcf.type=radio vcf.cut=1500 vcf.res=2 vcf.cv=300 lfo.rate=9 lfo.wave=square'],
  ['Noise snare','noisee','noise.lvl=.9 vcf.type=highpass vcf.cut=1200 vcf.res=1 vcf.cv=2000 env.a=.001 env.d=.15 env.s=0 env.r=.1'],
  ['Noise hi-hat','noisee','noise.lvl=.8 vcf.type=hp24 vcf.cut=7000 vcf.res=1 vcf.cv=0 env.a=.001 env.d=.05 env.s=0 env.r=.04'],
  ['Breathy flute','noisemix','osc1.wave=sine noise.lvl=.15 vcf.cut=2000 vcf.res=1 vcf.cv=1000 env.a=.08 env.d=.3 env.s=.8 env.r=.2'],
  ['Chiff organ','noisemix','osc1.wave=organflute noise.lvl=.3 vcf.cut=2500 vcf.res=2 vcf.cv=2000 env.a=.01 env.d=.15 env.s=.9 env.r=.1'],
  ['Pulsing drone','trem','osc2.wave=sawtooth osc2.oct=-1 osc2.fine=5 vcf.cut=700 vcf.res=3 lfo.rate=4'],
  ['Helicopter','trem','osc1.oct=-2 osc2.wave=square osc2.oct=-2 vcf.cut=300 vcf.res=4 lfo.rate=12 lfo.wave=square'],
  ['Ring-mod bell','ring','osc1.wave=sine osc2.wave=sine osc2.fine=30 osc2.oct=1 osc1.fm=1200 osc2.fm=10 lfo.rate=.5 vcf.cut=6000 env.a=.003 env.d=1.5 env.s=0 env.r=1'],
  ['Robot','ring','osc1.wave=square osc2.wave=sine osc2.oct=-1 osc1.fm=400 osc2.fm=50 lfo.rate=8 vcf.cut=2000 vcf.res=4 env.s=.9 dly.mix=.1'],
  ['Laser zap','zap','osc1.wave=square lfo.rate=10 lfo.wave=sawtooth osc1.fm=1200 env.a=.002 env.d=.3 env.s=0 env.r=.2'],
  ['Sci-fi computer','sir','lfo.wave=square lfo.rate=8 osc1.fm=500 osc1.wave=sine vcf.cut=4000 vcf.res=1'],
  ['Bubbles','sir','lfo.wave=sawtooth lfo.rate=4 osc1.fm=300 osc1.wave=sine vcf.cut=3000 vcf.res=2'],
  ['Vibrato strings','vib','osc1.wave=string lfo.rate=5.5 osc1.fm=4 vcf.cut=2500 vcf.res=1 env.a=.3 env.s=.9 env.r=.6'],
  ['Glass lead','subd','osc1.wave=glass osc2.wave=sine2 osc2.oct=1 vcf.type=highshelf vcf.cut=2500 vcf.cv=0 env.a=.01 env.d=.4 env.s=.7 env.r=.3 dly.time=.33 dly.fb=.3 dly.mix=.3'],
  ['Telephone lead','sub','osc1.wave=sawtooth osc2.wave=square vcf.type=telephone vcf.cut=1000 vcf.res=2 vcf.cv=0 env.s=.8'],
  ['Reed','sub','osc1.wave=clar osc2.wave=oboe osc2.fine=4 vcf.type=peak vcf.cut=1200 vcf.res=4 vcf.cv=500 env.a=.03 env.s=.85 env.r=.15'],
  ['Choir','sub','osc1.wave=ah osc2.wave=oo osc2.fine=10 vcf.cut=2500 vcf.res=1 vcf.cv=500 env.a=.6 env.d=1 env.s=.9 env.r=1.2'],
  ['Harpsichord','sub','osc1.wave=sawtooth osc2.wave=pulse33 osc2.oct=1 vcf.type=hp24 vcf.cut=300 vcf.res=1 vcf.cv=0 env.a=.002 env.d=.8 env.s=0 env.r=.3'],
  ['Space echo pad','subd','osc1.wave=softsaw osc2.wave=triangle osc2.fine=12 vcf.cut=900 vcf.res=2 vcf.cv=800 env.a=.8 env.d=1 env.s=.8 env.r=2 dly.time=.6 dly.fb=.7 dly.mix=.5'],
  ['Dub stab','subd','osc1.wave=sawtooth osc2.wave=square osc2.oct=1 vcf.type=bandpass vcf.cut=900 vcf.res=6 vcf.cv=2000 env.a=.002 env.d=.2 env.s=0 env.r=.2 dly.time=.375 dly.fb=.65 dly.mix=.5'],
  ['Notch sweep','wob','vcf.type=notch vcf.cut=800 vcf.res=2 vcf.cv=700 lfo.rate=.4 lfo.wave=triangle env.s=.9'],
  ['Double-notch sweep','wob','osc2.fine=20 vcf.type=notch2 vcf.cut=700 vcf.res=3 vcf.cv=600 lfo.rate=.25 lfo.wave=triangle env.a=.5 env.s=.9 env.r=1'],
  ['Thin and hollow','sub','osc1.wave=hollow osc2.wave=softsq vcf.type=lowshelfcut vcf.cut=800 vcf.cv=0 env.s=.8'],
  ['Dark drone','drone','osc1.oct=-2 osc2.oct=-1 osc2.fine=7 vcf.type=lp48 vcf.cut=250 vcf.res=6'],
  ['Bright drone','drone','osc1.wave=octaves osc2.wave=fibonacci osc2.oct=1 osc2.fine=3 vcf.cut=4000 vcf.res=1'],
  ['Buzz bass','sub','osc1.wave=buzzy osc1.oct=-1 osc2.wave=sawtooth osc2.oct=-2 vcf.type=lp24 vcf.cut=300 vcf.res=6 vcf.cv=2000 env.a=.003 env.d=.3 env.s=.5 env.r=.1'],
  ['Marimba echo','oned','osc1.wave=sine3 env.a=.002 env.d=.35 env.s=0 env.r=.3 dly.time=.33 dly.fb=.4 dly.mix=.4'],
  ['Bell tree','fmd','osc1.wave=sine osc1.oct=1 osc2.wave=sine osc2.oct=2 osc2.fine=11 osc1.fm=800 env.a=.002 env.d=2 env.s=0 env.r=1.5 dly.time=.2 dly.fb=.5 dly.mix=.4'],
  ['Underwater','wob','osc1.wave=triangle osc2.wave=sine osc2.oct=-1 vcf.type=lp48 vcf.cut=300 vcf.res=12 vcf.cv=500 lfo.rate=.7 env.s=.9']
 ].forEach(([n,c,ps])=>{if(PRE[n])return;const p={};ps.split(' ').forEach(x=>{const[k,v]=x.split('=');const[m,q]=k.split('.');(p[m]=p[m]||{})[q]=isNaN(+v)?v:+v;});PRE[n]={c:CON[c].split(' ').map(x=>x.split('>')),p};});
 const e=PRE.Empty;delete PRE.Empty;PRE.Empty=e;}
let st=store.get('patchbay',null);if(!st||!st.p||!Array.isArray(st.c))st={c:PRE['Classic subtractive'].c.slice(),p:defP()};MODS.forEach(m=>{st.p[m.id]={...defP()[m.id],...(st.p[m.id]||{})};});
const pb={g:null,pend:null,note:48,held:[],drone:false,raf:0};
$('#pbPre').innerHTML='<option value="">Load a patch…</option>'+Object.keys(PRE).map(k=>`<option>${k}</option>`).join('');
function rack(){$('#pbRack').innerHTML=`<svg class="pbcables" id="pbSvg"></svg>`+MODS.map(m=>`<div class="pbmod" data-m="${m.id}"><h4>${m.name}</h4><div class="pbjacks">${m.ins.map(j=>`<button class="jack in" data-j="${m.id}.${j}" title="${m.name} ${JN[j]}">● ${JN[j]}</button>`).join('')}${m.outs.map(j=>`<button class="jack out" data-j="${m.id}.${j}" title="${m.name} output">▶ out</button>`).join('')}</div>${m.ctl.map(c=>Array.isArray(c[2])?`<label class="pbc">${c[1]}<select data-p="${m.id}.${c[0]}">${c[2].map(o=>`<option value="${o}"${o===st.p[m.id][c[0]]?' selected':''}>${LAB(o)}</option>`).join('')}</select></label>`:`<label class="pbc">${c[1]} <span class="mono" data-v="${m.id}.${c[0]}">${st.p[m.id][c[0]]}</span><input type="range" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${st.p[m.id][c[0]]}" data-p="${m.id}.${c[0]}"></label>`).join('')}</div>`).join('');draw();}
function draw(){const svg=$('#pbSvg'),R=$('#pbRack').getBoundingClientRect();if(!svg)return;svg.setAttribute('width',R.width);svg.setAttribute('height',R.height);const pos=j=>{const e=$('#pbRack').querySelector(`[data-j="${j}"]`);if(!e)return null;const r=e.getBoundingClientRect();return[r.left-R.left+(e.classList.contains('out')?r.width-8:8),r.top-R.top+r.height/2];};
 const COL=['#ffb000','#3fd0c9','#ff7a59','#5b8def','#b48cff','#7bd36b','#ff5fa2'];svg.innerHTML=st.c.map(([a,b],i)=>{const p=pos(a),q=pos(b);if(!p||!q)return'';const sag=Math.min(120,40+Math.abs(p[0]-q[0])*.25);return`<path d="M${p[0]} ${p[1]} C ${p[0]} ${p[1]+sag}, ${q[0]} ${q[1]+sag}, ${q[0]} ${q[1]}" stroke="${COL[i%COL.length]}" stroke-width="3" fill="none" opacity=".6"/><rect x="${p[0]-4}" y="${p[1]-4}" width="8" height="8" fill="${COL[i%COL.length]}"/><rect x="${q[0]-4}" y="${q[1]-4}" width="8" height="8" fill="${COL[i%COL.length]}"/>`;}).join('');
 document.querySelectorAll('#pbRack .jack').forEach(e=>e.classList.toggle('pend',e.dataset.j===pb.pend));const lab=j=>{const[m,k]=j.split('.');return`${MN[m]} ${JN[k]}`;};
 $('#pbList').innerHTML=st.c.length?st.c.map(([a,b],i)=>`<div class="pbcab"><span>${lab(a)} → ${lab(b)}</span><button class="btn sm" data-x="${i}" aria-label="Remove cable">✕</button></div>`).join(''):'<p class="muted" style="margin:0">No cables. Start with Oscillator 1 out → Output in.</p>';}
function save(){store.set('patchbay',st);}
$('#pbRack').addEventListener('click',e=>{const j=e.target.closest('.jack');if(!j)return;const id=j.dataset.j;if(j.classList.contains('out')){pb.pend=pb.pend===id?null:id;$('#pbHint').textContent=pb.pend?'Now click an input (●).':'';draw();return;}if(!pb.pend){toast('Click an output (▶) first');return;}
 const i=st.c.findIndex(([a,b])=>a===pb.pend&&b===id);if(i>=0)st.c.splice(i,1);else st.c.push([pb.pend,id]);pb.pend=null;$('#pbHint').textContent='';save();draw();wire();});
$('#pbList').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;st.c.splice(+b.dataset.x,1);save();draw();wire();});
$('#pbRack').addEventListener('input',e=>{const el=e.target.closest('[data-p]');if(!el)return;const[m,k]=el.dataset.p.split('.');st.p[m][k]=el.tagName==='SELECT'?el.value:+el.value;const v=$('#pbRack').querySelector(`[data-v="${m}.${k}"]`);if(v)v.textContent=el.value;save();params();});
function build(){if(pb.g)return;A.init();const c=A.ctx,G={};const osc=()=>{const o=c.createOscillator(),fm=c.createGain();fm.connect(o.frequency);o.start();return{o,fm};};G.osc1=osc();G.osc2=osc();G.lfo=c.createOscillator();G.lfo.start();
 const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;G.nsrc=c.createBufferSource();G.nsrc.buffer=nb;G.nsrc.loop=true;G.noise=c.createGain();G.nsrc.connect(G.noise);G.nsrc.start();
 G.env=c.createConstantSource();G.env.offset.value=0;G.env.start();G.vcfin=c.createGain();G.vcf=c.createGain();G.vcfcv=c.createGain();G.vcfT=null;G.vca=c.createGain();G.vcacv=c.createGain();G.vcacv.gain.value=1;G.vcacv.connect(G.vca.gain);G.vcal=c.createGain();G.vca.connect(G.vcal);
 G.din=c.createGain();G.dl=c.createDelay(2);G.dfb=c.createGain();G.dwet=c.createGain();G.dout=c.createGain();G.din.connect(G.dout);G.din.connect(G.dl);G.dl.connect(G.dfb);G.dfb.connect(G.dl);G.dl.connect(G.dwet);G.dwet.connect(G.dout);
 G.out=c.createGain();G.an=c.createAnalyser();G.an.fftSize=2048;G.out.connect(G.an);G.out.connect(A.master);pb.g=G;params();wire();scope();}
const OUTN=G=>({'osc1.out':G.osc1.o,'osc2.out':G.osc2.o,'lfo.out':G.lfo,'noise.out':G.noise,'env.out':G.env,'vcf.out':G.vcf,'vca.out':G.vcal,'dly.out':G.dout}),INN=G=>({'osc1.fm':G.osc1.fm,'osc2.fm':G.osc2.fm,'vcf.in':G.vcfin,'vcf.cv':G.vcfcv,'vca.in':G.vca,'vca.cv':G.vcacv,'dly.in':G.din,'out.in':G.out});
function wire(){const G=pb.g;if(!G)return;const O=OUTN(G),I=INN(G);Object.values(O).forEach(n=>{try{n.disconnect();}catch(e){}});st.c.forEach(([a,b])=>{if(O[a]&&I[b])O[a].connect(I[b]);});G.vca.gain.value=st.c.some(([,b])=>b==='vca.cv')?0:1;}
function freqs(){const G=pb.g,P=st.p,t=A.ctx.currentTime;['osc1','osc2'].forEach(k=>{G[k].o.frequency.setTargetAtTime(mtof(pb.note+12*P[k].oct)*Math.pow(2,P[k].fine/1200),t,.005);});}
function params(){const G=pb.g;if(!G)return;const P=st.p,t=A.ctx.currentTime;['osc1','osc2'].forEach(k=>{setWave(G[k].o,P[k].wave);G[k].fm.gain.setTargetAtTime(P[k].fm,t,.01);});freqs();setWave(G.lfo,P.lfo.wave);G.lfo.frequency.setTargetAtTime(P.lfo.rate,t,.01);G.noise.gain.setTargetAtTime(P.noise.lvl,t,.01);
 if(G.vcfT!==P.vcf.type){if(G.ch){G.vcfin.disconnect();G.ch.disconnect();G.vcfcv.disconnect();}G.ch=filterChain(A.ctx,P.vcf.type,P.vcf.res);G.vcfT=P.vcf.type;G.vcfin.connect(G.ch.input);G.ch.output.connect(G.vcf);
  G.ch.stages.forEach(x=>{const sg=A.ctx.createGain();sg.gain.value=x.r;G.vcfcv.connect(sg);sg.connect(x.f.frequency);});}
 G.ch.each((p,r)=>p.setTargetAtTime(Math.min(20000,P.vcf.cut*r),t,.01));G.ch.setRes(P.vcf.res,t);G.vcfcv.gain.setTargetAtTime(P.vcf.cv,t,.01);G.vcal.gain.setTargetAtTime(P.vca.lvl,t,.01);G.dl.delayTime.setTargetAtTime(P.dly.time,t,.02);G.dfb.gain.setTargetAtTime(P.dly.fb,t,.01);G.dwet.gain.setTargetAtTime(P.dly.mix,t,.01);G.out.gain.setTargetAtTime(P.out.vol,t,.01);}
function gate(on){const G=pb.g;if(!G)return;const E=st.p.env,o=G.env.offset,t=A.ctx.currentTime;if(o.cancelAndHoldAtTime)o.cancelAndHoldAtTime(t);else{o.cancelScheduledValues(t);o.setValueAtTime(o.value,t);}if(on){o.linearRampToValueAtTime(1,t+E.a);o.setTargetAtTime(E.s,t+E.a,E.d/3);}else o.setTargetAtTime(0,t,E.r/3);}
function noteOn(m){build();pb.held=pb.held.filter(x=>x!==m);pb.held.push(m);pb.note=m;freqs();gate(true);}
function noteOff(m){pb.held=pb.held.filter(x=>x!==m);if(pb.held.length){pb.note=pb.held[pb.held.length-1];freqs();}else if(!pb.drone)gate(false);}
function teardown(){cancelAnimationFrame(pb.raf);const G=pb.g;if(!G)return;const t=A.ctx.currentTime;G.out.gain.setTargetAtTime(0,t,.02);setTimeout(()=>{try{[G.osc1.o,G.osc2.o,G.lfo,G.nsrc,G.env].forEach(n=>n.stop());G.out.disconnect();}catch(e){}},120);pb.g=null;pb.held=[];pb.drone=false;$('#pbDrone').classList.remove('on');$('#pbDrone').textContent='Hold note';}
function scope(){const cv=$('#pbScope'),cx=cv.getContext('2d'),buf=new Float32Array(1024);const loop=()=>{pb.raf=requestAnimationFrame(loop);const[w,h]=fitCanvas(cv,cx);cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);if(!pb.g)return;pb.g.an.getFloatTimeDomainData(buf);let z=0;for(let i=1;i<512;i++)if(buf[i-1]<0&&buf[i]>=0){z=i;break;}cx.strokeStyle='#3fd0c9';cx.lineWidth=2;cx.beginPath();for(let i=0;i<512;i++){const x=i/511*w,y=h/2-buf[z+i]*h*.45;i?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();};loop();}
const kb=makeKeyboard($('#pbKb'),36,72,{onDown:noteOn,onUp:noteOff});
KBT.patch={on:m=>{kb.setDown(m-12,true);noteOn(m-12);},off:m=>{kb.setDown(m-12,false);noteOff(m-12);}};
$('#pbDrone').onclick=()=>{build();pb.drone=!pb.drone;$('#pbDrone').classList.toggle('on',pb.drone);$('#pbDrone').textContent=pb.drone?'Release note':'Hold note';gate(pb.drone||pb.held.length>0);};
$('#pbPre').onchange=()=>{const P=PRE[$('#pbPre').value];if(!P)return;st={c:P.c.map(x=>x.slice()),p:defP()};Object.entries(P.p).forEach(([m,o])=>Object.assign(st.p[m],o));save();rack();params();wire();$('#pbPre').value='';toast('Loaded. Play the keyboard.');};
$('#pbClear').onclick=()=>{st.c=[];save();draw();wire();};
window.addEventListener('resize',()=>{if(current==='patch')draw();});
rack();
hooks.patch={show(){rack();setTimeout(draw,60);if(pb.g)scope();},hide(){relKeys();teardown();},toggle:()=>$('#pbDrone').click(),midi(m,v,on){if(on)noteOn(m);else noteOff(m);}};
});

