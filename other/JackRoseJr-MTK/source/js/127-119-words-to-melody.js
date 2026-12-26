// Produced by Jack Orville Rose Jr
/* ================= 119 WORDS TO MELODY ================= */
lazyTool('words',()=>{
fillKeys('#wdKey',0);$('#wdInst').value='piano';
const KP={a:2,b:2,c:2,d:3,e:3,f:3,g:4,h:4,i:4,j:5,k:5,l:5,m:6,n:6,o:6,p:7,q:7,r:7,s:7,t:8,u:8,v:8,w:9,x:9,y:9,z:9};
function notes(){const txt=$('#wdIn').value,meth=$('#wdMeth').value,k=+$('#wdKey').value,out=[];let wi=0;
 txt.split(/(\s+|[.,!?;:]+)/).forEach(tok=>{if(!tok)return;if(/^[.,!?;:]+$/.test(tok)){out.push({rest:true,d:2,lab:tok});return;}if(/^\s+$/.test(tok))return;const letters=[...tok.toLowerCase()].filter(c=>/[a-z]/.test(c));letters.forEach((c,i)=>{let m=null,lab=c.toUpperCase(),nm='';const idx=c.charCodeAt(0)-97;
  if(meth==='french'){const L='ABCDEFG'[idx%7];m=57+NAT[L];if(m<60)m+=12;nm=L;}
  else if(meth==='german'){const G={a:'A',b:'Bb',c:'C',d:'D',e:'E',f:'F',g:'G',h:'B',s:'Eb'};if(G[c]){m=57+pcOf(G[c]);if(m<60)m+=12;nm=pretty(G[c]);}}
  else if(meth==='degree'){const d=idx%14;m=60+k+MAJOR[d%7]+12*Math.floor(d/7);nm=String(d%7+1);}
  else{const n=KP[c];m=60+k+MAJOR[(n-1)%7]+12*Math.floor((n-1)/7);nm=String(n);}
  const vow='aeiou'.includes(c),last=i===letters.length-1,rhy=$('#wdRhy').value;const d=rhy==='word'&&last?3:rhy==='speech'?(vow?2:1):1;out.push(m==null?{skip:true,lab}:{m,d,lab,nm,word:wi});});wi++;});return out;}
function render(){const N=notes();$('#wdMap').innerHTML=N.map(n=>n.rest?`<span class="wdr">${esc(n.lab)} rest</span>`:n.skip?`<span class="wdx" title="No note for this letter">${n.lab}</span>`:`<span class="wdn"><b>${n.lab}</b><i>${n.nm}</i></span>`).join('');}
function sched(t0){const N=notes().filter(n=>!n.skip),st=60/(+$('#wdBpm').value||110)/2,inst=$('#wdInst').value||'piano';let t=t0;const ev=[];N.forEach(n=>{if(!n.rest){voice(n.m,{inst,when:t,dur:n.d*st*.95,vel:.55});ev.push({t:(t-t0)/st,m:n.m,d:n.d});}t+=n.d*st;});
 if($('#wdChords').checked&&ev.length){const k=+$('#wdKey').value,cands=[0,5,7,9].map(r=>({r,ivs:r===9?[0,3,7]:[0,4,7]}));for(let b=0;b*8<(t-t0)/st;b++){const inBar=ev.filter(e=>e.t>=b*8&&e.t<b*8+8);let best=cands[0],bs=-1;cands.forEach(c=>{const pcs=c.ivs.map(i=>mod12(k+c.r+i));const sc=inBar.reduce((a,e)=>a+(pcs.includes(mod12(e.m))?e.d:0),0);if(sc>bs){bs=sc;best=c;}});best.ivs.forEach(i=>voice(48+mod12(k+best.r)+i,{inst:'pad',when:t0+b*8*st,dur:8*st,vel:.2}));}}return{ev,t};}
$('#wdPlay').onclick=()=>{A.init();sched(A.ctx.currentTime+.05);};
$('#wdCopy').onclick=()=>copyTxt(notes().filter(n=>!n.skip&&!n.rest).map(n=>noteName(n.m)).join(' '),'Copied the notes');
$('#wdMidi').onclick=()=>{const N=notes().filter(n=>!n.skip);let t=0;const ns=[];N.forEach(n=>{if(!n.rest)ns.push({t:t/2,d:n.d/2*.95,m:n.m,v:.8});t+=n.d;});saveFile('Words melody.mid',new Blob([mkMidi([{name:'Melody',ch:0,prog:0,notes:ns}],+$('#wdBpm').value||110)],{type:'audio/midi'}));};
['#wdIn','#wdMeth','#wdKey','#wdRhy'].forEach(id=>$(id).addEventListener('input',render));['#wdMeth','#wdKey','#wdRhy'].forEach(id=>$(id).addEventListener('change',render));
render();
hooks.words={toggle:()=>$('#wdPlay').click()};
});

