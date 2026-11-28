/* Home page: chamber selector + map switcher, testimonial slider. */
(function () {
  'use strict';
  var doc = document, win = window;
  var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var $ = function (id) { return doc.getElementById(id); };

  /* ---------- Chambers ---------- */
  var C = {
    bashundhara: { n: 'Axis Neuro & Spine Centre', a: 'Plot 22, Road 9, Block C, Bashundhara R/A, Dhaka 1229', t: 'Sun, Tue, Thu<br />5:00 PM to 9:00 PM', p: '+880 1811-402301', q: 'Block C Road 9 Bashundhara Residential Area Dhaka' },
    mirpur: { n: 'Crescent Specialist Clinic', a: 'Plot 6, Section 10, Mirpur, Dhaka 1216', t: 'Sat, Mon<br />4:00 PM to 8:00 PM', p: '+880 1811-402302', q: 'Mirpur 10 Dhaka' },
    sylhet: { n: 'Surma Health Point', a: 'Zindabazar, Sylhet 3100', t: 'Wed<br />10:00 AM to 2:00 PM', p: '+880 1811-402303', q: 'Zindabazar Sylhet' },
    online: { n: 'Video consultation', a: 'Link sent by SMS and email before your slot', t: 'Fri<br />8:00 PM to 10:00 PM', p: '+880 1811-402300', q: '' }
  };
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('#chamber-tabs [role="tab"]'));
  var panel = $('chamber-panel');
  function pick(id, focus) {
    var c = C[id]; if (!c || !panel) return;
    tabs.forEach(function (b) {
      var on = b.dataset.chamber === id;
      b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      b.classList.toggle('border-mint', on); b.classList.toggle('border-transparent', !on);
      b.firstElementChild.classList.toggle('text-white', on); b.firstElementChild.classList.toggle('text-white/70', !on);
      if (on && focus) b.focus();
    });
    panel.setAttribute('aria-labelledby', 'tab-' + id);
    $('ch-name').textContent = c.n; $('ch-address').textContent = c.a; $('ch-time').innerHTML = c.t;
    var ph = $('ch-phone'); ph.textContent = c.p; ph.href = 'tel:' + c.p.replace(/[^+\d]/g, '');
    $('ch-book').href = 'appointment.html?chamber=' + id;
    var online = id === 'online', dir = $('ch-dir');
    $('ch-map-wrap').classList.toggle('hidden', online); $('ch-online').classList.toggle('hidden', !online);
    dir.classList.toggle('hidden', online);
    if (!online) {
      var enc = encodeURIComponent(c.q);
      $('ch-map').src = 'https://www.google.com/maps?q=' + enc + '&output=embed';
      $('ch-map').title = 'Map of ' + c.n;
      dir.href = 'https://www.google.com/maps/search/?api=1&query=' + enc;
    }
  }
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { pick(b.dataset.chamber, false); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, n = -1;
      if (k === 'ArrowDown' || k === 'ArrowRight') n = (i + 1) % tabs.length;
      else if (k === 'ArrowUp' || k === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      else if (k === 'Home') n = 0; else if (k === 'End') n = tabs.length - 1;
      if (n > -1) { e.preventDefault(); pick(tabs[n].dataset.chamber, true); }
    });
  });

  /* ---------- Testimonials ---------- */
  var T = [
    { q: 'I came in after my stroke expecting a long, confusing road. Dr. Ayesha gave me a clear plan, and I was walking unaided within five months.', n: 'Md. Shafiqul Alam', a: 'Mirpur', c: 'Stroke recovery' },
    { q: 'Eight years of migraines, and she found the pattern in one visit. My attacks went from weekly to rare.', n: 'Tahmina Begum', a: 'Bashundhara', c: 'Migraine' },
    { q: 'She explains everything in plain words. Two years seizure-free, and I am back at work.', n: 'Rubel Hossain', a: 'Sylhet', c: 'Epilepsy' }
  ];
  var quote = $('v-quote'), stage = $('voices-stage'), bars = $('v-bars');
  if (!quote || !bars) return;
  var fills = Array.prototype.slice.call(bars.querySelectorAll('button')).map(function (b) { return b.querySelector('span span'); });
  var btns = Array.prototype.slice.call(bars.querySelectorAll('button'));
  var DUR = 7000, cur = 0, elapsed = 0, last = 0, raf = 0, paused = false, wrap = quote.closest('section');

  function paint() {
    fills.forEach(function (f, i) {
      f.style.transform = 'scaleX(' + (i < cur ? 1 : i === cur ? (reduce ? 1 : Math.min(1, elapsed / DUR)) : 0).toFixed(4) + ')';
    });
    btns.forEach(function (b, i) { if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function show(i) {
    cur = (i + T.length) % T.length; elapsed = 0; last = 0;
    var t = T[cur];
    quote.style.opacity = '0';
    setTimeout(function () {
      quote.textContent = '\u201C' + t.q + '\u201D';
      $('v-name').textContent = t.n; $('v-area').textContent = t.a; $('v-chip').textContent = t.c;
      quote.style.opacity = '1';
    }, reduce ? 0 : 250);
    paint();
  }
  function tick(ts) {
    raf = win.requestAnimationFrame(tick);
    if (paused || doc.hidden) { last = 0; return; }
    if (!last) last = ts;
    elapsed += ts - last; last = ts;
    if (elapsed >= DUR) show(cur + 1); else paint();
  }
  function start() { if (!reduce && !raf) raf = win.requestAnimationFrame(tick); }
  $('v-prev').addEventListener('click', function () { show(cur - 1); });
  $('v-next').addEventListener('click', function () { show(cur + 1); });
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
  [wrap].forEach(function (el) {
    el.addEventListener('mouseenter', function () { paused = true; });
    el.addEventListener('mouseleave', function () { paused = false; });
    el.addEventListener('focusin', function () { paused = true; });
    el.addEventListener('focusout', function () { paused = false; });
  });
  var sx = 0;
  stage.addEventListener('touchstart', function (e) { sx = e.changedTouches[0].clientX; paused = true; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var d = e.changedTouches[0].clientX - sx; paused = false;
    if (Math.abs(d) > 40) show(d < 0 ? cur + 1 : cur - 1);
  }, { passive: true });
  paint(); start();
})();
