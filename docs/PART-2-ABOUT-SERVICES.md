# PART 2: About, Services, Service Details

## Files
- `about.html` (key `about`), `services.html` (key `services`), `service-details.html` (key `service-details`)
- `assets/js/pages/about.js`, `services.js`, `service-details.js`
- `assets/js/data/services-data.js` (defines `window.DAK_SERVICES`)
- `assets/img/services/<slug>.svg` x8 (640x480, mint/sea line art for dark panels)
- `docs/PART-2-ABOUT-SERVICES.md`

Script order on service pages: `core.js`, `components.js`, `data/services-data.js`, page script (all `defer`).

## `DAK_SERVICES` schema
`{ slug, name, short, fromFee (number), group, icon (inline SVG string), image, overview, conditions[6], symptoms[5], pathway[{title,text}x4], tests[3-4], visit{duration,fee,followUp}, faqs[{q,a}x3], related[2 slugs] }`

Groups: `Brain & Stroke`, `Seizure & Headache`, `Movement & Memory`, `Nerves & Testing`, `Online`.

Example (abridged to one item per list):
```js
{ slug: "epilepsy-care", name: "Epilepsy Care",
  short: "Accurate diagnosis and long-term seizure control", fromFee: 1200,
  group: "Seizure & Headache", icon: "<svg ...>", image: "assets/img/services/epilepsy-care.svg",
  overview: "The right diagnosis decides the right treatment. ...",
  conditions: ["Focal and generalised epilepsy", "..."],
  symptoms: ["Sudden blank staring or lost time", "..."],
  pathway: [{ title: "Detailed history", text: "Your account, a witness account and any phone video." }, "..."],
  tests: ["EEG recording in the chamber", "..."],
  visit: { duration: "15 to 20 minutes", fee: "৳ 1,200", followUp: "৳ 700 within 30 days" },
  faqs: [{ q: "Can epilepsy be controlled?", a: "Most people reach good seizure control ..." }, "..."],
  related: ["eeg-nerve-conduction-tests", "tele-neurology"] }
```

## URL parameters
- `service-details.html?service=<slug>`; unknown or missing falls back to the first service.

## Service-detail URLs to test
- `service-details.html?service=stroke-prevention-recovery`
- `service-details.html?service=epilepsy-care`
- `service-details.html?service=headache-migraine-clinic`
- `service-details.html?service=movement-disorders`
- `service-details.html?service=memory-cognitive-health`
- `service-details.html?service=neuropathy-nerve-pain`
- `service-details.html?service=eeg-nerve-conduction-tests`
- `service-details.html?service=tele-neurology`

## Outgoing links
`appointment.html`, `appointment.html?service=<slug>`, `service-details.html?service=<slug>`, `contact.html`, `chambers.html`, `services.html`, `tel:+8801811402300`.

## Images used
`doctor/clinic-wide.webp` (services band, details closing band), `doctor/hero-portrait.webp` (about hero), `doctor/desk-wide.webp` (about story), `doctor/hallway-wide.webp` (about philosophy), `brand/contours-mint.svg` (all heroes), plus the 8 service SVGs.

## Decisions
- Memberships beyond the Content Bible: Bangladesh Medical Association and Bangladesh Stroke Society (plausible, fictional use).
- Credential years: MBBS 2002 to 2007, FCPS 2009 to 2011, MD Neurology 2011 to 2014, Stroke Fellowship 2016 to 2017, Assistant Professor 2018 to present (practising since 2014).
- EEG & Nerve Conduction visit length is "30 to 60 minutes" because testing takes longer than a consultation; its fee is shown as ৳ 2,000 (from fee).
- Mobile booking bar on service details is `fixed` with right padding so the global back-to-top button does not cover the Book button; it slides away when the closing band is in view.
- Service images use `object-contain` so the 4:3 art is not cropped inside the 80px square.
- Symptoms use native checkboxes (visually restyled with `peer`) so they are keyboard operable.

## Self-test checklist
- [ ] Each of the 8 detail URLs renders its own name, fee, art, FAQs and related rows; `?service=nope` shows the first service.
- [ ] Tab title and meta description change per service.
- [ ] Services filter tabs scroll horizontally at 360px; search plus tab filtering works; empty state shows and resets.
- [ ] Pathway line draws on reveal (horizontal at md+, vertical on mobile).
- [ ] Booking card sticky at lg; bottom bar at <lg.
- [ ] About timeline line fills with scroll; counters run (12+, 15,000+, 2,100+, 4.9/5).
- [ ] No horizontal scroll at 360px; one `<h1>` per page; no console errors.

## Merge notes
- Header and footer service links already use the same slugs.
- Part 1 (home) can read `window.DAK_SERVICES.slice(0, 3)` after loading `assets/js/data/services-data.js`.
- Part 3 can read `DAK_SERVICES` for the booking service select using `slug` and `name`.
