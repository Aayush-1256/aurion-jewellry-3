# Deploy to GitHub Pages

Target: <https://aayush-1256.github.io/aurion-jewellry-3/>. Files are served as they are, with no build.

## Placeholders and checks

- [ ] Uncomment the canonical/OG tags in `index.html` (addresses already point to `aurion-jewellry-3`)
- [ ] WhatsApp number `910000000000` in `index.html` (11 links)
- [ ] Email `hello@example.com` (link and visible text)
- [ ] Instagram link (no handle yet)
- [ ] Prices, if "Price on request" is not intended
- [ ] Confirm product names, materials, Promise, care, story, shipping and returns copy
- [ ] Check the "Aurion" name and trademark
- [ ] Real product photos when available; update alt text, tags and disclosure lines to match. Until then, keep "Images are illustrative".
- [ ] Run `node tests/smoke.mjs --release`, then check the Instagram link and copy by hand

## Publish

1. Use a GitHub repository named `aurion-jewellry-3`.
2. Push the project to the `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

Publishing from the root makes committed files public, including `docs/` (with the security review), `tests/` and `SECURITY.md`. Keep private notes and personal contact details out.

## After deploy

- Open the page on a phone and test every Enquire link.
- Visit a missing address to check the 404 page and its home link.
- Submit the sitemap in Google Search Console. On a project sub-path, crawlers ignore this `robots.txt`.

## Custom domain

The site would sit at the root: change the `404.html` home link to `/` and update all absolute URLs.
