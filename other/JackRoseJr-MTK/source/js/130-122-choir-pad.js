// Produced by Jack Orville Rose Jr
/* ================= 122 CHOIR PAD ================= */
lazyTool('choir',()=>{
const VW=[['aah',[730,1090,2440]],['eh',[530,1840,2480]],['ee',[270,2290,3010]],['oh',[570,840,2410]],['ooh',[300,870,2240]]],SEC={s:[60,84,1.18],a:[53,77,1.1],t:[48,72,1],b:[40,64,.92]};
const ch={held:{},bus:null,rev:null,chord:[]};
const form=()=>{const v=+$('#chVowel').value,i=Math.min(3,Math.floor(v)),f=v-i,sc=SEC[$('#chSec').value][2];return VW[i][1].map((x,k)=>(x+(VW[i+1][1][k]-x)*f)*sc);};
function bus(){if(ch.bus)return;A.init();const c=A.ctx;ch.bus=c.createGain();ch.bus.gain.value=.8;ch.dry=c.createGain();ch.wet=c.createGain();ch.rev=c.createConvolver();ch.rev.buffer=mkIR(c,3.2);ch.bus.connect(ch.dry);ch.bus.connect(ch.rev);ch.rev.connect(ch.wet);ch.dry.connect(A.master);ch.wet.connect(A.master);mix();}
function mix(){if(!ch.bus)return;const r=+$('#chRev').value/100,t=A.ctx.currentTime;ch.wet.gain.setTargetAtTime(r*1.2,t,.1);ch.dry.gain.setTargetAtTime(1-r*.5,t,.1);}
function on(m){bus();if(ch.held[m])off(m,true);const c=A.ctx,t=c.currentTime,n=+$('#chSize').value,F=form(),g=c.createGain(),att=+$('#chAtt').value;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5/Math.sqrt(n),t+att);
 const fs=F.map((f,k)=>{const b=c.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=[8,10,12][k];const fg=c.createGain();fg.gain.value=[1.6,1,.6][k];b.connect(fg);fg.connect(g);return b;});const pre=c.createGain();fs.forEach(b=>pre.connect(b));
 const os=[];for(let i=0;i<n;i++){const o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.value=mtof(m);o.detune.value=n>1?(i/(n-1)-.5)*22+(Math.random()-.5)*6:0;l.frequency.value=4.6+Math.random()*1.4;lg.gain.value=12;l.connect(lg);lg.connect(o.detune);o.connect(pre);o.start(t+Math.random()*.03);l.start(t);os.push(o,l);}
 g.connect(ch.bus);ch.held[m]={g,os,fs};}
function off(m,fast){const h=ch.held[m];if(!h)return;delete ch.held[m];const t=A.ctx.currentTime,r=fast?.05:Math.max(.3,+$('#chAtt').value);h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(h.g.gain.value,t);h.g.gain.setTargetAtTime(0,t,r/3);h.os.forEach(o=>o.stop(t+r*2+.1));}
function vowel(){const F=form(),t=A.ctx?A.ctx.currentTime:0;Object.values(ch.held).forEach(h=>h.fs.forEach((b,k)=>b.frequency.setTargetAtTime(F[k],t,.08)));const v=+$('#chVowel').value;$('#chVowelV').textContent=VW[Math.round(v)][0];}
const kb=makeKeyboard($('#chKb'),40,84,{onDown:on,onUp:m=>off(m)});
function range(){const[lo,hi]=SEC[$('#chSec').value];kb.highlight([],[]);for(let m=40;m<=84;m++)if(kb.keys[m])kb.keys[m].style.opacity=m>=lo&&m<=hi?1:.45;}
KBT.choir={on:m=>{kb.setDown(m,true);on(m);},off:m=>{kb.setDown(m,false);off(m);}};
const CH=[['C',[48,55,60,64,67]],['Am',[45,57,60,64,69]],['F',[41,53,60,65,69]],['G',[43,55,59,62,67]],['Em',[40,52,59,64,67]],['Dm',[50,57,62,65,69]],['E♭',[51,58,63,67,70]],['Fm',[41,53,60,65,68]]];
$('#chChords').innerHTML=CH.map(([n],i)=>`<button class="chip" data-i="${i}"><b>${n}</b></button>`).join('');
function rel(){ch.chord.forEach(m=>off(m));ch.chord=[];[...$('#chChords').children].forEach(x=>x.classList.remove('on'));}
$('#chChords').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;rel();ch.chord=CH[+b.dataset.i][1].slice();ch.chord.forEach(on);b.classList.add('on');});
$('#chRelease').onclick=rel;$('#chVowel').addEventListener('input',vowel);$('#chRev').addEventListener('input',mix);$('#chSec').onchange=range;
vowel();range();stoppers.push(()=>{rel();Object.keys(ch.held).forEach(m=>off(+m,true));});
hooks.choir={hide(){relKeys();rel();Object.keys(ch.held).forEach(m=>off(+m));},midi(m,v,o){if(o)on(m);else off(m);}};
});

