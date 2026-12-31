# Conversion Blueprint — CloutIQ Landing Page

> **Purpose:** Turn CloutIQ's landing page into a visceral, high-converting product experience—blending the kinetic, creator-first energy of the OmniAgent inspiration with CloutIQ's real pre-production intelligence product.
>
> *Note: This document defines narrative flow, interactive experience beats, copy angles, and conversion psychology. Visual tokens (colors, typefaces, spacing scales) intentionally live in `DESIGN.md` once created.*

---

## 1. The Core Conversion Thesis

**Visitor's mental state on arrival:**
> *"I spend hours scripting, filming, and editing short-form videos—and half of them die at 200 views. Why should I trust another AI tool when I already have ChatGPT?"*

**What must happen in the first 30 seconds:**
1. **0–5 seconds (Hero):** Immediately recognize this is built for **short-form video creators** (floating 9:16 video cards with real viral scores & hook lines framing a punchy, high-contrast promise) and understand the offer: *test your script before you press record — 3 checks free, no card.*
2. **5–20 seconds (Interactive Proof):** Don't just *tell* them CloutIQ fixes hooks—let them **watch or toggle a weak 18-hook script jump to a 91-hook script** with a live retention curve jump (`28% → 73%`) and inline `[B-ROLL]` / `[PATTERN INTERRUPT]` cues.
3. **20–60 seconds (Trust & Action):** Answer the three killer objections (*"How is this better than ChatGPT?"* → MCP + 60-second production brief; *"Does it fit my niche/language?"* → 8 native languages + auto niche calibration; *"What's the catch?"* → transparent Free/$29/$19 pricing + honest AI-estimate framing) and convert them to `/register`.

---

## 2. Translating the Inspiration Reference to CloutIQ

What makes the **OmniAgent** reference feel unmistakably premium—and how we adapt each structural beat authentically for CloutIQ:

| Reference Pattern | CloutIQ Translation | Conversion Role |
|---|---|---|
| **Minimal floating navbar** (brand mark, 4–5 tight links, theme pill, sign in, bright pill CTA) | Logo + `How it works`, `Features`, `MCP`, `Pricing`, `For Agencies`, `Earn 20%` + `Log in` + primary `Start free →` pill | Zero nav clutter; persistent conversion escape hatch. |
| **Oversized high-contrast 2-line headline with bold angled highlighter ribbon** | Line 1 (clean display): *"Know it'll perform"* / Line 2 (high-contrast angled accent ribbon): **"BEFORE YOU FILM"** *(candidates tested via `copywriting` skill)* | Instant 2-second comprehension + unmistakable visual signature. |
| **Floating tilted 9:16 creator demo cards anchoring the left/right edges** | 4 tilted 9:16 creator cards (clearly tagged `SAMPLE · TIKTOK`, `SAMPLE · REELS`, `SAMPLE · SHORTS`) displaying a hook quote + compact **Viral Score badge** (e.g., `91/100 · Hook 88 · 74% Retention`) instead of vague vanity metrics | Immediate visual relevance for short-form creators + concrete product output at a glance. |
| **Dual Hero CTA + Scroll Cue** | Primary pill: **`Score a script free`** (`/register`) + Secondary link: **`See a live rewrite ↗`** (smooth-scrolls straight to the interactive Before/After Lab) + micro-trust line (`3 free checks · No credit card · ~60s`) + `SCROLL TO EXPLORE ↓` | Captures both high-intent clickers and skeptical explorers. |

*Mobile adaptation rule (390px):* Stack cleanly without hidden clipped cards—keep the headline, subcopy, primary CTA, micro-trust line, and **one compact horizontal preview card** visible above the fold on mobile.

---

## 3. Section-by-Section Narrative & Experience Architecture

Every section advances **one single argument** (per `copywriting` & `cro` principles):

### Section 1 — Hero Stage (The Hook)
- **Argument:** Stop gambling hours of filming on untested scripts.
- **Interactive Experience:** Subtle depth/tilt hover response on the 4 edge-anchored 9:16 sample cards (desktop fine-pointer only); optional quick-jump to the interactive lab below.
- **Conversion Elements:** Primary CTA (`Score a script free →`), secondary CTA (`See a live rewrite ↗`), friction reducer (`3 free checks · No credit card`), capability ticker (`Viral score 0–100 · Hook strength · Retention curve · 3 hook rewrites · B-roll · Captions · 8 languages · TikTok · Reels · Shorts`).

### Section 2 — Interactive "Before vs. After" Script Lab (The "Aha!" Moment)
- **Argument:** Same creator. Same topic. 60 seconds separates a 28%-retention flop from a 73%-retention winner.
- **Interactive Experience (React Island — `client:visible`):**
  - Switch between CloutIQ's two verified real samples (**Fitness · TikTok** and **Meal Prep · Shorts/Reels**) and toggle **`Before CloutIQ`** ↔ **`After CloutIQ Rewrite`**.
  - Animate the 4 core meters smoothly (`Hook 18 → 91`, `Curiosity 12 → 88`, `Emotion 21 → 84`, `Avg Retention 28% → 73%`) alongside the exact script lines and highlighted inline `[B-ROLL]` & `[PATTERN INTERRUPT]` director cues.
  - Include click-to-copy on the **3 Alternative Hooks** right inside the lab so visitors *feel* the tool working.
- **Why this converts:** **IKEA / Endowment + Demonstration effect**—experiencing a real rewrite removes skepticism faster than any paragraph of claims.
- **Bridge CTA:** `Test your own script free →` (`/register`) + link to full `/example`.

### Section 3 — The Pre-Production Problem (Loss Aversion)
- **Argument:** You don't have a filming problem—videos fail in the first 3 seconds before the camera even turns on.
- **Content Beats (4 crisp scannable cards from `PRODUCT.md`):**
  1. *You post and hope* — hours filming & editing with zero signal beforehand.
  2. *40% decide in 3 seconds* — TikTok data shows viewers stay or scroll immediately; safe hooks kill good ideas.
  3. *Agencies can't scale taste* — 10+ client scripts/week with no objective filter burns senior time.
  4. *No diagnosis when it flops* — post-publish analytics tell you it died, not which line caused the swipe.

### Section 4 — Interactive 3-Step Workflow + Retention Curve Spotlight
- **Argument:** From raw draft to film-ready production brief in ~60 seconds.
- **3 Concrete Steps:**
  1. **Paste your script (5 sec)** — Any niche, 8 native languages (EN, AR RTL, HI, ES, FR, DE, TR, BN).
  2. **Inspect your score & drop-offs (~60 sec)** — Interactive SVG **Retention Curve** island showing 6 timestamp pins where viewers tap away—and why.
  3. **Film the stronger version** — 3 hooks, full rewrite, B-roll shots, timed on-screen text, captions, hashtags, and sound ideas ready to copy.

### Section 5 — Full Output Bento ("Everything a Content Strategist Gives You")
- **Argument:** Purpose-built pre-production stack, not a generic chat box.
- **Asymmetric 6-Card Bento Grid (static `.astro` + crisp visual UI previews inside each card):**
  1. **Viral Probability Score (`0–100`)** — Niche & platform calibrated.
  2. **5-Dimension Breakdown** — Hook, Emotion, Curiosity, Clarity, Viral Probability with written reasoning.
  3. **3 Niche-Voice Hook Rewrites** — Ready to click-to-copy.
  4. **6-Timestamp Retention Curve** — Pinpoints exact swipe-away moments.
  5. **Full Distribution Pack** — Captions, hashtags, thumbnail concept, B-roll list, timed on-screen text, pattern interrupts, sound ideas.
  6. **8 Native Languages + Arabic RTL** — Show a genuine mini RTL Arabic preview chip alongside EN/HI/ES/FR/DE/TR/BN (native generation, not translation).

### Section 6 — "Works Where You Write" MCP Integration Spotlight
- **Argument:** Don't change your writing workflow—plug CloutIQ straight into Claude, ChatGPT, Claude Code, or Cursor.
- **Interactive Experience (React Island — `client:visible`):**
  - Left side: Live chat simulation showing a creator prompting Claude (*"Score this Reel script with CloutIQ and fix the weakest part"*) and CloutIQ returning score `58/100` + an upgraded hook.
  - Right side: Platform switcher (`Claude` / `Claude Code` / `ChatGPT` / `Cursor`) displaying the real `https://api.cloutiq.ai/mcp` endpoint / CLI command with a spring **Copy** button and link to `/integrations`.
- **Conversion Angle:** Immediately disarms the *"Why not just use ChatGPT?"* objection by showing CloutIQ *supercharges* Claude & ChatGPT with structured pre-production intelligence on the exact same Free/Creator check pool.

### Section 7 — Built for Solo Creators & Agencies (Persona Split)
- **Argument:** Whether you shoot 3 videos a week or ship 15 client accounts, CloutIQ fits.
- **Two crisp contrasting panels:**
  - **For Creators:** Stop posting and hoping → score before filming, 3 stronger hooks, drop-off map, full posting pack, niche-calibrated.
  - **For Agencies:** Scale quality without headcount → objective quality gate before client review, scored feedback for junior writers, per-client niche benchmarks, multilingual output, data over opinions.

### Section 8 — Transparent Pricing (Anchoring + Zero-Risk Entry)
- **Argument:** Try every single feature free; pay only when CloutIQ earns a spot in your weekly workflow.
- **Interactive Experience (`PricingToggle.tsx`):** Smooth **Monthly / Yearly (Save 34%)** toggle defaulting to Yearly (`$19/mo · billed $228/yr` vs `$29/mo`) with clear billing transparency.
- **3 Plans (exact `PRODUCT.md` figures):**
  - **Free (`$0`):** 3 checks total, 1 voice-matched script, every feature included, no card required → `Start free →`
  - **Creator (`$29/mo` or `$19/mo` billed `$228/yr`, highlighted):** 100 checks/mo, 3 weekly voice-matched scripts, brand-deal brief checking, `$15` for `50` non-expiring extra checks, cancel anytime → `Get Creator →`
  - **Team (`Coming soon`):** Seats + shared check pool → `Email us →` (`mailto:team@cloutiq.ai`)
- **Clarity footnote:** 1 check = up to 3,000 characters (~500 words). Prices in USD. Scores are AI structural estimates, not a guarantee of views.

### Section 9 — Creator Partner Strip (Compact Growth Loop)
- **Argument:** Creators who love CloutIQ can earn 20% sharing it—with zero application friction.
- **Clean high-signal strip (not a heavy detour):** `20% for 4 months` · `$23.20 / monthly referral` · `$45.60 / yearly referral` · `+25 bonus checks for your audience` · CTA: `See partner terms →` (`/partners`).

### Section 10 — Objection-Busting FAQ + Final Conversion Close
- **FAQ (Native `<details>` accordion, 0 KB JS):** The 5 verified high-intent questions (Score accuracy, Any niche?, 8 languages, CloutIQ vs. ChatGPT, Team/Agency plan) + `FAQPage` JSON-LD schema.
- **Final CTA Band:** Direct restatement of the core contrast (*"Fix the script in 60 seconds—before you spend 3 hours filming."*) + high-contrast primary pill **`Score my script free →`** + `3 free checks · No credit card` + secondary `Log in →`.
- **Footer:** Compact, honest, GDPR Ready + 8 Languages badges, verified routes only.

---

## 4. Persuasion & CRO Guardrails

- **One dominant primary action everywhere:** Every primary button funnels to **free signup (`/register`)** with value-driven copy (`Score my script free →`, `Start free →`), never generic *"Submit"* or *"Learn more"*.
- **Honesty as differentiation:** Keep explicit sample badges, check-length math (`3,000 chars`), and the *"AI structural estimate, not a guarantee of views"* disclaimer visible—creators distrust exaggerated viral-guarantee SaaS hype.
- **Psychological levers used ethically:**
  - *Loss aversion:* Contrast 60 seconds of script checking vs. 3 hours wasted filming a dead hook.
  - *Demonstration / try-before-buy:* Interactive Before/After Lab + clickable hooks remove uncertainty before asking for an email.
  - *Price anchoring:* Highlight `$19/mo` annual savings clearly alongside `$29/mo` monthly and `$0` full-feature trial.
  - *Zero-friction activation:* Repeat *"3 free checks · No credit card"* right beneath primary CTAs.
- **Conversion Instrumentation Ready:** Tag every CTA button with clean `data-cta="hero-primary"`, `data-cta="lab-try-own"`, `data-cta="pricing-creator"`, etc. so click-through rates per section can be measured effortlessly later.
