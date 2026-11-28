/* PART 2: services page. Filter tabs, search, animated reflow. */
(function () {
  'use strict';
  var data = window.DAK_SERVICES || [];
  var groups = ['All', 'Brain & Stroke', 'Seizure & Headache', 'Movement & Memory', 'Nerves & Testing', 'Online'];
  var tabsEl = document.getElementById('svc-tabs'), grid = document.getElementById('svc-grid'),
    empty = document.getElementById('svc-empty'), status = document.getElementById('svc-status'),
    search = document.getElementById('svc-search'), reset = document.getElementById('svc-reset');
  if (!tabsEl || !grid) return;
  var state = { group: 'All', q: '' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function money(n) { return '৳ ' + Number(n).toLocaleString('en-US'); }

  function renderTabs() {
    tabsEl.innerHTML = groups.map(function (g) {
      var on = g === state.group;
      return '<button type="button" role="tab" data-group="' + esc(g) + '" aria-selected="' + on + '" class="relative whitespace-nowrap py-3 text-sm font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ' +
        (on ? 'text-forest' : 'text-ink-soft hover:text-forest') + '">' + esc(g) +
        '<span class="absolute inset-x-0 -bottom-px h-0.5 bg-forest transition-transform duration-500 ease-out ' + (on ? 'scale-x-100' : 'scale-x-0') + '"></span></button>';
    }).join('');
  }

  function row(s, i) {
    return '<article data-row style="transition-delay:' + (i * 50) + 'ms" class="group flex gap-5 border-b border-ink/10 py-7 transition duration-500 ease-out">' +
      '<div class="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden bg-forest">' +
      '<img src="' + esc(s.image) + '" alt="Line illustration for ' + esc(s.name) + '" width="640" height="480" loading="lazy" decoding="async" class="h-full w-full object-contain transition duration-500 group-hover:scale-110" /></div>' +
      '<div class="min-w-0 flex-1">' +
      '<p class="text-xs font-bold uppercase tracking-[0.14em] text-forest">' + esc(s.group) + '</p>' +
      '<h3 class="mt-1 font-serif text-2xl font-medium leading-tight text-ink">' + esc(s.name) + '</h3>' +
      '<p class="mt-2 text-base leading-relaxed text-ink-soft">' + esc(s.short) + '.</p>' +
      '<div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">' +
      '<span class="text-sm font-bold text-ink">from ' + money(s.fromFee) + '</span>' +
      '<a href="service-details.html?service=' + esc(s.slug) + '" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-forest underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Details<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
      '<a href="appointment.html?service=' + esc(s.slug) + '" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-forest underline-offset-8 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Book<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
      '</div></div></article>';
  }

  function matches(s) {
    if (state.group !== 'All' && s.group !== state.group) return false;
    if (!state.q) return true;
    var hay = [s.name, s.short, s.group, s.conditions.join(' '), s.symptoms.join(' ')].join(' ').toLowerCase();
    return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function render(animate) {
    var list = data.filter(matches);
    function paint() {
      grid.innerHTML = list.map(row).join('');
      empty.classList.toggle('hidden', list.length > 0);
      grid.classList.toggle('hidden', list.length === 0);
      status.textContent = list.length === 1 ? '1 service shown' : list.length + ' services shown';
      if (animate && !reduce) {
        var rows = grid.querySelectorAll('[data-row]');
        Array.prototype.forEach.call(rows, function (r) { r.style.opacity = '0'; r.style.transform = 'translateY(18px)'; });
        window.requestAnimationFrame(function () { window.requestAnimationFrame(function () {
          Array.prototype.forEach.call(rows, function (r) { r.style.opacity = '1'; r.style.transform = 'none'; });
        }); });
      }
      if (window.DAK && DAK.refresh) DAK.refresh();
    }
    if (animate && !reduce && grid.children.length) {
      Array.prototype.forEach.call(grid.querySelectorAll('[data-row]'), function (r) { r.style.transitionDelay = '0ms'; r.style.opacity = '0'; r.style.transform = 'translateY(-10px)'; });
      setTimeout(paint, 220);
    } else { paint(); }
  }

  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-group]');
    if (!b) return;
    state.group = b.getAttribute('data-group'); renderTabs(); render(true);
  });
  var timer;
  search.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = search.value.trim(); render(true); }, 180);
  });
  if (reset) reset.addEventListener('click', function () {
    state.group = 'All'; state.q = ''; search.value = ''; renderTabs(); render(true);
  });

  renderTabs(); render(false);
})();
