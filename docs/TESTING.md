# Testing and reproducibility

Use Node 24, the lockfile and synthetic data. `npm run validate` runs lint,
format checking and the complete Vitest coverage suite. Other available
commands are `npm test`, `npm run test:unit`, `npm run test:integration`,
`npm run test:regression`, `npm run test:acceptance`,
`npm run test:compatibility`, `npm run demo` and `npm run benchmark`.
`npm run shortlist -- --input examples/input.json --format json` exercises the
CLI; `--format markdown` selects the other presentation. On Windows,
`npm.cmd` may be necessary. There is no build script.

Unit tests cover isolated validation and matching; integration tests cover the
adapter and CLI processes; acceptance and regression tests include synthetic
boundaries, identity and defensive behavior. Compatibility tests compare the
local historical reference, whose SHA-256 is recorded in
[SPRINT_04_BASELINE.md](SPRINT_04_BASELINE.md). Do not modify that reference.
Performance results depend on environment and workload; retain comparable
baselines and avoid treating them as service-level objectives.

Coverage uses V8 for `src/**/*.js`; it does not collect coverage for
`scripts/shortlist.js` subprocesses. Earlier QA goals were 90% statements,
lines and functions, and 85% branches; the Sprint 04 Core goal is 100% in each
metric. No thresholds are configured in `vitest.config.js`. The current
measurement and open gates are in [PROJECT_STATUS.md](PROJECT_STATUS.md).
Coverage does not establish functional completeness. Full Draft 2020-12
schema conformance and a comprehensive CLI matrix remain pending.

The Ajv 6 version previously observed as an ESLint transitive dependency does
not support Draft 2020-12 and is not a direct project dependency. A compatible
validator and explicit conformance tests are still needed; a past offline
installation attempt failed because registry metadata was not cached.

For a certification, record the commit and local changes, tool versions,
individual acceptance evidence, failures and skips, coverage by component,
security and performance limitations, and independent gate decisions. Repeat
validation after functional changes. Historical test cases and evidence remain
in [TEST_CASES.md](TEST_CASES.md), [ACCEPTANCE_TESTS.md](ACCEPTANCE_TESTS.md)
and the phase reports; do not treat their old results as current.

## Documentation maintenance

1. Update existing documents before creating new ones, with one source of truth
   per responsibility.
2. Record significant changes in [CHANGELOG.md](../CHANGELOG.md), current
   status in [PROJECT_STATUS.md](PROJECT_STATUS.md), criteria in
   [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md), and priorities in
   [ROADMAP.md](ROADMAP.md).
3. Avoid permanent reports for every sprint or run. Preserve unique audit
   evidence and use Git to inspect recoverable historical states.
4. Create a document only for a distinct responsibility; check references,
   sensitive data and behavior before removing or changing a source.
