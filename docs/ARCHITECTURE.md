# Architecture

A static site in hand-written HTML, CSS and vanilla JavaScript. No framework, dependencies, build step, server code, database or API.

## Page (`index.html`, in order)

1. Header: wordmark and links to Collections, Pieces, Lookbook, Story, Contact
2. Hero: headline, two buttons, four category links, neckline image captioned "Images are illustrative"
3. Collections: numbered index of Necklaces, Earrings, Bangles, Rings, with thumbnails
4. Signature Pieces: four AI-illustrated pieces and a gift tile, then four SVG pieces under "Also in the collection"
5. Lookbook: one wrist image, a line of copy and two links
6. Story: workbench image and copy
7. Promise: heading, gift image, then a list of three points. The image is outside the list. Per [design.md](design.md) §0, from 48rem it sits above point 03 in its own grid row; on phones it stacks between the heading and the list
8. Care
9. Contact: WhatsApp, Instagram, email
10. Footer: material and image disclosure, shipping and returns note

## Images and disclosure

Sources are listed in [images.md](images.md). Large images have 600px variants in `srcset`; thumbnails use the variant directly.

Disclosure appears in the hero caption, the Signature Pieces intro, image tags and the footer. AI images are tagged "Illustrative" (the hero uses its caption; thumbnails are decorative, with empty alt). SVG pieces are tagged "Illustration".

## Behaviour

- Content is written directly into the HTML.
- Category links jump to one card; they do not filter.
- Enquiries are plain `https://wa.me/<number>?text=...` links, plus Instagram and `mailto:`.
- `assets/js/main.js` (deferred) handles scroll reveal (`.reveal`) and the footer year (`#year`).

## Security

A CSP `<meta>` tag starts from `default-src 'none'` and allows scripts, styles, images and fonts from the site only. Inline scripts and styles and third-party assets are blocked. External web links use `rel="noopener noreferrer"`. See [SECURITY.md](../SECURITY.md) and the [security review](security-review.md).

## Paths

`index.html` uses relative asset URLs, so it works under `/<repo>/`. `404.html` can be served at any depth, so its home link is absolute. It must match the repository name (`/aurion-jewellry-3/` for the live URL).

## Accessibility and SEO

- Skip link, labelled sections, one `h1`, product names in "Enquire" links for screen readers.
- Title, description, Open Graph tags, Twitter card and JSON-LD `Organization`.
- Canonical, `og:url` and `og:image` are commented out.

[design.md](design.md) gives the targets (WCAG 2.2 AA, page weight). This document does not certify they are met. Where the design and the page differ (for example, three Lookbook images planned, one built), the page is what exists.
