import json,re,os,colorsys
ROOT='/home/claude/lemomo-ai/lemo-opuscar/styles'
def lum(h):
    r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return colorsys.rgb_to_hls(r,g,b)[1]
def sat(h):
    r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return colorsys.rgb_to_hls(r,g,b)[2]
def mix(h,w,t):
    c=[int(h[i:i+2],16) for i in (0,2,4)]; return '#%02x%02x%02x'%tuple(round(x+(w-x)*t) for x in c)
CAT={'3D & Miniature':'c9a27a','Cartoons':'f2a03d','Data & Maps':'3d7ea6','Edit & Documentary':'c9573f','Film & Tape':'b58a52','Games':'6c4fa0','Graphic & Type':'d4162b','Instruments & Evidence':'7a8b8f','Light & Lines':'e9a23b','Line Diagrams':'2a58a6','Painting & Illustration':'8a5a8f','Print & Printmaking':'b4452f','Screens & Interfaces':'2fa38a','Sketch & Board':'6e6256','Traditional Crafts':'a46a3c'}
FILT={'Film & Tape':'sepia(.3) contrast(1.06)','Games':'saturate(1.25) contrast(1.08)','Screens & Interfaces':'saturate(1.2) contrast(1.08)','Print & Printmaking':'contrast(1.12) saturate(.85)','Cartoons':'saturate(1.3) contrast(1.04)','Line Diagrams':'saturate(.6) contrast(1.08)','Sketch & Board':'saturate(.7)','Data & Maps':'saturate(1.1)','Instruments & Evidence':'saturate(.75) contrast(1.05)','Light & Lines':'saturate(1.25) contrast(1.06)','Graphic & Type':'saturate(1.15) contrast(1.1)'}
out=[{'n':0,'s':'pen-wash','name':'Pen & Wash (original)','cat':'Painted','p':None}]
for d in sorted(os.listdir(ROOT)):
    if d.startswith('_') or not os.path.isdir(ROOT+'/'+d): continue
    j=json.load(open(ROOT+'/'+d+'/style.json')); t=open(ROOT+'/'+d+'/STYLE.md').read()
    hx=[]
    for m in re.findall(r'#([0-9a-fA-F]{6})\b',t):
        m=m.lower()
        if m not in hx: hx.append(m)
    hx=hx[:12]; fallback=not hx
    if fallback: hx=[CAT.get(j['category_en'],'c9a27a')]
    light=[h for h in hx if lum(h)>.72]; dark=[h for h in hx if lum(h)<.3]
    if light: paper=max(light,key=lum); mood='light'
    elif not dark: paper=mix(hx[0],255,.82)[1:]; mood='light'
    else: paper=mix(hx[0],255,.62); mood='dark'
    mid=[h for h in hx if .22<lum(h)<.78]
    acc=max(mid,key=sat) if mid else hx[0]
    if sat(acc)<.2: acc=hx[0] if fallback else (max(hx,key=sat))
    ink=min(hx,key=lum)
    slug=d; f=FILT.get(j['category_en'],'')
    scan=bool(re.search(r'crt|vhs|ascii|terminal|pixel|tape|scan|lcd|led',slug))
    dots=bool(re.search(r'halftone|comic|riso|print|screen|stipple|dot|newsprint',slug))
    o={'n':int(j['num']),'s':slug,'name':j['en'],'cat':j['category_en'],'p':mix(paper.lstrip('#'),255,.15) if mood=='light' else paper,'pa':.72 if mood=='light' else .9,'a':'#'+acc,'aa':.32 if not fallback else .2,'ink':'#'+ink,'chips':['#'+paper.lstrip('#') if mood=='light' else '#'+hx[0],'#'+acc,'#'+ink]}
    if f: o['f']=f
    if scan: o['scan']=1
    if dots: o['dots']=1
    if mood=='dark': o['vg']=.35
    out.append(o)
open('/home/claude/game/build/src/looks.js','w').write('const LOOKS = '+json.dumps(out,separators=(',',':'),ensure_ascii=False)+';\n')
print(len(out), os.path.getsize('/home/claude/game/build/src/looks.js'))
for o in out[1:5]+out[40:43]: print(o)
