# Goldfish Review Report: Enterprise Navigation Taxonomy Redesign

**Target File:** `I:\kaoinai-website\concepts_brief.md` (Lines 1–58)  
**Context:** `src/sections/Navigation.tsx`, `src/App.tsx`  
**Review Status:** 4 Reviewers Completed, 0 Failed  
**Findings Summary:** 2 Blockers, 4 Major, 2 Nits (Total: 8 Findings)

---

## Findings & Elephant Resolution Table

| ID | Reviewer Lens | Severity | Issue Summary | Resolution | Disposition |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **F-01** | `egm-design` | 🔴 Blocker | Missing WCAG 2.1 AA keyboard navigation lifecycle (`Escape`, `ArrowDown`, `Tab` blur). | Define full keyboard interaction spec in brief. | **PROPOSE FIX** |
| **F-02** | `egm-design`, `egm-codebase-details` | 🔴 Blocker | Viewport collision at 1024px–1180px (`lg` breakpoint) with 4 pillars + dual CTAs + logo. | Truncate label to "Governance" on `< xl`; render icon-only WhatsApp pill on `lg`. | **PROPOSE FIX** |
| **F-03** | `egm-structural`, `egm-implementation-readiness` | 🟡 Major | Undefined `NAVIGATION_TAXONOMY` TypeScript interface and missing DOM anchor mappings. | Add typed interfaces (`NavItem`, `NavPillar`) and anchor bindings (`#roi-calculator`, `#integrations`). | **PROPOSE FIX** |
| **F-04** | `egm-implementation-readiness` | 🟡 Major | Dual scroll ownership collision between `Navigation.tsx` and `<ScrollToHash />` in `App.tsx`. | Single ownership: in-page uses `scrollToAnchor`; cross-page delegates to `<ScrollToHash />`. | **PROPOSE FIX** |
| **F-05** | `egm-codebase-details`, `egm-implementation-readiness` | 🟡 Major | Missing parent pillar active state resolution for grouped anchors and standalone routes. | Add active state formula checking `items.some(...)` against path or `activeSection`. | **PROPOSE FIX** |
| **F-06** | `egm-structural` | 🟡 Major | Missing quantitative KPIs and automated test acceptance criteria per feature spec standard. | Add quantified criteria: CLS = 0.00, Lighthouse Accessibility ≥ 98, zero duplicate hrefs. | **PROPOSE FIX** |
| **F-07** | `egm-codebase-details` | 🟢 Nit | Inaccurate duplicate count (asserted 3x on desktop; actual is 2x desktop, 2x mobile). | Correct factual count in analysis text. | **PROPOSE FIX** |
| **F-08** | `egm-design`, `egm-codebase-details` | 🟢 Nit | Ambiguity regarding standalone `/contact` link vs. inclusion in `Resources` pillar. | Explicitly retire standalone `/contact` link from desktop top bar. | **PROPOSE FIX** |
