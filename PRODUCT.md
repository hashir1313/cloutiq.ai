# Product — CloutIQ

<!-- impeccable:product-schema 1 -->

> Single source of truth for CloutIQ (`https://cloutiq.ai`). All figures, tiers, capabilities, and sample data below are verified from the live CloutIQ website. **Never fabricate stats, user counts, brand logos, or testimonials not listed here.**

## Platform

web

## Stack

Astro 7 (latest stable, static-first Islands architecture, Vite 8 + Rolldown, built-in Fonts API) + React 19 (interactive islands only) + Tailwind CSS v4 + TypeScript 7 (strict) + `motion/react` 15 (`LazyMotion`) — chosen for out-of-the-box Core Web Vitals while supporting high-craft kinetic interactions. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Users

1. **Primary — Short-Form Video Creators (Solo):** Creators publishing on TikTok, Instagram Reels, YouTube Shorts, and YouTube who spend hours filming and editing scripts without knowing if the hook or pacing will hold viewers past the first 3 seconds.
2. **Secondary — Content Agencies & Brand Teams:** Agencies managing multiple client accounts (e.g., 10+ scripts/week) that need an objective pre-production quality gate between junior scriptwriters and client deliverables, plus multilingual support for international clients.
3. **Tertiary — AI-Native Creators & Developers:** Creators writing scripts inside Claude, ChatGPT, Claude Code, or Cursor who want pre-production scoring and rewrites directly inside their chat workflow via MCP.

## Product Purpose

CloutIQ is **the pre-production intelligence layer for short-form video**. Creators paste a video script (or trigger it via MCP in Claude/ChatGPT) and within ~60 seconds receive:
- A niche- and platform-calibrated **Viral Probability Score (0–100)**
- A **5-dimension diagnostic breakdown** with written reasoning
- **3 stronger niche-specific hook rewrites**
- A **predicted retention curve** flagging drop-off timestamps
- A **complete rewritten script** annotated with `[B-ROLL]` and `[PATTERN INTERRUPT]` cues
- A **ready-to-publish distribution pack** (captions, hashtags, thumbnail concept, B-roll shot list, timed on-screen text, and sound ideas)

**Core premise:** Most creators do not have a content problem—they have a pre-production problem. Videos fail before the camera turns on. CloutIQ lets them diagnose and fix weak hooks and drop-offs *before* spending hours filming and editing.

**Success for this landing page:** Convert visitors into free accounts (`https://cloutiq.ai/register` — 3 free checks, no credit card) or interactive example/demo engagement, while clearly routing agencies (`team@cloutiq.ai`), AI-tool users (`/integrations`), and affiliates (`/partners`).

## Positioning

- **Category:** AI-powered pre-production script intelligence for short-form video.
- **Tagline:** *"Know if your video will perform before you film."* / *"The pre-production intelligence layer for short-form video. Know before you film."*
- **Vs. Generic ChatGPT:** ChatGPT is general-purpose; you spend ~20 minutes prompting to get half the output. CloutIQ is purpose-built for TikTok, Reels, Shorts, and YouTube pre-production with a niche-calibrated scoring model, hook rewrite engine, 6-timestamp retention curve, and production brief in ~60 seconds—and it plugs *into* Claude and ChatGPT via MCP so creators keep writing where they already work.
- **Multilingual Native Output (Not Translation):** Native-quality script scoring and generation across 8 languages, calibrated to each market and platform culture, including full Arabic RTL support.

## Operating Context

- **Supported Video Platforms:** TikTok, Instagram Reels, YouTube Shorts, YouTube.
- **Supported Languages (8, native quality):** English, Arabic (with full RTL layout), Hindi, Spanish, French, German, Turkish, Bengali.
- **Supported Niches:** Auto-detected from the script itself (fitness, finance, comedy, beauty, food, lifestyle, business, and more).
- **Turnaround Time:** ~5 seconds to paste; results in ~60 seconds.
- **AI Tool / MCP Integration (`https://api.cloutiq.ai/mcp`):**
  - **Claude:** `Customize > Connectors > Add custom connector` (OAuth; Claude Free allows 1 custom connector; Team/Enterprise added by owner).
  - **Claude Code:** `claude mcp add --transport http cloutiq https://api.cloutiq.ai/mcp`
  - **ChatGPT:** `Plugins > + > Add custom MCP server` with OAuth (available on Business, Enterprise, and Edu; Pro can read saved analyses but cannot run new ones).
  - **Cursor & other MCP clients:** Add `{"mcpServers":{"cloutiq":{"url":"https://api.cloutiq.ai/mcp"}}}` to `~/.cursor/mcp.json`.
  - **MCP Actions:** Analyse a script, open a saved analysis, list past analyses, check plan & creator profile.
  - **MCP Limits & Privacy:** Shares the exact same check pool as the web app (works on Free and Creator plans). Connected tools can read saved scripts, results, plan, and creator profile; they cannot see passwords or payment details. Revocable anytime in Settings.

## Capabilities and Constraints

### Core Feature Set (Included on Every Analysis)

| Capability | Details |
|---|---|
| **Viral Probability Score** | Single `0–100` score benchmarked against niche and platform context. Scripts above `75` consistently show stronger hook retention and completion rates. |
| **5-Dimension Breakdown** | **Hook Strength**, **Emotional Intensity**, **Curiosity Gap**, **Clarity**, and **Viral Probability** — each with written reasoning explaining why it is weak or strong. |
| **First 5 Seconds Audit** | Identifies weak opening patterns (e.g., generic channel greetings) and pinpoints what needs to move to second 0. |
| **3 Hook Rewrites** | Click-to-copy alternatives in the creator's niche voice using high-performing category patterns. |
| **Predicted Retention Curve** | 6 timestamp drop-off predictions + average retention % explaining *where* and *why* viewers tap away. |
| **Full Script Rewrite** | Complete film-ready rewrite with inline `[B-ROLL: ...]` and `[PATTERN INTERRUPT: ...]` cues, toggleable against Original. |
| **Full Distribution Pack** | 3 caption variants, hashtag set (copy-all), thumbnail concept, numbered B-roll shot list, timed on-screen text table (e.g., `0:00–0:03`), pattern interrupts, and trending sound ideas. |
| **Weekly Voice-Matched Scripts** | Free includes 1 new script written in your voice; Creator includes 3 videos/week written in your voice. |
| **Brand-Deal Brief Check** | Creator plan checks sponsored/brand-deal scripts against the client brief. |
| **8 Languages + RTL** | Native-quality output in EN, AR (RTL), HI, ES, FR, DE, TR, BN. |

### Pricing & Plan Mechanics (USD)

| Plan | Price | Included Allowance | Key Features | Primary CTA |
|---|---|---|---|---|
| **Free** | **$0** (no card required) | **3 script checks total** (one-time) + **1 new script** in your voice | Every analysis feature included (viral score, 5-dimension breakdown, 3 hooks, full rewrite, retention curve, distribution pack, 8 languages + RTL, Claude & ChatGPT MCP). | `Start free →` (`/register`) |
| **Creator** | **$29/mo** *(or **$19/mo**, billed **$228/year**)* | **100 script checks / month** | Everything in Free + 3 weekly scripts in your voice + brand-deal brief checking + cancel anytime. **Top-ups:** `$15` for `50` extra checks (extra checks never expire). | `Get Creator →` (`/register`) |
| **Team** | **Coming soon** | Shared pool of checks + teammate seats | Everything in Creator, built for agencies and brand teams. | `Email us →` (`mailto:team@cloutiq.ai`) |

- **Check sizing rule:** 1 check covers a script up to **3,000 characters** (~500 words). Longer scripts consume 1 additional check per extra 3,000 characters.
- **Compliance & Trust:** GDPR Ready. Scores are explicitly positioned as **AI estimates of structural content quality, not a guarantee of views** (since distribution and timing also play a role).

### Creator Referral / Partner Program (`/partners`)

- **Open to all:** Every free CloutIQ account automatically receives a referral link and code (no application).
- **Commission:** **20%** of Creator plan payments (before tax) made by each new referred customer in their **first 4 months**:
  - Monthly customer ($29/mo): `$5.80/mo` → **`$23.20`** over 4 months (`$232.00` for 10 customers)
  - Yearly customer ($228 once): **`$45.60`** (`$456.00` for 10 customers)
- **Referee bonus:** Referred users get **+25 extra checks** on their first Creator plan payment.
- **Terms:** 30-day attribution window (last-click), 60-day refund/dispute hold, `$50.00` minimum payout via **PayPal** or **Wise**. Extra check packs excluded; self-referrals prohibited; creators must disclose `#ad` / paid promotion label.

### Existing Application Routes (Production Targets)

| Route | Purpose |
|---|---|
| `https://cloutiq.ai/register` | Account creation (Free tier entry) |
| `https://cloutiq.ai/login` | Existing user sign-in |
| `https://cloutiq.ai/example` | Full interactive sample analysis report (Meal Prep) |
| `https://cloutiq.ai/integrations` | MCP connection guide (Claude, Claude Code, ChatGPT, Cursor) |
| `https://cloutiq.ai/partners` | 20% creator referral program details |
| `https://cloutiq.ai/privacy` | Privacy Policy |
| `https://cloutiq.ai/terms` | Terms of Service |
| `mailto:team@cloutiq.ai` | Team/Agency waitlist & general inquiries |

### Explicitly Undecided / Open Decisions

- **App vs. Marketing domain split:** Confirm whether this Astro landing page deploys directly to `cloutiq.ai` (linking out to app routes like `app.cloutiq.ai/register` or reverse-proxied `/register`, `/login`) or coexists via Vercel rewrites.
- **Hero script input behavior:** Confirm whether pasting a script in the hero redirects to `/register?script=...&platform=...`, runs an instant client-side simulated preview from curated samples, or calls a public rate-limited scoring endpoint.
- **Real creator media:** Confirm whether the team can supply real short-form video clips/thumbnails or creator testimonials before launch.

## Brand Commitments

- **Name:** CloutIQ (`cloutiq.ai`)
- **Contact:** `team@cloutiq.ai`
- **Voice:** Direct, creator-literate, concrete, zero corporate fluff. Speaks in short-form video craft terms (hook, scroll-stop, retention drop-off, B-roll, pattern interrupt, completion rate). Honest and transparent about what AI can and cannot guarantee.
- **Visual Inspiration Reference:** User-supplied OmniAgent hero screenshot (kinetic dark-mode creator showcase with high-contrast editorial headline + electric highlighter accent, floating 9:16 creator cards with view/metric overlays, crisp pill CTA + secondary action, scroll cue). *Full visual tokens and system will be captured separately in `DESIGN.md` when requested.*

## Evidence on Hand

### Verified Sample Data from Live `cloutiq.ai` (Safe to Use — Must Be Labeled as Sample/Example)

1. **Hero Sample — Fitness · TikTok (Top 12%):**
   - Hook Strength: `88` | Curiosity Gap: `82` | Emotional Pull: `79` | Avg Retention: `74%` | `3 Hook Rewrites Ready`
2. **Before vs. After Contrast — Fitness Script (60-second rewrite):**
   - **Before CloutIQ:** *"Hey guys, so today I wanted to talk about something I've been thinking about for a while. I've been working out for 3 years and learned a lot, so I wanted to share some tips…"*
     - Hook Strength: `18` | Curiosity Gap: `12` | Emotional Pull: `21` | Avg Retention: `28%`
   - **After CloutIQ Rewrite:** *"I got in the best shape of my life doing the one thing every trainer told me not to do — and I have the before photos to prove it."*
     - Hook Strength: `91` | Curiosity Gap: `88` | Emotional Pull: `84` | Avg Retention: `73%`
3. **Full Sample Analysis — Meal Prep (`/example`, explicitly labeled sample):**
   - **Original Script (Viral Prob `46` · Weak):** *"Hi guys, welcome back to my channel. Today I want to talk about meal prep…"* — Hook `28`, Emotional Intensity `39`, Curiosity Gap `34`, Clarity `78`, Avg Retention `48%`.
   - **3 Alternative Hooks:**
     1. *"Five lunches. One pan. Twelve dollars. Watch."*
     2. *"What did your lunch cost today? Mine cost two dollars and forty cents."*
     3. *"You are not bad with money. You are buying lunch five times a week."*
   - **Rewritten Script Cues:** Inline `[B-ROLL: five filled boxes lined up, overhead]`, `[PATTERN INTERRUPT: hold the receipt up to the camera]`, `[B-ROLL: time-lapse of the pan with a clock in the corner]`, `[PATTERN INTERRUPT: snap the five lids shut on the beat]`.
   - **Distribution Pack:** 3 captions, 5 hashtags (`#mealprep`, `#budgetmeals`, `#lunchideas`, `#savemoney`, `#onepanmeals`), Thumbnail concept (overhead 5 open boxes + `$12` + receipt), 3 B-roll shots, 3 timed on-screen texts (`0:00–0:03`, `0:12–0:15`, `0:24–0:27`), 2 sound ideas.
4. **Claude MCP Example Chat:**
   - Prompt: *"Score this Reel script with CloutIQ and fix the weakest part."*
   - Response: *"It scores 58 out of 100. The hook is the weakest part, because the first line doesn't say why to keep watching. Here is a stronger opening: 'I stopped buying coffee for 30 days. This is what I missed.'"*
5. **Industry Benchmark Cited on Live Site:**
   - *"TikTok data shows 40% of viewers decide to stay or scroll in the first 3 seconds."*

### Absences — DO NOT FABRICATE

- **No verified customer count** (do not write "Trusted by 10,000+ creators").
- **No verified creator testimonials or quotes** (do not invent names, handles, or quotes).
- **No verified client/agency logos** (do not invent logo walls).
- **No verified view-count guarantees** (never promise viral views or exact ROI; always frame as structural script quality).

## Product Principles

1. **Show the Score Upgrade, Don't Just Describe It:** Visitors should *experience* a weak script transforming into a scroll-stopping hook and retention brief within seconds on the page.
2. **Pre-Production Proof Over Post-Mortem Guesswork:** Every section reinforces the core contrast—fixing a script in 60 seconds vs. wasting 3 hours filming a video that dies at second 3.
3. **Radical Honesty Converts Creators:** Creators smell hype instantly. Transparent pricing, clearly labeled sample analyses, and candid disclaimers ("AI estimate, not a promise of views") build deeper trust than inflated claims.
4. **Meet Creators Where They Write:** Highlight both the zero-friction web paste flow and native Claude/ChatGPT MCP workflows without overwhelming non-technical creators.
5. **Fast Like a Short-Form Feed:** The landing page itself must load instantaneously and animate smoothly on mobile and desktop—a sluggish site breaks credibility for a short-form video tool.

## Accessibility & Inclusion

- Target **WCAG 2.1 AA** contrast, full keyboard navigation, visible focus states, and semantic landmark structure.
- Respect `prefers-reduced-motion: reduce` across every floating card, marquee, score counter, and scroll reveal.
- Explicitly support and showcase **RTL (Arabic)** readiness where multilingual capabilities are demonstrated.
