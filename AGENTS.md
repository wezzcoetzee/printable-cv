# AGENTS.md

Quick orientation for AI agents and new contributors.

## What this is

Static Next.js CV site for Wesley Coetzee. Deployed to Cloudflare Pages.
No backend, no database, no auth, no API routes. One page.

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, `output: "export"`) |
| Styling | Tailwind CSS + ShadCN/Radix |
| Package manager | Bun |
| Hosting | Cloudflare Pages (via wrangler) |
| CI | GitHub Actions |

## Key constraint

**All CV content lives in `src/data/resume-data.tsx`.** Every other file is layout/rendering.
To update the CV, edit that file. Some facts also have hand-written copies elsewhere; see
[ARCHITECTURE.md](ARCHITECTURE.md#boundaries-and-constraints).

## Dev commands

```bash
bun install          # install dependencies
bun run dev          # local dev server
bun run build        # static export → out/
bun run lint         # ESLint
```

## Adding ShadCN components

```bash
bunx --bun shadcn@latest add [component-name]
```

Do not hand-edit files under `src/components/ui/` — they are managed by the ShadCN CLI.

## Coding rules

- TypeScript strict — no `any`, no `@ts-ignore`
- No unit tests (purely presentational; build is the integration test)
- Print layout via Tailwind `print:` utilities — no separate print stylesheet (the `@page` and page-break rules are in `src/app/globals.css`)
- Comments only where logic is non-obvious

## Deployment

Push to `main` → GitHub Actions builds → wrangler deploys to Cloudflare Pages.
PRs get preview deployments automatically.

Required secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
Required variable: `CLOUDFLARE_PROJECT_NAME`

## Design Context

Strategic design context lives in **`PRODUCT.md`** and the visual system in **`DESIGN.md`**
(both at the project root). Read them before any UI work.

- **Register:** brand (personal-brand/portfolio surface — design IS the product).
- **Personality:** precise, credible, warm-restrained (warmth in copy, never in color). Pure neutral palette, mono-detail
  typography. No gradients, glassmorphism, eyebrow kickers, or CV-builder template look.
- **Must stay printable.** The A4 print/PDF output is a first-class surface, not an
  afterthought. Any layout change must be checked in print: verify section order, page
  breaks, hidden/shown elements, and grayscale readability.
- **A11y target:** WCAG 2.1 AA (contrast, keyboard nav, reduced motion).

## Docs map

```
./ARCHITECTURE.md      topology, deploy flow, constraints, key decisions
./PRODUCT.md           strategic design context (register, principles, anti-references)
./DESIGN.md            visual system spec (tokens, typography, components, do's and don'ts)
```
