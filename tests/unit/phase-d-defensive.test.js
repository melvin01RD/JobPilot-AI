import { it, expect, describe } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
import { inspectPayload } from '../../src/adapters/qa-job-shortlist/limits.js';
import { rankJobs } from '../../src/index.js';
const j = {
  title: 'QA',
  company: 'X',
  url: 'https://example.org/a',
  mode: 'remote',
  eligibility: 'eligible',
  description: 'Java required',
};
const base = { jobs: [j], keywords: ['QA'], skills: ['Java'] };
describe('phase D defensive contracts', () => {
  it.each([
    [{ profile: 'bad' }, 'INVALID_PROFILE'],
    [{ profile: { outputLanguage: 4 } }, 'INVALID_PROFILE'],
    [{ profile: { confirmedSkills: [null] } }, 'INVALID_PROFILE'],
    [{ titles: 'QA' }, 'INVALID_FILTER'],
    [{ locations: 'DR' }, 'INVALID_FILTER'],
    [{ modalities: ['invalid'] }, 'INVALID_MODALITY'],
    [{ processedKeys: [2] }, 'INVALID_HISTORY'],
    [{ eligibility: ['other'] }, 'INVALID_FILTER'],
  ])('rejects invalid contract %#', (patch, code) =>
    expect(
      adaptShortlist({ ...base, ...patch }).errors.some((x) => x.code === code),
    ).toBe(true),
  );
  it.each([
    [{ locations: ['DR'] }, { location: 'US' }, 'location'],
    [{ modalities: ['onsite'] }, { mode: 'remote' }, 'modality'],
    [{ eligibility: ['eligible'] }, { eligibility: 'unknown' }, 'eligibility'],
  ])('applies explicit filter %#', (patch, jobPatch, reason) => {
    const r = adaptShortlist({
      ...base,
      ...patch,
      jobs: [{ ...j, ...jobPatch }],
    });
    expect(r.skipped[0].reasons).toEqual([reason]);
  });
  it('location matching normalizes case and spaces', () => {
    const r = adaptShortlist({
      ...base,
      locations: [' Dominican Republic '],
      jobs: [{ ...j, location: 'dominican republic' }],
    });
    expect(r.shortlist).toHaveLength(1);
  });
  it('uses exact processed keys', () => {
    const r = adaptShortlist({
      ...base,
      processedKeys: ['url:https://example.org/a'],
    });
    expect(r.skipped[0].reasons).toContain('previously processed');
  });
  it('does not propagate confirmed history across contradictory URLs', () => {
    const c = { title: 'QA', location: 'DR', skills: [] };
    const a = {
      title: 'QA',
      company: 'X',
      provider: 'p',
      providerId: '1',
      url: 'https://example.org/a',
      skills: [],
      eligibility: 'eligible',
    };
    const r = rankJobs(c, [a, { ...a, url: 'https://example.org/b' }], {
      processedKeys: ['url:https://example.org/a'],
    });
    expect(r.excluded[0].index).toBe(0);
    expect(r.pending[0].warnings).toContain('IDENTITY_CONFLICT');
  });
  it('propagates confirmed history between equivalent same-ID same-URL rows', () => {
    const c = { title: 'QA', location: 'DR', skills: [] };
    const a = {
      title: 'QA',
      company: 'X',
      provider: 'p',
      providerId: '1',
      url: 'https://example.org/a',
      skills: [],
      eligibility: 'eligible',
    };
    const r = rankJobs(c, [a, { ...a }], {
      processedKeys: ['url:https://example.org/a'],
    });
    expect(r.ranked).toEqual([]);
    expect(r.excluded).toHaveLength(2);
  });
  it('rejects unsupported JSON values, class instances and serialization failures', () => {
    expect(inspectPayload({ x: () => {} })).toBe('INVALID_JSON');
    expect(inspectPayload({ x: new Date() })).toBe('INVALID_JSON');
    expect(inspectPayload(undefined)).toBe('INVALID_JSON');
  });
  it('counts key bytes before reading a large JSON value', () => {
    const x = {};
    x['a'.repeat(5242881)] = 1;
    expect(inspectPayload(x)).toBe('PAYLOAD_TOO_LARGE');
  });
  it('rejects an amplified output above five MiB without truncation', () => {
    const desc = 'Java Python SQL Git required ' + 'x'.repeat(18000);
    const jobs = Array.from({ length: 80 }, (_, i) => ({
      ...j,
      url: 'https://example.org/' + i,
      eligibility: i < 40 ? 'eligible' : 'unknown',
      description: desc,
    }));
    const r = adaptShortlist({ ...base, jobs, limit: 50 });
    expect(r.errors[0].code).toBe('OUTPUT_TOO_LARGE');
  });
});
it('TC-D-HISTORY propagates confirmed URL to an equivalent ID-only row', () => {
  const c = { title: 'QA', location: 'DR', skills: [] };
  const a = {
    title: 'QA',
    company: 'X',
    provider: 'p',
    providerId: '1',
    url: 'https://example.org/a',
    skills: [],
    eligibility: 'eligible',
  };
  const b = { ...a };
  delete b.url;
  const r = rankJobs(c, [a, b], {
    processedKeys: ['url:https://example.org/a'],
  });
  expect(r.excluded.map((x) => x.reasons)).toEqual([
    ['previously processed'],
    ['previously processed'],
  ]);
});
it('TC-D-LOCATION rejects missing location when a location is required', () => {
  const r = adaptShortlist({ ...base, locations: ['DR'] });
  expect(r.skipped[0].reasons).toEqual(['location']);
});
