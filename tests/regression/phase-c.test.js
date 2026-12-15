import { it, expect } from 'vitest';
import { rankJobs } from '../../src/index.js';
it('TC-JP-C-001 keeps a qualifying later version of a filtered identity', () => {
  const candidate = { title: 'QA', location: 'DR', skills: ['Java'] };
  const jobs = [
    {
      title: 'Sales',
      company: 'Example',
      provider: 'p',
      providerId: '1',
      skills: ['Java'],
      eligibility: 'eligible',
    },
    {
      title: 'QA',
      company: 'Example',
      provider: 'p',
      providerId: '1',
      skills: ['Java'],
      eligibility: 'eligible',
    },
  ];
  const result = rankJobs(candidate, jobs, { titles: ['QA'] });
  expect(result.ranked.map((x) => x.index)).toEqual([1]);
  expect(result.excluded).toEqual([{ index: 0, reasons: ['title'] }]);
});
it('propagates a confirmed history URL across provider-linked versions', () => {
  const candidate = { title: 'QA', location: 'DR', skills: ['Java'] };
  const j = {
    title: 'QA',
    company: 'A',
    provider: 'p',
    providerId: '1',
    url: 'https://example.org/a',
    skills: ['Java'],
    eligibility: 'eligible',
  };
  const jobs = [j, { ...j, url: 'https://example.org/b' }];
  const r = rankJobs(candidate, jobs, {
    processedKeys: ['url:https://example.org/a'],
  });
  expect(r.ranked).toEqual([]);
  expect(r.excluded).toEqual([{ index: 0, reasons: ['previously processed'] }]);
  expect(r.pending.map((x) => x.index)).toEqual([1]);
  expect(r.pending[0].warnings).toContain('IDENTITY_CONFLICT');
});
