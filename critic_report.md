# Critic Review Report: Tier-1 Enterprise Infrastructure Website Overhaul

**Target:** `docs/designs/tier-1-enterprise-infrastructure-overhaul.md` (`Lines 1-179`)  
**Standard Applied:** `feature-spec-standard`  
**Mode:** `REVIEW`  

## Reviewer Status

| Reviewer | Lens | Status |
| :--- | :--- | :--- |
| `egm-design` | UI/UX, Design Systems, Information Density & Ergonomics | completed |
| `egm-structural` | Specification Structure, Edge Cases, Verification & Invariants | completed |
| `egm-style` | Institutional Tone, Syntax Normalization & Naming Precision | completed |

---

## Prioritized Findings (Blockers -> Major -> Nits)

### 1. Unresolved Google Calendar Integration Mechanism vs Zero-Backend Invariant - Severity: Blocker
* **Reviewer Lens:** `egm-structural`
* **Affected Scope:** `Lines 144-153` (Section 5: Conversion Funnel & Google Calendar Integration) & `Line 34` (Non-Goal 3)
* **Discrepancy Description:** Section 5 states that `CalendarBookingModal.tsx` provides a "direct 1-on-1 consultation slot picker connected to Google Calendar appointment scheduling" that captures user inputs and confirms appointments. However, Non-Goal 3 explicitly prohibits user authentication, session state, or cloud SaaS backend infrastructure, and the repository enforces a client-only static deployment model. The spec fails to explain how live Google Calendar slots can be fetched or booked without an OAuth client, backend API proxy, or serverless function.
* **Rationale & Recommendation:** Eliminate ambiguity by detailing the exact integration mechanism:
  1. If utilizing Google Calendar's native Appointment Scheduling embed, specify an accessible `iframe` container configured with sandbox attributes, responsive height constraints, and direct Google booking routing.
  2. If using a pre-qualification lead capture form, specify the client-side state machine (capture Work Email + Org Name -> emit `book_calendar_slot` telemetry -> redirect or open Google Calendar scheduling URL in a secured window).

---

### 2. Architectural Contradiction Between Terminal Tab Model and Scenario Taxonomy - Severity: Blocker
* **Reviewer Lens:** `egm-design` & `egm-structural`
* **Affected Scope:** `Lines 80-84` (System Architecture Flowchart) vs `Lines 120-135` (Pipeline Scenario Specifications)
* **Discrepancy Description:** The high-altitude architecture diagram (lines 80-84) models `AstLineageViewer` with exactly two tabs:
  - `Tab 1: AST Query & Zero-Egress Graph`
  - `Tab 2: MAS TRM / PDPA Statutory Policy`  
  In direct contradiction, Section 3 (lines 120-135) structures the engine around three sequential database dialect scenarios:
  - `Scenario 1: Zero-Egress Semantic Schema Ingestion (PostgreSQL)`
  - `Scenario 2: Automated Table-Bound DPIA & MAS TRM Policy (Snowflake)`
  - `Scenario 3: Hallucination-Proof Living Knowledgebase (BigQuery Text-to-SQL)`  
  It is structurally undefined where Scenario 3 resides in the 2-tab layout, and whether the tabs switch scenarios or switch pipeline inspection stages.
* **Rationale & Recommendation:** Reconcile the UI interaction model. Standardize on a primary 3-scenario selector (PostgreSQL / Snowflake / BigQuery) where each scenario executes through the 4-stage pipeline (`SQL Ingestion → AST Tokens → Lineage Graph → Policy Gate`), or update the flowchart to accurately depict scenario switching versus stage view tabs.

---

### 3. Missing Failure Modes, Offline Fallbacks, and Telemetry Contract - Severity: Major
* **Reviewer Lens:** `egm-structural`
* **Affected Scope:** `Lines 55-59` (CUJ 3) & `Lines 144-153` (Section 5)
* **Discrepancy Description:** Under `feature-spec-standard`, interactive and external third-party integrations must define failure behaviors and error states. Section 5 and CUJ 3 describe only the happy path. There is no specification for when:
  - Ad-blockers or corporate firewalls block Google Calendar iframe/scripts.
  - The booking submission network request times out.
  - Required enterprise qualification inputs fail validation.
  Furthermore, line 151 mentions `trackEvent('book_calendar_slot', ...)`, but the payload schema is omitted.
* **Rationale & Recommendation:** Add an "Edge Cases & Fallbacks" subsection to Section 5 specifying:
  - Inline input validation states for corporate email (`zod` schema matching business domains).
  - Explicit fallback UI when external scripts or iframes fail to load (e.g. rendering a direct mailto action to `support@kaoinai.com` and Singapore DPO `tk.ng@kaoinai.com`).
  - Strict payload typing for `book_calendar_slot` in `src/lib/analytics.ts`.

---

### 4. Mobile Viewport Degradation for Hero Bento & AST Pipeline - Severity: Major
* **Reviewer Lens:** `egm-design`
* **Affected Scope:** `Line 23` (Goal 1), `Lines 79-84`, and `Lines 107-135` (Section 3)
* **Discrepancy Description:** The hero section specifies an asymmetric 12-column layout with value copy on columns 1-6 and `AstLineageViewer` on columns 7-12. On mobile viewports (<768px), Bento cards collapse to `col-span-12`. A full 4-stage pipeline with DDL code blocks, AST JSON trees, and policy audit badges will cause excessive vertical scrolling (>1200px fold height) and horizontal code clipping on narrow screens (375px).
* **Rationale & Recommendation:** Explicitly specify the mobile responsive adaptation for `AstLineageViewer`:
  - On viewports < `md` (768px), collapse the 4-stage pipeline into a horizontal swipeable step-indicator or an accordion where only the active pipeline stage is expanded.
  - Enforce `overflow-x-auto` with styled scrollbars on monospace terminal code canvases.

---

### 5. Design Token Discrepancies Between Goals and Component Specifications - Severity: Major
* **Reviewer Lens:** `egm-design`
* **Affected Scope:** `Line 23` (Goal 1) vs `Lines 95-96` (Component Taxonomy)
* **Discrepancy Description:** Goal 1 specifies matte surfaces using `bg-zinc-900/40`, `bg-slate-50`, and borders `border-border/60`. However, the component taxonomy (line 96) specifies `border-slate-200/80 dark:border-zinc-800/80` and `bg-white/80 dark:bg-zinc-900/60`. This mixes hardcoded Tailwind palette classes (`slate-50`, `white/80`, `zinc-900/60`) with semantic CSS variable tokens (`border-border/60`), risking broken contrast and theme maintenance friction.
* **Rationale & Recommendation:** Unify design tokens in the specification to use semantic CSS variable classes (e.g. `bg-card`, `bg-background`, `border-border/60`, `text-foreground`, `text-muted-foreground`), ensuring automatic consistency across dark and light modes.

---

### 6. Premature Closure of Architecture Questions in Open Questions Section - Severity: Major
* **Reviewer Lens:** `egm-structural`
* **Affected Scope:** `Lines 36-41` (Open Questions)
* **Discrepancy Description:** Questions 1 and 2 in "Open Questions" are already marked as resolved ("Resolution: Default to system preference...", "Resolution: Render inside an accessible Radix Dialog..."). Under standard specification guidelines, items in Open Questions must represent genuine pending engineering or product ambiguities. Marking decisions as questions confuses readers regarding whether the architecture is finalized.
* **Rationale & Recommendation:** Move Questions 1 and 2 into a dedicated "Key Architectural Decisions" subsection, and reserve "Open Questions" for actual open risks (e.g., Google Calendar widget authentication vs iframe policies) or state "None (Architecture finalized)".

---

### 7. Unparsed LaTeX Syntax in Markdown Content - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** `Lines 48`, `124`, `129`
* **Discrepancy Description:** The specification contains LaTeX inline math notation `$\to$` (e.g. `DDL $\to$ AST Syntax Tokens`) and `$\leftrightarrow$` (line 129). Standard Markdown renderers (GitHub, Vite, Radix docs) do not parse LaTeX single dollars by default, rendering raw unparsed strings `$\to$` and `$\leftrightarrow$` in documentation portals.
* **Rationale & Recommendation:** Replace LaTeX math delimiters with native UTF-8 Unicode arrow glyphs (`→` and `↔`).

---

### 8. Inconsistent Section & Component Nomenclature - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** `Line 52`, `Line 75`, `Line 93-101`
* **Discrepancy Description:** The compliance grid section is inconsistently named across the spec: `Regulatory Bento Grid` (Line 52), `RegulatoryBento["MAS TRM & PDPA Statutory Grid"]` (Line 75), and `SecurityTrust.tsx` (Line 228).
* **Rationale & Recommendation:** Adopt consistent naming throughout: refer to the section structurally as `Regulatory Bento Grid` and map it explicitly to its component filename (`src/sections/SecurityTrust.tsx`).

---

### 9. Omission of Measurable WCAG Contrast Target in Theme Switching Goal - Severity: Nit
* **Reviewer Lens:** `egm-design` & `egm-style`
* **Affected Scope:** `Line 24` (Goal 2)
* **Discrepancy Description:** Goal 2 calls for "high-contrast dark/light theme switching" without stating an empirical contrast threshold or accessibility benchmark.
* **Rationale & Recommendation:** Update Goal 2 to state: "Implement persistent dark/light theme toggle maintaining WCAG 2.1 AA compliance (minimum 4.5:1 contrast ratio for all tabular data and body copy)."

---

## Summary Breakdown
- **🔴 Blocker:** 2 issues (Calendar integration vs zero-backend invariant; Terminal tab model vs 3-scenario taxonomy conflict)
- **🟡 Major:** 4 issues (Error states/telemetry; mobile viewport responsiveness; token divergence; resolved questions format)
- **🟢 Nit:** 3 issues (LaTeX math formatting; component nomenclature; WCAG AA contrast threshold)

The report is compiled and ready for review remediation.
