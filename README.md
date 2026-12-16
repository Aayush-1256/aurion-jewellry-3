# Aurion Jewellery

A one-page site for Aurion, an artificial (fashion) jewellery brand. Visitors browse eight pieces and enquire on WhatsApp. There is no cart, payment or account system.

**Live URL (after deploy):** <https://aayush-1256.github.io/aurion-jewellry-3/>

**Images are illustrative.** The photos in `assets/photos/` are AI-generated. They are not photographs of real stock.

## Placeholders to fill in

| What | Current value |
|------|---------------|
| WhatsApp number (11 links) | `910000000000` |
| Email | `hello@example.com` |
| Instagram | `https://www.instagram.com/` (no handle) |
| Prices | "Price on request" (keep if intended) |
| Promise claims, shipping and returns terms | draft copy, to confirm |
| Canonical, `og:url`, `og:image` | commented out in `index.html`, pointing to `aurion-jewellry-3` |
| Product photos | AI illustrations (four pieces are SVG) |

## Run locally

No build step, nothing to install:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. Run the smoke test with `node tests/smoke.mjs`; add `--release` to fail on leftover placeholders. With Google Chrome installed, it also checks the first-screen layout.

## Structure

```
index.html             the whole page, including product content
404.html               not-found page
assets/css/styles.css  styles
assets/js/main.js      scroll reveal and footer year
assets/photos/         AI-generated images and -600 variants (docs/images.md)
assets/img/            SVG illustrations, arc, favicon, social image
assets/fonts/          self-hosted fonts and licences
tests/                 smoke test and first-screen check
docs/, SECURITY.md     design, architecture, deploy, security notes
robots.txt, sitemap.xml, .nojekyll
```

## Editing products

Each product is a `<li class="card">` in `index.html`. When you change one, update its `id`, image, alt text, WhatsApp message and screen-reader text. Four `id`s are also linked from the hero and Collections; the Lookbook links to two of them.

More: [Architecture](docs/ARCHITECTURE.md) · [Deploy](docs/DEPLOY.md) · [Design](docs/design.md) · [Changelog](CHANGELOG.md)
