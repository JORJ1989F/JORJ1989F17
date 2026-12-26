// Produced by Jack Orville Rose Jr
/* ================= helpers for 91–100 ================= */
const FLAT_KEYS=new Set([5,10,3,8,1]);
const nmPc=(pc,flat)=>pretty((flat?FL:SH)[mod12(pc)]);
function loadJsPdf(){return window.jspdf?Promise.resolve():new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=()=>res();s.onerror=()=>rej(new Error('load'));document.head.append(s);});}
const fmtTime=s=>{s=Math.max(0,Math.round(s));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;};

