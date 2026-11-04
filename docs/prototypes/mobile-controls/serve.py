"""Servidor de solo lectura y lista de archivos explícita para comparación local."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit, unquote
from pathlib import Path
import argparse
ROOT=Path(__file__).resolve().parents[3]
PREFIX='/docs/prototypes/mobile-controls/'
FILES={'leaf-prints.js','leaf-prints-core.js','leaf-prints-art.js','leaf-prints.css','clear-wings.js','clear-wings-core.js','clear-wings.css','miradas.js','miradas-core.js','miradas-art.js','miradas.css','gardening.js','gardening-core.js','garden-art.js'}
class Handler(SimpleHTTPRequestHandler):
 extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript'}
 def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
 def do_GET(self):
  path=unquote(urlsplit(self.path).path)
  if path=='/': self.send_response(302); self.send_header('Location',PREFIX); self.end_headers(); return
  if path=='/favicon.ico': self.send_response(204); self.end_headers(); return
  if path not in {'/'+f for f in FILES} and path not in {PREFIX,PREFIX+'index.html',PREFIX+'study.mjs',PREFIX+'study.css'}: self.send_error(404); return
  super().do_GET()
 def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--host',default='127.0.0.1');parser.add_argument('--port',type=int,default=4562);args=parser.parse_args()
 ThreadingHTTPServer((args.host,args.port),Handler).serve_forever()
