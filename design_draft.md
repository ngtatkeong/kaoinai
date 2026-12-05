# KaoinAI Homepage Rebuild & Plain-English Architecture

* **Author:** KaoinAI Platform Engineering & Design
* **Status:** Updated (Aligned with Repository State)
* **Date:** 2026-12-05

---

## Overview

This document specifies the rebuilt KaoinAI public web application (`kaoinai.com`), focusing on plain-English clarity for IT, data, and security teams in Singapore and ASEAN. It streamlines the homepage from 16+ dense sections into 9 focused sections, replaces jargon-heavy hero copy with an immediately scannable value proposition (`Document, mask, and audit your databases — inside your network.`), removes the duplicate cohort banner and bottom ticker, enforces USD pricing and honest NDA/compliance framing, and preserves all deeper technical and statutory material on dedicated routes (`/security`, `/audit`, `/blog`, `/contact`, `/dpa`, `/privacy`, `/terms`).

---

## The Problem

1. **Unclear Value Proposition Above the Fold**: Jargon-led headlines and dense 4-stage SQL terminals prevent an average IT reader from quickly answering *"Is this for me?"* or explaining the product to management within 30 seconds.
2. **Homepage Clutter & Repetition**: Repeating the `$0` founding cohort offer across banners, cards, and duplicate panels, alongside 16+ back-to-back sections and an overlapping bottom ticker, buries the product tour and interactive simulation.
3. **Ambiguous Next Steps & Unqualified Claims**: CTAs without explicit post-click expectations (who responds, when, and where the pilot runs), missing currency codes, outdated grant references, and absolute phrasing (`0 Hallucinations`, `guaranteed` paired with `up to`) reduce trust with enterprise procurement and compliance teams.

---

## Goals

* **Goal 1: Plain-English Hero & 9-Section Homepage**: Present a 10-word jargon-free H1 (`Document, mask, and audit your databases — inside your network.`), a 23-word subhead, and a clean 3-step visual card in `src/sections/Hero.tsx`, followed by 8 focused sections (`ProblemSolution`, `ProductShowcase`, `InteractiveDemo`, `SecurityTrust`, `CaseStudies`, `Pricing`, `FAQ`, `CTA`).
* **Goal 2: Explicit Post-CTA Expectations**: Display what happens next directly beneath every primary and secondary button (`Self-hosted in your VPC or on-premises. Setup instructions sent within 2 working days.` and `The actual dashboards — lineage, DPIA/RoPA, catalog and masking. No sign-up.`).
* **Goal 3: Self-Serve Product Exploration**: Keep the 4-tab Product Tour (`#product-tour`) and the synthetic Sandbox Simulation (`#sandbox`) ungated, with prominent `(Simulation)` labeling and a clear link distinction from `app.kaoinai.com`.
* **Goal 4: Honest Compliance, NDA & Pricing Framing**: Use `maps to` / `aligned` / `In progress` wording on `/security` (`last updated 5 December 2026`), attribute case archetypes to NDA-protected roles (`Payments & Fintech`, `Omnichannel Retail`, `Healthcare & Telemedicine`), state `USD` on all prices, and reflect Enterprise Singapore's **EDGE Grant** (which replaced EDG/PSG on 30 September 2026).
* **Goal 5: Clean Production Build**: Maintain zero-error TypeScript compilation and Vite bundling (`npm run build`, exit code 0).

---

## Non-Goals

* **Non-Goal 1: Runtime WebAssembly SQL Compiler**: The browser client will not compile or execute arbitrary SQL via WebAssembly; interactive demonstrations use deterministic client-side fixtures.
* **Non-Goal 2: Backend Auth or SaaS Provisioning**: The marketing site remains a static Vite SPA (`tsc -b && vite build`) with no user sign-in, session state, or live database provisioning.
* **Non-Goal 3: Legal Policy Text Overhaul**: `/privacy`, `/terms`, and `/dpa` retain their existing legal text while inheriting global navigation, footer, and theme tokens.

---

## Key Design Decisions

* **Theme Default & Persistence**: Defaults to system preference via `ThemeProvider` (`next-themes`) in `src/App.tsx` with `localStorage` persistence in `src/components/ThemeToggle.tsx`.
* **Consultation Scheduling Mechanism**: `src/components/CalendarBookingModal.tsx` (Radix `Dialog`) collects qualification fields in-app, dispatches `trackEvent('book_calendar_slot', ...)`, and opens a pre-filled Google Calendar event URL in a new tab (`generateGoogleCalendarUrl` in `src/lib/calendar.ts`), with `/contact` and `hello@kaoinai.com` as fallbacks. No backend OAuth or Google Calendar API credentials are stored in the SPA.
* **Pilot & Cohort Lead Capture**: `src/sections/CTA.tsx` (`#pilot`) uses a 4-field form (`Work email`, `Name`, `Company`, `Primary database` — no phone or credit card) posting to Formspree with a 2-working-day response commitment. `Pricing.tsx` links `"Reserve a $0 founding slot"` to `/contact?topic=%240%20Founding%20Customer%20Cohort%20(First%203%20Only)` with topic preselection fixed.

---

## Critical User Journeys (CUJs)

### CUJ 1: IT / Data Lead Evaluating Fit in 30 Seconds
* **Given**: A visitor lands on `/` (`Hero.tsx`).
* **When**: They read the H1, subhead, and 3-step summary card, then scroll to `ProblemSolution.tsx` (Ghost Revenue 4% vs. 19%).
* **Then**: They understand what KaoinAI does (plain-English table documentation, automatic NRIC/PII masking, live PDPA & MAS TRM audit records inside their own network) without decoding acronyms.

### CUJ 2: Self-Serve Product Tour & Synthetic Simulation
* **Given**: A visitor clicks `See the product tour` in `Hero.tsx` or navigates to `#sandbox`.
* **When**: They switch between the 4 tabs in `ProductShowcase.tsx` (Column-Level Lineage, Table-Bound DPIA & RoPA, AI-Enhanced Data Catalog, MDM Golden Records) or run scenarios in `InteractiveDemo.tsx`.
* **Then**: Both tools operate ungated, and `InteractiveDemo.tsx` clearly states `Simulation — synthetic data only; no connection to your database`.

### CUJ 3: CISO / DPO Compliance & Consultation Booking
* **Given**: A CISO or Data Protection Officer (DPO) reviews `SecurityTrust.tsx` and clicks `See security & compliance detail` (`/security`), or clicks `Book Consultation` in `Navigation.tsx`.
* **When**: They inspect dated statute mappings (`MAS TRM Guidelines` — Monetary Authority of Singapore Technology Risk Management, `PDPA` — Singapore Personal Data Protection Act, `DPIA` — Data Protection Impact Assessment, `RoPA` — Record of Processing Activities), request NDA documents, or submit `CalendarBookingModal.tsx`.
* **Then**: `SecurityOverview.tsx` lists only available NDA-gated documents (`Architecture Detail`, `DPIA/RoPA Sample Export`), marks SOC 2 Type II & ISO 27001 as `In progress`, and `CalendarBookingModal.tsx` opens a pre-filled Google Calendar event URL while dispatching `trackEvent('book_calendar_slot', ...)`.

---

## Risks & Mitigations

1. **Third-Party Google Calendar Link / Popup Blocking**: Corporate browsers or popup blockers may block `window.open` to `calendar.google.com`. *Mitigation*: `CalendarBookingModal.tsx` renders a direct `"Open Google Calendar"` link in its confirmation view and `/contact` provides a full-page fallback plus `hello@kaoinai.com` and WhatsApp (`+65 9389 3043`).
2. **Client-Side Theme Flash (FOUC)**: `next-themes` in a pure client-rendered Vite SPA can briefly flash the default theme before hydration if system dark mode is active. *Mitigation*: Keep `ThemeProvider` at the root of `src/App.tsx` with `disableTransitionOnChange`, and optionally add a blocking pre-paint script in `index.html` if dark-mode FOUC is observed.
3. **Simulated Output & Compliance Misinterpretation**: Visitors could mistake synthetic sandbox outputs or alignment mappings for certified audit guarantees. *Mitigation*: `InteractiveDemo.tsx` displays a prominent `Simulation • Synthetic Data Only` badge and methodology note; `SecurityOverview.tsx` explicitly states `formal certification is not claimed` and marks SOC 2 Type II / ISO 27001 as `In progress`.
4. **Formspree Endpoint Availability**: `CTA.tsx` and `Contact.tsx` submit leads to Formspree (`https://formspree.io/f/xyegdyyj`). *Mitigation*: Both forms catch network errors gracefully, display the generated reference ID, and offer direct `mailto:` / WhatsApp contact routes.

---

## Technical Plan (Architecture)

### 1. Homepage & Route Topology

```mermaid
flowchart TD
    AppRoot["App.tsx (ThemeProvider + RouteSeo)"] --> Nav["Navigation.tsx (5 nav items + ThemeToggle + Book Consultation)"]
    AppRoot --> Home["Home() — 9 Focused Sections"]
    AppRoot --> Routes["Dedicated Routes (/security, /audit, /blog, /contact, /dpa, /privacy, /terms, /who-are-we)"]

    Home --> S1["1. Hero.tsx (Plain-English Option A + 3-Step Card)"]
    Home --> S2["2. ProblemSolution.tsx (Ghost Revenue Slider)"]
    Home --> S3["3. ProductShowcase.tsx (4-Tab Ungated Tour)"]
    Home --> S4["4. InteractiveDemo.tsx (#sandbox Synthetic Simulation)"]
    Home --> S5["5. SecurityTrust.tsx (4 Tiles + Connector Strip + /security link)"]
    Home --> S6["6. CaseStudies.tsx (3 NDA Case Archetypes)"]
    Home --> S7["7. Pricing.tsx ($0 Cohort + USD Standard Tiers)"]
    Home --> S8["8. FAQ.tsx (7 Q&As + FAQPage JSON-LD)"]
    Home --> S9["9. CTA.tsx (#pilot 4-Field Form + Checklist PDF)"]
    AppRoot --> Footer["Footer.tsx (4 Columns + DPO + Legal Links)"]
```

### 2. Active Component & Section Map (Existing & Updated)

| Subsystem | File Path | Responsibility |
| :--- | :--- | :--- |
| **App Shell** | `src/App.tsx` | Eager `/contact` import, 9-section `Home()`, `RouteSeo`, `ScrollToHash`, `ThemeProvider`. |
| **Navigation** | `src/sections/Navigation.tsx` | 4 dropdowns + top-level `Pricing`, click/hover/keyboard menus, `ThemeToggle`, `CalendarBookingModal`. |
| **Hero** | `src/sections/Hero.tsx` | Option A H1/subhead, primary/secondary CTAs with expectation lines, 3-step summary card. |
| **Problem Slider** | `src/components/HorrorStoryBeforeAfter.tsx` | Single Ghost Revenue scenario (4% vs. 19%) with keyboard buttons and drag slider. |
| **Product Tour** | `src/sections/ProductShowcase.tsx` | Role entry points + 4-tab UI walkthrough (`lineage`, `dpia`, `sql`, `mdm`). |
| **Sandbox** | `src/sections/InteractiveDemo.tsx` | `#sandbox` synthetic simulation (5 scenarios, mock console, visible methodology note). |
| **Security & Trust** | `src/sections/SecurityTrust.tsx`, `src/pages/SecurityOverview.tsx` | 4 security tiles + `/security` trust layer (dated statuses, DPO, 3-field NDA request form). |
| **Case Archetypes** | `src/sections/CaseStudies.tsx` | 3 NDA-protected sector cases (`Payments & Fintech`, `Omnichannel Retail`, `Healthcare & Telemedicine`). |
| **Pricing** | `src/sections/Pricing.tsx` | Block A (`$0 Founding Cohort`, closes when 3 sign) + Block B (`Starter USD $490`, `Growth USD $990`, `Enterprise USD $2,790`), EDGE Grant note. |
| **FAQ & Closing** | `src/sections/FAQ.tsx`, `src/sections/CTA.tsx`, `src/sections/Footer.tsx` | 7 Q&As + `FAQPage` JSON-LD; `#pilot` 4-field form + checklist PDF; 4-column footer with DPO (`tk.ng@kaoinai.com`). |
| **Booking & Telemetry** | `src/components/CalendarBookingModal.tsx`, `src/lib/analytics.ts`, `src/pages/Contact.tsx` | Pre-filled Google Calendar URL modal, `EventPayloads`, `/contact?topic=...` preselection. |

---

## Alternatives Considered

### Alternative 1: Retaining Canvas 3D Mesh (`ThreeDDataMesh.tsx`, `AnimatedBackground.tsx`)
* **Pros**: Visual motion in the hero.
* **Cons**: Continuous `requestAnimationFrame` loops increase GPU usage and distract from the product explanation.
* **Reason for Rejection**: Already retired from `Hero.tsx` and `App.tsx`.

### Alternative 2: Full Client-Side WebAssembly SQL Parser
* **Pros**: Executes arbitrary user-typed SQL in-browser.
* **Cons**: Adds >1.5MB to client JS bundles, slows First Contentful Paint (FCP), and breaks on dialect extensions.
* **Reason for Rejection**: Deterministic client-side fixtures in `InteractiveDemo.tsx` and `AstLineageViewer.tsx` keep bundle size smaller and avoid runtime parser failures.

### Alternative 3: 16-Section All-In-One Homepage
* **Pros**: Puts every calculator, comparison table, and 11 whitepapers on `/`.
* **Cons**: Creates scroll fatigue and buries the primary conversion path.
* **Reason for Rejection**: Streamlining `/` to 9 sections while keeping `/audit`, `/security`, and `/blog` intact preserves depth without homepage clutter.

---

## Detailed Implementation Plan

All core rebuild changes have been applied to the repository. Remaining maintenance or verification tasks are organized into incremental phases below:

### Phase 1: Implemented Core Homepage & Navigation (Completed)
1. **`src/sections/Navigation.tsx`**: 4 dropdowns + top-level `Pricing`, click/hover/keyboard dropdown handlers, removed `AnnouncementBar`.
2. **`src/sections/Hero.tsx`**: Option A plain-English H1/subhead, explicit post-CTA expectation lines, and 3-step summary card.
3. **`src/components/HorrorStoryBeforeAfter.tsx` & `src/sections/ProblemSolution.tsx`**: Single Ghost Revenue scenario with button + drag slider.
4. **`src/sections/ProductShowcase.tsx` & `src/sections/InteractiveDemo.tsx`**: Role entry points, `#sandbox` anchor fix, prominent `(Simulation)` notice, and updated pilot CTAs.

### Phase 2: Trust, Cases, Pricing, FAQ & Forms (Completed)
5. **`src/sections/SecurityTrust.tsx` & `src/pages/SecurityOverview.tsx`**: 4 security tiles, supported-connector strip, dated status lines (`In progress` for SOC 2 Type II / ISO 27001), DPO contact, and 3-field NDA request form.
6. **`src/sections/CaseStudies.tsx`**: 3 NDA-attributed archetypes (`Payments & Fintech`, `Omnichannel Retail`, `Healthcare & Telemedicine`).
7. **`src/sections/Pricing.tsx`**: Block A (`$0 Founding Cohort`, closes when 3 customers sign, waitlist at standard USD pricing) + Block B (`USD $490 / $990 / $2,790`), and EnterpriseSG **EDGE Grant** note.
8. **`src/sections/FAQ.tsx`, `src/sections/CTA.tsx`, `src/sections/Footer.tsx`**: 7 Q&As + `FAQPage` JSON-LD, `#pilot` 4-field form (2-working-day response), wired checklist PDF (`/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf`), 4-column footer.
9. **`src/App.tsx`, `src/pages/Contact.tsx`, `src/components/CalendarBookingModal.tsx`**: 9-section `Home()`, eager `Contact` import, `/contact?topic=...` preselection fix, modal label/day-number truncation fixes.

### Phase 3: Pre-Launch Verification (In Progress / Staging Required)
1. **Compilation/Build**: `npm run build` (`tsc -b && vite build`) must complete with exit code 0.
2. **Linting**: `npm run lint` (`eslint .`) must complete with 0 errors.
3. **Live Browser & Mobile Check**: Start `npm run preview` outside the sandbox and verify 1920px desktop and mobile viewports (dropdowns, `#sandbox` anchor, `#pilot` form, `/contact?topic=$0%20Founding%20Customer%20Cohort%20(First%203%20Only)` preselection, `/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf` download).
4. **Performance & Accessibility Baseline**: Measure Lighthouse / Core Web Vitals on a throttled mobile profile and run an accessibility scan (WCAG 2.2 Level AA) before production launch.
5. **Smoke Probe**: If running `node desktop-dashboard/verify-live.mjs`, pass the target staging/preview URL explicitly (default targets `https://kaoinai.com/`).
