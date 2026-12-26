// Produced by Jack Orville Rose Jr
/* ================= 29 POLYRHYTHMS ================= */
lazyTool('poly',()=>{
const po={t0:0,raf:0,exp:{a:[],b:[]},st:null};
function poStReset(){po.exp={a:[],b:[]};po.st={a:{hit:0,miss:0,ext:0,err:0},b:{hit:0,miss:0,ext:0,err:0}};$('#poScore').textContent='Tap along…';}
function poStShow(){const f=x=>{const n=x.hit+x.miss+x.ext;return n?Math.round(100*x.hit/n)+'%':'–';},S=po.st,h=S.a.hit+S.b.hit;$('#poScore').textContent=`Amber ${f(S.a)} · Teal ${f(S.b)}${h?` · ${Math.round((S.a.err+S.b.err)/h*1000)} ms off on average`:''}`;}
function poExpire(){if(!po.st)return;const now=A.ctx.currentTime;['a','b'].forEach(k=>{po.exp[k]=po.exp[k].filter(x=>{if(!x.done&&now-x.t>.15){po.st[k].miss++;return false;}return now-x.t<=.15;});});}
function poTap(k){A.init();const t=A.ctx.currentTime;if(k==='a')toneHit(t,1500,1420,.05,.2,'triangle');else toneHit(t,520,470,.08,.3,'sine');if(!poClock.running||!po.st)return;poExpire();let best=null,bd=.09;po.exp[k].forEach(x=>{const d=Math.abs(x.t-t);if(!x.done&&d<bd){bd=d;best=x;}});if(best){best.done=true;po.st[k].hit++;po.st[k].err+=bd;}else po.st[k].ext++;poStShow();}
const gcdN=(a,b)=>b?gcdN(b,a%b):a;
const poAB=()=>[Math.max(2,Math.min(9,Math.round(+$('#poA').value)||3)),Math.max(2,Math.min(9,Math.round(+$('#poB').value)||2))];
function poCycle(){const[,B]=poAB();return B*60/Math.max(20,Math.min(200,+$('#poBpm').value||70));}
function poRender(){const[A_,B]=poAB(),L=A_*B/gcdN(A_,B);const pt=(r,i,n)=>{const a=-Math.PI/2+i/n*2*Math.PI;return[150+r*Math.cos(a),150+r*Math.sin(a)];};
 let s=`<circle cx="150" cy="150" r="128" fill="none" stroke="#2a2a2a" stroke-width="2"/><circle cx="150" cy="150" r="86" fill="none" stroke="#2a2a2a" stroke-width="2"/>`;
 const poly=(r,n,c)=>`<polygon points="${Array.from({length:n},(_,i)=>pt(r,i,n).map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width="2"/>`;
 s+=poly(128,A_,'#ffb000')+poly(86,B,'#3fd0c9');
 for(let i=0;i<A_;i++){const[x,y]=pt(128,i,A_);s+=`<rect id="poDa${i}" x="${x-11}" y="${y-11}" width="22" height="22" fill="#5a4610"/>`;}
 for(let i=0;i<B;i++){const[x,y]=pt(86,i,B);s+=`<rect id="poDb${i}" x="${x-11}" y="${y-11}" width="22" height="22" fill="#17504c"/>`;}
 s+=`<line id="poHand" x1="150" y1="150" x2="150" y2="14" stroke="#fff" stroke-width="2"/><text x="150" y="157" text-anchor="middle" font-size="20" font-weight="800" fill="#ececec" font-family="Archivo,sans-serif">${A_} : ${B}</text>`;
 $('#poSvg').innerHTML=s;
 const cells=(n)=>Array.from({length:L},(_,i)=>`<div class="${i%(L/n)===0?(n===A_?'a':'b'):''}">${i+1}</div>`).join('');
 $('#poGA').style.gridTemplateColumns=$('#poGB').style.gridTemplateColumns=`repeat(${L},minmax(0,1fr))`;$('#poGA').innerHTML=cells(A_);$('#poGB').innerHTML=cells(B);
 if(A_===B)$('#poGB').innerHTML=Array.from({length:L},(_,i)=>`<div class="${i%(L/B)===0?'b':''}">${i+1}</div>`).join('');
 $('#poTip').textContent=gcdN(A_,B)>1?`${A_} and ${B} share a factor, so this is really ${A_/gcdN(A_,B)} against ${B/gcdN(A_,B)} repeated.`:`Count 1 to ${L} evenly. Clap amber on ${Array.from({length:A_},(_,i)=>i*L/A_+1).join(', ')} and tap teal on ${Array.from({length:B},(_,i)=>i*L/B+1).join(', ')}. They only meet on 1.`;}
const poClock=new Clock(()=>{const[A_,B]=poAB();return poCycle()/(A_*B/gcdN(A_,B));},(s,t)=>{const[A_,B]=poAB(),L=A_*B/gcdN(A_,B),i=s%L;if(i===0)po.t0=t;
 if(i===0&&s>0){const rp=+$('#poRamp').value;if(rp){const nb=Math.min(200,(+$('#poBpm').value||70)+rp);$('#poBpm').value=nb;}}
 if(po.st){if(i%(L/A_)===0)po.exp.a.push({t});if(i%(L/B)===0)po.exp.b.push({t});}
 if(i%(L/A_)===0&&$('#poMA').checked)toneHit(t,1500,1420,.07,i===0?.45:.32,'triangle');
 if(i%(L/B)===0&&$('#poMB').checked){toneHit(t,520,470,.12,i===0?.6:.45,'sine');noiseHit(t,{type:'bandpass',freq:900,q:2,vol:.15,dec:.03});}
 if($('#poGrid').checked)toneHit(t,3200,3200,.015,.06,'square');});
poClock.onVisual=s=>{const[A_,B]=poAB(),L=A_*B/gcdN(A_,B),i=s%L;[...$('#poGA').children].forEach((c,k)=>c.classList.toggle('now',k===i));[...$('#poGB').children].forEach((c,k)=>c.classList.toggle('now',k===i));
 const fl=(id,on,c0,c1)=>{const e=$(id);if(e){e.setAttribute('fill',on?c1:c0);}};
 for(let k=0;k<A_;k++)fl('#poDa'+k,i===k*L/A_,'#5a4610','#ffb000');for(let k=0;k<B;k++)fl('#poDb'+k,i===k*L/B,'#17504c','#3fd0c9');};
poClock.onStop=()=>{poRender();if(po.st&&(po.st.a.hit+po.st.b.hit)){poExpire();poStShow();}};
{const o=poClock.start.bind(poClock);poClock.start=()=>{poStReset();o();};}
$('#poTapA').addEventListener('pointerdown',e=>{e.preventDefault();poTap('a');});$('#poTapB').addEventListener('pointerdown',e=>{e.preventDefault();poTap('b');});
document.addEventListener('keydown',e=>{if(current!=='poly'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(tag==='INPUT'||tag==='SELECT')return;const k=e.key.toLowerCase();if(k==='f'||k==='j'){e.preventDefault();poTap(k==='f'?'a':'b');}});
const poToggle=bindPlay(poClock,$('#poPlay'),'▶ Play');
function poHand(){po.raf=requestAnimationFrame(poHand);if(!poClock.running)return;const ph=(((A.ctx.currentTime-po.t0)/poCycle())%1+1)%1,a=-Math.PI/2+ph*2*Math.PI,h=$('#poHand');if(h){h.setAttribute('x2',(150+136*Math.cos(a)).toFixed(1));h.setAttribute('y2',(150+136*Math.sin(a)).toFixed(1));}}
$('#poPre').onchange=e=>{if(!e.target.value)return;const[a,b]=e.target.value.split(',');$('#poA').value=a;$('#poB').value=b;poRender();poClock.restart();};
['#poA','#poB'].forEach(id=>$(id).addEventListener('change',()=>{$('#poPre').value='';poRender();poClock.restart();}));
poRender();
hooks.poly={midi(m,v,on){if(on)poTap(m<60?'a':'b');},toggle:poToggle,show(){cancelAnimationFrame(po.raf);poHand();},hide(){cancelAnimationFrame(po.raf);}};
});

