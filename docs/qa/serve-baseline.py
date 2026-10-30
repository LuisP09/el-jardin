"""Servidor de QA local. Solo build y partidas ficticias; nunca usar un puerto con datos reales."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import argparse
import json

ROOT = Path(__file__).resolve().parents[2] / '_site'
SCENARIOS = {'initial', 'world', 'river', 'blocked', 'reduced', 'home'}

class QAServer(ThreadingHTTPServer):
    # Concurrent browser contexts request many static modules/styles at once.
    request_queue_size = 128

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        path = urlsplit(self.path).path
        if not path.startswith('/qa/'):
            return super().do_GET()
        scenario = path.removeprefix('/qa/')
        if scenario not in SCENARIOS:
            return self.send_error(404)
        game = {
            'entered': scenario != 'initial', 'position': {'x': 470, 'y': 540},
            'plots': {'flowers': [{'type': 'sunflower', 'stage': 3}], 'daisies': []},
            'keepsakes': ['leaf'], 'motionPaused': scenario == 'reduced',
            'phase2': {
                'entryMenu': scenario == 'home', 'ducks': 2,
                'journal': {
                    'entries': [{'id': 'qa-note', 'title': 'Nota de referencia',
                                 'text': 'Texto ficticio para la auditoría visual.',
                                 'created': '2026-10-28', 'updated': '2026-10-28'}],
                    'draft': {'id': None, 'title': 'Borrador de prueba', 'text': 'Solo datos ficticios.'}},
                'souvenirs': {'owned': ['light:luci'], 'placed': []},
                'retreat': {'anchor': {'x': 520, 'y': 550}}}}
        if scenario == 'river':
            game['position'] = {'x': 2650, 'y': 1480}
        raw = '{ficticio corrupto' if scenario == 'blocked' else json.dumps(game)
        pilot = '&river-pilot=1' if scenario == 'river' and parse_qs(urlsplit(self.path).query).get('river-pilot') == ['1'] else ''
        html = ('<meta charset="utf-8"><script>localStorage.setItem("isis-game-v2",' +
                json.dumps(raw) + ');localStorage.setItem("jardin-flores","[]");'
                'localStorage.setItem("isis-peliculas","[]");'
                'location.replace("/?preview=1&qa=' + scenario + pilot + '");</script>')
        self.send_response(200)
        self.send_header('Content-Type', 'text/html;charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(html.encode('utf-8'))

    def log_message(self, *_args):
        pass  # No textos de partidas, URLs de usuario o logs personales.

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=4203)
    args = parser.parse_args()
    if not (ROOT / 'index.html').is_file():
        raise SystemExit('Ejecuta npm run build desde la raíz antes de servir QA.')
    server = QAServer(('127.0.0.1', args.port), Handler)
    print(f'QA ficticia: http://127.0.0.1:{args.port}/qa/initial', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
