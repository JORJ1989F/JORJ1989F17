// Produced by Jack Orville Rose Jr
/* ================= 65 FINGERING GUIDE ================= */
lazyTool('fingering',()=>{
const FG=[['C major','C',0,'major','12312345','54321321'],['G major','G',7,'major','12312345','54321321'],['D major','D',2,'major','12312345','54321321'],['A major','A',9,'major','12312345','54321321'],['E major','E',4,'major','12312345','54321321'],['B major','B',11,'major','12312345','43214321'],
 ['F♯ major','F#',6,'major','23412312','43213214'],['D♭ major','Db',1,'major','23123412','32143213'],['A♭ major','Ab',8,'major','34123123','32143213'],['E♭ major','Eb',3,'major','31234123','32143213'],['B♭ major','Bb',10,'major','41231234','32143213'],['F major','F',5,'major','12341234','54321321'],
 ['A minor','A',9,'minor','12312345','54321321'],['E minor','E',4,'minor','12312345','54321321'],['B minor','B',11,'minor','12312345','43214321'],['F♯ minor','F#',6,'minor','34123123','43213214'],['D minor','D',2,'minor','12312345','54321321'],['G minor','G',7,'minor','12312345','54321321'],['C minor','C',0,'minor','12312345','54321321'],['F minor','F',5,'minor','12341234','54321321']];
$('#fgKey').innerHTML=FG.map((f,i)=>`<option value="${i}">${f[0]}</option>`).join('');
const fgKb=makeKeyboard($('#fgKb'),36,84,kbVoices(()=>'piano'));let fgT=[];
function fgData(){const f=FG[+$('#fgKey').value],[,rn,pc,mode,R,L]=f,sem=mode==='major'?MAJOR:NATMIN,hand=$('#fgHand').value,steps=[];const names=spellScale(rn,sem).concat([rn]);
 if($('#fgWhat').value==='scale'){const r=60+pc>66?48+pc:60+pc,l=r-12,sc=sem.concat([12]);if(hand!=='L')sc.forEach((s,i)=>steps.push({m:r+s,f:R[i],h:'R',i,n:names[i]}));if(hand!=='R')sc.forEach((s,i)=>steps.push({m:l+s,f:L[i],h:'L',i,n:names[i]}));return{f,steps,scale:true};}
 const r=48+pc,tri=[0,mode==='major'?4:3,7],inv=[tri,[tri[1],tri[2],12],[tri[2],12,12+tri[1]]],RF=['135','125','135'],LF=['531','531','521'];inv.forEach((v,k)=>{if(hand!=='L')v.forEach((s,j)=>steps.push({m:r+12+s+(k?0:0),f:RF[k][j],h:'R',i:k,n:SHARPN[mod12(r+s)]}));if(hand!=='R')v.forEach((s,j)=>steps.push({m:r+s-(r>=55?12:0),f:LF[k][j],h:'L',i:k,n:SHARPN[mod12(r+s)]}));});return{f,steps,scale:false};}
function fgRender(k){const{f,steps,scale}=fgData();const show=scale?steps:steps.filter(s=>s.i===(k??0));const lab={};show.forEach(s=>{lab[s.m]=(lab[s.m]?lab[s.m]+'/':'')+s.f;});fgKb.highlight(show.filter(s=>s.h==='R').map(s=>s.m),show.filter(s=>s.h==='L').map(s=>s.m));fgKb.setLabels(m=>lab[m]||'');
 $('#fgText').innerHTML=scale?['R','L'].filter(h=>steps.some(s=>s.h===h)).map(h=>`<div><span class="lbl">${h==='R'?'Right hand':'Left hand'}</span> ${steps.filter(s=>s.h===h).map(s=>`<span class="fgn"><b>${s.f}</b>${pretty(s.n)}</span>`).join('')}</div>`).join(''):
  ['Root position','1st inversion','2nd inversion'].map((t,k)=>`<button class="btn${(k===(fg.inv||0))?' on':''}" data-inv="${k}">${t}: ${['R','L'].filter(h=>steps.some(s=>s.h===h)).map(h=>`${h} ${steps.filter(s=>s.i===k&&s.h===h).map(s=>s.f).join('-')}`).join(' · ')}</button>`).join('');
 $('#fgNote').textContent=scale?'Amber keys are the right hand, teal the left. For more octaves, the thumb (1) comes back in the same places each time.':'Teal keys are the left hand, amber the right. Pick an inversion to see its fingering.';}
const fg={inv:0};
$('#fgText').addEventListener('click',e=>{const b=e.target.closest('[data-inv]');if(!b)return;fg.inv=+b.dataset.inv;fgRender(fg.inv);});
function fgStop(){fgT.forEach(clearTimeout);fgT=[];for(const m in fgKb.keys)fgKb.setDown(+m,false);$('#fgPlay').textContent='▶ Play';$('#fgPlay').classList.remove('on');}
$('#fgPlay').onclick=()=>{if(fgT.length){fgStop();return;}A.init();const{steps,scale}=fgData(),beat=60/Math.max(30,Math.min(200,+$('#fgBpm').value||80)),t0=A.ctx.currentTime+.1;let seq=[];
 if(scale){const R=steps.filter(s=>s.h==='R'),L=steps.filter(s=>s.h==='L'),n=Math.max(R.length,L.length),up=[...Array(n).keys()],idx=up.concat(up.slice(0,-1).reverse());idx.forEach((i,k)=>seq.push({k,ms:[R[i],L[i]].filter(Boolean)}));}
 else[0,1,2].forEach(k=>seq.push({k,ms:steps.filter(s=>s.i===k),chord:true}));
 seq.forEach(({k,ms,chord})=>{const t=t0+k*beat*(chord?2:1);ms.forEach(s=>voice(s.m,{when:t,dur:beat*(chord?1.9:.95),vel:.55}));fgT.push(setTimeout(()=>{for(const m in fgKb.keys)fgKb.setDown(+m,false);ms.forEach(s=>fgKb.setDown(s.m,true));if(chord){fg.inv=k;fgRender(k);}},(t-A.ctx.currentTime)*1000));});
 fgT.push(setTimeout(fgStop,(seq.length*beat*(scale?1:2)+.3)*1000));$('#fgPlay').textContent='■ Stop';$('#fgPlay').classList.add('on');};
['#fgWhat','#fgKey','#fgHand'].forEach(id=>$(id).addEventListener('change',()=>{fgStop();fg.inv=0;fgRender(0);}));
stoppers.push(fgStop);fgRender(0);
hooks.fingering={toggle:()=>$('#fgPlay').click(),hide:fgStop};
});

