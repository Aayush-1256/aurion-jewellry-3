# Aurion Jewellery: One-Page Site Design (v3.1, Promise overlap fix)

## 0. This change: the gift image overlaps Promise item 03 on laptops
**Owner's report:** "the image is overlapping the 3rd point in laptop."
**Cause:** at ≥48rem the gift plate sits *inside* `<li>` 03, in row 1 of a 4-row subgrid that it shares with the
section heading. That row is sized before the plate's real height is known (aspect-ratio box, `img{height:100%}`,
`min-height:auto`, nested subgrid). If the row comes out shorter than the plate, the plate spills into rows 2–4 and
covers "03", its title and its text. It is fragile on laptop widths (~64–90rem) and in engines with weaker subgrid support.
**Fix (layout, not nudging):**
1. **Markup:** move the gift `<figure class="plate plate--wide">` out of `<li>` 03. It becomes a sibling of the
   `<header class="head">` inside `.promise-wrap`, placed before the `<ol>`. Alt text and the "Illustrative" tag stay as they are.
2. **Desktop (≥48rem):** use a plain grid with no subgrid. `.promise-wrap` keeps the columns `1fr 1fr 1.5fr`.
   Row 1: head in cols 1–2, plate in col 3, both `align-self:end`. Row 2: the `<ol>` spans all columns, with its own
   three columns and `column-gap: var(--space-4)`. Row 1's height comes from its own items, so it cannot overflow.
   The plate still sits directly above item 03 and reads as its image.
3. **Plate safety:** `.promise-plate{min-height:0}`, and the img is `position:absolute; inset:0` so its intrinsic size
   cannot stretch the box. Leave `margin-bottom: var(--space-4)` so the hanging tag clears the "03" rule.
4. **Numerals level:** each `<li>` is a flex column, so the numerals align because all items start on the same row.
   Delete `.promise li` subgrid rules and the per-child `grid-row` rules.
5. **Phones (<48rem):** one column: head, plate, then 01–03. Nothing is positioned over anything.
6. **Check:** at 1024, 1280, 1366, 1440 and 1920px wide, and at 200% zoom, the plate's bottom edge plus the tag stays above
   the "03" rule. Add this to `tests/first-screen.*` as a bounding-box check (plate bottom ≤ numeral top).

## 1. Goals
- Realistic AI images (`assets/photos/ai-*.jpg`, see `docs/images.md`) make the brand feel established, and the page discloses them honestly.
- Keep the theme: ivory/ink/gold, Cormorant + Jost, the Aurion arc, the v2 first-screen fit.
- Fully static on GitHub Pages: relative URLs, no build step, no secrets, strict CSP (`img-src 'self'`).
- **Out of scope:** cart, payments, CMS, analytics, extra pages, new product claims.

## 2. Stack, data and API
Hand-written HTML, one CSS file, and under 1 KB of vanilla JS (reveal on scroll, footer year). No data model and no API.
Products are `<li class="card">` in `index.html`. Contact uses links only (`wa.me`, `mailto:`, Instagram).

## 3. Image plan (owner-supplied files; use the `-600` variants in `srcset`)
| Slot | File | Ratio |
|------|------|-------|
| Hero | `ai-ai-hero-neckline.jpg` | 4:5, `fetchpriority="high"` |
| Pieces / Collections thumbs | `ai-ai-necklace-pendant`, `ai-ai-earrings-drops`, `ai-ai-bangles-stack`, `ai-ai-ring-solitaire` | 4:5 |
| Lookbook | `ai-lookbook-wrist.jpg` | 4:5 tall plate |
| Story | `ai-ai-story-workbench.jpg` | 4:5 / fills split |
| Promise | `ai-gift-box.jpg` | 3:2 |
- Each image is a `<figure class="plate">` with width/height, `loading="lazy"` (all but the hero) and `decoding="async"`.
- Budget: ≤1200px long edge, ≤250 KB (hero ≤300 KB), whole page < 2.5 MB. Cards with no matching image keep their SVG.
- Quality gate: reject warped clasps, extra fingers, text or logos, or a mismatch with the stated material.

## 4. Disclosure ("Images are illustrative")
Hero caption · Signature Pieces intro ("…ask us for real photographs of any piece when you enquire") ·
an "Illustrative" tag on every plate · footer line in Materials · alt text starting with "Illustrative image:".

## 5. Sections (varied layouts)
| # | Section | Layout |
|---|---------|--------|
| 1 | Header | One row (two on mobile): AURION; Collections, Pieces, Lookbook, Story, Contact |
| 2 | Hero | 5/12 copy, 7/12 plate on ink, arc framing the plate; h1 "Adorned in Light", two CTAs |
| 3 | Collections | Numbered serif index 01–04; thumb slides in on hover/focus (decorative only) |
| 4 | Signature Pieces | 1→2→4 columns; feature card spans 2×2; "Price on request", "Enquire" |
| 5 | Lookbook | One tall plate with the arc behind it, plus a serif line set low beside it |
| 6 | Story | Full-bleed ink split: photo left, pull-quote right |
| 7 | Promise | **§0:** head + gift plate share row 1; three gold numerals in row 2, plate above 03 |
| 8 | Care | Desktop: sticky heading left, ruled rows right |
| 9 | Contact | Centred on ink; shallow arc with one gold pearl at its lowest point |
| 10 | Footer | Three columns: Materials + disclosure, shipping note, © year |

## 6. Art direction (`:root` custom properties, unchanged)
```
--font-display: "Cormorant Garamond", Garamond, Georgia, serif;   /* self-hosted */
--font-text: Jost, "Helvetica Neue", Arial, sans-serif;           /* self-hosted */
--ivory:#F7F3EC; --ivory-2:#EFE8DC; --ink:#14110F; --ink-2:#1F1A16;
--gold:#B8975A; --gold-deep:#7A5F30; --muted:#5E554C; --muted-ink:#A89F94;
--plate-line: rgba(184,151,90,.55); --plate-inset: var(--space-2);
--space-1:.5rem; --space-2:1rem; --space-3:1.5rem; --space-4:2.5rem;
--space-5:4rem; --space-6:6.5rem; --space-7:10rem;
--pad: clamp(1.25rem,5vw,5rem); --section: clamp(4rem,8vw,8rem); --max:84rem;
--ease: cubic-bezier(.2,.6,.2,1); --dur:.9s;
```
- **Signature element: the Aurion arc**, a 1px gold drape line (`assets/img/arc.svg`). It crosses the hero plate
  and the Lookbook plate, hangs above Contact, and marks every section label. It draws once.
- **Plates:** square corners, an inset 1px gold hairline, an "Illustrative" tag hanging off the bottom edge, no CSS filters.
- **Hover/focus:** the image scales to 1.03 and the hairline brightens to `--gold`. Gold underlines grow from the left.
  Focus is a 2px outline with a 4px offset.
- **Motion:** fade-and-rise reveal and the arc draw. Both are off under `prefers-reduced-motion`. Without JS everything is visible.

## 7. File layout
```
index.html  404.html  .nojekyll  robots.txt  sitemap.xml
assets/css/styles.css      # tokens, base, sections; Promise block rewritten per §0
assets/js/main.js          # unchanged
assets/photos/ai-*.jpg     # illustrations (+ -600 variants)
assets/img/*.svg           # arc, fallbacks, favicon, og
assets/fonts/*.woff2 + licences
docs/design.md  docs/images.md
tests/first-screen.html|js # + Promise no-overlap check (§0.6)
```
Changes for §0: `index.html` (move one `<figure>`) and `assets/css/styles.css` (Promise block, ~15 lines).

## 8. Accessibility (WCAG 2.2 AA)
- Landmarks, skip link, one h1, ordered headings, 44px targets, works at 320px and at 200% zoom.
- Contrast: `--muted` on ivory is 6.6:1 and `--muted-ink` on ink is ≈7.2:1. No text sits on a photo.
- Moving the figure out of the `<ol>` keeps the list to three clean items for screen readers. DOM order matches visual order.

## 9. Risks
| Risk | Mitigation |
|------|------------|
| Overlap comes back at another width | No subgrid or shared rows with images; bounding-box test at 5 widths |
| Plate reads as the section's image, not item 03's | Keep it in col 3 directly above 03; alt mentions the gift box |
| AI images read as real stock | Five disclosure points (§4); offer real photos on enquiry |
| Page weight hurts mobile LCP | Size budget, lazy loading, preloaded hero |

## 10. Placeholders (owner must supply)
WhatsApp number (`910000000000`), email (`hello@example.com`), Instagram handle, prices ("Price on request"),
the three Promise claims, shipping/returns terms, the live URL for canonical/OG/sitemap, and real product photos.
