# Changelog

## Unreleased

### Realistic imagery (design v3)

- AI-generated images replace SVG art in the hero, Collections thumbnails, four Signature Pieces, Story and Promise, with 600px variants.
- New Lookbook section with one image. Nav: Lookbook replaces Care (Care is still on the page).
- Image disclosure in the hero, Signature Pieces intro, image tags and footer.
- Four pieces without images moved to "Also in the collection", keeping their SVGs.
- Smoke test checks `srcset` targets, image dimensions, disclosure text and a 300 KB limit per JPG.

### Art direction

- Hero shows copy and image side by side from 48rem wide.
- Phone header puts all five links on a second row.
- Scroll reveal no longer hides anything visible at load.
- Refined the arc motif, Collections index, Promise, Care and Contact layouts.
- Fixed arc drawing in Chrome and the letterbox band on the featured pendant.

### First screen (design v2)

- The whole pitch fits the first screen, with a height-clamped hero.
- Numbered Collections index, featured Celeste Pendant and gift enquiry tile.
- Restyled 404 page, social image, first-screen test and `--release` placeholder check.

### Initial build

- One-page site with eight pieces, story, promise, care and contact.
- WhatsApp, Instagram and email links.
- Self-hosted fonts, 404 page, `robots.txt`, `sitemap.xml`, `.nojekyll`.
- Content Security Policy, basic SEO metadata, smoke test and documentation.

### Known limitations

- Contact details are placeholders.
- Images are illustrative, not photographs of stock.
