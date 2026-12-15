import { it, expect } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
const job = {
  title: 'QA',
  company: 'Example',
  url: 'https://example.org/a',
  description: 'Java required',
  eligibility: 'eligible',
};
const input = { keywords: ['QA'], skills: ['Java'], jobs: [job] };
it('TC-D-LIMIT-001 rejects payload beyond 5 MiB even in unknown fields', () => {
  const r = adaptShortlist({ ...input, extra: 'x'.repeat(5242880) });
  expect(r.errors[0].code).toBe('PAYLOAD_TOO_LARGE');
});
it('TC-D-LIMIT-002 counts UTF-8 bytes, not JavaScript code units', () => {
  const r = adaptShortlist({ ...input, extra: '😀'.repeat(1400000) });
  expect(r.errors[0].code).toBe('PAYLOAD_TOO_LARGE');
});
it('TC-D-LIMIT-003 rejects cyclic structures with a structured error', () => {
  const x = { ...input };
  x.self = x;
  expect(adaptShortlist(x).errors[0].code).toBe('INVALID_JSON');
});
it('TC-D-PROFILE-001 accepts 200 candidate skills', () => {
  const skills = Array.from({ length: 200 }, (_, i) => 'skill' + i);
  expect(adaptShortlist({ ...input, skills }).errors).toEqual([]);
});
it('TC-D-PROFILE-002 reads confirmed skills and target titles from a synthetic profile', () => {
  const x = {
    jobs: [job],
    profile: {
      confirmedSkills: ['Java'],
      targetSkills: ['Python'],
      targetTitles: ['QA'],
      countryOfWork: 'Dominican Republic',
      outputLanguage: 'es',
    },
  };
  const r = adaptShortlist(x);
  expect(r.errors).toEqual([]);
  expect(r.shortlist[0].score).toBe(100);
});
it('TC-D-FILTER-001 rejects contradictory remote and onsite filters', () => {
  const r = adaptShortlist({
    ...input,
    remoteOnly: true,
    modalities: ['onsite'],
  });
  expect(r.errors[0].code).toBe('CONFLICTING_FILTERS');
});
it('TC-D-FILTER-002 combines remote and title filters', () => {
  const r = adaptShortlist({
    ...input,
    modalities: ['remote'],
    titles: ['SDET'],
  });
  expect(r.shortlist).toEqual([]);
  expect(r.skipped[0].reasons).toContain('no-title-match');
});
it('TC-D-LIMIT-006 does not execute non-enumerable accessors', () => {
  let invoked = false;
  const input = { keywords: ['QA'] };
  Object.defineProperty(input, 'jobs', {
    get() {
      invoked = true;
      return [];
    },
  });
  const r = adaptShortlist(input);
  expect(invoked).toBe(false);
  expect(r.errors[0].code).toBe('INVALID_JSON');
});
it('TC-D-LIMIT-007 rejects non-finite numbers rather than silently converting them', () => {
  expect(adaptShortlist({ ...input, extra: Infinity }).errors[0].code).toBe(
    'INVALID_JSON',
  );
});
it('TC-D-SECURITY-001 rejects non-enumerable toJSON hooks without invoking them', () => {
  let invoked = false;
  const x = { ...input };
  Object.defineProperty(x, 'toJSON', {
    value() {
      invoked = true;
      return {};
    },
    enumerable: false,
  });
  const r = adaptShortlist(x);
  expect(invoked).toBe(false);
  expect(r.errors[0].code).toBe('INVALID_JSON');
});
