/* PART 5: faqs.js. Data-driven accordion with category + live search filtering, highlighting and FAQPage JSON-LD. */
(function () {
  'use strict';
  var doc = document;
  var list = doc.getElementById('faq-list');
  if (!list) return;

  var FAQ = [
    { c: 'Booking', q: 'How do I book an appointment?', a: 'Use the online booking form, call or message +880 1811-402300 on WhatsApp. Choose a chamber and a 15-minute slot. Nothing is charged online; you pay at the chamber.', l: ['appointment.html', 'Book Appointment'] },
    { c: 'Booking', q: 'Can I reschedule or cancel my appointment?', a: 'Yes. Please tell us at least 3 hours before your slot by phone or WhatsApp so the time can go to another patient. You can book a new slot at no extra charge.', l: ['contact.html', 'Contact the clinic'] },
    { c: 'Booking', q: 'Do you offer video consultations?', a: 'Yes. Video consultations run on Fridays, 8:00 PM to 10:00 PM, when the physical chambers are closed. The link is sent by SMS and email, and the fee is ৳ 1,000.', l: ['chambers.html#online', 'Video consultation details'] },
    { c: 'Visits & Fees', q: 'What should I bring to my first visit?', a: 'Bring previous prescriptions, test reports and scans (including films or discs), a list of current medicines, and a family member if you can. Notes on when your symptoms began are very helpful.' },
    { c: 'Visits & Fees', q: 'How long does a consultation take?', a: 'Slots are 15 minutes, and a first visit often runs a little longer because the history matters. If a longer discussion is needed, we will plan a follow-up rather than rush.' },
    { c: 'Visits & Fees', q: 'Which payment methods do you accept?', a: 'Cash, bKash, Nagad and cards at the chamber. Fees are in BDT: new patient ৳ 1,200, follow-up within 30 days ৳ 700, report review ৳ 500 and video consultation ৳ 1,000.' },
    { c: 'Visits & Fees', q: 'Do you see children?', a: 'Dr. Ayesha sees older children and teenagers with headaches, seizures and similar concerns. For infants and young children we will advise on the right paediatric neurology referral when you call.' },
    { c: 'Tests & Reports', q: 'Can I get an EEG or NCS/EMG on the same day?', a: 'Yes, at the Bashundhara and Mirpur chambers when you book the test with your visit. An EEG is ৳ 2,000 and NCS/EMG is ৳ 4,000. Tell us when booking so enough time is kept for you.', l: ['service-details.html?service=eeg-nerve-conduction-tests', 'About the tests'] },
    { c: 'Tests & Reports', q: 'How soon will I get my reports?', a: 'EEG and NCS/EMG reports are normally ready within 24 hours, and Dr. Ayesha reviews them with you at your follow-up. A report review visit costs ৳ 500.' },
    { c: 'Conditions', q: 'When should I see a neurologist for headaches?', a: 'See a neurologist if headaches are new after the age of 50, are getting worse, wake you from sleep, come with weakness, vision changes or confusion, or if painkillers are needed most days.' },
    { c: 'Conditions', q: 'What should I do in a stroke or seizure emergency?', a: 'Call 999 or go to the nearest emergency department at once. Note the time symptoms began. For a stroke, face drooping, arm weakness or slurred speech means every minute counts. Do not wait for an appointment.', l: ['blog-details.html?post=know-the-signs-of-stroke', 'Know the signs of stroke'] },
    { c: 'Privacy', q: 'Is my medical information kept private?', a: 'Yes. Your records are confidential and shared only with your consent or where the law requires it. We never sell personal information.', l: ['privacy.html', 'Read the Privacy Policy'] },
    { c: 'Privacy', q: 'What does this website store on my device?', a: 'Only small items in your browser, such as your sign-in name and a copy of your booking or message reference. They stay on your device and you can clear them in your browser settings.', l: ['privacy.html', 'Cookies and local storage'] }
  ];

  var state = { cat: 'All', q: '' };
  var input = doc.getElementById('faq-search'), clear = doc.getElementById('faq-clear'), form = doc.getElementById('faq-search-form');
  var count = doc.getElementById('faq-count'), empty = doc.getElementById('faq-empty'), reset = doc.getElementById('faq-reset');
  var catBox = doc.getElementById('faq-cats'), catBtns = Array.prototype.slice.call(catBox.querySelectorAll('[data-cat]'));

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rx(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function hl(text, q) {
    if (!q) return esc(text);
    var re = new RegExp('(' + rx(q) + ')', 'gi');
    return text.split(re).map(function (p, i) { return i % 2 ? '<mark class="bg-mint px-0.5 text-ink">' + esc(p) + '</mark>' : esc(p); }).join('');
  }

  function render() {
    var q = state.q.trim(), ql = q.toLowerCase();
    var items = FAQ.filter(function (f) {
      return (state.cat === 'All' || f.c === state.cat) && (!ql || (f.q + ' ' + f.a).toLowerCase().indexOf(ql) > -1);
    });
    list.innerHTML = items.map(function (f, i) {
      var id = 'faq-' + i;
      return '<details class="group border-t border-ink/10"' + (q ? ' open' : '') + '>' +
        '<summary class="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-serif text-xl font-medium text-ink transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest [&::-webkit-details-marker]:hidden">' +
        '<span>' + hl(f.q, q) + '</span>' +
        '<span aria-hidden="true" class="grid h-9 w-9 shrink-0 place-items-center border border-forest/30 text-forest transition duration-300 group-open:rotate-45 group-open:bg-forest group-open:text-white"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span></summary>' +
        '<div id="' + id + '" class="max-w-2xl pb-7 pr-12 text-base leading-relaxed text-ink-soft"><p>' + hl(f.a, q) + '</p>' +
        (f.l ? '<a href="' + f.l[0] + '" class="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-forest underline-offset-8 hover:underline">' + esc(f.l[1]) + ' <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' : '') +
        '</div></details>';
    }).join('');
    list.classList.toggle('hidden', !items.length);
    empty.classList.toggle('hidden', !!items.length);
    var n = items.length, w = n === 1 ? 'question' : 'questions';
    count.textContent = q ? (n + ' ' + w + ' match \u201C' + q + '\u201D' + (state.cat === 'All' ? '' : ' in ' + state.cat)) : (n + ' ' + w + (state.cat === 'All' ? '' : ' in ' + state.cat));
    clear.hidden = !state.q;
  }

  function setCat(c) {
    state.cat = c;
    catBtns.forEach(function (b) {
      var on = b.getAttribute('data-cat') === c;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      ['border-forest', 'text-forest', 'font-bold'].forEach(function (k) { b.classList.toggle(k, on); });
      ['border-transparent', 'text-ink-soft', 'font-semibold'].forEach(function (k) { b.classList.toggle(k, !on); });
    });
    render();
  }

  catBtns.forEach(function (b) { b.addEventListener('click', function () { setCat(b.getAttribute('data-cat')); }); });
  input.addEventListener('input', function () { state.q = input.value; render(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  clear.addEventListener('click', function () { input.value = ''; state.q = ''; render(); input.focus(); });
  reset.addEventListener('click', function () { input.value = ''; state.q = ''; setCat('All'); input.focus(); });

  /* FAQPage structured data from the same array */
  try {
    var ld = doc.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQ.map(function (f) { return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; })
    });
    doc.head.appendChild(ld);
  } catch (e) { /* ignore */ }

  render();
})();
