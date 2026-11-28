# PART 1: HOME

## Files delivered
`index.html`, `assets/js/pages/home.js`, `docs/PART-1-HOME.md`. No new SVGs: service icons are inline. Shared files are not included.

## Section ids
`#hero` `#about` `#services` `#visit` `#voices` `#knowledge`

## Outgoing hrefs
appointment.html, appointment.html?chamber=<id>, services.html, service-details.html?service=stroke-prevention-recovery | epilepsy-care | headache-migraine-clinic, about.html, testimonials.html, blog.html, blog-details.html?post=know-the-signs-of-stroke | migraine-or-tension-headache | first-seizure-what-next, faqs.html. External: Google Maps embed and directions.

## Images used
doctor/hero-cutout.webp (eager), doctor/clinic-tall.webp, doctor/consult-wide.webp, brand/contours-mint.svg (x2).

## JS behaviours (home.js)
Chamber tablist (click and arrow/Home/End keys) swaps name, address, time, phone, book link, map iframe src and directions; Video consultation hides the map and shows a three-line how-it-works list. Testimonial slider: three verbatim quotes, prev/next, three progress lines (7 s fill), pause on hover/focus, swipe, no auto-advance under reduced motion.

## Data attributes
data-parallax, data-reveal, data-delay, data-stagger, data-count, data-suffix, data-decimals; data-chamber (tabs).

## Decisions
- Hero and stat band copied unchanged from the brief, plus `decoding="async"` on the hero image.
- Services section has no extra bottom padding rule beyond `py-20 sm:py-28`; Visit band uses `lg:pb-40` so the overlapping panel (`lg:-mb-24`) clears; Voices gets `lg:pt-52` to compensate.
- Chamber tabs scroll horizontally below lg.
- Quote mark in the testimonial band is an outlined serif glyph.

## Self-test checklist
[ ] one h1 [ ] six sections only [ ] 5 FAQ items, first open [ ] hero image eager, others lazy [ ] no custom CSS [ ] 360px no overflow (tabs scroll) [ ] 5 parallax moments [ ] focus rings on interactive items [ ] reduced motion honoured [ ] BDT format

## Merge notes
Needs shared tailwind-config.js, core.js, components.js and assets/img/brand + doctor. Page key `home`.
