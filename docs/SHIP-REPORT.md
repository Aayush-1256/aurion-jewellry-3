# Ship report (2026-12-16)

**Live URL:** https://aayush-1256.github.io/aurion-jewellry-2/
Pages is enabled (main branch, root, HTTPS enforced). The build was not waited for or checked.
Repository: https://github.com/Aayush-1256/aurion-jewellry-2

## What was built
A one-page showcase site for Aurion fashion jewellery: eight pieces with WhatsApp enquiry links,
a Lookbook, AI-generated illustrative images, SVG illustrations, a 404 page and self-hosted fonts.
Static HTML, CSS and a little JS; no build step.

## Security review headlines
From [security-review.md](security-review.md), done before deployment; the live site was not scanned.
- Fixed (Low): placeholder `USERNAME` addresses, missing tests for the security rules, and a
  `SECURITY.md` that pointed to disabled private reporting.
- Earlier fixes still in place: CSP and referrer policy, safe link `rel`, `.gitignore` for secrets.
- No secrets, third-party scripts or forms found.
- Residual: the site can be framed (GitHub Pages sets no custom headers), and `docs/` and `tests/` are public.
- Owner action: enable private vulnerability reporting, use 2FA and protect `main`.

## Test result
- `node tests/smoke.mjs`: **pass** (17 files, first-screen check at 7 sizes).
- `node tests/smoke.mjs --release`: **fail**, 2 problems (`910000000000`, `example.com`).

## Not ready for customers
- WhatsApp number, email and Instagram link are placeholders.
- Canonical and `og:` address tags in `index.html` are still commented out.
- Images are illustrative, not photos of stock. See the [checklist](DEPLOY.md#placeholders-and-checks).

## Change made at deploy
Site addresses, the 404 home link and the test base path were changed to `/aurion-jewellry-2/`.
