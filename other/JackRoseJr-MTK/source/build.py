# Produced by Jack Orville Rose Jr
"""Rebuild index.html from the pieces: python3 build.py"""
import os
here=os.path.dirname(os.path.abspath(__file__))
parts=sorted(os.listdir(os.path.join(here,'js')))
js=''.join(open(os.path.join(here,'js',p),encoding='utf-8').read() for p in parts)
out=open(os.path.join(here,'head.html'),encoding='utf-8').read()+js+open(os.path.join(here,'tail.html'),encoding='utf-8').read()
open(os.path.join(here,'index.html'),'w',encoding='utf-8').write(out)
print('Built index.html from',len(parts),'script files')
