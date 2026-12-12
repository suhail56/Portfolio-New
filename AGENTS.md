# AGENTS.md — operational knowledge for AI agents working on this project

Read this file first. It contains the non-obvious operational context that the
code alone does not explain.

## What this is

Mohammed Suhail's personal portfolio — a static Astro 7 site deployed at
https://suhaill.com. Design system: "engineering journal" — warm near-black
(#0a0a0b family), amber accent (--accent: #e2a34e), Space Grotesk + JetBrains
Mono + Instrument Serif italic, all self-hosted in public/fonts/.

## Deployment architecture — READ CAREFULLY before touching git

Two branches, completely different roles:

- `master` — source code. Safe to push anytime; **does not affect the live site**.
- `production` — built static files ONLY (contents of dist/). Never edit it by
  hand; it is wiped and regenerated on every deploy.

The live pipeline:

```
npm run deploy  →  builds dist/  →  deploy.mjs pushes dist/ contents to the
                   production branch  →  aaPanel Git Manager webhook (configured
                   to watch production) pulls it into the nginx webroot  →  live
                   in ~1 minute
```

- aaPanel serves the repo files directly — **there is no build step on the
  server**. This is why production must contain pre-built output.
- DANGER: never configure aaPanel to watch `master`, and never push raw source
  expecting it to serve — master has no index.html at root and the site would
  go down instantly.
- Cloudflare proxies the domain and caches aggressively. If a deploy doesn't
  appear: Cloudflare dashboard → Caching → Purge Everything.
- Deploy verification: `curl -s -o /dev/null -w "%{http_code}" https://suhaill.com`
  should be 200; case studies live at /projects/<slug>/ (trailing-slash 301s
  are normal).

## Content model — where things live

- `src/data/portfolio.ts` — the single source of truth for nearly all content:
  person details, jobs, projects/case studies, skills. `yearsExperience` here
  drives several pages. `[enrich]` comments mark spots where the owner should
  add real metrics — NEVER invent numbers or achievements for this site;
  the owner explicitly requires real, supplied figures only.
- `src/pages/cv.astro` — print résumé at /cv. Must be kept in sync with
  public/resume/Mohammed-Suhail-Resume.pdf (static file; regenerate via
  browser print of /cv or replace manually).
- Case-study pages are generated from `src/pages/projects/[slug].astro` +
  the projects array; architecture SVG diagrams per project live in
  `src/components/diagrams/ArchDiagram.astro` (keyed by slug).

## Commands

- `npm run dev` — dev server at localhost:4321
- `npm run build` — verify production build (must pass before any deploy)
- `npm run deploy` — full deployment (build + push production)
- `node qa-shots.mjs` — visual QA: screenshots desktop+mobile of every section
  into qa/ AND hit-test regression checks. Requires the dev server running.

## Hard-won lessons — do not regress these

1. **Hit-testing**: programmatic `.click()` in tests does NOT catch overlay
   bugs — an invisible fixed overlay once blocked all clicks sitewide while
   every programmatic test passed. qa-shots.mjs includes `elementFromPoint`
   hit-tests for hero CTA, nav, terminal input, contact submit at desktop and
   mobile widths. Run it after ANY change to fixed/overlay UI (nav, command
   palette, modals). The `hidden` attribute loses to any CSS `display` value —
   when hiding overlays, use `[hidden] { display: none !important }` semantics.
2. **Astro scoped styles don't reach JS-created DOM**: elements created at
   runtime (command palette items, terminal output lines) must use classes
   styled in global.css or `is:global` styles — component-scoped styles will
   silently not apply.
3. **SVG `set:html`**: never put `set:html` on an element whose children are
   authored inline — it wipes them (this bug once blanked the diagrams).
4. **Italic serif glyphs overhang their boxes** — `overflow-x: clip` on
   html/body is intentional; do not remove it, and do not use `hidden`
   (breaks position: sticky).
5. **Contact form**: posts via fetch no-cors to a Google Apps Script endpoint
   (by design — Apps Script's redirect chain breaks CORS, so success cannot be
   read back). Bot defenses: honeypot field `cf-company` + 2.5s time-trap,
   both failing silently. Server-side honeypot validation in Apps Script is
   recommended in conversation history but may not be applied — check with owner.
6. View transitions are CSS-only cross-document (MPA) — do not add client
   routers; the site is deliberately multi-page static.

## Conventions

- Commits: concise, why-focused. Co-author line for Devin is in git history.
- Content must stay truthful: qualitative claims fine, invented metrics never.
- qa/ folder is gitignored test output.
- lf/crlf warnings on Windows are cosmetic; repo does not enforce line endings.

## Infrastructure facts (as of Dec 2026)

- DNS: Cloudflare, A record proxied. www CNAME recommended but verify whether
  it was added. Cloudflare SSL mode should be Full (strict).
- Server: aaPanel VPS, nginx, Let's Encrypt cert valid until Jan 2027.
  Security headers + error_page 404 config in deploy/nginx-headers.conf —
  verify with `curl -sI https://suhaill.com` whether it was applied.
- Analytics: GA4 (G-0KJSC92RW3) wired in Base.astro; Cloudflare Web Analytics
  is a dashboard toggle (no code needed, domain is proxied).
