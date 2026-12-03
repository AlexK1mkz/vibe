#!/usr/bin/env python3
"""Проверка перевода: открывает страницы на нужном языке и печатает фразы, оставшиеся на русском.
Запуск (из папки O3S.kz):  python3 _build/i18n_check.py . en   (или kz)
Нужны playwright + chromium (переменная CHROME — путь к браузеру, как для build_prod.py)."""
import os, sys, json, time, subprocess
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
LANG = sys.argv[2] if len(sys.argv) > 2 else 'en'
CHROME = os.environ.get('CHROME', '/opt/pw-browsers/chromium')
PAGES = ['index.html', 'catalog.dc.html', 'contacts.dc.html', 'dental.dc.html', 'rent.dc.html', 'brt.dc.html',
         'meditation.dc.html', 'o3s-16.dc.html', 'o3s-16.dc.html?m=s-40', 'o3s-16.dc.html?m=s-250',
         'recirculator.dc.html', 'recirculator.dc.html?m=desktop-60']
JS = r"""() => {
  document.querySelectorAll('details').forEach(x => x.open = true);
  const out = new Set(), cyr = /[А-Яа-яЁё]/, kk = /[ӘәҒғҚқҢңӨөҰұҮүҺһІі]/;
  const skip = el => !el || el.closest('x-dc,#ssr,script,style');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const t = n.textContent.trim(); if (cyr.test(t) && !skip(n.parentElement)) out.add(t); }
  document.querySelectorAll('[alt],[placeholder],[aria-label],[title]').forEach(e => {
    if (skip(e)) return;
    ['alt', 'placeholder', 'aria-label', 'title'].forEach(a => { const v = e.getAttribute(a); if (v && cyr.test(v)) out.add(v); });
  });
  return [...out].filter(t => LANG !== 'kz' || !kk.test(t));
}""".replace('LANG', json.dumps(LANG))

srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8766', '--bind', '127.0.0.1'], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
left = {}
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME)
        for page in PAGES:
            ctx = b.new_context(viewport={'width': 1440, 'height': 900}); pg = ctx.new_page()
            def route(r):
                u = r.request.url
                if 'unpkg.com/react-dom' in u: return r.fulfill(path=os.path.join(ROOT, 'vendor/react-dom.production.min.js'), content_type='application/javascript')
                if 'unpkg.com/react@' in u: return r.fulfill(path=os.path.join(ROOT, 'vendor/react.production.min.js'), content_type='application/javascript')
                return r.continue_() if u.startswith('http://127.0.0.1') else r.abort()
            pg.route('**/*', route)
            url = f"http://127.0.0.1:8766/{page}{'&' if '?' in page else '?'}lang={LANG}"
            pg.goto(url, wait_until='networkidle'); time.sleep(2.5)
            for t in pg.evaluate(JS): left.setdefault(t, []).append(page)
            ctx.close()
        b.close()
finally:
    srv.terminate()
print(json.dumps({k: sorted(set(v)) for k, v in left.items()}, ensure_ascii=False, indent=1))
print(f'# не переведено: {len(left)}', file=sys.stderr)
