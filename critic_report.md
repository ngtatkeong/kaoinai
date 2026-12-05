# Stage 7: Critic Review — `design_draft.md` (Lines 1–135)

Compiled from `egm-design`, `egm-structural`, and `egm-style` (FeatureRange).

---

## Design Critique (`egm-design`)

1. **[Major] Unprotected Formspree Endpoint, Misleading Error Reference ID & PDPA Subprocessor Gap** (Lines 45, 73, 109, 112)
   - `CTA.tsx` and `Contact.tsx` post directly from a static client to `https://formspree.io/f/xyegdyyj` with no documented anti-spam/bot protection.
   - Line 73 displays a generated reference ID even when the Formspree POST fails, risking misleading visitors into thinking their request was persisted.
   - `SecurityOverview.tsx` NDA form endpoint and Formspree data-residency/subprocessor disclosure in `/privacy` and `/dpa` are unspecified.

2. **[Major] Google Calendar Template URL Limitations & Unpersisted Qualification Fields** (Lines 44, 64, 70, 113)
   - `generateGoogleCalendarUrl` only drafts an event in the visitor's Google Calendar (no availability check, fails for Microsoft 365/Outlook users without a Google account, no notification if the visitor closes the tab), and it is unspecified whether qualification fields are persisted or how timezones are normalized.

3. **[Major] Static Host SPA Rewrite & Client-Rendered SEO / Social Unfurl Gap** (Lines 11, 36, 45, 85, 94, 103)
   - Direct visits/refreshes on `/security`, `/audit`, `/blog`, `/contact` require host-level fallback rewrites (`/* -> /index.html`). `RouteSeo` and `FAQPage` JSON-LD run client-side, so non-JS crawlers and social unfurlers will not see route-specific metadata.

4. **[Major] Unspecified Telemetry Sink & PDPA Consent** (Lines 44, 64, 113)
   - `trackEvent` / `EventPayloads` does not specify the analytics provider, PII exclusion, or consent behavior.

5. **[Nit] Build-Only Verification Gate** (Lines 29, 126) — No bundle-size ceiling or unit/smoke tests for critical paths.
6. **[Nit] Scope of Alternatives** (Lines 117–133) — Omits Google Calendar URL vs. embedded scheduling/backend booking and SPA vs. static prerendering/SSG.

---

## Structural Review (`egm-structural`) — PASS (0 Blockers, 0 Majors, 2 Nits)

1. **[Nit] Section Ordering**: `## Risks & Mitigations` (L68–73) is placed before `## Technical Plan (Architecture)` (L77–113).
2. **[Nit] Metadata Colon Placement**: Metadata bullets (`* **Author:**`) vs. body bullets (`* **Given**:`).

---

## Style Review — FeatureRange (`egm-style`)

1. **[Major] Subjective Adjective `"honest"`** (Lines 11, 28) — Use `"explicit"`, `"non-overstated"`, or `"evidenced"`.
2. **[Major] Filler Adverb `"gracefully"`** (Line 73) — Redundant alongside explicit error-handling behavior.
3. **[Major] Retrospective Changelog Phrasing** (Line 45 — `"with topic preselection fixed"`) — State runtime behavior instead.
4. **[Nit] Marketing Fluff (`"immediately scannable"`)** — Line 11.
5. **[Nit] Imprecise Persona/Time (`"average IT reader"`, `"quickly"`)** — Line 17.
6. **[Nit] Subjective `"clean"`** — Lines 25, 29.
7. **[Nit] Filler `"focused"`** — Lines 11, 25, 84.
8. **[Nit] Subjective `"prominent"`** — Lines 27, 72.
9. **[Nit] Ambiguous `"optionally"`** — Line 71.
10. **[Nit] Unquantified Comparatives (`"slows FCP"`, `"smaller"`)** — Lines 126–127.
