import { expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const job = { title: 'QA', company: 'Example', url: 'https://example.com/1' };
const input = { keywords: ['QA'], jobs: [job] };

it('TC-D1-LIMIT-001 applies reduced limits independently per call', () => {
  expect(adaptShortlist(input, { jobs: 1, results: 1 }).errors).toEqual([]);
  expect(
    adaptShortlist({ ...input, jobs: [job, job] }, { jobs: 1 }).errors[0].code,
  ).toBe('INVALID_JOBS');
  expect(adaptShortlist(input, { title: 1 }).invalid[0].code).toBe(
    'INVALID_JOB',
  );
  expect(adaptShortlist(input, { payloadBytes: 10 }).errors[0].code).toBe(
    'PAYLOAD_TOO_LARGE',
  );
  expect(adaptShortlist(input).errors).toEqual([]);
});

it('TC-D1-LIMIT-002 rejects untrusted increases and invalid limit configurations', () => {
  for (const config of [
    null,
    [],
    { jobs: 501 },
    { jobs: 0 },
    { jobs: -1 },
    { jobs: 1.5 },
    { jobs: '1' },
    { unknown: 1 },
  ]) {
    expect(adaptShortlist(input, config).errors[0].code).toBe(
      'INVALID_CONFIGURATION',
    );
  }
  const config = {};
  Object.defineProperty(config, 'jobs', {
    get() {
      throw Error('must not run');
    },
    enumerable: true,
  });
  expect(adaptShortlist(input, config).errors[0].code).toBe(
    'INVALID_CONFIGURATION',
  );
});
