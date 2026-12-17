import { expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const candidate = { title: 'QA', location: 'Remote', skills: ['Java'] };
const row = (company, provider, providerId, path, extra = {}) => ({
  title: 'QA',
  company,
  provider,
  providerId,
  url: `https://example.org/${path}`,
  skills: ['Java'],
  eligibility: 'eligible',
  ...extra,
});
const permutations = (values) =>
  values.length < 2
    ? [values]
    : values.flatMap((v, i) =>
        permutations(values.filter((_, j) => i !== j)).map((rest) => [
          v,
          ...rest,
        ]),
      );

it('ID-012 related cycles remain pending without losing rows in bounded permutations', () => {
  const jobs = [
    row('A', 'p', '1', 'a'),
    row('B', 'p', '1', 'b'),
    row('C', 'p', '2', 'b'),
    row('D', 'p', '2', 'a'),
    row('E', 'p', '3', 'a'),
    row('F', 'p', '3', 'b'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order);
    expect(result.pending.map((x) => x.job.company).sort()).toEqual([
      'A',
      'B',
      'C',
      'D',
      'E',
      'F',
    ]);
    expect(
      result.pending.every((x) => x.warnings.includes('IDENTITY_CONFLICT')),
    ).toBe(true);
    expect(result.stats.duplicates).toBe(0);
  }
});

it('ID-014/015 ambiguous bridge does not propagate history or restriction in any order', () => {
  const jobs = [
    row('A', 'p', '1', 'a'),
    row('B', 'p', '1', 'b', { eligibility: 'restricted' }),
    row('C', 'p', '2', 'b'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order, {
      processedKeys: ['url:https://example.org/a'],
    });
    expect(result.pending.map((x) => x.job.company)).toEqual(['C']);
    expect(result.pending[0].warnings).toContain('IDENTITY_CONFLICT');
    expect(result.excluded.map((x) => order[x.index].company).sort()).toEqual([
      'A',
      'B',
    ]);
    expect(result.stats.duplicates).toBe(0);
  }
});

it('ID-016 provider-specific conflicts remain pending across a shared URL bridge', () => {
  const jobs = [
    row('A', 'p', '1', 'a'),
    row('B', 'q', '1', 'a'),
    row('C', 'q', '1', 'b'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order);
    expect(result.pending.map((x) => x.job.company).sort()).toEqual([
      'A',
      'B',
      'C',
    ]);
    expect(result.stats.duplicates).toBe(0);
  }
});

it('ID-023 rejected bridge cannot propagate history or restriction through a filter', () => {
  const jobs = [
    row('A', 'p', '1', 'a'),
    row('B', 'p', '1', 'b', { title: 'Sales', eligibility: 'restricted' }),
    row('C', 'p', '2', 'b'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order, {
      titles: ['QA'],
      processedKeys: ['url:https://example.org/a'],
    });
    expect(result.ranked.map((x) => x.job.company)).toEqual(['C']);
    expect(result.excluded.map((x) => order[x.index].company).sort()).toEqual([
      'A',
      'B',
    ]);
  }
});

it('ID-024/025 adapter calls preserve inputs and repeat exactly with scoped and ambiguous history', () => {
  const input = {
    keywords: ['QA'],
    skills: ['Java'],
    applied: ['1', { source: 'p', jobId: '2' }],
    jobs: [
      {
        title: 'QA',
        company: 'A',
        source: 'p',
        jobId: '1',
        url: 'https://example.org/a',
        eligibility: 'eligible',
      },
      {
        title: 'QA',
        company: 'B',
        source: 'p',
        jobId: '2',
        url: 'https://example.org/b',
        eligibility: 'eligible',
      },
    ],
  };
  const before = structuredClone(input);
  const first = adaptShortlist(input);
  expect(adaptShortlist(input)).toEqual(first);
  expect(input).toEqual(before);
  expect(first.warnings.map((x) => x.code)).toContain('AMBIGUOUS_HISTORY');
  expect(first.shortlist.map((x) => x.company)).toEqual(['A']);
  expect(first.skipped[0].index).toBe(1);
});

it('ID-022 retains contradictory employers for the same identity for review in either order', () => {
  const jobs = [
    row('Employer A', 'p', '1', 'a'),
    row('Employer B', 'p', '1', 'a'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order);
    expect(result.ranked).toHaveLength(0);
    expect(result.pending.map((x) => x.job.company).sort()).toEqual([
      'Employer A',
      'Employer B',
    ]);
    expect(
      result.pending.every((x) => x.warnings.includes('IDENTITY_CONFLICT')),
    ).toBe(true);
    expect(result.stats.duplicates).toBe(0);
  }
});

it('ID-021 normalizes superficial employer differences and preserves complementary description', () => {
  const jobs = [
    row('Example Co', 'p', '1', 'a'),
    row(' example co ', 'p', '1', 'a', { description: 'additional context' }),
  ];
  const before = structuredClone(jobs);
  const result = rankJobs(candidate, jobs);
  expect(result.ranked).toHaveLength(1);
  expect(result.ranked[0].job).toEqual({
    ...jobs[0],
    description: 'additional context',
  });
  expect(result.ranked[0].provenance.fieldOrigins.description).toEqual([1]);
  expect(result.excluded[0]).toEqual({ index: 1, reasons: ['duplicate'] });
  expect(jobs).toEqual(before);
});

it('ID-022 adapter exposes employer conflicts', () => {
  const jobs = [
    {
      title: 'QA',
      company: 'A',
      source: 'p',
      jobId: '1',
      url: 'https://example.org/a',
      eligibility: 'eligible',
    },
    {
      title: 'QA',
      company: 'B',
      source: 'p',
      jobId: '1',
      url: 'https://example.org/a',
      eligibility: 'eligible',
    },
  ];
  const result = adaptShortlist({ keywords: ['QA'], jobs });
  expect(result.pending.map((x) => x.company).sort()).toEqual(['A', 'B']);
  expect(
    result.pending.every((x) => x.warnings.includes('IDENTITY_CONFLICT')),
  ).toBe(true);
});
