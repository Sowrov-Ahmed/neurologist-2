/* SHARED FILE: assets/js/core.js (motion engine). Never edit.
   Parallax, scroll reveal, counters, magnetic buttons, scroll progress, back-to-top, toast, year.
   Effects use inline transform/opacity set from JS, so they work with the Tailwind CDN and the page
   stays a normal static page if this file fails to load.
   RULE: never put Tailwind translate/scale/rotate classes on an element that has data-parallax;
   wrap it in a plain div instead. */
(function () {
  'use strict';
  var doc = document, win = window;
  var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var fine = !!(win.matchMedia && win.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var hasIO = 'IntersectionObserver' in win;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var num = function (v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; };

  /* ---------- PARALLAX ----------
     data-parallax="0.15"        vertical speed. +value lags behind scroll (depth); -value moves faster.
     data-parallax-x="0.1"       optional horizontal drift.
     data-parallax-scale="0.08"  optional zoom that peaks when the parent is centred in the viewport.
     data-parallax-fade          optional: fades out as the parent leaves through the top.
     The offset is measured from the element's PARENT, so put layers inside a relative/overflow-hidden wrapper. */
  var pmap = new Map(), pvis = new Set(), pio = null, ticking = false;
  function initParallax() {
    if (reduce) return;
    var fresh = $$('[data-parallax],[data-parallax-x]').filter(function (el) { return !el.__px; });
    if (!fresh.length) return;
    fresh.forEach(function (el) {
      el.__px = 1; el.style.willChange = 'transform';
      var p = el.parentElement || el; if (!pmap.has(p)) pmap.set(p, []); pmap.get(p).push(el);
    });
    if (hasIO) {
      if (!pio) {
        pio = new IntersectionObserver(function (es) {
          es.forEach(function (e) { (pmap.get(e.target) || []).forEach(function (el) { e.isIntersecting ? pvis.add(el) : pvis.delete(el); }); });
          request();
        }, { rootMargin: '30% 0px 30% 0px' });
        win.addEventListener('scroll', request, { passive: true });
        win.addEventListener('resize', request);
      }
      pmap.forEach(function (arr, p) { if (!p.__po) { p.__po = 1; pio.observe(p); } });
    } else {
      fresh.forEach(function (el) { pvis.add(el); });
      win.addEventListener('scroll', request, { passive: true });
    }
    request();
  }
  function request() { if (!ticking) { ticking = true; win.requestAnimationFrame(update); } }
  function update() {
    ticking = false;
    var vh = win.innerHeight, k = win.innerWidth < 768 ? 0.55 : 1;
    pvis.forEach(function (el) {
      var p = el.parentElement || el, r = p.getBoundingClientRect();
      var off = (r.top + r.height / 2) - vh / 2;
      var y = -off * num(el.dataset.parallax, 0) * k, x = -off * num(el.dataset.parallaxX, 0) * k;
      var sc = num(el.dataset.parallaxScale, 0), t = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      if (sc) t += ' scale(' + (1 + Math.max(0, 1 - Math.abs(off) / (vh * 0.9 + r.height / 2)) * sc).toFixed(4) + ')';
      el.style.transform = t;
      if (el.hasAttribute('data-parallax-fade')) el.style.opacity = Math.max(0, Math.min(1, 1 + r.top / (vh * 0.7))).toFixed(3);
    });
  }

  /* ---------- REVEAL ----------
     data-reveal="up|down|left|right|fade|zoom|mask"   data-delay="120" (ms)
     data-stagger="90" on a PARENT staggers all its direct children (optional data-reveal-child="left"). */
  function hidden(kind) {
    switch (kind) {
      case 'left': return { t: 'translate3d(-48px,0,0)' };
      case 'right': return { t: 'translate3d(48px,0,0)' };
      case 'down': return { t: 'translate3d(0,-40px,0)' };
      case 'zoom': return { t: 'scale(0.94)' };
      case 'fade': return {};
      case 'mask': return { c: 'inset(0 0 100% 0)', keepOpacity: 1 };
      default: return { t: 'translate3d(0,44px,0)' };
    }
  }
  function initReveal() {
    $$('[data-stagger]').forEach(function (p) {
      if (p.__st) return; p.__st = 1;
      var step = num(p.dataset.stagger, 90);
      Array.prototype.forEach.call(p.children, function (c, i) {
        if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', p.dataset.revealChild || 'up');
        if (!c.hasAttribute('data-delay')) c.setAttribute('data-delay', String(i * step));
      });
    });
    if (reduce || !hasIO) return;
    var els = $$('[data-reveal]').filter(function (el) { return !el.__rv; });
    if (!els.length) return;
    els.forEach(function (el) {
      el.__rv = 1; var h = hidden(el.dataset.reveal), d = num(el.dataset.delay, 0);
      if (!h.keepOpacity) el.style.opacity = '0';
      if (h.t) el.style.transform = h.t;
      if (h.c) el.style.clipPath = h.c;
      el.style.transition = 'opacity 1s cubic-bezier(.16,1,.3,1) ' + d + 'ms, transform 1.1s cubic-bezier(.16,1,.3,1) ' + d + 'ms, clip-path 1.3s cubic-bezier(.16,1,.3,1) ' + d + 'ms';
    });
    function show(el) {
      el.style.opacity = '1'; el.style.transform = 'translate3d(0,0,0)'; if (el.dataset.reveal === 'mask') el.style.clipPath = 'inset(0 0 0 0)';
      setTimeout(function () { el.style.transition = ''; el.style.opacity = ''; el.style.transform = ''; el.style.clipPath = ''; }, 1500 + num(el.dataset.delay, 0));
    }
    var opts = { threshold: 0.12, rootMargin: '0px 0px -6% 0px' };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); show(e.target); });
    }, opts);
    /* A fully clipped element (clip-path inset 100%) never reports as intersecting, so mask reveals are
       triggered by their parent instead. */
    var hosts = new Map();
    var mio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; mio.unobserve(e.target); (hosts.get(e.target) || []).forEach(show); });
    }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) {
      if (el.dataset.reveal === 'mask' && el.parentElement) {
        var p = el.parentElement; if (!hosts.has(p)) { hosts.set(p, []); mio.observe(p); } hosts.get(p).push(el);
      } else io.observe(el);
    });
  }

  /* ---------- COUNTERS ---------- <span data-count="18000" data-suffix="+" data-prefix="" data-decimals="0"></span> */
  function fmt(el, v) { var d = num(el.dataset.decimals, 0); return (el.dataset.prefix || '') + v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || ''); }
  function initCounters() {
    var els = $$('[data-count]').filter(function (el) { return !el.__ct; });
    els.forEach(function (el) { el.__ct = 1; el.textContent = fmt(el, (reduce || !hasIO) ? num(el.dataset.count, 0) : 0); });
    if (reduce || !hasIO) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        var el = e.target, to = num(el.dataset.count, 0), t0 = null;
        (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1800); el.textContent = fmt(el, p < 1 ? to * (1 - Math.pow(1 - p, 4)) : to); if (p < 1) win.requestAnimationFrame(step); })(performance.now());
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- MAGNETIC ---------- data-magnetic on buttons (desktop only) */
  function initMagnetic() {
    if (reduce || !fine) return;
    $$('[data-magnetic]').forEach(function (el) {
      if (el.__mg) return; el.__mg = 1;
      el.addEventListener('mousemove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate3d(' + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1) + 'px,0)'; });
      el.addEventListener('mouseleave', function () { el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)'; el.style.transform = ''; setTimeout(function () { el.style.transition = ''; }, 520); });
    });
  }

  /* ---------- CHROME: progress line + back-to-top (do not add your own) ---------- */
  function initChrome() {
    var bar = doc.createElement('div'); bar.setAttribute('aria-hidden', 'true');
    bar.className = 'fixed left-0 top-0 z-[70] h-[3px] w-full origin-left bg-mint-gradient';
    bar.style.transform = 'scaleX(0)'; doc.body.appendChild(bar);
    var top = doc.createElement('button'); top.type = 'button'; top.setAttribute('aria-label', 'Back to top');
    top.className = 'pointer-events-none fixed bottom-5 right-5 z-[60] grid h-11 w-11 translate-y-4 place-items-center border border-mint/40 bg-pine text-mint opacity-0 shadow-lift transition duration-500 hover:bg-mint hover:text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint';
    top.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    top.addEventListener('click', function () { win.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    doc.body.appendChild(top);
    function onScroll() {
      var h = doc.documentElement.scrollHeight - win.innerHeight, y = win.scrollY || 0, show = y > 700;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0).toFixed(4) + ')';
      top.classList.toggle('opacity-0', !show); top.classList.toggle('pointer-events-none', !show); top.classList.toggle('translate-y-4', !show);
    }
    win.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- TOAST ---------- window.Toast.show(message, 'success' | 'error' | 'info') */
  var toastBox;
  win.Toast = {
    show: function (message, type) {
      type = type || 'info';
      if (!toastBox) { toastBox = doc.createElement('div'); toastBox.setAttribute('role', 'status'); toastBox.setAttribute('aria-live', 'polite'); toastBox.className = 'pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-5 sm:items-end'; doc.body.appendChild(toastBox); }
      var t = doc.createElement('div'), bd = type === 'error' ? 'border-red-400' : type === 'success' ? 'border-mint' : 'border-mist';
      t.className = 'pointer-events-auto flex max-w-sm items-start gap-3 border-l-4 bg-pine px-4 py-3 text-sm text-white shadow-lift transition duration-500 ' + bd;
      t.style.opacity = '0'; t.style.transform = 'translateY(12px)';
      t.innerHTML = '<span class="mt-1.5 h-2 w-2 shrink-0 ' + (type === 'error' ? 'bg-red-400' : 'bg-mint') + '"></span><span></span>';
      t.lastChild.textContent = message; toastBox.appendChild(t);
      win.requestAnimationFrame(function () { win.requestAnimationFrame(function () { t.style.opacity = '1'; t.style.transform = 'none'; }); });
      setTimeout(function () { t.style.opacity = '0'; t.style.transform = 'translateY(12px)'; setTimeout(function () { t.remove(); }, 520); }, 4200);
    }
  };

  /* ---------- MISC: [data-year], smooth in-page anchors with header offset ---------- */
  function initMisc() {
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
    $$('a[href^="#"]').forEach(function (a) {
      if (a.__an) return; a.__an = 1;
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return; var t; try { t = doc.querySelector(id); } catch (x) { return; } if (!t) return;
        e.preventDefault(); win.scrollTo({ top: t.getBoundingClientRect().top + win.scrollY - 88, behavior: reduce ? 'auto' : 'smooth' });
        if (win.history && history.replaceState) history.replaceState(null, '', id);
      });
    });
  }

  function refresh() { initReveal(); initCounters(); initParallax(); initMagnetic(); initMisc(); }
  win.DAK = win.DAK || {}; win.DAK.refresh = refresh;   // call after you inject new markup with data-* attributes
  function boot() { refresh(); initChrome(); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot); else boot();
})();
