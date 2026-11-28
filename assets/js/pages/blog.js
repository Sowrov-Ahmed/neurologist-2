/* PART 4: blog.html. Featured newest post, topic tabs, search, animated list, newsletter. */
(function () {
  'use strict';
  var doc = document, win = window;
  var posts = (win.DAK_POSTS || []).slice();
  if (!posts.length) return;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var P = { arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>' };
  function ic(n, c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="' + (c || 'h-4 w-4') + '" aria-hidden="true">' + P[n] + '</svg>'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function url(p) { return 'blog-details.html?post=' + encodeURIComponent(p.slug); }
  var chip = 'inline-block border border-forest/25 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-forest';

  /* Featured (newest) */
  var f = posts[0], fm = $('#featured-mount');
  if (fm) {
    fm.innerHTML =
      '<div class="lg:col-span-7" data-reveal="mask"><div class="relative h-[18rem] overflow-hidden bg-pine sm:h-[26rem] lg:h-[32rem]">' +
      '<img src="' + esc(f.cover) + '" alt="' + esc(f.title) + ', cover illustration" width="800" height="500" decoding="async" data-parallax="0.12" class="absolute inset-x-0 -top-[15%] h-[130%] w-full object-cover" /></div></div>' +
      '<div class="lg:col-span-5"><p class="' + chip + '" data-reveal="up">' + esc(f.category) + '</p>' +
      '<h2 class="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl" data-reveal="up" data-delay="80"><a href="' + url(f) + '" class="transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea">' + esc(f.title) + '</a></h2>' +
      '<p class="mt-5 text-lg leading-relaxed text-ink-soft" data-reveal="up" data-delay="140">' + esc(f.excerpt) + '</p>' +
      '<p class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-ink-soft" data-reveal="up" data-delay="180"><time datetime="' + f.date + '">' + esc(f.dateLabel) + '</time><span class="inline-flex items-center gap-1.5">' + ic('clock') + esc(f.readTime) + '</span><span>Dr. Ayesha Karim</span></p>' +
      '<a href="' + url(f) + '" data-reveal="up" data-delay="220" class="mt-8 inline-flex items-center justify-center gap-2 bg-forest px-7 py-4 text-sm font-bold text-white transition duration-300 hover:bg-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Read article ' + ic('arrow') + '</a></div>';
  }

  /* List */
  var list = $('#post-list'), empty = $('#post-empty'), count = $('#result-count'), search = $('#post-search'), featuredSection = $('#featured');
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('#tabs [data-filter]'));
  var state = { cat: 'All', q: '' }, timer = null;
  try { var t = new URLSearchParams(win.location.search).get('topic'); if (t && tabs.some(function (b) { return b.dataset.filter.toLowerCase() === t.toLowerCase(); })) state.cat = tabs.filter(function (b) { return b.dataset.filter.toLowerCase() === t.toLowerCase(); })[0].dataset.filter; } catch (e) {}

  function matches() {
    var filtering = state.cat !== 'All' || state.q !== '';
    var q = state.q.toLowerCase();
    return posts.filter(function (p, i) {
      if (!filtering && i === 0) return false;
      if (state.cat !== 'All' && p.category !== state.cat) return false;
      return !q || (p.title + ' ' + p.excerpt + ' ' + p.category).toLowerCase().indexOf(q) > -1;
    });
  }
  function row(p, i, animate) {
    return '<article class="group relative -mx-4 grid grid-cols-12 items-center gap-x-5 gap-y-3 border-t border-ink/10 px-4 py-7 transition duration-500 hover:bg-cream sm:gap-x-8 sm:py-9' + (animate ? ' translate-y-4 opacity-0' : '') + '"' + (animate ? ' data-anim style="transition-delay:' + (i * 70) + 'ms"' : ' data-reveal="up"') + '>' +
      '<div class="col-span-4 overflow-hidden bg-pine sm:col-span-3 lg:col-span-2"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + ', cover illustration" width="800" height="500" loading="lazy" decoding="async" class="aspect-[8/5] w-full object-cover transition duration-700 ease-out group-hover:scale-105" /></div>' +
      '<div class="col-span-8 sm:col-span-9 lg:col-span-10"><div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase sm:gap-x-4 tracking-[0.14em] text-forest"><time datetime="' + p.date + '">' + esc(p.dateLabel) + '</time><span class="hidden h-px w-6 bg-sea sm:block" aria-hidden="true"></span><span>' + esc(p.category) + '</span></div>' +
      '<h3 class="mt-2 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl"><a href="' + url(p) + '" class="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea"><span class="bg-gradient-to-r from-sea to-sea bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">' + esc(p.title) + '</span></a></h3>' +
      '<p class="mt-2 hidden max-w-2xl text-base text-ink-soft sm:block">' + esc(p.excerpt) + '</p>' +
      '<p class="mt-3 flex items-center gap-2 text-sm font-semibold text-ink-soft">' + ic('clock') + esc(p.readTime) + '<span class="ml-auto inline-flex items-center gap-2 font-bold text-forest transition group-hover:translate-x-1">Read ' + ic('arrow') + '</span></p></div></article>';
  }
  function render(animate) {
    var rows = matches(), filtering = state.cat !== 'All' || state.q !== '';
    if (featuredSection) featuredSection.classList.toggle('hidden', filtering);
    list.innerHTML = rows.map(function (p, i) { return row(p, i, animate); }).join('') + (rows.length ? '<div class="border-t border-ink/10"></div>' : '');
    empty.classList.toggle('hidden', rows.length > 0);
    count.textContent = rows.length ? (filtering ? 'Showing ' + rows.length + (rows.length === 1 ? ' article' : ' articles') : 'More from the journal') : '';
    if (animate) {
      win.requestAnimationFrame(function () { win.requestAnimationFrame(function () {
        Array.prototype.forEach.call(list.querySelectorAll('[data-anim]'), function (el) { el.classList.remove('translate-y-4', 'opacity-0'); });
        setTimeout(function () { Array.prototype.forEach.call(list.querySelectorAll('[data-anim]'), function (el) { el.style.transitionDelay = ''; }); }, 1100);
      }); });
    } else if (win.DAK && win.DAK.refresh) win.DAK.refresh();
  }
  function setCat(c) {
    state.cat = c;
    tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === c ? 'true' : 'false'); });
    swap();
  }
  function swap() {
    if (reduce || !list.children.length) { render(true); return; }
    Array.prototype.forEach.call(list.children, function (el) { el.style.transitionDelay = '0ms'; el.classList.add('opacity-0', '-translate-y-2'); });
    clearTimeout(timer); timer = setTimeout(function () { render(true); }, 220);
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { setCat(b.dataset.filter); }); });
  var st; if (search) search.addEventListener('input', function () { clearTimeout(st); st = setTimeout(function () { state.q = search.value.trim(); swap(); }, 180); });
  var clr = $('#clear-filters'); if (clr) clr.addEventListener('click', function () { state.q = ''; if (search) search.value = ''; setCat('All'); });
  tabs.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === state.cat ? 'true' : 'false'); });
  render(false);

  /* Newsletter */
  var form = $('#news-form'), email = $('#news-email'), err = $('#news-error'), btn = $('#news-btn'), ok = $('#news-success');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      err.textContent = v ? 'Enter a valid email address, for example name@example.com.' : 'Enter your email address.';
      email.setAttribute('aria-invalid', 'true'); email.classList.add('border-red-300', 'ring-2', 'ring-red-300/30'); email.focus(); return;
    }
    err.textContent = ''; email.removeAttribute('aria-invalid'); email.classList.remove('border-red-300', 'ring-2', 'ring-red-300/30');
    btn.disabled = true; btn.textContent = 'Subscribing...';
    setTimeout(function () {
      try {
        var cur = JSON.parse(win.localStorage.getItem('dak:newsletter') || 'null'), entry = { email: v, subscribedAt: new Date().toISOString() };
        win.localStorage.setItem('dak:newsletter', JSON.stringify(Array.isArray(cur) ? cur.concat(entry) : entry));
      } catch (x) {}
      $('#news-success-text').textContent = 'We will send the first note to ' + v + ' next month.';
      form.classList.add('hidden'); ok.classList.remove('hidden'); ok.focus();
      if (win.Toast) win.Toast.show('Subscribed to the monthly notes.', 'success');
    }, 700);
  });
  if (email) email.addEventListener('input', function () { if (err.textContent) { err.textContent = ''; email.removeAttribute('aria-invalid'); email.classList.remove('border-red-300', 'ring-2', 'ring-red-300/30'); } });
})();
