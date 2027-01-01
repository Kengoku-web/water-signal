import osmium,json
from collections import Counter
data=[]
def xy(p):return [round((p.lon-74.6)*81650),round((42.87-p.lat)*111100)]
def good(x,y):return -11000<x<11000 and -9300<y<6200
addr=[]
def add(t,p):
 if t.get('addr:street') and t.get('addr:housenumber') and good(*p):addr.append([t['addr:street'],t['addr:housenumber'],*p])
for o in osmium.FileProcessor('kg.osm.pbf').with_locations():
 if o.is_node():
  if 'addr:street' in o.tags:add(o.tags,xy(o.location))
 elif o.is_way():
  t=o.tags
  if not (t.get('highway') or t.get('railway')=='rail' or t.get('waterway') or t.get('leisure')=='park' or t.get('natural')=='water' or 'addr:street' in t):continue
  try:
   p=xy(o.nodes[0])
   if not good(*p):continue
   a=[xy(n) for n in o.nodes]
  except:continue
  add(t,[round(sum(z)/len(z)) for z in zip(*a)])
  k=t.get('highway','')
  if k in ('footway','steps','path','track','cycleway','pedestrian','construction'):continue
  if k=='service' and (abs(p[0])>3600 or abs(p[1])>2600):continue
  if not k and not (t.get('railway')=='rail' or t.get('leisure')=='park' or t.get('natural')=='water' or t.get('waterway')):continue
  if not k:k='rail' if t.get('railway')=='rail' else 'park' if t.get('leisure')=='park' else 'water' if t.get('natural')=='water' else 'river'
  name=t.get('name:ru',t.get('name',''))
  data.append([k,name,a])
json.dump([data,addr],open('raw.json','w'),ensure_ascii=False)
print(len(data),len(addr));print(Counter(x[1] for x in data).most_common(45))
