# Stage 8: Intermediate Zoom Out Review — `design_draft.md` (Lines 1–158)

**Overall Assessment:** Conditional Pass (0 Blockers, 5 Majors, 3 Nits).
The core architecture remains minimal and YAGNI-aligned (static Vite SPA, deterministic client-side fixtures instead of WebAssembly SQL, zero-OAuth Google Calendar URL, 9-section homepage). However, `design_draft.md` has not yet integrated the Stage 5–7 findings, and codebase verification reveals concrete architectural mismatches in lead capture and analytics PII handling that must be resolved without over-engineering.

---

### Findings

1. **Severity:** Major
   **Affected Scope:** `Key Design Decisions` (L45), `Risks & Mitigations` (L73), `Technical Plan` (L109, L112) — *Lead Capture & NDA Form Integrity*
   **Simplicity & Alignment Rationale:**
   - `src/sections/CTA.tsx` catches Formspree `fetch` failures and still sets `submitted = true` while displaying `generatedRef`, falsely confirming persistence on network/endpoint failure.
   - `src/pages/SecurityOverview.tsx` (`handleRequestSubmit`) has no Formspree or backend POST—it only calls `trackEvent('submit_lead', ...)` and sets `submitted = true`, silently dropping NDA requests when analytics scripts are absent.
   - **Minimalist Mitigation:** Reuse the existing Formspree + `mailto:` fallback pattern for `SecurityOverview.tsx`, surface an explicit error/fallback state when a Formspree POST fails (instead of faking success with a reference ID), and note Formspree as a subprocessor in `/privacy` and `/dpa`.

2. **Severity:** Major
   **Affected Scope:** `Key Design Decisions` (L44), `CUJ 3` (L64), `Technical Plan` (L113) — *Telemetry Sink & PII in Analytics Payloads*
   **Simplicity & Alignment Rationale:** `src/lib/analytics.ts` (`EventPayloads`) currently accepts raw PII (`email`, `name`, `organization`) on `submit_lead`, `submit_contact`, `download_lead_magnet`, and `book_calendar_slot` and forwards it to `window.gtag`, `window.posthog`, and `window.plausible`. Document the active analytics sink(s) and strip PII from `trackEvent` payloads (keeping only non-PII metadata such as `source`, `reference_id`, and `deployment_mode`).

3. **Severity:** Major
   **Affected Scope:** `Goals` (L25–28), `Key Design Decisions` (L44–45), `Risks & Mitigations` (L73), `Detailed Implementation Plan` (L136–152) — *Unresolved Altitude Drops (Weeds) & Changelog Drift*
   **Simplicity & Alignment Rationale:** High-level sections still embed exact copy word counts (`10-word`, `23-word`), literal URL-encoded query strings, a raw Formspree URL, and retrospective bugfix notes (`#sandbox anchor fix`, `topic preselection fixed`, `modal label/day-number truncation fixes`). Replace these with component boundaries, data contracts, and current runtime behavior.

4. **Severity:** Major
   **Affected Scope:** `CUJ 1` (L53), `Technical Plan` (L88, L106), `Detailed Implementation Plan` (`Phase 1`, L143; `Phase 3`, L156, L158) — *Unresolved Comprehension Gaps*
   **Simplicity & Alignment Rationale:** `"Ghost Revenue (4% vs. 19%)"` lacks a 1-sentence domain definition; `"outside the sandbox"` (L156) collides with `#sandbox` (`InteractiveDemo.tsx`); and `desktop-dashboard/verify-live.mjs` (L158) is referenced without being introduced.

5. **Severity:** Major
   **Affected Scope:** `Overview` (L11), `Non-Goals` (L36), `Technical Plan` (L85, L103), `Alternatives Considered` (L117–133) — *Static SPA Hosting Rewrite & SEO Tradeoff*
   **Simplicity & Alignment Rationale:** Document the static-host fallback rewrite (`/* -> /index.html`) for direct sub-route visits and note the client-side SEO / social-unfurling trade-off in `Risks & Mitigations` and `Alternatives Considered`.

6. **Severity:** Nit
   **Affected Scope:** `Technical Plan` (L81–113), `Alternatives Considered` (L127) — *Incomplete Component & Route Inventory*
   **Simplicity & Alignment Rationale:** Add `WhatsAppButton.tsx` and alias routes (`/audit.html`, `/pdpa-agreement`, `/about`), reconcile `AstLineageViewer.tsx` (cited in Alternative 2 without appearing in the Component Map), and remove unexplained `"Option A"` shorthand.

7. **Severity:** Nit
   **Affected Scope:** `Risks & Mitigations` — Risk 2 (L71) — *Speculative FOUC Workaround*
   **Simplicity & Alignment Rationale:** Remove `"optionally add a blocking pre-paint script in index.html if dark-mode FOUC is observed"` unless Phase 3 browser checks confirm an actual FOUC defect.

8. **Severity:** Nit
   **Affected Scope:** `Risks & Mitigations` (L68–73) & `Technical Plan` (L77–113); Style phrasing — *Document Structure & Spec Precision*
   **Simplicity & Alignment Rationale:** Move `Risks & Mitigations` after `Technical Plan` and replace subjective/imprecise phrasing (`honest`, `gracefully`, `clean`, `focused`, `immediately scannable`, `average IT reader`) with concrete, testable statements.
