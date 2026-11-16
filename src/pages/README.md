# Application Pages (`src/pages`)

## Overview
Top-level page views and route destinations for the KaoinAI public web application, wired into `src/App.tsx`.

## Interface
- `Audit.tsx`: `AuditPage` - Interactive multi-step AI governance and compliance audit calculator with score benchmarks.
- `BlogIndex.tsx`: `BlogIndex` - Curated knowledge library listing all thought leadership articles and technical briefs.
- `BlogPost.tsx`: `BlogPost` - Dynamic article detail view parameterized by URL slug.
- `Contact.tsx`: `Contact` - Enterprise sales inquiry, partnership form, and regional contact details.
- `DataProtectionAgreement.tsx`: `DataProtectionAgreement` - Interactive legal DPA contract viewer with copy and print actions.
- `Home.tsx`: `Home` - Primary product landing page aggregating hero, interactive demos, ROI calculators, and feature sections.
- `NotFound.tsx`: `NotFound` - 404 error page with navigation return actions.
- `PrivacyPolicy.tsx`: `PrivacyPolicy` - Statutory privacy policy and PDPA/GDPR compliance disclosures.
- `SecurityOverview.tsx`: `SecurityOverview` - Deep-dive architecture page covering zero-retention policies, SOC2/ISO readiness, and AES-256 encryption.
- `TermsOfService.tsx`: `TermsOfService` - Terms of service legal agreement.
- `WhoAreWe.tsx`: `WhoAreWe` - Corporate overview detailing company history, leadership team, and investor backing.

## Invariants
- Each page component MUST handle SEO metadata or document title updates appropriately.
- Dynamic article resolution in `BlogPost.tsx` MUST resolve against `blogPosts` from `src/data/blogPosts.ts` and gracefully redirect/render `NotFound` for unrecognized slugs.
- Inquiries submitted via `Contact.tsx` and `Audit.tsx` MUST capture and validate required fields before dispatching analytics events.

## Side Effects
- Updates `document.title` and scroll positions via `window.scrollTo(0, 0)` upon route transition.
- Dispatches user interaction events to `src/lib/analytics.ts` (`trackEvent`).
- Interacts with clipboard via `navigator.clipboard.writeText` (`DataProtectionAgreement.tsx`).

## Verification
- Run: `npm run build`
