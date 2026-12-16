# Security review (2026-12-16)

Scope: site files, including the 16 AI images and their metadata. Font binaries were not inspected.
Method: reading, pattern search and headless Chrome on a local server. The live site was not scanned.

## CSP verification (re-run after the Promise layout fix)
The policy needed no change. `index.html` at 375, 1366 and 1440 px, reduced motion: all 16 images
and 4 fonts loaded, no CSP errors. Full-page pixels matched the no-CSP page at 375 and 1366 px; at
1440 px the difference equalled the variation between two no-CSP runs. `404.html` and the test page
were identical with and without CSP. Only Chrome was tested.

## Fixed in this review
| Finding | Severity | Fix |
|---|---|---|
| `robots.txt` and `sitemap.xml` pointed to `USERNAME.github.io`, someone else's possible address | Low | Real Pages address; commented tags in `index.html` corrected too |
| Nothing stopped later edits from weakening the security rules | Low | `tests/smoke.mjs` now checks CSP, 404 style hash, inline handlers/styles and link `rel` |
| `SECURITY.md` pointed to private reporting, which is disabled | Low | Says so, with an interim route (owner action below) |

| Nothing guarded the rules on forms and `innerHTML` | Low | `tests/smoke.mjs` now fails on `http://` form actions and HTML-string sinks |

## Fixed earlier, still in place
CSP and referrer policy on all pages, `rel="noopener noreferrer"`, `.gitignore` for secret files,
placeholder Instagram handle removed.

## Checked, no change needed
No secrets found. No third-party scripts, styles or fonts. No forms, inline handlers or `innerHTML`.
Image metadata is a minimal Exif block with no readable text. Images are labelled illustrative.
No `package.json`, so `npm audit` does not apply.

## Owner actions
- Enable private vulnerability reporting (Settings > Code security).
- Replace WhatsApp `910000000000`, `hello@example.com` and the Instagram link.
  `node tests/smoke.mjs --release` fails while the first two remain.
- Confirm material and Promise claims (for example "Gold-plated brass") before customers rely on them.
- To keep your email out of new commits, set `git config user.email` to your GitHub noreply address.
- Use 2FA and protect `main`: account takeover would allow swapped contact numbers.

## Residual risks
- One commit in the Git history carries a personal email address as author. Removing it means
  rewriting history and force-pushing, which was not done.
- A site that looks live but has placeholder contacts cannot receive enquiries.
- Visitors may still take realistic images for real products despite the labels.
- GitHub Pages cannot set headers, so the site can be framed (clickjacking); no logged-in actions.
- A meta CSP does not apply to SVG files opened directly.
- The repository is public and published from its root: `docs/`, `tests/` and this review are visible.
- Published contact details may be scraped or impersonated.
