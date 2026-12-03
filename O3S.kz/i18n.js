/* OTRI: русская / казахская / английская версия.
   Язык задаётся адресом: ?lang=kz — казахский, ?lang=en — английский, без параметра — русский.
   Перевод подставляется поверх русских шаблонов по словарю i18n-kz.js / i18n-en.js
   (собираются из _build/kz_dict.py и _build/en_dict.py). Фраза без перевода остаётся на русском. */
(function () {
  var q = null;
  try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  var LANG = (q === 'kz' || q === 'en') ? q : 'ru';
  window.OTRI_LANG = LANG;

  function withLang(href, lang) {
    try {
      var u = new URL(href, location.href);
      if (u.origin !== location.origin) return href;
      if (lang && lang !== 'ru') u.searchParams.set('lang', lang); else u.searchParams.delete('lang');
      var out = u.pathname.split('/').pop() + u.search + u.hash;
      return out || './' + u.search + u.hash;
    } catch (e) { return href; }
  }
  window.OTRI_SET_LANG = function (lang) {
    try { localStorage.setItem('otri_lang', lang); } catch (e) {}
    location.href = withLang(location.href, lang);
  };
  if (LANG === 'ru') return;
  document.documentElement.lang = LANG === 'kz' ? 'kk' : 'en';
  // Словарь и перевод грузим только для нерусской версии
  // ?v= — версия из сборки (build_prod.py), чтобы браузер не брал старый словарь из кэша
  var V = window.OTRI_I18N_V ? '?v=' + window.OTRI_I18N_V : '';
  document.write('<script src="i18n-' + LANG + '.js' + V + '"><\/script>');
})();
