# Makes pretend map data for the tests (the test machine can't reach the free map). NOT the real layout of Palma Sands.
import json, math, sys, os
import mapbox_vector_tile as mvt
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
LAT,LON=2.8790,101.6120; kx=111320*math.cos(math.radians(LAT)); ky=110574
ll=lambda x,z:(LAT-z/ky,LON+x/kx)
ways=[];nodes=[]
def way(t,p): ways.append((t,p))
for i in range(12):
    z=-220+i*40; x1=330 if i<5 else 60
    way({"highway":"residential","name":f"Jalan Palma {i+1}"},[(-200,z),(x1/2-100,z+ (3 if i%3 else 0)),(x1,z)])
way({"highway":"residential","name":"Jalan Palma 20"},[(-200,-260),(-200,260)])
way({"highway":"tertiary","name":"Persiaran Palma","maxspeed":"40","lanes":"2"},[(-320,-300),(-260,-280),(-200,-260),(330,-262),(380,-100)])
way({"highway":"secondary","name":"Persiaran Cove Sentral","maxspeed":"60"},[(-700,-520),(-320,-300),(0,-420),(900,-460)])
way({"highway":"motorway","name":"ELITE"},[(-1400,900),(1400,700)])
way({"highway":"footway"},[(-200,-262),(-150,-330),(0,-350),(150,-330),(330,-262)])
def rect(x,z,w,d): return [(x-w/2,z-d/2),(x+w/2,z-d/2),(x+w/2,z+d/2),(x-w/2,z+d/2),(x-w/2,z-d/2)]
for i in range(30): way({"building":"house","building:levels":"2","addr:housenumber":str(i*2+1),"addr:street":"Jalan Palma 1"},rect(-180+i*6.8,-220+17,6.6,11.5))
way({"building":"retail","building:levels":"4","name":"Townsquare"},rect(560,-560,120,60))
way({"leisure":"park","name":"Central Park"},[(-180,-400),(400,-440),(380,-300),(-180,-290),(-180,-400)])
way({"natural":"water","name":"Lake"},[(0,-400),(120,-410),(160,-370),(60,-350),(0,-400)])
way({"leisure":"playground"},rect(100,110,30,20)); way({"leisure":"pitch","sport":"basketball"},rect(150,110,28,15))
def node(t,x,z): nodes.append((t,x,z))
node({"amenity":"restaurant","name":"Pizza Hut","opening_hours":"10:00-22:00"},540,-580); node({"shop":"convenience","name":"7-Eleven"},590,-540); node({"barrier":"lift_gate"},-230,-270); node({"highway":"bus_stop","name":"Palma Sands"},-120,-415)
for i in range(40): node({"natural":"tree"},-170+i*13,-290)
for i in range(20): node({"highway":"street_lamp"},-190+i*25,-256)
el=[{"type":"way","id":i,"tags":t,"geometry":[dict(zip(("lat","lon"),ll(*q))) for q in p]} for i,(t,p) in enumerate(ways)]+[{"type":"node","id":9000+i,"tags":t,"lat":ll(x,z)[0],"lon":ll(x,z)[1]} for i,(t,x,z) in enumerate(nodes)]
json.dump({"osm3s":{"timestamp_osm_base":"2026-12-30T00:00:00Z"},"elements":el},open(out+"/osm.json","w"))
N=1<<14; tx=lambda lon:(lon+180)/360*N
def ty(lat): s=math.sin(math.radians(lat)); return (.5-math.log((1+s)/(1-s))/(4*math.pi))*N
from shapely.geometry import LineString,Polygon,Point,box
cls={"residential":"minor","footway":"path"}
c0,r0=int(tx(LON)),int(ty(LAT))
for X in range(c0-3,c0+4):
  for Y in range(r0-3,r0+4):
    L={k:[] for k in("transportation","transportation_name","building","water","landuse","poi")}; clip=box(-64,-64,4160,4160)
    g=lambda p:[((tx(ll(*q)[1])-X)*4096,4096-(ty(ll(*q)[0])-Y)*4096) for q in p]
    def add(k,geom,pr):
        q=geom.intersection(clip)
        if not q.is_empty and q.geom_type in("LineString","MultiLineString","Polygon","Point"): L[k].append({"geometry":q,"properties":pr})
    for t,p in ways:
        if "highway" in t:
            add("transportation",LineString(g(p)),{"class":cls.get(t["highway"],t["highway"])})
            if "name" in t: add("transportation_name",LineString(g(p)),{"name":t["name"],"class":"minor"})
        elif "building" in t: add("building",Polygon(g(p)),{"render_height":int(t["building:levels"])*3})
        elif t.get("natural")=="water": add("water",Polygon(g(p)),{"class":"lake"})
    for t,x,z in nodes:
        if "name" in t and "shop" in t or "amenity" in t: add("poi",Point(g([(x,z)])[0]),{"name":t["name"],"class":"shop"})
    L=[{"name":k,"features":v} for k,v in L.items() if v]
    open(f"{out}/{X}_{Y}.pbf","wb").write(mvt.encode(L,default_options={"extents":4096}) if L else b"")
print(len(el))
