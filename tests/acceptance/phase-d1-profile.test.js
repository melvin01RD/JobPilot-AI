import { expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

it('TC-D1-PROFILE-001 validates profile fields even when explicit filters override them', () => {
  const base = { jobs: [], keywords: ['QA'], modalities: [], applied: [] };
  for (const [profile, field] of [
    [{ experience: 123 }, 'profile.experience'],
    [{ workModalities: ['moon'] }, 'profile.workModalities'],
    [{ applicationHistory: 'bad' }, 'profile.applicationHistory'],
    [{ applicationHistory: [42] }, 'profile.applicationHistory'],
    [{ applicationHistory: [' '] }, 'profile.applicationHistory'],
    [
      { applicationHistory: [{ source: ' ', jobId: '1' }] },
      'profile.applicationHistory',
    ],
    [
      { applicationHistory: [{ source: 'x', jobId: '' }] },
      'profile.applicationHistory',
    ],
    [
      { applicationHistory: [{ source: 'x', jobId: {} }] },
      'profile.applicationHistory',
    ],
    [{ applicationHistory: ['https://bad url'] }, 'profile.applicationHistory'],
  ]) {
    expect(adaptShortlist({ ...base, profile }).errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: 'INVALID_PROFILE', field }),
      ]),
    );
  }
  expect(
    adaptShortlist({
      ...base,
      profile: {
        experience: 'Learning',
        workModalities: ['remote'],
        applicationHistory: [],
      },
    }).errors,
  ).toEqual([]);
  expect(
    adaptShortlist({
      ...base,
      profile: {
        applicationHistory: [
          'old-id',
          'https://example.com/1',
          { source: 'source', jobId: '001' },
        ],
      },
    }).errors,
  ).toEqual([]);
});
