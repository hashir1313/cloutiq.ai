# AGENTS.md — CloutIQ Landing Page Rules

> Read this file first before designing, editing, or scaffolding anything in this repository.

## 1. Source-of-Truth Hierarchy

Before making decisions, consult these files in order:
1. **[PRODUCT.md](PRODUCT.md)** — Canonical CloutIQ SaaS facts, pricing, features, MCP details, partner payouts, real sample data, and explicit absences.
2. **[.agents/product-marketing.md](.agents/product-marketing.md)** — Audience segments, positioning, objections, voice, and conversion goals (auto-used by marketing skills).
3. **[docs/CONVERSION_BLUEPRINT.md](docs/CONVERSION_BLUEPRINT.md)** — Page narrative arc, section goals, interactive experience beats, and CTA hierarchy.
4. **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — Astro 7 Islands stack (latest stable packages), hydration rules, folder layout, and Core Web Vitals budgets.
5. **`DESIGN.md`** *(when created later)* — Visual system, palette, typography, surfaces, and tokens. **Do not create or guess `DESIGN.md` unless the user explicitly asks to enter the visual direction / design-system phase.**

If two sources conflict: **explicit user instructions > `PRODUCT.md` > `DESIGN.md` > `docs/ARCHITECTURE.md`**.

---

## 2. Project-Local Skill Routing

This repo has project-local skills in `.agents/skills/`. Always load and follow the relevant skill before executing its domain:

| Task | Required Skill(s) |
|---|---|
| Finding real UI/section references, showing options, checking UI code, saving taste | `21st` (via `twentyfirst-dev` MCP) |
| Establishing visual direction (`DESIGN.md`), shaping screens, bold design, critique, polish, audit | `impeccable` |
| Writing or tightening headlines, section copy, CTAs, before/after scripts, FAQs | `copywriting` |
| Reviewing page structure, hero clarity, funnel friction, CTA hierarchy, mobile first screen | `cro` |
| Applying framing, loss aversion, anchoring, and ethical persuasion to pricing & conversion beats | `marketing-psychology` |
| Designing/building new micro-interactions, hover/press states, transitions, springs | `emil-design-eng` |
| Auditing or fixing existing animations, jank, interruption bugs, or over-animation | `improve-animations` |
| Accessibility, UX polish, React patterns, Astro/Vercel optimization | `web-design-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns` |

---

## 3. Factual Honesty & Copywriting Guardrails

1. **Zero invented proof.** Never fabricate customer counts ("10,000+ creators"), fake testimonials, fake creator handles, fake client logo bars, or fake press badges. Only use verified facts from [PRODUCT.md](PRODUCT.md).
2. **Label all samples explicitly.** Any score card, script, retention curve, or Claude chat shown on the page must clearly signal that it is a sample/example (e.g., `Sample analysis` / `Example · Fitness · TikTok`).
3. **Preserve fact conditions.** Never drop qualifiers to make a headline punchier:
   - Free tier is **3 script checks total** (not monthly) + **1 new script**.
   - `$19/mo` requires **annual billing (`$228/year`)**.
   - Partner commission is **20% on a referred customer's first 4 months** on the Creator plan.
   - 1 check covers up to **3,000 characters** (~500 words).
   - Scores are **AI estimates of structural content quality, not guarantees of views**.
4. **Ban AI copywriting tells.** Never use *"it's not X, it's Y"*, *"no X, no Y, no Z"*, *"unlock"*, *"supercharge"*, *"elevate"*, *"revolutionize"*, *"game-changing"*, or *"seamlessly"*. Write concrete, creator-native English.
5. **Flag missing unlocks.** If a section would convert better with an asset we don't have yet (e.g., real creator video clips or verified testimonials), leave a clean `[NEED: ...]` note for the user instead of inventing placeholder lies.

---

## 4. Astro & Core Web Vitals Rules

1. **Static `.astro` by default.** Every non-interactive section (Navbar links, Hero text/CTAs, Problem, How It Works, Feature cards, Audience split, Partner math, FAQ `<details>`, Footer) MUST be rendered as zero-JS `.astro` markup.
2. **Hydrate surgically.** Only use React (`.tsx`) inside `src/components/islands/` for genuine interactivity (e.g., interactive Before/After lab, retention curve tooltips, MCP tab switcher, monthly/yearly pricing toggle, subtle hero card choreography).
   - Prefer `client:visible` for below-the-fold islands and `client:idle` for non-LCP hero enhancements.
   - **Never** hydrate hero headline/CTA copy with `client:load`, and **never** wrap the whole page in React.
3. **Keep Motion lean.** Prefer CSS transitions/animations first. When using `motion/react`, wrap islands in `<LazyMotion features={domAnimation} strict>` and use `m.*` components.
4. **Zero CLS.** Every image, video poster, and 9:16 creator card MUST declare explicit dimensions or `aspect-[9/16]` so nothing shifts during load.
5. **Use Astro 7's Built-in Fonts API & optimize media.** Configure fonts in `astro.config.mjs` (build-time self-hosted with automatic preloads and CLS-safe fallbacks) and use Astro `<Image />` / `<Picture />`. Never ship unoptimized multi-megabyte hero videos or blocking third-party scripts.
6. **Strict Astro 7 markup & latest dependencies.** Always install latest stable package versions (no pinning to outdated majors) and write strictly valid, properly closed HTML/JSX for Astro 7's Rust compiler.
7. **Adapt `21st.dev` code; never paste blindly.** When pulling a component via the `21st` MCP, strip unused dependencies, map colors to semantic tokens, preserve accessibility, and downgrade static parts to `.astro` where possible.

---

## 5. Motion & Interaction Craft Rules

Derived from `emil-design-eng` and `improve-animations`:
1. **Purpose before motion.** Every animation must serve feedback, spatial continuity, state indication, explanation (e.g., showing a weak hook transform into a 91/100 hook), or rare first-impression delight. Never animate static text users are actively reading.
2. **Compositor-only properties.** Animate `transform` and `opacity` (and documented exceptions like `clip-path` reveals). **Never** animate `width`, `height`, `top`, `left`, `margin`, `padding`, or `transition: all`.
3. **No `scale(0)` entrances.** Start scale entrances from `0.92–0.97` with `opacity: 0` and an `ease-out` curve (never `ease-in` on entrance).
4. **Interruptible & responsive.** Hover, tab switches, and toggle transitions must stay crisp (`150–250ms` for UI controls; `400–650ms` for hero choreography) and cleanly reverse if interrupted.
5. **Mandatory reduced motion & hover gating.** Every animation ships with `@media (prefers-reduced-motion: reduce)` handling, and hover-only flourishes are gated behind `@media (hover: hover) and (pointer: fine)` so touch devices never get stuck hover states.

---

## 6. Code & Design Hygiene

- **TypeScript strict mode:** Zero `any`, zero unused imports, all data typed cleanly in `src/data/`.
- **Centralized data:** Never hardcode pricing numbers, check limits, or route URLs across multiple components—import from `src/data/pricing.ts`, `src/data/samples.ts`, and `src/data/site.ts`.
- **Semantic HTML & Accessibility:** Single `<h1>`, logical heading hierarchy, proper `<button>` vs `<a>`, visible `:focus-visible` rings, WCAG AA contrast, minimum 44×44px tap targets on mobile.
- **Mobile-first first screen:** At 375–390px phone width above the fold, the visitor MUST see: the core promise, at least one concrete proof cue (e.g., score upgrade or sample card), and the primary CTA without scrolling.
- **Dark-first, zero FOUC:** Default to dark theme via an inline head script before CSS paints.

---

## 7. Verification Gate (Before Marking Any Build Step Done)

Run and confirm before finishing implementation tasks:
1. `npm run check` (`astro check` + TypeScript strict check) passes with 0 errors.
2. `npm run build` completes cleanly with minimal client JS chunks per island.
3. Visual/layout check across desktop (`1440px`) and mobile (`390px`) — no horizontal overflow, no clipped hero cards, readable contrast, crisp above-the-fold hierarchy.
4. Run `21st` UI check (`check`) and `improve-animations` review on interactive sections before launch.
5. Verify all CTAs point to valid routes in `src/data/site.ts` and all numbers match [PRODUCT.md](PRODUCT.md).
