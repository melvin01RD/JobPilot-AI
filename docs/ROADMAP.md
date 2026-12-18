# Roadmap

The current gate decisions and evidence are in [PROJECT_STATUS.md](PROJECT_STATUS.md).
States describe planned work, not a release authorization.

| Priority | Work                                                                                       | State       | Dependency                                                        |
| -------- | ------------------------------------------------------------------------------------------ | ----------- | ----------------------------------------------------------------- |
| P0       | Complete input, output and error contracts and runtime conformance (AC-04, C01).           | Blocked     | Define schema/runtime boundaries and row-level errors.            |
| P0       | Verify identity, consolidation, filtered conflicts, history and eligibility (AC-03).       | In Progress | Resolve observed gaps and exercise interactions and permutations. |
| P0       | Resolve and individually verify high-severity historical differences (AC-02).              | Blocked     | AC-03 and AC-04 evidence.                                         |
| P1       | Complete regression, CLI coverage, security and reproducible performance evidence (AC-12). | Blocked     | Stable contracts and identity behavior.                           |
| P1       | Reconcile documentation and traceability (AC-17).                                          | In Progress | Verified behavior and criterion-level evidence.                   |
| P2       | Validate the experimental Agent Skill with real supported agents and isolated packaging.   | Deferred    | Core and adapter gates.                                           |
| P3       | Evaluate marketplace distribution, payment and commercial release.                         | Deferred    | Technical gates, privacy, licensing and platform validation.      |

The offline Core, adapter and local CLI are implemented as prototypes; their
certification remains blocked. Conversational follow-ups remain unverified:
S03-C16-01 (understand requests and ask for missing data), S03-C16-02 (present
and explain results in the requested language), and S03-C16-03 (truthful drafts
and human review when authorized). No automatic applications are planned by
these entries.
