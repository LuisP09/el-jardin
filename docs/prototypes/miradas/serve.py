"""Read-only loopback server for the isolated observation prototype."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import argparse
ROOT=Path(__file__).resolve().parents[3];PREFIX='/docs/prototypes/miradas/'
FILES={'index.html','model.mjs','art.mjs','observation.mjs','prototype.mjs','styles.css'}
class Handler(SimpleHTTPRequestHandler):
 extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript','.css':'text/css'}
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
 def do_GET(self):
  path=urlsplit(self.path).path
  if path=='/':self.send_response(302);self.send_header('Location',PREFIX);self.end_headers();return
  if path=='/favicon.ico':self.send_response(204);self.end_headers();return
  allowed=path in ['/gardening.js','/gardening-core.js','/garden-art.js','/miradas.js','/miradas-core.js','/miradas-art.js','/miradas.css'] or path==PREFIX or(path.startswith(PREFIX)and path[len(PREFIX):]in FILES)
  if not allowed:return self.send_error(404)
  return super().do_GET()
 def end_headers(self):self.send_header('Cache-Control','no-store');super().end_headers()
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--port',type=int,default=4432);args=p.parse_args();s=ThreadingHTTPServer(('127.0.0.1',args.port),Handler);print(f'Miradas: http://127.0.0.1:{args.port}/',flush=True)
 try:s.serve_forever()
 except KeyboardInterrupt:pass
 finally:s.server_close()
