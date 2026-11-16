# Static Data & Content Catalogs (`src/data`)

## Overview
Structured static data models, feature taxonomies, team member bios, and blog articles powering the KaoinAI marketing content catalog.

## Interface
- `blogPosts.ts`:
  - `interface BlogPost`: Schema defining article metadata, slugs, reading times, tags, and full Markdown/HTML contents.
  - `blogPosts: BlogPost[]`: Curated array of technical briefs and governance whitepapers.
- `featureDetails.ts`:
  - `interface WorkflowStep`: Step-by-step pipeline execution node schema.
  - `interface CodeArtifact`: Synthetic code snippet or configuration template schema.
  - `interface ComplianceMapping`: Mapping between platform controls and legal frameworks (GDPR, HIPAA, PDPA).
  - `interface FeatureDetail`: Comprehensive feature definition schema.
  - `featureDetails: Record<string, FeatureDetail>`: Catalog of deep-dive feature metadata keyed by feature ID.
- `teamMembers.ts`:
  - `interface CareerHighlight`: Work experience and credential schema.
  - `interface LeadershipJD`: Job responsibility and ownership scope schema.
  - `interface TeamMember`: Leadership team member profile schema.
  - `leadershipTeam: TeamMember[]`: Executive leadership roster and career background.

## Invariants
- All `blogPosts` MUST contain unique `slug` properties to enable deterministic URL routing in `src/pages/BlogPost.tsx`.
- All `featureDetails` entries MUST contain valid `complianceMappings` and `workflowSteps`.
- Schema objects MUST be statically typed and immutable at runtime.

## Side Effects
- None (pure static data definitions).

## Verification
- Run: `npm run build`
