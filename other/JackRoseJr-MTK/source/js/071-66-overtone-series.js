// Produced by Jack Orville Rose Jr
/* ================= 66 OVERTONE SERIES ================= */
lazyTool('overtone',()=>{
$('#otRoot').innerHTML=[28,31,33,36,38,40,43,45,48].map(m=>`<option value="${m}"${m===36?' selected':''}>${noteName(m)} (${mtof(m).toFixed(1)} Hz)</option>`).join('');
const ot={sel:1,raf:0,t0:0,osc:[]};
const OT_NOTE={1:'Fundamental',2:'Octave',3:'Octave + 5th',4:'2 octaves',5:'2 octaves + major 3rd',6:'2 octaves + 5th',7:'Flat minor 7th (out of tune)',8:'3 octaves',9:'Major 9th',10:'Major 3rd',11:'Sharp 4th (between 4th and ♯4)',12:'5th',13:'Flat 6th (out of tune)',14:'Flat minor 7th',15:'Major 7th',16:'4 octaves'};
function otTone(f,t,dur,vel=.2){const c=A.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.03);g.gain.setValueAtTime(vel,t+dur-.08);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(A.master);o.start(t);o.stop(t+dur+.05);ot.osc.push(o);}
function otStop(){ot.osc.forEach(o=>{try{o.stop();}catch(e){}});ot.osc=[];}
function otRender(){const m=+$('#otRoot').value,f0=mtof(m);$('#otTab').innerHTML=Array.from({length:16},(_,i)=>{const n=i+1,f=f0*n,mf=69+12*Math.log2(f/440),r=Math.round(mf),c=Math.round((mf-r)*100);return`<button class="otr${ot.sel===n?' on':''}" data-h="${n}"><b>${n}</b><span class="mono">${f.toFixed(1)} Hz</span><span>${noteName(r)}${c?` <i class="${Math.abs(c)>=12?'off':''}">${c>0?'+':''}${c}¢</i>`:''}</span><small>${OT_NOTE[n]}</small></button>`;}).join('');}
$('#otTab').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;ot.sel=+b.dataset.h;otRender();A.init();otStop();otTone(mtof(+$('#otRoot').value)*ot.sel,A.ctx.currentTime,1.2,.22);});
$('#otSeries').onclick=()=>{A.init();otStop();const f0=mtof(+$('#otRoot').value),t=A.ctx.currentTime+.05;for(let n=1;n<=16;n++){otTone(f0*n,t+(n-1)*.35,.4,.2);setTimeout(()=>{ot.sel=n;otRender();},(n-1)*350+50);}};
$('#otChord').onclick=()=>{A.init();otStop();const f0=mtof(+$('#otRoot').value),t=A.ctx.currentTime+.05;for(let n=1;n<=6;n++)otTone(f0*n,t,2.6,.16/Math.sqrt(n));};
$('#otRich').onclick=()=>{A.init();otStop();const f0=mtof(+$('#otRoot').value),t=A.ctx.currentTime+.05;for(let n=1;n<=10;n++)otTone(f0*n,t+(n-1)*.45,5-(n-1)*.45,.2/n);};
const OT_IV=[['Octave',2,1,12],['Perfect 5th',3,2,7],['Perfect 4th',4,3,5],['Major 3rd',5,4,4],['Minor 3rd',6,5,3],['Major 6th',5,3,9]];
$('#otIv').innerHTML=OT_IV.map(([n,a,b,s],i)=>{const pure=1200*Math.log2(a/b),d=s*100-pure;return`<div class="otivr"><b>${n}</b><span class="mono">${a}:${b}</span><span class="muted">piano is ${Math.abs(d)<.5?'the same':`${Math.abs(d).toFixed(1)}¢ ${d>0?'wider':'narrower'}`}</span><button class="btn sm" data-iv="${i},p">▶ Pure</button><button class="btn sm" data-iv="${i},t">▶ Piano tuning</button></div>`;}).join('');
$('#otIv').addEventListener('click',e=>{const b=e.target.closest('[data-iv]');if(!b)return;const[i,k]=b.dataset.iv.split(','),[,a,bb,s]=OT_IV[+i],f=mtof(57),f2=k==='p'?f*a/bb:f*Math.pow(2,s/12);A.init();otStop();const t=A.ctx.currentTime+.05;otTone(f,t,3,.18);otTone(f2,t,3,.18);});
const otCan=$('#otCan'),otCx=otCan.getContext('2d');
function otDraw(ts){ot.raf=requestAnimationFrame(otDraw);const[w,h]=fitCanvas(otCan,otCx);otCx.fillStyle='#0b0b0b';otCx.fillRect(0,0,w,h);const n=ot.sel,ph=Math.sin(ts/1000*2*Math.PI*(1.2+n*.15)),x0=30,x1=w-30,amp=h*.36/Math.sqrt(n);
 otCx.fillStyle='#555';otCx.fillRect(x0-4,h*.2,4,h*.6);otCx.fillRect(x1,h*.2,4,h*.6);otCx.strokeStyle='#ffb000';otCx.lineWidth=3;otCx.beginPath();for(let x=x0;x<=x1;x+=2){const u=(x-x0)/(x1-x0),y=h/2+Math.sin(u*Math.PI*n)*amp*ph;x===x0?otCx.moveTo(x,y):otCx.lineTo(x,y);}otCx.stroke();
 otCx.strokeStyle='rgba(255,176,0,.25)';otCx.lineWidth=1;otCx.beginPath();for(let x=x0;x<=x1;x+=2){const u=(x-x0)/(x1-x0),y=h/2-Math.sin(u*Math.PI*n)*amp*ph;x===x0?otCx.moveTo(x,y):otCx.lineTo(x,y);}otCx.stroke();
 otCx.fillStyle='#3fd0c9';for(let k=1;k<n;k++)otCx.fillRect(x0+(x1-x0)*k/n-3,h/2-3,6,6);otCx.fillStyle='#9a9a9a';otCx.font='13px Archivo,sans-serif';otCx.fillText(`Harmonic ${n}: the string vibrates in ${n} section${n>1?'s':''}${n>1?` with ${n-1} still point${n>2?'s':''} (teal)`:''}`,x0,18);}
$('#otRoot').onchange=otRender;otRender();stoppers.push(otStop);
hooks.overtone={show(){cancelAnimationFrame(ot.raf);ot.raf=requestAnimationFrame(otDraw);},hide(){cancelAnimationFrame(ot.raf);otStop();}};
});

