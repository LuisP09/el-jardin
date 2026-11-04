"""Opt-in LAN QA: static build + read-only viewport tool, no data collection."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import urlsplit
import argparse,json,re
ROOT=Path(__file__).resolve().parents[3]
BUILD=ROOT/'_site'
TOOL=ROOT/'docs/qa/p5c2b/index.html'
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(BUILD),**kwargs)
 def do_GET(self):
  path=urlsplit(self.path).path
  if path=='/diagnostico':
   content=TOOL.read_bytes();self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(content);return
  if path=='/diagnostico-meta':
   worker=BUILD/'sw.js';data=worker.read_text(encoding='utf-8');version=re.search(r'\$\{CACHE_PREFIX\}([a-f0-9]{16})',data)
   content=json.dumps({'version':version.group(1) if version else None,'buildUtc':datetime.fromtimestamp(worker.stat().st_mtime,timezone.utc).isoformat(),'server':'P5-C2b local'}).encode();self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(content);return
  super().do_GET()
 def end_headers(self):
  self.send_header('Cache-Control','no-store')
  super().end_headers()
 def log_message(self,*args):pass
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--bind',required=True);p.add_argument('--port',type=int,default=4553);a=p.parse_args()
 if not (BUILD/'index.html').is_file():raise SystemExit('Falta el build local')
 server=ThreadingHTTPServer((a.bind,a.port),Handler);print(f'Diagnóstico local: http://{a.bind}:{a.port}/diagnostico',flush=True)
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
