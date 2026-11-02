"""Loopback review of the QA pilot. Reuses the empty-origin fixture launcher from B6."""
import argparse,importlib.util
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3];HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('jardin_review_b6',ROOT/'docs/qa/p4b6/serve.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
FILES={f'{w}x{h}-{v}.png'for w,h in [(320,640),(390,844),(412,915),(640,320),(844,390),(768,1024)]for v in ['before','after']}
class Handler(base.Handler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path in ['/revision/','/revision/index.html']:return self.content((HERE/'index.html').read_bytes(),'text/html;charset=utf-8')
  if path.startswith('/revision/evidence/') and path.removeprefix('/revision/evidence/') in FILES:
   f=HERE/'evidence'/path.removeprefix('/revision/evidence/');return self.content(f.read_bytes(),'image/png') if f.exists() else self.send_error(404)
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4412);args=parser.parse_args()
 if not (ROOT/'_site/index.html').exists():raise SystemExit('Ejecuta npm run build primero.')
 server=base.base.QAServer(('127.0.0.1',args.port),Handler);print(f'Piloto B11: http://127.0.0.1:{args.port}/revision/',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
