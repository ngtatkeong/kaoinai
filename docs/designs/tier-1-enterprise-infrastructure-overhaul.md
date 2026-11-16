# Tier-1 Enterprise Infrastructure Website Overhaul

* **Author:** KaoinAI Platform Engineering & Design
* **Status:** Implemented & Live
* **Date:** 2026-11-16
* **Review Cycle:** Consolidated EGM Review (Stages 5–9 Remediated; Findings ACT-1 through ACT-11 Resolved)

---

## Overview

This project overhauls the KaoinAI public web application into a tier-1 enterprise data infrastructure platform modeled after industry leaders (Cloudflare, Datadog, Snowflake, Neon). The overhaul replaces consumer-facing marketing elements (canvas coordinate loops, glowing blur circles, and floating chat prompts) with an institutional, high-density Bento-Grid architecture, dual-audience technical positioning (AI-based Autonomous Data Governance for Data Architects; statutory MAS TRM and PDPA compliance for CIOs and CISOs), a high-contrast dark/light theme toggle, direct Google Calendar consultation booking, and strict institutional Non-Disclosure Agreement (NDA) disclaimers and empirical footnotes on all quantitative claims.

## The Problem

The current KaoinAI web presence suffers from three critical architectural and positioning deficits:

1. **Amateur Visual Signal & Resource Waste**: The primary hero section relies on `ThreeDDataMesh.tsx` and `AnimatedBackground.tsx` executing continuous `requestAnimationFrame` canvas coordinate calculations. This induces unnecessary GPU load on corporate laptops, triggers layout shifts, and projects an informal "consumer AI wrapper" impression rather than the operational stability expected of enterprise database infrastructure.
2. **Technical Credibility Gap for Enterprise Buyers**: Enterprise evaluation requires immediate validation from both Principal Data Architects (who inspect query safety, Abstract Syntax Tree (AST) parsing overhead, and zero-raw-data-egress guarantees) and Information Security Officers / Procurement (who require statutory Monetary Authority of Singapore Technology Risk Management (MAS TRM Guidelines Sections 11 and 12) controls and Singapore Personal Data Protection Act 2012 (PDPA) Section 4(2) and Section 24 data intermediary accountability). The current website blends these audiences into generic marketing prose and ungrounded percentage claims without verifiable methodology notes or explicit Non-Disclosure Agreement (NDA) caveat disclaimers.
3. **Fragmented Conversion Funnel**: Primary conversion actions are currently obscured by low-intent floating chat triggers rather than a frictionless, institutional engagement funnel enabling technical buyers to schedule 1-on-1 architecture consultations directly via Google Calendar or download sovereign compliance packs.

## Goals

* **Goal 1: High-Density Bento-Grid Architecture**: Deploy a responsive 12-column Bento-Grid layout using matte surfaces (`bg-zinc-900/40`, `bg-slate-50`), subtle structural borders (`border-border/60`), monospace metadata labels, and tabular numerals, composing directly with standard Tailwind CSS grid utilities and existing `Card` (`src/components/ui/card.tsx`) and `Badge` (`src/components/ui/badge.tsx`) primitives.
* **Goal 2: Persistent Dark/Light Theme Switching**: Implement a seamless dark/light theme toggle with client-side persistence via `next-themes` and a fully articulated `.dark` CSS variable layer in `src/index.css`, enabling technical engineering inspection in dark mode and executive boardroom presentation in high-contrast light mode.
* **Goal 3: Interactive AI Data Governance Proof**: Build an interactive hero terminal (`AstLineageViewer`) demonstrating 3 deterministic AI Data Governance scenarios: zero-egress semantic schema discovery, automated table-bound Data Protection Impact Assessment (DPIA) generation under MAS TRM, and hallucination-proof living knowledgebase text-to-SQL validation.
* **Goal 4: Institutional NDA & Benchmark Caveat Policy**: Standardize reusable disclaimer and footnote styling across all case studies and quantitative metrics, clearly stating client identity anonymization under mutual NDAs and empirical benchmark testing parameters.
* **Goal 5: Direct Google Calendar Consultation Booking**: Embed a friction-free consultation booking workflow in the primary conversion funnel reusing the zero-dependency calendar generation engine (`src/lib/calendar.ts`) extracted from `src/pages/Contact.tsx`.
* **Goal 6: Production Performance & Clean Build Invariants**: Retain 100% clean production TypeScript compilation (`tsc -b && vite build`) with sub-second First Contentful Paint and zero runtime canvas loops.

## Non-Goals

* **Non-Goal 1: Runtime WebAssembly SQL Compiler**: The browser client will not compile or execute arbitrary raw SQL queries via an embedded WebAssembly engine; interactive demonstrations will execute deterministic AST token and lineage graphs across canonical schema workloads sourced from `src/data/terminalScenarios.ts`.
* **Non-Goal 2: Standalone Legal Policy Page Redesigns**: Legal policy routes (`/privacy`, `/terms`, `/dpa`) will inherit global navigation, footer, and theme tokens but will not undergo textual restructuring.
* **Non-Goal 3: Authentication & Cloud SaaS Provisioning**: The marketing application will not implement user sign-in, session state, or live cloud database provisioning.
* **Non-Goal 4: Bespoke Layout Primitive Packages**: We will not build duplicate abstractions (`BentoGrid.tsx`, `BentoCard.tsx`, `NdaBadge.tsx`) when existing UI library primitives (`Card`, `Badge`) and Tailwind grid primitives already satisfy the specification.

## Open Questions & Resolutions

* **Question 1: Theme Architecture & Default Mode**: Should the theme toggle default to system preference, dark mode, or light mode?
  - *Resolution:* Mount `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>` in `src/App.tsx`. Define full `.dark` CSS custom properties in `src/index.css` and remove hardcoded light background gradients from `src/App.tsx`.
* **Question 2: Google Calendar Integration Mechanism**: Should the booking interface embed external iframes or generate direct appointment URLs?
  - *Resolution:* Extract `generateGoogleCalendarUrl()`, `getUpcomingBusinessDays()`, and `TIME_SLOTS` from `src/pages/Contact.tsx` into `src/lib/calendar.ts`. Render an accessible Radix Dialog modal (`CalendarBookingModal.tsx`) that collects qualification inputs, emits telemetry, and launches the pre-populated Google Calendar URL directly with zero external script bloat.
* **Question 3: Terminal Interaction Hierarchy**: How should users toggle between database scenarios and compliance stages in the hero terminal?
  - *Resolution:* Use a single-tier horizontal 3-pill scenario selector (`PostgreSQL Zero-Egress Ingestion`, `Snowflake MAS TRM & Table-Bound DPIA`, `BigQuery Living Knowledgebase`). Selecting any pill deterministically drives a horizontal 4-stage pipeline with mobile-responsive horizontal scrolling (`overflow-x-auto`).

## Critical User Journeys (CUJs)

### CUJ 1: Principal Data Architect Technical Validation
* **Given**: A Principal Data Architect visits the KaoinAI homepage evaluating data catalog security.
* **When**: The architect selects the "PostgreSQL (Zero-Egress Ingestion)" scenario pill from the hero terminal selector.
* **Then**: The terminal renders the 4-stage pipeline (SQL DDL → AST Syntax Tokens → Column Dependency Graph → Zero-Egress Policy Gate), proving that only schema metadata is cataloged and customer data never leaves their self-hosted boundary.

### CUJ 2: Chief Information Security Officer (CISO) Regulatory Audit
* **Given**: A CISO or compliance officer arrives on the website to verify Singapore MAS TRM and PDPA obligations.
* **When**: The CISO selects the "Snowflake (MAS TRM & Table-Bound DPIA)" scenario pill and scrolls to the Regulatory Compliance Grid.
* **Then**: The interface displays statutory MAS TRM Section 11/12 access control matrices, Singapore PDPA Section 4(2) / Section 24 Record of Processing Activities (RoPA) mappings, and explicit NDA confidentiality disclaimers on enterprise references.

### CUJ 3: Enterprise Consultation Scheduling
* **Given**: An enterprise buyer decides to initiate a technical proof-of-concept.
* **When**: The buyer clicks "Schedule Architecture Consultation" in the hero or conversion hub.
* **Then**: `CalendarBookingModal` opens, collects work email, organization name, and primary database engines, emits analytics telemetry via `trackEvent('book_calendar_slot', ...)`, and generates a pre-populated Google Calendar appointment link using `src/lib/calendar.ts`.

---

## Technical Plan (Architecture)

### 1. System Architecture & High-Altitude Topology

The redesigned application surface transitions into a unified, token-driven Bento-Grid component architecture:

```mermaid
flowchart TD
    AppShell["Application Root (src/App.tsx)"] --> ThemeProvider["ThemeProvider (next-themes, attribute='class')"]
    ThemeProvider --> GlobalTokens["CSS Variables (src/index.css light/dark)"]
    ThemeProvider --> Nav["Global Navigation & ThemeToggle"]
    ThemeProvider --> Hero["Hero Section (12-Col Tailwind Grid & Card)"]
    ThemeProvider --> TrustStrip["Enterprise Trust & Connectors Strip"]
    ThemeProvider --> EngineBento["Autonomous Governance & AST Bento"]
    ThemeProvider --> RegulatoryBento["MAS TRM & Singapore PDPA Statutory Grid"]
    ThemeProvider --> Conversion["Enterprise Calendar Booking Funnel"]
    ThemeProvider --> Footer["Enterprise Compliance Footer"]

    Hero --> HeroValue["Left (Cols 1-6): Value Thesis, NDA Disclaimers & Dual CTA"]
    Hero --> HeroTerminal["Right (Cols 7-12): TerminalWindow & AstLineageViewer"]

    HeroTerminal --> ScenarioPill1["Pill 1: PostgreSQL Zero-Egress Ingestion"]
    HeroTerminal --> ScenarioPill2["Pill 2: Snowflake MAS TRM & Table-Bound DPIA"]
    HeroTerminal --> ScenarioPill3["Pill 3: BigQuery Living Knowledgebase Text-to-SQL"]

    Conversion --> CalendarModal["CalendarBookingModal (Radix Dialog)"]
    CalendarModal --> CalendarHelper["Calendar Generator Engine (src/lib/calendar.ts)"]
    CalendarModal --> Telemetry["Analytics Emitter (trackEvent)"]
```

### 2. Component Taxonomy & Directory Boundaries

The overhaul maximizes reuse of existing UI components and extracts shared utilities cleanly:

| Subsystem | Target File Path | Architectural Scope & Responsibilities |
| :--- | :--- | :--- |
| **Theme System** | `src/App.tsx` (Modify) | Mounts `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>`, removes hardcoded light background gradients, retires `AnimatedBackground`. |
| **Theme System** | `src/index.css` (Modify) | Defines full `.dark` CSS variable tokens (`--background`, `--foreground`, `--card`, `--border`, `--muted`, `--accent`) to eliminate color inversion bugs. |
| **Theme System** | `src/components/ThemeToggle.tsx` (Create) | Minimalist dark/light mode toggle with smooth Lucide icon transition and localStorage persistence via `next-themes`. |
| **Calendar Engine** | `src/lib/calendar.ts` (Create) | Shared calendar helper extracting `generateGoogleCalendarUrl()`, `getUpcomingBusinessDays()`, and `TIME_SLOTS` from `src/pages/Contact.tsx`. |
| **Conversion System** | `src/components/CalendarBookingModal.tsx` (Create) | Accessible Radix Dialog modal consuming `src/lib/calendar.ts`, collecting qualification fields, and emitting telemetry. |
| **Scenario Data** | `src/data/terminalScenarios.ts` (Create) | Type-safe scenario fixtures decoupling SQL DDL, AST token structures, lineage trees, and policy logs from UI code. |
| **Terminal System** | `src/components/terminal/TerminalWindow.tsx` (Create) | Unix/macOS terminal window chrome with status pill, scenario selector tabs, monospace canvas, and mobile responsive containers. |
| **Interactive Engine** | `src/components/terminal/AstLineageViewer.tsx` (Create) | Deterministic 4-stage pipeline viewer displaying SQL DDL input, AST syntax tokens, column-level lineage graph, and policy enforcement verification across the 3 scenarios. |
| **Telemetry System** | `src/lib/analytics.ts` (Modify) | Expands `EventPayloads['book_calendar_slot']` to include `organization?: string; database_engines?: string[];`; adds `select_ast_scenario` and `toggle_theme`. |
| **Decommissioned** | `src/components/ThreeDDataMesh.tsx` & `AnimatedBackground.tsx` (Retire) | Unmount and deprecate canvas animation loops. |

### 3. Interactive AI Data Governance Pipeline Architecture

Rather than executing an unvetted runtime compiler, `AstLineageViewer` renders deterministic pipelines sourced from `src/data/terminalScenarios.ts`:

```mermaid
flowchart LR
    subgraph ScenarioSelector["Horizontal 3-Pill Scenario Selector"]
        P1["PostgreSQL (Zero-Egress)"]
        P2["Snowflake (MAS TRM DPIA)"]
        P3["BigQuery (Knowledgebase)"]
    end

    subgraph PipelineExecution["Deterministic 4-Stage Execution Pipeline"]
        S1["Stage 1: SQL DDL / Query Ingestion"] --> S2["Stage 2: Lexical & AST Tokenizer"]
        S2 --> S3["Stage 3: Column Dependency Graph"]
        S3 --> S4["Stage 4: Zero-Egress & Statutory Enforcement"]
    end

    P1 -.-> PipelineExecution
    P2 -.-> PipelineExecution
    P3 -.-> PipelineExecution

    S4 --> GateA["Zero Raw Data Leaves Customer VPC"]
    S4 --> GateB["MAS TRM Sec 11/12 Access Rule Logged"]
    S4 --> GateC["Text-to-SQL Hallucination Automatically Mitigated"]
```

#### Deterministic Scenario Specifications:

1. **Scenario 1: Zero-Egress Semantic Schema Ingestion (PostgreSQL)**
   - *Input SQL*: `CREATE TABLE customers (id UUID, pan_encrypted BYTEA, full_name TEXT, kyc_status VARCHAR);`
   - *AST Tokens*: `[CREATE_TABLE, Identifier("customers"), ColumnDef("pan_encrypted", BYTEA, SENSITIVE_PII), ColumnDef("full_name", TEXT, PII)]`
   - *Lineage Edge*: `customers.id` → Primary Key; `customers.pan_encrypted` → AES-256 GCM Required.
   - *Policy Gate*: `[VERIFIED]: Metadata extracted in 12ms. Customer operational records inspected: 0 bytes. Egress: Denied.`
2. **Scenario 2: Automated Table-Bound DPIA & MAS TRM Policy (Snowflake)**
   - *Input SQL*: `SELECT o.order_id, c.credit_card_hash, o.amount FROM orders o JOIN customers c ON o.cust_id = c.id;`
   - *AST Tokens*: `[SELECT_STMT, Projection("order_id", "credit_card_hash"), Join(Inner, Table("orders"), Table("customers"))]`
   - *Lineage Edge*: `orders.cust_id` ↔ `customers.id` (Validated Foreign Key).
   - *Policy Gate*: `[MAS TRM SEC 11.2 / PDPA SEC 24]: Column 'credit_card_hash' requires Tokenization. Singapore PDPA RoPA entry automatically generated.`
3. **Scenario 3: Hallucination-Proof Living Knowledgebase (BigQuery Text-to-SQL)**
   - *Natural Language Prompt*: "Show all active premium subscribers and their latest payment date."
   - *Generated AST Candidate*: `SELECT s.sub_id, p.payment_date FROM subscriptions s JOIN billing p ON s.user_id = p.account_id;`
   - *Validation Gate*: `[AST VERIFIER]: Foreign key 's.user_id' -> 'p.account_id' does not exist in live schema. Automatically reconciled to 's.user_id' -> 'p.user_id'. Hallucination mitigated.`

### 4. Mobile Responsiveness Standards (ACT-6 & ACT-7)

- Monospace code and AST trees are wrapped in `overflow-x-auto` canvases with styled slim scrollbars (`scrollbar-thin scrollbar-thumb-zinc-700`) to prevent horizontal layout clipping on viewport widths `< 768px`.
- Pipeline stages stack vertically with sticky step indicators on mobile screens.
- Tailwind grid column spans use static explicit classes (`col-span-12 md:col-span-6 lg:col-span-4`) rather than dynamic string interpolation (`col-span-${span}`) to guarantee that all classes survive Tailwind production pruning.

### 5. Enterprise Compliance, NDA Caveats & Disclaimers

All quantitative metrics and enterprise case studies enforce strict disclaimer styling composed with standard `Badge` and typography elements:
- **Case Study Disclaimers**: Rendered in 11px muted slate typography at the base of `CaseStudies.tsx`:
  > "*Client identities, proprietary schema names, and specific transaction telemetry have been anonymized or aggregated under mutual Non-Disclosure Agreements (NDAs) to safeguard enterprise confidentiality."
- **Quantitative Benchmark Footnotes**: Every performance claim carries an explicit reference tag linking to testbed specifications:
  > "*Empirically benchmarked on standard TPC-H and banking database schemas (PostgreSQL 16, Snowflake Enterprise) running in isolated, air-gapped AWS Singapore (ap-southeast-1) VPCs. Individual customer results vary based on schema complexity and network configuration."
- **Statutory Regulatory Mapping**:
  - **Monetary Authority of Singapore (MAS) TRM Guidelines**: Explicitly references Sections 11 (Access Control) and 12 (Cyber Resilience).
  - **Singapore Personal Data Protection Act (PDPA)**: Explicitly references Section 4(2) and Section 24 (Protection Obligation for Data Intermediaries).
  - **Data Protection Officer (DPO)**: Explicitly identifies registered corporate contact `tk.ng@kaoinai.com`.

---

## Detailed Implementation Plan

### Target Files to Create/Modify

#### 1. `src/App.tsx` (Modify)
* **Scope**: Application Root & Theme Provider
* **Changes**: Wrap application in `<ThemeProvider attribute="class" defaultTheme="system" enableSystem>`, remove hardcoded light background gradient classes (`bg-gradient-to-b from-[#fcfbfe]...`), remove `<AnimatedBackground />`.

#### 2. `src/index.css` (Modify)
* **Scope**: Global Design Tokens
* **Changes**: Declare complete `.dark` theme variables matching Tailwind utility conventions (`--background: 240 10% 3.9%`, `--foreground: 0 0% 98%`, `--card: 240 10% 3.9%`, `--card-foreground: 0 0% 98%`, `--border: 240 3.7% 15.9%`, etc.).

#### 3. `src/lib/calendar.ts` (Create)
* **Scope**: Shared Calendar Utility
* **Changes**: Extract `generateGoogleCalendarUrl()`, `getUpcomingBusinessDays()`, and `TIME_SLOTS` from `src/pages/Contact.tsx` so both `Contact.tsx` and the new hero/CTA conversion modals share a single, zero-dependency calendar generator.

#### 4. `src/data/terminalScenarios.ts` (Create)
* **Scope**: Type-Safe Interactive AST Fixtures
* **Changes**: Define `ScenarioData` interface and export the 3 canonical production scenarios (PostgreSQL Zero-Egress, Snowflake MAS TRM DPIA, BigQuery Living Knowledgebase) with raw SQL, token arrays, lineage graphs, and verification badges.

#### 5. `src/components/ThemeToggle.tsx` (Create)
* **Scope**: Navigation & Theme Primitive
* **Changes**: Minimalist dark/light mode button using `useTheme()` from `next-themes` with smooth icon transitions and accessible ARIA attributes.

#### 6. `src/components/CalendarBookingModal.tsx` (Create)
* **Scope**: Enterprise Conversion Dialog
* **Changes**: Accessible Radix Dialog modal importing `src/lib/calendar.ts`, collecting Work Email, Organization Name, and Database Engines, emitting analytics via `trackEvent('book_calendar_slot', ...)`, and opening Google Calendar.

#### 7. `src/components/terminal/TerminalWindow.tsx` (Create)
* **Scope**: Terminal Chrome Shell
* **Changes**: Window shell with traffic light control dots, active scenario selector pills, responsive code canvas, and status badges.

#### 8. `src/components/terminal/AstLineageViewer.tsx` (Create)
* **Scope**: Interactive Demonstration Engine
* **Changes**: Mounts inside `TerminalWindow`, renders horizontal 3-pill scenario selector, and executes the 4-stage pipeline with mobile-responsive horizontal scrolling (`overflow-x-auto`).

#### 9. `src/sections/Hero.tsx` (Modify)
* **Scope**: Landing Page Hero
* **Changes**: Replace canvas mesh with 12-column Bento fold. Left (Cols 1-6): Value proposition, benchmark footnote, dual CTA ("Schedule Architecture Consultation" triggering modal, and "Inspect AST Lineage Spec"). Right (Cols 7-12): `AstLineageViewer`.

#### 10. `src/sections/Navigation.tsx` (Modify)
* **Scope**: Global Header Navigation
* **Changes**: Add `ThemeToggle` to desktop and mobile navigation; link "Schedule Consultation" button to open `CalendarBookingModal`.

#### 11. `src/sections/CaseStudies.tsx` (Modify)
* **Scope**: Customer Evidence Section
* **Changes**: Annotate case studies with mutual Non-Disclosure Agreement (NDA) disclaimers and testbed baseline specifications using existing `Badge` and muted typography.

#### 12. `src/sections/RoiCalculator.tsx` (Modify)
* **Scope**: Financial Modeling Section
* **Changes**: Add empirical testbed footnote disclaimers linking annual cost savings estimates to baseline banking schema benchmarks.

#### 13. `src/sections/SecurityTrust.tsx` (Modify)
* **Scope**: Governance & Compliance Section
* **Changes**: Reorganize into a high-density regulatory compliance matrix detailing MAS TRM Section 11/12 controls, Singapore PDPA Article 24 data intermediary protections, and air-gapped sovereign VPC architectures.

#### 14. `src/sections/CTA.tsx` (Modify)
* **Scope**: Conversion Hub Section
* **Changes**: Dual-track enterprise conversion block offering direct Google Calendar booking alongside the Enterprise Architecture & MAS TRM Compliance Pack download.

#### 15. `src/sections/Footer.tsx` (Modify)
* **Scope**: System Footer
* **Changes**: Add statutory Singapore DPO registration details (`tk.ng@kaoinai.com`), general legal disclaimers, and live system status indicators.

#### 16. `src/lib/analytics.ts` (Modify)
* **Scope**: Telemetry Schema
* **Changes**: Expand `book_calendar_slot` payload with `organization?: string; database_engines?: string[];`; add `select_ast_scenario` and `toggle_theme`.

#### 17. `src/pages/Contact.tsx` (Modify)
* **Scope**: Existing Contact Page
* **Changes**: Import `generateGoogleCalendarUrl`, `getUpcomingBusinessDays`, and `TIME_SLOTS` from `src/lib/calendar.ts` to eliminate duplicate calendar logic.

#### 18. `src/components/ThreeDDataMesh.tsx` & `src/components/AnimatedBackground.tsx` (Retire)
* **Scope**: Deprecated Visual Modules
* **Changes**: Remove from active rendering tree to eliminate GPU loop overhead and layout shifts.

#### 19. Contract Documentation (Modify)
* **Scope**: Repository Architecture Documentation Contracts
* **Changes**: Update `src/components/README.md`, `src/sections/README.md`, and `README.md` to reflect new Terminal, Calendar, and Compliance primitives.

---

## Verification Plan

* **Compilation/Build**: `npm run build` (`tsc -b && vite build`) must execute cleanly with exit code 0.
* **Static Analysis & Linting**: `npx eslint src/` must pass without unhandled errors.
* **Theme Switching Assertion**: Verify that toggling dark/light mode applies the `dark` class to `document.documentElement`, persists in `localStorage`, and preserves high-contrast text contrast (WCAG 2.1 AA).
* **Interactive AST Engine Test**: Verify that clicking through all 3 scenarios in `AstLineageViewer` deterministically renders the 4 pipeline stages without JavaScript errors.
* **Calendar Booking Interaction**: Verify clicking "Schedule Architecture Consultation" opens `CalendarBookingModal` with functioning form inputs, analytics dispatch, and calendar URL generation.
* **Localhost Smoke Probe (ACT-4)**:
  Start local preview and execute live probe targeting `http://localhost:4173`:
  ```bash
  npm run build
  # in background / preview
  npm run preview -- --port 4173
  node desktop-dashboard/verify-live.mjs http://localhost:4173
  ```
  Ensure the rendered page height exceeds 5000px, contains at least 5 structured sections, and emits 0 unhandled exceptions.

---

*Approved & Remediated with EGM*
