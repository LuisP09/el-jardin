"""Vista de revisión local C.3: build ficticio y galería de evidencia, sin publicación."""
import argparse
import importlib.util
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('baseline', HERE.parent / 'serve-baseline.py')
base = importlib.util.module_from_spec(spec)
spec.loader.exec_module(base)

class Handler(base.Handler):
    def do_GET(self):
        path = base.urlsplit(self.path).path
        if path.startswith('/comparison/'):
            relative = path.removeprefix('/comparison/') or 'index.html'
            target = (HERE / relative).resolve()
            if not target.is_relative_to(HERE) or not target.is_file():
                return self.send_error(404)
            if target.suffix not in {'.html', '.png', '.json'}:
                return self.send_error(404)
            content = target.read_bytes()
            self.send_response(200)
            self.send_header('Content-Type', self.guess_type(str(target)))
            self.send_header('Content-Length', str(len(content)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            return self.wfile.write(content)
        return super().do_GET()

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int, default=4250)
    args = parser.parse_args()
    if not (base.ROOT / 'index.html').is_file():
        raise SystemExit('Ejecuta npm run build primero.')
    server = base.QAServer(('127.0.0.1', args.port), Handler)
    print(f'QA C.3: http://127.0.0.1:{args.port}/comparison/', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
