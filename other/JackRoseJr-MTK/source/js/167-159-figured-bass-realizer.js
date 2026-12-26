// Produced by Jack Orville Rose Jr
/* ================= 159 FIGURED BASS REALIZER ================= */
lazyTool('figbass',()=>{
const EX=[['C3 F2 G2:7 C3 A2 D3:6 G2:6/4 G2:7 C3',0,'major'],['C3 B2:6 A2 G2:6 F2 E2:6 D2:6/5 G2 C3',0,'major'],['A2 D3:6 E3:#6/4 E2:7# A2 F2 D2:6/5 E2:#',9,'minor']];
fillKeys('#fbKey',0);const fb={frames:[],labs:[],figs:[],timers:[],hl:-1};
function load(){const v=$('#fbPre').value;if(v==='c')return;const e=EX[+v];$('#fbIn').value=e[0];$('#fbKey').value=String(e[1]);$('#fbMode').value=e[2];calc();}
function parse(){const k=+$('#fbKey').value,minor=$('#fbMode').value==='minor',sc=(minor?NATMIN:MAJOR).map(x=>mod12(k+x));const out=[];$('#fbIn').value.trim().split(/\s+/).forEach(tok=>{const[n,fig='']=tok.split(':');const m=/^([A-Ga-g])([#b♯♭]?)(\d)$/.exec(n);if(!m)return;const bass=12*(+m[3]+1)+pcOf(m[1].toUpperCase()+m[2].replace('♯','#').replace('♭','b'));
 const f=fig.replace(/[#b♯♭]/g,''),acc=/[#♯]/.test(fig)?1:/[b♭]/.test(fig)?-1:0;const ivs=({'':[2,4],'5/3':[2,4],'53':[2,4],'6':[2,5],'63':[2,5],'6/3':[2,5],'6/4':[3,5],'64':[3,5],'7':[2,4,6],'7/5/3':[2,4,6],'6/5':[2,4,5],'65':[2,4,5],'4/3':[2,3,5],'43':[2,3,5],'4/2':[1,3,5],'42':[1,3,5],'2':[1,3,5]})[f]||[2,4];
 const bi=sc.indexOf(mod12(bass));const pcs=[mod12(bass)];ivs.forEach(st=>{let p=bi>=0?sc[(bi+st)%7]:mod12(bass+[0,2,4,5,7,9,11][st]);if(st===2&&acc)p=mod12(p+acc);else if(minor&&p===mod12(k+10))p=mod12(k+11);pcs.push(p);});
 out.push({bassM:bass,pcs:[...new Set(pcs)],fig:fig||'5/3',name:n});});return out;}
function calc(){const P=parse();const fr=vlVoice(P.map(p=>({pcs:p.pcs,bass:p.pcs[0]})),true);fb.frames=fr.map((f,i)=>{let b=P[i].bassM;return[b,...f.slice(1).map(m=>{while(m<=b)m+=12;return m;})];});fb.labs=P.map(p=>p.name);fb.figs=P.map(p=>p.fig);draw();
 const kk=+$('#fbKey').value,fl=FLAT_KEYS.has(kk)||($('#fbMode').value==='minor'&&FLAT_KEYS.has(mod12(kk+3)));$('#fbInfo').textContent=P.length?P.map(p=>`${p.name}${p.fig!=='5/3'?' '+p.fig:''} → ${p.pcs.map(x=>nmPc(x,fl)).join(' ')}`).join(' · '):'Type a bass line.';}
function draw(){laneDraw($('#fbCan'),fb.frames,{labels:fb.labs,sub:fb.figs,hl:fb.hl});}
$('#fbPlay').onclick=()=>{fb.timers.forEach(clearTimeout);fb.timers=[];if(!fb.frames.length)return;A.init();const b=60/(+$('#fbBpm').value||70),t0=A.ctx.currentTime+.05;fb.frames.forEach((f,i)=>{f.forEach((m,k)=>voice(m,{inst:k?'organ':'organ',when:t0+i*b,dur:b*.95,vel:k?.25:.4}));voice(f[0]-12,{inst:'bass',when:t0+i*b,dur:b*.95,vel:.4});fb.timers.push(setTimeout(()=>{fb.hl=i;draw();},(t0+i*b-A.ctx.currentTime)*1000));});fb.timers.push(setTimeout(()=>{fb.hl=-1;draw();},(t0+fb.frames.length*b-A.ctx.currentTime)*1000));};
$('#fbPre').onchange=load;['#fbKey','#fbMode'].forEach(id=>$(id).addEventListener('change',calc));$('#fbIn').addEventListener('input',()=>{$('#fbPre').value='c';calc();});
load();
hooks.figbass={show:draw,toggle:()=>$('#fbPlay').click()};
});

