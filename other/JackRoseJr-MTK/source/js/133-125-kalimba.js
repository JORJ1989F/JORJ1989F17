// Produced by Jack Orville Rose Jr
/* ================= 125 KALIMBA ================= */
lazyTool('kalimba',()=>{
const ka={timers:[]};const ORDER=[15,13,11,9,7,5,3,1,0,2,4,6,8,10,12,14,16];
const tineM=d=>60+(+$('#kaTune').value)+MAJOR[d%7]+12*Math.floor(d/7)-(+$('#kaTune').value>5?12:0);
function draw(hl){const W=680,n=17,tw=30,gap=(W-40-n*tw)/(n-1);let s=`<rect x="10" y="10" width="660" height="280" fill="#7a5532" stroke="#3a2614" stroke-width="3"/><rect x="20" y="70" width="640" height="14" fill="#c9c9c9"/><circle cx="340" cy="230" r="34" fill="#3a2614"/>`;
 ORDER.forEach((d,pos)=>{const x=20+pos*(tw+gap),len=200-Math.abs(pos-8)*9,m=tineM(d),on=hl===d,lab=$('#kaLab').value==='num'?String(d%7+1)+"'".repeat(Math.floor(d/7)):$('#kaLab').value==='name'?SHARPN[mod12(m)]:'';s+=`<rect x="${x}" y="${30}" width="${tw}" height="${len}" fill="${on?'#ffb000':'#e3e3e3'}" stroke="#777" data-d="${d}" class="katine"/><text x="${x+tw/2}" y="${30+len-12}" text-anchor="middle" font-size="12" font-weight="700" fill="#333" pointer-events="none">${lab}</text>`;});
 $('#kaSvg').innerHTML=s;}
function tone(m,t){const c=A.ctx,f=mtof(m),g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.003);g.gain.exponentialRampToValueAtTime(.001,t+2.4);g.connect(A.route||A.master);const o=c.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+2.5);
 const o2=c.createOscillator(),g2=c.createGain();o2.frequency.value=f*5.4;g2.gain.setValueAtTime(.25,t);g2.gain.exponentialRampToValueAtTime(.001,t+.12);o2.connect(g2);g2.connect(g);o2.start(t);o2.stop(t+.15);const s=c.createBufferSource();s.buffer=A.noise;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=4000;const ng=c.createGain();ng.gain.setValueAtTime(.06,t);ng.gain.exponentialRampToValueAtTime(.001,t+.02);s.connect(hp);hp.connect(ng);ng.connect(g);s.start(t,Math.random()*.5);s.stop(t+.03);}
function pluck(d,t){A.init();tone(tineM(d),t??A.ctx.currentTime);}
$('#kaSvg').addEventListener('pointerdown',e=>{const r=e.target.closest('[data-d]');if(!r)return;const d=+r.dataset.d;pluck(d);draw(d);$('#kaNow').textContent=`${noteName(tineM(d))} · tine ${d%7+1}${"'".repeat(Math.floor(d/7))}`;setTimeout(()=>draw(),180);});
const near=m=>{let best=0,bd=99;for(let d=0;d<17;d++){const x=Math.abs(tineM(d)-m);if(x<bd){bd=x;best=d;}}return best;};
KBT.kalimba={on:m=>{const d=near(m);pluck(d);draw(d);setTimeout(()=>draw(),180);},off:()=>{}};
function stop(){ka.timers.forEach(clearTimeout);ka.timers=[];draw();}
$('#kaSong').insertAdjacentHTML('beforeend',TUNE_NEW.concat(['green','row']).map(k=>`<option value="${k}">${TUNE_NM[k]}</option>`).join(''));
$('#kaSong').onchange=()=>{const v=$('#kaSong').value;if(!v)return;stop();A.init();const mel=parseMel(TUNES[v]),st=60/120/2,t0=A.ctx.currentTime+.1,k=+$('#kaTune').value;let t=t0;mel.forEach(n=>{if(n.m!=null){const d=near(n.m+k-(k>5?12:0)),tt=t;tone(tineM(d),tt);ka.timers.push(setTimeout(()=>{draw(d);$('#kaNow').textContent=`${noteName(tineM(d))} · tine ${d%7+1}${"'".repeat(Math.floor(d/7))} (${d<1?'centre':ORDER.indexOf(d)<8?'left side':'right side'})`;},(tt-A.ctx.currentTime)*1000));}t+=n.d*st;});ka.timers.push(setTimeout(()=>{draw();$('#kaSong').value='';},(t-A.ctx.currentTime)*1000+300));};
$('#kaStop').onclick=stop;['#kaTune','#kaLab'].forEach(id=>$(id).addEventListener('change',()=>draw()));
draw();stoppers.push(stop);
hooks.kalimba={hide:stop};
});

