# Architecture

`rankJobs` validates candidates and jobs, applies filters, groups accepted records by provider-scoped ID or canonical URL, consolidates compatible records, scores exact normalized skill labels and sorts stably. Geographic eligibility is explicit: missing or unknown eligibility remains pending, including remote jobs. A restriction is excluded. Jobs without identity are not deduplicated. Input objects are cloned in results. No network or browser is used.

The score is matching candidate skill labels divided by distinct candidate skill labels. It does not infer synonyms, extract skills from prose, assess experience or estimate hiring probability. URLs retain non-tracking parameters; tracking removal is limited to utm_*, fbclid, gclid and msclkid.

## Phase 01.1.C

The Core groups valid, filter-accepted identities; eligible records take precedence over unknown, and contradictory restricted eligibility sends the surviving record to pending. The local adapter adds a versioned contract, bounded skill evidence, history mapping and HTTPS validation. It remains separate from the historical skill and external agents. Known identity and history edge cases remain blockers; see COMPATIBILITY_DECISIONS.md.

## Phase 01.1.D

Conflicting provider identifiers and canonical URLs are routed to review; filtered bridge rows do not link unrelated groups. The adapter checks UTF-8 payload size and supports a partial versioned profile and explicit filters. See IDENTITY_RESOLUTION_POLICY.md, RESOURCE_LIMITS.md and FILTER_PRECEDENCE.md for boundaries and unresolved cases.

The experimental CLI in `scripts/shortlist.js` reads bounded local JSON and
calls the adapter; it outputs JSON or Markdown. The adapter maps its inputs to
the Core and interprets evidence; the Core and CLI do not execute job text.
The historical `QA-Job-Shortlist` is a comparison fixture, separate from the
independent product, and must not be modified. Node 24 and ES modules are
required. Development dependencies and scripts are declared in `package.json`.
The current gate status is in [PROJECT_STATUS.md](PROJECT_STATUS.md).
