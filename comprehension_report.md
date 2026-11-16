### What this proposes
The document proposes redesigning the KaoinAI public web application into a tier-1 enterprise data infrastructure showcase by replacing continuous canvas animations and consumer-style chat elements with a high-density, 12-column Bento-Grid layout and an interactive hero terminal (`AstLineageViewer`). It introduces a persistent dark/light theme switch, explicit benchmark footnotes, and mutual Non-Disclosure Agreement (NDA) disclaimers on case studies and metrics. Additionally, it streamlines the conversion funnel with a direct Google Calendar consultation booking modal (`CalendarBookingModal`) and aligns messaging with Singapore regulatory frameworks (MAS TRM and PDPA) alongside technical AST query validation.

### How the existing system works, per this document
The current website is structured as an informal marketing site featuring heavy GPU-bound canvas coordinate loops (`ThreeDDataMesh.tsx` and `AnimatedBackground.tsx`) in the hero section that induce layout shifts and project a consumer AI wrapper aesthetic. Its messaging combines technical data architects and executive security buyers into generic copy with unverified quantitative metrics and no explicit NDA confidentiality caveats. Furthermore, primary user conversions are obscured by low-intent floating chat prompts rather than structured consultation scheduling or compliance pack downloads.

---

### Comprehension Findings & Ambiguity Points

#### Finding 1: Unspecified Google Calendar Integration Mechanism
* **Severity**: Major
* **Affected Scope**: Section 5 ("Conversion Funnel & Google Calendar Integration", lines 144-152) and Section 7 ("`CalendarBookingModal.tsx`", lines 208-211)
* **Discrepancy Description & Rationale**: The document states that `CalendarBookingModal.tsx` provides a "direct 1-on-1 consultation slot picker connected to Google Calendar appointment scheduling" alongside corporate qualification fields (work email, organization name, database engine). However, the technical mechanism connecting this purely client-side static application to Google Calendar is unspecified. A naive reader cannot tell whether the modal embeds Google Calendar's official Appointment Scheduling iframe, invokes an external serverless endpoint/webhook, or directly calls the Google Calendar REST API (which would require client-side API keys or OAuth credentials, conflicting with Non-Goal 3's prohibition of session state/auth).

#### Finding 2: Structural Mismatch Between Hero Terminal Tabs and Scenarios
* **Severity**: Major
* **Affected Scope**: Section 1 (Mermaid Topology, lines 80-84), Section 2 (Component Taxonomy, line 99), and Section 3 (Detailed Scenario Specifications, lines 120-135)
* **Discrepancy Description & Rationale**: The architecture diagram displays a 2-tab hierarchy within `AstLineageViewer` (`Tab 1: AST Query & Zero-Egress Graph` and `Tab 2: MAS TRM / PDPA Statutory Policy`), whereas the component specification and detailed scenario specs describe 3 distinct pipeline scenarios (`Scenario 1: PostgreSQL Zero-Egress`, `Scenario 2: Snowflake MAS TRM DPIA`, and `Scenario 3: BigQuery Text-to-SQL`). Furthermore, CUJ 1 describes clicking the "AI Data Governance & AST" tab and then selecting the "Zero-Egress Ingestion" scenario, but CUJ 2 describes toggling to the "MAS TRM / PDPA Policy" tab. It is ambiguous whether the tabs represent top-level modes containing sub-scenarios, or if the 3 scenarios are independent states of a single terminal view.

#### Finding 3: Undefined Domain Acronyms and Statutory Regulatory Terms
* **Severity**: Major
* **Affected Scope**: Overview (line 11), The Problem (line 18), Goals (line 25), CUJ 2 (lines 50-54), and Section 3 (lines 126-130)
* **Discrepancy Description & Rationale**: The design relies heavily on compliance abbreviations without defining them inline or linking to regulatory standards:
  - **MAS TRM**: Mentioned extensively (e.g., "MAS TRM Section 11/12 controls"), but never expanded as the Monetary Authority of Singapore Technology Risk Management Guidelines or linked.
  - **PDPA**: Used as "PDPA Article 24 accountability" without defining the Singapore Personal Data Protection Act.
  - **DPIA**: Introduced in Goal 3 and Scenario 2 ("table-bound DPIA generation") without defining Data Protection Impact Assessment.
  - **RoPA**: Referenced in lines 53 and 130 ("PDPA Article 24 RoPA mappings", "RoPA entry") without explaining that it refers to a Record of Processing Activities.
  - **DPO**: Mentioned in lines 152 and 238 ("statutory Singapore DPO contacts") without expanding as Data Protection Officer.
  A new engineer without prior exposure to Singapore financial data compliance will not understand these obligations or their technical impact on the UI matrices.

#### Finding 4: Unstated Workflow Prerequisites for Verification Script
* **Severity**: Nit
* **Affected Scope**: Section "Verification Plan" (Line 259)
* **Discrepancy Description & Rationale**: The verification plan prescribes running `node desktop-dashboard/verify-live.mjs` to validate page height, section counts, and runtime errors. However, it does not state whether a local preview or development server (`npm run dev` or `npm run preview`) must be running concurrently or what local port/URL the script targets. A fresh contributor executing the verification commands in sequence will encounter connection errors unless the prerequisite host server is running.
