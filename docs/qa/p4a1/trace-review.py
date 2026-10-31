"""Inspección de solo lectura de las cuatro trazas ficticias P4-A; no expande referencias delta."""
from pathlib import Path
import hashlib
import json
import re
import zipfile

def visit(node, found):
    if isinstance(node, list):
        if len(node) > 1 and isinstance(node[1], dict) and node[1].get('id') == 'river-avatar':
            found.append(node[1].get('transform'))
        for value in node:
            visit(value, found)
    elif isinstance(node, dict):
        for value in node.values():
            visit(value, found)

results = []
for folder in ['p4a-initial-failures', 'p4a-repeat-failures']:
    for source in (Path('test-results') / folder).rglob('trace.zip'):
        with zipfile.ZipFile(source) as archive:
            events = [json.loads(line) for name in archive.namelist() if name.endswith('.trace') for line in archive.read(name).decode().splitlines()]
        positions = []
        for event in events:
            if event.get('type') != 'frame-snapshot':
                continue
            found = []
            visit(event['snapshot'].get('html'), found)
            for transform in found:
                match = re.search(r'translate\(([^ ]+) ([^)]+)\)', transform or '')
                if match:
                    positions.append({'t': event['snapshot']['timestamp'], 'x': float(match[1]), 'y': float(match[2])})
        results.append({'source': source.as_posix(), 'sha256': hashlib.sha256(source.read_bytes()).hexdigest(), 'positions': positions, 'crashes': [event for event in events if event.get('method') in ['crash', 'crashed']], 'limitations': 'Explicit changed-node snapshots only; not a full timeline or closure/loop state'})
if len(results) != 4:
    raise SystemExit('Faltan trazas históricas; conservar el resumen versionado y no sustituirlo por un resultado incompleto.')
print(json.dumps(results, indent=2))
