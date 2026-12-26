// Produced by Jack Orville Rose Jr
/* ================= shared helpers for tools 71–100 ================= */
function mkMidi(tracks,bpm){const PPQ=480,vlq=n=>{const b=[n&0x7f];while(n>>=7)b.unshift((n&0x7f)|0x80);return b;},str=s=>[...s].map(c=>c.charCodeAt(0)&0x7f),u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255];
 const chunk=(id,data)=>[...str(id),...u32(data.length),...data];const tempo=Math.round(60e6/bpm);
 const head=chunk('MThd',[0,1,(tracks.length+1)>>8,(tracks.length+1)&255,PPQ>>8,PPQ&255]);
 const t0=chunk('MTrk',[0,0xff,0x51,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255,0,0xff,0x58,4,4,2,24,8,0,0xff,0x2f,0]);
 const trs=tracks.map(tr=>{const ev=[];tr.notes.forEach(n=>{const on=Math.round(n.t*PPQ),off=Math.round((n.t+n.d)*PPQ)-1,v=Math.max(1,Math.min(127,Math.round((n.v??.8)*127)));ev.push([on,1,0x90|tr.ch,n.m,v],[Math.max(on+1,off),0,0x80|tr.ch,n.m,0]);});ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const d=[0,0xff,0x03,...vlq(tr.name.length),...str(tr.name)];if(tr.prog!=null&&tr.ch!==9)d.push(0,0xc0|tr.ch,tr.prog);let last=0;ev.forEach(([t,,s,m,v])=>{d.push(...vlq(t-last),s,m&127,v);last=t;});d.push(0,0xff,0x2f,0);return chunk('MTrk',d);});
 return new Uint8Array([...head,...t0,...trs.flat()]);}
function parseMidi(buf){const d=new DataView(buf);let p=0;const rd=n=>{let v=0;for(let i=0;i<n;i++)v=(v<<8)|d.getUint8(p++);return v;},id=()=>String.fromCharCode(...[0,1,2,3].map(()=>d.getUint8(p++)));
 if(id()!=='MThd')throw new Error('not midi');const hl=rd(4),fmt=rd(2),nt=rd(2),div=rd(2);p=8+hl;let tempo=500000,tempoSet=false;const tracks=[];
 for(let k=0;k<nt&&p<d.byteLength;k++){if(id()!=='MTrk')break;const len=rd(4),end=p+len;let tick=0,rs=0,name='Track '+(k+1);const notes=[],open={};
  const vl=()=>{let v=0,b;do{b=d.getUint8(p++);v=(v<<7)|(b&0x7f);}while(b&0x80);return v;};
  while(p<end){tick+=vl();let st=d.getUint8(p);if(st&0x80){p++;rs=st;}else st=rs;const ty=st&0xf0,ch=st&0x0f;
   if(st===0xff){const mt=d.getUint8(p++),l=vl();if(mt===0x51&&!tempoSet){tempo=(d.getUint8(p)<<16)|(d.getUint8(p+1)<<8)|d.getUint8(p+2);tempoSet=true;}if(mt===0x03)name=String.fromCharCode(...new Uint8Array(buf,p,l))||name;p+=l;}
   else if(st===0xf0||st===0xf7){p+=vl();}
   else if(ty===0x90||ty===0x80){const m=d.getUint8(p++),v=d.getUint8(p++),key=ch+'|'+m;if(ty===0x90&&v>0)open[key]={t:tick,v:v/127,m,ch};else if(open[key]){const o=open[key];notes.push({tk:o.t,dk:tick-o.t,m,v:o.v,ch});delete open[key];}}
   else if(ty===0xc0||ty===0xd0)p+=1;else p+=2;}
  p=end;if(notes.length)tracks.push({name,notes});}
 const spt=tempo/1e6/div;tracks.forEach(tr=>tr.notes.forEach(n=>{n.t=n.tk*spt;n.d=Math.max(.05,n.dk*spt);n.beat=n.tk/div;}));return{bpm:60e6/tempo,ppq:div,fmt,tracks};}
const GM_OUT={kick:36,snare:38,clap:39,hat:42,ohat:46,tom:45,tomHi:48,tomFl:41,rim:37,ride:51,crash:49,cowbell:56};
Object.assign(GM_OUT,{kacou:35,ssidestick:37,srimshot:37,sacou:40,hpedal:44,oh808:46,hloose:46,hhalf:46,china:52,ridebell:53,tamb:54,splash:55,crash2:57,
 congah:62,congal:64,congas:63,bongoh:60,bongol:61,timbh:65,timbl:66,agogoh:67,agogol:68,cabasa:69,maracas:70,whistle:71,guiro:73,claves:75,wbhigh:76,wblow:77,cuicah:78,cuical:79,mtriangle:80,triangle:81,shaker:82,
 t808l:41,t808m:45,t808h:48,telecl:43,telech:50,track2:47,tfloor2:43,troto:50});
DRUM_ALL.forEach(id=>{if(GM_OUT[id]==null)GM_OUT[id]={Kicks:36,Snares:38,'Claps & snaps':39,'Hi-hats':42,Cymbals:49,Toms:45,'Latin percussion':76,'World drums':64,'Electronic hits':37}[DRUM_GRP[id]]||37;});
function romanParse(tok,key,mode){const m=/^([b♭#♯]?)([ivIV]+|[ivIV]+)(.*)$/.exec(tok);if(!m)return null;const R=m[2],deg=['I','II','III','IV','V','VI','VII'].indexOf(R.toUpperCase());if(deg<0)return null;const sem=(mode==='minor'?NATMIN:MAJOR)[deg]+(/[b♭]/.test(m[1])?-1:/[#♯]/.test(m[1])?1:0);
 let suf=m[3]||'';const low=R===R.toLowerCase();suf=suf.replace('°','dim').replace('ø','m7b5').replace('ø7','m7b5');const s=low?(/dim/.test(suf)?suf:'m'+suf):suf;const pc=mod12(key+sem);return{pc,suf:s,sym:SHARPN[pc]+s.replace('m7b5','ø7').replace('dim','°'),ivs:chordIvs(s)};}

