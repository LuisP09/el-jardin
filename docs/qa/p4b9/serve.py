"""Loopback review of the QA pilot. Reuses the empty-origin fixture launcher from B6."""
import argparse,importlib.util
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3];HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('jardin_review_b6',ROOT/'docs/qa/p4b6/serve.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
BEFORE={'320x640-idle.png':'docs/qa/p4b6/evidence/320-idle.png','390x844-plants.png':'docs/qa/p4b6/evidence/390-perched.png','412x915-path.png':'docs/qa/p4b4/shell/evidence/412x915-idle.png','640x320-reduced.png':'docs/qa/p4b4/shell/evidence/640x320-reduced.png','844x390-exit.png':'docs/qa/p4b6/evidence/844-safe-reduced.png','768x1024-moving.png':'docs/qa/p4b4/shell/evidence/768x1024-paused.png'}
class Handler(base.Handler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path in ['/revision/','/revision/index.html']:return self.content((HERE/'index.html').read_bytes(),'text/html;charset=utf-8')
  if path.startswith('/revision/evidence/') and path.removeprefix('/revision/evidence/') in BEFORE:
   f=HERE/'evidence'/path.removeprefix('/revision/evidence/');return self.content(f.read_bytes(),'image/png') if f.exists() else self.send_error(404)
  if path.startswith('/revision/antes/') and path.removeprefix('/revision/antes/') in BEFORE:
   return self.content((ROOT/'docs/qa/p4b7/evidence'/path.removeprefix('/revision/antes/')).read_bytes(),'image/png')
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4392);args=parser.parse_args()
 if not (ROOT/'_site/index.html').exists():raise SystemExit('Ejecuta npm run build primero.')
 server=base.base.QAServer(('127.0.0.1',args.port),Handler);print(f'Piloto B9: http://127.0.0.1:{args.port}/revision/',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
