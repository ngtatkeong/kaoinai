# Build & Verification Scripts (`scripts`)

## Overview
Standalone operational tooling, marketing copy verification scripts, and compliance audit scanners for the KaoinAI marketing codebase.

## Interface
- `audit-claims.mjs`: Node.js script scanning marketing sections (`src/sections/*.tsx`) for quantitative assertions, statistics, percentages, currency metrics, and duration claims using regex pattern matching.

## Invariants
- `audit-claims.mjs` MUST only read marketing section components and ignore commented code or import statements.
- Execution MUST be idempotent and read-only; scripts in this directory MUST NOT mutate source code files in `src/`.

## Side Effects
- Reads filesystem files in `src/sections/` and prints audit reports to standard output (`console.log`).

## Verification
- Run: `node scripts/audit-claims.mjs`
