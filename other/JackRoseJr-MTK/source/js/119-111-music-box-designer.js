// Produced by Jack Orville Rose Jr
/* ================= 111 MUSIC BOX DESIGNER ================= */
lazyTool('musicbox',()=>{
const ROWS=15,CW=26,RH=24,LW=44,DIA=[0,2,4,5,7,9,11];const rowM=r=>60+(+$('#mbKey').value)+DIA[r%7]+12*Math.floor(r/7);
let mb=store.get('musicbox',null);if(!mb||!Array.isArray(mb.h))mb={cols:64,h:[]};let set=new Set(mb.h);fillKeys('#mbKey',0);
const cv=$('#mbCan'),cx=cv.getContext('2d');let pos=-1,timers=[],playing=false;
function save(){mb.h=[...set];store.set('musicbox',mb);$('#mbInfo').textContent=`${set.size} holes · ${mb.cols} columns`;}
function draw(){cv.style.width=(LW+mb.cols*CW)+'px';cv.style.height=(ROWS*RH+8)+'px';const[w,h]=fitCanvas(cv,cx);cx.fillStyle='#e9dfc8';cx.fillRect(0,0,w,h);
 for(let r=0;r<ROWS;r++){const y=4+(ROWS-1-r)*RH+RH/2;cx.fillStyle=r%7===0?'#b79f73':'#cdbd9a';cx.fillRect(LW,y,w-LW,1);cx.fillStyle='#5a4a30';cx.font='11px Archivo,sans-serif';cx.fillText(noteName(rowM(r)),4,y+4);}
 for(let c=0;c<=mb.cols;c++){cx.fillStyle=c%8===0?'#9c8662':'#d8caa9';cx.fillRect(LW+c*CW,4,1,ROWS*RH);}
 set.forEach(k=>{const[r,c]=k.split(',').map(Number);if(c>=mb.cols)return;const x=LW+c*CW+CW/2,y=4+(ROWS-1-r)*RH+RH/2;cx.fillStyle=c===pos?'#d93a1f':'#2b2116';cx.fillRect(x-6,y-6,12,12);});
 if(pos>=0){cx.fillStyle='rgba(217,58,31,.25)';cx.fillRect(LW+pos*CW,4,CW,ROWS*RH);}}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,c=Math.floor((x-LW)/CW),row=ROWS-1-Math.floor((y-4)/RH);if(c<0||c>=mb.cols||row<0||row>=ROWS)return;const k=row+','+c;if(set.has(k))set.delete(k);else{set.add(k);A.init();box(rowM(row),A.ctx.currentTime);}save();draw();});
function box(m,t){const c=A.ctx,f=mtof(m),g=c.createGain(),o=c.createOscillator(),o2=c.createOscillator(),g2=c.createGain();o.type='sine';o.frequency.value=f;o2.type='sine';o2.frequency.value=f*4.2;g2.gain.value=.25;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.003);g.gain.exponentialRampToValueAtTime(.001,t+1.8);g2.gain.setValueAtTime(.25,t);g2.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(A.route||A.master);o.start(t);o2.start(t);o.stop(t+1.9);o2.stop(t+.3);}
function last(){let L=0;set.forEach(k=>{const c=+k.split(',')[1];if(c<mb.cols)L=Math.max(L,c);});return L;}
function stop(){timers.forEach(clearTimeout);timers=[];playing=false;pos=-1;$('#mbPlay').textContent='▶ Turn the crank';$('#mbPlay').classList.remove('on');draw();}
function sched(t0,st,vis){const L=last();for(let c=0;c<=L;c++){const t=t0+c*st;set.forEach(k=>{const[r,cc]=k.split(',').map(Number);if(cc===c)box(rowM(r),t);});if(vis)timers.push(setTimeout(()=>{pos=c;draw();const W=$('#mbWrap'),x=LW+c*CW;if(x>W.scrollLeft+W.clientWidth-60||x<W.scrollLeft)W.scrollLeft=x-60;},(t-A.ctx.currentTime)*1000));}return(L+1)*st;}
$('#mbPlay').onclick=()=>{if(playing){stop();return;}A.init();playing=true;$('#mbPlay').textContent='■ Stop';$('#mbPlay').classList.add('on');const st=30/+$('#mbSpeed').value,d=sched(A.ctx.currentTime+.08,st,true);timers.push(setTimeout(stop,d*1000+500));};
{const c=$('#mbTune').querySelector('[value="clear"]');c.insertAdjacentHTML('beforebegin',TUNE_NEW.map(k=>`<option value="${k}">${TUNE_NM[k]}</option>`).join(''));}
$('#mbTune').onchange=()=>{const v=$('#mbTune').value;if(!v)return;stop();set=new Set();if(v!=='clear'){const mel=parseMel(TUNES[v]);let c=0;const shift=v==='frere'?7:0;mel.forEach(n=>{if(n.m!=null){const semi=n.m-60,oct=Math.floor(semi/12),idx=DIA.indexOf(mod12(semi));if(idx>=0){const r=idx+7*oct+shift;if(r>=0&&r<ROWS)set.add(r+','+c);}}c+=n.d;});mb.cols=Math.max(32,Math.ceil(c/16)*16);}$('#mbTune').value='';$('#mbWrap').scrollLeft=0;save();draw();};
$('#mbMore').onclick=()=>{mb.cols=Math.min(256,mb.cols+16);save();draw();};$('#mbKey').onchange=draw;
$('#mbWav').onclick=async()=>{if(!set.size){toast('Punch some holes first');return;}const st=30/+$('#mbSpeed').value;let d=0;const b=await renderOffline((last()+1)*st+2,()=>{d=sched(.05,st,false);});saveFile('Music box.wav',wavBlob(b));};
if(!set.size){$('#mbTune').value='twinkle';$('#mbTune').onchange();}save();stoppers.push(stop);
hooks.musicbox={show:draw,hide:stop,toggle:()=>$('#mbPlay').click()};
});

