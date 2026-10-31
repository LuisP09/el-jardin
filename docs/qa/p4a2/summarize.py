"""Summarize saved P4-A.2 runner reports without rerunning or changing assertions."""
import base64
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
INPUTS = {
    'development': 'p4a2-first-results.json',
    'shellGroup': 'p4a2-group-results.json',
    'edgeGroup': 'p4a2-edge-group-results.json',
    'shellOriginalIsolated': 'p4a2-isolated-original-results.json',
    'shellBIsolated': 'p4a2-isolated-b-results.json',
    'edgeOriginalIsolated': 'p4a2-edge-isolated-original-results.json',
    'edgeBIsolated': 'p4a2-edge-isolated-b-results.json',
    'shellFull': 'p4a2-full-results.json',
    'edgeFull': 'p4a2-edge-full-results.json',
    'known': 'p4a2-known-results.json',
    'adversarial': 'p4a2-adversarial/results.json',
}

def cases(suite):
    for spec in suite.get('specs', []):
        for test in spec['tests']:
            for result in test['results']:
                yield spec, test, result
    for child in suite.get('suites', []):
        yield from cases(child)

summary = {'scope': 'functional clock-driven tests; not native FPS or physical Android', 'runs': {}, 'traceHashes': []}
for label, filename in INPUTS.items():
    path = ROOT / 'test-results' / filename
    if not path.is_file():
        summary['runs'][label] = {'status': 'not yet recorded'}
        continue
    data = json.loads(path.read_text(encoding='utf-8'))
    rows, versions, errors = [], set(), []
    for suite in data['suites']:
        for spec, test, result in cases(suite):
            for annotation in test.get('annotations', []):
                if annotation['type'] == 'browser-version':
                    versions.add(annotation['description'])
            for attachment in result.get('attachments', []):
                if attachment['name'] not in ['river-controlled-clock', 'browser-diagnostics']:
                    continue
                if 'body' in attachment:
                    payload = base64.b64decode(attachment['body'])
                elif Path(attachment.get('path', '')).is_file():
                    payload = Path(attachment['path']).read_bytes()
                else:
                    continue
                value = json.loads(payload)
                if attachment['name'] == 'browser-diagnostics':
                    errors.extend(value.get('errors', []))
                else:
                    rows.append({'title': spec['title'], 'project': test['projectName'], 'status': result['status'], 'durationMs': result['duration'], **value})
    summary['runs'][label] = {'stats': data['stats'], 'versions': sorted(versions), 'browserErrors': errors, 'controlledCases': rows}
for folder in ['p4a2-group-artifacts', 'p4a2-edge-group-artifacts', 'p4a2-full-failures', 'p4a2-edge-full-failures']:
    for path in (ROOT / 'test-results' / folder).rglob('trace.zip'):
        summary['traceHashes'].append({'path': path.relative_to(ROOT).as_posix(), 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
output = ROOT / 'docs/qa/p4a2/validation.json'
output.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print({name: value.get('stats', value) for name, value in summary['runs'].items()})
