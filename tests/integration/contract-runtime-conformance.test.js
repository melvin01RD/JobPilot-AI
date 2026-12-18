import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { describe, expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const ajv = new Ajv({
  allErrors: true,
  strictKeywords: true,
  coerceTypes: false,
  useDefaults: false,
  removeAdditional: false,
});
const input = ajv.compile(
  read('../../src/contracts/shortlist-input-v1.schema.json'),
);
const output = ajv.compile(
  read('../../src/contracts/shortlist-output-v1.schema.json'),
);
const job = {
  title: 'QA Engineer',
  company: 'Example',
  source: 'board',
  jobId: '1',
  eligibility: 'eligible',
  mode: 'remote',
  requirements: ['Java'],
};
const base = { jobs: [job], keywords: ['QA'], skills: ['Java'] };

describe('TC-JP-AC04-048 input, runtime and output conformance', () => {
  it.each([
    ['A minimal', { jobs: [], keywords: ['QA'] }, true, null, 0, 0],
    ['A complete', base, true, null, 1, 0],
    [
      'A profile fallback',
      {
        jobs: [job],
        profile: {
          targetTitles: ['QA'],
          confirmedSkills: ['Java'],
          workModalities: ['remote'],
        },
      },
      true,
      null,
      1,
      0,
    ],
    ['B missing jobs', { keywords: ['QA'] }, false, 'INVALID_JOBS', 0, 0],
    [
      'B invalid keywords',
      { jobs: [], keywords: [] },
      false,
      'INVALID_KEYWORDS',
      0,
      0,
    ],
    [
      'B invalid profile',
      { jobs: [], keywords: ['QA'], profile: { experience: 4 } },
      false,
      'INVALID_PROFILE',
      0,
      0,
    ],
    [
      'C UTF-16 over limit',
      { jobs: [], keywords: ['😀'.repeat(81)] },
      true,
      'INVALID_KEYWORDS',
      0,
      0,
    ],
    [
      'C malformed history URL',
      { jobs: [], keywords: ['QA'], applied: ['https://'] },
      true,
      'INVALID_HISTORY',
      0,
      0,
    ],
    [
      'D mixed rows and semantic URL',
      {
        jobs: [null, job, { ...job, url: 'https://' }],
        keywords: ['QA'],
        skills: ['Java'],
      },
      true,
      null,
      1,
      2,
    ],
    ['E result minimum', { ...base, limit: 1 }, true, null, 1, 0],
    ['E result maximum', { ...base, limit: 50 }, true, null, 1, 0],
    ['E result above', { ...base, limit: 51 }, false, 'INVALID_LIMIT', 0, 0],
    [
      'E inherited locations maximum',
      {
        jobs: [],
        keywords: ['QA'],
        profile: { locationPreferences: Array(50).fill('Madrid') },
      },
      true,
      null,
      0,
      0,
    ],
    [
      'E inherited locations above',
      {
        jobs: [],
        keywords: ['QA'],
        profile: { locationPreferences: Array(51).fill('Madrid') },
      },
      false,
      'INVALID_FILTER',
      0,
      0,
    ],
    [
      'F explicit overrides profile',
      {
        ...base,
        profile: { workModalities: ['onsite'] },
        modalities: ['remote'],
        remoteOnly: true,
      },
      true,
      null,
      1,
      0,
    ],
    [
      'F conflicting filters',
      { ...base, modalities: ['onsite'], remoteOnly: true },
      false,
      'CONFLICTING_FILTERS',
      0,
      0,
    ],
    [
      'F scoped history',
      { ...base, applied: [{ source: 'board', jobId: '1' }] },
      true,
      null,
      0,
      0,
    ],
    [
      'F unknown eligibility',
      { ...base, jobs: [{ ...job, eligibility: 'unknown' }] },
      true,
      null,
      0,
      0,
    ],
    [
      'F public configuration ignored',
      { ...base, configuration: { jobs: 0 } },
      true,
      null,
      1,
      0,
    ],
    [
      'F multiple errors',
      { jobs: {}, keywords: [], remoteOnly: 'yes' },
      false,
      'INVALID_JOBS',
      0,
      0,
    ],
  ])('%s', (_name, request, structurallyValid, errorCode, ranked, invalid) => {
    const before = structuredClone(request);
    expect(input(request), JSON.stringify(input.errors)).toBe(
      structurallyValid,
    );
    const response = adaptShortlist(request);
    expect(request).toEqual(before);
    expect(output(response), JSON.stringify(output.errors)).toBe(true);
    if (errorCode)
      expect(response.errors.map((e) => e.code)).toContain(errorCode);
    else {
      expect(response.errors).toEqual([]);
      expect(response.shortlist).toHaveLength(ranked);
      expect(response.invalid).toHaveLength(invalid);
    }
    if (_name.startsWith('D ')) {
      expect(response.shortlist[0].index).toBe(1);
      expect(response.invalid.map((e) => e.index)).toEqual([0, 2]);
      expect(response.invalid[1].code).toBe('INVALID_URL');
    }
    if (_name === 'F scoped history')
      expect(response.skipped[0].reasons).toContain('previously processed');
    if (_name === 'F unknown eligibility')
      expect(response.pending[0].eligibility).toBe('unknown');
    if (_name === 'F multiple errors')
      expect(response.errors.map((e) => e.code)).toEqual(
        expect.arrayContaining([
          'INVALID_JOBS',
          'INVALID_KEYWORDS',
          'INVALID_REMOTE',
        ]),
      );
  });
  it('distinguishes trusted limits from ignored JSON properties', () => {
    const response = adaptShortlist(base, { jobs: 0 });
    expect(response.errors[0].code).toBe('INVALID_CONFIGURATION');
    expect(output(response)).toBe(true);
  });
});
