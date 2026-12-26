// Produced by Jack Orville Rose Jr
/* ================= guitar helpers (141–150) ================= */
const GTR_OPEN=[40,45,50,55,59,64];
const OPEN_CH={C:'x32010',A:'x02220',G:'320003',E:'022100',D:'xx0232',Am:'x02210',Em:'022000',Dm:'xx0231',F:'133211',E7:'020100',A7:'x02020',D7:'xx0212',G7:'320001',B7:'x21202',C7:'x32310',Cadd9:'x32033',Fmaj7:'xx3210',Asus2:'x02200',Dsus4:'xx0233',Bm:'x24432'};
function chordBox(id,name){const f=OPEN_CH[name];if(!f)return;const fr=[...f].map(c=>c==='x'?null:+c),mx=Math.max(...fr.filter(x=>x!=null)),base=mx>4?Math.min(...fr.filter(x=>x)):1,X=s=>20+s*20,Y=k=>40+k*24;let s=`<text x="70" y="22" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Archivo,sans-serif">${name}</text>`;
 for(let i=0;i<6;i++)s+=`<line x1="${X(i)}" x2="${X(i)}" y1="${Y(0)}" y2="${Y(5)}" stroke="currentColor" stroke-width="1.5"/>`;for(let k=0;k<=5;k++)s+=`<line x1="${X(0)}" x2="${X(5)}" y1="${Y(k)}" y2="${Y(k)}" stroke="currentColor" stroke-width="${k===0&&base===1?5:1.5}"/>`;if(base>1)s+=`<text x="${X(5)+8}" y="${Y(0)+16}" font-size="12" fill="currentColor">${base}fr</text>`;
 fr.forEach((v,i)=>{if(v==null)s+=`<text x="${X(i)}" y="${Y(0)-6}" text-anchor="middle" font-size="13" fill="currentColor">×</text>`;else if(v===0)s+=`<rect x="${X(i)-4}" y="${Y(0)-13}" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.5"/>`;else s+=`<rect x="${X(i)-7}" y="${Y(v-base+1)-19}" width="14" height="14" fill="var(--accent)"/>`;});$(id).innerHTML=s;}

