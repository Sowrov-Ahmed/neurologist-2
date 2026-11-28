# Design System: Corporate Parallax

**Theme statement:** Calm, authoritative, architectural. Deep teal surfaces, warm cream paper, one mint accent, editorial serif headlines, hairline rules, square corners, and depth from parallax.

## Colour
| Token | Hex | Role |
|---|---|---|
| pine | #082425 | darkest surfaces, footer, header on scroll |
| deep / ink | #0B292A | dark surface; text on light |
| forest | #17494A | mid-dark surface; accents and buttons on light |
| sea | #3E9D8C | lines, large graphics (not small text on cream) |
| mint | #6BE3B3 | accent and primary buttons on dark only |
| cream | #F7F5EE | main light surface |
| mist | #B8D2D1 | text on dark, soft borders |
| ink-soft | #4A6667 | body text on light (5.7:1 on cream) |
Contrast checked: mint on pine 10.3:1, mist on pine 10.2:1, ink on cream 14.1:1, forest on cream 9.2:1.

## Type
Newsreader (serif, 500) for headings with one italic accent phrase; Manrope for body and UI; uppercase tracked labels at 0.2em.

## Shape and depth
Square corners, 1px hairlines, almost no shadows (`shadow-card`, `shadow-lift` only for overlapping panels). Depth comes from parallax layers and full-bleed photo bands.

## Motion
Parallax (`data-parallax`), reveal (`data-reveal`, `data-stagger`), counters, marquee, line draw, hover fills. Reduced motion is respected globally.

## Do / Don't
Do alternate dark and light bands, align left, use rows and hairlines. Don't use glass blur, floating pills, rounded cards, pastel orbs, emoji or identical icon-card grids.
