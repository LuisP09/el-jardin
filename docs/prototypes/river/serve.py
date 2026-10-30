"""Read-only, loopback-only river study server. Never serves saves or hidden folders."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit
import argparse

ROOT = Path(__file__).resolve().parents[3]

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript'}
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def allowed(self):
        name = unquote(urlsplit(self.path).path).lstrip('/')
        target = (ROOT / name).resolve()
        allowed = target.is_relative_to(ROOT / 'docs' / 'prototypes' / 'river') or (target.parent == ROOT and target.suffix == '.js')
        if not allowed or any(part.startswith('.') for part in Path(name).parts) or target.suffix == '.py':
            self.send_error(404)
            return False
        return True
    def do_GET(self):
        if self.allowed():
            super().do_GET()
    def do_HEAD(self):
        if self.allowed():
            super().do_HEAD()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()
    def log_message(self, *_args):
        pass

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--port', type=int, default=4240)
    args = parser.parse_args()
    server = ThreadingHTTPServer(('127.0.0.1', args.port), Handler)
    print('RIVER_STUDY_READY', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
