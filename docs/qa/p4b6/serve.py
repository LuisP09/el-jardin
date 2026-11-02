"""Loopback-only review of the existing build. No production changes or new saves format."""
import argparse,importlib.util,json
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3]
HERE=Path(__file__).resolve().parent
spec=importlib.util.spec_from_file_location('jardin_qa_baseline',ROOT/'docs/qa/serve-baseline.py')
base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
SHOTS={'320-idle.png','390-selected.png','390-paused.png','390-perched.png','390-safe.png','844-safe-reduced.png'}
FIXTURE={'entered':True,'position':{'x':470,'y':540},'motionPaused':False,'phase2':{'entryMenu':False}}
class Handler(base.Handler):
 extensions_map={**base.Handler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript'}
 def content(self,data,mime):
  self.send_response(200);self.send_header('Content-Type',mime);self.send_header('Content-Length',str(len(data)));self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(data)
 def do_GET(self):
  path=urlsplit(self.path).path
  if path in ['/revision/','/revision/index.html']:
   return self.content((HERE/'index.html').read_bytes(),'text/html;charset=utf-8')
  if path.startswith('/revision/evidence/') and path.removeprefix('/revision/evidence/') in SHOTS:
   f=HERE/'evidence'/path.removeprefix('/revision/evidence/')
   return self.content(f.read_bytes(),'image/png') if f.exists() else self.send_error(404)
  if path=='/revision/iniciar':
   # Only seed an empty, isolated review origin. Existing values are never replaced.
   html='<meta charset="utf-8"><title>Revisión local</title><p id="message">Abriendo la muestra local…</p><script>try{if(localStorage.getItem("isis-game-v2")===null)localStorage.setItem("isis-game-v2",'+json.dumps(json.dumps(FIXTURE))+');location.replace("/?preview=1&qa=world&clear-wings-pilot=1");}catch(e){document.getElementById("message").textContent="No se pudo abrir el almacenamiento de este origen de revisión. No se ha borrado ninguna partida.";}</script>'
   return self.content(html.encode('utf-8'),'text/html;charset=utf-8')
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4372);args=parser.parse_args()
 if not (ROOT/'_site/index.html').exists():raise SystemExit('Ejecuta npm run build primero.')
 server=base.QAServer(('127.0.0.1',args.port),Handler)
 print(f'Revisión B6: http://127.0.0.1:{args.port}/revision/',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
