// Produced by Jack Orville Rose Jr
/* ================= 118 PICTURE TO MUSIC ================= */
lazyTool('pic2mus',()=>{
const C=48,R=24,pt={g:new Float32Array(C*R),col:-1,timer:0,spec:null,on:false};const cv=$('#ptCan'),cx=cv.getContext('2d');
const SC={penta:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],chrom:[...Array(12).keys()]};
const rowM=r=>{const s=SC[$('#ptScale').value],k=R-1-r;return 48+s[k%s.length]+12*Math.floor(k/s.length);};
function fromCanvas(src){const t=document.createElement('canvas');t.width=C;t.height=R;const tc=t.getContext('2d');tc.drawImage(src,0,0,C,R);const d=tc.getImageData(0,0,C,R).data;for(let i=0;i<C*R;i++)pt.g[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;draw();}
function builtIn(k){const t=document.createElement('canvas');t.width=480;t.height=240;const c=t.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,480,240);
 if(k==='sunset'){const g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#111');g.addColorStop(.6,'#664');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,480,240);c.fillStyle='#fff';c.beginPath();c.arc(240,150,50,0,Math.PI*2);c.fill();c.fillStyle='#000';c.fillRect(0,170,480,70);}
 else if(k==='mountains'){c.fillStyle='#ccc';c.beginPath();c.moveTo(0,240);[[60,120],[120,170],[200,60],[280,150],[340,90],[420,160],[480,110],[480,240]].forEach(([x,y])=>c.lineTo(x,y));c.fill();c.fillStyle='#000';c.beginPath();c.moveTo(0,240);[[60,140],[120,190],[200,80],[280,170],[340,110],[420,180],[480,130],[480,240]].forEach(([x,y])=>c.lineTo(x,y));c.fill();}
 else if(k==='stars'){for(let i=0;i<70;i++){c.fillStyle=`rgba(255,255,255,${.4+Math.random()*.6})`;c.fillRect(Math.random()*480,Math.random()*240,6+Math.random()*6,6+Math.random()*6);}}
 else if(k==='waves'){c.strokeStyle='#fff';c.lineWidth=12;for(let j=0;j<3;j++){c.beginPath();for(let x=0;x<=480;x+=4){const y=60+j*60+Math.sin(x/40+j)*30;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}}
 fromCanvas(t);}
function draw(){const[w,h]=fitCanvas(cv,cx),cw=w/C,rh=h/R,thr=+$('#ptThr').value/100,inv=$('#ptInv').checked;for(let x=0;x<C;x++)for(let y=0;y<R;y++){let v=pt.g[y*C+x];if(inv)v=1-v;const hot=v>=thr;cx.fillStyle=`rgb(${Math.round(v*255)},${Math.round(v*(hot?200:255))},${Math.round(v*(hot?60:255))})`;cx.fillRect(x*cw,y*rh,cw+.5,rh+.5);}
 if(pt.col>=0){cx.fillStyle='rgba(63,208,201,.5)';cx.fillRect(pt.col*cw,0,cw,h);}}
let paint=false;const brush=e=>{const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*C),y=Math.floor((e.clientY-r.top)/r.height*R);if(x<0||y<0||x>=C||y>=R)return;const v=+$('#ptBrush').value;for(let dx=-1;dx<=1;dx++)for(let dy=0;dy<=0;dy++){const xx=x+dx;if(xx>=0&&xx<C)pt.g[y*C+xx]=dx?Math.max(pt.g[y*C+xx]*(v?1:0),v*.6):v;}draw();};
cv.addEventListener('pointerdown',e=>{paint=true;cv.setPointerCapture(e.pointerId);brush(e);});cv.addEventListener('pointermove',e=>{if(paint)brush(e);});cv.addEventListener('pointerup',()=>paint=false);
$('#ptFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const img=new Image();img.onload=()=>{fromCanvas(img);URL.revokeObjectURL(img.src);};img.onerror=()=>toast('That image couldn’t be opened');img.src=URL.createObjectURL(f);};
$('#ptPre').onchange=()=>{if($('#ptPre').value==='blank'){pt.g.fill(0);draw();}else builtIn($('#ptPre').value);};
function stop(){pt.on=false;clearTimeout(pt.timer);pt.col=-1;if(pt.spec){const t=A.ctx.currentTime;pt.spec.g.gain.setTargetAtTime(0,t,.1);const s=pt.spec;setTimeout(()=>s.os.forEach(o=>{try{o.stop();}catch(e){}}),600);pt.spec=null;}$('#ptPlay').textContent='▶ Play';$('#ptPlay').classList.remove('on');draw();}
function step(){if(!pt.on)return;const thr=+$('#ptThr').value/100,inv=$('#ptInv').checked,dt=1/+$('#ptSpeed').value,t=A.ctx.currentTime+.02;pt.col=(pt.col+1)%C;const vals=[];for(let r=0;r<R;r++){let v=pt.g[r*C+pt.col];if(inv)v=1-v;vals.push(v);}
 if($('#ptMode').value==='spec'){if(!pt.spec){const g=A.ctx.createGain();g.gain.value=.5;g.connect(A.master);pt.spec={g,os:[],gs:[]};for(let r=0;r<R;r++){const o=A.ctx.createOscillator(),og=A.ctx.createGain();o.type='sine';o.frequency.value=mtof(rowM(r)+12);og.gain.value=0;o.connect(og);og.connect(g);o.start();pt.spec.os.push(o);pt.spec.gs.push(og);}}vals.forEach((v,r)=>{pt.spec.gs[r].gain.setTargetAtTime(v>=thr?(v-thr)/(1-thr+.001)*.08:0,t,dt/3);pt.spec.os[r].frequency.setValueAtTime(mtof(rowM(r)+12),t);});}
 else{if(pt.spec){stop();pt.on=true;$('#ptPlay').textContent='■ Stop';$('#ptPlay').classList.add('on');}const hits=vals.map((v,r)=>[v,r]).filter(([v])=>v>=thr).sort((a,b)=>b[0]-a[0]).slice(0,5);const inst=$('#ptInst').value||'piano';hits.forEach(([v,r])=>{const prev=pt.col>0?pt.g[r*C+pt.col-1]:0;if(pt.col>0&&(inv?1-prev:prev)>=thr&&Math.random()<.6)return;voice(rowM(r),{inst,when:t,dur:dt*1.6,vel:.2+.5*v});});}
 draw();pt.timer=setTimeout(step,dt*1000);}
$('#ptPlay').onclick=()=>{if(pt.on){stop();return;}A.init();pt.on=true;pt.col=-1;$('#ptPlay').textContent='■ Stop';$('#ptPlay').classList.add('on');step();};
['#ptThr','#ptInv'].forEach(id=>$(id).addEventListener('input',draw));$('#ptMode').onchange=()=>{if(pt.on&&$('#ptMode').value==='notes'&&pt.spec){const t=A.ctx.currentTime;pt.spec.gs.forEach(g=>g.gain.setTargetAtTime(0,t,.05));const s=pt.spec;setTimeout(()=>s.os.forEach(o=>{try{o.stop();}catch(e){}}),300);pt.spec=null;}};
builtIn('sunset');stoppers.push(stop);
hooks.pic2mus={show:draw,hide:stop,toggle:()=>$('#ptPlay').click()};
});

