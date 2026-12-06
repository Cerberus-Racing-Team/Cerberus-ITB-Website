# CLAUDE.md — Cerberus Racing Team ITB website

@AGENTS.md

## Read first

1. `docs/PLAN.md`: phases, decisions, Figma node ids per route, open questions.
2. `docs/PROGRESS.md`: what is done, what is next, known issues.
3. `docs/vault/00 Index.md`: Obsidian vault with deeper notes (design system, assets, 3D, deploy).

`docs/vault/`, `.claude/` and `.mcp.json` are local-only (gitignored by the user's decision). In a fresh clone they do not exist: skip the vault and the slash commands, and keep `docs/PLAN.md` and `docs/PROGRESS.md` up to date instead. Never add them to git.

The vault is also exposed over MCP by two servers in the local, gitignored `.mcp.json`: `obsidian` (the plugin's own HTTP MCP endpoint, `http://127.0.0.1:27123/mcp/`) and `cerberus-vault` (`obsidian-mcp-server@3.9.0`). Both need `OBSIDIAN_API_KEY` in the environment. It talks to the Obsidian app through the Local REST API plugin, so it only works while Obsidian is open with `docs/vault` as the vault and `OBSIDIAN_API_KEY` is set in the environment (setup: `docs/vault/Obsidian MCP Setup.md`). Prefer its tools for vault work: `obsidian_search_notes`, `obsidian_get_note`, `obsidian_patch_note` (one heading/block/frontmatter field), `obsidian_write_note`, `obsidian_manage_frontmatter`. Paths are vault-relative with extension, e.g. `Assets.md`. Keep `updated:` in frontmatter current and link new notes from `00 Index.md`. If the server is not loaded or answers `obsidian_unreachable`, edit the markdown files directly. Never write the API key into a tracked file.

After finishing a piece of work: tick it in `docs/PLAN.md`, add a dated entry to `docs/PROGRESS.md`, and update the matching vault note if the vault exists. `/update-progress` does this where `.claude/commands/` exists.

## Project

- Next.js 16.5 App Router, React 19.3, TypeScript strict, Tailwind CSS 4 (tokens in `src/app/globals.css` `@theme`), npm.
- 3D: three + @react-three/fiber + @react-three/drei. Viewer in `src/components/three/`, client-only via `next/dynamic` with `ssr: false`.
- Animation: `motion` (motion.dev). Building blocks in `src/components/motion/`: `Reveal` (fade/rise on scroll or `onMount`), `Stagger` + `StaggerItem` (lists, one after another), `LineReveal` (headline lines from behind a mask), `CountUp` (stats), `Parallax` (hero banners), `WipeReveal` (feature photos). `MotionProvider` in the root layout uses `LazyMotion strict`, so write `m.div`, never `motion.div`. Card/photo hover classes: `cardHover`, `photoHover` in `motion/presets.ts`. One-off mount effects can be plain CSS (`animate-grow-x`). Keep `reducedMotion="user"` working: no JS-driven transform without `useReducedMotion`.
- Deploy target: Vercel (the team's own Vercel account, not a member's), domain `cerberusracingitb.com` from Hostinger (DNS records point at Vercel, nameservers stay at Hostinger). Step-by-step: `docs/DEPLOY.md`. The only server code is the Contact form Server Action (`src/app/contact/actions.ts`), which emails the team through Resend. Env: `RESEND_API_KEY` (required to send), `CONTACT_TO`, `CONTACT_FROM` (optional; see `.env.example`). Never commit `.env.local` or any key. Validation and email body live in `src/lib/contact.ts` (tested). Spam/abuse: honeypot + 3 s minimum fill time, then in-memory rate limits in the action (3 per IP per 10 min, 3 per sender email per hour, 30 total per hour per server instance; `src/lib/rateLimit.ts`, best effort on serverless). Tests mock Resend (`src/app/contact/actions.test.ts`): never send real email from tests.
- Security headers and the Content-Security-Policy are set in `next.config.ts` (`headers()`). Anything new that loads from another origin (scripts, iframes, fonts, APIs) must be added to the CSP, and checked with a production build (`npm run build && npm start`): dev allows `'unsafe-eval'`, production does not.
- Dependabot (`.github/dependabot.yml`) opens weekly PRs for npm and GitHub Actions; treat them like any PR (CI must pass).
- UI copy is English, as in Figma. Docs (`docs/PLAN.md`, `docs/PROGRESS.md`, vault) are Indonesian.

## Design source (Figma)

- Website file `angbvO3ecbmdIM2cZ9qWov`: desktop page `22:202` (1440 px), mobile page `167:1451` (390 px). Route → frame ids are in `docs/PLAN.md`.
- Brand (GDV) file `dJ91WFhLoh9PQxHVk6K3uT`, section `15:2647`.
- Colors: navy `#0E1F3D`, blue `#092B75`, red `#B93326`, maroon `#66170F`, yellow `#FCD816`, amber `#FBBB30`, white. Use the Tailwind names (`bg-navy`, `text-yellow`, …), never raw hex in components.
- Fonts: `font-display` (PROGO, stand-in Unbounded), `font-accent` (Tussilago, stand-in Lexend Exa Light), `font-sans` (Montserrat). Swap in `src/app/fonts.ts` only.

## Assets

- Originals live OUTSIDE the repo in the parent folder `ITB/Cerberus/`: `Gallery/<car>/<event>/` and `CRT/`. Never copy them into the repo. Exception: PNGs exported from Figma live in `assets/{brand,sponsors}/` (small, needed to regenerate brand images).
- `npm run images` converts them to WebP in `public/images/` and writes `src/data/gallery.generated.json`. Do not edit that JSON by hand.
- Limits (bytes): gallery ≤ 500,000 · banners ≤ 1,000,000 · everything else ≤ 500,000. `npm run check:assets` enforces them.
- Site icons (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`) are generated from `public/images/brand/logo-icon-white.svg` by `npm run icons` (white mark on a navy rounded square). Do not edit them by hand.
- Link-preview image `src/app/opengraph-image.jpg` (+ `.alt.txt`) comes from `npm run og-image`. Contour texture copies `contour-white-{800,1600}.webp` come from `npm run textures`; always render the contour with `ContourTexture` (or `BrandPattern name="contour-white"`), never next/image: the optimiser keeps its alpha lossless (230 KB on phones vs 68 KB).
- SEO: every page sets `export const metadata = pageMetadata({ title, description, path })` (`src/lib/seo.ts`: canonical, Open Graph, X card, share image). `siteUrl()` reads `NEXT_PUBLIC_SITE_URL`, then Vercel's production URL. `src/app/sitemap.ts` lists nav pages and gallery events; `robots.ts` allows all. New page or gallery event: nothing else to add.
- `src/proxy.ts` returns a real 404 for unknown `/gallery/<slug>` (the event page reads params inside Suspense, so its own notFound() would answer 200 + noindex).
- Accessibility: text colours must reach WCAG AA on navy (4.5:1; 3:1 for large text). On navy/blue backgrounds use white at 55% opacity or more for small text; `text-red` fails on navy, use `text-red-light` for red text on dark backgrounds.
- Measuring performance: `npm run build && npm start`, then Lighthouse mobile. Use `--throttling-method=devtools` for realistic numbers; the default simulated mode (also PageSpeed Insights) reports much slower LCP for this site because it models every early request on a slow link.
- New gallery event: add `Gallery/<car>/<Event Name>/` photos, run `npm run images`, then add the event to `eventInfo` in `src/content/gallery.ts` (description, optional Figma photo `order` and `preview`). The build throws if a manifest event has no entry. Photos the design leaves out go in `hiddenSources` (exact source path).
- Models: `public/models/crt-01.glb` (from `CRT01_livery.glb`, meshopt) and `crt-02.glb` (from `CRT02_livery.glb`, Draco). Loaded with `useGLTF(url, "/draco/", true)`: meshopt decoder from the bundle, Draco decoder from `public/draco/` (copied from `node_modules/three/examples/jsm/libs/draco/gltf/`; re-copy after a three upgrade). No CDN. There is no `public/images/cars/`: the no-WebGL fallback (`poster` in `src/content/cars.ts`) is a gallery or banner photo.

## Structure

- Reuse before adding: layout (`Navbar`, `MobileMenu`, `Footer`) is in the root layout; for pages use `PageHero`, `Breadcrumb`, `Eyebrow`, `ButtonLink`, `TapeDivider`, `BrandPattern`, icons from `ui/icons.tsx`, and the `type-*` text utilities in `globals.css`. Modal dialogs use native `<dialog>` + `showModal()` (`gallery/useModalDialog.ts`); a modal dialog that should hug its content needs `h-fit`, not `h-auto`.
- `src/app/` routes · `src/components/{layout,ui,sections,gallery,three}/` · `src/content/` hand-written data · `src/data/` generated data · `src/lib/` helpers · `scripts/` asset scripts.
- One component per file, PascalCase file names, named exports (default export only where Next requires it or for modules loaded with `next/dynamic`). Server Components by default; add `"use client"` only where state, effects or browser APIs are needed.

## Commands

```bash
npm run dev           # http://localhost:3000
npm run build
npm run lint
npm run typecheck     # next typegen + tsc
npm run icons         # rebuild the site icons from the Cerberus mark
npm run images        # add -- --force to rebuild every image
npm run check:assets
npm test              # vitest (src/**/*.test.ts)
```

Before calling work done: `npm run lint && npm run typecheck && npm test && npm run check:assets && npm run build`. CI (`.github/workflows/ci.yml`, GitHub Actions, Node 24) runs the same steps on every PR and on pushes to `main`. CI cannot run `npm run images` (originals are not in the repo), so commit regenerated images yourself.

## Rules

- Never push, create a branch, or open a pull request without the user's explicit instruction; ask first, every time. Do not commit unless the user asks. The remote is `origin` → `Cerberus-Racing-Team/Cerberus-ITB-Website`; `gh` is installed and logged in.
- Commit messages use only these types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore` (CI changes are `chore`).
- Git flow (once the user says to branch or open a PR): one branch per piece of work, PR into `main`, never commit straight to `main`.
- Do not use the temporary `figma.com/api/mcp/asset/...` URLs at runtime; download into `assets/<group>/` and run `npm run images` (Figma exports are encoded lossless).
- Respect `prefers-reduced-motion` (marquee, auto-rotate) and keep keyboard focus visible.
