// Themes the page from the query string the app passes (see AppLinks.page in the app):
//   lang=en|tr  bg, top, panel, accent, dim, text, muted, monarch = hex without '#'
//   dark=0|1  app=1 (inside the app's web view: no language switch, links keep the look)
//   platform=ios (App Store version: hides Android / Google Play wording)
// Opened in a browser with no parameters, the page follows the device's light/dark setting.
(function () {
  var q = new URLSearchParams(location.search);
  var root = document.documentElement;
  var hex = /^[0-9a-fA-F]{6}$/;
  var vars = { bg: '--bg', top: '--bg-top', panel: '--panel', accent: '--accent', dim: '--accent-dim', text: '--text', muted: '--muted', monarch: '--monarch' };
  var themed = false;
  Object.keys(vars).forEach(function (k) {
    var v = q.get(k);
    if (v && hex.test(v)) { root.style.setProperty(vars[k], '#' + v); themed = true; }
  });
  if (themed) root.dataset.theme = q.get('dark') === '0' ? 'light' : 'dark';


  var lang = (q.get('lang') || navigator.language || 'en').slice(0, 2).toLowerCase();
  if (lang !== 'tr') lang = 'en';
  root.lang = lang;
  if (q.get('app') === '1') root.dataset.app = '1';
  if (q.get('platform') === 'ios') root.dataset.platform = 'ios';

  document.addEventListener('DOMContentLoaded', function () {
    // Links between the pages carry the same look and language.
    document.querySelectorAll('a[data-keep]').forEach(function (a) {
      var p = new URLSearchParams(location.search);
      p.set('lang', root.lang);
      a.href = a.getAttribute('href').split('?')[0] + '?' + p.toString();
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        root.lang = b.dataset.setLang;
        var p = new URLSearchParams(location.search);
        p.set('lang', root.lang);
        history.replaceState(null, '', '?' + p.toString());
        document.querySelectorAll('a[data-keep]').forEach(function (a) {
          a.href = a.getAttribute('href').split('?')[0] + '?' + p.toString();
        });
      });
    });
  });
})();
