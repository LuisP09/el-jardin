"""Extract only fictitious river counters/booleans and runner outcomes; never copy saves."""
from pathlib import Path
import json,base64,hashlib,statistics,subprocess
ROOT=Path(__file__).resolve().parents[3]
OUT=ROOT/'docs/qa/p4b5'
def walk(s):
 for spec in s.get('specs',[]):
  for test in spec['tests']:
   for result in test['results']:yield spec,test,result
 for child in s.get('suites',[]):yield from walk(child)
def attachment(a):
 if 'body'in a:return json.loads(base64.b64decode(a['body']))
 if 'path'in a and Path(a['path']).exists():return json.loads(Path(a['path']).read_text(encoding='utf-8'))
 return None
reports=[]
for path in sorted((ROOT/'test-results').glob('p4b5-*-results.json')):
 data=json.loads(path.read_text(encoding='utf-8'));cases=[]
 for spec,test,result in walk(data):
  selected=[]
  for a in result.get('attachments',[]):
   if a['name'] in ['river-controlled-clock','native-pause-readiness','browser-diagnostics']:
    try:selected.append({'name':a['name'],'data':attachment(a)})
    except Exception as e:selected.append({'name':a['name'],'unreadable':type(e).__name__})
  cases.append({'title':spec['title'],'project':test.get('projectName'),'status':result['status'],'durationMs':result['duration'],'retry':result.get('retry',0),'errors':[e.get('message','')[:1200] for e in result.get('errors',[])],'selectedAttachments':selected})
 reports.append({'file':path.relative_to(ROOT).as_posix(),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'stats':data.get('stats'),'runnerErrors':[e.get('message','')[:1200] for e in data.get('errors',[])],'channel':data.get('config',{}).get('metadata',{}),'browserVersions':sorted({a['description'] for spec,t,r in walk(data) for a in t.get('annotations',[]) if a.get('type')=='browser-version'}),'cases':cases})
(OUT/'runner-summary.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2),encoding='utf-8')
probes=[]
for directory in sorted((ROOT/'test-results').glob('p4b5-probe-*')):
 if not directory.is_dir():continue
 for path in directory.glob('*.jsonl'):
  events=[json.loads(x) for x in path.read_text(encoding='utf-8').splitlines()];runs=[x for x in events if x['event']=='run-end'];finish=[x for x in events if x['event']=='finish']
  if not runs:continue
  times=[x['runRealMs'] for x in runs];ordered=sorted(times);state=runs[-1].get('state',{})
  probes.append({'path':path.relative_to(ROOT).as_posix(),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'runs':len(runs),'runRealMs':{'median':statistics.median(times),'p95':ordered[min(len(ordered)-1,int(len(ordered)*.95))],'sum':sum(times),'max':max(times)},'lastControlled':state,'lastState':finish[-1] if finish else None,'limits':'First instrument revisions have zero independent frame counts; use original __riverClock. Before final-v3 probe includes a route-empty pauseAt jump. Compare active deltas, not lifetime totals.'})
(OUT/'probe-summary.json').write_text(json.dumps(probes,ensure_ascii=False,indent=2),encoding='utf-8')
for r in reports:print(Path(r['file']).name,r['stats'])
