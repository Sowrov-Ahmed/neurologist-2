/* PART 4: blog-details.html (?post=<slug>). Unknown or missing slug falls back to the newest post. */
(function () {
  'use strict';
  var doc = document, win = window;
  var posts = win.DAK_POSTS || [];
  if (!posts.length) return;
  var $ = function (s) { return doc.querySelector(s); };
  var slug = ''; try { slug = new URLSearchParams(win.location.search).get('post') || ''; } catch (e) {}
  var idx = 0; posts.forEach(function (p, i) { if (p.slug === slug) idx = i; });
  var post = posts[idx];
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function url(p) { return 'blog-details.html?post=' + encodeURIComponent(p.slug); }
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var back = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

  /* Head + hero */
  doc.title = post.title + ' | Dr. Ayesha Karim, Consultant Neurologist';
  var md = doc.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', post.excerpt);
  $('#post-cat').textContent = post.category;
  $('#post-title').textContent = post.title;
  var d = $('#post-date'); d.textContent = post.dateLabel; d.setAttribute('datetime', post.date);
  $('#post-read').textContent = post.readTime;
  var cv = $('#post-cover'); cv.src = post.cover; cv.alt = 'Cover illustration for ' + post.title;

  /* Takeaways */
  $('#takeaways').innerHTML = post.takeaways.map(function (t) {
    return '<li class="relative pl-7 text-base font-semibold leading-relaxed text-ink before:absolute before:left-0 before:top-[0.55rem] before:h-2 before:w-2 before:bg-sea before:content-[\'\']">' + esc(t) + '</li>';
  }).join('');

  /* Body */
  var heads = [], seenP = false, ink = 'font-serif text-xl leading-9 text-ink';
  var html = post.body.map(function (b) {
    if (b.type === 'h2') {
      var id = b.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      heads.push({ id: id, text: b.text });
      return '<h2 id="' + id + '" class="mt-14 scroll-mt-28 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-ink sm:text-4xl">' + esc(b.text) + '</h2>';
    }
    if (b.type === 'ul') {
      return '<ul class="mt-6 space-y-3">' + b.items.map(function (i) { return '<li class="relative pl-7 ' + ink + ' before:absolute before:left-0 before:top-[0.95rem] before:h-2 before:w-2 before:bg-sea before:content-[\'\']">' + esc(i) + '</li>'; }).join('') + '</ul>';
    }
    if (b.type === 'callout') {
      return '<aside class="mt-10 border-l-4 border-sea bg-mint/20 px-6 py-5"><p class="text-xs font-bold uppercase tracking-[0.2em] text-forest">Important</p><p class="mt-2 text-lg font-medium leading-8 text-ink">' + esc(b.text) + '</p></aside>';
    }
    var first = !seenP; seenP = true;
    return '<p class="mt-6 ' + ink + (first ? ' first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:font-medium first-letter:leading-[0.8] first-letter:text-forest' : '') + '">' + esc(b.text) + '</p>';
  }).join('');
  $('#post-body').innerHTML = html;

  /* TOC + scroll-spy */
  var toc = $('#toc');
  if (heads.length > 1) {
    toc.innerHTML = '<p class="text-xs font-bold uppercase tracking-[0.2em] text-forest">In this article</p><ol class="mt-4 space-y-3">' + heads.map(function (h) {
      return '<li><a href="#' + h.id + '" data-toc="' + h.id + '" class="block text-sm font-semibold leading-snug text-ink-soft transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea">' + esc(h.text) + '</a></li>';
    }).join('') + '</ol>';
  } else { toc.parentNode.classList.add('lg:invisible'); }
  var links = Array.prototype.slice.call(doc.querySelectorAll('[data-toc]')), tick = false;
  function spy() {
    tick = false; var cur = heads.length ? heads[0].id : '';
    heads.forEach(function (h) { var el = doc.getElementById(h.id); if (el && el.getBoundingClientRect().top < 170) cur = h.id; });
    links.forEach(function (a) {
      var on = a.dataset.toc === cur;
      a.classList.toggle('text-forest', on); a.classList.toggle('text-ink-soft', !on);
      a.classList.toggle('border-l-2', on); a.classList.toggle('border-forest', on); a.classList.toggle('-ml-[22px]', on); a.classList.toggle('pl-5', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  win.addEventListener('scroll', function () { if (!tick) { tick = true; win.requestAnimationFrame(spy); } }, { passive: true });
  win.addEventListener('resize', spy); spy();

  /* Share */
  var here = win.location.href.split('#')[0], u = encodeURIComponent(here), tt = encodeURIComponent(post.title);
  $('#share-fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + u;
  $('#share-x').href = 'https://twitter.com/intent/tweet?url=' + u + '&text=' + tt;
  $('#share-li').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + u;
  $('#copy-link').addEventListener('click', function () {
    function done(ok) { if (win.Toast) win.Toast.show(ok ? 'Link copied to clipboard.' : 'Could not copy. Copy the address from your browser instead.', ok ? 'success' : 'error'); }
    function fallback() {
      try { var t = doc.createElement('textarea'); t.value = here; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; doc.body.appendChild(t); t.select(); var ok = doc.execCommand('copy'); t.remove(); done(ok); } catch (e) { done(false); }
    }
    if (win.navigator.clipboard && win.navigator.clipboard.writeText) win.navigator.clipboard.writeText(here).then(function () { done(true); }, fallback); else fallback();
  });

  /* Previous (older) / next (newer) */
  var older = posts[idx + 1], newer = posts[idx - 1];
  function cell(p, label, left) {
    if (!p) return '<div class="hidden bg-cream sm:block"></div>';
    return '<a href="' + url(p) + '" class="group flex flex-col gap-2 bg-cream p-6 transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sea' + (left ? '' : ' sm:text-right sm:items-end') + '"><span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">' + (left ? back + label : label + arrow) + '</span><span class="font-serif text-xl font-medium leading-snug text-ink">' + esc(p.title) + '</span></a>';
  }
  $('#pager').innerHTML = cell(older, 'Previous article', true) + cell(newer, 'Next article', false);

  /* Related */
  var rel = (post.related || []).map(function (s) { return posts.filter(function (p) { return p.slug === s; })[0]; }).filter(Boolean);
  if (rel.length < 2) posts.forEach(function (p) { if (p !== post && rel.indexOf(p) < 0 && rel.length < 2) rel.push(p); });
  $('#related').innerHTML = rel.map(function (p, i) {
    return '<article class="group relative border-t border-ink/10 pt-8" data-reveal="up" data-delay="' + (i * 100) + '"><div class="overflow-hidden bg-pine"><img src="' + esc(p.cover) + '" alt="' + esc(p.title) + ', cover illustration" width="800" height="500" loading="lazy" decoding="async" class="aspect-[8/5] w-full object-cover transition duration-700 ease-out group-hover:scale-105" /></div>' +
      '<p class="mt-6 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.14em] text-forest"><span>' + esc(p.category) + '</span><span class="h-px w-6 bg-sea" aria-hidden="true"></span><span>' + esc(p.readTime) + '</span></p>' +
      '<h3 class="mt-3 font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl"><a href="' + url(p) + '" class="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea"><span class="bg-gradient-to-r from-sea to-sea bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">' + esc(p.title) + '</span></a></h3>' +
      '<p class="mt-3 text-base text-ink-soft">' + esc(p.excerpt) + '</p></article>';
  }).join('');

  if (win.DAK && win.DAK.refresh) win.DAK.refresh();
})();
