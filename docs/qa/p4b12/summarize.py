"""Summarize saved fictitious QA reports; does not run browsers or access saves."""
from pathlib import Path
import json,hashlib
out=Path(__file__).resolve().parent
reports=[]
def walk(s):
 for spec in s.get('specs',[]):
  for t in spec.get('tests',[]):
   for r in t.get('results',[]):yield spec,t,r
 for child in s.get('suites',[]):yield from walk(child)
for f in sorted(Path('test-results').glob('p4b12-*-results.json')):
 d=json.loads(f.read_text(encoding='utf-8'));cases=[]
 for spec,t,r in walk(d):
  cases.append({'project':t['projectName'],'title':spec['title'],'status':r['status'],'durationMs':r['duration'],'errors':[e.get('message','') for e in r.get('errors',[])]})
 reports.append({'source':str(f),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'stats':d['stats'],'cases':cases})
(out/'results-summary.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2),encoding='utf-8')
for r in reports:print(r['source'],r['stats'])
