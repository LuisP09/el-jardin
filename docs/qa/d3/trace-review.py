"""Read-only inspection of fictitious D.2 trace; changed DOM tuples, not all frames."""
from pathlib import Path
import zipfile, json, hashlib, math, re
source=Path('test-results/p3d2-first-failure/river-original-1366/trace.zip')
z=zipfile.ZipFile(source)
events=[json.loads(line) for line in z.read('1-trace.trace').decode().splitlines()]
positions=[]
def visit(node, out):
    if isinstance(node,list):
        if len(node)>1 and isinstance(node[1],dict) and node[1].get('id')=='river-avatar':
            out.append(node[1].get('transform'))
        for value in node: visit(value,out)
    elif isinstance(node,dict):
        for value in node.values(): visit(value,out)
for event in events:
    if event['type']=='frame-snapshot':
        found=[];snap=event['snapshot'];visit(snap.get('html'),found)
        for transform in found:
            match=re.search(r'translate\(([^ ]+) ([^)]+)\)',transform)
            if match:positions.append({'timestamp':snap['timestamp'],'x':float(match[1]),'y':float(match[2])})
press=next(e['startTime'] for e in events if e['type']=='before' and e.get('method')=='keyboardPress' and e.get('params',{}).get('key')=='Enter')
last=positions[-1]
result={'trace':str(source),'sha256':hashlib.sha256(source.read_bytes()).hexdigest(),'method':'explicit changed-node tuples only; delta references not expanded; not a frame-time/FPS sample','EnterTimestamp':press,'targetShell':{'x':170,'y':322},'positions':positions,'lastSnapshot':last,'distanceFromShellAtLastSnapshot':math.hypot(last['x']-170,last['y']-322),'crashEvents':[e for e in events if e.get('method') in ['crash','crashed']],'interpretation':'Avatar moves after Enter; last snapshot remains short of shell. Save is triggered on arrival in riverLoop. Cause of delay indeterminate; no proof of storage loss, ignored Enter, browser crash or environmental root cause.'}
out=Path('docs/qa/d3/evidence');out.mkdir(parents=True,exist_ok=True);(out/'trace-review.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
print('Last avatar:',last,'distance to shell:',result['distanceFromShellAtLastSnapshot'])
