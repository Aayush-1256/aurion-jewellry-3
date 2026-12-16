# Ship report (2026-12-16)

**Live URL:** https://aayush-1256.github.io/aurion-jewellry-3/
Repository: https://github.com/Aayush-1256/aurion-jewellry-3 (public, Pages from `main`, `/`)

Pages was enabled. The build and the live URL were not checked.

## What was built
A static, no-build showcase site for Aurion Jewellery: hero, collections, signature pieces, story,
Promise and care sections, enquiry links (WhatsApp, email) and a 404 page. Fonts and images are
self-hosted; the images are AI-generated and labelled illustrative.

This release fixes the Promise image overlap and laptop layouts (see `CHANGELOG.md`) and retargets
site addresses to `aurion-jewellry-3`.

## Security review headlines
Source: `docs/security-review.md` (local review; the live site was not scanned).
- Fixed: wrong-owner placeholder addresses, no guard on security rules, forms or HTML sinks, and an inaccurate `SECURITY.md` (all Low).
- No secrets, third-party scripts, forms or inline handlers found. CSP and referrer policy are set.
- Open: private vulnerability reporting not enabled; one commit in history carries a personal email address, now public;
  GitHub Pages cannot set headers, so the site can be framed; `docs/` and `tests/` are public.

## Test result
`node tests/smoke.mjs`: **PASS** (17 files, first-screen and layout check at 17 sizes).
`--release` mode was not run; the review says it fails while the placeholders remain.

## Before sharing the site
- Replace WhatsApp `910000000000`, `hello@example.com` and the Instagram link.
- Confirm product, material and Promise claims.
- Uncomment the canonical/OG tags in `index.html`.
