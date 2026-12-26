// Produced by Jack Orville Rose Jr
/* ================= 23 ARPEGGIATOR ================= */
lazyTool('arp',()=>{
const ar={phys:new Set(),order:[],sched:new Map(),cur:null,k:0};
$('#arInst').innerHTML='<option value="__synth">Synth Playground sound</option>'+instOpts();$('#arInst').value='pluck';
const AR_PAT={};
{const P=(id,n,f)=>{AR_PAT[id]=[n,f];},rev=a=>[...a].reverse(),gr=(a,k,st=1)=>{const o=[];for(let i=0;i+k<=a.length;i+=st)o.push(...a.slice(i,i+k));return o.length?o:a;},
 conv=a=>{const o=[];let i=0,j=a.length-1;while(i<=j){o.push(a[i]);if(i!==j)o.push(a[j]);i++;j--;}return o;},
 ped=(a,p)=>{const o=[];a.forEach(x=>{if(x!==p)o.push(x,p);});return o.length?o:a;},
 back=(a,u)=>{const o=[];for(let i=0;i<a.length;i++){for(let k=0;k<=u&&i+k<a.length;k++)o.push(a[i+k]);}return o;},
 rep=(a,k)=>a.flatMap(x=>Array(k).fill(x)),crawl=a=>{const o=[];for(let k=2;k<=a.length;k++)o.push(...a.slice(0,k));return o.length?o:a;};
 P('updownx','Up and down (repeat ends)',a=>a.concat(rev(a)));P('downupx','Down and up (repeat ends)',a=>rev(a).concat(a));
 P('converge','Converge (outside in)',conv);P('diverge','Diverge (inside out)',a=>rev(conv(a)));P('convdiv','Converge then diverge',a=>{const c=conv(a);return c.concat(rev(c).slice(1,-1));});
 P('pinkyup','Pinky up (top note in between)',a=>ped(a,a[a.length-1]));P('pinkydn','Pinky down',a=>ped(rev(a),a[a.length-1]));P('thumbup','Thumb up (bottom note in between)',a=>ped(a,a[0]));P('thumbdn','Thumb down',a=>ped(rev(a),a[0]));
 P('pairsup','Up in pairs (1-2, 2-3, 3-4)',a=>gr(a,2));P('pairsdn','Down in pairs',a=>gr(rev(a),2));P('threesup','Up in threes (1-2-3, 2-3-4)',a=>gr(a,3));P('threesdn','Down in threes',a=>gr(rev(a),3));P('foursup','Up in fours',a=>gr(a,4));
 P('skipup','Up in skips (1-3, 2-4)',a=>{const o=[];for(let i=0;i+2<a.length;i++)o.push(a[i],a[i+2]);return o.length?o:a;});P('skipdn','Down in skips',a=>{const r=rev(a),o=[];for(let i=0;i+2<r.length;i++)o.push(r[i],r[i+2]);return o.length?o:a;});
 P('twoback','2 up, 1 back',a=>{const o=[];for(let i=0;i+2<a.length;i++)o.push(a[i],a[i+1],a[i+2],a[i+1]);return o.length?o:a;});P('threeback','3 up, 1 back',a=>{const o=[];for(let i=0;i+3<a.length;i++)o.push(a[i],a[i+1],a[i+2],a[i+3],a[i+2]);return o.length?o:a;});
 P('twobackdn','2 down, 1 back',a=>{const r=rev(a),o=[];for(let i=0;i+2<r.length;i++)o.push(r[i],r[i+1],r[i+2],r[i+1]);return o.length?o:a;});
 P('rep2up','Up, each note twice',a=>rep(a,2));P('rep3up','Up, each note three times',a=>rep(a,3));P('rep2dn','Down, each note twice',a=>rep(rev(a),2));P('rep2ud','Up and down, each note twice',a=>rep(a.concat(rev(a).slice(1,-1)),2));
 P('octup','Up with octave echoes',a=>a.flatMap(x=>[x,x+12]));P('octdn','Down with octave echoes',a=>rev(a).flatMap(x=>[x,x+12]));P('octbelow','Up with low octave echoes',a=>a.flatMap(x=>[x,x-12]));
 P('fifthup','Up with fifths above',a=>a.flatMap(x=>[x,x+7]));P('fourthbelow','Up with fourths below',a=>a.flatMap(x=>[x,x-5]));P('fifthdn','Down with fifths above',a=>rev(a).flatMap(x=>[x,x+7]));
 P('alberti','Alberti (1-3-2-3)',a=>a.length<3?a:[a[0],a[a.length-1],a[Math.floor(a.length/2)],a[a.length-1]]);
 P('oddeven','Odd notes, then even notes',a=>a.filter((x,i)=>i%2===0).concat(a.filter((x,i)=>i%2)));P('evenodd','Even notes, then odd notes',a=>a.filter((x,i)=>i%2).concat(a.filter((x,i)=>i%2===0)));
 P('trilllow','Trill on the lowest two notes',a=>a.length<2?a:[a[0],a[1]]);P('trilltop','Trill on the top two notes',a=>a.length<2?a:[a[a.length-2],a[a.length-1]]);
 P('rootoct','Root and octave only',a=>[a[0],a[0]+12]);P('rootfifth','Root and fifth only',a=>[a[0],a[0]+7]);
 P('playedrev','As played, reversed',a=>rev(a));P('playedud','As played, there and back',a=>a.length>2?a.concat(rev(a).slice(1,-1)):a);P('playedrep','As played, each note twice',a=>rep(a,2));
 P('updnoct','Up, then down an octave higher',a=>a.concat(rev(a).map(x=>x+12)));P('stutter','Stutter (every other note doubled)',a=>a.flatMap((x,i)=>i%2?[x]:[x,x]));
 P('bouncetop','Up and down, top note doubled',a=>a.concat([a[a.length-1]],rev(a).slice(1,-1)));P('crawl','Crawl (1-2, 1-2-3, 1-2-3-4)',crawl);P('crawldn','Crawl down',a=>crawl(rev(a)));
 P('upupdn','Up twice, then down',a=>a.concat(a,rev(a)));P('lowhigh','Low-high alternate',a=>{const h=Math.ceil(a.length/2),o=[];for(let i=0;i<h;i++){o.push(a[i]);if(a[i+h]!=null)o.push(a[i+h]);}return o;});
 P('highlow','High-low alternate',a=>{const h=Math.ceil(a.length/2),o=[];for(let i=0;i<h;i++){if(a[i+h]!=null)o.push(a[i+h]);o.push(a[i]);}return o;});
 P('middle','Up, starting from the middle',a=>{const m=Math.floor(a.length/2);return a.slice(m).concat(a.slice(0,m));});P('second','Up, starting from the second note',a=>a.slice(1).concat(a.slice(0,1)));
 P('echo','Echo (each note, then the one before)',a=>back(a,1).length?a.flatMap((x,i)=>i?[x,a[i-1]]:[x]):a);P('gallop','Gallop up (1-1-2, 2-2-3)',a=>{const o=[];for(let i=0;i+1<a.length;i++)o.push(a[i],a[i],a[i+1]);return o.length?o:a;});
 P('walk','Random walk',a=>a);P('randnr','Random, no repeats',a=>a);P('randoct','Random with octave jumps',a=>a);}
$('#arPat').insertAdjacentHTML('beforeend','<optgroup label="More patterns">'+Object.entries(AR_PAT).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')+'</optgroup>');
{const eu=(k,n)=>{let p=[];for(let i=0;i<n;i++)p.push(Math.floor((i+1)*k/n)-Math.floor(i*k/n)?'x':'.');const f=p.indexOf('x');return p.slice(f).concat(p.slice(0,f)).join('');};
 const named=[['x.x.','Every other step'],['.x','Off-beats only'],['x..','Every third step'],['x...','Every fourth step'],['xx.','Two on, one off'],['x.xx.x','Skip-hop'],['x..x..x...x.x...','Son clave (3-2)'],['..x.x...x..x..x.','Son clave (2-3)'],
  ['x..x...x..x.x...','Rumba clave'],['x..x..x...x..x..','Bossa nova'],['x.xx.xx.','Cinquillo'],['xxx.xx.x','Soca'],['x.x.xx.x','Charleston-ish'],['x..xx..x','Push'],['xx..','Two on, two off'],['.xx.','Middle pair'],
  ['x.xxx.x.','Funk'],['xx.x.xx.','Reggaeton'],['x.x.xx.x.x.x','West African bell (12)'],['x.x.x.xx.x.x','Bembé (12)'],['x...x.x...x.x...','Shiko'],['x..x..x...xx....','Soukous'],['x..x..x...x...x.','Gahu'],
  ['xx.xx.xx','Long-long-short'],['x.x.x..x.x.x..x.','Odd accent'],['xxxx....','First half only'],['....xxxx','Second half only'],['x.......','Once per bar (8 steps)'],['xxx.','Three and rest'],['x.xx','Short-long'],['.x.xx.x.','Syncopated off-beats'],['xx.xx.x.xx.x.x..','Long syncopation']];
 const have=new Set([...$('#arMask').options].map(o=>o.value));let h='';named.forEach(([v,n])=>{if(!have.has(v)){have.add(v);h+=`<option value="${v}">${n}</option>`;}});
 let e='';[[2,5],[3,5],[2,7],[3,7],[4,7],[5,7],[3,8],[5,8],[7,8],[2,9],[4,9],[5,9],[7,9],[3,10],[7,10],[2,11],[3,11],[4,11],[5,11],[6,11],[7,11],[5,12],[7,12],[9,12],[11,12],[3,13],[4,13],[5,13],[7,13],[4,15],[7,15],[11,15],[3,16],[5,16],[7,16],[9,16],[11,16],[13,16],[15,16]].forEach(([k,n])=>{const v=eu(k,n);if(!have.has(v)){have.add(v);e+=`<option value="${v}">Euclidean ${k} in ${n}</option>`;}});
 $('#arMask').insertAdjacentHTML('beforeend','<optgroup label="More rhythms">'+h+'</optgroup><optgroup label="Euclidean rhythms">'+e+'</optgroup>');}
const AR_RATE={'1/4':1,'1/8':.5,'1/8T':1/3,'1/16':.25,'1/16T':1/6,'1/32':.125};
function arSeq(){const base=ar.order.slice();if(!base.length)return[];const pat=$('#arPat').value,oct=+$('#arOct').value;const ns=/^played/.test(pat)?base:base.sort((a,b)=>a-b);let all=[];
 for(let o=0;o<oct;o++)ns.forEach(n=>all.push(n+12*o));
 if(pat==='down')all.reverse();else if(pat==='updown'&&all.length>2)all=all.concat(all.slice(1,-1).reverse());else if(pat==='downup'&&all.length>2){all.reverse();all=all.concat(all.slice(1,-1).reverse());}
 if(AR_PAT[pat])all=AR_PAT[pat][1](all);return all;}
const arKb=makeKeyboard($('#arKb'),48,72,{onDown:m=>arDown(m),onUp:m=>arUp(m)});
KBT.arp={on:m=>{arKb.setDown(m,true);arDown(m);},off:m=>{arKb.setDown(m,false);arUp(m);}};
function arDown(m){A.init();if($('#arLatch').checked&&ar.phys.size===0)ar.order=[];ar.phys.add(m);if(!ar.order.includes(m))ar.order.push(m);arUpdate();}
function arUp(m){ar.phys.delete(m);if(!$('#arLatch').checked)ar.order=ar.order.filter(x=>x!==m);arUpdate();}
function arChips(){const seq=arSeq();$('#arChips').innerHTML=seq.length?seq.map(m=>`<span data-m="${m}">${noteName(m)}</span>`).join(''):'<span class="muted" style="background:none;border:0">Hold some keys…</span>';}
function arUpdate(){arKb.highlight(ar.order);if(ar.order.length&&!arClock.running)arClock.start();else if(!ar.order.length&&arClock.running)arClock.stop();arChips();}
const arStep=()=>60/Math.max(40,Math.min(240,+$('#arBpm').value||110))*AR_RATE[$('#arRate').value];
const arStepS=s=>{const b=arStep(),w=(+$('#arSwing').value||0)/100/2.2;return s%2===0?b*(1+w):b*(1-w);};
const arClock=new Clock(arStepS,(s,t)=>{const seq=arSeq();if(!seq.length)return;const mk=$('#arMask').value;if(mk[s%mk.length]==='.')return;const k=ar.k++;const pt=$('#arPat').value,L=seq.length;let idx=k%L,mo=0;if(pt==='random')idx=Math.floor(Math.random()*L);else if(pt==='walk'){ar.w=Math.max(0,Math.min(L-1,(ar.w??0)+(Math.random()<.5?-1:1)));idx=ar.w;}else if(pt==='randnr'){do{idx=Math.floor(Math.random()*L);}while(L>1&&idx===ar.last);ar.last=idx;}else if(pt==='randoct'){idx=Math.floor(Math.random()*L);mo=Math.random()<.3?12:0;}const m=seq[idx]+mo;const dur=arStep()*(+$('#arGate').value/100);const inst=$('#arInst').value;
 if(inst==='__synth')syVoice(m,t,dur);else voice(m,{inst,when:t,dur,vel:s%4===0?.7:.55});ar.sched.set(s,{m,idx});});
arClock.onVisual=s=>{const x=ar.sched.get(s);ar.sched.delete(s);if(!x)return;const ch=$('#arChips').children;for(let i=0;i<ch.length;i++)ch[i].classList.toggle('on',i===x.idx);};
{const o=arClock.start.bind(arClock);arClock.start=()=>{ar.k=0;o();};}
$('#arSwing').addEventListener('input',e=>{$('#arSwingV').textContent=e.target.value+'%';});
arClock.onStop=()=>{ar.sched.clear();[...$('#arChips').children].forEach(c=>c.classList.remove('on'));};
$('#arGate').addEventListener('input',e=>{$('#arGateV').textContent=e.target.value+'%';});
['#arPat','#arOct'].forEach(id=>$(id).addEventListener('change',arChips));
$('#arLatch').onchange=()=>{if(!$('#arLatch').checked){ar.order=ar.order.filter(m=>ar.phys.has(m));arUpdate();}};
const arAllOff=()=>{relKeys();ar.phys.clear();ar.order=[];arUpdate();};
stoppers.push(arAllOff);arChips();
hooks.arp={hide:arAllOff};
});

