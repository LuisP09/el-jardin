"""Revisión local ficticia. B.7 retiró la inyección y el selector QA de B.6."""
from pathlib import Path
import runpy

REPO = Path(__file__).resolve().parents[3]
qa = runpy.run_path(str(REPO / 'docs/qa/serve-baseline.py'))

if __name__ == '__main__':
    if not (REPO / '_site/index.html').exists():
        raise SystemExit('Ejecuta npm run build primero.')
    server = qa['QAServer'](('127.0.0.1', 4226), qa['Handler'])
    print('Revisión ficticia B.7: http://127.0.0.1:4226/qa/world — sin selector QA', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
