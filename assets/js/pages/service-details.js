/* PART 2: service details page. Data-driven from ?service=<slug>. */
(function () {
  'use strict';
  var data = window.DAK_SERVICES || [];
  if (!data.length) return;
  var doc = document;
  var $ = function (id) { return doc.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function money(n) { return '৳ ' + Number(n).toLocaleString('en-US'); }

  var slug = '';
  try { slug = new URLSearchParams(window.location.search).get('service') || ''; } catch (e) { slug = ''; }
  var s = data.filter(function (x) { return x.slug === slug; })[0] || data[0];
  var bookUrl = 'appointment.html?service=' + encodeURIComponent(s.slug);

  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* Head and hero */
  doc.title = s.name + ' | Dr. Ayesha Karim, Consultant Neurologist';
  var meta = doc.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', s.short + '. ' + s.overview.split('. ')[0].replace(/\.$/, '') + '. Visits from ' + money(s.fromFee) + '.');
  $('sd-group').textContent = s.group;
  $('sd-name').textContent = s.name;
  $('sd-short').textContent = s.short + '.';
  $('sd-chip').textContent = 'From ' + money(s.fromFee);
  var img = $('sd-img');
  img.src = s.image; img.alt = 'Line illustration for ' + s.name;
  ['sd-book', 'sd-card-book', 'sd-bar-book', 'sd-closing-book', 'sd-discuss'].forEach(function (id) { var el = $(id); if (el) el.setAttribute('href', bookUrl); });

  /* Booking card and bar */
  $('sd-fee').textContent = s.visit.fee;
  $('sd-bar-fee').textContent = s.visit.fee;
  $('sd-duration').textContent = s.visit.duration;
  $('sd-follow').textContent = s.visit.followUp;

  /* Article */
  $('sd-overview').textContent = s.overview;
  var tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  $('sd-conditions').innerHTML = s.conditions.map(function (c) {
    return '<li class="flex items-center gap-3 border-t border-ink/10 py-4 text-base text-ink"><span class="h-1.5 w-1.5 shrink-0 bg-sea"></span>' + esc(c) + '</li>';
  }).join('');
  $('sd-symptoms').innerHTML = s.symptoms.map(function (t, i) {
    return '<li class="border-t border-ink/10"><label class="group flex min-h-[44px] cursor-pointer items-center gap-4 py-4">' +
      '<input type="checkbox" class="peer sr-only" />' +
      '<span class="grid h-6 w-6 shrink-0 place-items-center border border-ink/30 bg-white text-white transition duration-300 peer-checked:border-forest peer-checked:bg-forest peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-2 group-hover:border-forest">' + tick + '</span>' +
      '<span class="text-base text-ink transition peer-checked:text-forest">' + esc(t) + '</span></label></li>';
  }).join('');
  $('sd-steps').innerHTML = s.pathway.map(function (p, i) {
    return '<li class="relative flex gap-5 md:block" data-reveal="up" data-delay="' + (i * 140) + '">' +
      '<span class="relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center border border-forest bg-cream "><span class="h-2 w-2 bg-forest"></span></span>' +
      '<div class="md:mt-5"><h4 class="font-serif text-xl font-medium text-ink">' + esc(p.title) + '</h4><p class="mt-2 text-base leading-relaxed text-ink-soft">' + esc(p.text) + '</p></div></li>';
  }).join('');
  $('sd-tests').innerHTML = s.tests.map(function (t) {
    return '<li class="flex items-center gap-3 border-t border-ink/10 py-4 text-base text-ink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 shrink-0 text-forest" aria-hidden="true"><path d="M3 12h4l2-5 3 10 2-5h7"/></svg>' + esc(t) + '</li>';
  }).join('');
  $('sd-faqs').innerHTML = s.faqs.map(function (f) {
    return '<details class="group border-t border-ink/10"><summary aria-expanded="false" class="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest [&::-webkit-details-marker]:hidden">' + esc(f.q) +
      '<span class="relative h-4 w-4 shrink-0 text-forest" aria-hidden="true"><span class="absolute left-0 top-1/2 h-px w-4 bg-current"></span><span class="absolute left-1/2 top-0 h-4 w-px bg-current transition duration-300 group-open:opacity-0"></span></span></summary>' +
      '<p class="max-w-2xl pb-6 text-base leading-relaxed text-ink-soft">' + esc(f.a) + '</p></details>';
  }).join('');
  Array.prototype.forEach.call($('sd-faqs').querySelectorAll('details'), function (d) {
    d.addEventListener('toggle', function () { d.firstChild.setAttribute('aria-expanded', String(d.open)); });
  });

  /* Related */
  $('sd-related').innerHTML = s.related.map(function (r, i) {
    var o = data.filter(function (x) { return x.slug === r; })[0];
    if (!o) return '';
    return '<article class="group flex gap-5 border-b border-ink/10 py-7" data-reveal="up" data-delay="' + (i * 100) + '">' +
      '<div class="grid h-20 w-20 shrink-0 place-items-center overflow-hidden bg-forest"><img src="' + esc(o.image) + '" alt="Line illustration for ' + esc(o.name) + '" width="640" height="480" loading="lazy" decoding="async" class="h-full w-full object-contain" /></div>' +
      '<div class="min-w-0 flex-1"><h3 class="font-serif text-2xl font-medium leading-tight text-ink">' + esc(o.name) + '</h3>' +
      '<p class="mt-2 text-base text-ink-soft">' + esc(o.short) + '.</p>' +
      '<div class="mt-3 flex flex-wrap items-center gap-x-6"><span class="text-sm font-bold text-ink">from ' + money(o.fromFee) + '</span>' +
      '<a href="service-details.html?service=' + esc(o.slug) + '" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-forest underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Details' + arrow + '</a>' +
      '<a href="appointment.html?service=' + esc(o.slug) + '" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-forest underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Book' + arrow + '</a></div></div></article>';
  }).join('');

  /* Pathway line draws when it enters view */
  var path = $('sd-path');
  var lines = path ? Array.prototype.slice.call(path.querySelectorAll('[data-line]')) : [];
  function draw() { lines.forEach(function (l) { l.classList.add(l.getAttribute('data-line') === 'x' ? 'scale-x-100' : 'scale-y-100'); }); }
  if (path && 'IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { draw(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(path);
  } else { draw(); }

  /* Mobile bottom bar steps aside when the closing band is on screen */
  var bar = $('sd-bar'), closing = $('sd-closing');
  if (bar && closing && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var on = es[0].isIntersecting;
      bar.classList.toggle('translate-y-full', on);
      bar.setAttribute('aria-hidden', String(on));
    }, { threshold: 0.15 }).observe(closing);
  }

  if (window.DAK && DAK.refresh) DAK.refresh();
})();
