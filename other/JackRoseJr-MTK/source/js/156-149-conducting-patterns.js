// Produced by Jack Orville Rose Jr
/* ================= 149 CONDUCTING PATTERNS ================= */
lazyTool('conduct',()=>{
const PT={2:{P:[[.5,.85],[.62,.45]],C:[[.72,.62],[.42,.12]],tip:'Down on 1, up on 2.'},3:{P:[[.5,.85],[.82,.62],[.6,.3]],C:[[.55,.58],[.86,.38],[.45,.06]],tip:'Down, out to the right, then up.'},4:{P:[[.5,.85],[.22,.62],[.8,.62],[.58,.3]],C:[[.42,.55],[.5,.86],[.86,.4],[.45,.06]],tip:'Down, in to the left, out to the right, then up.'},
 6:{P:[[.5,.88],[.32,.7],[.15,.62],[.7,.7],[.85,.62],[.58,.3]],C:[[.44,.66],[.24,.76],[.45,.95],[.78,.8],[.88,.42],[.45,.05]],tip:'Six small beats: down, left, left, right, right, up.'},'6in2':{P:[[.5,.85],[.62,.45]],C:[[.72,.62],[.42,.12]],tip:'Two big beats, each split into three: feel 1-2-3 4-5-6.',sub:3},5:{P:[[.5,.88],[.28,.68],[.18,.6],[.8,.65],[.58,.3]],C:[[.42,.64],[.24,.76],[.5,.92],[.86,.42],[.45,.05]],tip:'3 + 2: down, left, left, right, up.'}};
const cd={on:false,t0:0,raf:0,clk:null,trail:[]};const pat=()=>PT[$('#cdPat').value],nb=()=>pat().P.length,beat=()=>60/(+$('#cdBpm').value||72)*(pat().sub||1);
const qb=(a,c,b,u)=>[(1-u)*(1-u)*a[0]+2*(1-u)*u*c[0]+u*u*b[0],(1-u)*(1-u)*a[1]+2*(1-u)*u*c[1]+u*u*b[1]];
function posAt(x){const p=pat(),n=nb(),i=Math.floor(x)%n,f=x-Math.floor(x);let u=f;if($('#cdStyle').value==='marc')u=f<.35?(f/.35)**.5*.7:.7+(f-.35)/.65*.3;else u=.5-.5*Math.cos(Math.PI*f);u=Math.max(0,Math.min(1,u));return qb(p.P[i],p.C[i],p.P[(i+1)%n],u);}
function draw(){const cv=$('#cdCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx),p=pat(),n=nb(),S=v=>[w/2+(v[0]-.5)*Math.min(w,h*1.3),v[1]*h];cx.fillStyle='#0b0b0b';cx.fillRect(0,0,w,h);cx.strokeStyle='#2c2c2c';cx.lineWidth=3;cx.beginPath();for(let k=0;k<=n*40;k++){const q=S(posAt(k/40));k?cx.lineTo(...q):cx.moveTo(...q);}cx.stroke();
 p.P.forEach((v,i)=>{const[x,y]=S(v);cx.fillStyle='#333';cx.fillRect(x-14,y-14,28,28);cx.fillStyle='#ddd';cx.font='bold 15px Archivo,sans-serif';cx.textAlign='center';cx.fillText(p.sub?String(i*3+1):String(i+1),x,y+5);});
 if(cd.on){const x=(A.ctx.currentTime-cd.t0)/beat();if(x>=0){const q=S(posAt(x));cd.trail.push(q);if(cd.trail.length>18)cd.trail.shift();cd.trail.forEach((t,i)=>{cx.fillStyle=`rgba(255,176,0,${i/18*.5})`;cx.fillRect(t[0]-5,t[1]-5,10,10);});cx.fillStyle='#ffb000';cx.fillRect(q[0]-11,q[1]-11,22,22);}}cx.textAlign='left';$('#cdTip').textContent=p.tip;}
function loop(){cd.raf=requestAnimationFrame(loop);draw();}
function stop(){cd.on=false;cancelAnimationFrame(cd.raf);if(cd.clk)cd.clk.stop();cd.trail=[];$('#cdPlay').textContent='▶ Start';$('#cdPlay').classList.remove('on');draw();}
$('#cdPlay').onclick=()=>{if(cd.on){stop();return;}A.init();cd.on=true;$('#cdPlay').textContent='■ Stop';$('#cdPlay').classList.add('on');const sub=pat().sub||1;
 cd.clk=new Clock(()=>beat()/sub,(s,t)=>{if(s===0)cd.t0=t;const n=nb()*sub,c=s%n,isB=c%sub===0;if($('#cdClick').checked)toneHit(t,c===0?1900:isB?1400:1100,c===0?1900:isB?1400:1100,.03,c===0?.32:isB?.2:.08,'square');if($('#cdMusic').checked&&c===0){const bar=Math.floor(s/n)%4,ch=[[48,60,64,67],[41,57,60,65],[43,55,59,62],[48,60,64,67]][bar];ch.forEach((m,i)=>voice(m,{inst:i?'pad':'bass',when:t,dur:beat()*nb()*.95,vel:i?.18:.6}));}});cd.clk.start();loop();};
['#cdPat','#cdStyle'].forEach(id=>$(id).addEventListener('change',()=>{const was=cd.on;stop();if(was)$('#cdPlay').click();}));
stoppers.push(stop);
hooks.conduct={show:draw,hide:stop,toggle:()=>$('#cdPlay').click()};
});

