# Stage 5: Initial Zoom Out Review — `design_draft.md`

**Overall Assessment:** Pass (No Blockers). The document has sufficient context, directly targets the root problem (homepage bloat, jargon, and ambiguous CTAs), and demonstrates strong YAGNI discipline by rejecting a client-side WebAssembly SQL compiler, backend auth/provisioning, and continuous 3D canvas loops in favor of static fixtures, a 9-section homepage, and existing `/security`, `/audit`, and `/contact` routes.

---

### Findings

1. **Severity:** Major
   **Affected Scope:** `Goals` (lines 25–28), `Key Design Decisions` (lines 44–45), `Risks & Mitigations` (line 73), and `Detailed Implementation Plan` (lines 136–152)
   **Simplicity Rationale:** **Altitude Drops (Weeds) & Post-Hoc Changelog Drift.** High-level architecture sections embed brittle, low-level implementation artifacts—such as exact copy word counts (`10-word`, `23-word`), URL-encoded query parameters (`?topic=%240%20Founding%20Customer%20Cohort%20(First%203%20Only)`), a raw Formspree URL (`https://formspree.io/f/xyegdyyj`), and micro-bugfix notes (`modal label/day-number truncation fixes`, `#sandbox anchor fix`, `/contact?topic=... preselection fix`). Describe component boundaries, data flows, and contracts rather than literal encoded strings, word counts, and completed bugfix logs.

2. **Severity:** Nit
   **Affected Scope:** `Technical Plan (Architecture) — 1. Homepage & Route Topology` and `2. Active Component & Section Map` (lines 81–113)
   **Simplicity Rationale:** **Incomplete Component/Route Inventory vs. `src/App.tsx`.** The topology diagram and component table omit `WhatsAppButton.tsx` and alias routes (`/about`, `/pdpa-agreement`, `/audit.html`).

3. **Severity:** Nit
   **Affected Scope:** `Risks & Mitigations` — Risk 2 (line 71)
   **Simplicity Rationale:** **Speculative Mitigation.** Mentioning *"optionally add a blocking pre-paint script in `index.html` if dark-mode FOUC is observed"* introduces an unverified workaround. Either verify whether FOUC occurs during Phase 3 browser checks or keep the mitigation scoped to `ThemeProvider` (`disableTransitionOnChange`).

4. **Severity:** Nit
   **Affected Scope:** `Key Design Decisions` (lines 44–45) & `Technical Plan` (lines 109, 112–113)
   **Simplicity Rationale:** **Multiple Overlapping Lead/Contact Entry Points.** The site maintains four separate contact/lead paths (`CalendarBookingModal.tsx`, `#pilot` in `CTA.tsx`, `/contact` in `Contact.tsx`, and the 3-field NDA form in `SecurityOverview.tsx`), with both `CTA.tsx` and `Contact.tsx` posting to Formspree.
