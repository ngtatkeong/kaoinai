# Tier-1 Enterprise Infrastructure Website Overhaul

* **Author:** KaoinAI Platform Engineering & Design
* **Status:** Draft
* **Date:** 2026-11-16

---

## Overview

This project overhauls the KaoinAI public web application into a tier-1 enterprise data infrastructure platform modeled after industry leaders (Cloudflare, Datadog, Snowflake, Neon). The overhaul replaces consumer-facing marketing elements (canvas coordinate loops, glowing blur circles, and floating chat prompts) with an institutional, high-density Bento-Grid architecture, dual-audience technical positioning (AI-based Autonomous Data Governance for Data Architects; statutory MAS TRM and PDPA compliance for CIOs and CISOs), a high-contrast dark/light theme toggle, direct Google Calendar consultation booking, and strict institutional NDA disclaimers and empirical footnotes on all quantitative claims.

## The Problem

The current KaoinAI web presence suffers from three critical architectural and positioning deficits:

1. **Amateur Visual Signal & Resource Waste**: The primary hero section relies on `ThreeDDataMesh.tsx` and `AnimatedBackground.tsx` executing continuous `requestAnimationFrame` canvas coordinate calculations. This induces unnecessary GPU load on corporate laptops, triggers layout shifts, and projects an informal "consumer AI wrapper" impression rather than the operational stability expected of enterprise database infrastructure.
2. **Technical Credibility Gap for Enterprise Buyers**: Enterprise evaluation requires immediate validation from both Principal Data Architects (who inspect query safety, AST parsing overhead, and zero-raw-data-egress guarantees) and Information Security Officers / Procurement (who require statutory Singapore MAS TRM Section 11/12 controls and PDPA Article 24 accountability). The current website blends these audiences into generic marketing prose and ungrounded percentage claims without verifiable methodology notes or explicit Non-Disclosure Agreement (NDA) caveat disclaimers.
3. **Fragmented Conversion Funnel**: Primary conversion actions are currently obscured by low-intent floating chat triggers rather than a frictionless, institutional engagement funnel enabling technical buyers to schedule 1-on-1 architecture consultations directly via Google Calendar or download sovereign compliance packs.

## Goals

* **Goal 1: High-Density Bento-Grid Architecture**: Deploy a responsive 12-column Bento-Grid layout using matte surfaces (`bg-zinc-900/40`, `bg-slate-50`), subtle structural borders (`border-border/60`), monospace metadata labels, and tabular numerals.
* **Goal 2: Persistent Dark/Light Theme Switching**: Implement a seamless dark/light theme toggle with client-side persistence, enabling technical engineering inspection in dark mode and executive boardroom presentation in high-contrast light mode.
* **Goal 3: Interactive AI Data Governance Proof**: Build an interactive hero terminal (`AstLineageViewer`) demonstrating 3 deterministic AI Data Governance scenarios: zero-egress semantic schema discovery, automated table-bound DPIA generation under MAS TRM, and hallucination-proof living knowledgebase text-to-SQL validation.
* **Goal 4: Institutional NDA & Benchmark Caveat Policy**: Standardize reusable disclaimer and footnote components across all case studies and quantitative metrics, clearly stating client identity anonymization under mutual NDAs and empirical benchmark testing parameters.
* **Goal 5: Direct Google Calendar Consultation Booking**: Embed a friction-free consultation booking workflow in the primary conversion funnel wired directly to Google Calendar slots and analytics telemetry.
* **Goal 6: Production Performance & Clean Build Invariants**: Retain 100% clean production TypeScript compilation (`tsc -b && vite build`) with sub-second First Contentful Paint and zero runtime canvas loops.

## Non-Goals

* **Non-Goal 1: Runtime WebAssembly SQL Compiler**: The browser client will not compile or execute arbitrary raw SQL queries via an embedded WebAssembly engine; interactive demonstrations will execute deterministic AST token and lineage graphs across canonical schema workloads.
* **Non-Goal 2: Standalone Legal Policy Page Redesigns**: Legal policy routes (`/privacy`, `/terms`, `/dpa`) will inherit global navigation, footer, and theme tokens but will not undergo textual restructuring.
* **Non-Goal 3: Authentication & Cloud SaaS Provisioning**: The marketing application will not implement user sign-in, session state, or live cloud database provisioning.

## Open Questions

* **Question 1**: Should the theme toggle default to system preference, dark mode (infrastructure standard), or light mode?
  - *Resolution:* Default to system preference with explicit toggle persistence stored in localStorage via `next-themes`.
* **Question 2**: Should the Google Calendar booking interface render inside a native modal dialog or navigate to a dedicated booking subview?
  - *Resolution:* Render inside an accessible Radix Dialog modal (`CalendarBookingModal.tsx`) to prevent disruptive page reloads and maintain user context.

## Critical User Journeys (CUJs)

### CUJ 1: Principal Data Architect Technical Validation
* **Given**: A Principal Data Architect visits the KaoinAI homepage evaluating data catalog security.
* **When**: The architect views the hero terminal and clicks the "AI Data Governance & AST" tab, selecting the "Zero-Egress Ingestion" scenario.
* **Then**: The terminal renders the 4-stage pipeline (SQL DDL $\to$ AST Syntax Tokens $\to$ Column Dependency Graph $\to$ Zero-Egress Policy Gate), proving that only schema metadata is cataloged and customer data never leaves their self-hosted boundary.

### CUJ 2: Chief Information Security Officer (CISO) Regulatory Audit
* **Given**: A CISO or compliance officer arrives on the website to verify Singapore MAS TRM and PDPA obligations.
* **When**: The CISO toggles the hero inspector to the "MAS TRM / PDPA Policy" tab and scrolls to the Regulatory Bento Grid.
* **Then**: The interface displays statutory MAS TRM Section 11/12 access control matrices, PDPA Article 24 RoPA mappings, and explicit NDA confidentiality disclaimers on enterprise references.

### CUJ 3: Enterprise Consultation Scheduling
* **Given**: An enterprise buyer decides to initiate a technical proof-of-concept.
* **When**: The buyer clicks "Schedule Architecture Consultation" in the hero or conversion hub.
* **Then**: An integrated Google Calendar scheduling interface presents available consultation slots, captures corporate contact details, emits analytics telemetry, and confirms the appointment.

---

## Technical Plan (Architecture)

### 1. System Architecture & High-Altitude Topology

The redesigned application surface transitions from disconnected marketing widgets into a unified, token-driven Bento-Grid component architecture:

```mermaid
flowchart TD
    AppShell["Application Root (App.tsx)"] --> ThemeRoot["ThemeProvider (next-themes)"]
    ThemeRoot --> Nav["Global Navigation & ThemeToggle"]
    ThemeRoot --> Hero["Hero Bento Section (12 Columns)"]
    ThemeRoot --> Strip["Institutional Trust & Connectors Strip"]
    ThemeRoot --> EngineBento["AST Lineage & Governance Bento"]
    ThemeRoot --> RegulatoryBento["MAS TRM & PDPA Statutory Grid"]
    ThemeRoot --> Conversion["Enterprise Calendar Booking Funnel"]
    ThemeRoot --> Footer["Enterprise Compliance Footer"]

    Hero --> HeroText["Left: Value Thesis & Dual CTA"]
    Hero --> HeroTerminal["Right: AstLineageViewer (Interactive Proof)"]

    HeroTerminal --> TabAST["Tab 1: AST Query & Zero-Egress Graph"]
    HeroTerminal --> TabPolicy["Tab 2: MAS TRM / PDPA Statutory Policy"]

    Conversion --> CalendarModal["Google Calendar 1-on-1 Appointment Modal"]
    CalendarModal --> Telemetry["Analytics Emitter (trackEvent)"]
```

### 2. Component Taxonomy & Directory Boundaries

The overhaul introduces modular, reusable UI primitives adhering to clean separation of concerns:

| Subsystem | New/Modified Component Path | Architectural Scope & Responsibilities |
| :--- | :--- | :--- |
| **Bento System** | `src/components/bento/BentoGrid.tsx` | Responsive 12-column CSS Grid container with consistent gutter tokens (`gap-4 md:gap-6`). |
| **Bento System** | `src/components/bento/BentoCard.tsx` | Structural card container supporting variable column spans (`col-span-12`, `md:col-span-6`, `lg:col-span-4`), matte backgrounds, subtle border tokens, and hover states. |
| **Theme System** | `src/components/ThemeToggle.tsx` | Minimalist dark/light mode toggle with smooth icon transition and localStorage persistence via `next-themes`. |
| **Terminal System** | `src/components/terminal/TerminalWindow.tsx` | MacOS/Unix-style terminal chrome with window control buttons, tabbed header, monospace console, and status badges. |
| **Interactive Engine** | `src/components/terminal/AstLineageViewer.tsx` | Deterministic simulation engine executing the 4-stage AI Data Governance pipeline across 3 scenarios: (1) Zero-Egress DDL Ingestion, (2) MAS TRM Table-Bound DPIA, (3) Hallucination-Proof Text-to-SQL. |
| **Compliance System** | `src/components/compliance/NdaBadge.tsx` | Reusable footnote component rendering confidential disclosure caveats and testbed benchmark methodology notes. |
| **Conversion System** | `src/components/CalendarBookingModal.tsx` | Accessible modal dialog encapsulating 1-on-1 Google Calendar appointment scheduling with contact field validation. |

### 3. Interactive AI Data Governance Pipeline Architecture

Rather than executing an unvetted runtime compiler, `AstLineageViewer` models the deterministic 4-stage data transformation lifecycle:

```mermaid
flowchart LR
    subgraph ClientExecution["Deterministic Client Simulation Engine"]
        SQL["1. Raw SQL Query / DDL Ingestion"] --> AST["2. Lexical & AST Tokenizer"]
        AST --> Lineage["3. Column-Level Lineage Graph"]
        Lineage --> Policy["4. Zero-Egress & MAS TRM Enforcement"]
    end

    Policy --> ResultA["Zero Raw Data Leaves VPC"]
    Policy --> ResultB["MAS TRM Access Rule Logged"]
    Policy --> ResultC["LLM Hallucination Prevented"]
```

#### Detailed Scenario Specifications:
1. **Scenario 1: Zero-Egress Semantic Schema Ingestion (PostgreSQL)**
   - *Input SQL*: `CREATE TABLE customers (id UUID, pan_encrypted BYTEA, full_name TEXT, kyc_status VARCHAR);`
   - *AST Tokens*: `[CREATE_TABLE, Identifier("customers"), ColumnDef("pan_encrypted", BYTEA, SENSITIVE_PII), ColumnDef("full_name", TEXT, PII)]`
   - *Lineage Edge*: `customers.id` $\to$ Primary Key; `customers.pan_encrypted` $\to$ AES-256 GCM Required.
   - *Policy Gate*: `[VERIFIED]: Metadata extracted in 12ms. Customer operational records inspected: 0 bytes. Egress: Denied.`
2. **Scenario 2: Automated Table-Bound DPIA & MAS TRM Policy (Snowflake)**
   - *Input SQL*: `SELECT o.order_id, c.credit_card_hash, o.amount FROM orders o JOIN customers c ON o.cust_id = c.id;`
   - *AST Tokens*: `[SELECT_STMT, Projection("order_id", "credit_card_hash"), Join(Inner, Table("orders"), Table("customers"))]`
   - *Lineage Edge*: `orders.cust_id` $\leftrightarrow$ `customers.id` (Validated Foreign Key).
   - *Policy Gate*: `[MAS TRM SEC 11.2]: Column 'credit_card_hash' requires Tokenization. Singapore PDPA RoPA entry automatically generated.`
3. **Scenario 3: Hallucination-Proof Living Knowledgebase (BigQuery Text-to-SQL)**
   - *Natural Language Prompt*: "Show all active premium subscribers and their latest payment date."
   - *Generated AST Candidate*: `SELECT s.sub_id, p.payment_date FROM subscriptions s JOIN billing p ON s.user_id = p.account_id;`
   - *Validation Gate*: `[AST VERIFIER]: Foreign key 's.user_id' -> 'p.account_id' does not exist in live schema. Automatically reconciled to 's.user_id' -> 'p.user_id'. Hallucination mitigated.`

### 4. Enterprise Compliance, NDA Caveats & Disclaimers

All quantitative metrics and enterprise case studies must enforce strict disclaimer styling:
- **Case Study Disclaimers**: Rendered in 11px muted slate typography at the base of `CaseStudies.tsx`:
  > "*Client identities, proprietary schema names, and specific transaction telemetry have been anonymized or aggregated under mutual Non-Disclosure Agreements (NDAs) to safeguard enterprise confidentiality."
- **Quantitative Benchmark Footnotes**: Every performance claim (e.g., "99.8% semantic accuracy", "85% reduction in manual documentation overhead") carries an explicit reference tag linking to testbed specifications:
  > "*Empirically benchmarked on standard TPC-H and banking database schemas (PostgreSQL 16, Snowflake Enterprise) running in isolated, air-gapped AWS Singapore (ap-southeast-1) VPCs. Individual customer results vary based on schema complexity and network configuration."

### 5. Conversion Funnel & Google Calendar Integration

The primary conversion trigger replaces casual external links with a deterministic Google Calendar scheduling modal:
- **Trigger**: "Schedule Architecture Consultation" (Primary Button in Hero and Sticky Header).
- **Interface**: Embeds an accessible Radix Dialog (`CalendarBookingModal.tsx`) providing:
  - Enterprise qualification inputs (Work Email, Organization Name, Primary Database Engines).
  - Direct 1-on-1 consultation slot picker connected to Google Calendar appointment scheduling.
  - Event dispatch to `src/lib/analytics.ts` (`trackEvent('book_calendar_slot', ...)`).
  - Graceful fallback to `support@kaoinai.com` and statutory Singapore DPO contacts.

---

## Alternatives Considered

### Alternative 1: Retaining Canvas 3D Mesh with Reduced Opacity
* **Pros**: Reuses existing coordinate geometry in `ThreeDDataMesh.tsx`.
* **Cons**: Continuous `requestAnimationFrame` loops cause GPU resource drains on corporate laptops, degrade battery life, and project an informal "consumer AI/crypto wrapper" aesthetic.
* **Reason for Rejection**: Fails enterprise technical credibility standards. Top tier-1 infrastructure sites (Datadog, Snowflake, Cloudflare) prioritize high-density information architecture over non-functional particle animations.

### Alternative 2: Full Client-Side WebAssembly SQL Parser Engine
* **Pros**: Parses arbitrary user-typed SQL statements directly in the browser runtime.
* **Cons**: Adds over 1.5MB to client JavaScript bundles, drastically inflates First Contentful Paint (FCP), and breaks unpredictably on proprietary vendor dialect extensions.
* **Reason for Rejection**: A deterministic tokenized simulator demonstrating 3 canonical production scenarios (PostgreSQL, Snowflake, BigQuery) provides higher reliability, sub-millisecond execution, and zero bundle bloat.

### Alternative 3: Persona-Siloed Subsites ("For Architects" vs. "For CISOs")
* **Pros**: Isolates deep technical AST jargon from high-level regulatory governance messaging.
* **Cons**: Doubles navigation complexity, fractures SEO link authority, and ignores that enterprise evaluations are conducted jointly by technical architects and security officers reviewing the same platform.
* **Reason for Rejection**: An integrated asymmetric 12-column hero fold with in-place tab toggling (`AST Engine` vs. `MAS TRM Policy`) presents both perspectives collaboratively without silo friction.

### Alternative 4: Unqualified Quantitative Claims Without Disclaimers
* **Pros**: Shorter, punchier marketing headlines.
* **Cons**: Enterprise legal and procurement teams immediately discount claims like "85% cost reduction" or unnamed case studies as unsubstantiated marketing hyperbole.
* **Reason for Rejection**: Professional enterprise engineering standards demand explicit testbed parameters and mutual NDA anonymization caveats.

---

## Detailed Implementation Plan

### Target Files to Create/Modify

#### 1. `src/components/bento/BentoGrid.tsx` (Create)
* **Type / Scope**: Layout Primitive Component
* **Proposed Changes**: Implement a responsive 12-column grid layout wrapper (`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 w-full`) with dark/light theme border and background tokens.

#### 2. `src/components/bento/BentoCard.tsx` (Create)
* **Type / Scope**: Layout Card Component
* **Proposed Changes**: Implement a configurable container component supporting `colSpan` (`1-12`), optional monospace section label, subtle border styling (`border border-slate-200/80 dark:border-zinc-800/80`), matte background (`bg-white/80 dark:bg-zinc-900/60 backdrop-blur-sm`), and subtle hover border glow.

#### 3. `src/components/ThemeToggle.tsx` (Create)
* **Type / Scope**: Navigation & Theme Primitive
* **Proposed Changes**: Implement an accessible theme switch component using `next-themes` (`useTheme`) toggling between `'dark'` and `'light'`, rendering animated Lucide `Sun` and `Moon` icons with an accessible `aria-label`.

#### 4. `src/components/terminal/TerminalWindow.tsx` (Create)
* **Type / Scope**: Chrome Shell Component
* **Proposed Changes**: Implement a Unix/macOS terminal window shell with three traffic-light action dots (`bg-red-500/80`, `bg-amber-500/80`, `bg-emerald-500/80`), tabbed header switching, monospace code canvas, and active status telemetry badge.

#### 5. `src/components/terminal/AstLineageViewer.tsx` (Create)
* **Type / Scope**: Interactive Demonstration Engine
* **Proposed Changes**: Implement a deterministic 4-stage pipeline viewer displaying SQL DDL input, AST syntax tokens, column-level lineage graph, and policy enforcement verification for the 3 specified scenarios (PostgreSQL Zero-Egress, Snowflake MAS TRM DPIA, and BigQuery Hallucination Guardrails).

#### 6. `src/components/compliance/NdaBadge.tsx` (Create)
* **Type / Scope**: Institutional Legal Footnote Component
* **Proposed Changes**: Implement reusable disclaimer badges and footnote containers displaying mutual NDA confidentiality notices and empirical testbed benchmark specifications.

#### 7. `src/components/CalendarBookingModal.tsx` (Create)
* **Type / Scope**: Enterprise Conversion Dialog
* **Proposed Changes**: Implement an accessible Radix Dialog modal (`Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`) encapsulating Google Calendar 1-on-1 consultation scheduling with contact qualification fields and `trackEvent` integration.

#### 8. `src/sections/Hero.tsx` (Modify)
* **Type / Scope**: Landing Page Section
* **Proposed Changes**: Replace continuous canvas math (`ThreeDDataMesh`, `AnimatedBackground`) with the 12-column Bento Hero fold. Wire Left Column (Cols 1-6) with the value thesis, benchmark footnote, and dual CTA ("Schedule Architecture Consultation" and "Inspect AST Lineage Spec"). Wire Right Column (Cols 7-12) to mount `AstLineageViewer`.

#### 9. `src/sections/Navigation.tsx` (Modify)
* **Type / Scope**: Global Navigation Bar
* **Proposed Changes**: Integrate `ThemeToggle` into desktop and mobile menus; update navigation links to target Architecture, AST Lineage Engine, and MAS TRM; wire primary action button to trigger `CalendarBookingModal`.

#### 10. `src/sections/CaseStudies.tsx` (Modify)
* **Type / Scope**: Customer Evidence Section
* **Proposed Changes**: Annotate all enterprise case studies (finTech, global logistics, retail) with `NdaBadge` mutual non-disclosure agreement notices.

#### 11. `src/sections/RoiCalculator.tsx` (Modify)
* **Type / Scope**: Financial Modeling Section
* **Proposed Changes**: Add empirical testbed footnote disclaimers linking annual cost savings estimates to baseline banking schema benchmarks.

#### 12. `src/sections/SecurityTrust.tsx` (Modify)
* **Type / Scope**: Governance & Compliance Section
* **Proposed Changes**: Reorganize into a high-density regulatory compliance matrix detailing MAS TRM Section 11/12 controls, Singapore PDPA Article 24 data intermediary protections, and air-gapped sovereign VPC architectures.

#### 13. `src/sections/CTA.tsx` (Modify)
* **Type / Scope**: Conversion Hub Section
* **Proposed Changes**: Streamline into a dual-track enterprise conversion block offering direct Google Calendar booking alongside the Enterprise Architecture & MAS TRM Compliance Pack download.

#### 14. `src/sections/Footer.tsx` (Modify)
* **Type / Scope**: System Footer
* **Proposed Changes**: Add statutory Singapore DPO registration details (`tk.ng@kaoinai.com`), general legal disclaimers, and live system status indicators.

#### 15. `src/lib/analytics.ts` (Modify)
* **Type / Scope**: Telemetry Schema
* **Proposed Changes**: Add `select_ast_scenario` and `toggle_theme` event definitions to `EventPayloads` to track user engagement.

#### 16. `src/components/ThreeDDataMesh.tsx` & `src/components/AnimatedBackground.tsx` (Retire)
* **Type / Scope**: Deprecated Visual Modules
* **Proposed Changes**: Remove from active rendering tree to eliminate GPU loop overhead and layout shifts.

#### 17. Contract Documentation (Modify)
* **Type / Scope**: Repository Documentation Contracts
* **Proposed Changes**: Update `src/components/README.md`, `src/sections/README.md`, and `README.md` to reflect new Bento, Terminal, and Compliance primitives.

### Verification Plan

* **Compilation/Build**: `npm run build` (`tsc -b && vite build`) must execute cleanly with exit code 0.
* **Static Analysis & Linting**: `npx eslint src/` must pass with 0 errors.
* **Theme Switching Assertion**: Verify in browser that toggling dark/light mode applies the `dark` class to `document.documentElement`, persists in `localStorage`, and preserves high-contrast text contrast (WCAG 2.1 AA).
* **Interactive AST Engine Test**: Verify that clicking through all 3 scenarios in `AstLineageViewer` deterministically renders the 4 pipeline stages without JavaScript errors.
* **Calendar Booking Interaction**: Verify clicking "Schedule Architecture Consultation" opens `CalendarBookingModal` with functioning form inputs and analytics dispatch.
* **Smoke Probe**: Run `node desktop-dashboard/verify-live.mjs` to ensure the rendered page height exceeds 5000px, contains at least 5 structured sections, and emits 0 unhandled exceptions.

---

*Drafted with EGM*
