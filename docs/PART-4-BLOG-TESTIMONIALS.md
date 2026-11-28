# PART 4: Blog, Blog Details, Testimonials

## Files
| File | Purpose |
|---|---|
| `blog.html` (`data-page="blog"`) | Journal hero, newest-post split, topic tabs + search, article rows, newsletter band |
| `blog-details.html` (`data-page="blog-details"`) | Article template driven by `?post=<slug>` |
| `testimonials.html` (`data-page="testimonials"`) | Rating summary hero, two-column wall of 8 stories, closing band |
| `assets/js/data/blog-data.js` | Defines `window.DAK_POSTS` |
| `assets/js/pages/blog.js`, `blog-details.js`, `testimonials.js` | Page scripts (IIFE, plain `defer`) |
| `assets/img/blog/<slug>.svg` x6 | 800x500 line-art covers |
| `docs/PART-4-BLOG-TESTIMONIALS.md` | This file |

## `DAK_POSTS` schema
Array of 6, newest first.
```js
{
  slug: 'know-the-signs-of-stroke',
  title: 'Know the Signs of Stroke: Act in Minutes',
  category: 'Stroke',            // Stroke | Headache | Epilepsy | Lifestyle | Movement | Memory
  date: '2026-11-14',            // ISO
  dateLabel: '14 Nov 2026',
  readTime: '5 min read',
  excerpt: 'One sentence.',
  cover: 'assets/img/blog/know-the-signs-of-stroke.svg',
  takeaways: ['...', '...', '...'],
  body: [ {type:'p',text}, {type:'h2',text}, {type:'ul',items:[..]}, {type:'callout',text} ],
  related: ['slug-a', 'slug-b']
}
```
Any other page (for example the Home journal strip) can load `assets/js/data/blog-data.js` with `<script defer>` before its own script and use `DAK_POSTS.slice(0, 3)`.

## URL parameters
- `blog-details.html?post=<slug>`: unknown or missing slug shows the newest post.
- `blog.html?topic=<Category>` (optional, case-insensitive): opens with that tab selected.

## The six post URLs
1. `blog-details.html?post=know-the-signs-of-stroke`
2. `blog-details.html?post=migraine-or-tension-headache`
3. `blog-details.html?post=first-seizure-what-next`
4. `blog-details.html?post=sleep-and-brain-health`
5. `blog-details.html?post=tremor-when-to-worry`
6. `blog-details.html?post=forgetfulness-or-dementia`

## Outgoing links
`blog-details.html?post=<slug>`, `blog.html`, `appointment.html`, `chambers.html`, `tel:999`, `tel:+8801811402300`. Share links open Facebook, X and LinkedIn in a new tab (`rel="noopener noreferrer"`). Nothing else.

## Images used
`assets/img/doctor/avatar.webp` (author chip), `assets/img/doctor/consult-wide.webp` (end bands, Pattern B), `assets/img/brand/contours-mint.svg` (heroes and newsletter band), and the six covers in `assets/img/blog/`.

## Parallax moments
- blog: hero contours (0.15) and outlined "Journal" word (-0.1); featured cover (0.12); newsletter contours (0.12).
- blog-details: hero contours (0.15); article cover (0.15); end band photo (0.18).
- testimonials: hero contours (0.15); second wall column (0.06); end band photo (0.18).

## Decisions
- **Featured post:** the newest post sits above the filters. While a topic or search is active the featured block hides and the list includes every match, so "Stroke" never shows an empty list.
- **Previous / Next:** chronological. Previous = the older post, Next = the newer one. The newest post has no Next and the oldest has no Previous.
- **Newsletter storage:** `dak:newsletter` stores `{ email, subscribedAt }`. If the key already holds an array (another part wrote one) the entry is pushed onto it instead. All reads and writes are in try/catch.
- **Testimonials wall:** desktop uses two columns (items alternate A/B, column B has `data-parallax="0.06"` and `lg:mt-28`); mobile renders a single list in story order. Both are filled from the same data array, so only one set is visible at a time.
- **Rating bars:** widths are fixed Tailwind classes; the animation is a `scale-x-0` to `scale-x-100` swap, so no inline widths are needed.
- **Filter categories on testimonials:** Stroke (Alam), Headache (Begum, Khatun), Epilepsy (Hossain), Movement (Yasmin), Nerves (Hasan), Memory (Chowdhury), Video (Islam).
- Article text is general information, cautious, never promises a cure, and each article says when to seek urgent care.

## Self-test checklist
- [ ] Open `blog.html`: newest post shows, 5 rows below, tabs and search filter with an animated reflow, empty state appears for a nonsense search, "Clear filters" resets.
- [ ] Newsletter: bad email shows an inline error with `aria-invalid`; valid email shows the success panel and a toast.
- [ ] Open all six post URLs; check title, TOC scroll-spy (desktop width), callouts, share buttons, Copy link toast, Previous/Next, two related posts.
- [ ] `blog-details.html` with no or unknown `?post=` shows the stroke article.
- [ ] `testimonials.html`: 4.9 counts up, bars grow, 8 cards, tabs filter, columns drift on desktop, single column at 360px.
- [ ] No horizontal scroll at 360px; one `h1` per page; console clean.

## Merge notes
- `components.js` has no active-nav entry for `blog`, `blog-details` or `testimonials`, so no top nav link is highlighted on these pages. That is expected.
- The three pages use only `window.Toast`, `window.DAK.refresh` and the data attributes from `core.js`.
- Home (Part 1) should use the same slugs and titles; the cover path is `post.cover`.
