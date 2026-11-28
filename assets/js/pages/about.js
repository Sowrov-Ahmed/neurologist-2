/* PART 2: about page. Credentials timeline line fills as you scroll. */
(function () {
  'use strict';
  var wrap = document.getElementById('timeline'), fill = document.getElementById('timeline-fill');
  if (!wrap || !fill) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;

  function update() {
    ticking = false;
    var r = wrap.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.65 - r.top) / r.height;
    p = Math.max(0, Math.min(1, p));
    fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
  }
  function request() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }

  if (reduce) { fill.style.transform = 'scaleY(1)'; return; }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
})();
