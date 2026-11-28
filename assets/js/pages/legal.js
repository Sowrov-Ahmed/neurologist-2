/* PART 5: legal.js. Scroll-spy for the table of contents on terms.html and privacy.html. */
(function () {
  'use strict';
  var doc = document, win = window;
  var links = Array.prototype.slice.call(doc.querySelectorAll('[data-toc]'));
  var secs = Array.prototype.slice.call(doc.querySelectorAll('[data-section]'));
  if (!links.length || !secs.length) return;
  var wide = win.matchMedia ? win.matchMedia('(min-width:1024px)') : { matches: true };
  var current = null;

  function mark(id) {
    if (id === current) return; current = id;
    links.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      ['text-forest', 'font-bold', 'border-forest', 'bg-white', 'lg:border-forest'].forEach(function (c) { a.classList.toggle(c, on); });
      ['text-ink-soft', 'font-semibold', 'border-ink/15', 'lg:border-transparent'].forEach(function (c) { a.classList.toggle(c, !on); });
      if (on && !wide.matches && a.scrollIntoView) { try { a.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { /* ignore */ } }
    });
  }

  function spy() {
    var line = Math.min(win.innerHeight * 0.3, 240), best = secs[0];
    secs.forEach(function (s) { if (s.getBoundingClientRect().top - line <= 0) best = s; });
    mark(best.id);
  }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; win.requestAnimationFrame(function () { ticking = false; spy(); }); } }
  win.addEventListener('scroll', onScroll, { passive: true });
  win.addEventListener('resize', onScroll);
  spy();
})();
