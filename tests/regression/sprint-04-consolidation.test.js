import { expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';

it('preserves complementary core skills and their origins regardless of input order', () => {
  const candidate = {
    title: 'QA',
    location: 'Remote',
    skills: ['Java', 'SQL'],
  };
  const base = {
    title: 'QA',
    company: 'Example',
    provider: 'p',
    providerId: '1',
    eligibility: 'eligible',
  };
  const rows = [
    { ...base, skills: ['Java'] },
    { ...base, skills: ['SQL'] },
  ];
  const original = structuredClone(rows);
  for (const jobs of [rows, [...rows].reverse()]) {
    const result = rankJobs(candidate, jobs);
    expect(result.ranked[0].match.score).toBe(100);
    expect(result.ranked[0].provenance.fieldOrigins.skills).toEqual([0, 1]);
  }
  expect(rows).toEqual(original);
});
