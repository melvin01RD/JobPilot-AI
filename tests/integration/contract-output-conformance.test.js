import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { describe, expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const schema = JSON.parse(
  readFileSync(
    new URL(
      '../../src/contracts/shortlist-output-v1.schema.json',
      import.meta.url,
    ),
  ),
);
const validate = new Ajv({ allErrors: true, strictKeywords: true }).compile(
  schema,
);
const job = {
  title: 'QA Engineer',
  company: 'Example',
  source: 'board',
  jobId: '1',
  eligibility: 'eligible',
  mode: 'remote',
  requirements: ['Java'],
};
const base = { jobs: [job], keywords: ['QA'], skills: ['Java'] };

describe('TC-JP-AC04-055 output variants', () => {
  it.each([
    [
      'multiple ranked results',
      { ...base, jobs: [job, { ...job, jobId: '2' }] },
      (r) => expect(r.shortlist).toHaveLength(2),
    ],
    [
      'no matching title',
      { ...base, keywords: ['Developer'] },
      (r) => expect(r.skipped[0].reasons).toContain('no-title-match'),
    ],
    [
      'partially invalid',
      { ...base, jobs: [job, null] },
      (r) => {
        expect(r.shortlist).toHaveLength(1);
        expect(r.invalid[0].index).toBe(1);
      },
    ],
    [
      'all rows invalid',
      { ...base, jobs: [null, 42] },
      (r) => expect(r.invalid).toHaveLength(2),
    ],
    [
      'unknown eligibility',
      { ...base, jobs: [{ ...job, eligibility: 'unknown' }] },
      (r) => expect(r.pending[0].eligibility).toBe('unknown'),
    ],
    [
      'conflicting identity',
      { ...base, jobs: [job, { ...job, company: 'Other' }] },
      (r) => expect(r.pending[0].warnings).toContain('IDENTITY_CONFLICT'),
    ],
    [
      'duplicates and provenance',
      { ...base, jobs: [job, { ...job, location: 'Madrid' }] },
      (r) => {
        expect(r.stats.duplicates).toBe(1);
        expect(r.shortlist[0].sourceIndexes).toEqual([0, 1]);
      },
    ],
    [
      'scoped history',
      { ...base, applied: [{ source: 'board', jobId: '1' }] },
      (r) => expect(r.skipped[0].reasons).toContain('previously processed'),
    ],
    [
      'ambiguous history',
      { ...base, applied: ['1'] },
      (r) => expect(r.warnings[0].code).toBe('AMBIGUOUS_HISTORY'),
    ],
    [
      'excluded title',
      { ...base, exclude: ['QA'] },
      (r) => expect(r.skipped[0].reasons).toContain('excluded-title'),
    ],
    [
      'multiple global errors',
      { jobs: {}, keywords: [], limit: 0 },
      (r) =>
        expect(r.errors.map((e) => e.code)).toEqual(
          expect.arrayContaining([
            'INVALID_JOBS',
            'INVALID_KEYWORDS',
            'INVALID_LIMIT',
          ]),
        ),
    ],
  ])('%s', (_name, request, assertion) => {
    const response = adaptShortlist(request);
    assertion(response);
    expect(validate(response), JSON.stringify(validate.errors)).toBe(true);
  });

  it('rejects incompatible null scores and display scores', () => {
    const response = adaptShortlist(base);
    expect(validate(response)).toBe(true);
    const altered = structuredClone(response);
    altered.shortlist[0].displayScore = null;
    expect(validate(altered)).toBe(false);
    const inverse = structuredClone(response);
    inverse.shortlist[0].score = null;
    expect(validate(inverse)).toBe(false);
  });

  it('validates depth errors produced from JSON data', () => {
    let nested = {};
    for (let i = 0; i < 25; i++) nested = { nested };
    const response = adaptShortlist({ ...base, nested });
    expect(response.errors[0].code).toBe('INVALID_JSON');
    expect(validate(response), JSON.stringify(validate.errors)).toBe(true);
  });
});
