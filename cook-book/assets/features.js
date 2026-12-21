/* search, read progress, offline service worker */
(function () {
  var root = location.pathname.indexOf('/pages/') > -1 ? '../' : '';
  var lang = document.documentElement.lang === 'hi' ? 'hi' : 'en', suf = lang === 'hi' ? '.hi' : '';
  var KEY = 'cshb-read';
  function getRead() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function slugOf(h) { return h.split('/').pop().replace(/(\.hi)?\.html$/, ''); }
  function bind(box) {
    var inp = box.querySelector('input'), res = box.querySelector('.srch__res'), data = null;
    function run() {
      var q = inp.value.trim().toLowerCase();
      if (!q) { res.className = 'srch__res'; return; }
      var out = data.filter(function (d) { return (d.t + ' ' + d.x).toLowerCase().indexOf(q) > -1; }).slice(0, 12);
      res.innerHTML = out.map(function (d) {
                return '<a href="' + root + 'pages/' + d.s + suf + '.html"><b></b><small></small></a>';
      }).join('');
      var as = res.querySelectorAll('a');
      out.forEach(function (d, k) {
        var i = d.x.toLowerCase().indexOf(q);
        as[k].firstChild.textContent = d.t;
        as[k].lastChild.textContent = d.c + (i > -1 ? ' · …' + d.x.slice(Math.max(0, i - 30), i + 60) + '…' : '');
      });
      if (!out.length) res.innerHTML = '<a>—</a>';
      res.className = 'srch__res on';
    }
    inp.addEventListener('input', function () {
      if (data) return run();
      fetch(root + 'assets/search-' + lang + '.json').then(function (r) { return r.json(); }).then(function (j) { data = j; run(); }).catch(function () {});
    });
  }
  function init() {
    var ph = lang === 'hi' ? 'खोजें…' : 'Search lessons…';
    var cover = document.querySelector('.cover .sub');
    if (cover) {
      var d = document.createElement('div'); d.className = 'srch srch--cover';
      d.innerHTML = '<input type="search" placeholder="' + ph + '" aria-label="' + ph + '"><div class="srch__res"></div>';
      cover.parentNode.insertBefore(d, cover.nextSibling); bind(d);
      var n = document.querySelectorAll('.chap li a').length, r = getRead().length;
      var p = document.createElement('p'); p.className = 'readcount';
      p.textContent = '✓ ' + r + ' / ' + n + (lang === 'hi' ? ' पढ़े' : ' read');
      d.parentNode.insertBefore(p, d.nextSibling);
    }
    document.querySelectorAll('.srch:not(.srch--cover)').forEach(bind);
    // read progress
    if (root) {
      var slug = slugOf(location.pathname);
      function check() {
        var h = document.documentElement;
        if (h.scrollTop + h.clientHeight < h.scrollHeight - 40) return;
        var r = getRead();
        if (r.indexOf(slug) < 0) { r.push(slug); try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} }
        document.querySelectorAll('.toc__item').forEach(function (a) {
          if (slugOf(a.getAttribute('href')) === slug && !a.querySelector('.ck')) a.insertAdjacentHTML('beforeend', '<span class="ck">✓</span>');
        });
      }
      document.addEventListener('scroll', check, { passive: true }); check();
    }
    if (/^https?:$/.test(location.protocol) && 'serviceWorker' in navigator) navigator.serviceWorker.register(root + 'sw.js').catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
