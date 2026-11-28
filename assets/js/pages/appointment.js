/* PART 3: appointment.js. Three-step booking flow + review + confirmation. */
(function () {
  'use strict';
  var D = document, W = window;
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  var SV = [['stroke-prevention-recovery', 'Stroke Prevention & Recovery'], ['epilepsy-care', 'Epilepsy Care'], ['headache-migraine-clinic', 'Headache & Migraine Clinic'], ['movement-disorders', 'Movement Disorders'], ['memory-cognitive-health', 'Memory & Cognitive Health'], ['neuropathy-nerve-pain', 'Neuropathy & Nerve Pain'], ['eeg-nerve-conduction-tests', 'EEG & Nerve Conduction Tests'], ['tele-neurology', 'Tele-Neurology']];
  var TY = [['new', 'New patient', 1200], ['follow', 'Follow-up within 30 days', 700], ['report', 'Report review', 500], ['video', 'Video consultation', 1000]];
  var CH = {
    bashundhara: { n: 'Axis Neuro & Spine Centre, Bashundhara', a: 'Plot 22, Road 9, Block C, Bashundhara R/A, Dhaka 1229', d: [0, 2, 4], o: 1020, c: 1260, l: 'Sun, Tue, Thu' },
    mirpur: { n: 'Crescent Specialist Clinic, Mirpur', a: 'Plot 6, Section 10, Mirpur, Dhaka 1216', d: [6, 1], o: 960, c: 1200, l: 'Sat, Mon' },
    sylhet: { n: 'Surma Health Point, Sylhet', a: 'Zindabazar, Sylhet 3100', d: [3], o: 600, c: 840, l: 'Wed' },
    online: { n: 'Video consultation', a: 'Link sent by SMS and email', d: [5], o: 1200, c: 1320, l: 'Fri' }
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var LABELS = ['Visit', 'Time', 'Details'];
  var GEN = ['Female', 'Male', 'Other'];
  var S, mem = [], tried3 = false, busy = false;

  /* ---------- helpers ---------- */
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function pd(s) { var a = s.split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
  function ft(m) { var h = Math.floor(m / 60); return (h % 12 || 12) + ':' + p2(m % 60) + ' ' + (h < 12 ? 'AM' : 'PM'); }
  function tm(t) { var x = /^(\d+):(\d+) (AM|PM)$/.exec(t || ''); if (!x) return 0; return ((+x[1] % 12) + (x[3] === 'PM' ? 12 : 0)) * 60 + +x[2]; }
  function fd(s) { var d = pd(s); return DAYS[d.getDay()].slice(0, 3) + ', ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
  function bdt(n) { return '৳ ' + n.toLocaleString('en-US'); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h; }
  function loadA() { try { var a = JSON.parse(W.localStorage.getItem('dak:appointments') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return mem; } }
  function saveA(l) { mem = l; try { W.localStorage.setItem('dak:appointments', JSON.stringify(l)); } catch (e) { /* storage unavailable */ } }
  function user() { try { return JSON.parse(W.localStorage.getItem('dak:user') || 'null') || {}; } catch (e) { return {}; } }
  function typeOf(k) { return TY.filter(function (t) { return t[0] === k; })[0] || TY[0]; }
  function svName(k) { var r = SV.filter(function (s) { return s[0] === k; })[0]; return r ? r[1] : ''; }
  function live(t) { $('#live').textContent = ''; setTimeout(function () { $('#live').textContent = t; }, 60); }

  /* ---------- slot rules ---------- */
  function slotMins(c) { var o = CH[c], a = []; for (var m = o.o; m + 15 <= o.c; m += 15) a.push(m); return a; }
  function nowMin() { var n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  function booked(c, d, m) { var t = ft(m); return loadA().some(function (a) { return a.chamber === c && a.date === d && a.time === t; }); }
  function taken(c, d, m) { return booked(c, d, m) || hash(c + '|' + d + '|' + m) % 100 < 28; }
  function past(d, m) { return d === ymd(new Date()) && m <= nowMin(); }
  function free(c, d, m) { return !past(d, m) && !taken(c, d, m); }
  function dateList(c) {
    var out = [], t = new Date();
    for (var i = 0; i < 14; i++) {
      var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
      if (CH[c].d.indexOf(d.getDay()) < 0) continue;
      var s = ymd(d); if (slotMins(c).some(function (m) { return free(c, s, m); })) out.push(s);
    }
    return out;
  }

  /* ---------- state ---------- */
  function fresh() {
    var u = user();
    return { step: 1, service: '', type: 'new', chamber: '', date: '', time: '', name: u.name || '', phone: u.phone || '', email: u.email || '', age: '', gender: '', reason: '', consent: false };
  }
  S = fresh();
  function applyType() { if (S.type === 'video') S.chamber = 'online'; else if (S.chamber === 'online') S.chamber = ''; }
  (function prefill() {
    var q; try { q = new URLSearchParams(W.location.search); } catch (e) { return; }
    var sv = q.get('service'), ch = q.get('chamber');
    if (sv && svName(sv)) S.service = sv;
    if (ch && CH[ch]) { S.chamber = ch; if (ch === 'online') S.type = 'video'; }
    if (sv === 'tele-neurology' && !ch) { S.type = 'video'; S.chamber = 'online'; }
  })();

  /* ---------- step 1 ---------- */
  function row(name, val, title, sub, right) {
    return '<label class="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 border border-ink/15 p-4 transition hover:border-forest has-[:checked]:border-forest has-[:checked]:bg-cream has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sea/50"><span class="flex items-start gap-3"><input type="radio" name="' + name + '" value="' + val + '" class="mt-1 h-4 w-4 shrink-0 accent-forest"/><span><span class="block text-sm font-bold text-ink">' + title + '</span>' + (sub ? '<span class="mt-0.5 block text-xs text-ink-soft">' + sub + '</span>' : '') + '</span></span>' + (right ? '<span class="shrink-0 font-serif text-lg text-forest">' + right + '</span>' : '') + '</label>';
  }
  function build1() {
    $('#service').innerHTML = '<option value="">Select a service</option>' + SV.map(function (s) { return '<option value="' + s[0] + '">' + esc(s[1]) + '</option>'; }).join('');
    $('#types').innerHTML = TY.map(function (t) { return row('type', t[0], t[1], '', bdt(t[2])); }).join('');
    $('#chambers').innerHTML = Object.keys(CH).map(function (k) { var c = CH[k]; return row('chamber', k, esc(c.n), esc(c.a) + '<br/>' + c.l + ' &middot; ' + ft(c.o) + ' to ' + ft(c.c)); }).join('');
    $('#genders').innerHTML = GEN.map(function (g) { return row('gender', g, g, '', ''); }).join('');
  }
  function sync1() {
    $('#service').value = S.service;
    $$('input[name=type]').forEach(function (i) { i.checked = i.value === S.type; });
    $$('input[name=chamber]').forEach(function (i) { i.checked = i.value === S.chamber; });
    $$('input[name=gender]').forEach(function (i) { i.checked = i.value === S.gender; });
  }
  function resetTime() { if (S.date && dateList(S.chamber || 'bashundhara').indexOf(S.date) < 0) { S.date = ''; S.time = ''; } }

  /* ---------- step 2 ---------- */
  function build2() {
    var c = S.chamber, o = CH[c], ds = dateList(c);
    $('#slot-hint').textContent = o.n + ' is open ' + o.l + ', ' + ft(o.o) + ' to ' + ft(o.c) + '. Slots are 15 minutes.';
    if (!ds.length) {
      $('#dates').innerHTML = '';
      $('#slots').innerHTML = '<div class="border border-ink/15 p-5 text-sm text-ink"><p class="font-bold">No open slots in the next 14 days.</p><p class="mt-1 text-ink-soft">Choose another chamber, or call <a href="tel:+8801811402300" class="font-bold text-forest underline underline-offset-4">+880 1811-402300</a> and we will find a time.</p><button type="button" data-edit="1" class="mt-3 text-sm font-bold text-forest underline underline-offset-8">Change chamber</button></div>';
      return;
    }
    if (ds.indexOf(S.date) < 0) { S.date = ''; S.time = ''; }
    $('#dates').innerHTML = ds.map(function (s) {
      var d = pd(s), on = s === S.date;
      return '<button type="button" data-date="' + s + '" aria-pressed="' + on + '" class="min-h-[72px] min-w-[4.75rem] shrink-0 snap-start border px-3 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ' + (on ? 'border-forest bg-forest text-white' : 'border-ink/20 bg-white text-ink hover:border-forest') + '"><span class="block text-xs font-bold uppercase tracking-[0.12em]">' + DAYS[d.getDay()].slice(0, 3) + '</span><span class="block font-serif text-2xl leading-tight">' + d.getDate() + '</span><span class="block text-xs">' + MON[d.getMonth()] + '</span></button>';
    }).join('');
    buildSlots();
  }
  function buildSlots() {
    if (!S.date) { $('#slots').innerHTML = '<p class="text-sm text-ink-soft">Select a date to see the times.</p>'; return; }
    $('#slots').innerHTML = '<p class="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-forest">' + fd(S.date) + '</p><div class="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">' + slotMins(S.chamber).map(function (m) {
      var ok = free(S.chamber, S.date, m), on = S.time === ft(m);
      return '<button type="button" data-time="' + m + '"' + (ok ? '' : ' disabled') + ' aria-pressed="' + on + '" class="min-h-[44px] border px-2 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ' + (on ? 'border-forest bg-forest text-white' : ok ? 'border-ink/20 bg-white text-ink hover:border-forest' : 'cursor-not-allowed border-ink/10 bg-ink/5 text-ink-soft/50 line-through') + '">' + ft(m) + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- step 3 ---------- */
  function fill3() {
    ['name', 'phone', 'email', 'age', 'reason'].forEach(function (k) { $('#' + k).value = S[k]; });
    $('#consent').checked = S.consent; $('#count').textContent = S.reason.length;
  }
  function v3() {
    var e = {}, a = +S.age;
    if (S.name.trim().length < 2) e.name = 'Enter your full name (at least 2 characters).';
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(S.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a Bangladesh mobile number, for example 01811402300.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.email.trim())) e.email = 'Enter a valid email address.';
    if (!/^\d{1,3}$/.test(S.age) || a < 1 || a > 110) e.age = 'Enter an age between 1 and 110.';
    if (!S.gender) e.gender = 'Select one option.';
    if (!S.consent) e.consent = 'Please agree to continue.';
    return e;
  }
  function show3(e, focus) {
    var ids = ['name', 'phone', 'email', 'age', 'gender', 'consent'], list = [];
    ids.forEach(function (id) {
      $('#err-' + id).textContent = e[id] || '';
      var el = $('#' + id); if (!el) return;
      el.setAttribute('aria-invalid', e[id] ? 'true' : 'false');
      ['border-danger', 'ring-2', 'ring-danger/20'].forEach(function (c) { el.classList.toggle(c, !!e[id]); });
      if (e[id]) list.push('<li><button type="button" data-focus="' + id + '" class="text-left font-semibold underline underline-offset-4">' + esc(e[id]) + '</button></li>');
    });
    var box = $('#errsum');
    box.classList.toggle('hidden', !list.length);
    box.innerHTML = list.length ? '<p class="font-bold">Please fix ' + list.length + (list.length > 1 ? ' fields' : ' field') + ' before continuing.</p><ul class="mt-2 list-disc space-y-1 pl-5">' + list.join('') + '</ul>' : '';
    if (list.length && focus) box.focus();
  }

  /* ---------- step 4 ---------- */
  function fee() { return typeOf(S.type)[2]; }
  function blk(n, t, body) { return '<div class="flex items-start justify-between gap-4 border-b border-ink/10 py-5"><div class="min-w-0"><p class="text-xs font-bold uppercase tracking-[0.14em] text-forest">' + t + '</p><div class="mt-2 break-words text-sm leading-relaxed text-ink">' + body + '</div></div>' + (n ? '<button type="button" data-edit="' + n + '" class="shrink-0 py-1 text-sm font-bold text-forest underline underline-offset-8 hover:text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">Edit<span class="sr-only"> ' + t + '</span></button>' : '') + '</div>'; }
  function summary(r, edit) {
    var n = function (x) { return edit ? x : 0; };
    return blk(n(1), 'Visit', '<strong>' + esc(r.serviceName) + '</strong><br/>' + esc(r.type)) +
      blk(n(1), 'Chamber', '<strong>' + esc(r.chamberName) + '</strong><br/>' + esc(r.addr)) +
      blk(n(2), 'Date and time', '<strong>' + fd(r.date) + '</strong><br/>' + r.time + ' (15 minutes)') +
      blk(n(3), 'Patient', '<strong>' + esc(r.name) + '</strong><br/>' + esc(r.phone) + ' &middot; ' + esc(r.email) + '<br/>' + esc(r.age) + ' years, ' + esc(r.gender) + (r.reason ? '<br/><span class="text-ink-soft">' + esc(r.reason) + '</span>' : '')) +
      blk(0, 'Fee', '<strong>' + bdt(r.fee) + '</strong>, paid at the chamber');
  }
  function draft() {
    return { serviceName: svName(S.service), type: typeOf(S.type)[1], chamberName: CH[S.chamber].n, addr: CH[S.chamber].a, date: S.date, time: S.time, name: S.name.trim(), phone: S.phone.trim(), email: S.email.trim(), age: S.age, gender: S.gender, reason: S.reason.trim(), fee: fee() };
  }

  /* ---------- navigation ---------- */
  function paint() {
    var st = S.step;
    $('#steps').innerHTML = LABELS.map(function (l, i) {
      var n = i + 1, cur = n === st || (st === 4 && n === 3), w = n < st ? 'w-full' : n === st ? 'w-1/2' : 'w-0';
      return '<li' + (cur ? ' aria-current="step"' : '') + '><div class="h-0.5 bg-ink/15"><div class="h-full bg-sea transition-all duration-500 ' + w + '"></div></div><p class="mt-2 text-xs font-bold uppercase tracking-[0.14em] ' + (cur ? 'block text-ink' : 'hidden text-ink-soft sm:block') + '">' + l + '</p></li>';
    }).join('');
    $('#stepnote').textContent = st === 4 ? 'Review and confirm' : LABELS[st - 1];
    $('#next').textContent = st === 3 ? 'Review' : st === 4 ? 'Confirm appointment' : 'Continue';
    $('#back').classList.toggle('invisible', st === 1);
  }
  function go(n, quiet) {
    S.step = n;
    $$('#book section[data-step]').forEach(function (p) { p.hidden = +p.dataset.step !== n; });
    if (n === 1) sync1();
    if (n === 2) build2();
    if (n === 3) { fill3(); show3({}, false); }
    if (n === 4) $('#summary').innerHTML = summary(draft(), true);
    paint();
    var h = $('#h-' + n); live(h.textContent + '. ' + $('#stepnote').textContent);
    if (!quiet) {
      var f = $('#flow'); if (f.getBoundingClientRect().top < 0) W.scrollTo({ top: f.getBoundingClientRect().top + W.scrollY - 96, behavior: 'smooth' });
      h.focus({ preventScroll: true });
    }
  }
  function next() {
    if (busy) return;
    if (S.step === 1) {
      var e = $('#err1');
      if (!S.service) { e.textContent = 'Select a service to continue.'; $('#service').focus(); return; }
      if (!S.chamber) { e.textContent = 'Select a chamber to continue.'; $('input[name=chamber]').focus(); return; }
      e.textContent = ''; return go(2);
    }
    if (S.step === 2) {
      if (!S.date || !S.time || !free(S.chamber, S.date, tm(S.time))) { S.time = ''; $('#err2').textContent = S.date ? 'Select an available time to continue.' : 'Select a date and a time to continue.'; if (S.date) buildSlots(); return; }
      $('#err2').textContent = ''; return go(3);
    }
    if (S.step === 3) { tried3 = true; var er = v3(); show3(er, true); if (Object.keys(er).length) return; return go(4); }
    confirm();
  }
  function ref() {
    var d = new Date(), used = loadA().map(function (a) { return a.ref; }), r;
    do { r = 'DAK-' + String(d.getFullYear()).slice(2) + p2(d.getMonth() + 1) + '-' + (1000 + Math.floor(Math.random() * 9000)); } while (used.indexOf(r) >= 0);
    return r;
  }
  function confirm() {
    busy = true; var b = $('#next'); b.disabled = true; b.textContent = 'Confirming...';
    setTimeout(function () {
      busy = false; b.disabled = false;
      if (booked(S.chamber, S.date, tm(S.time))) { S.time = ''; W.Toast && W.Toast.show('That time was just taken. Please pick another.', 'error'); go(2); $('#err2').textContent = 'That time was just taken. Select another.'; return; }
      var d = draft(), rec = { ref: ref(), service: S.service, serviceName: d.serviceName, chamber: S.chamber, chamberName: d.chamberName, date: d.date, time: d.time, name: d.name, phone: d.phone, email: d.email, notes: 'Visit type: ' + d.type + '. Age ' + d.age + ', ' + d.gender + '.' + (d.reason ? ' Reason: ' + d.reason : ''), createdAt: new Date().toISOString() };
      var l = loadA(); l.push(rec); saveA(l);
      done(rec, d);
    }, 1200);
  }
  function done(rec, d) {
    d.ref = rec.ref; D.__last = rec;
    $('#flow').hidden = true; $('#done').hidden = false;
    $('#done-ref').textContent = rec.ref; $('#done-sum').innerHTML = summary(d, false);
    live('Appointment confirmed. Reference ' + rec.ref + '.');
    var f = $('#done'); W.scrollTo({ top: f.getBoundingClientRect().top + W.scrollY - 140, behavior: 'smooth' });
    $('#done-h').focus({ preventScroll: true });
    W.Toast && W.Toast.show('Appointment confirmed: ' + rec.ref, 'success');
  }

  /* ---------- calendar file ---------- */
  function icsText(s) { return String(s).replace(/[\\;,]/g, function (c) { return '\\' + c; }).replace(/\n/g, '\\n'); }
  function dl(r) {
    var m = tm(r.time), e = m + 15, d = r.date.replace(/-/g, '');
    var z = function (x) { return d + 'T' + p2(Math.floor(x / 60)) + p2(x % 60) + '00'; };
    var out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dr. Ayesha Karim//Appointments//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VTIMEZONE', 'TZID:Asia/Dhaka', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0600', 'TZOFFSETTO:+0600', 'TZNAME:+06', 'END:STANDARD', 'END:VTIMEZONE', 'BEGIN:VEVENT',
      'UID:' + r.ref + '@drayeshakarim.com', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d{3}/g, ''), 'DTSTART;TZID=Asia/Dhaka:' + z(m), 'DTEND;TZID=Asia/Dhaka:' + z(e),
      'SUMMARY:' + icsText('Appointment with Dr. Ayesha Karim'), 'LOCATION:' + icsText(r.chamber === 'online' ? 'Video consultation (link sent by SMS and email)' : r.chamberName + ', ' + CH[r.chamber].a),
      'DESCRIPTION:' + icsText('Reference ' + r.ref + '. ' + r.serviceName + '. Arrive 10 minutes early and bring previous reports. Helpline +880 1811-402300.'),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Appointment reminder', 'TRIGGER:-PT2H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var blob = new Blob([out], { type: 'text/calendar;charset=utf-8' }), a = D.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = r.ref + '.ics'; D.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- events ---------- */
  function wire() {
    var f = $('#book');
    f.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    $('#back').addEventListener('click', function () { if (S.step > 1 && !busy) go(S.step - 1); });
    f.addEventListener('change', function (e) {
      var t = e.target, n = t.name || t.id;
      if (n === 'service') { S.service = t.value; if (t.value === 'tele-neurology') { S.type = 'video'; applyType(); S.date = ''; S.time = ''; sync1(); } }
      else if (n === 'type') { S.type = t.value; applyType(); resetTime(); sync1(); }
      else if (n === 'chamber') { S.chamber = t.value; if (t.value === 'online') S.type = 'video'; else if (S.type === 'video') S.type = 'new'; S.date = ''; S.time = ''; sync1(); }
      else if (n === 'gender') S.gender = t.value;
      else if (n === 'consent') S.consent = t.checked;
      else return;
      $('#err1').textContent = ''; if (tried3 && S.step === 3) show3(v3(), false);
    });
    f.addEventListener('input', function (e) {
      var k = e.target.id; if (['name', 'phone', 'email', 'age', 'reason'].indexOf(k) < 0) return;
      S[k] = e.target.value; if (k === 'reason') $('#count').textContent = S.reason.length;
      if (tried3) show3(v3(), false);
    });
    f.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null; if (!b) return;
      if (b.dataset.date) { S.date = b.dataset.date; if (S.time && !free(S.chamber, S.date, tm(S.time))) S.time = ''; $('#err2').textContent = ''; build2(); var x = $('[data-date="' + S.date + '"]'); if (x) x.focus({ preventScroll: true }); }
      else if (b.dataset.time) { S.time = ft(+b.dataset.time); $('#err2').textContent = ''; buildSlots(); var y = $('[data-time="' + b.dataset.time + '"]'); if (y) y.focus({ preventScroll: true }); live('Selected ' + S.time + ' on ' + fd(S.date)); }
      else if (b.dataset.edit) go(+b.dataset.edit);
      else if (b.dataset.focus) { var el = b.dataset.focus === 'gender' ? $('input[name=gender]') : $('#' + b.dataset.focus); if (el) el.focus(); }
    });
    $('#ics').addEventListener('click', function () { if (D.__last) dl(D.__last); });
    $('#print').addEventListener('click', function () { W.print(); });
    $('#again').addEventListener('click', function () {
      S = fresh(); tried3 = false; $('#done').hidden = true; $('#flow').hidden = false; $('#err1').textContent = '';
      go(1, true); W.scrollTo({ top: 0, behavior: 'smooth' }); $('#h-1').focus({ preventScroll: true });
    });
  }

  build1(); wire(); go(1, true);
  if (W.DAK && W.DAK.refresh) W.DAK.refresh();
})();
