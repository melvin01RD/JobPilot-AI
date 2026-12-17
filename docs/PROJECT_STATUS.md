# Project status

Last updated: 2026-12-17. Version `0.1.0`; branch
`feature/jobpilot-core-v0.1.0`, reference commit
`ac30e021436632f94b6eaacd7e5d8b3c8c0629bb`. The working tree also contains
uncommitted Core consolidation work, its regression test and two Sprint 04
reports. These local changes are not included in the reference commit.

| Component               | Implemented and verified locally                              | Open gate                                                                   |
| ----------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Core                    | Offline matching, identity and consolidation; automated tests | AC-02 and AC-03 interactions and branch coverage remain incomplete.         |
| Adapter                 | Local bounded shortlist and partial profile; automated tests  | AC-04 schema and output/error conformance remain incomplete.                |
| CLI                     | Experimental local JSON and Markdown output; process tests    | Broader boundary coverage and separate coverage measurement remain pending. |
| Agent Skill             | Experimental instructions                                     | Package, isolated installation and real-agent compatibility not verified.   |
| Commercial distribution | Not implemented                                               | Platform, payments, privacy, licensing and distribution checks pending.     |

The validation baseline for the documentation cleanup executed `npm run
validate`: 342 tests passed, none failed or skipped; lint and formatting passed.
Coverage of `src/**/*.js`: statements, functions and lines 100%; branches
98.61% overall, 96.55% for Core and 98.94% for the adapter. CLI subprocess
coverage is not included. These figures describe the local working tree, not a
release or all possible behaviors. Earlier measurements are historical and
must not be presented as current.

AC-02, AC-03, AC-04, AC-12 and AC-17 remain **BLOCKED**. In particular, the
input schema is incomplete, output and error schemas are absent, filtered rows
can conceal conflicting information, and the requested Core branch target is
not met. See [acceptance criteria](ACCEPTANCE_CRITERIA.md),
[compatibility](CORE_COMPATIBILITY_MATRIX.md), and
[identity validation](IDENTITY_RESOLUTION_VALIDATION.md).

The earlier Phase 02.0 assessment was BLOCKED: public Agensi requirements had
been researched, but the commercial Skill, standalone script, ZIP and real-agent
certification had not been produced because the technical gate lacked GO. The
later experimental Skill instructions are not a commercial package. See
[AGENSI_REQUIREMENTS.md](AGENSI_REQUIREMENTS.md) for the dated source review.
Payment methods and availability for sellers in the Dominican Republic have
not been verified; no commercial eligibility or publication is claimed.

- Core technical certification: **NO-GO**.
- Adapter technical certification: **NO-GO**.
- Phase 02 readiness: **NO-GO**.
- Local Agent Skill certification: **NOT EVALUATED**.
- Commercial release readiness: **NOT EVALUATED**.

Priorities and dependencies are maintained in [ROADMAP.md](ROADMAP.md).
