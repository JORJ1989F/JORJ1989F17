// Produced by Jack Orville Rose Jr
/* ================= staff drawing helper (81–90) ================= */
function staffSvg({W=420,clef='treble',notes=[],time=null,bars=[],by=110,g=12}){const B={treble:30,bass:18,alto:24,tenor:22}[clef]??30,font=`font-family="'Noto Music','Segoe UI Symbol','Apple Symbols','DejaVu Sans',serif"`;let s='';
 for(let k=0;k<5;k++)s+=`<line x1="10" x2="${W-10}" y1="${by-k*g}" y2="${by-k*g}" stroke="#2a2a2a" stroke-width="1.3"/>`;
 if(clef==='alto'||clef==='tenor'){const yC=by-(clef==='alto'?4:6)*g/2;s+=`<rect x="16" y="${yC-2*g}" width="6" height="${4*g}" fill="#1a1a1a"/><rect x="25" y="${yC-2*g}" width="2.5" height="${4*g}" fill="#1a1a1a"/><path d="M29 ${yC-2} C 36 ${yC-5}, 37 ${yC-2*g+4}, 45 ${yC-2*g+2} C 56 ${yC-2*g+2}, 56 ${yC-8}, 46 ${yC-9} M29 ${yC+2} C 36 ${yC+5}, 37 ${yC+2*g-4}, 45 ${yC+2*g-2} C 56 ${yC+2*g-2}, 56 ${yC+8}, 46 ${yC+9}" stroke="#1a1a1a" stroke-width="3.2" fill="none"/>`;}else s+=clef==='bass'?`<text x="16" y="${by-g*1.05}" font-size="44" fill="#1a1a1a" ${font}>𝄢</text>`:`<text x="14" y="${by+13}" font-size="68" fill="#1a1a1a" ${font}>𝄞</text>`;
 if(time)s+=`<text x="74" y="${by-g*2.3}" font-size="22" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">${time[0]}</text><text x="74" y="${by-g*.3}" font-size="22" font-weight="800" fill="#1a1a1a" text-anchor="middle" font-family="Archivo,serif">${time[1]}</text>`;
 bars.forEach((x,i)=>{s+=`<line x1="${x}" x2="${x}" y1="${by-4*g}" y2="${by}" stroke="#2a2a2a" stroke-width="${i===bars.length-1?3:1.3}"/>`;});
 notes.forEach(n=>{const p=n.i-B,y=by-p*g/2,x=n.x,col=n.col||'#111',d=n.d??1;for(let q=-2;q>=p;q-=2)s+=`<line x1="${x-13}" x2="${x+13}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.3"/>`;for(let q=10;q<=p;q+=2)s+=`<line x1="${x-13}" x2="${x+13}" y1="${by-q*g/2}" y2="${by-q*g/2}" stroke="#2a2a2a" stroke-width="1.3"/>`;
  if(n.acc)s+=`<text x="${x-(n.accX||22)}" y="${y+6}" font-size="20" fill="${col}" ${font}>${n.acc>0?'♯':'♭'}</text>`;
  s+=d>=2?`<ellipse cx="${x}" cy="${y}" rx="${d>=4?8.6:7.4}" ry="5.4" transform="rotate(-20 ${x} ${y})" fill="none" stroke="${col}" stroke-width="2.2"/>`:`<ellipse cx="${x}" cy="${y}" rx="7.8" ry="5.6" transform="rotate(-20 ${x} ${y})" fill="${col}"/>`;
  if(d<4&&n.stem!==false){const up=p<4,sx=up?x+7:x-7;s+=`<line x1="${sx}" x2="${sx}" y1="${y}" y2="${up?y-36:y+36}" stroke="${col}" stroke-width="1.6"/>`;}
  if(n.lab)s+=`<text x="${x}" y="${by+34}" text-anchor="middle" font-size="13" font-weight="700" fill="${n.labCol||'#555'}" font-family="Archivo,sans-serif">${n.lab}</text>`;});return s;}
const IVQ=(num,semi)=>{const perf=[1,4,5,8].includes(num),base={1:0,2:2,3:4,4:5,5:7,6:9,7:11,8:12}[num],d=semi-base;if(perf)return d===0?'P':d===1?'A':d===-1?'d':null;return d===0?'M':d===-1?'m':d===-2?'d':d===1?'A':null;};
const IVQN={P:'Perfect',M:'Major',m:'Minor',A:'Augmented',d:'Diminished'},ORDN=['','unison','2nd','3rd','4th','5th','6th','7th','octave'];

