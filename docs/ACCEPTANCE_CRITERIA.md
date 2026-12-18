# Acceptance criteria index

The exact original criterion definitions and priorities were not located in
the checked-in documentation. The labels below summarize the historical
evaluation in [PHASE_01_1_D_REPORT.md](PHASE_01_1_D_REPORT.md); they are not
substitutes for approved wording or full acceptance conditions. Recover and
review the originals before certifying a criterion. Historical PASSED states
there describe that earlier evaluation, not an independent current audit.

| ID                                                                              | Historical evaluation subject          | Current state | Evidence and remaining work                                                                                                      | Recovery |
| ------------------------------------------------------------------------------- | -------------------------------------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------- |
| AC-01                                                                           | Compatibility decisions                | NOT_TESTED    | [COMPATIBILITY_DECISIONS.md](COMPATIBILITY_DECISIONS.md); recover original conditions.                                           | PARTIAL  |
| AC-02                                                                           | Historical compatibility               | BLOCKED       | [CORE_COMPATIBILITY_MATRIX.md](CORE_COMPATIBILITY_MATRIX.md); C01 conformance and individual evidence remain incomplete.         | PARTIAL  |
| AC-03                                                                           | Identity and consolidation             | BLOCKED       | [IDENTITY_RESOLUTION_VALIDATION.md](IDENTITY_RESOLUTION_VALIDATION.md); interactions of filters, history and eligibility remain. | PARTIAL  |
| AC-04                                                                           | Contracts                              | BLOCKED       | [ADAPTER_CONTRACT.md](ADAPTER_CONTRACT.md); complete schemas and conformance tests.                                              | PARTIAL  |
| AC-05                                                                           | Core API preservation                  | NOT_TESTED    | Historical evaluation references `src/index.js`; recover conditions and reevaluate.                                              | PARTIAL  |
| AC-06                                                                           | Historical reference integrity         | NOT_TESTED    | [SPRINT_04_BASELINE.md](SPRINT_04_BASELINE.md) records one hash; complete original integrity checks.                             | PARTIAL  |
| AC-07                                                                           | Historical suite                       | NOT_TESTED    | `tests/regression/differential.test.js`; verify original conditions.                                                             | PARTIAL  |
| AC-08                                                                           | New cases                              | NOT_TESTED    | [TEST_CASES.md](TEST_CASES.md); verify original conditions.                                                                      | PARTIAL  |
| AC-09                                                                           | Coverage                               | NOT_TESTED    | [TESTING.md](TESTING.md); Core branch target is unmet.                                                                           | PARTIAL  |
| AC-10                                                                           | Repeated validation                    | NOT_TESTED    | Verify original conditions and current consecutive executions.                                                                   | PARTIAL  |
| AC-11                                                                           | Lint and formatting                    | NOT_TESTED    | `npm run validate`; recover and check original conditions.                                                                       | PARTIAL  |
| AC-12                                                                           | Full regression                        | BLOCKED       | [PROJECT_STATUS.md](PROJECT_STATUS.md); complete contract, CLI, security and performance matrix.                                 | PARTIAL  |
| AC-13                                                                           | Security and limits                    | NOT_TESTED    | [SECURITY_REVIEW.md](SECURITY_REVIEW.md) and [RESOURCE_LIMITS.md](RESOURCE_LIMITS.md); update risk review.                       | PARTIAL  |
| AC-14                                                                           | Performance                            | NOT_TESTED    | [PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md); establish comparable current measurements.                                       | PARTIAL  |
| AC-15                                                                           | Immutability and synthetic data        | NOT_TESTED    | `tests/regression/sprint-04-consolidation.test.js`; verify original conditions.                                                  | PARTIAL  |
| AC-16                                                                           | Offline operation and privacy          | NOT_TESTED    | [SECURITY.md](../SECURITY.md); verify original conditions.                                                                       | PARTIAL  |
| AC-17                                                                           | Documentation and traceability         | BLOCKED       | Complete reconciliation and evidence for all requirements.                                                                       | PARTIAL  |
| AC-18                                                                           | Test traceability                      | NOT_TESTED    | [TRACEABILITY_MATRIX.md](TRACEABILITY_MATRIX.md); verify original conditions.                                                    | PARTIAL  |
| AC-19                                                                           | Separation from commercial integration | NOT_TESTED    | [SKILL_DISTRIBUTION.md](SKILL_DISTRIBUTION.md); verify original conditions.                                                      | PARTIAL  |
| AC-20                                                                           | No unauthorized remote writes          | NOT_TESTED    | Historical assessment in [PHASE_01_1_D_REPORT.md](PHASE_01_1_D_REPORT.md); verify original conditions.                           | PARTIAL  |
| The five blocked criteria are P0 for AC-02/03/04 and P1 for AC-12/17 in the     |
| Sprint 04 request. Priorities for the remaining original criteria have not been |
| recovered. Current gates and coverage are recorded in                           |
| [PROJECT_STATUS.md](PROJECT_STATUS.md). Do not promote a criterion to PASSED    |
| solely because a general suite passes.                                          |

## Recovery provenance and limits

All 20 entries are **PARTIAL**: a historical evaluation associates each ID
with a subject and evidence, but neither its original approved definition nor
its complete original pass conditions or priority were found. `NOT_TESTED`
and `BLOCKED` above are the existing current states; recovery status is a
separate assessment and does not change them.

The earliest ID-bearing material found in the local Git history is commit
`3822c6c`: `docs/PHASE_01_1_D_REPORT.md` associates all 20 IDs with historical
results and `docs/P0_RESOLUTION_MATRIX.md` summarizes the five blockers.
The deleted `docs/PHASE_01_1_C_REPORT.md` in that commit lists the earlier
15 PASSED and five BLOCKED, without the original definitions. It can be read
with `git show 3822c6c:docs/PHASE_01_1_C_REPORT.md`. Historical PASSED results
do not override the current states above. `git log --all` and searches through
the local documentation history found no earlier approved source of the full
criteria. Acceptance cases in [ACCEPTANCE_TESTS.md](ACCEPTANCE_TESTS.md) have
their own TC and C identifiers; their priority is not an original AC priority.

## Later Sprint 04 acceptance conditions

The user's Sprint 04 request in this conversation supplies the conditions
below for that later remediation. It explicitly requires preserving any
additional original obligations; it does not establish that these are the
complete original definitions. The earlier phase-D report is evidence of a
historical assessment, not authority to rewrite the later request. Tests below
are related evidence, not proof of complete conformance or new executions.

| Criterion                         | Sprint 04 priority | Conditions stated in the later request                                                                                                                                                                  | Related evidence and missing original information                                                                                                                                                                                               |
| --------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Historical compatibility          | P0                 | Analyze the nine high-severity differences individually; demonstrate C01 contract conformance; justify intentional differences; resolve in-scope critical Core and adapter incompatibilities.           | `tests/regression/differential.test.js`, `tests/integration/adapter-compatibility.test.js`, and [CORE_COMPATIBILITY_MATRIX.md](CORE_COMPATIBILITY_MATRIX.md). Original scope, approval wording and any additional requirements are unavailable. |
| Identity and consolidation        | P0                 | Verify consolidation, contradictory identities, history and eligibility, traceability, and applicable interaction and permutation tests; no known improper merges.                                      | `tests/regression/phase-d1-identity.test.js`, `tests/integration/consolidation.test.js`, and [IDENTITY_RESOLUTION_VALIDATION.md](IDENTITY_RESOLUTION_VALIDATION.md). Original business rules and complete pass conditions are unavailable.      |
| Input, output and error contracts | P0                 | Complete and validate input, output and error schemas, demonstrate runtime conformance, document and test rules outside schema, and preserve row-level errors.                                          | `tests/acceptance/phase-d1-configuration.test.js`, `tests/acceptance/phase-d1-profile.test.js`, and [ADAPTER_CONTRACT.md](ADAPTER_CONTRACT.md). The original contract and its full approval conditions are unavailable.                         |
| Full regression and QA            | P1                 | Execute applicable regression without failures or unjustified skips, satisfy existing thresholds, pass lint and format, obtain two consistent final validations, and document performance and security. | [TESTING.md](TESTING.md), `tests/regression/` and `tests/integration/shortlist-cli.test.js`. The original regression scope and thresholds are not established by the historical assessment.                                                     |
| Documentation and traceability    | P1                 | Reconcile current documentation, verify examples, establish complete traceability, reflect verified status in the roadmap, and avoid unsupported certification claims.                                  | [TRACEABILITY_MATRIX.md](TRACEABILITY_MATRIX.md) and [PROJECT_STATUS.md](PROJECT_STATUS.md). The original documentation scope and exact traceability obligations remain unknown.                                                                |

The phase-D historical report treated these five as BLOCKED and the other 15
as PASSED for that earlier phase. The current index retains the later
NOT_TESTED states for those 15. The C16 row in the compatibility matrix records
an earlier unresolved agent-parity decision; its subsequent section records a
later decision to separate conversational responsibilities from Core
certification. Neither decision proves Agent Skill compatibility.
