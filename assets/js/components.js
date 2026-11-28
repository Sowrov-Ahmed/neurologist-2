/* SHARED FILE: assets/js/components.js (header + footer injection). Never edit.
   Fills <div id="site-header"> and <div id="site-footer">. Reads <body data-page="...">. */
(function () {
  'use strict';
  var doc = document, win = window;
  var page = (doc.body && doc.body.dataset.page) || '';
  var ACTIVE = { home: 'home', about: 'about', services: 'services', 'service-details': 'services', chambers: 'chambers', contact: 'contact' };
  var active = ACTIVE[page] || '';
  var I = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>', pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3.2-6 7-6s7 2 7 6"/>',
    menu: '<path d="M4 8h16M4 16h16"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    fb: '<path d="M14 8.5h2V5.5h-2.4C11.4 5.5 10 7 10 9v2H8v3h2v6h3v-6h2.3l.4-3H13V9.3c0-.5.3-.8 1-.8z"/>',
    li: '<path d="M6.5 10v8M6.5 6.5v.01M10.5 18v-8M10.5 13c0-2 1.4-3 3-3s3 1 3 3v5"/>', yt: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10.5 9.5v5l4.2-2.5z"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>'
  };
  function ic(n, c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="' + (c || 'h-4 w-4') + '" aria-hidden="true">' + I[n] + '</svg>'; }
  var user = null; try { user = JSON.parse(win.localStorage.getItem('dak:user') || 'null'); } catch (e) { user = null; }
  var links = [['home', 'Home', 'index.html'], ['about', 'About', 'about.html'], ['services', 'Services', 'services.html'], ['chambers', 'Chambers', 'chambers.html'], ['contact', 'Contact', 'contact.html']];
  var focusRing = ' focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-pine';

  function logo(light) {
    return '<a href="index.html" class="group flex items-center gap-3' + focusRing + '" aria-label="Dr. Ayesha Karim, home"><img src="assets/img/brand/logo-mark.svg" alt="" width="40" height="40" class="h-10 w-10 border border-mint/30"/>' +
      '<span class="leading-none"><span class="block font-serif text-xl font-medium tracking-tight text-white">Dr. Ayesha Karim</span><span class="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-mint">Consultant Neurologist</span></span></a>';
  }

  function header() {
    var desk = links.map(function (l) {
      var on = l[0] === active;
      return '<a href="' + l[2] + '" class="group relative py-2 text-sm font-semibold tracking-wide transition-colors duration-300 ' + (on ? 'text-mint' : 'text-white/85 hover:text-mint') + focusRing + '"' + (on ? ' aria-current="page"' : '') + '>' + l[1] +
        '<span class="absolute -bottom-0.5 left-0 h-0.5 bg-mint transition-all duration-500 ease-out ' + (on ? 'w-full' : 'w-0 group-hover:w-full') + '"></span></a>';
    }).join('');
    var mob = links.concat([['signin', 'Sign in', 'sign-in.html']]).map(function (l, i) {
      return '<a href="' + l[2] + '" class="flex items-baseline justify-between border-b border-white/10 py-4 font-serif text-4xl font-medium ' + (l[0] === active ? 'text-mint' : 'text-white') + '">' + l[1] + '<span class="text-sm font-sans text-mist">' + ic('arrow', 'h-5 w-5') + '</span></a>';
    }).join('');
    var signin = user && user.name
      ? '<a href="sign-in.html" class="hidden items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-mint lg:flex' + focusRing + '" aria-label="Your account"><span class="grid h-8 w-8 place-items-center bg-mint text-xs font-bold text-pine">' + user.name.trim().charAt(0).toUpperCase() + '</span>' + user.name.trim().split(' ')[0] + '</a>'
      : '<a href="sign-in.html" class="hidden items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-mint lg:flex' + focusRing + '">' + ic('user') + 'Sign in</a>';
    return '<header id="dak-header" class="fixed inset-x-0 top-0 z-50">' +
      '<div id="dak-util" class="hidden max-h-10 overflow-hidden border-b border-white/10 bg-pine text-xs text-mist transition-all duration-500 md:block"><div class="mx-auto flex h-10 max-w-page items-center justify-between px-6 lg:px-10">' +
      '<p class="flex items-center gap-2"><span class="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint motion-reduce:animate-none"></span>Stroke or seizure emergency? Call <a href="tel:999" class="font-bold text-white">999</a> now</p>' +
      '<p class="flex items-center gap-6"><span>Sat to Thu, 4:00 PM to 9:00 PM</span><a href="tel:+8801811402300" class="font-semibold text-white hover:text-mint">+880 1811-402300</a></p></div></div>' +
      '<div id="dak-bar" class="border-b border-transparent transition-colors duration-500"><nav class="mx-auto flex h-[72px] max-w-page items-center justify-between px-5 lg:px-10" aria-label="Primary">' + logo() +
      '<div class="hidden items-center gap-9 lg:flex">' + desk.replace(/<a /g, '<a data-nav ') + '</div>' +
      '<div class="flex items-center gap-5">' + signin +
      '<a href="appointment.html" data-magnetic class="hidden items-center gap-2 bg-mint px-5 py-3 text-sm font-bold text-pine transition duration-300 hover:bg-white sm:inline-flex' + focusRing + '">' + ic('cal') + 'Book Appointment</a>' +
      '<button id="dak-burger" type="button" aria-expanded="false" aria-controls="dak-menu" aria-label="Open menu" class="grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:border-mint hover:text-mint lg:hidden' + focusRing + '">' + ic('menu', 'h-5 w-5') + '</button></div></nav></div>' +
      '<div id="dak-menu" class="invisible fixed inset-0 -z-10 overflow-y-auto bg-pine px-6 pb-10 pt-28 [clip-path:inset(0_0_100%_0)] [transition:clip-path_.7s_cubic-bezier(.16,1,.3,1),visibility_0s_.7s] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu"><div class="mx-auto max-w-md">' + mob +
      '<a href="appointment.html" class="mt-8 flex items-center justify-center gap-2 bg-mint px-6 py-4 text-sm font-bold text-pine">' + ic('cal') + 'Book Appointment</a>' +
      '<p class="mt-6 text-center text-sm text-mist">Emergency? Call <a href="tel:999" class="font-bold text-white">999</a> &middot; Appointments <a href="tel:+8801811402300" class="font-bold text-white">+880 1811-402300</a></p></div></div></header>';
  }

  function footer() {
    var q = [['Services', 'services.html'], ['Chambers', 'chambers.html'], ['Blog', 'blog.html'], ['Testimonials', 'testimonials.html'], ['FAQs', 'faqs.html'], ['Contact', 'contact.html']];
    var s = [['Stroke Prevention & Recovery', 'stroke-prevention-recovery'], ['Epilepsy Care', 'epilepsy-care'], ['Headache & Migraine Clinic', 'headache-migraine-clinic'], ['Movement Disorders', 'movement-disorders'], ['Memory & Cognitive Health', 'memory-cognitive-health']];
    var lk = 'text-sm text-mist transition hover:text-mint';
    var soc = [['fb', 'Facebook', 'https://www.facebook.com/'], ['li', 'LinkedIn', 'https://www.linkedin.com/'], ['yt', 'YouTube', 'https://www.youtube.com/'], ['x', 'X', 'https://x.com/']].map(function (x) {
      return '<a href="' + x[2] + '" target="_blank" rel="noopener noreferrer" aria-label="' + x[1] + '" class="grid h-10 w-10 place-items-center border border-white/20 text-mist transition hover:border-mint hover:bg-mint hover:text-pine">' + ic(x[0], 'h-4 w-4') + '</a>';
    }).join('');
    function col(t, body) { return '<div><h3 class="text-xs font-bold uppercase tracking-[0.2em] text-mint">' + t + '</h3><div class="mt-5 space-y-3">' + body + '</div></div>'; }
    return '<footer class="relative overflow-hidden bg-pine text-mist">' +
      '<div class="pointer-events-none absolute inset-0" aria-hidden="true"><img src="assets/img/brand/contours-mint.svg" alt="" width="1600" height="1000" data-parallax="0.12" class="absolute -right-1/4 -top-1/4 h-[150%] w-auto max-w-none opacity-40"/></div>' +
      '<div class="relative mx-auto max-w-page px-6 pb-8 pt-20 lg:px-10 lg:pt-28">' +
      '<div class="grid gap-10 border-b border-white/10 pb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">' +
      '<h2 class="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl" data-reveal="up">Better answers begin with <em class="text-mint">a conversation.</em></h2>' +
      '<div class="flex flex-col gap-3 sm:flex-row lg:justify-end" data-reveal="up" data-delay="150"><a href="appointment.html" class="inline-flex items-center justify-center gap-2 bg-mint px-7 py-4 text-sm font-bold text-pine transition hover:bg-white">' + ic('cal') + 'Book Appointment</a>' +
      '<a href="tel:+8801811402300" class="inline-flex items-center justify-center gap-2 border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:border-mint hover:text-mint">' + ic('phone') + '+880 1811-402300</a></div></div>' +
      '<div class="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.2fr]">' +
      '<div>' + logo() + '<p class="mt-6 max-w-xs text-sm leading-relaxed">Precise diagnosis, plain answers, steady care for brain and nerve conditions.</p><div class="mt-6 flex gap-2">' + soc + '</div></div>' +
      col('Explore', q.map(function (x) { return '<a href="' + x[1] + '" class="block ' + lk + '">' + x[0] + '</a>'; }).join('')) +
      col('Services', s.map(function (x) { return '<a href="service-details.html?service=' + x[1] + '" class="block ' + lk + '">' + x[0] + '</a>'; }).join('')) +
      col('Chambers', '<p class="text-sm"><a href="chambers.html#bashundhara" class="font-semibold text-white hover:text-mint">Bashundhara, Dhaka</a><br/>Sun, Tue, Thu &middot; 5:00 PM to 9:00 PM</p><p class="text-sm"><a href="chambers.html#mirpur" class="font-semibold text-white hover:text-mint">Mirpur, Dhaka</a><br/>Sat, Mon &middot; 4:00 PM to 8:00 PM</p><p class="text-sm"><a href="chambers.html#sylhet" class="font-semibold text-white hover:text-mint">Zindabazar, Sylhet</a><br/>Wed &middot; 10:00 AM to 2:00 PM</p><p class="text-sm"><a href="chambers.html#online" class="font-semibold text-white hover:text-mint">Video consultation</a><br/>Fri &middot; 8:00 PM to 10:00 PM</p>') + '</div>' +
      '<div class="relative overflow-hidden" aria-hidden="true"><svg viewBox="0 0 1000 200" data-parallax="-0.04" class="block h-auto w-full select-none" focusable="false"><text x="0" y="150" font-size="190" textLength="1000" lengthAdjust="spacingAndGlyphs" stroke-width="2" class="fill-transparent stroke-mint/50 font-serif font-medium">Ayesha Karim</text></svg></div>' +
      '<div class="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"><p>&copy; <span data-year>2026</span> Dr. Ayesha Siddika Karim &middot; BMDC Reg. No. A-58317</p>' +
      '<p class="flex gap-5"><a href="terms.html" class="hover:text-mint">Terms &amp; Conditions</a><a href="privacy.html" class="hover:text-mint">Privacy Policy</a></p></div>' +
      '<p class="mt-4 text-xs text-mist/70">This website offers general information and does not replace medical advice. In an emergency call 999 or go to the nearest emergency department.</p></div></footer>';
  }

  function mount() {
    var h = doc.getElementById('site-header'), f = doc.getElementById('site-footer');
    if (h) h.innerHTML = header();
    if (f) f.innerHTML = footer();
    if (win.DAK && win.DAK.refresh) win.DAK.refresh();
    var bar = doc.getElementById('dak-bar'), util = doc.getElementById('dak-util'), burger = doc.getElementById('dak-burger'), menu = doc.getElementById('dak-menu');
    if (bar) {
      var onScroll = function () {
        var s = (win.scrollY || 0) > 40;
        bar.classList.toggle('bg-pine', s); bar.classList.toggle('border-white/10', s); bar.classList.toggle('border-transparent', !s);
        if (util) { util.classList.toggle('max-h-10', !s); util.classList.toggle('max-h-0', s); util.classList.toggle('border-b', !s); }
      };
      win.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    if (burger && menu) {
      var setOpen = function (o) {
        burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
        burger.innerHTML = ic(o ? 'close' : 'menu', 'h-5 w-5');
        menu.classList.toggle('invisible', !o); menu.classList.toggle('[clip-path:inset(0_0_100%_0)]', !o); menu.classList.toggle('[clip-path:inset(0)]', o);
        doc.documentElement.classList.toggle('overflow-hidden', o);
      };
      burger.addEventListener('click', function () { setOpen(burger.getAttribute('aria-expanded') !== 'true'); });
      doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
      menu.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setOpen(false); });
      win.matchMedia('(min-width:1024px)').addEventListener && win.matchMedia('(min-width:1024px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
    }
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', mount); else mount();
})();
