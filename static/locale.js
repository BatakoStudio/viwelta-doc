/* Only the home entry point is negotiated; explicit article languages stay stable. */
(function () {
  'use strict';
  var current = new URL(window.location.href);
  var locale = /^\/ja(?:\/|$)/.test(current.pathname) ? 'ja' : 'en';
  var preference = null;
  if (current.searchParams.get('persistLocale') === 'true') {
    try { window.localStorage.setItem('viwelta-docs-locale', locale); } catch (_) {}
    current.searchParams.delete('persistLocale');
    window.history.replaceState(window.history.state, '', current.pathname + current.search + current.hash);
    return;
  }
  // Leave shared deep links and explicitly Japanese URLs in their original language.
  if (current.pathname !== '/') return;
  try { preference = window.localStorage.getItem('viwelta-docs-locale'); } catch (_) {}
  if (preference !== 'en' && preference !== 'ja') {
    preference = 'en';
    var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var index = 0; index < languages.length; index++) {
      var language = languages[index].toLowerCase().split('-')[0];
      if (language === 'ja' || language === 'en') { preference = language; break; }
    }
  }
  if (preference === 'ja') {
    window.location.replace('/ja/' + current.search + current.hash);
  }
}());
