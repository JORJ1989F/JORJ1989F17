// Produced by Jack Orville Rose Jr
/* ================= 41 GROOVE LIBRARY ================= */
lazyTool('grooves',()=>{
const GR_ID={k:'kick',s:'snare',c:'clap',m:'rim',h:'hat',o:'ohat',r:'ride',x:'crash',l:'tomHi',t:'tom',f:'tomFl',w:'cowbell'};
const GR_NM={k:'Kick',s:'Snare',c:'Clap',m:'Rim',h:'Hi-hat',o:'Open hat',r:'Ride',x:'Crash',l:'High tom',t:'Mid tom',f:'Floor tom',w:'Cowbell'};
const GROOVES=[
['Rock basic','Rock',110,4,0,{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Rock 16ths','Rock',100,4,0,{k:'x......xx.x.....',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'}],
['Four on the floor rock','Rock',124,4,0,{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',x:'x...............'}],
['Half-time rock','Rock',140,4,0,{k:'x.....x...x.....',s:'........x.......',h:'x.x.x.x.x.x.x.x.'}],
['Punk','Rock',180,4,0,{k:'x...x...x...x...',s:'..x...x...x...x.',h:'x.x.x.x.x.x.x.x.'}],
['Ride rock','Rock',120,4,0,{k:'x.......x.x.....',s:'....x.......x...',r:'x.x.x.x.x.x.x.x.'}],
['Tom groove','Rock',96,4,0,{k:'x.....x...x.....',s:'....x.......x...',t:'x.x...x.x.x...x.',f:'..x.......x.....'}],
['Pop ballad','Pop',72,4,0,{k:'x.......x.......',m:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Pop dance','Pop',118,4,0,{k:'x...x...x...x...',c:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Motown','Pop',120,4,0,{k:'x.x...x.x.x...x.',s:'x...x...x...x...',h:'x.x.x.x.x.x.x.x.'}],
['Synth-pop','Pop',115,4,0,{k:'x...x...x...x...',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'}],
['Funk','Funk',100,4,0,{k:'x..x..x...x..x..',s:'....x..x.x..x...',h:'xxxxxxxxxxxxxxxx'}],
['Ghost-note funk','Funk',98,4,0,{k:'x.x...x...x..x..',s:'....x..x.x.xx..x',h:'xxxxxxx.xxxxxxxx',o:'.......x........'}],
['Linear funk','Funk',96,4,0,{k:'x...x..x..x.....',s:'..x.....x.x...x.',h:'.x.x.x...x.x.x.x'}],
['Funk shuffle','Funk',92,4,.25,{k:'x..x..x...x.....',s:'....x.......x..x',h:'x.x.x.x.x.x.x.x.'}],
['Go-go','Funk',100,4,0,{k:'x.....x...x.....',s:'....x..x....x...',w:'x..x..x...x..x..',h:'x.x.x.x.x.x.x.x.'}],
['Boom bap','Hip-hop',90,4,.15,{k:'x......x..x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Boom bap 2','Hip-hop',88,4,.2,{k:'x.....x...x..x..',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',o:'..............x.'}],
['West coast','Hip-hop',94,4,0,{k:'x......xx.......',c:'....x.......x...',h:'xxxxxxxxxxxxxxxx'}],
['Lo-fi','Hip-hop',80,4,.25,{k:'x......x..x.....',m:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Old school','Hip-hop',100,4,0,{k:'x.....x...x.....',s:'....x.......x...',c:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Trap','Trap',140,4,0,{k:'x......x..x.....',c:'........x.......',h:'x.x.xxx.x.x.xxxx'}],
['Trap rolls','Trap',145,4,0,{k:'x.....x....x....',c:'........x.......',h:'x.x.x.x.xxxxx.x.'}],
['Drill','Trap',142,4,0,{k:'x......x...x....',s:'......x.....x...',h:'x..x..x.x..x..x.'}],
['House','Electronic',124,4,0,{k:'x...x...x...x...',c:'....x.......x...',h:'..x...x...x...x.'}],
['Deep house','Electronic',120,4,0,{k:'x...x...x...x...',c:'....x.......x...',h:'xx.xxx.xxx.xxx.x',o:'..x...x...x...x.'}],
['Techno','Electronic',130,4,0,{k:'x...x...x...x...',h:'..x...x...x...x.',m:'...x.....x..x...'}],
['Disco','Electronic',118,4,0,{k:'x...x...x...x...',s:'....x.......x...',h:'x...x...x...x...',o:'..x...x...x...x.'}],
['Big room','Electronic',128,4,0,{k:'x...x...x...x...',c:'....x.......x...',o:'..x...x...x...x.',x:'x...............'}],
['UK garage','Electronic',132,4,.2,{k:'x......x..x.....',s:'....x.......x...',h:'..x...x...x...x.'}],
['Drum and bass','Breaks',172,4,0,{k:'x.........x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Jungle','Breaks',165,4,0,{k:'x.........x..x..',s:'....x..x.x..x..x',h:'xxxxxxxxxxxxxxxx'}],
['Breakbeat','Breaks',130,4,0,{k:'x.x.......x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Bossa nova','Latin',130,4,0,{k:'x..xx..xx..xx..x',m:'x..x..x...x..x..',h:'x.x.x.x.x.x.x.x.'}],
['Samba','Latin',100,4,0,{k:'x..xx..xx..xx..x',s:'..x..x...x..x.x.',h:'xxxxxxxxxxxxxxxx'}],
['Cha-cha','Latin',116,4,0,{k:'x.......x.......',w:'x...x...x...x...',m:'....x.......x.x.'}],
['Songo','Latin',112,4,0,{k:'...x......x..x..',m:'x..x..x...x.x...',w:'x.x.x.x.x.x.x.x.',s:'...x....x..x....'}],
['Cumbia','Latin',95,4,0,{k:'x...x...x...x...',o:'..x...x...x...x.',m:'....x.......x...',h:'xx.xxx.xxx.xxx.x'}],
['Reggaeton','Latin',94,4,0,{k:'x...x...x...x...',s:'...x..x....x..x.',h:'x.x.x.x.x.x.x.x.'}],
['Son clave 3-2','Latin',100,4,0,{m:'x..x..x...x.x...',k:'x.......x.......',w:'x...x...x...x...'}],
['Afrobeat','World',110,4,0,{k:'x.......x.x.....',s:'..x..x.x....x..x',h:'x.xxx.xxx.xxx.xx',w:'x.x.xx.x.x.xx.x.'}],
['Afrobeats (modern)','World',105,4,0,{k:'x..x..x...x.....',m:'...x..x....x..x.',h:'x.x.x.x.x.x.x.x.'}],
['Highlife','World',120,4,0,{k:'x.......x.......',w:'x.x.xx.x.x.xx.x.',m:'....x.......x...'}],
['Reggae one drop','World',76,4,0,{k:'........x.......',m:'........x.......',h:'x.x.x.x.x.x.x.x.'}],
['Reggae steppers','World',76,4,0,{k:'x...x...x...x...',m:'........x.......',h:'..x...x...x...x.'}],
['Dancehall','World',96,4,0,{k:'x..x..x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Second line','World',100,4,0,{k:'x..x...xx..x....',s:'x.xx.x.xx.x.x.xx'}],
['Country train beat','Country',140,4,0,{k:'x.......x.......',s:'x.xxx.xxx.xxx.xx'}],
['Country two-beat','Country',120,4,0,{k:'x.......x.......',s:'....x.......x...',h:'..x...x...x...x.'}],
['Jazz swing (ride)','Jazz',140,3,0,{r:'x..x.xx..x.x',h:'...x.....x..',s:'.....x......'}],
['Shuffle','Jazz',110,3,0,{k:'x.....x.....',s:'...x.....x..',h:'x.xx.xx.xx.x'}],
['Slow blues 12/8','Jazz',60,3,0,{k:'x.....x.....',s:'...x.....x..',h:'xxxxxxxxxxxx'}],
['Brushes ballad','Jazz',70,4,0,{k:'x.......x.......',m:'....x.......x...',h:'x.x.x.x.x.x.x.x.'}],
['Jazz waltz','Odd meters',150,3,0,{r:'x..x.xx..',h:'...x..x..',k:'x........'}],
['Waltz 3/4','Odd meters',150,4,0,{k:'x...........',s:'....x...x...',h:'x...x...x...'}],
['6/8 ballad','Odd meters',60,3,0,{k:'x.....',s:'...x..',h:'xxxxxx'}],
['5/4 (3+2)','Odd meters',120,4,0,{k:'x...........x.......',s:'........x.......x...',h:'x.x.x.x.x.x.x.x.x.x.'}],
['7/8 (2+2+3)','Odd meters',110,2,0,{k:'x...x..',s:'..x....',h:'xxxxxxx'}]];
const gr={sel:0,genre:'All',ph:-1};
const grLen=g=>Math.max(...Object.values(g[5]).map(s=>s.length));
const grMeter=g=>{const L=grLen(g),sub=g[3];if(sub===4&&L===16)return'4/4';if(sub===3&&L===12)return g[1]==='Jazz'&&g[0].includes('12/8')?'12/8':'4/4 swing';if(sub===4&&L===12)return'3/4';if(sub===3&&L===9)return'3/4 swing';if(sub===3&&L===6)return'6/8';if(L===20)return'5/4';if(L===7)return'7/8';return'';};
const grCanLoad=g=>{const L=grLen(g);return(g[3]===4&&L===16)||(g[3]===3&&L===12);};
const grFavs=()=>new Set(store.get('grFavs',[])||[]);
function grRenderList(){const gs=['All','★ Favourites',...new Set(GROOVES.map(g=>g[1]))],F=grFavs(),q=($('#grQ').value||'').trim().toLowerCase();$('#grGenres').innerHTML=gs.map(x=>`<button class="btn sm${x===gr.genre?' on':''}" data-g="${x}">${x}</button>`).join('');
 const vis=GROOVES.map((g,i)=>{const okG=gr.genre==='All'||g[1]===gr.genre||(gr.genre==='★ Favourites'&&F.has(g[0]));const okQ=!q||(g[0]+' '+g[1]+' '+grMeter(g)).toLowerCase().includes(q);return okG&&okQ?`<button data-i="${i}" class="${i===gr.sel?'on':''}"><span class="gstar${F.has(g[0])?' on':''}" data-fav="${i}" role="button" aria-label="${F.has(g[0])?'Remove from':'Add to'} favourites">${F.has(g[0])?'★':'☆'}</span><b>${esc(g[0])}</b><span>${g[1]} · ${g[2]} BPM · ${grMeter(g)}</span></button>`:'';}).join('');
 $('#grList').innerHTML=vis||`<p class="muted">${gr.genre==='★ Favourites'&&!q?'No favourites yet. Click ☆ on a groove to add it.':'No grooves match.'}</p>`;}
function grRenderGrid(){const g=GROOVES[gr.sel],L=grLen(g),rows=Object.keys(g[5]);$('#grName').textContent=g[0];$('#grInfo').textContent=`${g[1]} · ${grMeter(g)} · ${g[2]} BPM${g[4]?' · swung':''}`;
 const G=$('#grGrid');G.style.gridTemplateColumns=`80px repeat(${L},minmax(0,1fr))`;G.innerHTML=rows.map(r=>`<div class="n">${GR_NM[r]}</div>`+[...g[5][r].padEnd(L,'.')].map((c,i)=>`<div class="c${Math.floor(i/g[3])%2?' b':''}${c==='x'?' x':''}" data-col="${i}"></div>`).join('')).join('');
 $('#grNote').textContent=grCanLoad(g)?'':'The Drum Machine is 16 steps in 4/4, so this groove can be played here but not loaded.';$('#grLoad').disabled=!grCanLoad(g);gr.ph=-1;}
const grClock=new Clock(s=>{const g=GROOVES[gr.sel],b=60/Math.max(40,Math.min(220,+$('#grBpm').value||100))/g[3];return g[3]===4&&g[4]?(s%2===0?b*(1+g[4]):b*(1-g[4])):b;},(s,t)=>{const g=GROOVES[gr.sel],L=grLen(g),i=s%L;for(const k in g[5])if(g[5][k][i]==='x')DRUMS[GR_ID[k]](t);});
grClock.onVisual=s=>{const L=grLen(GROOVES[gr.sel]),i=s%L;document.querySelectorAll('#grGrid .c').forEach(c=>c.classList.toggle('ph',+c.dataset.col===i));};
grClock.onStop=()=>document.querySelectorAll('#grGrid .ph').forEach(c=>c.classList.remove('ph'));
const grToggle=bindPlay(grClock,$('#grPlay'),'▶ Play');
function grSelect(i){gr.sel=i;$('#grBpm').value=GROOVES[i][2];grRenderList();grRenderGrid();if(grClock.running)grClock.restart();else grClock.start();}
$('#grGenres').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;gr.genre=b.dataset.g;grRenderList();});
$('#grList').addEventListener('click',e=>{const f=e.target.closest('[data-fav]');if(f){e.stopPropagation();const n=GROOVES[+f.dataset.fav][0],F=grFavs();F.has(n)?F.delete(n):F.add(n);store.set('grFavs',[...F]);grRenderList();return;}const b=e.target.closest('[data-i]');if(b)grSelect(+b.dataset.i);});
$('#grQ').addEventListener('input',grRenderList);
$('#grLoad').onclick=()=>{const g=GROOVES[gr.sel];if(!grCanLoad(g))return;const p=toPat({}),map={k:'kick',s:'snare',m:'snare',c:'clap',h:'hat',r:'hat',o:'ohat',x:'ohat',l:'tom',t:'tom',f:'tom'};let dropped=false;
 for(const k in g[5]){const row=map[k];[...g[5][k]].forEach((c,i)=>{if(c!=='x')return;if(!row){dropped=true;return;}const col=g[3]===4?i:Math.floor(i/3)*4+[0,1,3][i%3];p[row][col]=true;});}
 dm.pat=p;dm.bpm=+$('#grBpm').value||g[2];$('#dmBpm').value=dm.bpm;const sw=g[3]===4?g[4]:0;dm.swing=sw;$('#dmSwing').value=Math.round(sw*300);$('#dmSwingV').textContent=Math.round(sw*300)+'%';dmRender();store.set('drums',dm.pat);
 toast(`Loaded “${g[0]}” into the Drum Machine${g[3]===3?' (triplet feel approximated)':''}${dropped?'; cowbell left out':''}`);};
grRenderList();grRenderGrid();
hooks.grooves={toggle:grToggle,midi(m,v,on){if(on)DRUMS[midiDrum(m)](A.ctx.currentTime);}};
});

