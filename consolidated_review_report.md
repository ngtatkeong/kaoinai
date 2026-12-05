# Consolidated Review Report — `design_draft.md`

**Target Document**: [design_draft.md](file:///C:/Users/User/.gemini/antigravity/worktrees/kaoinai-website/rebuild_kaoinai_website/design_draft.md) (Lines 1–158; High-Level Architecture: 1–135, Implementation Plan: 136–158)  
**Review Stages Executed**: Initial Zoom Out, Comprehension, Design Critique, Structural Review, Style Review, Intermediate Zoom Out, Implementation Readiness, Codebase Details  
**Overall Verdict**: **Blocked — Revisions Required (3 Blockers, 5 Majors, 7 Nits).**  
Codebase alignment and structural checks passed with only minor nits. However, readiness is gated on three blockers: clarifying the retrospective vs. actionable scope of Phases 1–2, fixing live lead/NDA form error handling, and removing raw Personal Data Protection Act (PDPA) PII from analytics payloads. A dedicated remediation phase is required for the live code and hosting fixes before Phase 3 verification.

---

## Consolidated Action Items by Priority

### 🔴 Blockers (3)

1. **Clarify Retrospective vs. Actionable Scope in the Implementation Plan (`design_draft.md` Lines 138–151)**
   - **Sources**: Implementation Readiness (#1).
   - **Issue**: Phases 1 and 2 summarize already-implemented work in changelog style without full component props, data schemas, or state transitions, while Majors #4–#6 require code/config edits in those same Phase 1–2 files—leaving those fixes with no execution phase.
   - **Action**: Explicitly label Phases 1–2 as a **Completed Implementation Summary** (pointing to the verified source files) or expand them into complete implementation specifications with defined props, schemas, and state transitions. Add a dedicated remediation phase before Phase 3 verification covering Items #2–#6.

2. **Fix Lead Capture & NDA Form Integrity (`src/sections/CTA.tsx`, `src/pages/SecurityOverview.tsx`, Formspree)**
   - **Sources**: Design Critique (#1), Intermediate Zoom Out (#1).
   - **Issue**: `src/sections/CTA.tsx` sets `submitted = true` and shows `generatedRef` even when Formspree `fetch` fails; `src/pages/SecurityOverview.tsx` (`handleRequestSubmit`) only calls `trackEvent` with no Formspree/email submission; Formspree lacks server-side anti-spam controls (a client honeypot is trivially bypassed, risking quota exhaustion), `mailto:` fails for webmail users and is unencrypted for NDA requests, and `/dpa` disclosure assumes the chosen Formspree tier includes a signed DPA.
   - **Action**: Surface an explicit error/fallback state on Formspree failure (instead of showing an unverified client-generated confirmation ID), send `generatedRef` in the Formspree payload on success, wire `src/pages/SecurityOverview.tsx` to Formspree + fallback, add server-side spam protection (e.g., Turnstile or a rate-limited proxy), and verify Formspree DPA/PDPA cross-border coverage before disclosing it in `/privacy` and `/dpa`.

3. **Strip PII from Analytics Payloads, Restore PDPA Consent Gating & Document Telemetry Sink (`src/lib/analytics.ts`)**
   - **Sources**: Design Critique (#4), Intermediate Zoom Out (#2).
   - **Issue**: `EventPayloads` forwards raw `email`, `name`, and `organization` to `gtag`/`posthog`/`plausible` without specifying the active sink or PDPA consent model; retaining `reference_id` in third-party analytics also creates a cross-system join key to Formspree PII.
   - **Action**: Remove raw PII fields and `reference_id` from third-party `trackEvent` payloads (retaining only non-joinable metadata like `source` and `deployment_mode`), document the active analytics sink(s), and add PDPA consent gating (or cookieless/first-party-only configuration).

---

### 🟡 Majors (5)

4. **Resolve Google Calendar Template URL Limitations (`src/components/CalendarBookingModal.tsx`, `src/lib/calendar.ts`)**
   - **Sources**: Design Critique (#2).
   - **Issue**: `generateGoogleCalendarUrl` drafts an event in the visitor's Google Calendar with no availability check, Outlook/Microsoft 365 support, or persistence of qualification fields (`Full Name`, `Work Email`, `Company`, `Database Engines`), and omits timezone normalization details. Async `window.open()` after `fetch()` also triggers popup blockers, while unawaited `fetch()` risks dropping the request on navigation.
   - **Action**: Persist qualification fields on submit using `fetch(..., { keepalive: true })` (or synchronous submit before showing the confirmation link), specify `ctz=Asia/Singapore` / UTC formatting in `src/lib/calendar.ts`, and add a client-side `.ics` download fallback for Outlook/Microsoft 365 users.

5. **Document Static Host SPA Rewrites & Client-Side SEO Trade-offs (`src/App.tsx`, `RouteSeo`)**
   - **Sources**: Design Critique (#3), Intermediate Zoom Out (#5).
   - **Issue**: Direct visits/refreshes to `/security`, `/audit`, `/blog`, `/contact` require host-level rewrites, and a naive wildcard `/* -> /index.html` rewrite causes soft-404s (returning HTTP `200 OK` for invalid routes and missing `/downloads/*` assets). Client-side `RouteSeo` and `FAQPage` JSON-LD are also invisible to non-JS social unfurlers.
   - **Action**: Pin the hosting platform, specify filesystem-first routing (`try_files $uri /index.html` excluding `/downloads/*`), and record the client-side SEO/unfurl trade-off in `Risks & Mitigations` and `Alternatives Considered`.

6. **Eliminate Overly Granular Implementation Details & Retrospective Changelog Phrasing**
   - **Sources**: Initial Zoom Out (#1), Style Review (#3), Intermediate Zoom Out (#3).
   - **Issue**: High-level sections (`design_draft.md` Lines 1–135) embed exact copy word counts (`10-word`, `23-word`), literal URL-encoded query strings, raw Formspree URLs, and changelog phrasing (`fixed`, `updated`, `fixes`) instead of abstract contracts.
   - **Action**: Scope removal of literal query strings, word counts, raw URLs, and changelog phrasing to High-Level Architecture (`Lines 1–135`), describing component boundaries and current runtime behavior instead.

7. **Resolve Comprehension Gaps (`Ghost Revenue`, `"outside the sandbox"`, `verify-live.mjs`)**
   - **Sources**: Comprehension (#1, #2, #3), Intermediate Zoom Out (#4).
   - **Issue**: `"Ghost Revenue (4% vs. 19%)"` is used without explaining the underlying business scenario; `"outside the sandbox"` (execution environment) collides with `#sandbox` (`src/sections/InteractiveDemo.tsx`); and `desktop-dashboard/verify-live.mjs` is referenced without introduction.
   - **Action**: Define `"Ghost Revenue (4% vs. 19%)"` in one sentence (Marketing vs. Finance reporting conflicting churn from the same PostgreSQL database due to undocumented columns), disambiguate the execution environment from `#sandbox`, and briefly introduce `desktop-dashboard/verify-live.mjs`.

8. **Complete Remaining Target Scope & Phase 3 Verification Thresholds**
   - **Sources**: Implementation Readiness (#2, #3), Style Review (#1).
   - **Issue**: The Implementation Plan omits `Created`/`Modified`/`Deleted` categorization for remaining actionable work (including `/privacy`, `/dpa`, host rewrite config, `public/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf`, and `src/lib/calendar.ts`) and lacks numeric pass/fail thresholds for Phase 3 checks.
   - **Action**: Add a `Created` / `Modified` / `Deleted` scope table for remaining actionable work, and define exact mobile viewport (`375x812`), Lighthouse/CWV thresholds (LCP ≤ 2.5s, CLS ≤ 0.1), WCAG 2.2 AA scan tool/0-violation criterion, and CLI syntax for `desktop-dashboard/verify-live.mjs`.

---

### 🟢 Nits (7)

9. **Reorder `## Risks & Mitigations` After `## Technical Plan` & Standardize Metadata Colons (`design_draft.md` Lines 3–5, 68–113)**
   - **Sources**: Structural Review (#1, #2), Intermediate Zoom Out (#8).
   - **Action**: Move `## Risks & Mitigations` after `## Technical Plan (Architecture)` and align colon placement in metadata bullets.

10. **Complete Component & Route Inventory (`src/components/WhatsAppButton.tsx`, `src/components/terminal/AstLineageViewer.tsx`, alias routes)**
    - **Sources**: Initial Zoom Out (#2), Comprehension (#5), Intermediate Zoom Out (#6).
    - **Action**: Add `src/components/WhatsAppButton.tsx`, `src/components/terminal/AstLineageViewer.tsx`, and alias routes (`/about`, `/pdpa-agreement`, `/audit.html`) to the Component & Section Map (`design_draft.md` Lines 81–113).

11. **Remove Speculative FOUC Script & Clarify Overlapping Contact Paths (`design_draft.md` Lines 44–45, 71)**
    - **Sources**: Initial Zoom Out (#3, #4), Intermediate Zoom Out (#7).
    - **Action**: Remove the speculative `"optionally add a blocking pre-paint script"` clause unless Phase 3 confirms dark-mode FOUC, and note how shared form-handling logic covers the overlapping contact paths.

12. **Remove Unexplained `"Option A"` Shorthand & Analytics/Eager-Import Context Gaps (`design_draft.md` Lines 25, 44, 103, 151)**
    - **Sources**: Comprehension (#4, #6), Intermediate Zoom Out (#6).
    - **Action**: Replace `"Option A"` with `"Plain-English Hero"` and briefly state why `/contact` is eagerly imported (prevents blank fallback on direct navigation).

13. **Expand `Alternatives Considered` & Add Bundle-Size Ceiling (`design_draft.md` Lines 29, 117–133)**
    - **Sources**: Design Critique (#5, #6).
    - **Action**: Document why Google Calendar URLs and pure SPA were chosen over dedicated scheduling embeds and SSG/prerendering, and set a target JS bundle ceiling.

14. **Replace Subjective/Imprecise Phrasing (`honest`, `gracefully`, `clean`, `focused`, `prominent`, `wired`, `immediately scannable`)**
    - **Sources**: Style Review (#1, #2, #4–#10), Intermediate Zoom Out (#8).
    - **Action**: Replace subjective terms with objective descriptors (`explicit`, `linked`, `above-the-fold`, `zero-error`) across `design_draft.md`.

15. **Standardize `/contact?topic=` URL Encoding (`%240` vs `$0`) & `CTA.tsx` Mode-Toggle Precision (`design_draft.md` Lines 45, 150, 156)**
    - **Sources**: Implementation Readiness (#4), Codebase Details (#1), Style Review (#5).
    - **Action**: Standardize `%240` URL encoding in the Implementation Plan and verification steps (while keeping literal query strings out of High-Level Architecture per Item #6), and note that `src/sections/CTA.tsx` includes a 2-option deployment mode toggle with the 2-working-day commitment in the post-submit view.
