import { expect, it } from 'vitest';
import { validateJob } from '../../src/core/validators.js';
it('rejects malformed optional fields and unsupported eligibility', () => {
  expect(
    validateJob({
      title: 'QA',
      company: 'Example',
      skills: [],
      description: null,
      eligibility: 'worldwide',
    }),
  ).toEqual(['job.description invalid', 'job.eligibility invalid']);
});
