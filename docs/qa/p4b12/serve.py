"""Loopback review of the QA pilot. Reuses the empty-origin fixture launcher from B6."""
import argparse,importlib.util
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3];HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('jardin_review_b6',ROOT/'docs/qa/p4b6/serve.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
FILES={f'{w}x{h}-{state}.png'for w,h,state in [(320,640,'shelf'),(390,844,'editing'),(412,915,'moving'),(640,320,'reduced'),(844,390,'exit'),(768,1024,'returned')]}
class Handler(base.Handler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path=='/revision/iniciar':
   self.send_response(302);self.send_header('Location','/');self.send_header('Cache-Control','no-store');self.end_headers();return
  if path in ['/revision/','/revision/index.html']:return self.content((HERE/'index.html').read_bytes(),'text/html;charset=utf-8')
  if path.startswith('/revision/evidence/') and path.removeprefix('/revision/evidence/') in FILES:
   f=HERE/'evidence'/path.removeprefix('/revision/evidence/');return self.content(f.read_bytes(),'image/png') if f.exists() else self.send_error(404)
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4422);args=parser.parse_args()
 if not (ROOT/'_site/index.html').exists():raise SystemExit('Ejecuta npm run build primero.')
 server=base.base.QAServer(('127.0.0.1',args.port),Handler);print(f'Integración B12: http://127.0.0.1:{args.port}/revision/',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
