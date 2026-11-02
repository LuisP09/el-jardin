"""Condense saved desktop instrumentation; never infer FPS or Android results."""
from pathlib import Path
import json, statistics, hashlib
out=Path(__file__).resolve().parent
def stats(values):
 return dict(min=min(values),median=statistics.median(values),max=max(values))
summary={'limits':'Three runs/state/channel. Local nominal500ms windows; CDP spans also include tracing IO. Full-page overlapping events are not component self-time or FPS. Not Android. B7 node counts are structural reference only, not a controlled timing A/B.','channels':{}}
for channel in ['shell','edge']:
 d=json.loads((out/f'profile-{channel}.json').read_text(encoding='utf-8'))
 states={}
 for state in sorted({s['state'] for s in d['samples']}):
  rows=[s for s in d['samples'] if s['state']==state]
  states[state]={'runs':len(rows),'structure':rows[0]['structure'],'localWindowMs':stats([s['observed']['elapsedMs'] for s in rows]),'mutations':[s['observed'] for s in rows]}
  for key in ['ScriptDuration','RecalcStyleDuration','LayoutDuration']:
   states[state][key+'Ms']=stats([s['delta'][key]*1000 for s in rows])
  for key in ['Paint','Layerize']:
   states[state][key+'Ms']=stats([s['timeline'][key]['totalMs'] for s in rows])
  states[state]['heapDeltaBytes']=stats([s['delta']['JSHeapUsedSize'] for s in rows])
 traces=[{'path':s['trace'],'sha256':hashlib.sha256(Path(s['trace']).read_bytes()).hexdigest()} for s in d['samples']]
 summary['channels'][channel]={'browser':d['browser'],'environment':d['environment'],'foreground':d['foreground'],'states':states,'cleanup':[{'round':s['round'],'roots':s['roots'],'animations':s['animations'],'listenersMatch':s['listenersMatch']} for s in d['cleanup']],'errors':d['errors'],'traces':traces}
(out/'profile-summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding='utf-8')
print('Saved',len(summary['channels']),'channels')
