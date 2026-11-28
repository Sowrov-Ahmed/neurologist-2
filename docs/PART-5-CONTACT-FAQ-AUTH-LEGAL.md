# Part 5: Contact, FAQs, Sign-in, Legal, 404

## Files
- `contact.html` (key `contact`) + `assets/js/pages/contact.js`
- `faqs.html` (key `faqs`) + `assets/js/pages/faqs.js`
- `sign-in.html` (key `sign-in`) + `assets/js/pages/sign-in.js`
- `terms.html` (key `terms`), `privacy.html` (key `privacy`) + `assets/js/pages/legal.js` (scroll-spy for both)
- `404.html` (key `not-found`, no page script; motion comes from `core.js`)
- `docs/PART-5-CONTACT-FAQ-AUTH-LEGAL.md` (this file)
- `assets/img/auth/` is not used: the neuron on the 404 is inline SVG and sign-in uses the shared cut-out.

## URL parameters and redirect whitelist
- `sign-in.html?mode=signup` opens the "Create account" tab (default is "Sign in").
- `sign-in.html?next=<file>` is the page opened 1.2 s after success. Only these exact file names are accepted, anything else falls back to `index.html`: `index.html, about.html, services.html, service-details.html, chambers.html, appointment.html, blog.html, blog-details.html, testimonials.html, contact.html, faqs.html, terms.html, privacy.html`. (Query strings are not carried over, so `next=appointment.html` loses `?service=`.)
- If `dak:user` already exists and there is no `mode` parameter, the page shows a "You are signed in" panel with Continue and Sign out.

## localStorage keys written (always in try/catch)
- `dak:user` `{name, email, phone?}`: written by sign-in and create account. Name comes from the form, or is derived from the email prefix (`ayan.rahman42@x.com` becomes "Ayan Rahman"). Signing in again with the same email keeps the stored name and phone. Removed on Sign out.
- `dak:messages` array of `{ref, name, phone, email, subject, message, createdAt}`; `ref` is `DAK-MSG-NNNN` (4 random digits, unique within the list).
- Read only: `dak:user` (contact form pre-fills name, phone, email).
- Not written by this part: `dak:appointments`, `dak:newsletter`.

## Outgoing links
`index.html`, `services.html`, `chambers.html` and `chambers.html#online`, `appointment.html`, `contact.html`, `faqs.html`, `terms.html`, `privacy.html`, `service-details.html?service=eeg-nerve-conduction-tests`, `blog-details.html?post=know-the-signs-of-stroke`. External: `tel:`, `mailto:`, `https://wa.me/8801811402300`, the four social URLs, and the Google Maps embed (Bashundhara query).

## Images used
`assets/img/doctor/hero-cutout.webp` (sign-in), `assets/img/doctor/consult-wide.webp` (FAQs closing band), `assets/img/brand/contours-mint.svg` and `contours-forest.svg` (all pages). No new images were created.

## Decisions
- Header on sign-in: the shared header has white text and is transparent at the top, so a solid `bg-pine` strip (72 px mobile, 112 px desktop) sits above the cream form panel. The split starts below it.
- Every dark section carries an explicit solid colour (`bg-pine` together with `bg-hero-gradient`), including the FAQ photo band, so contrast never depends on a gradient or image. The contact info column is solid `bg-pine`; legal copy sits on a solid white panel.
- Contact hero overlap uses `flow-root` on the next section and a negative top margin on the grid, so the cream background does not cover the hero.
- FAQ content is rendered by `faqs.js` from one array that also feeds the `FAQPage` JSON-LD (13 questions, 5 categories). Answers that go beyond the content bible (same-day EEG at Bashundhara and Mirpur, reports within 24 hours, children, rescheduling) are my own wording and should be confirmed before launch.
- Legal text for retention (messages kept up to 12 months) and the 30-day request window is also invented; edit for a real clinic.
- "Continue with Google" only shows a Toast. Forms are frontend-only: nothing leaves the browser, so a real deployment needs a backend or form service before the "we reply within one working day" promise is true.

## Self-test checklist
- [ ] Contact: empty submit shows inline errors and focuses the first one; valid submit shows loading, then the `DAK-MSG-NNNN` success panel; "Send another message" restores the form.
- [ ] Contact: counter stops at 500; invalid email only errors when filled in.
- [ ] FAQs: category buttons filter; search highlights matches and opens them; count updates; empty state appears for nonsense; "Show all questions" resets.
- [ ] Sign-in: `?mode=signup` opens the second tab; arrow keys switch tabs; show/hide password toggles `aria-pressed`; strength meter fills; mismatch and missing consent are caught; success redirects after 1.2 s; `?next=https://evil.example` goes to `index.html`.
- [ ] Header shows the user's first initial after sign-in (shared `components.js` reads `dak:user`).
- [ ] Terms and privacy: TOC highlights while scrolling; chips scroll horizontally at 360 px with no page-level horizontal scroll.
- [ ] 404: outlined 404 and contours move on scroll; neuron lines draw in; all three quick links work.
- [ ] Tab through every page: focus rings are visible; reduced motion removes infinite animations.

## Merge notes
- Copy the Part 5 files into the project root keeping the folder structure. No shared file is modified.
- Footer and header already link to `terms.html`, `privacy.html`, `faqs.html`, `contact.html` and `sign-in.html`.
- Host the site so that unknown URLs serve `404.html` (for example Netlify, GitHub Pages or an `ErrorDocument 404` rule).
