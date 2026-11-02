"""Read saved QA results only. No game data or test execution."""
from pathlib import Path
import json,base64,hashlib,re
ROOT=Path(__file__).resolve().parents[3];OUT=ROOT/'docs/qa/p4b7'
def walk(s):
 for spec in s.get('specs',[]):
  for t in spec['tests']:
   for r in t['results']:yield spec,t,r
 for child in s.get('suites',[]):yield from walk(child)
def selected(a):
 if 'body'in a:return json.loads(base64.b64decode(a['body']))
 if 'path'in a and Path(a['path']).exists():return json.loads(Path(a['path']).read_text(encoding='utf-8'))
 return None
reports=[]
for f in sorted((ROOT/'test-results').glob('p4b7-*-results.json')):
 d=json.loads(f.read_text(encoding='utf-8'));rows=[];metrics=[];errors=[];versions=set()
 for spec,t,r in walk(d):
  for a in t.get('annotations',[]):
   if a.get('type')=='browser-version':versions.add(a['description'])
  row={'project':t['projectName'],'title':spec['title'],'status':r['status'],'durationMs':r['duration'],'errors':[e.get('message','')[:900]for e in r.get('errors',[])]}
  for a in r.get('attachments',[]):
   if a['name']=='browser-diagnostics':
    data=selected(a)
    if data:errors.extend(data['errors'])
   if a['name']in ['B7-integrated-metrics','B7-catarina-measurements','B4-safe-measurements']:metrics.append({'project':t['projectName'],'name':a['name'],'data':selected(a)})
   if a['name']=='trace':
    path=Path(a['path'])
    if f.name=='p4b7-shell-full-results.json':path=ROOT/'test-results/p4b7-shell-full-evidence'/path.parent.name/path.name
    if f.name=='p4b7-shell-acceptance-results.json':path=ROOT/'test-results/p4b7-shell-acceptance-evidence'/path.parent.name/path.name
    row['trace']={'path':str(path),'sha256':hashlib.sha256(path.read_bytes()).hexdigest()if path.exists()else None}
  rows.append(row)
 reports.append({'source':str(f.relative_to(ROOT)),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'stats':d['stats'],'versions':sorted(versions),'browserErrors':errors,'cases':rows,'pilotMetrics':metrics})
(OUT/'runner-summary.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2),encoding='utf-8')
for r in reports:print(Path(r['source']).name,r['stats'])
