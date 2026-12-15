import { it, expect } from 'vitest';
import { rankJobs } from '../../src/index.js';
const candidate = { title: 'QA', location: 'DR', skills: ['Java', 'SQL'] };
const job = {
  title: 'QA',
  company: 'A',
  skills: ['Java'],
  provider: 'a',
  providerId: '1',
  eligibility: 'eligible',
};
it('ranks, deduplicates, reports and keeps inputs unchanged', () => {
  const input = [
    job,
    { ...job },
    { ...job, providerId: '2', skills: ['Java', 'SQL'] },
    { ...job, providerId: '3', eligibility: 'unknown' },
    { ...job, providerId: '4', eligibility: 'restricted' },
    {},
  ];
  const before = structuredClone(input);
  const result = rankJobs(candidate, input);
  expect(input).toEqual(before);
  expect(result.ranked.map((x) => x.match.score)).toEqual([100, 50]);
  expect(result.pending).toHaveLength(1);
  expect(result.stats).toMatchObject({
    received: 6,
    valid: 5,
    duplicates: 1,
    invalid: 1,
  });
});
it('handles invalid input and limits', () => {
  expect(() => rankJobs({}, [])).toThrow();
  expect(() => rankJobs(candidate, null)).toThrow();
  expect(() => rankJobs(candidate, [], { limit: -1 })).toThrow();
  expect(() => rankJobs(candidate, [], { titles: 'QA' })).toThrow();
  expect(rankJobs(candidate, [job], { limit: 0 }).ranked).toEqual([]);
  expect(rankJobs(candidate, []).stats.received).toBe(0);
});
