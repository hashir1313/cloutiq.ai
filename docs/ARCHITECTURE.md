# Architecture — CloutIQ Landing Page

## 1. Architectural Goal

Deliver an **interactive, motion-rich SaaS landing page** that feels like an immediate product experience while achieving **95–100 Lighthouse Performance** and green Core Web Vitals out of the box—especially on mobile networks where short-form creators discover tools.

**Core principle:** Static HTML & CSS by default; hydrate small, surgical React islands *only* where genuine user interaction or spring-physics choreography is needed.

---

## 2. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| **Framework** | **Astro 7** (`astro@7.5.x`, `output: 'static'`, Vite 8 + Rolldown, Rust compiler) | Ships zero client JS by default; partial hydration via Islands keeps Total Blocking Time (TBT) and INP near zero, with fast Rust/Rolldown builds and strict HTML validation. |
| **Interactive Islands** | **React 19** (`react@19.3.x`, `@astrojs/react@7.1.x`) | Full compatibility with `21st.dev` / shadcn component ecosystems and interactive UI widgets without hydrating static marketing copy. |
| **Styling** | **Tailwind CSS v4** (`tailwindcss@4.3.x`, `@tailwindcss/vite@4.3.x`) + semantic CSS custom properties | Native Vite 8 plugin, zero runtime CSS-in-JS overhead, clean design-token architecture ready for `DESIGN.md`. |
| **Motion** | **CSS transitions / `@starting-style` / CSS animations** first; **`motion/react`** (`motion@15.x` with `LazyMotion` + `domAnimation`) for springs, layout transitions, and scroll-linked effects | Cheapest tool that works: CSS runs on the compositor under load; `LazyMotion` keeps Motion payload ~15–20 KB gzipped instead of full bundle. |
| **Icons** | **`lucide-react`** (`1.98.x`, inside React islands) + inline SVG / **`astro-icon`** (inside `.astro` static sections) | Zero extra JS shipped for icons on static sections. |
| **Fonts** | **Astro Built-in Fonts API** (`astro.config.mjs` providers — Google Fonts / Fontsource / Fontshare / local `.woff2`) | Downloads & self-hosts fonts at build time, eliminates third-party runtime requests, injects preloads, and auto-generates CLS-safe fallback metrics (`CLS = 0`). |
| **Media** | **Astro `<Image />` / `<Picture />`** (AVIF/WebP + explicit `width`/`height`) + short muted H.264/WebM poster-first loops (or crisp static stills) for 9:16 creator cards | Guarantees fast LCP and zero CLS; never autoplay heavy unoptimized videos blocking initial paint. |
| **Language** | **TypeScript 7** (`typescript@7.1.x`, strict mode) | Catch data/prop bugs across structured content, pricing tiers, and interactive demo states at build time. |
| **Runtime** | **Node.js `>=22.23.4`** (verified local: `v24.16.0`) | Required by Astro 7's Rust compiler and Vite 8 / Rolldown toolchain. |
| **Utilities** | `clsx@2.1.x`, `tailwind-merge@3.7.x` | Minimal `cn()` helper for `21st.dev` / shadcn compatibility. |
| **Analytics & SEO** | `@astrojs/sitemap@3.7.x`, canonical/OG/Twitter meta tags, JSON-LD (`SoftwareApplication` + `FAQPage`), deferred GTM/analytics (`partytown` or `requestIdleCallback` load) | Zero main-thread impact on LCP/INP while maintaining full attribution and rich search snippets. |
| **Hosting** | **Vercel** (static edge output + clean headers/caching) | Global edge CDN, instant preview deployments, immutable caching on hashed assets. |

---

## 3. Astro Islands Hydration Strategy

Every component starts as a **`.astro` file (0 KB JS)**. Promote to a React island (`.tsx`) **only** if it requires client state, complex gestures, or interactive transitions.

| Section / Component | Implementation | Hydration Directive | Rationale |
|---|---|---|---|
| **Navbar** | `.astro` shell + tiny theme/mobile-drawer script or island | Vanilla `<script>` or `client:idle` | Static links render immediately; theme toggle uses inline head script (no FOUC). |
| **Hero Headline, Subcopy & Primary CTAs** | `.astro` + CSS reveal animations | **0 KB JS** (static) | Protects LCP! Hero text & CTA paint on first frame without waiting for React. |
| **Hero Floating 9:16 Creator Cards** | `.astro` static initial render + lightweight parallax/hover island (or CSS scroll-driven / `client:idle`) | `client:idle` | Cards are visible immediately in SSR HTML (zero CLS); gentle motion activates once main thread is idle. |
| **Interactive Script Scorer / Before-After Experience** | React island (`ScriptPlayground.tsx`) | `client:visible` | Core conversion centerpiece—hydrates just before scrolling into view (or `client:idle` if placed near hero). |
| **Retention Curve Visualizer** | SVG + React island (`RetentionCurve.tsx`) | `client:visible` | Hover/tap timestamp tooltips & Before/After curve morphing. |
| **Claude / ChatGPT MCP Preview** | React island (`McpPreview.tsx`) with platform tab switcher & copy-command button | `client:visible` | Interactive tabs (`Claude`, `Claude Code`, `ChatGPT`, `Cursor`) + spring copy feedback. |
| **Problem, How It Works, 6 Feature Cards, Creator vs. Agency, Partner Math** | `.astro` static sections + CSS hover/reveal | **0 KB JS** (static) | Pure HTML/CSS; use lightweight `IntersectionObserver` utility (~1 KB) for scroll reveals if needed. |
| **Pricing Toggle (Monthly / Yearly)** | React island (`PricingSection.tsx`) or vanilla script | `client:visible` | Smooth animated price switch (`$29/mo` ↔ `$19/mo · $228/yr`). |
| **FAQ Accordion** | Native HTML `<details>` / `<summary>` + CSS grid-row transition (or accessible island) | **0 KB JS** | Native accessibility, instant interaction, zero bundle cost. |
| **Footer** | `.astro` static | **0 KB JS** | Zero interactivity needed. |

**Hard Island Rules:**
- **Never** wrap the entire page in a React component.
- **Never** use `client:only` unless an element strictly relies on browser-only APIs with a fixed-height skeleton to prevent CLS.
- **Never** pass huge unserialized objects to islands; keep props minimal and typed.
- Wrap all `motion/react` islands in `<LazyMotion features={domAnimation} strict>` (or share a tiny `MotionProvider` wrapper per island).
- **Always install latest stable versions** when scaffolding (`npm install astro@latest @astrojs/react@latest @astrojs/sitemap@latest react@latest react-dom@latest tailwindcss@latest @tailwindcss/vite@latest motion@latest lucide-react@latest clsx@latest tailwind-merge@latest typescript@latest`).
- **Astro 7 strict compiler note:** Astro 7's Rust compiler strictly enforces valid HTML/JSX syntax (no unclosed tags or unterminated attributes) and uses JSX-style whitespace rules between inline elements—write clean, explicit markup.

---

## 4. Proposed Directory Structure

```text
cloutiq.ai/
├── AGENTS.md                        # Agent execution rules & skill routing
├── PRODUCT.md                       # Verified CloutIQ product source of truth
├── DESIGN.md                        # (Created later during visual direction phase)
├── docs/
│   ├── ARCHITECTURE.md              # This document
│   ├── CONVERSION_BLUEPRINT.md      # Page narrative, interactive beats, CRO rules
│   └── VIBECODING_PLAYBOOK.md       # Phased build workflow & prompt recipes
├── public/
│   ├── favicon.svg
│   ├── og-image.png                 # 1200x630 Open Graph share card
│   └── media/                       # Optimized poster images / lightweight loops
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro         # Head, SEO, JSON-LD, anti-FOUC theme script, fonts
│   ├── pages/
│   │   ├── index.astro              # Main high-converting landing page
│   │   ├── integrations.astro       # (Optional) Dedicated MCP setup page
│   │   └── partners.astro           # (Optional) Dedicated 20% referral page
│   ├── data/
│   │   ├── site.ts                  # Nav links, routes, contact, legal links
│   │   ├── samples.ts               # Verified CloutIQ sample analyses (Fitness, Meal Prep, MCP chat)
│   │   ├── features.ts              # Problem points, 3-step flow, 6 core features, personas
│   │   ├── pricing.ts               # Free / Creator / Team tiers, check rules, top-ups
│   │   └── faq.ts                   # Verified FAQ Q&A (feeds both UI & FAQPage JSON-LD)
│   ├── sections/                    # Static Astro page sections (0 KB JS by default)
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── ProblemSection.astro
│   │   ├── HowItWorks.astro
│   │   ├── FeaturesBento.astro
│   │   ├── AudienceSplit.astro
│   │   ├── PartnerHighlight.astro
│   │   ├── FinalCta.astro
│   │   └── Footer.astro
│   ├── components/
│   │   ├── ui/                      # Shared primitives (Button, Badge, Card — 21st.dev compatible)
│   │   └── islands/                 # React interactive islands (.tsx)
│   │       ├── HeroStage.tsx        # Floating 9:16 creator cards + interactive hover/parallax
│   │       ├── BeforeAfterLab.tsx   # Interactive script transformation & score breakdown
│   │       ├── RetentionCurve.tsx   # Animated SVG retention curve with 6 drop-off markers
│   │       ├── McpShowcase.tsx      # Claude/ChatGPT/Cursor interactive tabs + copy config
│   │       └── PricingToggle.tsx    # Monthly/Yearly billing toggle + plan cards
│   ├── styles/
│   │   ├── global.css               # Tailwind v4 entry, reset, reduced-motion defaults
│   │   └── tokens.css               # Semantic CSS variables (populated once DESIGN.md exists)
│   └── lib/
│       └── cn.ts                    # clsx + tailwind-merge helper for 21st.dev/shadcn compatibility
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 5. 21st.dev & shadcn Compatibility in Astro

Because `21st.dev` components are React + Tailwind + `cn()`:
1. Include `clsx` and `tailwind-merge` with `src/lib/cn.ts` and a minimal `components.json` pointing aliases (`@/components`, `@/lib/utils`) to `src/`.
2. Pull inspiration and building blocks via the `21st` MCP (`find`, `show`, `check`), then **adapt them into lean islands or pure `.astro` components**—stripping unnecessary client wrappers so static markup doesn't inherit React hydration overhead.
3. Never drop a heavy third-party animation or WebGL canvas component straight into the hero without measuring its JS + main-thread cost against the CWV budget below.

---

## 6. Core Web Vitals & Performance Budgets

| Metric | Target | Enforcement Mechanism |
|---|---|---|
| **LCP** (Largest Contentful Paint) | **< 1.5s** (mobile 4G) | Hero headline & primary CTA in static `.astro`; preload primary display font; explicit dimensions + `fetchpriority="high"` on hero visual if LCP is media. |
| **INP** (Interaction to Next Paint) | **< 100ms** | Islands hydrated selectively (`client:visible`/`client:idle`); GPU-only CSS transforms/opacity; no heavy scroll listeners on main thread. |
| **CLS** (Cumulative Layout Shift) | **0.00** | Fixed aspect ratios (`aspect-[9/16]`) on all creator cards; explicit `width`/`height` on all images; matched font fallbacks (`size-adjust`) or preloaded self-hosted fonts; no late-injected banners above the fold. |
| **Total Initial JS (above the fold)** | **< 45 KB gzipped** | Zero React in static sections; `LazyMotion` (`domAnimation`); lazy-hydrate below-the-fold islands. |
| **Lighthouse Scores** | **≥ 95 Perf · 100 A11y · 100 Best Practices · 100 SEO** | Verified in production build (`npm run build && npm run preview`) before shipping. |

---

## 7. Routing, Integration & Deployment Notes

- **App Conversion Links:** Centralize `APP_BASE_URL` in `src/data/site.ts` (default `https://cloutiq.ai`, easily overridable via `PUBLIC_APP_URL` env var if the app moves to `app.cloutiq.ai`).
- **Hero Script Handoff:** If the hero includes a quick script input or preset picker, either:
  1. Run an instant zero-latency on-page **interactive demo** with verified presets + custom paste preview, and pass the user's script/platform cleanly into `/register` (via URL query or session handoff) so zero work is lost on signup.
- **Security & Caching Headers (`vercel.json`):**
  - `Cache-Control: public, max-age=31536000, immutable` on `/_astro/*` and `/fonts/*`
  - Standard security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`).
- **Theme Persistence (Zero FOUC):** Dark-first default (matching both CloutIQ's live site and the OmniAgent inspiration); if a light toggle is included, apply `html.dark` / `html.light` via a tiny blocking inline `<script is:inline>` in `BaseLayout.astro` before CSS paints.
