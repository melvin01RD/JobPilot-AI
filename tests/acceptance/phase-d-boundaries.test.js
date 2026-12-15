import { describe, it, expect } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
const job = {
  title: 'QA',
  company: 'Synthetic',
  url: 'https://example.org/a',
  source: 'a',
  jobId: '01',
  mode: 'remote',
  eligibility: 'eligible',
  description: 'Java required',
};
const base = { keywords: ['QA'], skills: ['Java'], jobs: [job] };
describe('phase D boundary and filter contracts', () => {
  it.each([
    [0, true],
    [1, true],
    [200, true],
    [201, false],
  ])('candidate skills length %i', (n, ok) => {
    const r = adaptShortlist({
      ...base,
      skills: Array.from({ length: n }, (_, i) => 's' + i),
    });
    expect(r.errors.some((x) => x.code === 'INVALID_SKILLS')).toBe(!ok);
  });
  it.each([
    [299, true],
    [300, true],
    [301, false],
  ])('title length %i', (n, ok) => {
    const r = adaptShortlist({
      ...base,
      jobs: [{ ...job, title: 'QA ' + 'x'.repeat(n - 3) }],
    });
    expect(r.invalid.length === 0).toBe(ok);
  });
  it.each([
    [19999, true],
    [20000, true],
    [20001, false],
  ])('description length %i', (n, ok) => {
    const r = adaptShortlist({
      ...base,
      jobs: [{ ...job, description: 'x'.repeat(n) }],
    });
    expect(r.invalid.length === 0).toBe(ok);
  });
  it.each([
    [0, false],
    [1, true],
    [50, true],
    [51, false],
  ])('result limit %i', (n, ok) => {
    const r = adaptShortlist({ ...base, limit: n });
    expect(!r.errors.some((x) => x.code === 'INVALID_LIMIT')).toBe(ok);
  });
  it.each([
    ['remote', true],
    ['onsite', false],
    ['hybrid', false],
    ['unknown', false],
  ])('remote filter %s', (mode, ok) => {
    const r = adaptShortlist({
      ...base,
      remoteOnly: true,
      jobs: [{ ...job, mode }],
    });
    expect(r.shortlist.length === 1).toBe(ok);
  });
  it('explicit exclusion wins over matching inclusion', () => {
    const r = adaptShortlist({
      ...base,
      keywords: ['QA'],
      titles: ['QA'],
      exclude: ['Lead'],
      jobs: [{ ...job, title: 'QA Lead' }],
    });
    expect(r.skipped[0].reasons).toEqual(['excluded-title']);
  });
  it('unconfirmed remote is never promoted to eligible', () => {
    const r = adaptShortlist({
      ...base,
      remoteOnly: true,
      jobs: [{ ...job, eligibility: 'unknown' }],
    });
    expect(r.shortlist).toEqual([]);
    expect(r.pending).toHaveLength(1);
  });
  it('target skills never count as confirmed skills', () => {
    const r = adaptShortlist({
      profile: {
        targetTitles: ['QA'],
        confirmedSkills: [],
        targetSkills: ['Java'],
      },
      jobs: [job],
    });
    expect(r.shortlist[0].score).toBeNull();
  });
  it('validates profile field without leaking input', () => {
    const r = adaptShortlist({ ...base, profile: { languages: 123 } });
    expect(r.errors).toContainEqual(
      expect.objectContaining({
        code: 'INVALID_PROFILE',
        field: 'profile.languages',
      }),
    );
  });
  it('does not execute accessors while checking JSON', () => {
    let invoked = false;
    const x = { ...base };
    Object.defineProperty(x, 'bad', {
      enumerable: true,
      get() {
        invoked = true;
        return 'secret';
      },
    });
    const r = adaptShortlist(x);
    expect(invoked).toBe(false);
    expect(r.errors[0].code).toBe('INVALID_JSON');
  });
  it('rejects objects over nesting limit', () => {
    let x = {};
    for (let i = 0; i < 22; i++) x = { nested: x };
    const r = adaptShortlist({ ...base, extra: x });
    expect(r.errors[0].code).toBe('INVALID_JSON');
  });
  it('combines keyword groups with AND and values within a group with OR', () => {
    const r = adaptShortlist({
      ...base,
      titles: ['SDET', 'QA'],
      keywords: ['Automation', 'Engineer'],
      jobs: [{ ...job, title: 'QA Engineer' }],
    });
    expect(r.shortlist).toHaveLength(1);
  });
  it('returns bounded output errors for excessive evidence', () => {
    const r = adaptShortlist({
      ...base,
      jobs: [
        {
          ...job,
          description:
            'Java Python SQL Git Selenium Playwright required '.repeat(400),
        },
      ],
    });
    expect(r.invalid[0].code).toBe('EVIDENCE_TOO_LARGE');
  });
});
