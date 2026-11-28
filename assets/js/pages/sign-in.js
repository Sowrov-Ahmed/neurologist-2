/* PART 5: sign-in.js. Frontend-only sign in / create account. Writes localStorage "dak:user" {name,email,phone?}. */
(function () {
  'use strict';
  var doc = document, win = window;
  var $ = function (id) { return doc.getElementById(id); };
  if (!$('form-signin')) return;

  var PHONE = /^(?:\+?88)?01[3-9]\d{8}$/, EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var NEXT_OK = ['index.html', 'about.html', 'services.html', 'service-details.html', 'chambers.html', 'appointment.html', 'blog.html', 'blog-details.html', 'testimonials.html', 'contact.html', 'faqs.html', 'terms.html', 'privacy.html'];

  function read(k, d) { try { var v = JSON.parse(win.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { win.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function remove(k) { try { win.localStorage.removeItem(k); } catch (e) { /* ignore */ } }

  /* ---- URL parameters ---- */
  var qs = {}; try { new URLSearchParams(win.location.search).forEach(function (v, k) { qs[k] = v; }); } catch (e) { qs = {}; }
  var next = NEXT_OK.indexOf(qs.next) > -1 ? qs.next : 'index.html';

  /* ---- error helpers ---- */
  function setErr(id, msg) {
    var el = $(id), er = $('err-' + id); if (!el || !er) return;
    var bad = ['border-danger', 'ring-2', 'ring-danger/20'];
    if (msg) { bad.forEach(function (c) { el.classList.add(c); }); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'err-' + id); er.textContent = msg; er.hidden = false; }
    else { bad.forEach(function (c) { el.classList.remove(c); }); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); er.textContent = ''; er.hidden = true; }
    return !msg;
  }
  function vEmail(id) { var v = $(id).value.trim(); return setErr(id, !v ? 'Please enter your email.' : !EMAIL.test(v) ? 'Enter a valid email address.' : ''); }
  function vPass(id) { var v = $(id).value; return setErr(id, !v ? 'Please enter your password.' : v.length < 8 ? 'Use at least 8 characters.' : ''); }
  function vName(id) { return setErr(id, $(id).value.trim().length < 2 ? 'Please enter your full name.' : ''); }
  function vPhone(id) { return setErr(id, !PHONE.test($(id).value.replace(/[\s-]/g, '')) ? 'Enter a valid Bangladesh mobile number, for example 01811402300.' : ''); }
  function live(id, fn) { var el = $(id); el.addEventListener('blur', function () { fn(id); }); el.addEventListener('input', function () { if (el.hasAttribute('aria-invalid')) fn(id); }); }

  /* ---- tabs ---- */
  var tabs = { signin: $('tab-signin'), signup: $('tab-signup') }, panels = { signin: $('panel-signin'), signup: $('panel-signup') };
  var title = $('auth-title'), sub = $('auth-sub');
  var COPY = {
    signin: ['Welcome <em class="font-medium italic text-forest">back</em>', 'Sign in to book faster and see your appointments in one place.'],
    signup: ['Create your <em class="font-medium italic text-forest">account</em>', 'It takes a minute, and your details are filled in for every booking.']
  };
  function setMode(m, focus) {
    ['signin', 'signup'].forEach(function (k) {
      var on = k === m, t = tabs[k];
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      ['border-forest', 'text-forest', 'font-bold'].forEach(function (c) { t.classList.toggle(c, on); });
      ['border-transparent', 'text-ink-soft', 'font-semibold'].forEach(function (c) { t.classList.toggle(c, !on); });
      panels[k].hidden = !on;
    });
    title.innerHTML = COPY[m][0]; sub.textContent = COPY[m][1];
    if (focus) tabs[m].focus();
  }
  tabs.signin.addEventListener('click', function () { setMode('signin'); });
  tabs.signup.addEventListener('click', function () { setMode('signup'); });
  [tabs.signin, tabs.signup].forEach(function (t) {
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault(); setMode(t === tabs.signin ? (e.key === 'ArrowLeft' || e.key === 'Home' ? 'signin' : 'signup') : (e.key === 'ArrowRight' || e.key === 'End' ? 'signup' : 'signin'), true);
      }
    });
  });
  setMode(qs.mode === 'signup' ? 'signup' : 'signin');

  /* ---- show / hide password ---- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-pw]'), function (b) {
    b.addEventListener('click', function () {
      var inp = $(b.getAttribute('data-pw')), show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.setAttribute('aria-pressed', show ? 'true' : 'false'); b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      var s = b.querySelector('[data-slash]'); if (s) s.classList.toggle('hidden', !show);
    });
  });

  /* ---- strength meter ---- */
  var segs = Array.prototype.slice.call(doc.querySelectorAll('[data-seg]')), hint = $('pw-hint');
  var LEVELS = [
    ['Use 8 or more characters.', 'bg-ink/15'], ['Weak. Add more characters.', 'bg-danger'], ['Fair. Add numbers or capitals.', 'bg-sea'], ['Good.', 'bg-forest'], ['Strong.', 'bg-forest']
  ];
  var ALL = ['bg-ink/15', 'bg-danger', 'bg-sea', 'bg-forest'];
  function score(v) {
    if (!v) return 0;
    var s = 0; if (v.length >= 8) s++; if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++; if (/\d/.test(v)) s++; if (/[^A-Za-z0-9]/.test(v) || v.length >= 14) s++;
    if (v.length < 8) s = Math.min(s, 1); return Math.max(1, s);
  }
  $('su-pass').addEventListener('input', function () {
    var n = score(this.value);
    segs.forEach(function (sg, i) { ALL.forEach(function (c) { sg.classList.remove(c); }); sg.classList.add(i < n ? LEVELS[n][1] : 'bg-ink/15'); });
    hint.textContent = LEVELS[n][0];
  });

  /* ---- name from email ---- */
  function nameFromEmail(email) {
    var p = String(email).split('@')[0].replace(/[0-9]+/g, ' ').split(/[._\-+\s]+/).filter(Boolean);
    if (!p.length) return 'Friend';
    return p.map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' ');
  }

  /* ---- finish ---- */
  var forms = $('auth-forms'), done = $('auth-done'), account = $('auth-account');
  function finish(user) {
    write('dak:user', user);
    forms.classList.add('hidden'); account.classList.add('hidden'); done.classList.remove('hidden');
    $('done-title').textContent = 'Welcome, ' + user.name.split(' ')[0];
    done.focus();
    if (win.Toast) win.Toast.show('Signed in as ' + user.email, 'success');
    win.setTimeout(function () { win.location.href = next; }, 1200);
  }
  function busy(btn, on, text) { btn.disabled = on; btn.textContent = on ? text : btn.getAttribute('data-label'); btn.setAttribute('aria-busy', on ? 'true' : 'false'); }
  ['si-submit', 'su-submit'].forEach(function (id) { $(id).setAttribute('data-label', $(id).textContent.trim()); });

  /* ---- sign in ---- */
  live('si-email', vEmail); live('si-pass', vPass);
  $('form-signin').addEventListener('submit', function (e) {
    e.preventDefault(); $('si-status').textContent = '';
    var a = vEmail('si-email'), b = vPass('si-pass');
    if (!a || !b) { $(!a ? 'si-email' : 'si-pass').focus(); $('si-status').textContent = 'Please fix the highlighted fields.'; return; }
    var btn = $('si-submit'); busy(btn, true, 'Signing in');
    win.setTimeout(function () {
      var email = $('si-email').value.trim(), old = read('dak:user', null), user;
      if (old && old.email && String(old.email).toLowerCase() === email.toLowerCase()) user = { name: old.name || nameFromEmail(email), email: email };
      else user = { name: nameFromEmail(email), email: email };
      if (old && old.phone && old.email && String(old.email).toLowerCase() === email.toLowerCase()) user.phone = old.phone;
      busy(btn, false); finish(user);
    }, 700);
  });

  /* ---- forgot password ---- */
  var ft = $('forgot-toggle'), fp = $('forgot-panel');
  ft.addEventListener('click', function () {
    var open = ft.getAttribute('aria-expanded') !== 'true';
    ft.setAttribute('aria-expanded', open ? 'true' : 'false'); fp.hidden = !open;
    if (open) { if (!$('fg-email').value) $('fg-email').value = $('si-email').value; $('fg-email').focus(); }
  });
  live('fg-email', vEmail);
  $('form-forgot').addEventListener('submit', function (e) {
    e.preventDefault(); $('fg-status').textContent = '';
    if (!vEmail('fg-email')) { $('fg-email').focus(); return; }
    $('fg-status').textContent = 'If this email is registered, a reset link is on its way.';
  });

  /* ---- create account ---- */
  live('su-name', vName); live('su-phone', vPhone); live('su-email', vEmail);
  live('su-pass', vPass);
  function vConfirm() { var v = $('su-pass2').value; return setErr('su-pass2', !v ? 'Please repeat your password.' : v !== $('su-pass').value ? 'The passwords do not match.' : ''); }
  $('su-pass2').addEventListener('blur', vConfirm);
  $('su-pass2').addEventListener('input', function () { if (this.hasAttribute('aria-invalid')) vConfirm(); });
  $('su-pass').addEventListener('input', function () { if ($('su-pass2').value) vConfirm(); });
  function vConsent() { return setErr('su-consent', $('su-consent').checked ? '' : 'Please accept the Terms and the Privacy Policy to continue.'); }
  $('su-consent').addEventListener('change', vConsent);

  $('form-signup').addEventListener('submit', function (e) {
    e.preventDefault(); $('su-status').textContent = '';
    var checks = [['su-name', vName], ['su-phone', vPhone], ['su-email', vEmail], ['su-pass', vPass], ['su-pass2', vConfirm], ['su-consent', vConsent]], bad = null;
    checks.forEach(function (c) { if (!c[1](c[0]) && !bad) bad = c[0]; });
    if (bad) { $(bad).focus(); $('su-status').textContent = 'Please fix the highlighted fields.'; return; }
    var btn = $('su-submit'); busy(btn, true, 'Creating account');
    win.setTimeout(function () {
      busy(btn, false);
      finish({ name: $('su-name').value.trim().replace(/\s+/g, ' '), email: $('su-email').value.trim(), phone: $('su-phone').value.replace(/[\s-]/g, '') });
    }, 800);
  });

  /* ---- social ---- */
  $('social-google').addEventListener('click', function () { if (win.Toast) win.Toast.show('Social sign-in is not available yet', 'info'); });

  /* ---- already signed in ---- */
  var cur = read('dak:user', null);
  if (cur && cur.name && cur.email && !qs.mode) {
    $('acct-name').textContent = cur.name; $('acct-email').textContent = cur.email; $('acct-go').setAttribute('href', next);
    account.classList.remove('hidden'); forms.classList.add('hidden');
    title.innerHTML = 'You are <em class="font-medium italic text-forest">signed in</em>'; sub.textContent = 'Continue where you left off, or sign out below.';
    $('acct-out').addEventListener('click', function () {
      remove('dak:user'); account.classList.add('hidden'); forms.classList.remove('hidden'); setMode('signin');
      if (win.Toast) win.Toast.show('You have been signed out.', 'info');
    });
  }
})();
