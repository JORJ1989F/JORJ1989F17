// Produced by Jack Orville Rose Jr
/* ================= 158 VOICE-LEADING VISUALIZER ================= */
lazyTool('voicelead',()=>{
const vg={frames:[],chords:[],hl:-1,timers:[]};
function parse(){return $('#vgIn').value.replace(/♭/g,'b').replace(/♯/g,'#').split(/[\s,|]+/).filter(Boolean).map(t=>{const c=parseChord(t);if(!c)return null;return{sym:t,pcs:chordIvs(c.suf).map(i=>mod12(c.pc+i)),bass:c.bass??c.pc};}).filter(Boolean);}
function calc(){vg.chords=parse();vg.frames=vlVoice(vg.chords,$('#vgMode').value==='smooth');const mv=vg.frames.slice(1).map((f,i)=>f.slice(1).reduce((a,m,k)=>a+Math.abs(m-vg.frames[i][k+1]),0)),tot=mv.reduce((a,b)=>a+b,0),common=vg.frames.slice(1).reduce((a,f,i)=>a+f.slice(1).filter((m,k)=>m===vg.frames[i][k+1]).length,0);
 $('#vgInfo').textContent=vg.frames.length?`Upper voices moved ${tot} half steps in total (${(tot/Math.max(1,mv.length)).toFixed(1)} per change) · ${common} held common tones (white boxes)`:'Type some chords.';draw();
 $('#vgTab').innerHTML=vg.frames.length>1?`<thead><tr><th>Change</th><th>Bass</th><th>Tenor</th><th>Alto</th><th>Soprano</th></tr></thead><tbody>${vg.frames.slice(1).map((f,i)=>`<tr><td><b>${esc(vg.chords[i].sym)} → ${esc(vg.chords[i+1].sym)}</b></td>${f.map((m,k)=>{const d=m-vg.frames[i][k];return`<td class="mono" style="color:${d===0?'var(--good)':Math.abs(d)<=2?'var(--text)':'var(--accent)'}">${d===0?'stays':(d>0?'+':'')+d}</td>`;}).join('')}</tr>`).join('')}</tbody>`:'';}
function draw(){laneDraw($('#vgCan'),vg.frames,{labels:vg.chords.map(c=>c.sym),hl:vg.hl});}
$('#vgPlay').onclick=()=>{vg.timers.forEach(clearTimeout);vg.timers=[];if(!vg.frames.length)return;A.init();const b=60/(+$('#vgBpm').value||80)*2,t0=A.ctx.currentTime+.05;vg.frames.forEach((f,i)=>{f.forEach((m,k)=>voice(m,{inst:k?'organ':'bass',when:t0+i*b,dur:b*.97,vel:k?.25:.6}));vg.timers.push(setTimeout(()=>{vg.hl=i;draw();},(t0+i*b-A.ctx.currentTime)*1000));});vg.timers.push(setTimeout(()=>{vg.hl=-1;draw();},(t0+vg.frames.length*b-A.ctx.currentTime)*1000));};
$('#vgIn').addEventListener('input',calc);$('#vgMode').onchange=calc;calc();
hooks.voicelead={show:draw,toggle:()=>$('#vgPlay').click()};
});

