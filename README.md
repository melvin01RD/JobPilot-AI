# JobPilot AI

Offline foundations for deterministic job matching and future agent skills.

## Features

The initial core validates inputs, normalizes skill labels, deduplicates jobs, filters, ranks and separates unknown eligibility. Scores describe exact textual skill overlap, not hiring likelihood. Remote status does not establish geographic eligibility.

## Architecture

ES modules in src/core are composed by rankJobs in src/index.js. Inputs are not mutated and no network access is required. See docs/ARCHITECTURE.md.

## Requirements and installation

Node.js 24 and npm. Run npm ci.

## Quick start and demo

Run npm run demo for synthetic data. Import rankJobs from src/index.js to use the core.

## Testing

Run npm run validate, npm test, or npm run test:coverage.

## Security

Do not provide credentials or personal data in fixtures. Job text is untrusted data. See SECURITY.md.

## Project status

Foundation prototype, version 0.1.0. It does not automate applications, access LinkedIn, provide AI, or integrate marketplaces.

## Roadmap

See docs/ROADMAP.md.

## Phase 01.1.C (local work in progress)

The local versioned shortlist adapter extracts bounded, conservative requirement evidence and preserves unknown eligibility for review. The Core now evaluates filters before reserving an identity and prefers eligible duplicates. Contract and identity limitations remain under review; the product is not ready for commercial release. See docs/ADAPTER_CONTRACT.md and docs/PHASE_01_1_C_CERTIFICATION.md.

## Phase 01.1.D (local, not certified)

The adapter now checks bounded UTF-8 JSON, accepts a partial synthetic candidate profile and combines several explicit filters. Identity contradictions are reported for human review. Limits, incomplete schema/profile coverage, identity edge cases and platform packaging remain under review; see docs/PHASE_01_1_D_CERTIFICATION.md.

# Local shortlist CLI (experimental)

On Windows PowerShell, use `npm.cmd run shortlist -- --input examples/input.json`
for JSON, or add `--format markdown` for a readable report. `--help` shows
usage. The input is a user-supplied local JSON file; this command does not
search for jobs or submit applications. Scores describe confirmed skill
matches, not hiring probability. Unknown eligibility needs human review.
The CLI is experimental: the published schema and end-to-end certification
remain incomplete. Only Windows was exercised in this development session.
