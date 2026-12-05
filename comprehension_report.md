# Stage 6: Comprehension Test — `design_draft.md`

**What this proposes**
This document specifies a rebuilt static Vite single-page application (SPA) for the KaoinAI marketing website (`kaoinai.com`), targeting IT, data, and security teams in Singapore and ASEAN. It streamlines the homepage from 16+ sections into 9 focused sections with plain-English copy, explicit post-CTA expectations, an ungated 4-tab product tour and synthetic sandbox simulation, USD pricing, and honest NDA/compliance framing, while keeping deeper technical and statutory content on dedicated routes (`/security`, `/audit`, `/blog`, `/contact`, `/dpa`, `/privacy`, `/terms`, `/who-are-we`). According to the Detailed Implementation Plan, Phases 1 and 2 are already implemented in the repository, and Phase 3 defines pre-launch verification tasks (TypeScript/Vite build, ESLint, live desktop/mobile browser checks, Lighthouse/WCAG 2.2 AA baselines, and a smoke probe).

**How the existing system works, per this document**
Per this document, the prior homepage suffered from jargon-heavy headlines, dense 4-stage SQL terminals, 16+ back-to-back sections, duplicate `$0` founding cohort banners, an overlapping bottom ticker, and CTAs lacking post-click expectations, currency codes, or qualified compliance claims. In the current repository state, `src/App.tsx` wraps the 9-section `Home()` and dedicated routes in `ThemeProvider` (`next-themes`), `RouteSeo`, and `ScrollToHash`, while existing legal pages (`/privacy`, `/terms`, `/dpa`) retain their original legal text and inherit global navigation, footer, and theme tokens. Lead capture forms (`CTA.tsx` and `Contact.tsx`) submit to a Formspree endpoint with `mailto:` and WhatsApp fallbacks, and consultation booking (`CalendarBookingModal.tsx`) collects qualification fields in-app and opens a pre-filled Google Calendar URL in a new tab without storing OAuth or Calendar API credentials in the SPA.

---

### Comprehension Findings

1. **Severity**: Major
   **Affected Scope**: Critical User Journeys (`CUJ 1`, line 53), Technical Plan (`Homepage & Route Topology`, line 88; `Active Component & Section Map`, line 106), and Detailed Implementation Plan (`Phase 1`, line 143) — *"Ghost Revenue 4% vs. 19%"*
   **Discrepancy Description & Rationale**: The document references "Ghost Revenue (4% vs. 19%)" / "Ghost Revenue Slider" four times as the single scenario in `ProblemSolution.tsx` and `HorrorStoryBeforeAfter.tsx`, but never defines what "Ghost Revenue" means or what the 4% and 19% figures represent.

2. **Severity**: Major
   **Affected Scope**: Detailed Implementation Plan (`Phase 3: Pre-Launch Verification`, line 156) — *"outside the sandbox"*
   **Discrepancy Description & Rationale**: Throughout the document (lines 27, 57, 90, 108, 144), "Sandbox" / `#sandbox` refers to KaoinAI's synthetic `InteractiveDemo.tsx` section. In Phase 3 item 3, "Start `npm run preview` outside the sandbox" abruptly uses "the sandbox" to refer to an unstated execution/environment restriction.

3. **Severity**: Major
   **Affected Scope**: Detailed Implementation Plan (`Phase 3: Pre-Launch Verification`, line 158) — *`desktop-dashboard/verify-live.mjs`*
   **Discrepancy Description & Rationale**: Phase 3 item 5 instructs running `node desktop-dashboard/verify-live.mjs`, a project-specific script in `desktop-dashboard/` that is never introduced, defined, or linked anywhere else in the document.

4. **Severity**: Nit
   **Affected Scope**: Goals (line 25), Technical Plan (lines 87, 105), and Detailed Implementation Plan (`Phase 1`, line 142) — *"Option A"*
   **Discrepancy Description & Rationale**: Repeatedly labels hero copy as "Plain-English Option A" / "Option A H1/subhead" without explaining what "Option A" refers to.

5. **Severity**: Nit
   **Affected Scope**: Alternatives Considered (`Alternative 2`, line 127) — *`AstLineageViewer.tsx`*
   **Discrepancy Description & Rationale**: `AstLineageViewer.tsx` is cited as containing deterministic client-side fixtures alongside `InteractiveDemo.tsx`, but is omitted from the `Active Component & Section Map` (lines 99–113) and Phases 1–2.

6. **Severity**: Nit
   **Affected Scope**: Key Design Decisions (line 44), CUJ 3 (line 64), Component Map (lines 103, 113), Phase 2 (line 151) — *`trackEvent` / `EventPayloads`, eager `/contact` import, and modal truncation fixes*
   **Discrepancy Description & Rationale**: `trackEvent('book_calendar_slot', ...)` does not state the analytics destination; "Eager `/contact` import" does not state why `/contact` is eager; "modal label/day-number truncation fixes" references an unexplained prior bug.
