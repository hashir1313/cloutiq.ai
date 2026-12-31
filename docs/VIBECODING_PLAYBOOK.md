# Vibe-Coding Playbook — Building CloutIQ's Landing Page

> A practical, phase-by-phase workflow and prompt toolkit so you can build, polish, and ship an unforgettable, high-converting Astro landing page using your project-local skills—without spiraling into generic AI layouts or bloated JS.

---

## How the Docs & Skills Fit Together

```text
PRODUCT.md + .agents/product-marketing.md   (Truth & Marketing Context)
        ↓
CONVERSION_BLUEPRINT.md                     (Page Arc & Interactive Experience)
        ↓
DESIGN.md  ← create in Phase 1              (Visual World, Palette, Type, Tokens)
        ↓
ARCHITECTURE.md + AGENTS.md                 (Astro Islands + Hard Craft Rules)
        ↓
Code → Polish → Audit → Launch
```

---

## Phase-by-Phase Build Roadmap

### Phase 1 — Lock Visual Direction (`DESIGN.md` + 21st.dev Taste)
*Goal: Establish an unmistakable visual identity inspired by your OmniAgent screenshot before writing production UI code.*

- **Skills used:** `impeccable`, `21st`
- **Starter prompt:**
  > Using `PRODUCT.md`, `docs/CONVERSION_BLUEPRINT.md`, and my OmniAgent hero inspiration image, let's establish CloutIQ's visual direction and create `DESIGN.md`. Use `21st` to recall taste/references and `impeccable` to define a bold dark-mode aesthetic, typography pairing, electric accent system, surface elevation, and motion tokens tailored for short-form video creators.
- **Definition of Done:** `DESIGN.md` exists and feels sharp, dark-editorial, creator-native, and 100% distinct from generic purple SaaS templates.

### Phase 2 — Scaffold Astro 7 + Tailwind v4 + React Islands + Data Layer
*Goal: Clean, fast foundation on latest stable versions with zero-JS layout, Astro Fonts API, typed data files, and `21st.dev` compatibility.*

- **Skills used:** `vercel-react-best-practices`
- **Starter prompt:**
  > Follow `docs/ARCHITECTURE.md` and `AGENTS.md` to scaffold the latest Astro 7 + React 19 + Tailwind CSS v4 + Motion 15 + TypeScript 7 (strict) project in this workspace. Wire up Astro's built-in Fonts API, `src/styles/tokens.css` from `DESIGN.md`, `src/lib/cn.ts`, `BaseLayout.astro` (with SEO, JSON-LD, and zero-FOUC dark theme script), and populate all typed `src/data/*.ts` files strictly from `PRODUCT.md`.
- **Definition of Done:** `npm run check` and `npm run build` pass; dev server runs cleanly; zero hardcoded copy scattered in templates.

### Phase 3 — Copy Lock (Before Coding Sections)
*Goal: Lock punchy, honest, high-converting copy for every section so layouts fit real text—never lorem ipsum.*

- **Skills used:** `copywriting`, `cro`, `marketing-psychology`
- **Starter prompt:**
  > Use `copywriting`, `cro`, and `marketing-psychology` with `.agents/product-marketing.md` and `docs/CONVERSION_BLUEPRINT.md` to finalize all headlines, subheads, CTA labels, micro-trust lines, and section copy for `src/data/`. Keep every claim strictly grounded in `PRODUCT.md`, with zero AI-slop phrasing.
- **Definition of Done:** Every section headline passes the 5-second clarity test, zero fabricated proof, and all pricing/referral conditions remain accurate.

### Phase 4 — Build the Hero Experience (Section 1)
*Goal: Nail the first impression—immediate "whoa" factor + crystal-clear CTA + < 1.5s LCP.*

- **Skills used:** `21st`, `impeccable`, `emil-design-eng`
- **Starter prompt:**
  > Build `Navbar.astro`, `Hero.astro`, and `HeroStage.tsx` following `DESIGN.md`, `docs/CONVERSION_BLUEPRINT.md`, and `AGENTS.md`. Keep the headline, highlighter accent ribbon, subcopy, and CTAs in zero-JS `.astro` for instant LCP. Frame the hero with 4 tilted 9:16 sample creator cards showing CloutIQ viral scores and hook previews, with crisp hover/entrance choreography (`client:idle`) and a clean phone-first layout at 390px.
- **Definition of Done:** Desktop (1440px) and mobile (390px) first screen show promise + visual proof + primary CTA; zero CLS; smooth entrance & hover.

### Phase 5 — Build the Interactive Centerpieces (The "Experience")
*Goal: Make visitors feel CloutIQ's value in 10 seconds through hands-on interaction.*

- **Skills used:** `21st`, `emil-design-eng`, `vercel-composition-patterns`
- **Build in focused passes (1–2 islands per prompt):**
  1. `BeforeAfterLab.tsx` (`client:visible`) — Switch between Fitness & Meal Prep verified samples, toggle `Before ↔ After`, animate score meters (`18 → 91`), highlight inline `[B-ROLL]` / `[PATTERN INTERRUPT]` cues, click-to-copy 3 hooks.
  2. `RetentionCurve.tsx` (`client:visible`) — Animated SVG retention curve comparing original vs. rewritten retention with 6 interactive drop-off timestamp pins.
  3. `McpShowcase.tsx` (`client:visible`) — Live Claude/CloutIQ chat preview + `Claude / Claude Code / ChatGPT / Cursor` tabs with spring-feedback Copy button for `https://api.cloutiq.ai/mcp`.
  4. `PricingToggle.tsx` (`client:visible`) — Monthly (`$29/mo`) vs. Yearly (`$19/mo · $228/yr`) switch + Free / Creator / Team cards.
- **Definition of Done:** Every island hydrates cleanly on scroll (`client:visible`), uses `<LazyMotion features={domAnimation}>`, handles keyboard navigation, and respects `prefers-reduced-motion`.

### Phase 6 — Build Static Narrative Sections (0 KB JS)
*Goal: Complete the full conversion arc with zero unnecessary JS bloat.*

- **Skills used:** `impeccable`, `21st`
- **Starter prompt:**
  > Build the remaining static `.astro` sections (`ProblemSection`, `HowItWorks`, `FeaturesBento`, `AudienceSplit`, `PartnerHighlight`, `FaqAccordion` using native `<details>`, `FinalCta`, and `Footer`) matching `DESIGN.md` and `docs/CONVERSION_BLUEPRINT.md`. Ship 0 KB of React JS for these sections.
- **Definition of Done:** Full page flows cohesively from top to bottom with visual rhythm, breathing room, and clear conversion checkpoints.

### Phase 7 — Polish, Motion Audit, CRO Audit & CWV Verification
*Goal: Turn a "great" page into an unmistakable top-1% SaaS landing page.*

Run three focused QA passes before deploying:
1. **Motion Audit (`improve-animations`):**
   > Audit all animations and transitions across the repo using `improve-animations`. Fix any non-composited properties, sluggish durations, interruptibility issues, or missing reduced-motion / hover-capability guards.
2. **Design & UI Audit (`impeccable` + `21st` + `web-design-guidelines`):**
   > Run `impeccable polish` and `21st` UI check across all sections. Tighten optical alignment, spacing rhythm, contrast, responsive edge cases (375px, 768px, 1280px, 1440px), and focus states.
3. **Conversion & Performance Audit (`cro` + Astro build check):**
   > Run a `cro` audit on the full rendered landing page (especially mobile first screen, CTA clarity, and objection coverage). Verify `npm run check && npm run build`, inspect client bundle sizes, and confirm Lighthouse targets (≥95 Perf, 100 A11y/SEO/BP).

---

## High-Leverage Vibe-Coding Habits (Save Hours)

- **Build one section or island per prompt.** Asking for the entire 10-section page in one shot produces watered-down copy and generic cards. Going section-by-section yields flagship craft.
- **Ask 21st.dev for options before inventing complex UI:** *"Use `21st` `find` and `show` to find 3 strong dark-mode pricing or bento references we can adapt for CloutIQ."*
- **Supply real media when ready:** Swapping placeholder creator frames in the 4 hero 9:16 cards for real short-form thumbnails or short silent WebM/MP4 clips (`< 300 KB` each, poster-first) is the single highest-leverage visual upgrade before launch.
- **Keep `PRODUCT.md` and `.agents/product-marketing.md` updated:** Whenever CloutIQ adds testimonials, user counts, or changes pricing, update those two files first so every future prompt stays accurate.
- **Use `/plan` before big refactors** and **`/boost`** if you want multi-angle design + CRO + performance review before launch.
