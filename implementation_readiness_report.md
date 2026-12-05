# Stage 9: Implementation Readiness Review — `design_draft.md` (Lines 136–158)

Compiled from `egm-implementation-readiness`, `egm-codebase-details` (PASS: 0 Blockers, 0 Majors, 1 Nit), and `egm-style` (DetailedRange).

---

## Implementation Readiness (`egm-implementation-readiness`)

1. **[Blocker] Phase 1 & Phase 2 Are Post-Hoc Summaries, Not Actionable Implementation Steps** (Lines 138–151)
   - Lines 138–151 summarize already-applied work rather than specifying exact props, schemas, copy, state transitions, or explicitly labeling them as a **Completed Implementation Summary**.
2. **[Major] Incomplete Target Scope (Missing Created/Deleted/Asset Files)** (Lines 140–151)
   - Omits whether `AnnouncementBar` was deleted or unmounted, static asset `/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf`, and `src/lib/calendar.ts`.
3. **[Major] Unspecified Verification Thresholds, Edge Cases, and CLI Syntax in Phase 3** (Lines 156–158)
   - Lacks mobile viewport dimensions (`375x812`), edge-case assertions, Formspree spam-avoidance strategy, numeric Lighthouse/CWV thresholds, WCAG 2.2 AA scan tool/command, and CLI syntax for `verify-live.mjs`.
4. **[Nit] Inconsistent URL Encoding in `/contact?topic=` Step** (Line 156 uses `$0...` vs. Line 45 `%240...`).

---

## Codebase Details Verification (`egm-codebase-details`) — PASS

All referenced file paths, symbol names, npm scripts, routes/anchors, and described implementations in lines 136–158 match the actual repository.
1. **[Nit] Precision Nit on `CTA.tsx` (Line 150)**: `CTA.tsx` also includes a 2-option deployment mode toggle (`On-Premises / Private VPC` vs `Managed Cloud`), and the `2 working days` response commitment appears in the post-submission confirmation view (line 100).

---

## Style Review — DetailedRange (`egm-style`)

1. **[Major] Unquantified Verification Thresholds** (Line 157) — Lacks numeric pass/fail thresholds for Lighthouse / CWV / WCAG 2.2 AA.
2. **[Major] Changelog Shorthand (`"updated"`, `"fix"`, `"fixes"`)** (Lines 144, 151).
3. **[Nit] Subjective `"prominent"`** (Line 144).
4. **[Nit] Colloquial `"wired"`** (Line 150) — Use `"linked"`.
5. **[Nit] Inconsistent URL Encoding (`$0` vs `%240`)** (Line 156 vs. Line 45).
