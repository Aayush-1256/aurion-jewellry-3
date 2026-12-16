import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { extname } from 'node:path';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
// 404.html is served at any depth, so it links home with the Pages sub-path.
const BASE = '/aurion-jewellry-3/';
const errors = [];
const fail = (file, msg) => errors.push(`${file}: ${msg}`);
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'))?.slice(2).find((v) => v !== undefined);

function checkLocal(file, url) {
  if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return; // fragment or external
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  if (!path) return;
  let target;
  if (path.startsWith(BASE)) target = join(root, path.slice(BASE.length));
  else if (path.startsWith('/')) return fail(file, `root-absolute URL breaks under sub-path: ${url}`);
  else target = resolve(root, dirname(file), path);
  if (target !== root && !target.startsWith(root + sep)) return fail(file, `URL leaves the site: ${url}`);
  if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
  if (!existsSync(target)) fail(file, `missing target: ${url}`);
}

for (const page of ['index.html', '404.html']) if (!existsSync(join(root, page))) fail(page, 'does not exist');

const files = readdirSync(root, { recursive: true }).filter((f) => /\.(html|css|js|svg)$/.test(f) && !/^(tests|docs|node_modules)[\\/]/.test(f));
for (const file of files) {
  const text = readFileSync(join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  for (const m of text.matchAll(/url\(\s*["']?([^"')]+)/gi)) {
    if (/^http:\/\//i.test(m[1])) fail(file, `http:// resource: ${m[1]}`);
    else if (file.endsWith('.css')) checkLocal(file, m[1]);
  }
  if (/@import\s+["']http:\/\/|(fetch|import)\s*\(\s*["'`]http:\/\//i.test(text)) fail(file, 'http:// resource in import/fetch');
  if (!/\.(html|svg)$/.test(file)) continue;
  for (const [tag, name] of text.matchAll(/<([a-z][a-z0-9-]*)\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    for (const a of ['href', 'src', 'xlink:href']) {
      const url = attr(tag, a);
      if (url === undefined) continue;
      // http:// on <a> is navigation, not a loaded resource
      if (name.toLowerCase() !== 'a' && /^http:\/\//i.test(url)) fail(file, `http:// resource: ${url}`);
      checkLocal(file, url);
    }
    if (/\ssrcset\s*=\s*["'][^"']*http:\/\//i.test(tag)) fail(file, 'http:// resource in srcset');
    for (const candidate of (attr(tag, 'srcset') ?? '').split(',')) {
      const url = candidate.trim().split(/\s+/)[0];
      if (url) checkLocal(file, url);
    }
    if (name.toLowerCase() === 'img') {
      if (attr(tag, 'alt') === undefined) fail(file, `img without alt: ${tag}`);
      if (file === 'index.html' && (!attr(tag, 'width') || !attr(tag, 'height'))) fail(file, `img without width/height: ${tag.slice(0, 80)}`);
    }
  }
  if (!file.endsWith('.html')) continue;
  if (!/<title>\s*[^<\s][^<]*<\/title>/i.test(text)) fail(file, 'missing <title>');
  const metas = text.match(/<meta\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi) ?? [];
  if (!metas.some((t) => attr(t, 'name') === 'description' && attr(t, 'content')?.trim())) fail(file, 'missing meta description');
  if (!attr(text.match(/<html\b[^>]*>/i)?.[0] ?? '', 'lang')) fail(file, 'missing lang attribute');
  const h1 = (text.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) fail(file, `expected 1 <h1>, found ${h1}`);
}

// AI illustrations: the page must disclose them, and each JPG stays within the weight budget.
{
  const index = readFileSync(join(root, 'index.html'), 'utf8');
  if (!index.includes('Images are illustrative')) fail('index.html', 'missing the "Images are illustrative" disclosure');
  const photos = join(root, 'assets', 'photos');
  if (existsSync(photos)) {
    for (const f of readdirSync(photos).filter((n) => /\.jpe?g$/i.test(n))) {
      const kb = statSync(join(photos, f)).size / 1024;
      if (kb > 300) fail(`assets/photos/${f}`, `${Math.round(kb)} KB, over the 300 KB budget`);
    }
  }
}

// Security rules (SECURITY.md) for the published pages and the test page.
for (const file of ['index.html', '404.html', 'tests/first-screen.html']) {
  const text = readFileSync(join(root, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const csp = text.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/i)?.[1] ?? '';
  if (!csp.includes("default-src 'none'")) fail(file, "missing CSP with default-src 'none'");
  if (/unsafe-|upgrade-insecure-requests/.test(csp)) fail(file, 'CSP has unsafe-* or upgrade-insecure-requests');
  if (/<[a-z][^>]*\s(style|on[a-z]+)\s*=\s*["']/i.test(text)) fail(file, 'inline style or event handler attribute');
  for (const [, css] of text.matchAll(/<style>([\s\S]*?)<\/style>/gi)) {
    const hash = `'sha256-${createHash('sha256').update(css).digest('base64')}'`;
    if (!csp.includes(hash)) fail(file, `<style> not allowed by CSP, expected ${hash}`);
  }
  for (const [tag] of text.matchAll(/<a\b[^>]*\shref="https?:\/\/[^>]*>/gi)) {
    const rel = attr(tag, 'rel') ?? '';
    if (!rel.includes('noopener') || !rel.includes('noreferrer')) fail(file, `external link without rel: ${tag.slice(0, 80)}`);
  }
}

// No forms posting over http://, and no HTML-string sinks in scripts.
for (const file of [...files, 'tests/first-screen.html', 'tests/first-screen.js']) {
  const text = readFileSync(join(root, file), 'utf8');
  if (/\s(form)?action\s*=\s*["']?http:\/\//i.test(text)) fail(file, 'form posts to http://');
  if (/\.(innerHTML|outerHTML)\s*\+?=|insertAdjacentHTML|document\.write/.test(text)) fail(file, 'HTML-string sink (use textContent)');
}

// --release: fail while placeholder contact details or addresses remain.
if (process.argv.includes('--release')) {
  for (const file of ['index.html', '404.html', 'robots.txt', 'sitemap.xml']) {
    const text = readFileSync(join(root, file), 'utf8');
    for (const token of ['910000000000', 'example.com', 'USERNAME']) if (text.includes(token)) fail(file, `placeholder still present: ${token}`);
  }
}

// First screen: hero h1, both buttons and category links must fit without
// scrolling, with no sideways scroll. Needs Chrome; skipped if not found.
function findChrome() {
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (process.env.CHROME) return process.env.CHROME;
  if (existsSync(mac)) return mac;
  for (const name of ['google-chrome', 'chromium', 'chromium-browser']) {
    if (spawnSync('which', [name]).status === 0) return name;
  }
  return null;
}
const chrome = findChrome();
if (!chrome) {
  console.log('SKIP: first-screen check (set CHROME=/path/to/chrome to enable)');
} else {
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg' };
  const server = createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const target = join(root, p);
    if (!target.startsWith(root + sep)) { res.writeHead(403); return res.end(); }
    try { const body = await readFile(target); res.writeHead(200, { 'content-type': types[extname(p)] ?? 'application/octet-stream' }); res.end(body); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const run = (w, h, fold = true) => new Promise((resolveRun) => {
    const args = ['--headless=new', '--disable-gpu', '--no-first-run', `--window-size=${w + 40},${h + 200}`, '--virtual-time-budget=5000', '--dump-dom',
      `http://127.0.0.1:${port}/tests/first-screen.html?w=${w}&h=${h}${fold ? '' : '&fold=0'}`];
    const child = spawn(chrome, args, { stdio: ['ignore', 'pipe', 'ignore'] });
    let out = '';
    const timer = setTimeout(() => child.kill(), 30000);
    child.stdout.on('data', (d) => { out += d; });
    child.on('close', () => { clearTimeout(timer); resolveRun(out); });
  });
  // 1024-1920 cover laptops/desktops for the Promise overlap check; 640x360 is 1280x720 at 200% zoom.
  const sizes = [[375, 667], [320, 568], [812, 375], [768, 1024], [1366, 768], [1280, 600], [1440, 2600], [1024, 768], [1180, 820], [1280, 800], [1366, 900], [1440, 900], [1536, 864], [1920, 1080], [900, 1000], [640, 360, false], [512, 384, false]];
  for (const [w, h, fold] of sizes) {
    const raw = (await run(w, h, fold)).match(/<pre id="out">([^<]*)/)?.[1] ?? '';
    let result;
    try { result = JSON.parse(raw.replace(/&quot;/g, '"').replace(/&amp;/g, '&')); } catch { fail('index.html', `first-screen check did not run at ${w}x${h}`); continue; }
    for (const problem of result.problems) fail('index.html', `${w}x${h}: ${problem}`);
  }
  server.close();
  console.log(`first-screen check ran at ${sizes.map(([w, h]) => `${w}x${h}`).join(', ')}`);
}

if (errors.length) {
  console.log(errors.join('\n'));
  console.log(`FAIL: ${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`PASS: smoke checks passed (${files.length} files scanned)`);
