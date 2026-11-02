"""C4: revisión solo loopback, sin reemplazar datos existentes."""
import argparse,importlib.util,json
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3]
spec=importlib.util.spec_from_file_location('review_base',ROOT/'docs/qa/p4b6/serve.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
class Handler(base.Handler):
 def do_GET(self):
  path=urlsplit(self.path).path
  if path in ['/revision/iniciar','/revision/qa']:
   destination='/?preview=1&qa=world&miradas-pilot=1' if path.endswith('/qa') else '/'
   html='<meta charset="utf-8"><title>Miradas · revisión C4</title><p id="message">Abriendo revisión local…</p><script>try{if(localStorage.getItem("isis-game-v2")===null)localStorage.setItem("isis-game-v2",'+json.dumps(json.dumps(base.FIXTURE))+');location.replace('+json.dumps(destination)+');}catch(e){document.getElementById("message").textContent="Almacenamiento no disponible. No se ha borrado ningún dato.";}</script>'
   return self.content(html.encode('utf-8'),'text/html;charset=utf-8')
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4452);args=parser.parse_args();server=base.base.QAServer(('127.0.0.1',args.port),Handler);print(f'C4: http://127.0.0.1:{args.port}/revision/iniciar',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
