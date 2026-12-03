#!/usr/bin/env python3
"""Локальный просмотр сайта с короткими адресами, как на otri.kz (.htaccess):
/catalog → catalog.dc.html, /otri-s-36 → o3s-16.dc.html, /otri-desktop-60 → recirculator.dc.html.
Запуск из папки O3S.kz: python _build/serve.py 8790"""
import http.server, os, re, sys
PAGES = r'(catalog|contacts|dental|rent|brt|meditation)'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = path.split('?', 1)[0].split('#', 1)[0]
        if re.fullmatch('/' + PAGES, p): path = p + '.dc.html'
        elif re.fullmatch(r'/otri-s-\d+', p): path = '/o3s-16.dc.html'
        elif re.fullmatch(r'/otri-desktop-\d+', p): path = '/recirculator.dc.html'
        return super().translate_path(path)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8790), H).serve_forever()
