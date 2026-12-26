// Produced by Jack Orville Rose Jr
/* ================= 44 IMPROVISATION GAME ================= */
lazyTool('improv',()=>{
fillKeys('#imKey',0);$('#imInst').value='synth';
const im={rec:[],play:[],score:0,combo:0,best:store.get('imBest',0),t0:0,notes:0,ct:0,onb:0,out:0,ch:[],held:{},running:false};
{const R=['I','ii','iii','IV','V','vi','vii°'],have=new Set([...$('#imProg').options].map(o=>o.value));let h='';C_PRESETS.forEach(([n,d,mode])=>{if(mode)return;const v=d.map(x=>R[x]).join(' ');if(have.has(v))return;have.add(v);h+=`<option value="${v}">${esc(n)}</option>`;});
 ['I IV V IV','I vi ii V','I iii vi IV','IV V iii vi','vi V IV V','I V IV I','ii iii IV V','I IV vi V','IV I V vi'].forEach(v=>{if(!have.has(v)){have.add(v);h+=`<option value="${v}">${v}</option>`;}});$('#imProg').insertAdjacentHTML('beforeend','<optgroup label="More progressions">'+h+'</optgroup>');}
function imChords(){const dia=diatonic(+$('#imKey').value,'major',3);return parseRoman($('#imProg').value).map(d=>dia[d]);}
const imBeat=()=>60/Math.max(60,Math.min(160,+$('#imBpm').value||96));
function imShow(bar){const n=im.ch.length,c=im.ch[bar%n],nx=im.ch[(bar+1)%n];$('#imNow').textContent=c.sym;$('#imNext').textContent=nx.sym;$('#imLeft').textContent=Math.max(0,+$('#imBars').value-bar);
 const cp=c.midis.map(mod12),sc=imScale(),hl=[],rt=[];for(let m=48;m<=84;m++){if(cp.includes(mod12(m)))rt.push(m);else if(sc.includes(mod12(m)))hl.push(m);}imKb.highlight(hl,rt);}
const imClock=new Clock(()=>imBeat()/4,(s,t)=>{const bars=+$('#imBars').value,bar=Math.floor(s/16),st=s%16;if(s===0)im.t0=t;
 if(bar>=bars){if(!im.ending){im.ending=true;setTimeout(()=>{imClock.stop();imEnd();},Math.max(0,(t-A.ctx.currentTime)*1000)+50);}return;}
 const c=im.ch[bar%im.ch.length];if(st===0)c.midis.forEach(m=>voice(m,{inst:'pad',when:t,dur:16*imBeat()/4*.98,vel:.22}));if(st%8===0||st===14)voice(c.midis[0]-12,{inst:'bass',when:t,dur:imBeat()*.9,vel:.7});
 if(st%4===0)DRUMS.kick(t);if(st===4||st===12)DRUMS.snare(t);if(st%2===0)DRUMS.hat(t);});
imClock.onVisual=s=>{if(s%16===0&&Math.floor(s/16)<+$('#imBars').value)imShow(Math.floor(s/16));};
imClock.onStop=()=>{im.running=false;$('#imGo').textContent='▶ Start round';$('#imGo').classList.remove('on');};
function imFb(txt,col){const f=$('#imFb');f.textContent=txt;f.style.color=col;clearTimeout(im.fbT);im.fbT=setTimeout(()=>{f.textContent='';},700);}
const imScale=()=>($('#imLevel').value==='pent'?[0,2,4,7,9]:MAJOR).map(s=>mod12(+$('#imKey').value+s));
function imScore(m){if(!imClock.running||A.ctx.currentTime<im.t0)return;const now=A.ctx.currentTime,beat=imBeat(),bar=Math.floor((now-im.t0)/(beat*4));if(bar>=+$('#imBars').value)return;
 const c=im.ch[bar%im.ch.length],pc=mod12(m),bp=(now-im.t0)/beat,off=Math.abs(bp-Math.round(bp))*beat,onBeat=off<.09;im.notes++;
 const sc=MAJOR.map(s=>mod12(+$('#imKey').value+s)),lvl=$('#imLevel').value;let pts;im.rec.push({m,t:now-im.t0});
 if(c.midis.map(mod12).includes(pc)){im.ct++;if(onBeat)im.onb++;im.combo++;pts=Math.round((onBeat?20:10)*(1+Math.min(im.combo,10)*.1));imFb(onBeat?`+${pts} chord tone on the beat!`:`+${pts} chord tone`,onBeat?'var(--accent2)':'var(--good)');}
 else if(lvl==='ten'&&sc.includes(pc)&&[2,5,9].includes(mod12(pc-c.midis[0]))){im.combo++;pts=15;imFb(`+15 colour tone (${{2:'9th',5:'11th',9:'13th'}[mod12(pc-c.midis[0])]})!`,'var(--accent)');}
 else if(lvl==='pent'&&sc.includes(pc)&&![0,2,4,7,9].includes(mod12(pc-(+$('#imKey').value)))){pts=-2;im.combo=0;imFb('−2 not in the pentatonic','var(--danger)');}
 else if(lvl==='ct'&&sc.includes(pc)){pts=-2;im.combo=0;imFb('−2 not a chord tone','var(--danger)');}
 else if(sc.includes(pc)){pts=3;imFb('+3 in the key','var(--text)');}
 else{pts=-5;im.combo=0;im.out++;imFb('−5 outside the key','var(--danger)');}
 im.score=Math.max(0,im.score+pts);$('#imScore').textContent=im.score;$('#imCombo').textContent=im.combo;}
function imEnd(){statScore('improv',im.score);$('#imReplay').disabled=!im.rec.length;if(im.score>im.best){im.best=im.score;store.set('imBest',im.best);toast('New best score!');}$('#imBest').textContent=im.best;
 $('#imStats').textContent=im.notes?`Round over: ${im.score} points from ${im.notes} notes. ${Math.round(100*im.ct/im.notes)}% were chord tones, ${Math.round(100*im.onb/im.notes)}% chord tones on the beat, ${im.out} outside the key.`:'Round over. Play some notes next time!';
 $('#imNow').textContent='–';$('#imNext').textContent='–';imKb.highlight([]);}
function imOn(m){A.init();if(im.held[m])im.held[m].stop();im.held[m]=voice(m,{inst:$('#imInst').value,vel:.7});imScore(m);}
function imOff(m){if(im.held[m]){im.held[m].stop();delete im.held[m];}}
const imKb=makeKeyboard($('#imKb'),48,84,{onDown:imOn,onUp:imOff});
KBT.improv={on:m=>{imKb.setDown(m,true);imOn(m);},off:m=>{imKb.setDown(m,false);imOff(m);}};
$('#imGo').onclick=()=>{if(imClock.running){imClock.stop();return;}A.init();imReplayStop();im.ch=imChords();Object.assign(im,{score:0,combo:0,notes:0,ct:0,onb:0,out:0,ending:false,rec:[]});$('#imReplay').disabled=true;$('#imScore').textContent=0;$('#imCombo').textContent=0;$('#imStats').textContent='';imShow(0);imClock.start();$('#imGo').textContent='■ Stop';$('#imGo').classList.add('on');};
$('#imBest').textContent=im.best;im.ch=imChords();
function imReplayStop(){im.play.forEach(h=>{try{h.stop();}catch(e){}});im.play=[];clearTimeout(im.rpT);$('#imReplay').textContent='▶ Replay my solo';$('#imReplay').classList.remove('on');}
$('#imReplay').onclick=()=>{if(im.play.length){imReplayStop();return;}if(!im.rec.length)return;A.init();const t0=A.ctx.currentTime+.15,bar=imBeat()*4,bars=+$('#imBars').value,inst=$('#imInst').value;
 for(let b=0;b<bars;b++){const c=im.ch[b%im.ch.length];c.midis.forEach(m=>im.play.push(voice(m,{inst:'pad',when:t0+b*bar,dur:bar*.98,vel:.2})));im.play.push(voice(c.midis[0]-12,{inst:'bass',when:t0+b*bar,dur:bar*.9,vel:.6}));}
 im.rec.forEach(n=>im.play.push(voice(n.m,{inst,when:t0+n.t,dur:Math.min(.6,imBeat()*.9),vel:.7})));im.rpT=setTimeout(imReplayStop,(bars*bar+.6)*1000);$('#imReplay').textContent='■ Stop replay';$('#imReplay').classList.add('on');};
$('#imLevel').onchange=()=>{if(!imClock.running)imKb.highlight([]);};
hooks.improv={hide(){imClock.stop();relKeys();imReplayStop();}};
});

