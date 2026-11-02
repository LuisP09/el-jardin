"""Revisión C2 loopback: activa el piloto y solo inicializa un origen vacío con datos ficticios."""
import argparse,importlib.util,json
from pathlib import Path
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[3]
spec=importlib.util.spec_from_file_location('review_base',ROOT/'docs/qa/p4b6/serve.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
class Handler(base.Handler):
 def do_GET(self):
  if urlsplit(self.path).path=='/revision/iniciar':
   html='<meta charset="utf-8"><title>Miradas de cerca · revisión local</title><p id="message">Abriendo el jardín de revisión…</p><script>try{if(localStorage.getItem("isis-game-v2")===null)localStorage.setItem("isis-game-v2",'+json.dumps(json.dumps(base.FIXTURE))+');location.replace("/?preview=1&qa=world&miradas-pilot=1");}catch(e){document.getElementById("message").textContent="Almacenamiento no disponible. No se ha borrado ningún dato.";}</script>'
   return self.content(html.encode('utf-8'),'text/html;charset=utf-8')
  return super().do_GET()
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--port',type=int,default=4442);args=parser.parse_args()
 server=base.base.QAServer(('127.0.0.1',args.port),Handler);print(f'Miradas C2: http://127.0.0.1:{args.port}/revision/iniciar',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
