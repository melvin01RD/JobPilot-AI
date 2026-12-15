import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';
const legacy = createRequire(import.meta.url)(
  '../../QA-Job-Shortlist/scripts/rank.cjs',
);
const candidate = { title: 'QA', location: 'DR', skills: ['Java'] };
const job = {
  title: 'QA',
  company: 'Example',
  url: 'https://example.org/a',
  description: 'Java',
  mode: 'remote',
  eligibility: 'eligible',
};
it('DIFF-44 malformed JSON is rejected by historical CLI', () => {
  const r = spawnSync(process.execPath, ['QA-Job-Shortlist/scripts/rank.cjs'], {
    input: '{invalid',
    encoding: 'utf8',
  });
  expect(r.status).toBe(1);
  expect(r.stderr.trim()).toBe('Check input file and JSON');
  expect(r.stdout).toBe('');
  expect(() => JSON.parse('{invalid')).toThrow(SyntaxError);
});
it('DIFF-45 historical 500 job limit and core supports 501', () => {
  const jobs = Array.from({ length: 501 }, (_, i) => ({
    ...job,
    url: 'https://example.org/' + i,
  }));
  expect(() => legacy({ keywords: ['QA'], skills: ['Java'], jobs })).toThrow(
    'Invalid jobs',
  );
  const r = rankJobs(
    candidate,
    jobs.map((j) => ({ ...j, skills: ['Java'] })),
  );
  expect(r.stats.received).toBe(501);
  expect(r.ranked).toHaveLength(501);
});
it('DIFF-46 filtered first duplicate blocks a later qualifying job in Core', () => {
  const jobs = [
    {
      ...job,
      title: 'Sales',
      source: 'test',
      jobId: '1',
      url: 'https://example.org/1',
    },
    {
      ...job,
      title: 'QA Engineer',
      source: 'test',
      jobId: '1',
      url: 'https://example.org/2',
    },
  ];
  const previous = legacy({ keywords: ['QA'], skills: ['Java'], jobs });
  expect(previous.skipped).toEqual([{ index: 0, reason: 'no-title-match' }]);
  expect(previous.shortlist.map((x) => x.index)).toEqual([1]);
  const current = rankJobs(
    candidate,
    jobs.map((j) => ({
      ...j,
      provider: j.source,
      providerId: j.jobId,
      skills: ['Java'],
    })),
    { titles: ['QA'] },
  );
  expect(current.ranked).toEqual([]);
  expect(current.excluded).toEqual([
    { index: 0, reasons: ['title'] },
    { index: 1, reasons: ['duplicate'] },
  ]);
});
