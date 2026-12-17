import { it, expect, describe } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
const j = {
  title: 'QA',
  company: 'X',
  url: 'https://example.org/a',
  description: 'Java required',
  eligibility: 'eligible',
};
const base = { jobs: [j], keywords: ['QA'], skills: ['Java'] };
const codes = (x) => x.errors.map((e) => e.code);
describe('phase C adapter validation', () => {
  it.each([
    [{ keywords: [] }, 'INVALID_KEYWORDS'],
    [{ skills: 'Java' }, 'INVALID_SKILLS'],
    [{ exclude: [null] }, 'INVALID_EXCLUDE'],
    [{ applied: 'id' }, 'INVALID_HISTORY'],
    [{ remoteOnly: 'true' }, 'INVALID_REMOTE'],
    [{ limit: 1.5 }, 'INVALID_LIMIT'],
    [{ jobs: null }, 'INVALID_JOBS'],
  ])('validates global fields %#', (p, code) =>
    expect(codes(adaptShortlist({ ...base, ...p }))).toContain(code),
  );
  it.each([
    [null, 'INVALID_HISTORY'],
    [{}, 'INVALID_HISTORY'],
    [{ source: 'x', jobId: '' }, 'INVALID_HISTORY'],
    ['https://user:pass@example.org', 'INVALID_HISTORY'],
  ])('validates history %#', (v, code) =>
    expect(codes(adaptShortlist({ ...base, applied: [v] }))).toContain(code),
  );
  it.each([
    [null, 'INVALID_JOB'],
    [{}, 'INVALID_JOB'],
    [{ ...j, mode: 'other' }, 'INVALID_JOB'],
    [{ ...j, eligibility: 'other' }, 'INVALID_JOB'],
    [{ ...j, description: null }, 'INVALID_JOB'],
    [{ ...j, requirements: [''] }, 'INVALID_JOB'],
    [{ ...j, location: 42 }, 'INVALID_JOB'],
    [{ ...j, source: '' }, 'INVALID_SOURCE'],
    [{ ...j, jobId: {} }, 'INVALID_ID'],
    [{ ...j, url: undefined }, 'MISSING_IDENTITY'],
  ])('isolates malformed row %#', (row, code) => {
    const r = adaptShortlist({ ...base, jobs: [row, j] });
    expect(r.invalid[0].code).toBe(code);
    expect(r.shortlist).toHaveLength(1);
  });
  it('scoped numeric history uses normalized ID', () => {
    const r = adaptShortlist({
      ...base,
      applied: [{ source: 'x', jobId: 12 }],
      jobs: [{ ...j, source: 'x', jobId: 12 }],
    });
    expect(r.skipped[0].reasons).toContain('previously processed');
  });
  it('filters whole title exclusions only', () => {
    const r = adaptShortlist({
      ...base,
      exclude: ['Lead'],
      jobs: [
        { ...j, title: 'QA Lead' },
        { ...j, title: 'QA Leader', url: 'https://example.org/b' },
      ],
    });
    expect(r.skipped[0].reasons).toEqual(['excluded-title']);
    expect(r.shortlist[0].index).toBe(1);
  });
  it('filters whole title keywords', () => {
    const r = adaptShortlist({
      ...base,
      jobs: [{ ...j, title: 'Qatar Engineer' }],
    });
    expect(r.skipped[0].reasons).toEqual(['no-title-match']);
  });
  it('returns duplicate count and stable omission counts', () => {
    const jobs = [j, { ...j }, { ...j, url: 'https://example.org/b' }];
    const r = adaptShortlist({ ...base, jobs, limit: 1 });
    expect(r.stats).toMatchObject({
      received: 3,
      duplicates: 1,
      eligible: 2,
      omitted: 1,
      skipped: 1,
    });
  });
  it('does not accept an empty provider identifier', () => {
    const r = adaptShortlist({ ...base, jobs: [{ ...j, jobId: '' }] });
    expect(r.invalid[0].code).toBe('INVALID_ID');
  });
  it('flags ambiguous language and keeps optional skills out of score', () => {
    const r = adaptShortlist({
      ...base,
      jobs: [{ ...j, description: 'Java is useful. Python is optional.' }],
    });
    expect(r.shortlist[0].score).toBeNull();
    expect(r.shortlist[0].reviewRequired).toBe(true);
    expect(r.shortlist[0].evidence.map((x) => x.kind)).toEqual([
      'ambiguous',
      'preferred',
    ]);
  });
  it('normalizes an explicit Node.js alias', () => {
    const r = adaptShortlist({
      ...base,
      skills: ['nodejs'],
      jobs: [{ ...j, description: 'Node.js is required' }],
    });
    expect(r.shortlist[0].score).toBe(100);
  });
});
it('conflicting required and negated evidence is not scored and needs review', () => {
  const r = adaptShortlist({
    ...base,
    jobs: [{ ...j, description: 'Java is required. Java is not required.' }],
  });
  expect(r.shortlist[0].score).toBeNull();
  expect(r.shortlist[0].reviewRequired).toBe(true);
});
it('removes legacy tracking parameters while preserving functional ones', () => {
  const r = adaptShortlist({
    ...base,
    jobs: [{ ...j, url: 'https://example.org/a?id=1&trk=x&trackingId=y' }],
  });
  expect(r.shortlist[0].url).toBe('https://example.org/a?id=1');
});
it('accepts provider ID without URL and reports null URL', () => {
  const r = adaptShortlist({
    ...base,
    jobs: [{ ...j, url: undefined, source: 'x', jobId: '1' }],
  });
  expect(r.shortlist[0].url).toBeNull();
});
it('preserves input ordering for multiple pending jobs', () => {
  const jobs = [
    { ...j, eligibility: 'unknown' },
    { ...j, eligibility: 'unknown', url: 'https://example.org/b' },
  ];
  const r = adaptShortlist({ ...base, jobs });
  expect(r.pending.map((x) => x.index)).toEqual([0, 1]);
});
it('reports multiple invalid rows in input order', () => {
  const r = adaptShortlist({ ...base, jobs: [null, {}, j] });
  expect(r.invalid.map((x) => x.index)).toEqual([0, 1]);
  expect(r.shortlist[0].index).toBe(2);
});
it('does not score no Java experience required', () => {
  const r = adaptShortlist({
    ...base,
    jobs: [{ ...j, description: 'No Java experience required' }],
  });
  expect(r.shortlist[0].score).toBeNull();
  expect(r.shortlist[0].evidence[0].kind).toBe('not required');
});
it('marks mixed polarity in one clause ambiguous', () => {
  const r = adaptShortlist({
    ...base,
    jobs: [
      { ...j, description: 'Java is not required and Python is mandatory' },
    ],
  });
  expect(r.shortlist[0].score).toBeNull();
  expect(r.shortlist[0].reviewRequired).toBe(true);
});
