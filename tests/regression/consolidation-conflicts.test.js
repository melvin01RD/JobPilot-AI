import { expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const candidate = { title: 'QA', location: 'Remote', skills: [] };
const job = {
  title: 'QA Engineer',
  company: 'Example',
  skills: [],
  provider: 'p',
  providerId: '1',
  eligibility: 'eligible',
  modality: 'remote',
  location: 'Madrid',
};

it.each([
  ['title', 'Sales Manager'],
  ['modality', 'onsite'],
  ['location', 'Tokyo'],
])(
  'MERGE conflict in %s keeps both records for review in either order',
  (field, value) => {
    for (const rows of [
      [job, { ...job, [field]: value }],
      [{ ...job, [field]: value }, job],
    ]) {
      const before = structuredClone(rows);
      const result = rankJobs(candidate, rows);
      expect(result.ranked).toEqual([]);
      expect(result.pending).toHaveLength(2);
      expect(
        result.pending.every((item) =>
          item.warnings.includes('IDENTITY_CONFLICT'),
        ),
      ).toBe(true);
      expect(rows).toEqual(before);
    }
  },
);

it('equivalent titles and an unknown modality do not create a conflict', () => {
  const result = rankJobs(candidate, [
    job,
    { ...job, title: '  qa ENGINEER ', modality: 'unknown' },
  ]);
  expect(result.ranked).toHaveLength(1);
  expect(result.stats.duplicates).toBe(1);
});

it('adapter reports conflicting modes as pending instead of recommending either', () => {
  const base = {
    title: 'QA Engineer',
    company: 'Example',
    source: 'p',
    jobId: '1',
    url: 'https://example.org/a',
    eligibility: 'eligible',
  };
  const result = adaptShortlist({
    keywords: ['QA'],
    jobs: [
      { ...base, mode: 'remote' },
      { ...base, mode: 'onsite' },
    ],
  });
  expect(result.shortlist).toEqual([]);
  expect(result.pending).toHaveLength(2);
  expect(
    result.pending.every((row) => row.warnings.includes('IDENTITY_CONFLICT')),
  ).toBe(true);
});

it('adapter retains different mandatory requirements for human review', () => {
  const base = {
    title: 'QA',
    company: 'Example',
    source: 'p',
    jobId: '1',
    url: 'https://example.org/a',
    eligibility: 'eligible',
  };
  const result = adaptShortlist({
    keywords: ['QA'],
    skills: ['Java'],
    jobs: [
      { ...base, requirements: ['Java'] },
      { ...base, requirements: ['SQL'] },
    ],
  });
  expect(result.shortlist).toEqual([]);
  expect(result.pending).toHaveLength(2);
  expect(
    result.pending.every((row) => row.warnings.includes('IDENTITY_CONFLICT')),
  ).toBe(true);
});
