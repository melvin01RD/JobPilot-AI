import { createRequire } from 'node:module';
import { expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
const old = createRequire(import.meta.url)(
  '../../QA-Job-Shortlist/scripts/rank.cjs',
);
const input = {
  keywords: ['QA'],
  skills: ['Java'],
  exclude: ['Lead'],
  remoteOnly: true,
  applied: [],
  limit: 5,
  jobs: [
    {
      title: 'QA',
      company: 'X',
      url: 'https://example.org/a',
      source: 'p',
      jobId: '1',
      mode: 'remote',
      eligibility: 'eligible',
      description: 'Java is required.',
    },
    {
      title: 'QA Lead',
      company: 'X',
      url: 'https://example.org/b',
      mode: 'remote',
    },
    { title: 'QA', company: 'X', url: 'https://example.org/c', mode: 'hybrid' },
  ],
};
it('real adapter maps remote and whole-title exclusion against the historic engine', () => {
  const before = old(input),
    after = adaptShortlist(input);
  expect(before.shortlist.map((x) => x.index)).toEqual([0]);
  expect(after.shortlist.map((x) => x.index)).toEqual([0]);
  expect(after.shortlist[0].score).toBe(100);
  expect(before.skipped.map((x) => x.reason)).toEqual([
    'excluded-title',
    'remote-unconfirmed',
  ]);
  expect(after.skipped.map((x) => x.reasons[0])).toEqual([
    'excluded-title',
    'remote-unconfirmed',
  ]);
});
it('real adapter makes raw historical IDs ambiguous instead of excluding unrelated sources', () => {
  const data = { ...input, applied: ['1'] };
  expect(old(data).shortlist).toEqual([]);
  const after = adaptShortlist(data);
  expect(after.shortlist).toHaveLength(1);
  expect(after.warnings[0].code).toBe('AMBIGUOUS_HISTORY');
});

it('C01 translates a common valid request and keeps the versioned response structure', () => {
  const data = {
    keywords: ['QA'],
    skills: ['Java'],
    jobs: [
      {
        title: 'QA',
        company: 'Example',
        url: 'https://example.org/1',
        eligibility: 'eligible',
        description: 'Java is required.',
      },
    ],
  };
  const historical = old(data);
  const actual = adaptShortlist(data);
  expect(historical.shortlist[0]).toMatchObject({ index: 0, score: 100 });
  expect(actual).toMatchObject({
    version: '1',
    shortlist: [{ index: 0, score: 100, matched: ['java'], missing: [] }],
    pending: [],
    skipped: [],
    invalid: [],
    stats: { received: 1, eligible: 1, invalid: 0, omitted: 0 },
    warnings: [],
    errors: [],
  });
});

it('C01 isolates an invalid row while retaining the valid row and its original index', () => {
  const data = {
    keywords: ['QA'],
    jobs: [
      { title: '', company: 'Example', url: 'https://example.org/1' },
      {
        title: 'QA',
        company: 'Example',
        url: 'https://example.org/2',
        eligibility: 'eligible',
      },
    ],
  };
  expect(old(data).invalid).toEqual([{ index: 0, reason: 'Invalid title' }]);
  const actual = adaptShortlist(data);
  expect(actual.shortlist.map((row) => row.index)).toEqual([1]);
  expect(actual.invalid).toEqual([
    {
      code: 'INVALID_JOB',
      message: 'Invalid job fields',
      field: 'jobs',
      index: 0,
    },
  ]);
  expect(actual.errors).toEqual([]);
  expect(actual.stats).toMatchObject({ received: 2, invalid: 1, eligible: 1 });
});

it('C01 returns a structured global error instead of the historical exception', () => {
  const data = { jobs: [] };
  expect(() => old(data)).toThrow('Invalid keywords');
  expect(adaptShortlist(data)).toEqual({
    version: '1',
    errors: [
      {
        code: 'INVALID_KEYWORDS',
        message: 'keywords must be a nonempty list',
        field: 'keywords',
      },
    ],
  });
});

it('C01 keeps unknown eligibility separate while reporting empty and omitted results', () => {
  const data = {
    keywords: ['QA'],
    limit: 1,
    jobs: [
      { title: 'QA', company: 'Example', url: 'https://example.org/1' },
      { title: 'QA', company: 'Example', url: 'https://example.org/2' },
    ],
  };
  const historical = old(data);
  const actual = adaptShortlist(data);
  expect(historical.shortlist.map((row) => row.index)).toEqual([0]);
  expect(historical.omitted).toBe(1);
  expect(actual.shortlist).toEqual([]);
  expect(actual.pending.map((row) => row.index)).toEqual([0]);
  expect(actual.stats).toMatchObject({ received: 2, pending: 2, omitted: 1 });
  expect(actual.errors).toEqual([]);
});
