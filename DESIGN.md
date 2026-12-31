# Design System — CloutIQ Landing Page

> Selected direction: **Kinetic Dark Studio (Concept 01 structure) re-anchored to CloutIQ's authentic Brand Blue palette**, tightened for strong visual hierarchy and minimal, non-diluted composition.

---

## 1. Visual Philosophy & Restraint Rules

1. **One focal point per viewport.** Never stack competing tickers, pill clouds, eyebrow kickers, and redundant icon-card grids. Give high-leverage elements (the tilted highlight headline, 4 creator frames, interactive Before/After lab, retention curve, and pricing) generous space to command attention.
2. **Authentic Brand Blue on Obsidian Dark.** Derived directly from live `cloutiq.ai` tokens (`#0d1117` canvas, `#38bdf8` dark-mode primary, `#2563eb` brand cobalt). No generic purple/indigo AI gradients.
3. **Zero Decorative Clutter.**
   - No eyebrow/kicker labels above section headings.
   - No gradient text, no neon glow halos, no emoji icons, no nested cards.
   - Declare elevation once per surface (hairline border OR soft offset shadow, never both stacked).

---

## 2. Color Tokens (WCAG AA/AAA Verified)

| Token | Value | Role | Contrast / Usage Rule |
|---|---|---|---|
| `--bg` | `#090D14` | Primary page canvas (deepened from `#0d1117` for stage depth) | Default dark ground |
| `--bg-elevated` | `#101621` | Primary panels (Script Lab, Retention Card, Plan Cards) | Clean 1px hairline border separation |
| `--bg-surface` | `#161F2E` | Toolbars, active tabs, nested control tracks | Subtle step above `--bg-elevated` |
| `--border` | `rgba(186, 214, 247, 0.11)` | Default hairline border | Subtle, cool-tinted slate edge |
| `--border-strong` | `rgba(186, 214, 247, 0.24)` | Interactive hover borders & focal outlines | Clear affordance without glare |
| `--ink` | `#EEF4FB` | Primary headings & body copy | >15:1 on `--bg` |
| `--ink-muted` | `#94A6BD` | Secondary descriptions & labels | >6.8:1 on `--bg` |
| `--ink-dim` | `#64778F` | Quiet meta notes & footnotes | ≥4.5:1 on `--bg` (use `#7387A1` for small 12px text) |
| `--brand` | `#38BDF8` | Primary Brand Blue (CTA pills, tilted hero ribbon, active indicators) | **10.6:1** on `--bg` |
| `--brand-hover` | `#60CDF9` | Hover state for primary buttons | Subtle lightness lift |
| `--brand-ink` | `#06111D` | Text on `--brand` surfaces (ribbon & primary buttons) | **10.8:1** WCAG AAA |
| `--brand-cobalt` | `#2563EB` | Deep CloutIQ cobalt for atmospheric hero stage radial tint & subtle accents | Background tint only (`rgba(37, 99, 235, 0.16)`) |
| `--ok` | `#34D399` | Semantic passing score state (`>75` / rewrite retention) | Strictly semantic data only |
| `--danger` | `#F87171` | Semantic weak-draft state (`18/100` / original drop-off curve) | Strictly semantic data only |

---

## 3. Typography System (Astro 7 Built-in Fonts API)

Configured via `fontProviders.google()` in `astro.config.mjs` (build-time self-hosted, preloaded, CLS = 0):

| Role | Family | Weights | Tracking & Leading |
|---|---|---|---|
| **Display / Headings** | `Bricolage Grotesque` | `600`, `700`, `800` | Tracking `-0.03em` to `-0.035em`; leading `1.02–1.08`; `text-wrap: balance` |
| **UI / Body** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | Leading `1.58`; max measure `60ch–68ch`; `font-variant-numeric: tabular-nums` |
| **Data / Scores / MCP** | `JetBrains Mono` | `400`, `500`, `600` | Scores, timestamps (`0:03`), `[B-ROLL]` cues, MCP code snippets |

**Type Scale Hierarchy:**
- **H1 (Hero):** `clamp(2.8rem, 6vw, 4.9rem)` + tilted ribbon `clamp(2.1rem, 4.8vw, 3.85rem)` uppercase `800`
- **H2 (Section):** `clamp(1.95rem, 3.7vw, 3rem)` weight `800`
- **H3 (Sub-block):** `clamp(1.15rem, 1.6vw, 1.35rem)` weight `700`
- **Body:** `1rem` (`16px`), lead subcopy `1.0625rem–1.125rem` (`17–18px`)

---

## 4. Spatial Rhythm & Component Geometry

- **Container:** `max-width: 1140px` (`1360px` for full-bleed Hero Stage so edge-anchored 9:16 creator cards have ample breathing room around the headline).
- **Section cadence:** `112px` vertical spacing on desktop (`72px` mobile) — generous separation between arguments, tight grouping within each argument.
- **Border radii:**
  - Buttons / segmented pills / badges: `9999px` (pill)
  - Primary containers (Script Lab, Retention Curve, Plan Cards): `20px`
  - Creator 9:16 cards & nested items (hook buttons, code blocks): `14px`
  - Tilted hero highlight ribbon: `6px` (`transform: rotate(-1.8deg)`)

---

## 5. Motion & Interaction Tokens

- **Primary easing:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
- **UI control transitions:** `160ms–200ms` (color, border-color, transform press `scale(0.97)`)
- **Data meters:** `transform: scaleX(...)` over `380ms var(--ease-out)` (compositor-only, zero width animation)
- **Hero creator cards:** Subtle hover lift & straighten (`rotate(0deg) translateY(-6px) scale(1.02)`) gated strictly to `@media (hover: hover) and (pointer: fine)`
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` collapses all transitions and animations cleanly.
