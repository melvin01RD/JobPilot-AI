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
