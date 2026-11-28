/* PART 4: testimonials.html. Rating bars animate on reveal; wall of 8 stories with condition filter. */
(function () {
  'use strict';
  var doc = document, win = window;
  var $ = function (s) { return doc.querySelector(s); };
  var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var STORIES = [
    { name: 'Md. Shafiqul Alam', area: 'Mirpur', cat: 'Stroke', cond: 'Stroke recovery', quote: 'I came in after my stroke expecting a long, confusing road. Dr. Ayesha gave me a clear plan, and I was walking unaided within five months.' },
    { name: 'Tahmina Begum', area: 'Bashundhara', cat: 'Headache', cond: 'Migraine', quote: 'Eight years of migraines, and she found the pattern in one visit. My attacks went from weekly to rare.' },
    { name: 'Rubel Hossain', area: 'Sylhet', cat: 'Epilepsy', cond: 'Epilepsy', quote: 'She explains everything in plain words. Two years seizure-free, and I am back at work.' },
    { name: 'Nilufar Yasmin', area: 'Uttara', cat: 'Movement', cond: 'Parkinson\'s, for her mother', quote: 'My mother\'s tremor and stiffness frightened us. Dr. Ayesha adjusted her medicines with patience, and she now walks to the mosque on her own.' },
    { name: 'Kamrul Hasan', area: 'Gazipur', cat: 'Nerves', cond: 'Neuropathy', quote: 'The burning in my feet kept me awake for months. After the nerve tests and the right treatment, I sleep through the night again.' },
    { name: 'Sabrina Chowdhury', area: 'Banani', cat: 'Memory', cond: 'Memory care, for her father', quote: 'She spoke to my father with respect and to us with honesty. We finally knew what to expect and how to help him at home.' },
    { name: 'Jahidul Islam', area: 'Moulvibazar', cat: 'Video', cond: 'Video consultation', quote: 'I could not travel to Dhaka. The video visit felt like sitting in her chamber, and the prescription reached my phone within the hour.' },
    { name: 'Rokeya Khatun', area: 'Mohammadpur', cat: 'Headache', cond: 'Chronic headache', quote: 'For years I took painkillers every day. She explained why that was feeding my headaches and guided me off them, step by step.' }
  ];
  var tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 text-forest" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* Rating bars: grow when the summary enters view */
  var bars = Array.prototype.slice.call(doc.querySelectorAll('[data-bar]'));
  function growBars() { bars.forEach(function (b) { b.classList.remove('scale-x-0'); b.classList.add('scale-x-100'); }); }
  var box = $('#rating-bars');
  if (box && 'IntersectionObserver' in win && !reduce) {
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(growBars, 250); } }, { threshold: 0.3 });
    io.observe(box);
  } else growBars();

  /* Wall */
  var cols = { m: $('#wall-mobile'), a: $('#wall-a'), b: $('#wall-b') };
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('#tabs [data-filter]')), count = $('#wall-count');
  var cat = 'All', timer = null;
  function card(s, i, anim) {
    return '<figure class="relative border border-ink/10 bg-white p-7 shadow-card transition duration-500 sm:p-9' + (anim ? ' translate-y-4 opacity-0' : '') + '"' + (anim ? ' data-anim style="transition-delay:' + (i * 90) + 'ms"' : '') + '>' +
      '<span class="block font-serif text-7xl leading-[0.6] text-sea" aria-hidden="true">&ldquo;</span>' +
      '<blockquote class="mt-5 font-serif text-xl leading-8 text-ink sm:text-[1.4rem] sm:leading-9"><p>' + esc(s.quote) + '</p></blockquote>' +
      '<figcaption class="mt-7 border-t border-ink/10 pt-5"><p class="text-base font-bold text-ink">' + esc(s.name) + '</p><p class="mt-0.5 text-sm text-ink-soft">' + esc(s.area) + '</p>' +
      '<div class="mt-4 flex flex-wrap items-center justify-between gap-3"><span class="inline-block border border-forest/25 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-forest">' + esc(s.cond) + '</span><span class="inline-flex items-center gap-1.5 text-xs font-bold text-forest">' + tick + 'Verified patient</span></div></figcaption></figure>';
  }
  function render() {
    var list = STORIES.filter(function (s) { return cat === 'All' || s.cat === cat; });
    var a = list.filter(function (s, i) { return i % 2 === 0; }), b = list.filter(function (s, i) { return i % 2 === 1; });
    cols.m.innerHTML = list.map(function (s, i) { return card(s, i, true); }).join('');
    cols.a.innerHTML = a.map(function (s, i) { return card(s, i * 2, true); }).join('');
    cols.b.innerHTML = b.map(function (s, i) { return card(s, i * 2 + 1, true); }).join('');
    count.textContent = list.length + (list.length === 1 ? ' story' : ' stories');
    win.requestAnimationFrame(function () { win.requestAnimationFrame(function () {
      Array.prototype.forEach.call(doc.querySelectorAll('[data-anim]'), function (el) { el.classList.remove('translate-y-4', 'opacity-0'); });
      setTimeout(function () { Array.prototype.forEach.call(doc.querySelectorAll('[data-anim]'), function (el) { el.style.transitionDelay = ''; }); }, 1200);
    }); });
  }
  function setCat(c) {
    cat = c; tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.filter === c ? 'true' : 'false'); });
    if (reduce) { render(); return; }
    Array.prototype.forEach.call(doc.querySelectorAll('[data-anim]'), function (el) { el.style.transitionDelay = '0ms'; el.classList.add('opacity-0', '-translate-y-2'); });
    clearTimeout(timer); timer = setTimeout(render, 240);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { setCat(t.dataset.filter); }); });
  render();
  if (win.DAK && win.DAK.refresh) win.DAK.refresh();
})();
