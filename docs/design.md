# Aurion Jewellery: One-Page Site Design (v3, realistic imagery)

## 1. Goals
- **Owner's ask:** replace the flat SVG art with realistic AI-generated images (`assets/photos/ai-*.jpg`,
  listed in `docs/images.md`) so the site feels like a live, established brand.
- **Stay honest:** these images are illustrations, not photos of real stock. Say "Images are illustrative" on
  the page, never call them "our photos", and keep the "artificial jewellery" wording everywhere.
- Keep everything else the owner likes: the ivory/ink/gold theme, Cormorant + Jost, the arc, and the v2 first-screen fit.
- Fully static for GitHub Pages: relative URLs, no build step, no secrets, keep the strict CSP (`img-src 'self'`).

**Out of scope:** cart, payments, CMS, analytics, extra pages, image CDNs, writing new product claims.

## 2. Stack, data and API
Hand-written HTML, one CSS file, and under 1 KB of vanilla JS (reveal on scroll, footer year). No data model and no API.
Products stay as `<li class="card">` in `index.html`. Contact uses links only (`wa.me`, `mailto:`, Instagram).

## 3. Image plan (the core change)
**Source of truth:** `docs/images.md`. The builder maps each slot below to the file it actually lists.
If a slot has no matching image, keep the current SVG there. Never stretch one image across unrelated slots.

| Slot | Expected file | Ratio | Use |
|------|---------------|-------|-----|
| Hero | `ai-hero-*.jpg` (neckline wearing a pearl and gold-tone layer, dark backdrop) | 4:5 | Hero right column |
| Products ×8 | `ai-necklace-*`, `ai-earrings-*`, `ai-bangles-*`, `ai-ring-*` | 4:5 | Signature Pieces cards + Collections hover thumbs |
| Lookbook ×3 | `ai-lookbook-*` (wrist with bangles, ear in profile, hands with rings) | 3:4, 4:5, 1:1 | New Lookbook section |
| Story | `ai-story-*` (hands at a workbench, or pieces on linen) | 4:5 | Story split |
| Gift | `ai-gift-*` (pouch and box) | 3:2 | Promise "Ready to give" + Contact |

- **Markup:** each image sits in `<figure class="plate">` with `width`/`height` set, `loading="lazy"` and
  `decoding="async"`. The hero uses `fetchpriority="high"` and no lazy loading. Add `srcset` only if `-600` variants exist.
- **Weight budget:** each JPG is at most 1200px on its long edge and 250 KB (hero 300 KB). Resize once by hand
  (e.g. `sips -Z 1200`) before committing. The whole page should stay under 2.5 MB.
- **Alt text** describes the image, not the stock: "Illustrative image: a fine gold-tone chain with a teardrop
  pearl, worn at the neckline." Lookbook images that only repeat their caption use `alt=""`.
- **Quality gate:** check every image at 100% before using it. Reject any with warped clasps, extra fingers,
  melted chains, text or logos, or a mismatch with the product's stated material (for example, gemstones on a CZ piece).
- Keep the SVGs in `assets/img/` as fallbacks. `og-image.png` stays as it is (no AI image in social previews).

## 4. Disclosure ("Images are illustrative")
1. **Hero:** small caption under the image, "Images are illustrative", uppercase, tracked, `--muted-ink`.
2. **Signature Pieces intro** (replaces the current line): "Every piece is artificial fashion jewellery.
   Images are illustrative; ask us for real photographs of any piece when you enquire."
3. **Plate tag:** every `.plate` has a visible figcaption tag, "Illustrative", in the bottom-left corner.
4. **Footer › Materials:** "Images on this site are illustrative and AI-generated. They are not photographs of our stock."

## 5. Sections (varied layouts)
| # | Section | Layout | Content |
|---|---------|--------|---------|
| 1 | Header | One row (two on mobile) | AURION; Collections, Pieces, Lookbook, Story, Contact |
| 2 | Hero | 5/12 copy, 7/12 photo on ink, arc framing the plate | Label, h1 "Adorned in Light", one line, two CTAs, category index |
| 3 | Collections | Numbered serif index 01–04; photo thumb slides in on hover/focus | Necklaces, Earrings, Bangles, Rings |
| 4 | Signature Pieces | 4:5 grid, 1→2→4 columns; first card spans 2×2 on desktop | 8 pieces, "Price on request", "Enquire" |
| 5 | **Lookbook (new)** | Asymmetric mosaic on ivory-2: tall left, two stacked right, offset 1 row; one serif line | "Worn every day, kept for the occasions." |
| 6 | Story | Full-bleed ink split, photo left, pull-quote right | Existing copy |
| 7 | Promise | Three gold numerals; gift photo sits beside item 03 | Existing copy (**owner to confirm claims**) |
| 8 | Care | Phones: one column. Desktop: sticky heading left, the three habits as ruled rows right | Existing copy |
| 9 | Contact | Centred on ink; a shallow arc hangs from the top edge with one gold pearl at its lowest point, and the copy starts below it | WhatsApp, Instagram, email |
| 10 | Footer | Three columns | Materials + disclosure, shipping note, © year |

## 6. Art direction (`:root` custom properties)
```
--font-display: "Cormorant Garamond", Garamond, Georgia, serif;   /* 400/500, self-hosted */
--font-text: Jost, "Helvetica Neue", Arial, sans-serif;           /* 300/400, self-hosted */
--ivory:#F7F3EC; --ivory-2:#EFE8DC; --ink:#14110F; --ink-2:#1F1A16;
--gold:#B8975A; --gold-deep:#7A5F30; --muted:#5E554C; --muted-ink:#A89F94;
--plate-line: rgba(184,151,90,.55);       /* inset hairline on photos */
--space-1:.5rem; --space-2:1rem; --space-3:1.5rem; --space-4:2.5rem;
--space-5:4rem; --space-6:6.5rem; --space-7:10rem;
--pad: clamp(1.25rem,5vw,5rem); --header-h:4rem; --measure:36rem;
--ease: cubic-bezier(.2,.6,.2,1); --dur:.9s;
```
- **Signature element: the Aurion arc**, a 1px gold drape line (`assets/img/arc.svg`). It now also crosses the
  top edge of the hero plate and the Lookbook's tall image, tying the photos to the brand. It draws once on load.
- **Plate treatment:** square corners, a 1px `--plate-line` border inset by `--space-2` (via `::after`, `pointer-events:none`),
  `background: var(--ink-2)` while loading, and `object-fit: cover` with a per-image `object-position`.
  Use no CSS filters. Visual consistency comes from choosing images with matching light, not from grading in CSS.
- **Hover/focus:** image scales to 1.03 over `--dur`; the inset line brightens to `--gold`. Links get a gold underline
  that grows from the left. Focus is a 2px `currentColor` outline with a 4px offset. Hover never reveals essential info.
- **Motion:** fade-and-rise reveal plus the arc draw. With `prefers-reduced-motion`, there is no motion at all.
  Without JS, `.js` is never added, so all content and images are visible.

## 7. File layout
```
index.html  404.html  .nojekyll  robots.txt  sitemap.xml
assets/css/styles.css      # tokens, base, layout, sections, .plate, motion
assets/js/main.js          # unchanged
assets/photos/ai-*.jpg     # AI illustrations (from image agent), resized
assets/img/*.svg           # fallbacks, arc, favicon, og
assets/img/photos/         # reserved for the owner's real photos later (README stays)
assets/fonts/*.woff2 + licences
docs/design.md  docs/images.md
tests/smoke.mjs            # add checks listed below
```
**Smoke test additions:** every `assets/photos/` reference exists; every `<img>` has width, height and alt;
the text "Images are illustrative" is present; no single JPG is over 300 KB.

## 8. Accessibility (WCAG 2.2 AA)
- Landmarks, skip link, one h1, ordered headings. The new Lookbook gets an `h2` (it can be visually small).
- Contrast: captions use `--muted-ink` on ink (≈7.2:1) and `--muted` on ivory (6.6:1). No text ever sits on a photo.
- Alt text starts with "Illustrative image:" so screen reader users get the same disclosure.
- Targets at least 44px. The layout works at 320px and at 200% zoom. The Lookbook mosaic becomes one column under 48rem.

## 9. Risks
| Risk | Mitigation |
|------|------------|
| Visitors read AI images as real stock | Four disclosure points (§4) and alt prefix; offer real photos on enquiry |
| AI artefacts make the brand look fake | Quality gate in §3; fall back to SVG rather than ship a flawed image |
| Image doesn't match the named product | Choose by material/shape; if unsure, use it in Lookbook, not on a named card |
| Page weight hurts mobile LCP | Size budget, lazy loading, hero preloaded, smoke test size check |
| Hero photo breaks the first-screen fit | Fixed ratio box + `object-fit: cover`; v2 height clamp unchanged |
| Inconsistent light/colour across images | Pick a coherent set; drop outliers rather than filter them |
| `docs/images.md` names differ from §3 | Builder maps by description; slot names here are a guide |

## 10. Placeholders (owner must supply)
WhatsApp number (`910000000000`), email (`hello@example.com`), Instagram handle, prices ("Price on request"),
Promise claims, shipping/returns terms, live URL for canonical/OG/sitemap, and real product photos to replace AI images.
