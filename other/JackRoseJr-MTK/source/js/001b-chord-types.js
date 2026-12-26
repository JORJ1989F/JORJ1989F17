// Produced by Jack Orville Rose Jr
/* ================= chord types (shared catalog) ================= */
/* sym | name | intervals | intervals usually played on guitar (optional) | bass interval for slash chords (optional) */
const CHORD_LIB=`|Major|0 4 7
m|Minor|0 3 7
dim|Diminished|0 3 6
aug|Augmented|0 4 8
sus2|Sus2|0 2 7
sus4|Sus4|0 5 7
5|Power chord (5)|0 7
(♭5)|Major ♭5|0 4 6
6|6th|0 4 7 9
m6|Minor 6th|0 3 7 9
6/9|6/9|0 4 7 9 14
m6/9|Minor 6/9|0 3 7 9 14
6sus4|6sus4|0 5 7 9
6sus2|6sus2|0 2 7 9
7|Dominant 7th|0 4 7 10
maj7|Major 7th|0 4 7 11
m7|Minor 7th|0 3 7 10
m(maj7)|Minor-major 7th|0 3 7 11
m7♭5|Half-diminished (m7♭5)|0 3 6 10
dim7|Diminished 7th|0 3 6 9
7♯5|Augmented 7th (7♯5)|0 4 8 10
maj7♯5|Major 7th ♯5|0 4 8 11
7♭5|7♭5|0 4 6 10
maj7♭5|Major 7th ♭5|0 4 6 11
7sus4|7sus4|0 5 7 10
7sus2|7sus2|0 2 7 10
maj7sus4|Major 7th sus4|0 5 7 11
maj7sus2|Major 7th sus2|0 2 7 11
dim(maj7)|Diminished major 7th|0 3 6 11
m7♯5|Minor 7th ♯5|0 3 8 10
7sus4♯5|7sus4 ♯5|0 5 8 10
9|9th|0 4 7 10 14|0 4 10 14
maj9|Major 9th|0 4 7 11 14|0 4 11 14
m9|Minor 9th|0 3 7 10 14|0 3 10 14
m(maj9)|Minor-major 9th|0 3 7 11 14|0 3 11 14
add9|Add9|0 4 7 14
m(add9)|Minor add9|0 3 7 14
9sus4|9sus4|0 5 7 10 14|0 5 10 14
sus4(add9)|Sus4 add9|0 5 7 14
7♭9|7♭9|0 4 7 10 13|0 4 10 13
7♯9|7♯9 (Hendrix chord)|0 4 7 10 15|0 4 10 15
m7♭9|Minor 7th ♭9|0 3 7 10 13|0 3 10 13
m9♭5|Minor 9th ♭5|0 3 6 10 14|0 3 6 10 14
9♯5|9♯5|0 4 8 10 14|0 4 8 10 14
9♭5|9♭5|0 4 6 10 14|0 4 6 10 14
maj9♯5|Major 9th ♯5|0 4 8 11 14|0 4 8 11 14
7♭9♭5|7♭9♭5|0 4 6 10 13
7♯9♭5|7♯9♭5|0 4 6 10 15
7♭9♯5|7♭9♯5|0 4 8 10 13
7♯9♯5|7♯9♯5|0 4 8 10 15
7♭9♯9|7♭9♯9|0 4 7 10 13 15|0 4 10 13 15
7sus4♭9|7sus4♭9|0 5 7 10 13|0 5 10 13
m7♭5♭9|Half-diminished ♭9|0 3 6 10 13
dim(add9)|Diminished add9|0 3 6 14
aug(add9)|Augmented add9|0 4 8 14
add♭9|Add♭9|0 4 7 13
m(add♭9)|Minor add♭9 (Phrygian chord)|0 3 7 13
maj7♭9|Major 7th ♭9|0 4 7 11 13|0 4 11 13
11|11th|0 7 10 14 17|0 10 14 17
m11|Minor 11th|0 3 7 10 14 17|0 3 10 17
maj11|Major 11th|0 4 7 11 14 17|0 4 11 17
add11|Add11|0 4 7 17
m(add11)|Minor add11|0 3 7 17
7♯11|7♯11 (Lydian dominant)|0 4 7 10 18|0 4 10 18
9♯11|9♯11|0 4 7 10 14 18|0 4 10 14 18
maj7♯11|Major 7th ♯11|0 4 7 11 18|0 4 11 18
maj9♯11|Major 9th ♯11|0 4 7 11 14 18|0 4 11 14 18
m7(add11)|Minor 7th add11|0 3 7 10 17
7(add11)|7th add11|0 4 7 10 17|0 4 10 17
add♯11|Add♯11|0 4 7 18
m11♭5|Minor 11th ♭5|0 3 6 10 17
7♯9♯11|7♯9♯11|0 4 10 15 18
7♭9♯11|7♭9♯11|0 4 10 13 18
add4|Add4|0 4 5 7
m(add4)|Minor add4|0 3 5 7
sus2sus4|Sus2 sus4|0 2 5 7
13|13th|0 4 7 10 14 21|0 4 10 21
maj13|Major 13th|0 4 7 11 14 21|0 4 11 21
m13|Minor 13th|0 3 7 10 14 21|0 3 10 21
13sus4|13sus4|0 5 7 10 14 21|0 5 10 21
13♭9|13♭9|0 4 7 10 13 21|0 4 10 13 21
13♯9|13♯9|0 4 7 10 15 21|0 4 10 15 21
13♯11|13♯11|0 4 7 10 14 18 21|0 4 10 18 21
13♭5|13♭5|0 4 6 10 21
7♭13|7♭13|0 4 7 10 20|0 4 10 20
7(13)|7th add13|0 4 7 10 21|0 4 10 21
9♭13|9♭13|0 4 7 10 14 20|0 4 10 14 20
7♭9♭13|7♭9♭13|0 4 10 13 20
7♯9♭13|7♯9♭13|0 4 10 15 20
7alt|Altered dominant (7alt)|0 4 10 13 15 20|0 4 10 15 20
maj7(13)|Major 7th add13|0 4 7 11 21|0 4 11 21
m7(13)|Minor 7th add13|0 3 7 10 21|0 3 10 21
maj13♯11|Major 13th ♯11|0 4 7 11 14 18 21|0 4 11 18 21
6/9♯11|6/9 ♯11 (Lydian)|0 4 7 9 14 18|0 4 9 14 18
m(add♭6)|Minor add♭6|0 3 7 8
maj9sus4|Major 9th sus4|0 5 7 11 14|0 5 11 14
7no3|7th, no 3rd|0 7 10
7no5|7th, no 5th (shell)|0 4 10
maj7no5|Major 7th, no 5th (shell)|0 4 11
m7no5|Minor 7th, no 5th (shell)|0 3 10
5(add9)|Power chord add9|0 7 14
mu|Mu major (add2, Steely Dan)|0 2 4 7
q3|Quartal (stacked 4ths)|0 5 10
q4|Quartal, 4 notes|0 5 10 15
sowhat|So What chord|0 5 10 15 19
quintal|Quintal (stacked 5ths)|0 7 14 21
/3|Major, 3rd in the bass|0 4 7||4
/5|Major, 5th in the bass|0 4 7||7
/♭7|Major over ♭7|0 4 7||10
/7|Major over major 7th|0 4 7||11
/2|Major over the 2nd|0 4 7||2
/4|Major over the 4th|0 4 7||5
/6|Major over the 6th|0 4 7||9
m/♭3|Minor, ♭3rd in the bass|0 3 7||3
m/5|Minor, 5th in the bass|0 3 7||7
m/♭7|Minor over ♭7|0 3 7||10
m/7|Minor over major 7th|0 3 7||11
m/6|Minor over the 6th|0 3 7||9
m/♭6|Minor over ♭6|0 3 7||8
m/2|Minor over the 2nd|0 3 7||2
7/3|7th, 3rd in the bass|0 4 7 10||4
7/5|7th, 5th in the bass|0 4 7 10||7
7/♭7|7th, ♭7 in the bass|0 4 7 10||10
maj7/3|Major 7th, 3rd in the bass|0 4 7 11||4
maj7/5|Major 7th, 5th in the bass|0 4 7 11||7
maj7/7|Major 7th, 7th in the bass|0 4 7 11||11
m7/♭3|Minor 7th, ♭3rd in the bass|0 3 7 10||3
m7/5|Minor 7th, 5th in the bass|0 3 7 10||7
m7/♭7|Minor 7th, ♭7 in the bass|0 3 7 10||10
sus4/5|Sus4, 5th in the bass|0 5 7||7
sus2/5|Sus2, 5th in the bass|0 2 7||7
sus4/4|Sus4, 4th in the bass|0 5 7||5
aug/3|Augmented, 3rd in the bass|0 4 8||4
add9/3|Add9, 3rd in the bass|0 4 7 14||4
add9/5|Add9, 5th in the bass|0 4 7 14||7
m(add9)/♭3|Minor add9, ♭3rd in the bass|0 3 7 14||3
6/3|6th, 3rd in the bass|0 4 7 9||4
m6/♭3|Minor 6th, ♭3rd in the bass|0 3 7 9||3
dim7/♭3|Diminished 7th, ♭3rd in the bass|0 3 6 9||3
m7♭5/♭3|Half-diminished, ♭3rd in the bass|0 3 6 10||3
7sus4/5|7sus4, 5th in the bass|0 5 7 10||7
5/4|Power chord over the 4th|0 7||5
5/♭6|Power chord over ♭6|0 7||8
7sus4/♭7|7sus4, ♭7 in the bass|0 5 7 10||10
m(maj7)/♭3|Minor-major 7th, ♭3rd in the bass|0 3 7 11||3
dim/♭3|Diminished, ♭3rd in the bass|0 3 6||3
9/3|9th, 3rd in the bass|0 4 7 10 14|0 4 10 14|4
maj9/3|Major 9th, 3rd in the bass|0 4 7 11 14|0 4 11 14|4
m7♭5/♭7|Half-diminished, ♭7 in the bass|0 3 6 10||10
7♭9/3|7♭9, 3rd in the bass|0 4 7 10 13|0 4 10 13|4
aug/♯5|Augmented, ♯5 in the bass|0 4 8||8`.split('\n').map(l=>{const[sym,name,iv,gt,bass]=l.split('|');return{sym,name,iv:iv.split(' ').map(Number),gtr:gt?gt.split(' ').map(Number):null,bass:bass?+bass:null};});
