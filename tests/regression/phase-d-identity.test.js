import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
import { it, expect } from 'vitest';
import { rankJobs } from '../../src/index.js';
const c = { title: 'QA', location: 'DR', skills: ['Java'] };
const job = {
  title: 'QA',
  company: 'Example',
  provider: 'indeed',
  providerId: '100',
  url: 'https://example.com/jobs/a',
  skills: ['Java'],
  eligibility: 'eligible',
};
it('TC-D-IDENTITY-001 sends different provider IDs sharing a URL to review without dropping either', () => {
  const r = rankJobs(c, [job, { ...job, providerId: '200' }]);
  expect(r.ranked).toEqual([]);
  expect(r.pending.map((x) => x.index)).toEqual([0, 1]);
  expect(r.pending.every((x) => x.warnings.includes('IDENTITY_CONFLICT'))).toBe(
    true,
  );
  expect(r.stats.duplicates).toBe(0);
});
it('TC-D-IDENTITY-002 reviews same provider ID with contradictory canonical URLs', () => {
  const r = rankJobs(c, [job, { ...job, url: 'https://example.com/jobs/b' }]);
  expect(r.ranked).toEqual([]);
  expect(r.pending.map((x) => x.index)).toEqual([0, 1]);
  expect(r.pending.every((x) => x.warnings.includes('IDENTITY_CONFLICT'))).toBe(
    true,
  );
});
it('TC-D-BRIDGE-001 ignores rejected bridges across provider IDs', () => {
  const b = { ...job, title: 'Sales', url: 'https://example.com/jobs/b' };
  const d = { ...job, providerId: '200', url: 'https://example.com/jobs/b' };
  const r = rankJobs(c, [job, b, d], { titles: ['QA'] });
  expect(r.ranked.map((x) => x.index)).toEqual([0, 2]);
  expect(r.stats.duplicates).toBe(0);
});
it('TC-D-LIMIT-004 accepts exactly five MiB of serialized UTF-8', () => {
  const input = { jobs: [], keywords: ['QA'], extra: '' };
  const overhead = Buffer.byteLength(JSON.stringify(input));
  input.extra = 'x'.repeat(5242880 - overhead);
  expect(Buffer.byteLength(JSON.stringify(input))).toBe(5242880);
  expect(adaptShortlist(input).errors).toEqual([]);
});
it('TC-D-LIMIT-005 rejects five MiB plus one serialized byte', () => {
  const input = { jobs: [], keywords: ['QA'], extra: '' };
  const overhead = Buffer.byteLength(JSON.stringify(input));
  input.extra = 'x'.repeat(5242881 - overhead);
  expect(adaptShortlist(input).errors[0].code).toBe('PAYLOAD_TOO_LARGE');
});
it('TC-D-BRIDGE-002 does not propagate history through a filtered bridge', () => {
  const a = {
    ...job,
    provider: 'indeed',
    providerId: '100',
    url: 'https://example.com/jobs/a',
  };
  const b = { ...a, title: 'Sales', url: 'https://example.com/jobs/b' };
  const c = { ...a, providerId: '200', url: 'https://example.com/jobs/b' };
  const r = rankJobs(
    { title: 'QA', location: 'DR', skills: ['Java'] },
    [a, b, c],
    { titles: ['QA'], processedKeys: ['url:https://example.com/jobs/b'] },
  );
  expect(r.ranked.map((x) => x.index)).toEqual([0]);
  expect(r.excluded.map((x) => x.index)).toEqual([1, 2]);
  expect(r.excluded[0].reasons).toContain('title');
});
it('TC-D-IDENTITY-003 treats differently cased provider IDs as distinct', () => {
  const a = { ...job, providerId: 'Ab', url: 'https://example.org/a' };
  const b = { ...job, providerId: 'ab', url: 'https://example.org/b' };
  const r = rankJobs(c, [a, b]);
  expect(r.ranked.map((x) => x.index)).toEqual([0, 1]);
  expect(r.pending).toEqual([]);
});
const perms = (xs) =>
  xs.length < 2
    ? [xs]
    : xs.flatMap((x, i) =>
        perms(xs.filter((_, j) => i !== j)).map((rest) => [x, ...rest]),
      );
it('TC-D-BRIDGE-003 filtered bridge never merges independent rows in any input order', () => {
  const a = { ...job, company: 'A' },
    b = {
      ...job,
      title: 'Sales',
      url: 'https://example.com/jobs/b',
      company: 'B',
    },
    d = {
      ...job,
      providerId: '200',
      url: 'https://example.com/jobs/b',
      company: 'C',
    };
  for (const jobs of perms([a, b, d])) {
    const r = rankJobs(c, jobs, { titles: ['QA'] });
    expect(r.ranked.map((x) => x.job.company).sort()).toEqual(['A', 'C']);
    expect(r.stats.duplicates).toBe(0);
  }
});
it('TC-D-IDENTITY-004 conflicts remain pending in every input order', () => {
  const a = { ...job, company: 'A' },
    b = { ...job, providerId: '200', company: 'B' };
  for (const jobs of perms([a, b])) {
    const r = rankJobs(c, jobs);
    expect(r.ranked).toEqual([]);
    expect(r.pending.map((x) => x.job.company).sort()).toEqual(['A', 'B']);
  }
});
it('TC-D-IDENTITY-005 conflicting eligibility never promotes either input ordering', () => {
  const b = { ...job, eligibility: 'restricted' };
  for (const jobs of perms([job, b])) {
    const r = rankJobs(c, jobs);
    expect(r.ranked).toEqual([]);
    expect(r.pending).toHaveLength(1);
    expect(r.pending[0].warnings).toContain(
      'conflicting geographic eligibility',
    );
  }
});
it('TC-D-IDENTITY-006 duplicates with no provider identity canonicalize URL tracking', () => {
  const a = { ...job };
  delete a.provider;
  delete a.providerId;
  const b = { ...a, url: a.url + '?utm_source=demo' };
  const r = rankJobs(c, [a, b]);
  expect(r.ranked).toHaveLength(1);
  expect(r.stats.duplicates).toBe(1);
});
it('TC-D-BRIDGE-004 invalid bridge cannot merge independently valid offers', () => {
  const a = { ...job, company: 'A' },
    bridge = { ...job, company: '', url: 'https://example.com/jobs/b' },
    b = {
      ...job,
      company: 'B',
      providerId: '200',
      url: 'https://example.com/jobs/b',
    };
  const r = rankJobs(c, [a, bridge, b]);
  expect(r.ranked.map((x) => x.job.company)).toEqual(['A', 'B']);
  expect(r.stats.invalid).toBe(1);
});
it('TC-D-BRIDGE-005 filtered restricted bridge does not propagate geographic restriction', () => {
  const a = { ...job, company: 'A' },
    bridge = {
      ...job,
      company: 'B',
      title: 'Sales',
      eligibility: 'restricted',
      url: 'https://example.com/jobs/b',
    },
    b = {
      ...job,
      company: 'C',
      providerId: '200',
      url: 'https://example.com/jobs/b',
    };
  const r = rankJobs(c, [a, bridge, b], { titles: ['QA'] });
  expect(r.ranked.map((x) => x.job.company)).toEqual(['A', 'C']);
  expect(r.pending).toEqual([]);
});
it('TC-D-IDENTITY-007 identical provider ID and URL consolidate', () => {
  const r = rankJobs(c, [job, { ...job }]);
  expect(r.ranked).toHaveLength(1);
  expect(r.stats.duplicates).toBe(1);
});
it('TC-D-IDENTITY-008 equal IDs on different providers and different URLs remain independent', () => {
  const r = rankJobs(c, [
    job,
    { ...job, provider: 'other', url: 'https://example.com/jobs/b' },
  ]);
  expect(r.ranked).toHaveLength(2);
});
it('TC-D-IDENTITY-009 circular conflicting links remain available for review', () => {
  const a = { ...job, company: 'A' },
    b = { ...job, company: 'B', url: 'https://example.com/jobs/b' },
    d = {
      ...job,
      company: 'C',
      providerId: '200',
      url: 'https://example.com/jobs/b',
    },
    e = { ...job, company: 'D', providerId: '200' };
  const r = rankJobs(c, [a, b, d, e]);
  expect(r.ranked).toEqual([]);
  expect(r.pending.map((x) => x.job.company).sort()).toEqual([
    'A',
    'B',
    'C',
    'D',
  ]);
});
