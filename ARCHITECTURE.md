# Architecture

Wesley Coetzee's CV at `cv.wezzcoetzee.com`, read on screen or printed to A4 by recruiters and
engineers ([PRODUCT.md](PRODUCT.md)). One Next.js page, statically exported and served by
Cloudflare Pages, with no server, database or API.

## Topology

```mermaid
flowchart LR
    data["resume-data.tsx"] -->|"imported at build"| app["Next.js app"]
    copies["public/ files"] -->|"copied as is"| out["out/ static export"]
    app -->|"next build"| out
    out -->|"wrangler pages deploy"| pages["Cloudflare Pages"]
    pages -->|"HTML, CSS, JS"| browser["Visitor's browser"]
    browser -->|"loads avatar"| github["GitHub avatars"]
    browser -->|"loads gtag.js, sends page views"| ga["Google Analytics"]
```

- **Content** ([src/data/resume-data.tsx](src/data/resume-data.tsx)): the CV itself, as one `RESUME_DATA` object.
- **App** ([src/app/](src/app/), [src/components/](src/components/)): lays out the page, and generates the social images, sitemap, robots file and JSON-LD from the same build.
- **Public files** ([public/](public/)): icons, web manifest, `llms.txt`, `llms-full.txt`, the IndexNow key and the `_headers` file.
- **Deploy** ([.github/workflows/cloudflare-pages.yml](.github/workflows/cloudflare-pages.yml)): builds and uploads `out/`.

## Main flow: from edit to live

```mermaid
sequenceDiagram
    participant GH as "GitHub"
    participant CI as "GitHub Actions"
    participant CF as "Cloudflare Pages"
    GH->>CI: "PR opened, pushed to or reopened"
    CI->>CI: "bun install, bun run build"
    CI->>CF: "deploy out/ from a detached HEAD"
    CF-->>CI: "preview URL"
    GH->>CI: "push to main"
    CI->>CI: "bun install, bun run build"
    CI->>CF: "deploy out/ from main"
    CF-->>CI: "production updated"
```

The build is the only check CI runs. It does not run `bun run lint`, and there are no tests:
the page is purely presentational.

## Boundaries and constraints

**Deploys**

- Every push to `main` deploys to production, including a docs-only one. `[skip ci]` in the commit title stops it.
- The deploy command passes no `--branch`, so Wrangler takes the branch from the checkout. PR runs are on a detached HEAD and publish as previews. Changing the checkout ref or adding `--branch main` to PR runs would publish unmerged work to production.
- All PR previews share the `head.<project>.pages.dev` alias, so it shows whichever PR built last. Use the per-deploy URL in the run log to review a specific one.
- The export has no request-time server. API routes and server-only features do not work, and metadata routes need `dynamic = "force-static"`.

**Content**

- `resume-data.tsx` feeds the page, JSON-LD and social images, but **not** every copy of the facts. A change to title, employer or history also needs checking in:
  - [public/llms.txt](public/llms.txt) and [public/llms-full.txt](public/llms-full.txt), which are written by hand
  - [public/site.webmanifest](public/site.webmanifest)
  - the metadata in [src/app/layout.tsx](src/app/layout.tsx)
  - the `alt` text in the two social image files and the address in the JSON-LD in [src/app/page.tsx](src/app/page.tsx)
- The canonical host is `cv.wezzcoetzee.com`, set separately in `layout.tsx`, `page.tsx`, `sitemap.ts` and `robots.ts`. `personalWebsiteUrl` is the main site, a different host. Pointing canonical signals at the main site makes search engines treat the CV as a duplicate and leave it unindexed ([#17](https://github.com/wezzcoetzee/printable-cv/pull/17)).
- [public/_headers](public/_headers) sets the security headers. Its Content-Security-Policy blocks any origin it does not list, so a new third-party script or request needs adding there. `bun run dev` does not apply it; check on a PR preview.

**Print**

- Print is a second rendering target, built from `print:` utilities plus the `@page` and `@media print` rules in [src/app/globals.css](src/app/globals.css). Interests and projects are left out of it.
- The page-break rules hook onto the class names `company-header`, `timeline-item`, `timeline-item-head` and `company-tech`. Renaming or dropping one breaks pagination without failing the build.
- The company header is `block` in print because Chromium ignores break avoidance between flex items.

**Components**

- `src/components/ui/` is managed by the shadcn CLI; see [AGENTS.md](AGENTS.md).

## Key decisions

- **All CV content in one typed file, with no CMS or editor.** The design adapts to the data, not the reverse ([PRODUCT.md](PRODUCT.md)).
- **Roles grouped by company, with one stack line per company**, so promotions read as a single story ([DESIGN.md](DESIGN.md), which also covers the type, colour and layout choices).
