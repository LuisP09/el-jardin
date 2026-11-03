"""Read-only loopback server for the isolated leaf print workshop."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit,unquote
import argparse
ROOT=Path(__file__).resolve().parents[3];PREFIX='/docs/prototypes/leaf-prints/'
FILES={'index.html','model.mjs','art.mjs','impressions.mjs','prototype.mjs','styles.css','comparison.html'}
class Handler(SimpleHTTPRequestHandler):
 extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript'}
 def __init__(self,*a,**k):super().__init__(*a,directory=str(ROOT),**k)
 def do_GET(self):
  path=unquote(urlsplit(self.path).path)
  if path in ['/revision/','/revision/index.html']:self.path=PREFIX+'comparison.html';path=PREFIX+'comparison.html'
  parts=path.removeprefix(PREFIX).split('/');image=path.startswith(PREFIX)and len(parts)==2 and parts[0]in ['evidence','evidence-d3']and parts[1].endswith('.png')and '..'not in parts[1]
  if path=='/':self.send_response(302);self.send_header('Location',PREFIX+('?' + urlsplit(self.path).query if urlsplit(self.path).query else ''));self.end_headers();return
  if path=='/favicon.ico':self.send_response(204);self.end_headers();return
  if not(image or path in ['/garden-art.js','/gardening.js','/gardening-core.js','/leaf-prints.js','/leaf-prints-core.js','/leaf-prints-art.js','/leaf-prints.css']or path==PREFIX or(path.startswith(PREFIX)and path[len(PREFIX):]in FILES)):return self.send_error(404)
  return super().do_GET()
 def end_headers(self):self.send_header('Cache-Control','no-store');super().end_headers()
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--port',type=int,default=4472);a=p.parse_args();s=ThreadingHTTPServer(('127.0.0.1',a.port),Handler);print(f'Impresiones: http://127.0.0.1:{a.port}/',flush=True)
 try:s.serve_forever()
 except KeyboardInterrupt:pass
 finally:s.server_close()
