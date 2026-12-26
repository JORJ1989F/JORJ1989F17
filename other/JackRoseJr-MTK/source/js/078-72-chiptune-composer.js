// Produced by Jack Orville Rose Jr
/* ================= 72 CHIPTUNE COMPOSER ================= */
lazyTool('chip',()=>{
const TK_N=32,TK_CH=['Pulse 1','Pulse 2','Triangle','Noise'];
const tk={rows:store.get('chip',null),sel:[0,0],held:[null,null,null,null],waves:{}};
const tkEmpty=()=>Array.from({length:TK_N},()=>[null,null,null,null]);
const TK_DEMO=()=>{const r=tkEmpty(),mel=[76,null,79,null,84,null,79,null,81,null,77,null,74,null,'off',null,76,null,79,null,84,null,86,null,88,null,84,null,79,null,'off',null],har=[64,null,null,null,67,null,null,null,65,null,null,null,62,null,null,null,64,null,null,null,67,null,null,null,72,null,null,null,67,null,null,null],bs=[48,null,48,null,55,null,48,null,53,null,53,null,50,null,55,null,48,null,48,null,55,null,48,null,53,null,55,null,48,null,null,null];
 for(let i=0;i<TK_N;i++){r[i][0]=mel[i];r[i][1]=har[i];r[i][2]=bs[i];r[i][3]=i%8===0?36:i%8===4?60:i%2===0?84:null;}return r;};
if(!Array.isArray(tk.rows)||tk.rows.length!==TK_N)tk.rows=TK_DEMO();
const tkSave=()=>store.set('chip',tk.rows);
const tkNm=(v,c)=>v==null?'···':v==='off'?'===':c===3?(v<50?'KIK':v<72?'SNR':'HAT'):SHARPN[mod12(v)].replace('♯','#').padEnd(2,'-')+(Math.floor(v/12)-1);
function tkRender(){let h=`<div></div>${TK_CH.map(c=>`<div class="tkh">${c}</div>`).join('')}`;tk.rows.forEach((r,i)=>{h+=`<div class="tkn mono${i%8===0?' bar':''}">${String(i).padStart(2,'0')}</div>`+r.map((v,c)=>`<div class="tkc mono${tk.sel[0]===i&&tk.sel[1]===c?' sel':''}${v!=null?' on':''}${i%4===0?' b':''}" data-r="${i}" data-c="${c}">${tkNm(v,c)}</div>`).join('');});$('#tkGrid').innerHTML=h;tk.ph=-1;}
function tkWave(d){if(tk.waves[d])return tk.waves[d];const n=64,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*d);return tk.waves[d]=A.ctx.createPeriodicWave(re,im);}
function tkStopCh(c,t){const h=tk.held[c];if(!h)return;h.g.gain.setValueAtTime(h.g.gain.value,t);h.g.gain.linearRampToValueAtTime(0,t+.01);try{h.s.stop(t+.02);}catch(e){}tk.held[c]=null;}
function tkNote(c,v,t,dur){const ctx=A.ctx;tkStopCh(c,t);if(v==null||v==='off')return;const g=ctx.createGain();let s;
 if(c===3){s=ctx.createBufferSource();s.buffer=A.noise;const f=ctx.createBiquadFilter();f.type=v<50?'lowpass':v<72?'bandpass':'highpass';f.frequency.value=v<50?300:v<72?1800:7000;s.connect(f);f.connect(g);g.gain.setValueAtTime(v<50?.5:v<72?.32:.14,t);g.gain.exponentialRampToValueAtTime(.001,t+(v<50?.18:v<72?.14:.05));s.start(t);s.stop(t+.25);g.connect(A.master);return;}
 s=ctx.createOscillator();if(c===2)s.type='triangle';else s.setPeriodicWave(tkWave(+$('#tkDuty').value));s.frequency.value=mtof(v);s.connect(g);g.connect(A.master);const lv=c===2?.32:.11;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lv,t+.004);if(dur!=null){g.gain.setValueAtTime(lv,t+dur-.01);g.gain.linearRampToValueAtTime(0,t+dur);s.start(t);s.stop(t+dur+.02);return;}s.start(t);tk.held[c]={s,g};}
const tkStep=()=>60/Math.max(60,Math.min(240,+$('#tkBpm').value||140))/4;
const tkClock=new Clock(()=>tkStep(),(s,t)=>{const r=tk.rows[s%TK_N];r.forEach((v,c)=>{if(v!=null)tkNote(c,v,t);});});
tkClock.onVisual=s=>{const i=s%TK_N;if(tk.ph>=0)document.querySelectorAll(`#tkGrid [data-r="${tk.ph}"]`).forEach(x=>x.classList.remove('ph'));document.querySelectorAll(`#tkGrid [data-r="${i}"]`).forEach(x=>x.classList.add('ph'));tk.ph=i;};
tkClock.onStop=()=>{for(let c=0;c<4;c++)tkStopCh(c,A.ctx.currentTime);document.querySelectorAll('#tkGrid .ph').forEach(x=>x.classList.remove('ph'));};
const tkToggle=bindPlay(tkClock,$('#tkPlay'),'▶ Play');
function tkSet(v){const[r,c]=tk.sel;tk.rows[r][c]=v;tkSave();if(v!=null&&v!=='off'){A.init();tkNote(c,v,A.ctx.currentTime,.25);}tk.sel=[Math.min(TK_N-1,r+1),c];tkRender();}
$('#tkGrid').addEventListener('pointerdown',e=>{const x=e.target.closest('[data-r]');if(!x)return;tk.sel=[+x.dataset.r,+x.dataset.c];tkRender();});
document.addEventListener('keydown',e=>{if(current!=='chip'||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toLowerCase();
 if(k===' '){e.preventDefault();e.stopImmediatePropagation();tkToggle();return;}
 if(k.startsWith('arrow')){e.preventDefault();e.stopImmediatePropagation();const[r,c]=tk.sel;tk.sel=k==='arrowup'?[Math.max(0,r-1),c]:k==='arrowdown'?[Math.min(TK_N-1,r+1),c]:k==='arrowleft'?[r,Math.max(0,c-1)]:[r,Math.min(3,c+1)];tkRender();return;}
 if(k==='backspace'||k==='delete'){e.preventDefault();e.stopImmediatePropagation();tkSet(null);return;}if(k==='-'||k==='='){e.preventDefault();e.stopImmediatePropagation();tkSet('off');return;}
 if(e.repeat)return;if(KEYMAP[k]!=null){e.preventDefault();e.stopImmediatePropagation();const c=tk.sel[1];const v=c===3?[36,60,84][Math.min(2,Math.floor(KEYMAP[k]/5))]:12*(+$('#tkOct').value+1)+KEYMAP[k]-(c===2?12:0);tkSet(v);}},true);
$('#tkOff').onclick=()=>tkSet('off');$('#tkDemo').onclick=()=>{tk.rows=TK_DEMO();tkSave();tkRender();};
let tkArm=false;$('#tkClear').onclick=()=>{if(!tkArm){tkArm=true;$('#tkClear').textContent='Click again to clear';setTimeout(()=>{tkArm=false;$('#tkClear').textContent='Clear';},3000);return;}tkArm=false;$('#tkClear').textContent='Clear';tk.rows=tkEmpty();tkSave();tkRender();};
tkRender();
hooks.chip={toggle:tkToggle,hide(){tkClock.stop();}};
});

