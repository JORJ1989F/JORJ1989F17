// Produced by Jack Orville Rose Jr
/* ================= 132 CHORD-TONE SOLOING GAME ================= */
lazyTool('ctsolo',()=>{
const PG={jazz:{key:[0,2,4,5,7,9,11],ch:[['Dm7',2,[0,3,7,10]],['G7',7,[0,4,7,10]],['Cmaj7',0,[0,4,7,11]],['Am7',9,[0,3,7,10]]]},pop:{key:[0,2,4,5,7,9,11],ch:[['C',0,[0,4,7]],['G',7,[0,4,7]],['Am',9,[0,3,7]],['F',5,[0,4,7]]]},
 blues:{key:[5,7,8,9,10,11,0,2,3],ch:[['F7',5,[0,4,7,10]],['B♭7',10,[0,4,7,10]],['F7',5,[0,4,7,10]],['F7',5,[0,4,7,10]],['B♭7',10,[0,4,7,10]],['B♭7',10,[0,4,7,10]],['F7',5,[0,4,7,10]],['F7',5,[0,4,7,10]]]},minor:{key:[9,11,0,2,4,5,7,8],ch:[['Am',9,[0,3,7]],['Dm',2,[0,3,7]],['E7',4,[0,4,7,10]],['Am',9,[0,3,7]]]}};
const cs2={score:0,t0:0,on:false,best:+store.get('ctBest',0)||0,held:{}};$('#csBest').textContent=cs2.best;
const P=()=>PG[$('#csProg').value],chAt=bar=>P().ch[bar%P().ch.length],bt=()=>60/(+$('#csBpm').value||90);
const kb=makeKeyboard($('#csKb'),48,84,{onDown:m=>note(m),onUp:m=>{if(cs2.held[m]){cs2.held[m].stop();delete cs2.held[m];}}});
function hint(bar){const c=chAt(bar),hl=[];if($('#csHint').checked)for(let m=48;m<=84;m++)if(c[2].map(i=>mod12(c[1]+i)).includes(mod12(m)))hl.push(m);kb.highlight(hl,$('#csHint').checked?[48,60,72,84].map(x=>x+mod12(c[1]-0)).filter(m=>m<=84&&m>=48):[]);}
function curBar(){return Math.max(0,Math.floor((A.ctx.currentTime-cs2.t0)/(4*bt())));}
function note(m){A.init();if(cs2.held[m])cs2.held[m].stop();cs2.held[m]=voice(m,{inst:'synth',vel:.5});if(!cs2.on)return;const bar=curBar();if(bar>=8)return;const c=chAt(bar),pc=mod12(m),tone=c[2].map(i=>mod12(c[1]+i)).includes(pc),inKey=P().key.includes(pc),pts=tone?2:inKey?1:-1;cs2.score+=pts;$('#csScore').textContent=cs2.score;
 const f=$('#csFeed');f.insertAdjacentHTML('beforeend',`<span class="${tone?'good':inKey?'ok':'bad'}">${SHARPN[pc]} ${pts>0?'+':''}${pts}</span>`);while(f.children.length>24)f.firstChild.remove();}
let timers=[];function stop(end){timers.forEach(clearTimeout);timers=[];if(!cs2.on)return;cs2.on=false;$('#csGo').textContent='▶ Start an 8-bar round';$('#csGo').classList.remove('on');if(end){statScore('ctsolo',cs2.score);if(cs2.score>cs2.best){cs2.best=cs2.score;store.set('ctBest',cs2.best);$('#csBest').textContent=cs2.best;toast('New best score!');}else toast(`Round over: ${cs2.score} points`);}}
$('#csGo').onclick=()=>{if(cs2.on){stop(false);return;}A.init();cs2.on=true;cs2.score=0;$('#csScore').textContent=0;$('#csFeed').innerHTML='';$('#csGo').textContent='■ Stop';$('#csGo').classList.add('on');const b=bt(),cnt=A.ctx.currentTime+.1;for(let i=0;i<4;i++)toneHit(cnt+i*b,i?1400:1900,i?1400:1900,.03,.3,'square');cs2.t0=cnt+4*b;
 for(let bar=0;bar<8;bar++){const c=chAt(bar),t=cs2.t0+bar*4*b,r=48+c[1];[0,1.5,3].forEach((x,k)=>c[2].forEach(i=>voice(r+i+(r+i>67?-12:0)+12*(i>7&&k?0:0),{inst:'epiano',when:t+x*b,dur:b*(k===1?1.4:.9),vel:.28})));voice(36+c[1]-(c[1]>7?12:0)+12,{inst:'bass',when:t,dur:b*1.9,vel:.7});voice(36+c[1]-(c[1]>7?12:0)+19,{inst:'bass',when:t+2*b,dur:b*1.9,vel:.6});for(let k=0;k<4;k++){DRUMS.hat(t+k*b);if(k%2)DRUMS.rim(t+k*b);}
  timers.push(setTimeout(()=>{$('#csChord').textContent=c[0];$('#csNext').textContent=bar<7?chAt(bar+1)[0]:'end';hint(bar);},(t-A.ctx.currentTime)*1000));}
 timers.push(setTimeout(()=>{$('#csChord').textContent='–';$('#csNext').textContent='–';kb.highlight([]);stop(true);},(cs2.t0+32*b-A.ctx.currentTime)*1000));hint(0);$('#csChord').textContent='Count-in';$('#csNext').textContent=chAt(0)[0];};
KBT.ctsolo={on:m=>{kb.setDown(m,true);note(m);},off:m=>{kb.setDown(m,false);if(cs2.held[m]){cs2.held[m].stop();delete cs2.held[m];}}};
$('#csHint').onchange=()=>{if(cs2.on)hint(curBar());else kb.highlight([]);};stoppers.push(()=>stop(false));
hooks.ctsolo={hide(){relKeys();stop(false);},toggle:()=>$('#csGo').click(),midi(m,v,on){if(on)note(m);}};
});

