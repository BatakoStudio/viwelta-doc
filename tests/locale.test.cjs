const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../static/locale.js'), 'utf8');

function visit({pathname = '/', languages = ['en-US'], preference = null, blocked = false, query = '', hash = ''} = {}) {
  const result = {redirect: null, cleaned: null, stored: preference};
  const window = {
    location: {
      href: `https://example.com${pathname}${query}${hash}`,
      replace(value) { result.redirect = value; },
    },
    localStorage: {
      getItem() { if (blocked) throw new Error('Storage blocked'); return result.stored; },
      setItem(key, value) { if (blocked) throw new Error('Storage blocked'); result.stored = value; },
    },
    history: {state: null, replaceState(state, title, url) { result.cleaned = url; }},
  };
  vm.runInNewContext(source, {window, navigator: {languages, language: languages[0]}, URL});
  return result;
}

test('Japanese home-page visitors get Japanese with query and fragment preserved', () => {
  assert.equal(visit({languages: ['ja-JP', 'en'], query: '?from=app', hash: '#start'}).redirect, '/ja/?from=app#start');
});
test('English and unsupported languages fall back to English', () => {
  assert.equal(visit({languages: ['en-US', 'ja']}).redirect, null);
  assert.equal(visit({languages: ['fr-FR']}).redirect, null);
});
test('the first supported preferred language wins', () => {
  assert.equal(visit({languages: ['fr', 'ja', 'en']}).redirect, '/ja/');
});
test('manual English preference overrides a Japanese browser', () => {
  assert.equal(visit({languages: ['ja'], preference: 'en'}).redirect, null);
});
test('manual Japanese preference overrides an English browser', () => {
  assert.equal(visit({languages: ['en'], preference: 'ja'}).redirect, '/ja/');
});
test('a language-menu selection is saved and only its control parameter is removed', () => {
  const result = visit({pathname: '/ja/docs/intro', query: '?from=app&persistLocale=true', hash: '#intro'});
  assert.equal(result.stored, 'ja');
  assert.equal(result.cleaned, '/ja/docs/intro?from=app#intro');
  assert.equal(result.redirect, null);
  assert.equal(visit({query: '?persistLocale=true', languages: ['ja']}).stored, 'en');
});
test('explicit Japanese pages never redirect, preventing a locale loop', () => {
  assert.equal(visit({pathname: '/ja/', preference: 'en'}).redirect, null);
  assert.equal(visit({pathname: '/ja/docs/intro', preference: 'en'}).redirect, null);
});
test('shared English deep links keep their language', () => {
  assert.equal(visit({pathname: '/docs/intro', languages: ['ja']}).redirect, null);
  assert.equal(visit({pathname: '/support', languages: ['ja']}).redirect, null);
});
test('blocked storage and an invalid saved preference do not break navigation', () => {
  assert.equal(visit({languages: ['ja'], blocked: true}).redirect, '/ja/');
  assert.equal(visit({languages: ['ja'], preference: 'invalid'}).redirect, '/ja/');
  assert.equal(visit({query: '?persistLocale=true', blocked: true}).redirect, null);
});
test('all guides exist in both languages and both versions', () => {
  const root = path.join(__dirname, '..');
  const guides = fs.readdirSync(path.join(root, 'docs')).filter(file => file.endsWith('.md')).sort();
  assert.equal(guides.length, 15);
  for (const folder of ['versioned_docs/version-1.0', 'i18n/ja/docusaurus-plugin-content-docs/current', 'i18n/ja/docusaurus-plugin-content-docs/version-1.0']) {
    assert.deepEqual(fs.readdirSync(path.join(root, folder)).filter(file => file.endsWith('.md')).sort(), guides);
    for (const guide of guides) {
      const text = fs.readFileSync(path.join(root, folder, guide), 'utf8');
      assert.match(text, /【画像：[^\n】]+】/, `${folder}/${guide} needs an image brief`);
    }
  }
});
