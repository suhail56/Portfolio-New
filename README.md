# suhaill.com — Personal Portfolio

Portfolio of Mohammed Suhail, Senior Software Engineer (Dubai, UAE).
Hand-built with [Astro](https://astro.build) — compiles to pure static files, no client framework.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
```

## Build

```bash
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally to verify
```

## Deploy (automated pipeline)

```bash
npm run deploy
```

One command: builds the site, pushes the output to the `production` branch,
and aaPanel's webhook takes it live within ~1 minute. If changes don't appear,
purge the Cloudflare cache (Caching → Purge Everything).

**Architecture:** `master` holds source (safe to push anytime — never goes
live); `production` holds only built files and is watched by aaPanel.
Never edit `production` by hand and never point aaPanel at `master` —
the server runs no build step. See **AGENTS.md** for full operational details.

Notes:
- Case-study pages are routed as directories (`/projects/cc-portal/index.html`),
  which nginx serves natively — no rewrite rules required.
- `public/robots.txt` and the auto-generated `sitemap-index.xml` land in `dist/` automatically.

## Editing content

All portfolio copy lives in one file: **`src/data/portfolio.ts`**
(jobs, projects, skills, contact details). Edit there and rebuild — every page updates.
Spots marked `// [enrich]` are where real metrics/numbers would strengthen the copy.

## Contact form

Posts to the existing Google Apps Script endpoint. Uses `mode: 'no-cors'` because
Apps Script's redirect chain doesn't return CORS headers — the submission is recorded
even though the response can't be inspected. A honeypot field silently drops bots.

If you ever want verifiable delivery, swap `SCRIPT_URL` in
`src/components/home/Contact.astro` for a [Web3Forms](https://web3forms.com) or
Formspree endpoint (free tier, 2-minute signup) — the rest of the logic stays the same.

## Infrastructure notes (Cloudflare)

- `suhaill.com` A record → origin VPS, **proxied** through Cloudflare
- aaPanel may show the domain as "Inoperable" — this is a false alarm: it checks
  whether the domain resolves to the server IP, but Cloudflare proxying masks it
- Origin SSL: Let's Encrypt cert on nginx; Cloudflare edge SSL is automatic
- If adding `www`: create a `CNAME www → suhaill.com` (proxied) plus a Redirect Rule
  to the apex — no server changes needed

## Tooling

- `node qa-shots.mjs` — screenshots all sections at desktop/mobile widths into `qa/`
  (requires the dev server running and Chrome installed)
- `node og-gen.mjs` — regenerates `public/og-image.png` (the social share card)

## Server hardening (aaPanel / nginx)

`deploy/nginx-headers.conf` contains the production nginx additions: security
headers (X-Frame-Options, CSP report-only baseline, Referrer-Policy,
Permissions-Policy), the branded 404 wiring, and immutable cache headers for
`/_astro/` assets and `/fonts/`. Paste it into the aaPanel site config inside
the `server {}` block, reload nginx, and verify with:

```sh
curl -sI https://suhaill.com | grep -iE 'x-frame|referrer|permissions|content-security'
```

Watch the browser console for CSP violations for a few days, then promote
`Content-Security-Policy-Report-only` to enforcing by removing `-Report-only`.

## Print CV

`/cv` renders a print-perfect résumé page — browser Print (or Ctrl+P) produces
a clean A4 PDF with the site chrome hidden. Keep its content in sync with
`public/resume/Mohammed-Suhail-Resume.pdf`.
