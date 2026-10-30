"""QA ficticia en origen aislado: build original con inyección temporal del piloto."""
from pathlib import Path
from urllib.parse import urlsplit
import runpy

REPO = Path(__file__).resolve().parents[3]
qa = runpy.run_path(str(REPO / 'docs/qa/serve-baseline.py'))
BaseHandler = qa['Handler']
BOOT = '''<script type="module">
import {installVegetationPilot} from '/__qa/vegetation.mjs';
for(let i=0;i<100&&!document.querySelector('#luci');i++)await new Promise(r=>setTimeout(r,50));
window.__qaVegetation=installVegetationPilot();
</script>'''

class Handler(BaseHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == '/__qa/vegetation.mjs':
            data = (REPO / 'docs/prototypes/vegetation/pilot.mjs').read_bytes()
            content_type = 'text/javascript;charset=utf-8'
        elif path == '/':
            html = (REPO / '_site/index.html').read_text(encoding='utf-8')
            data = html.replace('</body>', BOOT + '</body>').encode('utf-8')
            content_type = 'text/html;charset=utf-8'
        else:
            return super().do_GET()
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(data)

if __name__ == '__main__':
    if not (REPO / '_site/index.html').exists():
        raise SystemExit('Ejecuta npm run build primero.')
    server = qa['QAServer'](('127.0.0.1', 4226), Handler)
    print('QA ficticia: http://127.0.0.1:4226/qa/world — Mochila > Ajustes > QA', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
