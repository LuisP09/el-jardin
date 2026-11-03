"""Bounded diagnostic runner; unchanged test budgets/assertions, no automatic retries."""
import json, subprocess, sys
from pathlib import Path

root = Path.cwd()
cases = json.loads(Path('docs/qa/p4d7/repetitions.json').read_text(encoding='utf-8-sig'))['remaining']
mode = sys.argv[1] if len(sys.argv) > 1 else 'individual'
folder = Path('docs/qa/p4d8')
folder.mkdir(exist_ok=True)
def line(c):
    return f"[{c['project']}] › {c['file']} › {c['test']}"
if mode == 'individual':
    groups = [(f'individual-{i+1}', [c]) for i,c in enumerate(cases)]
elif mode == 'activity':
    groups = [('catarina', cases[:-1]), ('river', cases[-1:])]
else:
    groups = [(mode, cases)]
for name, rows in groups:
    listing = folder / (name + '.txt')
    if (Path('test-results/p4d8') / name / 'results.json').exists():
        print(name, 'preserved: existing results', flush=True)
        continue
    listing.write_text('\n'.join(map(line, rows))+'\n', encoding='utf-8')
    out = Path('test-results/p4d8') / name
    out.mkdir(parents=True, exist_ok=True)
    with (out/'stdout.txt').open('w', encoding='utf-8') as log:
        run = subprocess.run(['node','node_modules/@playwright/test/cli.js','test','--test-list',listing.as_posix(),'--output='+out.as_posix()+'/artifacts','--trace','on'],stdout=log,stderr=subprocess.STDOUT)
    report = json.loads(Path('test-results/stable/results.json').read_text(encoding='utf-8-sig'))
    (out/'results.json').write_text(json.dumps(report),encoding='utf-8')
    print(name, run.returncode, report['stats'], flush=True)
