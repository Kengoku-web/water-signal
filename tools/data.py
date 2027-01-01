import json,re,os
a,b=json.load(open('raw.json'))
def inside(x,y):return -9250<x<9300 and -7000<y<5850
streets={}
for n,num,x,y in b:
 if not inside(x,y) or len(num)>12:continue
 s=re.sub(r'(^| )(улица|көчөсү|проспект|проспекти|ул\.|улицасы|ул)( |$)',' ',n,flags=re.I).strip()
 if not s or len(s)>52:continue
 streets.setdefault(s,[]).append([num,x,y])
roads=[]
for k,n,p in a:
 if len(p)<2 or not any(inside(*xy) for xy in p):continue
 level={'park':0,'water':1,'river':2,'rail':3,'trunk':7,'primary':7,'secondary':6,'tertiary':6,'residential':5}.get(k,4)
 if level==2 and not n and sum(abs(u-v) for u,v in zip(p[0],p[-1]))<260:continue
 roads.append([level,n if level>=5 else '',p])
bld=json.load(open('bld.json'))
fmt=lambda a:json.dumps(a,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
print(len(roads),sum(map(len,streets.values())),len(bld))
from pathlib import Path
open(Path(__file__).resolve().parents[1]/'src/map.json','w').write(fmt([sorted(roads,key=lambda t:t[0]),streets,bld]))
