# Security Policy

## Scope
A static showcase site (HTML, CSS, a little JS). No accounts, payments, forms or server code.
Only the latest published version is supported.

## Reporting a vulnerability
Use **Security > Report a vulnerability** on the GitHub repository (private reporting).
**Not enabled yet (checked 2026-12-16):** the owner must turn it on under Settings > Code security.
Until then, open an issue asking for a private contact, with no technical details.
Include the page, steps to reproduce and the impact. We aim to reply within 7 days.

## Rules for changes
- No secrets, tokens or keys in any file; everything published is public.
- Keep the CSP: no inline scripts, style attributes or event handlers; no third-party scripts
  (if unavoidable, pin the version and add SRI). Do not add `upgrade-insecure-requests`.
- If you edit the `<style>` block in `404.html`, update its CSP hash.
- External links use `rel="noopener noreferrer"`; never use `innerHTML` with user input.
- Strip location and personal metadata from photos before adding them.
- Keep AI images labelled as illustrative; never present them as real stock, staff or customers.
- Run `node tests/smoke.mjs` before publishing.
