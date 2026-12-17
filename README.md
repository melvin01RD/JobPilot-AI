# JobPilot AI

JobPilot AI is an offline, deterministic foundation for comparing synthetic job
records with candidate skills. It validates and groups records, ranks matches,
and separates offers requiring eligibility or identity review. Scores describe
textual overlap, not hiring probability or proof of eligibility.

Version 0.1.0 is a prototype. The Core, adapter and experimental local CLI
have automated tests but are not technically certified. The experimental Agent
Skill and commercial distribution have not been validated. No job search,
LinkedIn access, application submission, marketplace integration or external AI
service is implemented. See [project status](docs/PROJECT_STATUS.md).

## Requirements and quick start

Use Node.js 24 and npm. Install the locked development dependencies with
`npm ci`. Use synthetic data; do not put credentials, sessions or personal
information in inputs or fixtures.

```sh
npm run demo
npm run shortlist -- --input examples/input.json --format json
npm run shortlist -- --input examples/input.json --format markdown
npm run validate
```

On Windows PowerShell, use `npm.cmd` if execution policy prevents `npm` from
running. `node scripts/shortlist.js --help` describes the local CLI. The CLI
reads a local JSON file; it does not fetch URLs. Unknown eligibility requires
human review. Consult [security](SECURITY.md) before handling any data.

## Documentation

- [Project status and open gates](docs/PROJECT_STATUS.md)
- [Architecture](docs/ARCHITECTURE.md) and [product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Adapter contract](docs/ADAPTER_CONTRACT.md), [resource limits](docs/RESOURCE_LIMITS.md), and [input schema](src/contracts/shortlist-input-v1.schema.json)
- [Identity policy](docs/IDENTITY_RESOLUTION_POLICY.md) and [filter precedence](docs/FILTER_PRECEDENCE.md)
- [Acceptance criteria](docs/ACCEPTANCE_CRITERIA.md) and [testing](docs/TESTING.md)
- [Compatibility decisions](docs/CORE_COMPATIBILITY_MATRIX.md), [roadmap](docs/ROADMAP.md), and [changelog](CHANGELOG.md)
- [Agensi requirements](docs/AGENSI_REQUIREMENTS.md) and [distribution limitations](docs/SKILL_DISTRIBUTION.md)

The input schema is preliminary and is not a complete runtime validator. Output
and error schemas are not yet available. Historical reports in `docs/` record
earlier snapshots; they do not supersede the current status.
