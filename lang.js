(function () {
  var STORAGE_KEY = 'setaside_legal_lang';
  document.documentElement.classList.add('js');

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('lang');
    if (q === 'en' || q === 'pl') return q;

    var hash = window.location.hash.replace('#', '');
    if (hash === 'pl' || hash.indexOf('pl-') === 0) return 'pl';
    if (hash === 'en' || hash.indexOf('en-') === 0) return 'en';

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pl') return saved;
    } catch (e) {}

    return 'en';
  }

  function applyLang(lang, persist) {
    var sections = document.querySelectorAll('[data-lang]');
    if (!sections.length) return;

    sections.forEach(function (el) {
      var match = el.getAttribute('data-lang') === lang;
      el.hidden = !match;
    });

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.documentElement.lang = lang;

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    }
  }

  function init() {
    var initial = detectInitialLang();
    applyLang(initial, false);

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-set-lang');
        applyLang(next, true);
      });
    });

    window.addEventListener('hashchange', function () {
      var hash = window.location.hash.replace('#', '');
      if (hash === 'pl' || hash.indexOf('pl-') === 0) {
        applyLang('pl', true);
      } else if (hash === 'en' || hash.indexOf('en-') === 0) {
        applyLang('en', true);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
