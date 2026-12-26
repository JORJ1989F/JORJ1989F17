// Produced by Jack Orville Rose Jr
/* ================= 124 HANDPAN & STEEL DRUM ================= */
lazyTool('handpan',()=>{
const HS={'D Kurd':[50,57,58,60,62,64,65,67,69],'C Major':[48,55,60,62,64,65,67,69,71],'Celtic minor':[50,57,60,62,64,65,67,69,72],'Hijaz':[50,57,58,61,62,64,65,67,69],'Pygmy':[53,60,61,63,67,68,72,73,75],'Integral':[50,57,58,60,62,64,65,69,70]};
const SS={'C major (tenor pan)':[60,62,64,65,67,69,71,72,74,76,77,79,81,83,84],'Chromatic (tenor pan)':[60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76],'F major':[60,62,64,65,67,69,70,72,74,76,77,79]};
const hp={timers:[],auto:false};
function scales(){const S=$('#hpInst').value==='hand'?HS:SS;$('#hpScale').innerHTML=Object.keys(S).map(k=>`<option>${k}</option>`).join('');}
const notes=()=>($('#hpInst').value==='hand'?HS:SS)[$('#hpScale').value]||HS['D Kurd'];
function draw(hl){const hand=$('#hpInst').value==='hand',N=notes();let s=`<circle cx="200" cy="200" r="190" fill="${hand?'#2b2f33':'#7d7d7d'}" stroke="#111" stroke-width="4"/>`;
 if(hand){s+=`<circle cx="200" cy="200" r="52" fill="#3c4146" stroke="#555" stroke-width="2" data-n="0" class="hpf${hl===0?' on':''}"/><text x="200" y="206" text-anchor="middle" font-size="16" fill="#ddd" pointer-events="none">${noteName(N[0])}</text>`;N.slice(1).forEach((m,i)=>{const a=Math.PI/2+i*(Math.PI*2/8)*(i%2?1:-1)*.5+(i%2?0:0),k=i,ang=Math.PI/2+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/4.2,x=200+Math.cos(ang)*128,y=200+Math.sin(ang)*128;s+=`<ellipse cx="${x}" cy="${y}" rx="38" ry="30" transform="rotate(${ang*180/Math.PI} ${x} ${y})" fill="#3c4146" stroke="#555" stroke-width="2" data-n="${i+1}" class="hpf${hl===i+1?' on':''}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" fill="#ddd" pointer-events="none">${noteName(m)}</text>`;});}
 else{const outer=N.slice(0,Math.ceil(N.length*.6)),inner=N.slice(outer.length);[[outer,145,32],[inner,70,26]].forEach(([ring,R,r],ri)=>ring.forEach((m,i)=>{const idx=ri?outer.length+i:i,ang=-Math.PI/2+i/ring.length*Math.PI*2,x=200+Math.cos(ang)*R,y=200+Math.sin(ang)*R;s+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" transform="rotate(${ang*180/Math.PI+90} ${x} ${y})" fill="#a7a7a7" stroke="#555" stroke-width="2" data-n="${idx}" class="hpf steel${hl===idx?' on':''}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" fill="#222" pointer-events="none">${noteName(m)}</text>`;}));}
 $('#hpSvg').innerHTML=s;}
function tone(m,t,vel=.6){const c=A.ctx,hand=$('#hpInst').value==='hand',f=mtof(m),g=c.createGain(),dec=hand?3.2:1.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3*vel,t+(hand?.012:.003));g.gain.exponentialRampToValueAtTime(.001,t+dec);g.connect(A.route||A.master);
 (hand?[[1,1,0],[2,.35,3],[3,.15,-4],[1,.25,2.5]]:[[1,1,0],[2,.5,0],[3,.35,0],[4.1,.15,0]]).forEach(([r,a,det])=>{const o=c.createOscillator(),og=c.createGain();o.frequency.value=f*r;o.detune.value=det;og.gain.setValueAtTime(a,t);og.gain.exponentialRampToValueAtTime(.001,t+dec/(r>1?r*.8:1));o.connect(og);og.connect(g);o.start(t);o.stop(t+dec+.05);});}
function hit(i,t){const N=notes();if(N[i]==null)return;A.init();tone(N[i],t??A.ctx.currentTime);}
$('#hpSvg').addEventListener('pointerdown',e=>{const f=e.target.closest('[data-n]');if(!f)return;const i=+f.dataset.n;hit(i);draw(i);setTimeout(()=>draw(),150);});
document.addEventListener('keydown',e=>{if(current!=='handpan'||e.repeat||e.ctrlKey||e.metaKey)return;const tag=(document.activeElement||{}).tagName;if(['INPUT','SELECT','TEXTAREA'].includes(tag))return;const d=+e.key;if(!(d>=1&&d<=9))return;e.preventDefault();e.stopImmediatePropagation();hit(d-1);draw(d-1);setTimeout(()=>draw(),150);},true);
function stopAuto(){hp.auto=false;hp.timers.forEach(clearTimeout);hp.timers=[];$('#hpAuto').textContent='▶ Play a groove';$('#hpAuto').classList.remove('on');draw();}
function loop(){if(!hp.auto)return;A.init();const N=notes(),b=60/(+$('#hpBpm').value||96)/2,t0=A.ctx.currentTime+.05,steps=16;let last=1+Math.floor(Math.random()*(N.length-1));
 for(let s=0;s<steps;s++){const t=t0+s*b;let i=null;if(s%8===0)i=0;else if(Math.random()<(s%2?.35:.7)){last=Math.max(1,Math.min(N.length-1,last+[-2,-1,1,2,0][Math.floor(Math.random()*5)]));i=last;}if(i!=null){tone(N[i],t,s%4===0?.8:.5);const ii=i;hp.timers.push(setTimeout(()=>{draw(ii);},(t-A.ctx.currentTime)*1000));}}hp.timers.push(setTimeout(loop,(t0+steps*b-A.ctx.currentTime)*1000-40));}
$('#hpAuto').onclick=()=>{if(hp.auto){stopAuto();return;}hp.auto=true;$('#hpAuto').textContent='■ Stop';$('#hpAuto').classList.add('on');loop();};
$('#hpInst').onchange=()=>{scales();draw();};$('#hpScale').onchange=()=>draw();
scales();draw();stoppers.push(stopAuto);
hooks.handpan={hide:stopAuto,toggle:()=>$('#hpAuto').click()};
});

