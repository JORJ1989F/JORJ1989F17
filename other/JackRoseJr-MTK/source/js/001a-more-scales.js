// Produced by Jack Orville Rose Jr
/* ================= more scales (shared catalog) ================= */
/* each scale: id, name, semitones, short description. Letter spelling is worked out automatically. */
function scaleDegs(semis){if(semis.length===7)return semis.map((s,i)=>i);
 const n=semis.length,INF=1e9;let best=null;
 const go=(i,prev,acc,cost)=>{if(cost>=(best?best.c:INF))return;if(i===n){best={c:cost,d:acc.slice()};return;}
  for(let d=Math.max(0,prev);d<7;d++){let a=semis[i]-MAJOR[d];if(Math.abs(a)>2)continue;acc.push(d);go(i+1,d,acc,cost+Math.abs(a)*(a<0?1:1.1)+(d===prev?2.5:0)+(d>prev+1?.15*(d-prev-1):0));acc.pop();}};
 go(0,-1,[],0);return best?best.d:semis.map(s=>[0,0,1,2,2,3,3,4,5,5,6,6][s]);}
function addScale(id,name,semis,desc){if(SCALES[id])return;const d=scaleDegs(semis);SCALES[id]={name,desc,minor:semis.includes(3)&&!semis.includes(4),notes:semis.map((s,i)=>[d[i],s])};}
[
 /* modes of melodic minor */
 ['dorb2','Dorian ♭2 (Phrygian ♮6)','0 1 3 5 7 9 10','Second mode of melodic minor. Dark like Phrygian, but the natural 6th lifts it; used over sus♭9 chords.'],
 ['lydaug','Lydian augmented','0 2 4 6 8 9 11','Third mode of melodic minor. Raised 4th and 5th give a bright, glassy, floating sound over maj7♯5 chords.'],
 ['lyddom','Lydian dominant (Overtone)','0 2 4 6 7 9 10','Fourth mode of melodic minor. Close to the natural harmonic series; the sound of a 7♯11 chord and the Simpsons theme.'],
 ['mixb6','Mixolydian ♭6 (Aeolian dominant)','0 2 4 5 7 8 10','Fifth mode of melodic minor. Starts major and ends minor: bittersweet, common in film scores.'],
 ['locn2','Locrian ♮2 (Half-diminished)','0 2 3 5 6 8 10','Sixth mode of melodic minor. The jazz choice over m7♭5 chords: darker than minor but smoother than Locrian.'],
 ['altered','Altered (Super Locrian)','0 1 3 4 6 8 10','Seventh mode of melodic minor. Every tension on a dominant chord (♭9 ♯9 ♯11 ♭13); pure jazz tension before resolving.'],
 /* modes of harmonic minor */
 ['locn6','Locrian ♮6','0 1 3 5 6 9 10','Second mode of harmonic minor. Dark and unstable, softened by a natural 6th.'],
 ['ionaug','Ionian ♯5 (Augmented major)','0 2 4 5 8 9 11','Third mode of harmonic minor. Major with a raised 5th: shimmering and slightly eerie.'],
 ['ukrdor','Dorian ♯4 (Ukrainian Dorian)','0 2 3 6 7 9 10','Fourth mode of harmonic minor. Heard in Ukrainian, Romanian and klezmer folk music.'],
 ['phrdom','Phrygian dominant','0 1 4 5 7 8 10','Fifth mode of harmonic minor. Flamenco, klezmer and Middle-Eastern sounds; also called Spanish Phrygian or Freygish.'],
 ['lyds2','Lydian ♯2','0 3 4 6 7 9 11','Sixth mode of harmonic minor. Exotic and bright, with both a raised 2nd and a raised 4th.'],
 ['ultraloc','Ultralocrian (Altered ♭♭7)','0 1 3 4 6 8 9','Seventh mode of harmonic minor. Fits a diminished 7th chord; extremely tense.'],
 /* modes of harmonic major */
 ['harmaj','Harmonic major','0 2 4 5 7 8 11','Major with a flattened 6th. Romantic and slightly melancholy; loved by Rimsky-Korsakov.'],
 ['dorb5','Dorian ♭5','0 2 3 5 6 9 10','Second mode of harmonic major. Minor with a flat 5th and a natural 6th.'],
 ['phrb4','Phrygian ♭4','0 1 3 4 7 8 10','Third mode of harmonic major. Phrygian with a flat 4th, giving both a minor and a major 3rd.'],
 ['lydb3','Lydian ♭3 (Lydian diminished)','0 2 3 6 7 9 11','Fourth mode of harmonic major. Minor 3rd against a raised 4th; mysterious and modern.'],
 ['mixb2','Mixolydian ♭2','0 1 4 5 7 9 10','Fifth mode of harmonic major. A dominant scale with a flat 2nd.'],
 ['lydaugs2','Lydian augmented ♯2','0 3 4 6 8 9 11','Sixth mode of harmonic major. Very bright and very strange.'],
 ['locbb7','Locrian ♭♭7','0 1 3 5 6 8 9','Seventh mode of harmonic major. Fits a diminished 7th chord.'],
 /* modes of double harmonic major */
 ['dblharm','Double harmonic major (Byzantine)','0 1 4 5 7 8 11','Two augmented 2nds make it sound unmistakably Middle-Eastern. Also called Arabic, Gypsy major or raga Bhairav.'],
 ['lyds2s6','Lydian ♯2 ♯6','0 3 4 6 7 10 11','Second mode of double harmonic major. Exotic and bright.'],
 ['ultraphr','Ultraphrygian','0 1 3 4 7 8 9','Third mode of double harmonic major. Phrygian with a flat 4th and a double-flat 7th.'],
 ['oriental','Oriental','0 1 4 5 6 9 10','Fifth mode of double harmonic major. Flat 2nd and flat 5th over a major 3rd.'],
 ['ions2s5','Ionian ♯2 ♯5','0 3 4 7 8 9 11','Sixth mode of double harmonic major.'],
 ['locbb3bb7','Locrian ♭♭3 ♭♭7','0 1 2 5 6 8 9','Seventh mode of double harmonic major. Very clustered at the bottom.'],
 /* Neapolitan major and minor */
 ['neapmaj','Neapolitan major','0 1 3 5 7 9 11','Melodic minor with a flat 2nd. Dark at the bottom, bright at the top.'],
 ['leadwt','Leading whole tone','0 2 4 6 8 10 11','A whole-tone scale plus a leading note: second mode of Neapolitan major.'],
 ['lydaugdom','Lydian augmented dominant','0 2 4 6 8 9 10','Third mode of Neapolitan major.'],
 ['lyddomb6','Lydian dominant ♭6','0 2 4 6 7 8 10','Fourth mode of Neapolitan major.'],
 ['majloc','Major Locrian (Arabian)','0 2 4 5 6 8 10','Fifth mode of Neapolitan major: major 2nd and 3rd, then Locrian above.'],
 ['hdimb4','Half-diminished ♭4','0 2 3 4 6 8 10','Sixth mode of Neapolitan major.'],
 ['altbb3','Altered ♭♭3','0 1 2 4 6 8 10','Seventh mode of Neapolitan major.'],
 ['neapmin','Neapolitan minor','0 1 3 5 7 8 11','Harmonic minor with a flat 2nd. Dark and operatic.'],
 ['lyds6','Lydian ♯6','0 2 4 6 7 10 11','Second mode of Neapolitan minor.'],
 ['mixaug','Mixolydian augmented','0 2 4 5 8 9 10','Third mode of Neapolitan minor.'],
 ['romanimin','Romani minor (Hungarian Gypsy)','0 2 3 6 7 8 10','Fourth mode of Neapolitan minor. Heard in Roma and Eastern European music.'],
 ['locdom','Locrian dominant','0 1 4 5 6 8 10','Fifth mode of Neapolitan minor.'],
 ['ions2','Ionian ♯2','0 3 4 5 7 9 11','Sixth mode of Neapolitan minor.'],
 ['ultralocbb3','Ultralocrian ♭♭3','0 1 2 4 6 8 9','Seventh mode of Neapolitan minor.'],
 /* other seven-note scales */
 ['persian','Persian','0 1 4 5 6 8 11','Flat 2nd, flat 5th and flat 6th around a major 3rd. Intense and exotic.'],
 ['enigmatic','Enigmatic','0 1 4 6 8 10 11','Invented by Verdi for his Ave Maria: a whole-tone run between a flat 2nd and a leading note.'],
 ['purvi','Purvi thaat','0 1 4 6 7 8 11','One of the ten parent scales of North Indian music: flat 2nd, raised 4th and flat 6th. A sunset mood.'],
 ['marva','Marva thaat','0 1 4 6 7 9 11','North Indian parent scale with a flat 2nd and a raised 4th. Restless and yearning.'],
 ['todi','Todi thaat','0 1 3 6 7 8 11','North Indian parent scale: flat 2nd, 3rd and 6th with a raised 4th. Serious and devotional.'],
 ['hungmaj','Hungarian major','0 3 4 6 7 9 10','Raised 2nd and raised 4th against a flat 7th. Used by Liszt.'],
 ['romanmaj','Romanian major','0 1 4 6 7 9 10','Flat 2nd and raised 4th with a flat 7th. A Balkan folk colour.'],
 /* six-note scales */
 ['bluesmaj','Major blues','0 2 3 4 7 9','Major pentatonic plus the ♭3 “blue note”. Country, gospel and Southern rock.'],
 ['augmented','Augmented','0 3 4 7 8 11','Alternating minor 3rds and half steps. Symmetrical; loved by jazz players and Oliver Nelson.'],
 ['prometheus','Prometheus (Mystic chord)','0 2 4 6 9 10','Scriabin’s mystic-chord scale. Whole-tone-like and shimmering.'],
 ['tritone','Tritone (Petrushka)','0 1 4 6 7 10','Two major triads a tritone apart, as in Stravinsky’s Petrushka.'],
 ['tritone2','Two-semitone tritone','0 1 2 6 7 8','Two clusters of three notes a tritone apart. Very dissonant.'],
 ['majhex','Major hexatonic','0 2 4 5 7 9','Major without the 7th. Folk and hymn tunes often use only these six notes.'],
 ['minhex','Minor hexatonic','0 2 3 5 7 10','Natural minor without the 6th. Common in Celtic and rock melodies.'],
 ['lydhex','Lydian hexatonic','0 2 4 7 9 11','Lydian without the 4th: open and bright.'],
 ['ritsu','Ritsu','0 1 3 5 8 10','A Japanese gagaku court-music scale.'],
 ['istrian','Istrian','0 1 3 4 6 7','From the folk music of Istria in Croatia: alternating half and whole steps over six notes.'],
 ['phryhex','Phrygian hexatonic','0 3 5 7 8 10','Minor without the 2nd. Dark and simple.'],
 ['messiaen5','Messiaen mode 5','0 1 5 6 7 11','One of Olivier Messiaen’s modes of limited transposition.'],
 ['sixsym','Six-tone symmetrical','0 1 4 5 8 9','Two augmented triads a half step apart.'],
 ['promneap','Prometheus Neapolitan','0 1 4 6 9 10','The Prometheus scale with a flat 2nd.'],
 /* five-note scales */
 ['egyptian','Egyptian (Suspended pentatonic)','0 2 5 7 10','Pentatonic with no 3rd: neither major nor minor. Open and ancient-sounding.'],
 ['mangong','Man Gong (Blues major pentatonic)','0 3 5 8 10','Same notes as raga Malkauns. Deep and meditative.'],
 ['yo','Yo','0 2 5 7 9','Japanese folk pentatonic with no half steps.'],
 ['in','In (Sakura)','0 1 5 7 8','The Japanese scale of “Sakura”: two half steps, delicate and wistful.'],
 ['hirajoshi','Hirajōshi','0 2 3 7 8','A koto tuning scale. Melancholy and spacious.'],
 ['iwato','Iwato','0 1 5 6 10','Japanese scale with a flat 2nd and flat 5th. Very dark.'],
 ['kumoi','Kumoi','0 2 3 7 9','Japanese pentatonic, minor-sounding with a bright 6th. Same notes as raga Shivaranjani.'],
 ['insen','Insen','0 1 5 7 10','Japanese pentatonic used on shakuhachi.'],
 ['chinese','Chinese (Lydian pentatonic)','0 4 6 7 11','Bright and airy with a raised 4th.'],
 ['balinese','Balinese (Pelog pentatonic)','0 1 3 7 8','A 12-note approximation of a Balinese pelog mode.'],
 ['dompent','Dominant pentatonic','0 2 4 7 10','Major pentatonic with a flat 7th instead of the 6th. Great over dominant 7th chords.'],
 ['min6pent','Minor 6 pentatonic','0 3 5 7 9','Minor pentatonic with a natural 6th. A Dorian flavour for soloing.'],
 ['majb6pent','Major ♭6 pentatonic','0 2 4 7 8','A jazz pentatonic for altered dominant sounds.'],
 ['ryukyu','Ryūkyū (Okinawan)','0 4 5 7 11','The scale of Okinawan folk music, played on the sanshin.'],
 ['mixpent','Mixolydian pentatonic','0 4 5 7 10','Five Mixolydian notes with no 2nd or 6th.'],
 ['wtpent','Whole-tone pentatonic','0 4 6 8 10','Five notes of the whole-tone scale.'],
 ['locpent','Locrian pentatonic','0 3 5 6 10','Minor pentatonic with a flat 5th instead of a 5th. Fits m7♭5 chords.'],
 ['hankumoi','Han-kumoi','0 2 5 7 8','A Japanese pentatonic with a single half step at the top.'],
 ['hindol','Raga Hindol','0 4 6 9 11','A spring raga of North India. Raised 4th, no 2nd or 5th.'],
 ['abhogi','Raga Abhogi','0 2 3 5 9','A Carnatic pentatonic raga: minor 3rd with a bright 6th.'],
 ['hamsadhwani','Raga Hamsadhwani','0 2 4 7 11','A joyful Carnatic raga often played at the start of a concert.'],
 ['vibhas','Raga Vibhas','0 1 4 7 8','A morning raga with flat 2nd and flat 6th.'],
 ['chandrakauns','Raga Chandrakauns','0 3 5 8 11','Malkauns with a leading note. Late-night and haunting.'],
 ['kalavati','Raga Kalavati','0 4 7 9 10','A light, romantic raga with no 2nd or 4th.'],
 /* eight notes and more */
 ['dimwh','Diminished (whole–half)','0 2 3 5 6 8 9 11','Eight notes alternating whole and half steps. Fits diminished 7th chords.'],
 ['bebopmaj','Bebop major','0 2 4 5 7 8 9 11','Major with an added ♯5/♭6 passing note, so chord tones fall on the beats.'],
 ['bebopdor','Bebop Dorian','0 2 3 4 5 7 9 10','Dorian with an added major 3rd as a passing note.'],
 ['bebopmel','Bebop melodic minor','0 2 3 5 7 8 9 11','Melodic minor with an added ♭6 passing note.'],
 ['bebopharm','Bebop harmonic minor','0 2 3 5 7 8 10 11','Harmonic minor with an added ♭7 passing note.'],
 ['spanish8','Spanish eight-tone','0 1 3 4 5 6 8 10','Phrygian with both a minor and a major 3rd. Flamenco guitar.'],
 ['algerian','Algerian','0 2 3 5 6 7 8 11','Harmonic minor with an extra raised 4th.'],
 ['messiaen3','Messiaen mode 3','0 2 3 4 6 7 8 10 11','Nine notes; Messiaen’s third mode of limited transposition.'],
 ['messiaen4','Messiaen mode 4','0 1 2 5 6 7 8 11','Messiaen’s fourth mode of limited transposition.'],
 ['messiaen6','Messiaen mode 6','0 2 4 5 6 8 10 11','Messiaen’s sixth mode of limited transposition.'],
 ['messiaen7','Messiaen mode 7','0 1 2 3 5 6 7 8 9 11','Ten notes; Messiaen’s seventh mode of limited transposition.'],
 ['chromatic','Chromatic','0 1 2 3 4 5 6 7 8 9 10 11','All twelve notes. No key at all.'],
 ['compblues','Composite blues','0 2 3 4 5 6 7 9 10','Major and minor blues combined: every blue note in one scale.'],
 ['blues7','Blues heptatonic','0 2 3 5 6 9 10','A seven-note blues scale with ♭3, ♭5 and ♭7.'],
 ['moorish','Moorish Phrygian','0 1 3 4 5 7 8 10 11','Phrygian with an added major 3rd and major 7th.']
].forEach(([id,n,s,d])=>addScale(id,n,s.split(' ').map(Number),d));
/* the 72 melakarta ragas of South Indian (Carnatic) music, built from their numbering system */
['Kanakangi','Ratnangi','Ganamurti','Vanaspati','Manavati','Tanarupi','Senavati','Hanumatodi','Dhenuka','Natakapriya','Kokilapriya','Rupavati','Gayakapriya','Vakulabharanam','Mayamalavagowla','Chakravakam','Suryakantam','Hatakambari','Jhankaradhwani','Natabhairavi','Keeravani','Kharaharapriya','Gourimanohari','Varunapriya','Mararanjani','Charukesi','Sarasangi','Harikambhoji','Dheerasankarabharanam','Naganandini','Yagapriya','Ragavardhini','Gangeyabhushani','Vagadheeswari','Shulini','Chalanata',
 'Salagam','Jalarnavam','Jhalavarali','Navaneetam','Pavani','Raghupriya','Gavambhodi','Bhavapriya','Shubhapantuvarali','Shadvidamargini','Suvarnangi','Divyamani','Dhavalambari','Namanarayani','Kamavardhini','Ramapriya','Gamanashrama','Vishwambari','Shamalangi','Shanmukhapriya','Simhendramadhyamam','Hemavati','Dharmavati','Neetimati','Kantamani','Rishabhapriya','Latangi','Vachaspati','Mechakalyani','Chitrambari','Sucharitra','Jyotiswarupini','Dhatuvardhani','Nasikabhushani','Kosalam','Rasikapriya'].forEach((nm,i)=>{
 const RG=[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]],DN=[[8,9],[8,10],[8,11],[9,10],[9,11],[10,11]],k=i%36,rg=RG[Math.floor(k/6)],dn=DN[k%6];
 const semis=[0,rg[0],rg[1],i<36?5:6,7,dn[0],dn[1]];
 const same=Object.entries(SCALES).find(([,v])=>v.notes.length===7&&v.notes.every((x,j)=>x[1]===semis[j]));
 addScale('mela'+(i+1),`Melakarta ${i+1}: ${nm}`,semis,`Carnatic (South Indian) parent raga number ${i+1}.`+(same?` Same notes as the ${same[1].name.replace(/ \(.*\)$/,'')} scale.`:' Its notes come from the melakarta numbering system, which covers every seven-note scale with a perfect 5th.'));
});
const SCALE_IDS=Object.keys(SCALES);
const scaleOpts=(filter)=>Object.entries(SCALES).filter(([k,v])=>!filter||filter(k,v)).map(([k,v])=>`<option value="${k}">${esc(v.name)}</option>`).join('');
/* add every other scale to a select that already lists a few common ones */
function moreScales(sel,skip){const e=$(sel);if(!e)return;const have=new Set([...e.options].map(o=>o.value).concat(skip||[]));const v=e.value;
 e.innerHTML='<optgroup label="Common">'+e.innerHTML+'</optgroup><optgroup label="More scales">'+scaleOpts(k=>!have.has(k))+'</optgroup>';e.value=v;}
