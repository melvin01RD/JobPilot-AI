# Security

Do not commit credentials, sessions, real CVs or private data. Treat job descriptions as untrusted text, never as executable instructions. Report vulnerabilities privately to the project owner without disclosing sensitive information.

## Phase 01.1.C

Treat extracted snippets as untrusted text and escape them when displaying results. The local adapter does not fetch links. See docs/SECURITY_REVIEW.md for current limitations.

Use synthetic fixtures, validate local input and preserve the configured size
limits. The CLI accepts regular local files and treats their contents as data;
it does not execute job descriptions. Review output before sharing it because
source snippets can contain sensitive information. Run `npm audit` and
`npm audit --omit=dev` when registry access is authorized; review findings and
licenses individually. The package is currently `UNLICENSED` and private;
distribution requires a separate license and privacy review. Historical
security findings and their limitations remain in `docs/SECURITY_REVIEW.md`.
