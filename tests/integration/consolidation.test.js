import { expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const base = {
  title: 'QA Engineer',
  company: 'Example',
  source: 'manual',
  jobId: '123',
  eligibility: 'eligible',
};
it('AC03-004/008/014/016 consolidates complementary requirements for actual matching in either order', () => {
  const jobs = [
    { ...base, mode: 'remote', location: 'Dominican Republic' },
    { ...base, requirements: ['JavaScript'] },
  ];
  const before = structuredClone(jobs);
  for (const order of [jobs, [...jobs].reverse()]) {
    const result = adaptShortlist({
      keywords: ['QA'],
      skills: ['JavaScript'],
      jobs: order,
    });
    expect(result.shortlist).toHaveLength(1);
    expect(result.shortlist[0]).toMatchObject({
      mode: 'remote',
      location: 'Dominican Republic',
      score: 100,
      matched: ['javascript'],
    });
    expect(result.shortlist[0].sourceIndexes).toEqual([0, 1]);
    expect(result.shortlist[0].fieldOrigins.evidence).toEqual([
      order[0].requirements ? 0 : 1,
    ]);
  }
  expect(jobs).toEqual(before);
});

it('AC03-006/007 consolidates four compatible records without mutating inputs', () => {
  const jobs = [
    { ...base },
    { ...base, location: 'Madrid' },
    { ...base, mode: 'remote' },
    { ...base, requirements: ['JavaScript'] },
  ];
  const before = structuredClone(jobs);
  const result = adaptShortlist({
    keywords: ['QA'],
    skills: ['JavaScript'],
    jobs,
  });
  expect(result.shortlist[0]).toMatchObject({
    location: 'Madrid',
    mode: 'remote',
    score: 100,
    sourceIndexes: [0, 1, 2, 3],
  });
  expect(jobs).toEqual(before);
});

it('AC03-023 does not recommend a restricted offer with unknown duplicate', () => {
  const result = adaptShortlist({
    keywords: ['QA'],
    jobs: [
      { ...base, eligibility: 'restricted' },
      { ...base, eligibility: 'unknown' },
    ],
  });
  expect(result.shortlist).toEqual([]);
});

it('AC03-025 distinguishes omitted requirements from an explicitly empty list', () => {
  const result = adaptShortlist({
    keywords: ['QA'],
    jobs: [
      { ...base, requirements: [] },
      { ...base, requirements: ['JavaScript'] },
    ],
  });
  expect(result.shortlist).toEqual([]);
  expect(result.pending).toHaveLength(2);
  expect(result.pending[0].conflictingFields).toContain('requirements');
});

it('AC03-015 retains differing descriptions for review', () => {
  const result = adaptShortlist({
    keywords: ['QA'],
    jobs: [
      { ...base, description: 'Java required' },
      { ...base, description: 'SQL required' },
    ],
  });
  expect(result.shortlist).toEqual([]);
  expect(result.pending).toHaveLength(2);
  expect(result.pending[0].conflictingFields).toContain('description');
});

it('AC03-014 records all origins for equivalent complementary locations', () => {
  const result = adaptShortlist({
    keywords: ['QA'],
    jobs: [
      { ...base },
      { ...base, location: 'Madrid' },
      { ...base, location: ' madrid ' },
    ],
  });
  expect(result.shortlist[0].fieldOrigins.location).toEqual([1, 2]);
  expect(result.shortlist[0].sourceIndexes).toEqual([0, 1, 2]);
});

it('AC03-009 does not hide a modality conflict behind remoteOnly', () => {
  const jobs = [
    { ...base, mode: 'remote' },
    { ...base, mode: 'onsite' },
  ];
  const result = adaptShortlist({ keywords: ['QA'], remoteOnly: true, jobs });
  expect(result.shortlist).toEqual([]);
  expect(
    result.pending.some((x) => x.warnings.includes('IDENTITY_CONFLICT')),
  ).toBe(true);
});
