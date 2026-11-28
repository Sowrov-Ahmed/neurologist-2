/* PART 5: contact.js. Validation, loading state, success panel, saves to localStorage "dak:messages". */
(function () {
  'use strict';
  var doc = document, win = window;
  var form = doc.getElementById('contact-form');
  if (!form) return;
  var wrap = doc.getElementById('contact-form-wrap'), ok = doc.getElementById('contact-success');
  var refEl = doc.getElementById('contact-ref'), firstEl = doc.getElementById('contact-first');
  var again = doc.getElementById('contact-again'), status = doc.getElementById('contact-status');
  var btn = doc.getElementById('c-submit'), spin = doc.getElementById('c-spin'), label = doc.getElementById('c-label');
  var count = doc.getElementById('c-count');
  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/, EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var F = {
    name: doc.getElementById('c-name'), phone: doc.getElementById('c-phone'), email: doc.getElementById('c-email'),
    subject: doc.getElementById('c-subject'), message: doc.getElementById('c-message')
  };
  var ORDER = ['name', 'phone', 'email', 'subject', 'message'];

  function read(key, fallback) { try { var v = JSON.parse(win.localStorage.getItem(key)); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function write(key, val) { try { win.localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } }

  function setError(k, msg) {
    var el = F[k], err = doc.getElementById('err-c-' + k);
    var bad = ['border-danger', 'ring-2', 'ring-danger/20'];
    if (msg) {
      bad.forEach(function (c) { el.classList.add(c); });
      el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'err-c-' + k);
      err.textContent = msg; err.hidden = false;
    } else {
      bad.forEach(function (c) { el.classList.remove(c); });
      el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
      err.textContent = ''; err.hidden = true;
    }
  }
  function check(k) {
    var v = F[k].value.trim(), m = '';
    if (k === 'name' && v.length < 2) m = 'Please enter your full name.';
    if (k === 'phone' && !PHONE.test(v.replace(/[\s-]/g, ''))) m = 'Enter a valid Bangladesh mobile number, for example 01811402300.';
    if (k === 'email' && v && !EMAIL.test(v)) m = 'Enter a valid email address or leave it blank.';
    if (k === 'subject' && !v) m = 'Please choose a subject.';
    if (k === 'message' && v.length < 10) m = 'Please write at least 10 characters.';
    setError(k, m);
    return !m;
  }

  ORDER.forEach(function (k) {
    F[k].addEventListener('blur', function () { check(k); });
    F[k].addEventListener(k === 'subject' ? 'change' : 'input', function () { if (F[k].hasAttribute('aria-invalid')) check(k); });
  });
  F.message.addEventListener('input', function () { count.textContent = String(F.message.value.length); });

  var user = read('dak:user', null);
  if (user && typeof user === 'object') {
    if (user.name && !F.name.value) F.name.value = String(user.name);
    if (user.phone && !F.phone.value) F.phone.value = String(user.phone);
    if (user.email && !F.email.value) F.email.value = String(user.email);
  }

  function makeRef(list) {
    var used = {}, i, r;
    list.forEach(function (m) { if (m && m.ref) used[m.ref] = 1; });
    for (i = 0; i < 40; i++) { r = 'DAK-MSG-' + String(Math.floor(1000 + Math.random() * 9000)); if (!used[r]) return r; }
    return 'DAK-MSG-' + String(Date.now()).slice(-4);
  }
  function loading(on) {
    btn.disabled = on; spin.classList.toggle('hidden', !on); label.textContent = on ? 'Sending' : 'Send message';
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var firstBad = null;
    ORDER.forEach(function (k) { if (!check(k) && !firstBad) firstBad = k; });
    if (firstBad) { F[firstBad].focus(); status.textContent = 'Please fix the highlighted fields.'; return; }
    loading(true);
    win.setTimeout(function () {
      var list = read('dak:messages', []); if (!Array.isArray(list)) list = [];
      var ref = makeRef(list);
      list.push({
        ref: ref, name: F.name.value.trim(), phone: F.phone.value.replace(/[\s-]/g, ''), email: F.email.value.trim(),
        subject: F.subject.value, message: F.message.value.trim(), createdAt: new Date().toISOString()
      });
      write('dak:messages', list);
      refEl.textContent = ref;
      firstEl.textContent = F.name.value.trim().split(/\s+/)[0];
      wrap.classList.add('hidden'); ok.classList.remove('hidden'); ok.focus();
      loading(false);
      if (win.Toast) win.Toast.show('Message sent. Reference ' + ref, 'success');
    }, 900);
  });

  again.addEventListener('click', function () {
    form.reset(); count.textContent = '0';
    ORDER.forEach(function (k) { setError(k, ''); });
    if (user && user.name) F.name.value = String(user.name);
    ok.classList.add('hidden'); wrap.classList.remove('hidden'); F.name.focus();
  });
})();
