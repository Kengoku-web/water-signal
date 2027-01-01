import osmium,json
class H(osmium.SimpleHandler):
 def way(self,w):
  try:
   n=w.nodes[0]
   if not (74.55<n.lon<74.65 and 42.853<n.lat<42.895):return
   p=[[round((s.lon-74.6)*81650),round((42.87-s.lat)*111100)] for s in w.nodes]
   if len(p)>3:b.append(p[:-1])
  except:pass
b=[]
h=H()
h.apply_file('kg.osm.pbf',locations=True,filters=[osmium.filter.TagFilter(('building','yes'),('building','apartments'),('building','house'),('building','commercial'),('building','residential'),('building','school'),('building','office'),('building','retail'))])
print(len(b))
json.dump(b,open("bld.json","w"),separators=(',',':'))
