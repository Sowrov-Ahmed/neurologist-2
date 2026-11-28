# Dr. Ayesha Siddika Karim: Neurologist Portfolio Website

A corporate, premium, parallax-driven portfolio for a fictional Bangladeshi neurologist. HTML + Tailwind CSS (CDN) + vanilla JavaScript. No build step, no backend.

## Run
Double-click `index.html` (internet needed for the Tailwind CDN, Google Fonts and map embeds).

## Pages (15)
index, about, services, service-details (`?service=<slug>`), chambers, appointment (`?service=&chamber=`), blog, blog-details (`?post=<slug>`), testimonials, contact, faqs, sign-in (`?mode=signup&next=`), terms, privacy, 404.

## Structure
- `assets/js/tailwind-config.js` design tokens (colours, fonts, shadows, animations)
- `assets/js/core.js` motion engine: `data-parallax`, `data-reveal`, `data-stagger`, `data-count`, `data-magnetic`, `Toast`, progress bar, back-to-top
- `assets/js/components.js` shared header and footer
- `assets/js/data/` services and blog data
- `assets/js/pages/` one script per page
- `assets/img/doctor/` processed photos, `assets/img/brand/` logo and contour art
- `docs/` per-part notes and the design system

## Shared storage keys
`dak:user`, `dak:appointments`, `dak:messages`, `dak:newsletter` (browser localStorage only).

All names, numbers, registration details and chambers are fictional.
