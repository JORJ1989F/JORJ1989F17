// Produced by Jack Orville Rose Jr
/* ================= 2 METRONOME ================= */
const mt={bpm:120,beats:4,sub:1,taps:[]};
$('#mBeatsSel').innerHTML=[1,2,3,4,5,6,7,8,9].map(n=>`<option${n===4?' selected':''}>${n}</option>`).join('');
const tempoName=b=>b<60?'Largo':b<76?'Adagio':b<108?'Andante':b<120?'Moderato':b<168?'Allegro':b<200?'Presto':'Prestissimo';
function setBpm(v){mt.bpm=Math.max(30,Math.min(260,Math.round(v)));$('#mBpm').value=mt.bpm;$('#mBpmV').textContent=mt.bpm;$('#mTerm').textContent=tempoName(mt.bpm);}
function mBeatsRender(){$('#mBeats').innerHTML=Array.from({length:mt.beats},(_,i)=>`<div class="beat mono${i===0&&$('#mAccent').checked&&mt.beats>1?' acc':''}">${i+1}</div>`).join('');}
function metroClick(t,level){
 const c=A.ctx;const g=c.createGain();g.connect(A.master);const snd=$('#mSound').value;const vol=[.25,.6,.95][level];
 if(CLICKS[snd]){clickPlay(snd,t,2-level,vol*1.2,g);return;}
 if(snd==='wood'){const s=c.createBufferSource();s.buffer=A.noise;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=[1300,1700,2300][level];bp.Q.value=10;s.connect(bp);bp.connect(g);g.gain.setValueAtTime(vol*3.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);s.start(t);s.stop(t+.07);}
 else{const o=c.createOscillator();const beep=snd==='beep';o.type=beep?'sine':'square';o.frequency.value=beep?[660,880,1320][level]:[900,1300,1900][level];o.connect(g);const len=beep?.08:.03;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*(beep?.6:.3),t+.002);g.gain.exponentialRampToValueAtTime(.001,t+len);o.start(t);o.stop(t+len+.02);}
}
const mClock=new Clock(()=>60/mt.bpm/mt.sub,(s,t)=>{const isBeat=s%mt.sub===0,per=mt.sub*mt.beats,bar=Math.floor(s/per);
 if(s%per===0&&bar>0&&$('#mTrain').checked){const N=Math.max(1,+$('#mTrBars').value||4),top=Math.min(260,+$('#mTrMax').value||160);if(bar%N===0&&mt.bpm<top)setBpm(Math.min(top,mt.bpm+Math.max(1,+$('#mTrStep').value||4)));}
 const g=$('#mGap').value;if(g!=='0'){const[on,off]=g.split(',').map(Number);if(bar%(on+off)>=on)return;}
 const beat=Math.floor(s/mt.sub)%mt.beats;metroClick(t,isBeat?(beat===0&&$('#mAccent').checked&&mt.beats>1?2:1):0);});
mClock.onVisual=s=>{const g=$('#mGap').value;if(g!=='0'&&s%(mt.sub*mt.beats)===0){const[on,off]=g.split(',').map(Number),b=Math.floor(s/(mt.sub*mt.beats))%(on+off);$('#mGapInfo').textContent=b>=on?'Silent bar: keep counting':'';$('#mBeats').classList.toggle('silent',b>=on);}if(s%mt.sub)return;const b=Math.floor(s/mt.sub)%mt.beats;const box=$('#mBeats').children[b];if(box){box.classList.add('lit');setTimeout(()=>box.classList.remove('lit'),Math.min(120,30000/mt.bpm));}};
const mToggle=bindPlay(mClock,$('#mPlay'),'▶ Start');
{const o=mClock.onStop;mClock.onStop=()=>{if(o)o();$('#mGapInfo').textContent='';$('#mBeats').classList.remove('silent');};}
$('#mBpm').addEventListener('input',e=>setBpm(+e.target.value));
$('#mMinus').onclick=()=>setBpm(mt.bpm-1);$('#mPlus').onclick=()=>setBpm(mt.bpm+1);
$('#mBeatsSel').onchange=e=>{mt.beats=+e.target.value;mBeatsRender();mClock.restart();};
$('#mSub').onchange=e=>{mt.sub=+e.target.value;mClock.restart();};
$('#mAccent').onchange=mBeatsRender;
$('#mTap').onclick=()=>{const now=performance.now();if(mt.taps.length&&now-mt.taps[mt.taps.length-1]>2000)mt.taps=[];mt.taps.push(now);mt.taps=mt.taps.slice(-6);
 if(mt.taps.length>=2){let sum=0;for(let i=1;i<mt.taps.length;i++)sum+=mt.taps[i]-mt.taps[i-1];setBpm(60000/(sum/(mt.taps.length-1)));}
 A.init();metroClick(A.ctx.currentTime,1);};
setBpm(120);mBeatsRender();
hooks.metro={toggle:mToggle};

