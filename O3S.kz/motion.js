/* OTRI: анимации и карусели для всех страниц.
   — блоки плавно появляются при прокрутке (то, что уже на экране, показывается сразу);
   — первый экран мягко «выезжает» при загрузке;
   — [data-carw] > .mcar — карусель: сама листается вбок, свайп, стрелки [data-car-prev]/[data-car-next], точки [data-car-dots];
   — .mstrip — на телефоне ряд карточек листается вбок вместо длинного столбика;
   — карточки и кнопки чуть приподнимаются при наведении, у шапки появляется тень при прокрутке.
   Если в системе включено «уменьшить движение» — анимации и автопрокрутка отключаются. */
(function () {
  var d = document, h = d.documentElement;
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var E = 'cubic-bezier(.2,.7,.2,1)';
  var css = [
    'html{scroll-behavior:smooth}',
    /* появление при прокрутке */
    'html.mo .rv{opacity:0;transform:translateY(28px);transition:opacity .7s ' + E + ',transform .7s ' + E + ';will-change:opacity,transform}',
    'html.mo .rv.rv-in{opacity:1;transform:none}',
    /* первый экран (снимок страницы) */
    '@keyframes mo-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}',
    '@keyframes mo-in{from{opacity:0;transform:scale(1.03)}to{opacity:1;transform:none}}',
    'html.mo #ssr main>section:first-of-type :is(h1,h1+p,span,a),html.mo.no-ssr main>section:first-of-type :is(h1,h1+p,span,a){animation:mo-up .8s ' + E + ' both}',
    'html.mo #ssr main>section:first-of-type h1,html.mo.no-ssr main>section:first-of-type h1{animation-delay:.08s}',
    'html.mo #ssr main>section:first-of-type h1+p,html.mo.no-ssr main>section:first-of-type h1+p{animation-delay:.18s}',
    'html.mo #ssr main>section:first-of-type a,html.mo.no-ssr main>section:first-of-type a{animation-delay:.28s}',
    'html.mo #ssr main>section:first-of-type img,html.mo.no-ssr main>section:first-of-type img{animation:mo-in 1.1s ' + E + ' .1s both}',
    /* наведение */
    'main article,main [data-lift]{transition:transform .35s ' + E + ',box-shadow .35s ' + E + '}',
    '@media(hover:hover){main article:hover,main [data-lift]:hover{transform:translateY(-4px);box-shadow:0 18px 40px #172B3A1F}}',
    'main a[style*="border-radius:999px"],main button[style*="border-radius:999px"]{transition:background-color .2s,color .2s,transform .2s ' + E + ',box-shadow .2s}',
    '@media(hover:hover){main a[style*="border-radius:999px"]:hover,main button[style*="border-radius:999px"]:hover{transform:translateY(-2px);box-shadow:0 10px 24px #058CC533}}',
    'header{transition:box-shadow .3s}html.mo-scrolled header{box-shadow:0 8px 24px #0000001A}',
    /* карусель */
    '.mcar{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}',
    '.mcar::-webkit-scrollbar{display:none}',
    '.mcar>*{min-width:0}.mcar>img{width:auto!important;height:auto!important}',
    '.mcar>*{flex:0 0 74%;scroll-snap-align:center}',
    '@media(min-width:700px){.mcar>*{flex-basis:calc((100% - 12px)/2);scroll-snap-align:start}}',
    '@media(min-width:1100px){.mcar>*{flex-basis:calc((100% - 24px)/3)}}',
    '[data-carw]{position:relative}',
    '[data-car-prev],[data-car-next]{position:absolute;top:calc(50% - 40px);z-index:2;width:48px;height:48px;border-radius:50%;border:0;background:#ffffffE6;color:#172B3A;box-shadow:0 8px 24px #0000002E;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;transition:transform .2s,background-color .2s}',
    '[data-car-prev]{left:10px}[data-car-next]{right:10px}',
    '[data-car-prev]:hover,[data-car-next]:hover{transform:scale(1.08);background:#fff}',
    '@media(max-width:699px){[data-car-prev],[data-car-next]{display:none}}',
    '[data-car-dots]{display:flex;justify-content:center;gap:8px;margin-top:14px}',
    '[data-car-dots] button{width:8px;height:8px;padding:0;border:0;border-radius:99px;background:#C9D6DE;cursor:pointer;transition:width .35s ' + E + ',background-color .35s}',
    '[data-car-dots] button[aria-current]{width:26px;background:#058CC5}',
    /* ряд карточек на телефоне */
    '@media(max-width:699px){.mstrip{display:flex!important;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-left:-16px!important;margin-right:-16px!important;padding:0 16px 4px;scroll-padding:0 16px}',
    '.mstrip::-webkit-scrollbar{display:none}.mstrip>*{flex:0 0 78%;scroll-snap-align:start}}',
    '@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}html.mo .rv{opacity:1!important;transform:none!important;transition:none!important}html.mo *{animation:none!important}}'
  ].join('\n');
  var st = d.createElement('style'); st.id = 'otri-motion'; st.textContent = css; (d.head || h).appendChild(st);
  h.classList.add('mo');

  /* ---------- появление при прокрутке ---------- */
  var SEL = 'main h2,main h3,main section p,main article,main figure,main details,main form,main table,main [data-vcard],main img,main li,main [data-lift],main [data-carw],main .mstrip,footer h2,footer h3';
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  function scan() {
    if (!io || reduce) return;
    var root = d.getElementById('dc-root') || d.body; if (!root) return;
    var vh = innerHeight;
    var els = root.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      /* заголовок или текст внутри карточки — анимируем карточку целиком */
      if (/^(H3|P|LI|IMG)$/.test(el.tagName)) {
        var c = el.parentElement;
        for (var up2 = 0; c && up2 < 3 && c.tagName !== 'SECTION' && c.tagName !== 'MAIN'; up2++, c = c.parentElement) {
          if (/border-radius/.test(c.getAttribute('style') || '') && /(background|border):/.test(c.getAttribute('style') || '')) { el = c; break; }
        }
      }
      if (el.__mo) continue; el.__mo = 1;
      if (el.closest('header')) continue;
      if (el.closest('main>section:first-of-type')) continue;           // первый экран анимируется отдельно
      var up = el.parentElement && el.parentElement.closest('.rv,[data-carw],.mstrip');
      if (up) continue;                                               // внутри уже анимируемого блока
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92 && r.bottom > 0) continue;                // уже на экране — без анимации
      el.classList.add('rv');
      var p = el.parentElement, k = 0;                                 // «лесенка» для карточек в одном ряду
      if (p) for (var c = p.firstElementChild; c && c !== el; c = c.nextElementSibling) k++;
      if (k) el.style.transitionDelay = Math.min(k, 6) * 70 + 'ms';
      io.observe(el);
    }
  }
  /* живая страница подменяет снимок (#ssr) — начинаем, когда подмена произошла */
  var t = 0;
  function later() { if (!t) t = setTimeout(function () { t = 0; ready() && (scan(), cars()); }, 80); }
  function ready() { return !d.getElementById('ssr') || h.classList.contains('dc-live'); }
  function start() {
    if (!d.getElementById('ssr')) h.classList.add('no-ssr');
    new MutationObserver(later).observe(d.body, { childList: true, subtree: true });
    new MutationObserver(later).observe(h, { attributes: true, attributeFilter: ['class'] });
    later();
    var sc = function () { h.classList.toggle('mo-scrolled', scrollY > 8); };
    addEventListener('scroll', sc, { passive: true }); sc();
  }

  /* ---------- карусели ---------- */
  /* текущий слайд — тот, чей центр ближе к центру ленты */
  function idx(tr) {
    if (!tr.children.length) return 0;
    var mid = getComputedStyle(tr.children[0]).scrollSnapAlign.indexOf('center') > -1;
    var r = tr.getBoundingClientRect(), c = mid ? r.left + r.width / 2 : r.left, best = 0, bd = 1e9;
    for (var i = 0; i < tr.children.length; i++) {
      var q = tr.children[i].getBoundingClientRect(), dd = Math.abs((mid ? q.left + q.width / 2 : q.left) - c);
      if (dd < bd) { bd = dd; best = i; }
    }
    var max = tr.scrollWidth - tr.clientWidth;
    if (max > 0 && tr.scrollLeft >= max - 4 && mid) best = tr.children.length - 1;   // докрутили до конца
    return best;
  }
  function go(tr, i) {
    var n = tr.children.length; if (!n) return;
    if (i >= n) i = 0; if (i < 0) i = n - 1;
    var el = tr.children[i], first = tr.children[0];
    var x = el.offsetLeft - first.offsetLeft - (getComputedStyle(el).scrollSnapAlign.indexOf('center') > -1 ? (tr.clientWidth - el.offsetWidth) / 2 : 0);
    var max = tr.scrollWidth - tr.clientWidth;
    if (x >= max - 4 && idx(tr) === n - 1 && i !== 0) x = 0;
    tr.scrollTo({ left: Math.max(0, Math.min(max, x)), behavior: reduce ? 'auto' : 'smooth' });
  }
  function dots(w, tr) {
    var box = w.querySelector('[data-car-dots]'); if (!box) return;
    var n = tr.children.length, max = tr.scrollWidth - tr.clientWidth;
    for (var k = n - 1; k > 0 && tr.children[k - 1].offsetLeft - tr.children[0].offsetLeft >= max - 4 && getComputedStyle(tr.children[0]).scrollSnapAlign.indexOf('center') < 0; k--) n = k;
    if (box.children.length !== n) {
      box.textContent = '';
      for (var i = 0; i < n; i++) { var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', (window.OTRI_LANG === 'en' ? 'Photo ' : 'Фото ') + (i + 1)); b.dataset.carDot = i; box.appendChild(b); }
    }
    var cur = Math.min(idx(tr), n - 1);
    for (var j = 0; j < box.children.length; j++) { if (j === cur) box.children[j].setAttribute('aria-current', 'true'); else box.children[j].removeAttribute('aria-current'); }
  }
  function cars() {
    var ws = d.querySelectorAll('[data-carw]');
    for (var i = 0; i < ws.length; i++) (function (w) {
      var tr = w.querySelector('.mcar'); if (!tr || tr.__car) { if (tr) dots(w, tr); return; } tr.__car = 1;
      var pause = 0, vis = false;
      var hold = function () { pause = Date.now() + 7000; };
      ['pointerdown', 'touchstart', 'wheel', 'focusin'].forEach(function (ev) { tr.addEventListener(ev, hold, { passive: true }); });
      w.addEventListener('mouseenter', function () { pause = Infinity; });
      w.addEventListener('mouseleave', function () { pause = Date.now() + 1500; });
      var raf = 0; tr.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; dots(w, tr); }); }, { passive: true });
      if (io) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: 0.4 }).observe(tr); else vis = true;
      dots(w, tr);
      if (!reduce && w.getAttribute('data-carw') !== 'manual') setInterval(function () {
        if (!vis || d.hidden || Date.now() < pause) return;
        var max = tr.scrollWidth - tr.clientWidth;
        if (tr.scrollLeft >= max - 4) go(tr, 0); else go(tr, idx(tr) + 1);
      }, +(w.getAttribute('data-interval') || 3500));
    })(ws[i]);
  }
  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-car-prev],[data-car-next],[data-car-dot]'); if (!b) return;
    var w = b.closest('[data-carw]'), tr = w && w.querySelector('.mcar'); if (!tr) return;
    e.preventDefault(); tr.dispatchEvent(new Event('pointerdown'));
    if (b.hasAttribute('data-car-dot')) go(tr, +b.getAttribute('data-car-dot'));
    else go(tr, idx(tr) + (b.hasAttribute('data-car-next') ? 1 : -1));
  });

  if (d.body) start(); else d.addEventListener('DOMContentLoaded', start);
})();
