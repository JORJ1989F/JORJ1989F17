// Produced by Jack Orville Rose Jr
/* ================= 40 EXPORT & BACKUP ================= */
async function saveFile(name,data){
 if(window.claude&&typeof window.claude.use==='function'){let ns=null;try{ns=await window.claude.use('downloads');}catch(e){ns=null;}
  if(ns){try{await ns.save({filename:name,data});toast('Saved '+name);return true;}catch(e){const c=e&&e.code;toast(c==='declined'?'Download cancelled':c==='rejected_extension'?'That file type can’t be saved from this page':c==='rate_limited'?'Another download is waiting; try again in a moment':c==='host_unavailable'?'This app can’t save files; open the page in a browser':'Downloads aren’t available here');return false;}}
  if(window.self!==window.top){toast('Downloads aren’t available here');return false;}}
 try{const blob=data instanceof Blob?data:new Blob([data]);const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);toast('Saved '+name);return true;}catch(e){toast('Download failed');return false;}}
function mkIR(c,dec){const len=Math.max(1,Math.floor((dec+.1)*c.sampleRate)),ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);}return ir;}
async function renderOffline(sec,schedule){
 A.init();const sr=44100,oc=new OfflineAudioContext(2,Math.ceil(sr*sec),sr);const saved={ctx:A.ctx,master:A.master,noise:A.noise,route:A.route};
 const comp=oc.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;const mg=oc.createGain();mg.gain.value=.9;mg.connect(comp);comp.connect(oc.destination);
 const nb=oc.createBuffer(1,sr,sr),nd=nb.getChannelData(0);for(let i=0;i<sr;i++)nd[i]=Math.random()*2-1;
 A.ctx=oc;A.master=mg;A.noise=nb;A.route=null;try{schedule(oc);}finally{A.ctx=saved.ctx;A.master=saved.master;A.noise=saved.noise;A.route=saved.route;}
 return oc.startRendering();}
function exSchedule(what,bars){
 const sched={
  drums:{bpm:dm.bpm,run(t,s,st){playDrumCol(s%16,t);},swing:true},
  melody:{bpm:+$('#sqBpm').value||110,run(t,s,st){const col=s%16;sq.rows.forEach((row,ri)=>{if(sq.cells.has(ri+','+col))voice(row.m,{inst:$('#sqInst').value,when:t,dur:st*.95,vel:.65});});if($('#sqDrums').checked)playDrumCol(col,t);}},
  bass:{bpm:+$('#blBpm').value||100,run(t,s,st){blPlay(s,t,$('#blInst').value,st);if($('#blDrums').checked)playDrumCol(s%16,t);if($('#blPad').checked&&s%16===0&&bl.ch.length){const c=bl.ch[Math.floor(s/16)%bl.ch.length];c.midis.slice(0,3).forEach(m=>voice(m+12,{inst:'pad',when:t,dur:16*st*.98,vel:.22}));}}},
  chords:{bpm:+$('#cBpm').value||90,run(t,s,st){const per=+$('#cBeats').value*4;if(!cs.prog.length||s%per)return;const ch=cs.dia[cs.prog[(s/per)%cs.prog.length]];playChord(ch.midis,t,{style:$('#cStyle').value,dur:per*st*.96,inst:$('#cInst').value,beat:st*4});}},
  looper:{bpm:+$('#lpBpm').value||100,run(t,s,st){const L=lpBeats()*4,pos=s%L,b0=pos/4,b1=(pos+1)/4,bd=st*4;lp.tr.forEach(tr=>{if(tr.mute)return;tr.ev.forEach(ev=>{if(ev.b<b0||ev.b>=b1)return;const w=t+(ev.b-b0)*bd;if(ev.dr)DRUMS[ev.dr](w);else voice(ev.m,{inst:tr.inst,when:w,dur:Math.max(.08,ev.d*bd),vel:tr.vol});});});}}}[what];
 return sched;}
function exMixerGraph(c){const G={ch:{}},M=mx.st.master,beat=60/mxBpm();G.master=c.createGain();G.master.gain.value=M.vol;G.master.connect(A.master);
 G.rev=c.createConvolver();G.rev.buffer=mkIR(c,{small:beat,medium:beat*2,large:beat*4}[M.size]||beat*2);G.rev.connect(G.master);
 G.dly=c.createDelay(3);G.dly.delayTime.value=Math.min(2.9,beat*+M.time);G.fb=c.createGain();G.fb.gain.value=M.fb;G.dlf=c.createBiquadFilter();G.dlf.type='lowpass';G.dlf.frequency.value=4500;G.dly.connect(G.dlf);G.dlf.connect(G.fb);G.fb.connect(G.dly);G.dlf.connect(G.master);
 const solo=MX_CH.some(([id])=>mx.st[id].solo&&mx.st[id].on);
 MX_CH.forEach(([id])=>{const v=mx.st[id],i=c.createGain(),p=c.createStereoPanner(),rs=c.createGain(),ds=c.createGain();i.gain.value=v.mute||(solo&&!v.solo)?0:v.vol;p.pan.value=v.pan;rs.gain.value=v.rev;ds.gain.value=v.dly;i.connect(p);p.connect(G.master);p.connect(rs);p.connect(ds);rs.connect(G.rev);ds.connect(G.dly);G.ch[id]=i;});return G;}
function wavBlob(buf){const n=buf.length,ch=buf.numberOfChannels,sr=buf.sampleRate,ab=new ArrayBuffer(44+n*ch*2),v=new DataView(ab);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
 w(0,'RIFF');v.setUint32(4,36+n*ch*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);v.setUint32(24,sr,true);v.setUint32(28,sr*ch*2,true);v.setUint16(32,ch*2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*ch*2,true);
 const cs_=[];for(let c=0;c<ch;c++)cs_.push(buf.getChannelData(c));let o=44;for(let i=0;i<n;i++)for(let c=0;c<ch;c++){const s=Math.max(-1,Math.min(1,cs_[c][i]));v.setInt16(o,s<0?s*32768:s*32767,true);o+=2;}return new Blob([ab],{type:'audio/wav'});}
function loadScript(src){return new Promise((res,rej)=>{if(window.lamejs)return res();const s=document.createElement('script');s.src=src;s.onload=()=>res();s.onerror=()=>rej(new Error('load'));document.head.append(s);});}
async function mp3Blob(buf){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js');const enc=new lamejs.Mp3Encoder(2,buf.sampleRate,192),L=buf.getChannelData(0),R=buf.numberOfChannels>1?buf.getChannelData(1):L,n=buf.length,B=1152,out=[];
 const toI=(src,o,len)=>{const a=new Int16Array(len);for(let i=0;i<len;i++){const s=Math.max(-1,Math.min(1,src[o+i]));a[i]=s<0?s*32768:s*32767;}return a;};
 for(let o=0;o<n;o+=B){const len=Math.min(B,n-o);const d=enc.encodeBuffer(toI(L,o,len),toI(R,o,len));if(d.length)out.push(new Uint8Array(d));if(o%(B*400)===0)await new Promise(r=>setTimeout(r,0));}
 const f=enc.flush();if(f.length)out.push(new Uint8Array(f));return new Blob(out,{type:'audio/mpeg'});}
let exBusy=false;
$('#exGo').onclick=async()=>{if(exBusy)return;const what=$('#exWhat').value,bars=+$('#exBars').value,fmt=$('#exFmt').value,stat=$('#exStat');
 if(fmt==='wav'&&window.self!==window.top){stat.textContent='WAV can’t be saved from the hosted page. Choose MP3, or open the HTML file directly for WAV.';return;}
 exBusy=true;$('#exGo').disabled=true;stat.textContent='Rendering…';
 try{let bpm,steps=bars*16,run;
  if(what==='mixer'){const on=MX_CH.filter(([id])=>mx.st[id].on);if(!on.length)throw new Error('Turn on at least one Mixer channel first.');bpm=mxBpm();}
  else bpm=exSchedule(what).bpm;
  if(what==='chords'&&!cs.prog.length)throw new Error('The Chord Player progression is empty.');
  const st=60/bpm/4,sec=steps*st+(+$('#exTail').value||3);
  const buf=await renderOffline(sec,c=>{
   if(what==='mixer'){const G=exMixerGraph(c);for(let s=0;s<steps;s++){const t=s*st+.02;MX_CH.forEach(([id])=>{if(!mx.st[id].on)return;A.route=G.ch[id];const S=id==='drums'?{run:(t,s)=>playDrumCol(s%16,t)}:id==='bass'?{run:(t,s,st)=>blPlay(s,t,$('#blInst').value,st)}:id==='melody'?{run:(t,s,st)=>{const col=s%16;sq.rows.forEach((row,ri)=>{if(sq.cells.has(ri+','+col))voice(row.m,{inst:$('#sqInst').value,when:t,dur:st*.95,vel:.65});});}}:exSchedule(id);S.run(t,s,st);});}A.route=null;}
   else{const S=exSchedule(what);let t=.02;for(let s=0;s<steps;s++){S.run(t,s,st);t+=S.swing?(s%2===0?st*(1+dm.swing):st*(1-dm.swing)):st;}}});
  stat.textContent=fmt==='mp3'?'Encoding MP3…':'Preparing WAV…';
  const blob=fmt==='mp3'?await mp3Blob(buf):wavBlob(buf);const names={mixer:'Mixer',drums:'Drum beat',melody:'Melody',bass:'Bass line',chords:'Chord progression',looper:'Looper'};
  stat.textContent=`Ready: ${(blob.size/1048576).toFixed(2)} MB. Confirm the download if asked.`;await saveFile(`${names[what]} ${Math.round(bpm)} BPM.${fmt}`,blob);stat.textContent='Done.';}
 catch(e){stat.textContent=e&&e.message==='load'?'The MP3 encoder couldn’t load (no internet?). Try WAV in the standalone file.':(e&&e.message)||'Rendering failed.';}
 finally{exBusy=false;$('#exGo').disabled=false;}};
function bkData(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('mtk_'))o[k]=localStorage.getItem(k);}}catch(e){}return o;}
$('#bkMusic').onclick=()=>{const d=bkData();for(const k of Object.keys(d))if(PREF.has(k.slice(4))||k==='mtk_ui'||k==='mtk_gHead'||k==='mtk_rotOk'||k==='mtk_earStats'||k==='mtk_nrStats'||k==='mtk_earCustom')delete d[k];const n=Object.keys(d).length;if(!n){$('#bkStat').textContent='No music saved yet.';return;}const t=new Date();saveFile(`Music Toolkit music ${ymd(t)}.json`,JSON.stringify({app:'Music Toolkit',kind:'music',saved:t.toString(),data:d},null,1));$('#bkStat').textContent=`${n} music items in this backup (no practice history or scores).`;};
$('#bkSave').onclick=()=>{const d=bkData();const n=Object.keys(d).length;if(!n){$('#bkStat').textContent='Nothing saved yet to back up.';return;}const t=new Date();saveFile(`Music Toolkit backup ${ymd(t)}.json`,JSON.stringify({app:'Music Toolkit',saved:t.toString(),data:d},null,1));$('#bkStat').textContent=`${n} saved items in this backup.`;};
$('#bkFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());const d=j&&j.data;if(!d||typeof d!=='object')throw 0;let n=0;for(const[k,v]of Object.entries(d)){if(typeof k==='string'&&k.startsWith('mtk_')&&typeof v==='string'){localStorage.setItem(k,v);n++;}}
 if(!n)throw 0;$('#bkStat').textContent=`Restored ${n} items. Reloading…`;setTimeout(()=>{try{location.reload();}catch(err){$('#bkStat').textContent=`Restored ${n} items. Reload the page to see them.`;}},900);}
 catch(err){$('#bkStat').textContent='That file isn’t a Music Toolkit backup.';}};
$('#shBeat').onclick=()=>{const t=`Drum beat (${dm.bpm} BPM, 16 steps)\n`+DM_ROWS.map(([id,n])=>n.padEnd(11)+'|'+dm.pat[id].map((x,i)=>(x?'x':'.')+((i%4===3)?'|':'')).join('')).join('\n');copyTxt(t,'Copied the drum beat');};
$('#shProg').onclick=()=>{if(!cs.prog.length){toast('The Chord Player progression is empty');return;}const key=KEYLAB[+$('#cKey').value]+' '+$('#cMode').value;copyTxt(`Key of ${key}: `+cs.prog.map(d=>cs.dia[d].sym).join(' | ')+`\n(${cs.prog.map(d=>cs.dia[d].rn).join(' – ')})`,'Copied the progression');};
$('#shSong').onclick=()=>{const dia=sgDia();copyTxt(`Song in ${KEYLAB[+$('#sgKey').value]} ${$('#sgMode').value}, ${$('#sgBpm').value} BPM\n`+sg.secs.map(s=>`${s.t}${s.r>1?' ×'+s.r:''}: ${parseRoman(s.p).map(d=>dia[d].sym).join(' ')}`).join('\n'),'Copied the song structure');};
hooks.export={};


