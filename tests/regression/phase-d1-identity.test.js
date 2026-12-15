import { expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';

const candidate = { title: 'QA', location: 'Remote', skills: [] };
const row = (company, providerId, url) => ({
  title: 'QA',
  company,
  skills: [],
  eligibility: 'eligible',
  provider: 'source',
  providerId,
  url: `https://example.com/${url}`,
});
const permutations = (values) =>
  values.length < 2
    ? [values]
    : values.flatMap((value, i) =>
        permutations(values.filter((_, j) => i !== j)).map((rest) => [
          value,
          ...rest,
        ]),
      );

it('TC-D1-ID-001 preserves every conflicting row in a four-node chain for every order', () => {
  const jobs = [
    row('A', '1', 'a'),
    row('B', '1', 'b'),
    row('C', '2', 'b'),
    row('D', '2', 'c'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order);
    expect(result.pending.map((item) => item.job.company).sort()).toEqual([
      'A',
      'B',
      'C',
      'D',
    ]);
    expect(
      result.pending.every((item) =>
        item.warnings.includes('IDENTITY_CONFLICT'),
      ),
    ).toBe(true);
    expect(result.stats).toMatchObject({
      received: 4,
      duplicates: 0,
      excluded: 0,
      pending: 4,
    });
  }
});

it('TC-D1-ID-002 does not propagate confirmed history through an ambiguous chain', () => {
  const jobs = [row('A', '1', 'a'), row('B', '1', 'b'), row('C', '2', 'b')];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order, {
      processedKeys: ['url:https://example.com/a'],
    });
    expect(result.pending.map((item) => item.job.company).sort()).toEqual([
      'B',
      'C',
    ]);
    expect(result.excluded.map((item) => order[item.index].company)).toEqual([
      'A',
    ]);
    expect(result.stats).toMatchObject({
      received: 3,
      duplicates: 0,
      excluded: 1,
      pending: 2,
    });
  }
});

it('TC-D1-ID-003 preserves a conflicting identity cycle for every order', () => {
  const jobs = [
    row('A', '1', 'a'),
    row('B', '1', 'b'),
    row('C', '2', 'b'),
    row('D', '2', 'a'),
  ];
  for (const order of permutations(jobs)) {
    const result = rankJobs(candidate, order);
    expect(result.pending.map((item) => item.job.company).sort()).toEqual([
      'A',
      'B',
      'C',
      'D',
    ]);
    expect(
      result.pending.every((item) =>
        item.warnings.includes('IDENTITY_CONFLICT'),
      ),
    ).toBe(true);
    expect(result.stats).toMatchObject({
      received: 4,
      duplicates: 0,
      excluded: 0,
      pending: 4,
    });
  }
});
