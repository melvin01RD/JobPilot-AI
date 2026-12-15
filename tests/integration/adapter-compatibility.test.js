import { createRequire } from 'node:module';
import { expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
const old = createRequire(import.meta.url)(
  '../../QA-Job-Shortlist/scripts/rank.cjs',
);
const input = {
  keywords: ['QA'],
  skills: ['Java'],
  exclude: ['Lead'],
  remoteOnly: true,
  applied: [],
  limit: 5,
  jobs: [
    {
      title: 'QA',
      company: 'X',
      url: 'https://example.org/a',
      source: 'p',
      jobId: '1',
      mode: 'remote',
      eligibility: 'eligible',
      description: 'Java is required.',
    },
    {
      title: 'QA Lead',
      company: 'X',
      url: 'https://example.org/b',
      mode: 'remote',
    },
    { title: 'QA', company: 'X', url: 'https://example.org/c', mode: 'hybrid' },
  ],
};
it('real adapter maps remote and whole-title exclusion against the historic engine', () => {
  const before = old(input),
    after = adaptShortlist(input);
  expect(before.shortlist.map((x) => x.index)).toEqual([0]);
  expect(after.shortlist.map((x) => x.index)).toEqual([0]);
  expect(after.shortlist[0].score).toBe(100);
  expect(before.skipped.map((x) => x.reason)).toEqual([
    'excluded-title',
    'remote-unconfirmed',
  ]);
  expect(after.skipped.map((x) => x.reasons[0])).toEqual([
    'excluded-title',
    'remote-unconfirmed',
  ]);
});
it('real adapter makes raw historical IDs ambiguous instead of excluding unrelated sources', () => {
  const data = { ...input, applied: ['1'] };
  expect(old(data).shortlist).toEqual([]);
  const after = adaptShortlist(data);
  expect(after.shortlist).toHaveLength(1);
  expect(after.warnings[0].code).toBe('AMBIGUOUS_HISTORY');
});
