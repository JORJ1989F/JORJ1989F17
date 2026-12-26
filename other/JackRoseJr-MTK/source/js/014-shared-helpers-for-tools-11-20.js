// Produced by Jack Orville Rose Jr
/* ================= shared helpers for tools 11–20 ================= */
const RN=['I','II','III','IV','V','VI','VII'];
const parseRoman=str=>String(str).split(/[\s,–—|-]+/).map(t=>t.replace(/maj|[°ø+()0-9]/g,'').toUpperCase()).filter(Boolean).map(t=>RN.indexOf(t)).filter(i=>i>=0);
function kbFor(host,lo,hi,getInst,id){const v=kbVoices(getInst);const kb=makeKeyboard(host,lo,hi,v);if(id)KBT[id]={on:m=>{kb.setDown(m,true);v.onDown(m);},off:m=>{kb.setDown(m,false);v.onUp(m);}};return kb;}
const relKeys=()=>Object.keys(pi.keyHeld).forEach(keyRelease);
const fillKeys=(id,val)=>{$(id).innerHTML=KEYLAB.map((n,i)=>`<option value="${i}">${n}</option>`).join('');if(val!=null)$(id).value=val;};
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>{t.style.display='none';},1500);}
function copyTxt(v,label){try{navigator.clipboard.writeText(v).then(()=>toast(label||('Copied '+v)),()=>toast('Copying was blocked here'));}catch(e){toast('Copying was blocked here');}}
function tapTempo(arr,set){const now=performance.now();if(arr.length&&now-arr[arr.length-1]>2000)arr.length=0;arr.push(now);while(arr.length>6)arr.shift();if(arr.length>=2){let s=0;for(let i=1;i<arr.length;i++)s+=arr[i]-arr[i-1];set(60000/(s/(arr.length-1)));}}
async function openMic(fft){A.init();const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const src=A.ctx.createMediaStreamSource(stream);const an=A.ctx.createAnalyser();an.fftSize=fft;src.connect(an);return{an,buf:new Float32Array(fft),close(){stream.getTracks().forEach(t=>t.stop());try{src.disconnect();}catch(e){}}};}
function fitCanvas(cv,cx){const dpr=window.devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.max(1,Math.round(w*dpr));cv.height=Math.max(1,Math.round(h*dpr));cx.setTransform(dpr,0,0,dpr,0,0);}return[w,h];}

