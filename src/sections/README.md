# Page Sections (`src/sections`)

## Overview
Modular landing page sections, feature showcases, calculators, comparison matrices, and navigation headers/footers powering the KaoinAI marketing interface.

## Interface
- `Hero.tsx`: `Hero` - Institutional 12-column Bento-Grid hero fold featuring dual value proposition for Data Architects and Enterprise CISOs, quantitative benchmark disclaimers, dual CTAs ("Schedule Architecture Consultation" modal & "Inspect AST Lineage Spec"), and embedded `AstLineageViewer`.
- `Navigation.tsx`:
  - `NAVIGATION_TAXONOMY`: Structured hierarchical navigation menu schema.
  - `Navigation`: Responsive site header featuring `ThemeToggle` (dark/light), direct Google Calendar booking modal triggers, sticky blurring, mobile drawer, and quick WhatsApp contact.
- `CaseStudies.tsx`: `CaseStudies` - Enterprise deployment testimonials and quantitative case studies annotated with mutual Non-Disclosure Agreement (NDA) confidentiality disclaimers.
- `SecurityTrust.tsx`: `SecurityTrust` - High-density statutory compliance matrix detailing Monetary Authority of Singapore (MAS) TRM Guidelines Sections 11 & 12, Singapore Personal Data Protection Act (PDPA) Sections 4(2) & 24, and table-bound DPIA ledgering.
- `CTA.tsx`: `CTA` - Conversion section providing dual-path direct Google Calendar booking alongside free VPC trial registration and lead magnet checklist downloads.
- `Footer.tsx`: `Footer` - Enterprise compliance footer containing statutory DPO contact details (`tk.ng@kaoinai.com`), legal disclaimers, system status indicators, and adaptive dark/light tokens.
- `RoiCalculator.tsx`: `RoiCalculator` - Dynamic financial model calculating cost savings annotated with empirical testbed specifications (TPC-H benchmarks on PostgreSQL & Snowflake in AWS Singapore VPC).
- `Comparison.tsx`: `Comparison` - Feature-by-feature comparison table evaluating KaoinAI against legacy governance suites and manual audits.
- `FAQ.tsx`: `FAQ` - Accordion-driven frequently asked questions covering compliance, deployment modes, and pricing.
- `Features.tsx`: `Features` - Interactive capabilities grid linked to feature detail modals.
- `HowItWorks.tsx`: `HowItWorks` - 4-step interactive pipeline diagram explaining schema discovery, redaction, and policy enforcement.
- `Integrations.tsx`: `Integrations` - Ecosystem grid detailing supported databases (Snowflake, Databricks, PostgreSQL, BigQuery, etc.).
- `InteractiveDemo.tsx`: `InteractiveDemo` - In-browser live SQL sanitizer sandbox demonstrating synthetic data masking and hallucination guardrails.
- `KnowledgeCenter.tsx`: `KnowledgeCenter` - Preview section for the latest whitepapers, DPA guides, and engineering blogs.
- `MaturityRiskAudit.tsx`: `MaturityRiskAudit` - Embedded assessment quiz evaluating enterprise AI governance risk tier.
- `Pricing.tsx`: `Pricing` - Tiered subscription plans (Starter, Professional, Enterprise Private Cloud).
- `ProblemSolution.tsx`: `ProblemSolution` - Contrast cards showing enterprise compliance failure points vs. KaoinAI safeguards.
- `ProductShowcase.tsx`: `ProductShowcase` - High-fidelity mockup view showcasing policy dashboard and audit reporting UI.

## Invariants
- `Hero.tsx`: MUST NOT execute continuous `requestAnimationFrame` canvas loops; all interactive demonstrations are deterministic and powered by `AstLineageViewer`.
- `CaseStudies.tsx` & `RoiCalculator.tsx`: MUST include explicit mutual NDA confidentiality disclaimers and empirical testbed benchmark parameters.
- `Navigation.tsx` & `CTA.tsx`: MUST support direct Google Calendar booking modal triggers via `CalendarBookingModal` consuming `src/lib/calendar.ts`.
- All interactive triggers MUST dispatch strictly-typed events via `trackEvent` (`@/lib/analytics`).

## Side Effects
- Mutates local React state for interactive accordions, calculators, modal dialogs, and scenario switchers.
- Triggers analytics telemetry on user interactions.

## Verification
- Run: `npm run build`
