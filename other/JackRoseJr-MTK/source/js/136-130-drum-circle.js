// Produced by Jack Orville Rose Jr
/* ================= 130 DRUM CIRCLE ================= */
lazyTool('dcircle',()=>{
const P12={dunun:['B..B..B.B...','B.....B..B..'],djembe1:['T.SS.TT.SS.T','B.TT.SS.TT..'],djembe2:['S..S.TS..S.T','..TS..TS..TS'],conga:['..O..O..O.OO','O.O..OO.O..O'],shaker:['xxxxxxxxxxxx','x.xx.xx.xx.x'],bell:['x.x.xx.x.x.x','x.x.x.xx.x.x']};
const P16={dunun:['B...B..B..B.....','B......B..B.B...'],djembe1:['T.SST.SST.SST.SS','B.TTS.TTB.TTS.TT'],djembe2:['..S...S...S..S.S','S..TS..TS.S.TS..'],conga:['..OO..O...OO..O.','O..OO.O.O..OO.O.'],shaker:['xxxxxxxxxxxxxxxx','x.xxx.xxx.xxx.xx'],bell:['x..x..x...x.x...','x.x.x..x.x.x..x.']};
const PL=[['dunun','Dunun (bass drum)'],['djembe1','Djembe 1'],['djembe2','Djembe 2'],['conga','Conga'],['shaker','Shaker'],['bell','Bell']];
const dc={on:{dunun:true,djembe1:true,djembe2:false,conga:true,shaker:true,bell:true},pat:{dunun:0,djembe1:0,djembe2:0,conga:0,shaker:0,bell:0},flash:{},brk:-1};
function parts(){$('#dcParts').innerHTML=PL.map(([k,n])=>`<div class="dcrow"><label class="chk"><input type="checkbox" data-on="${k}"${dc.on[k]?' checked':''}> ${n}</label><select data-p="${k}"><option value="0"${dc.pat[k]===0?' selected':''}>Part A</option><option value="1"${dc.pat[k]===1?' selected':''}>Part B</option></select></div>`).join('');}
function draw(){const R=150;let s=`<circle cx="210" cy="210" r="${R+40}" fill="#191512" stroke="#2c241d" stroke-width="2"/><text x="210" y="216" text-anchor="middle" font-size="14" fill="#8a8a8a">${$('#dcLead').checked&&+$('#dcEnergy').value>30?'Lead djembe soloing':'Keep the circle going'}</text>`;PL.forEach(([k,n],i)=>{const a=-Math.PI/2+i/PL.length*Math.PI*2,x=210+Math.cos(a)*R,y=210+Math.sin(a)*R,f=dc.flash[k],on=dc.on[k];s+=`<rect x="${x-34}" y="${y-34}" width="68" height="68" fill="${!on?'#222':f?(f==='B'?'#ff7a59':f==='S'?'#fff':'#ffb000'):'#4a3a2a'}" stroke="${on?'#ffb000':'#333'}" stroke-width="2"/><text x="${x}" y="${y+52}" text-anchor="middle" font-size="12" fill="${on?'#ddd':'#555'}">${n.split(' (')[0]}</text>`;});$('#dcSvg').innerHTML=s;}
function djembe(t,kind,v){const c=A.ctx,out=A.route||A.master;if(kind==='B'){toneHit(t,95,70,.35,.9*v);}else if(kind==='T'){toneHit(t,330,300,.16,.5*v);noiseHit(t,{type:'bandpass',freq:900,q:1.5,vol:.15*v,dec:.04});}else{noiseHit(t,{type:'bandpass',freq:2600,q:1,vol:.55*v,dec:.06});toneHit(t,520,480,.05,.25*v,'triangle');}}
function play(k,ch,t,v){if(k==='dunun'){toneHit(t,70,48,.5,.9*v);noiseHit(t,{type:'highpass',freq:4000,vol:.08*v,dec:.015});}else if(k==='djembe1'||k==='djembe2'||k==='lead')djembe(t,ch==='x'?'T':ch,v);else if(k==='conga')toneHit(t,ch==='O'?260:190,ch==='O'?240:170,.22,.6*v);else if(k==='shaker')noiseHit(t,{type:'highpass',freq:6000,vol:.22*v,dec:.05});else if(k==='bell'){toneHit(t,1050,1040,.15,.18*v,'square');toneHit(t,1580,1570,.1,.1*v,'square');}}
const feel=()=>+$('#dcFeel').value;
const clk=new Clock(s=>{const b=60/(+$('#dcBpm').value||100);return feel()===12?b/3:b/4;},(s,t)=>{const n=feel(),c=s%n,P=n===12?P12:P16,E=+$('#dcEnergy').value/100,bar=Math.floor(s/n);
 if(dc.brk>=0){if(bar<dc.brk)return;if(bar===dc.brk){if(c===0)['dunun','djembe1','conga'].forEach(k=>play(k,'B',t,1));return;}dc.brk=-1;}
 PL.forEach(([k])=>{if(!dc.on[k])return;const pat=P[k][dc.pat[k]];let ch=pat[c];if(ch==='.'&&E>.6&&Math.random()<(E-.6)*.25&&k!=='dunun')ch=k==='conga'?'O':'T';if(ch==='.')return;const hum=(Math.random()-.5)*.008,v=(c===0?1:.75)*(.85+Math.random()*.15);play(k,ch,t+hum,v);setTimeout(()=>{dc.flash[k]=ch;draw();setTimeout(()=>{dc.flash[k]=0;},60);},Math.max(0,(t-A.ctx.currentTime)*1000));});
 if($('#dcLead').checked&&E>.3&&bar%2===1){const p=(E-.3)*.9;if(Math.random()<p)play('lead',Math.random()<.5?'S':'T',t,.9);}});
clk.onStop=()=>{dc.flash={};draw();};const tog=bindPlay(clk,$('#dcPlay'),'▶ Start the circle');
$('#dcBreak').onclick=()=>{if(!clk.running){toast('Start the circle first');return;}const n=feel(),cur=Math.floor(clk.step/n);dc.brk=cur+1;toast('Break on the next bar!');};
$('#dcParts').addEventListener('change',e=>{const on=e.target.dataset.on,p=e.target.dataset.p;if(on)dc.on[on]=e.target.checked;if(p)dc.pat[p]=+e.target.value;draw();});
['#dcLead','#dcEnergy'].forEach(id=>$(id).addEventListener('input',draw));
parts();draw();stoppers.push(()=>clk.stop());
hooks.dcircle={toggle:tog};
});

