/* aw-nav.js — keeps the page from jumping when you switch between Interviews / Compare / Methodology.
   The header (banner + band) is identical on every page, so we remember how far down you were when you
   clicked a band link and put the next page at the same spot: the band stays exactly where it was.
   No motion: the position is set instantly. */
(function () {
  'use strict';
  var K = 'aw-nav-scroll';
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.aw-band a'); if (!a) return;
    try { sessionStorage.setItem(K, JSON.stringify({ y: window.pageYOffset, t: Date.now() })); } catch (x) { /* private mode */ }
  });
  var v = null;
  try { v = JSON.parse(sessionStorage.getItem(K) || 'null'); sessionStorage.removeItem(K); } catch (e) { v = null; }
  if (!v || !(v.y > 0) || Date.now() - v.t > 10000) return;
  var y = v.y, stop = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, function () { stop = true; }, { passive: true, once: true }); });
  /* hold the page tall enough for the old position while this page's content is still arriving */
  document.body.style.minHeight = (y + window.innerHeight + 200) + 'px';
  function go() { if (!stop) window.scrollTo(0, y); }
  go(); window.addEventListener('load', go);
  [150, 500, 1000, 2000].forEach(function (t) { setTimeout(go, t); });
  setTimeout(function () { document.body.style.minHeight = ''; }, 2600);
})();
