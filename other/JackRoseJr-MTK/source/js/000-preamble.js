// Produced by Jack Orville Rose Jr

{
const $=s=>document.querySelector(s);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const store={get(k,d){try{const v=localStorage.getItem('mtk_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem('mtk_'+k,JSON.stringify(v));}catch(e){}}};
/* undo tracking, stats and MIDI drum map (used by every tool) */
const UNDO={stack:[],redo:[],ready:false,applying:false,keys:{}};
{const _set=store.set.bind(store);store.set=(k,v)=>{if(UNDO.ready&&!UNDO.applying&&UNDO.keys[k]){let prev=null;try{prev=localStorage.getItem('mtk_'+k);}catch(e){}const top=UNDO.stack[UNDO.stack.length-1],now=Date.now();
 if(top&&top.k===k&&now-top.t<700)top.t=now;else{UNDO.stack.push({k,prev,t:now});if(UNDO.stack.length>100)UNDO.stack.shift();}UNDO.redo.length=0;if(typeof undoBtns==='function')undoBtns();}_set(k,v);};}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CH_TPL=[['',[0,4,7]],['m',[0,3,7]],['°',[0,3,6]],['+',[0,4,8]],['sus4',[0,5,7]],['sus2',[0,2,7]],['5',[0,7]],['7',[0,4,7,10]],['maj7',[0,4,7,11]],['m7',[0,3,7,10]],['m(maj7)',[0,3,7,11]],['ø7',[0,3,6,10]],['°7',[0,3,6,9]],['6',[0,4,7,9]],['m6',[0,3,7,9]],['add9',[0,2,4,7]],['9',[0,2,4,7,10]],['maj9',[0,2,4,7,11]],['m9',[0,2,3,7,10]],['7sus4',[0,5,7,10]],['7(no5)',[0,4,10]],['maj7(no5)',[0,4,11]],['m7(no5)',[0,3,10]],['7♭9',[0,1,4,7,10]],['+7',[0,4,8,10]],['maj7♯11',[0,4,6,7,11]]];
const md12=m=>((m%12)+12)%12;
function chordSufAt(ms){const r=md12(ms[0]);const set=[...new Set(ms.map(m=>(md12(m)-r+12)%12))].sort((a,b)=>a-b);const t=CH_TPL.find(([,x])=>x.length===set.length&&x.every((v,i)=>v===set[i]));return t?t[0]:null;}
function chordName(ms){const pcs=[...new Set(ms.map(md12))];if(pcs.length<2)return'';const bass=md12(Math.min(...ms));let best=null;
 for(const r of pcs){const set=pcs.map(p=>(p-r+12)%12).sort((a,b)=>a-b);CH_TPL.forEach(([s,t],k)=>{if(t.length===set.length&&t.every((x,i)=>x===set[i])){const sc=(r===bass?0:1)+k/100;if(!best||sc<best.sc)best={sc,n:SHARPN[r]+s+(r===bass?'':'/'+SHARPN[bass])};}});}
 return best?best.n:'';}
const ymdL=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function statRec(tool,c,t,score){let S=store.get('stats',{});if(!S||typeof S!=='object')S={};const d=ymdL(new Date()),x=S[tool]=S[tool]||{days:{},best:null};const day=x.days[d]=x.days[d]||{c:0,t:0,s:0,n:0};
 day.c+=c;day.t+=t;if(score!=null){day.s+=score;day.n++;if(x.best==null||score>x.best)x.best=score;}x.last=Date.now();store.set('stats',S);}
const stat=(tool,ok)=>statRec(tool,ok?1:0,1,null);
const statScore=(tool,sc)=>statRec(tool,0,0,Math.round(sc));
const midiDrum=m=>GM_DRUM[m]||['kick','snare','hat','clap','tom','ohat','rim','tomHi','ride','tomFl','crash','cowbell'][mod12(m)];
const GM_DRUM={35:'kick',36:'kick',37:'rim',38:'snare',40:'snare',39:'clap',42:'hat',44:'hat',46:'ohat',49:'crash',52:'crash',55:'crash',57:'crash',51:'ride',53:'ride',59:'ride',41:'tomFl',43:'tomFl',45:'tom',47:'tom',48:'tomHi',50:'tomHi',56:'cowbell'};

