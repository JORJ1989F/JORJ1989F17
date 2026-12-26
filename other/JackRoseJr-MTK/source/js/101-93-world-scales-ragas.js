// Produced by Jack Orville Rose Jr
/* ================= 93 WORLD SCALES & RAGAS ================= */
lazyTool('world',()=>{
const WS=[
 ['Maqam Rast','Arabic & Turkish',[0,200,350,500,700,900,1050],'A cornerstone of Arabic music, sometimes called the “father” of the maqamat. The 3rd and 7th sit between major and minor: a quarter tone lower than on a piano.'],
 ['Maqam Bayati','Arabic & Turkish',[0,150,300,500,700,800,1000],'Warm and earthy, one of the most common maqamat in Arabic folk and religious music. The 2nd is a “neutral” step, halfway between a half and a whole step.'],
 ['Maqam Hijaz','Arabic & Turkish',[0,100,400,500,700,800,1000],'The augmented 2nd between the 2nd and 3rd gives it its unmistakable sound, heard across the Middle East, the Balkans and in the Islamic call to prayer.'],
 ['Maqam Saba','Arabic & Turkish',[0,150,300,400,700,800,1000],'Plaintive and mournful. The flattened 4th makes the lower part feel squeezed and sorrowful.'],
 ['Maqam Nahawand','Arabic & Turkish',[0,200,300,500,700,800,1100],'Close to the Western harmonic minor scale; common in Arabic popular song.'],
 ['Raga Yaman','Indian (raga)',[0,200,400,600,700,900,1100],'An evening raga of North Indian classical music, serene and devotional. It uses the raised 4th (tivra Ma), like the Western Lydian mode.'],
 ['Raga Bhairav','Indian (raga)',[0,100,400,500,700,800,1100],'A solemn early-morning raga with flattened 2nd and 6th. The same notes are called the double harmonic or Byzantine scale.'],
 ['Raga Bhupali','Indian (raga)',[0,200,400,700,900],'A five-note evening raga that uses the same notes as the major pentatonic scale, but with Indian ornaments and emphasis.'],
 ['Raga Kafi','Indian (raga)',[0,200,300,500,700,900,1000],'Light and romantic, often used for folk-flavoured and springtime songs. The same notes as the Western Dorian mode.'],
 ['Raga Todi','Indian (raga)',[0,100,300,600,700,800,1100],'A deep, serious morning raga with flattened 2nd, 3rd and 6th against a raised 4th.'],
 ['Raga Marwa','Indian (raga)',[0,100,400,600,900,1100],'A sunset raga with six notes. It leaves out the 5th (Pa), which makes it feel restless and unresolved.'],
 ['Hirajōshi','Japanese',[0,200,300,700,800],'A five-note scale used to tune the koto. Its half steps give it a delicate, melancholy feel.'],
 ['In (Miyako-bushi)','Japanese',[0,100,500,700,800],'A traditional urban scale from Japan with two half steps; associated with shamisen and koto music.'],
 ['Yo','Japanese',[0,200,500,700,900],'A bright pentatonic used in Japanese folk songs and some temple chants, with no half steps.'],
 ['Ryūkyū (Okinawan)','Japanese',[0,400,500,700,1100],'The scale of Okinawan folk music, played on the sanshin. It skips the 2nd and 6th.'],
 ['Slendro (gamelan)','Indonesian',[0,240,480,720,960],'A five-note gamelan tuning from Java and Bali. The steps are nearly equal, so none of them line up with piano keys. Every gamelan is tuned a little differently.'],
 ['Pelog (gamelan)','Indonesian',[0,120,270,540,670,785,950],'A seven-note gamelan tuning with very uneven steps. These cents are one typical set; real gamelans vary.'],
 ['Freygish (Ahava Raba)','Jewish & Eastern European',[0,100,400,500,700,800,1000],'The sound of klezmer and Jewish prayer. The same notes as the Western Phrygian dominant mode.'],
 ['Hungarian minor','Jewish & Eastern European',[0,200,300,600,700,800,1100],'A harmonic minor with a raised 4th, giving two augmented 2nds. Used in Roma and Hungarian music and by composers like Liszt.'],
 ['Gong mode (Chinese pentatonic)','Chinese',[0,200,400,700,900],'The most basic of the five Chinese pentatonic modes (gōng, shāng, jué, zhǐ, yǔ), all built from the same five notes.'],
 ['Yu mode (Chinese pentatonic)','Chinese',[0,300,500,700,1000],'The same five notes as the gong mode, starting from the 6th, giving a minor-sounding colour.'],
 ['Blues scale','African American',[0,300,500,600,700,1000],'A minor pentatonic plus the flattened 5th, the “blue note”. Real blues singers bend these notes, often to pitches between the piano keys.']];
const ws={sel:0,drone:null,timers:[],hl:-1};
$('#wsRegion').innerHTML='<option value="">All</option>'+[...new Set(WS.map(w=>w[1]))].map(r=>`<option>${r}</option>`).join('');fillKeys('#wsTonic',2);
const wsTon=()=>55+mod12(+$('#wsTonic').value-7),tonF=()=>mtof(wsTon());
const wsCents=i=>{const sc=WS[ws.sel][2],n=sc.length;return sc[mod12n(i,n)]+1200*Math.floor(i/n);},mod12n=(i,n)=>((i%n)+n)%n;
function wsLab(c){const T=+$('#wsTonic').value,fl=FLAT_KEYS.has(T),n=Math.round(c/100),off=Math.round(c-n*100);return nmPc(T+n,fl)+(off?(off>0?' +':' −')+Math.abs(off)+'¢':'');}
function wsList(){const r=$('#wsRegion').value;$('#wsList').innerHTML=WS.map((w,i)=>[w,i]).filter(([w])=>!r||w[1]===r).map(([w,i])=>`<button class="plitem${i===ws.sel?' on':''}" data-i="${i}"><b>${esc(w[0])}</b><span>${esc(w[1])}</span></button>`).join('');}
function wsDet(){const w=WS[ws.sel];$('#wsDet').innerHTML=`<h3 style="margin-top:0">${esc(w[0])}</h3><p class="muted" style="margin:0 0 6px">${esc(w[1])} · ${w[2].length} notes</p><p style="margin:0 0 10px">${esc(w[3])}</p>`;
 $('#wsDeg').innerHTML=w[2].concat(1200).map((c,i)=>`<button class="btn" data-d="${i}"><b>${i+1}</b><span>${wsLab(c)}</span></button>`).join('');wsDraw();}
function wsDraw(){const cv=$('#wsCan'),cx=cv.getContext('2d'),[w,h]=fitCanvas(cv,cx);cx.clearRect(0,0,w,h);const X=c=>14+(w-28)*c/1200,T=+$('#wsTonic').value,fl=FLAT_KEYS.has(T);
 for(let k=0;k<=12;k++){const x=X(k*100),blk=[1,3,6,8,10].includes(mod12(T+k));cx.fillStyle=blk?'#333':'#555';cx.fillRect(x-1,18,2,h-46);cx.fillStyle='#8a8a8a';cx.font='11px Archivo,sans-serif';cx.textAlign='center';cx.fillText(nmPc(T+k,fl),x,h-12);}
 cx.fillStyle='#8a8a8a';cx.textAlign='left';cx.fillText('Piano keys (grey lines) and this scale’s notes (dots)',14,12);
 WS[ws.sel][2].concat(1200).forEach((c,i)=>{const x=X(c),on=ws.hl===i;cx.fillStyle=on?'#fff':Math.abs(c/100-Math.round(c/100))>.05?'#3fd0c9':'#ffb000';cx.fillRect(x-7,(h-28)/2-7+6,14,14);});cx.textAlign='left';}
function wsNote(c,t,dur=.55,vel=.6){A.init();const m=wsTon()+Math.round(c/100);return voice(m,{inst:'kharp',when:t,dur,vel,freq:tonF()*Math.pow(2,c/1200)});}
function droneOn(){if(ws.drone)return;A.init();const c=A.ctx,t=c.currentTime,f=tonF()/2,g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.8);lp.connect(g);g.connect(A.master);
 const has5=WS[ws.sel][2].includes(700),os=[[f,0],[f*1.003,0],[has5?f*1.5:f*2,0],[f*2,-4]].map(([fr,det])=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=fr;o.detune.value=det;o.connect(lp);o.start(t);return o;});ws.drone={g,os};$('#wsDroneBtn').textContent='Drone off';$('#wsDroneBtn').classList.add('on');}
function droneOff(){if(!ws.drone)return;const{g,os}=ws.drone,t=A.ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.15);os.forEach(o=>o.stop(t+.8));ws.drone=null;$('#wsDroneBtn').textContent='Drone on';$('#wsDroneBtn').classList.remove('on');}
function wsStop(){ws.timers.forEach(clearTimeout);ws.timers=[];ws.hl=-1;wsDraw();}
function wsRun(idxs,durs){wsStop();A.init();if($('#wsDrone').checked)droneOn();const beat=60/Math.max(40,Math.min(200,+$('#wsBpm').value||90)),n=WS[ws.sel][2].length;let t=A.ctx.currentTime+.15;
 idxs.forEach((i,k)=>{const d=(durs?durs[k]:1)*beat;wsNote(wsCents(i),t,d*.95);const deg=i>=n?n:mod12n(i,n);ws.timers.push(setTimeout(()=>{ws.hl=deg;wsDraw();},(t-A.ctx.currentTime)*1000));t+=d;});ws.timers.push(setTimeout(()=>{ws.hl=-1;wsDraw();},(t-A.ctx.currentTime)*1000));}
const wsN=()=>WS[ws.sel][2].length;
$('#wsUp').onclick=()=>wsRun([...Array(wsN()+1).keys()]);$('#wsDown').onclick=()=>wsRun([...Array(wsN()+1).keys()].reverse());
$('#wsPhrase').onclick=()=>{const n=wsN();wsRun([0,1,2,1,2,3,2,1,0,-1,0,2,3,4,3,2,3,2,1,0],[1,.5,.5,1,.5,.5,1,.5,.5,1,2,.5,.5,1,.5,.5,1,.5,.5,2].map(x=>x*.8));};
$('#wsDroneBtn').onclick=()=>ws.drone?droneOff():droneOn();
$('#wsDeg').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.d;A.init();if($('#wsDrone').checked)droneOn();wsNote(wsCents(i),A.ctx.currentTime,.9);ws.hl=i;wsDraw();});
document.addEventListener('keydown',e=>{if(current!=='world'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const tag=(document.activeElement||{}).tagName;if(['INPUT','SELECT','TEXTAREA'].includes(tag))return;const d=+e.key;if(!(d>=1&&d<=8))return;const n=wsN();if(d-1>n)return;e.preventDefault();e.stopImmediatePropagation();const b=$('#wsDeg').children[d-1];if(b)b.click();},true);
$('#wsList').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;wsStop();droneOff();ws.sel=+b.dataset.i;wsList();wsDet();});
$('#wsRegion').onchange=wsList;$('#wsTonic').onchange=()=>{const on=!!ws.drone;droneOff();wsDet();if(on)setTimeout(droneOn,300);};$('#wsDrone').onchange=()=>{if(!$('#wsDrone').checked)droneOff();};
wsList();wsDet();stoppers.push(()=>{wsStop();droneOff();});
hooks.world={show:wsDraw,hide(){wsStop();droneOff();},toggle:()=>$('#wsUp').click()};
});

