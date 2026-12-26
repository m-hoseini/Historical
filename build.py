"""Rebuild the single-file atlas from the checked JSON tables. Python 3, standard library only."""
from pathlib import Path
import base64, json, math, csv, re
root = Path(__file__).resolve().parent
read = lambda name: (root/name).read_text(encoding="utf-8-sig")
load = lambda name: json.loads(read("data/"+name+".json"))
pack = lambda obj: json.dumps(obj, ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
asset = lambda name: base64.b64encode((root/'assets'/name).read_bytes()).decode()
tables=sum((load(file) for file in ["issawi","trade","early","koucheh","measures"]),[])
places=load("places")
places.update({"Iran":[53.5,32.5],"Turkey":[35.1,39],"Egypt":[29.9,26.5]})
classes=load("classifications")|load("tradecodes")
priority=["city-pop","prices-1900","k-urban-budget","mashhad-wages","customs-weight","london-qeran","route-distance","k-telephones","k-tehran-wages","k-food-spending","k-rural-budget","grain-z","tobacco-crop"]
tables.sort(key=lambda d:priority.index(d['id']) if d['id'] in priority else 100)
sources={'k':'اقتصاد کوچه','i':'تاریخ اقتصادی ایران، عصر قاجار'}
count=0
ids=set()
codes=set()
def spell(s):return s.replace("qeran","qiran").replace("Qeran","Qiran") if isinstance(s,str) else s
def pair(x):return x if isinstance(x,list) else [x,x]
def getitem(d,key,j):return d[key][j] if d.get(key) else None
def clean(T):
 global count
 key=T['id']
 assert key not in ids and re.fullmatch(r'[a-zA-Z0-9_-]+',key),key
 ids.add(key)
 if key.startswith('regional-'):
  if key=='regional-consumption':
   T['cols'],T['rows']=[r[:2] for r in T['rows']],[country+[r[j+2] for r in T['rows']] for j,country in enumerate(T['cols'])]
   T['colCodes']=T.pop('codes')
   T['label']=['Country','کشور']
  assert [r[0].split()[0] for r in T['rows']]==['Iran','Egypt','Turkey']
  T['places']=['Iran','Egypt','Turkey']
  T['regional']=True
  if key in ('regional-cereals','regional-cotton'):T['period']=['1934–38 to 1964–67','۱۹۳۴–۳۸ تا ۱۹۶۴–۶۷']
 if key in ('k-wheat','k-rice','k-pahlavi-coin'):T['type']='line'
 if key in ('k-construction-retail','k-postwar-textiles','k-constitutional-prices'):T['type']='range'
 if key in ('sterling-early','sterling-quotes','sterling-means','k-sterling'):T['type']='scatter'
 if key=='city-pop':
  T['pdfByColumn']=[57,66]
  T['pagesByColumn']=['40–41','49']
 n,m=len(T['rows']),len(T['cols'])
 assert n and m and 1<=T['pdf']<=(296 if T['source']=='k' else 661)
 for field in ['period','label','note','unit','title']:
  assert len(T[field])==2 and all(T[field]),(key,field)
  T[field][0]=spell(T[field][0])
 for col in T['cols']:
  if type(col)==list: col[0]=spell(col[0])
 for row in T['rows']+T.get('totals',[]):
  assert len(row)==m+2 and row[0] and row[1],(key,row)
  row[0]=spell(row[0])
  for x in row[2:]:
   if x is not None:assert isinstance(x,(int,float)) and math.isfinite(x),(key,x)
 for field,expected in [('codes',n),('colCodes',m),('places',n),('routes',n),('sourceByColumn',m),('pagesByColumn',m),('pdfByColumn',m)]:
  if T.get(field):assert len(T[field])==expected,(key,field)
 for field in ['codes','colCodes']:
  if not any(T.get(field,[])):T.pop(field,None)
  codes.update(c for c in T.get(field,[]) if c)
 if key=='provincial-revenue':
  T['places']='Isfahan Shiraz Kerman Yazd Sari Rasht Qazvin Zanjan Tabriz Sanandaj Mashhad Gorgan Kermanshah Ahvaz Borujerd Golpayegan Kashan Qom Tehran Hamadan'.split()
  T['note'][0]+=' Points indicate representative cities within the historical areas.'
  T['note'][1]+=' مکان هر نشان، شهری در محدودهٔ ناحیهٔ تاریخی است.'
 if T['type']=='map' and not T.get('places'):T['places']=[r[0] for r in T['rows']]
 for city in T.get('places',[])+sum(T.get('routes',[]),[]):
  assert city is None or city in places,(key,city)
 count+=sum(v is not None for row in T['rows'] for v in row[2:])
for d in tables:clean(d)
assert not codes-classes.keys(),codes-classes.keys()
print(len(tables),"datasets",count,"numeric cells outside totals",len(codes),"codes")
print(' '.join(sorted(codes)))
with (root/'Iran-data.csv').open('w',encoding='utf-8-sig',newline='') as out:
 writer=csv.writer(out)
 writer.writerow('dataset_id topic title_en title_fa period_en period_fa row_en row_fa column_en column_fa value unit_en unit_fa code code_label_en code_label_fa row_type book printed_pages pdf_page place longitude latitude destination note_en note_fa'.split())
 for d in tables:
  for i,r in enumerate(d['rows']+d.get('totals',[])):
   detail=i<len(d['rows'])
   pt=(getitem(d,'places',i) or (getitem(d,'routes',i) or [None])[0]) if detail else None
   dest=getitem(d,'routes',i)[1] if detail and d.get('routes') else None
   for j,val in enumerate(r[2:]):
    code=getitem(d,'codes',i) if detail else None
    code=code or getitem(d,'colCodes',j)
    writer.writerow([d['id'],d['topic'],*d['title'],*d['period'],*r[:2],*pair(d['cols'][j]),val,*d['unit'],code,*classes.get(code,['','']),'item' if detail else 'total',sources[getitem(d,'sourceByColumn',j) or d['source']],getitem(d,'pagesByColumn',j) or d['pages'],getitem(d,'pdfByColumn',j) or d['pdf'],pt,*places.get(pt,[None,None]),dest,*d['note']])
html=read('template.html').replace('/*CSS*/',read('style.css')).replace('/*APP*/',read('atlas.js'))
html=html.replace('/*DATA*/',pack(tables)).replace('/*PLACES*/',pack(places)).replace('/*CODES*/',pack(classes))
html=html.replace('/*BOOKS*/',pack({k:next(p.name for p in root.glob('*.pdf') if p.name.startswith(prefix)) for k,prefix in [('k','اقتصاد-کوچه'),('i','تاریخ-اقتصادی')]}))
for name in ['vazirmatn.woff2','source-serif-4.woff2','dm-sans.woff2','terrain.webp','region.webp','international.webp','panorama.png']:
 html=html.replace('@@'+name,asset(name))
html=html.replace('/*LICENSES*/','\n'.join(read('assets/'+font+'-license.txt') for font in ['dmsans','sourceserif4','vazirmatn']))
(root/'index.html').write_text(html,encoding='utf-8')


