/* PART 3: chambers.js. Chamber rows, live status, map switching, weekly schedule. */
(function () {
  'use strict';
  var D = document, W = window;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  var CH = [
    { id: 'bashundhara', name: 'Bashundhara, Dhaka', venue: 'Axis Neuro & Spine Centre', addr: 'Plot 22, Road 9, Block C, Bashundhara R/A, Dhaka 1229', d: [0, 2, 4], o: 1020, c: 1260, ph: '+880 1811-402301', tel: '+8801811402301', q: 'Block C Road 9 Bashundhara Residential Area Dhaka' },
    { id: 'mirpur', name: 'Mirpur, Dhaka', venue: 'Crescent Specialist Clinic', addr: 'Plot 6, Section 10, Mirpur, Dhaka 1216', d: [6, 1], o: 960, c: 1200, ph: '+880 1811-402302', tel: '+8801811402302', q: 'Mirpur 10 Dhaka' },
    { id: 'sylhet', name: 'Zindabazar, Sylhet', venue: 'Surma Health Point', addr: 'Zindabazar, Sylhet 3100', d: [3], o: 600, c: 840, ph: '+880 1811-402303', tel: '+8801811402303', q: 'Zindabazar Sylhet' },
    { id: 'online', name: 'Video consultation', venue: 'From your phone or laptop', addr: 'Link sent by SMS and email', d: [5], o: 1200, c: 1320, ph: '+880 1811-402300', tel: '+8801811402300', q: '' }
  ];
  var DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var ORDER = [6, 0, 1, 2, 3, 4, 5];
  var cur = '', ready = false;
  function ft(m) { var h = Math.floor(m / 60); return (h % 12 || 12) + ':' + (m % 60 < 10 ? '0' : '') + (m % 60) + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function byId(id) { return CH.filter(function (c) { return c.id === id; })[0]; }

  function status(c) {
    var n = new Date(), d = n.getDay(), m = n.getHours() * 60 + n.getMinutes(), isDay = c.d.indexOf(d) >= 0;
    if (isDay && m >= c.o && m < c.c) return { live: true, t: 'Open now', s: 'Until ' + ft(c.c) };
    if (isDay && m < c.o) return { live: true, t: 'Opens today', s: 'From ' + ft(c.o) };
    for (var i = 1; i <= 7; i++) { var x = (d + i) % 7; if (c.d.indexOf(x) >= 0) return { live: false, t: isDay ? 'Closed now' : 'Closed today', s: 'Opens ' + DN[x] + ', ' + ft(c.o) }; }
    return { live: false, t: 'Closed today', s: '' };
  }
  function letters(c) {
    var today = new Date().getDay();
    return ORDER.map(function (d) {
      var on = c.d.indexOf(d) >= 0, now = d === today;
      return '<li aria-label="' + FULL[d] + (on ? ', open' : ', closed') + (now ? ', today' : '') + '" class="grid h-8 w-8 place-items-center text-xs font-bold ' + (on ? 'bg-forest text-white' : 'border border-ink/15 text-ink-soft/60') + (now ? ' ring-2 ring-sea ring-offset-2 ring-offset-white' : '') + '"><span aria-hidden="true">' + DN[d].charAt(0) + '</span></li>';
    }).join('');
  }
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var btnP = 'inline-flex min-h-[44px] items-center justify-center gap-2 bg-forest px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2';
  var btnO = 'inline-flex min-h-[44px] items-center justify-center gap-2 border border-ink/25 px-5 py-3 text-sm font-bold text-ink transition duration-300 hover:border-forest hover:bg-forest hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2';

  function rows() {
    $('#chamber-list').innerHTML = CH.map(function (c) {
      var s = status(c), dir = c.q ? '<a href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(c.venue + ', ' + c.addr) + '" target="_blank" rel="noopener noreferrer" class="' + btnO + '">Get directions<span class="sr-only"> to ' + c.name + '</span></a>' : '';
      return '<article data-id="' + c.id + '" class="border border-ink/10 bg-white p-6 transition duration-300 sm:p-8" data-reveal="up">' +
        '<div class="flex flex-wrap items-start justify-between gap-3"><h3 class="font-serif text-2xl font-medium text-ink"><button type="button" data-pick="' + c.id + '" class="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2" aria-pressed="false">' + c.name + '</button></h3>' +
        '<p class="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-forest" data-status><span class="h-2 w-2 rounded-full ' + (s.live ? 'bg-sea animate-pulse-dot motion-reduce:animate-none' : 'bg-ink-soft/40') + '"></span><span>' + s.t + (s.s ? '<span class="font-medium normal-case tracking-normal text-ink-soft"> &middot; ' + s.s + '</span>' : '') + '</span></p></div>' +
        '<p class="mt-1 text-sm font-bold text-ink">' + c.venue + '</p><p class="text-sm">' + c.addr + '</p>' +
        '<div class="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5"><ul class="flex gap-1.5" aria-label="Open days">' + letters(c) + '</ul><p class="text-sm font-bold text-ink">' + ft(c.o) + ' to ' + ft(c.c) + '</p></div>' +
        '<div class="mt-5 flex flex-wrap items-center gap-3"><a href="tel:' + c.tel + '" class="mr-2 text-sm font-bold text-forest underline-offset-8 hover:underline">' + c.ph + '</a>' + dir + '<a href="appointment.html?chamber=' + c.id + '" class="' + btnP + '">Book here' + arrow + '</a></div></article>';
    }).join('');
    $$('#chamber-list article').forEach(function (a) {
      a.addEventListener('click', function (e) { if (!e.target.closest('a')) pick(a.dataset.id, false); });
      a.addEventListener('focusin', function () { if (cur !== a.dataset.id) pick(a.dataset.id, false); });
    });
  }

  function pick(id, scroll) {
    var c = byId(id); if (!c) return; cur = id;
    $$('#chamber-list article').forEach(function (a) {
      var on = a.dataset.id === id;
      a.classList.toggle('border-forest', on); a.classList.toggle('shadow-card', on); a.classList.toggle('border-ink/10', !on);
      $('[data-pick]', a).setAttribute('aria-pressed', String(on));
    });
    var fr = $('#map-frame'), on = $('#map-online');
    if (c.id === 'online') { on.hidden = false; fr.classList.add('hidden'); }
    else {
      on.hidden = true; fr.classList.remove('hidden');
      var src = 'https://www.google.com/maps?q=' + encodeURIComponent(c.q) + '&output=embed';
      if (fr.getAttribute('src') !== src) fr.setAttribute('src', src);
      fr.setAttribute('title', 'Map of ' + c.venue + ', ' + c.name);
    }
    try { if (ready && W.history && history.replaceState && W.location.hash !== '#' + id) history.replaceState(null, '', '#' + id); } catch (e) { /* file:// restrictions */ }
    if (scroll) { var el = $('#chamber-list article[data-id="' + id + '"]'); if (el) W.scrollTo({ top: el.getBoundingClientRect().top + W.scrollY - 110, behavior: 'smooth' }); }
  }

  function schedule() {
    var today = new Date().getDay();
    $('#sched-head').innerHTML = '<tr class="border-b border-ink/20"><th scope="col" class="py-3 pr-3 text-xs font-bold uppercase tracking-[0.14em] text-forest">Day</th>' + CH.map(function (c) { return '<th scope="col" class="whitespace-nowrap px-3 py-3 text-xs font-bold uppercase tracking-[0.14em] text-forest">' + c.name.split(',')[0] + '</th>'; }).join('') + '</tr>';
    $('#sched-body').innerHTML = ORDER.map(function (d) {
      var t = d === today;
      return '<tr class="border-b border-ink/10 ' + (t ? 'bg-mist/40' : '') + '"><th scope="row" class="py-3 pr-3 font-bold text-ink">' + FULL[d] + (t ? ' <span class="ml-1 text-xs font-bold uppercase tracking-[0.12em] text-forest">Today</span>' : '') + '</th>' + CH.map(function (c) { return '<td class="whitespace-nowrap px-3 py-3 ' + (c.d.indexOf(d) >= 0 ? 'font-semibold text-ink' : 'text-ink-soft/60') + '">' + (c.d.indexOf(d) >= 0 ? ft(c.o) + ' to ' + ft(c.c) : '<span aria-label="Closed">&ndash;</span>') + '</td>'; }).join('') + '</tr>';
    }).join('');
  }

  function fromHash() { var id = (W.location.hash || '').slice(1); return byId(id) ? id : ''; }
  rows(); schedule();
  var h = fromHash(); pick(h || 'bashundhara', !!h); ready = true;
  W.addEventListener('hashchange', function () { var id = fromHash(); if (id) pick(id, true); });
  $('#chamber-list').addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick, false); });
  setInterval(function () { $$('#chamber-list article').forEach(function (a) { var c = byId(a.dataset.id), s = status(c), p = $('[data-status]', a); p.innerHTML = '<span class="h-2 w-2 rounded-full ' + (s.live ? 'bg-sea animate-pulse-dot motion-reduce:animate-none' : 'bg-ink-soft/40') + '"></span><span>' + s.t + (s.s ? '<span class="font-medium normal-case tracking-normal text-ink-soft"> &middot; ' + s.s + '</span>' : '') + '</span>'; }); }, 60000);
  if (W.DAK && W.DAK.refresh) W.DAK.refresh();
})();
