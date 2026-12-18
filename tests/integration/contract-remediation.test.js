import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import { describe, expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const ajv = new Ajv({ allErrors: true, strictKeywords: true });
const schema = read('../../src/contracts/shortlist-input-v1.schema.json');
const validate = ajv.compile(schema);
const validateOutput = ajv.compile(
  read('../../src/contracts/shortlist-output-v1.schema.json'),
);
const row = {
  title: 'QA',
  company: 'Example',
  jobId: '1',
  eligibility: 'eligible',
};
const run = (extra = {}) =>
  adaptShortlist({ keywords: ['QA'], jobs: [], ...extra });

describe('AC04-D01 UTF-16 and Unicode', () => {
  it.each([
    ['ASCII English', 'a'.repeat(159), true],
    ['ASCII exact', 'a'.repeat(160), true],
    ['ASCII above', 'a'.repeat(161), false],
    ['Spanish accents', 'á'.repeat(160), true],
    ['combining characters', 'e\u0301'.repeat(80), true],
    ['combining above', 'e\u0301'.repeat(81), false],
    ['emoji exact', '😀'.repeat(80), true],
    ['multiple emoji above', '😀'.repeat(81), false],
    ['supplementary', '𐐀'.repeat(80), true],
    ['empty', '', false],
    ['Spanish', 'ingeniería de calidad', true],
    ['English', 'quality engineering', true],
  ])('%s applies the documented UTF-16 bound', (_label, term, valid) => {
    const request = { jobs: [], keywords: [term] };
    expect(run({ keywords: [term] }).errors.length === 0).toBe(valid);
    if (term === '😀'.repeat(81)) expect(validate(request)).toBe(true);
    expect(validateOutput(run({ keywords: [term] }))).toBe(true);
  });
  it('distinguishes UTF-8 bytes, code points and UTF-16 units without normalizing input', () => {
    expect(Buffer.byteLength('😀', 'utf8')).toBe(4);
    expect([...'😀']).toHaveLength(1);
    expect('😀'.length).toBe(2);
    expect('é'.normalize('NFD').length).toBe(2);
    expect(run({ keywords: ['é'.repeat(160)] }).errors).toEqual([]);
    expect(
      run({ keywords: ['é'.normalize('NFD').repeat(81)] }).errors[0].code,
    ).toBe('INVALID_KEYWORDS');
  });
});

describe('AC04-D02 HTTPS URL semantics', () => {
  it.each([
    ['host', 'https://example.org', true],
    ['WHATWG absolute HTTPS form', 'https:example.org', true],
    ['path', 'https://example.org/jobs/1', true],
    ['query', 'https://example.org/jobs?id=1', true],
    ['fragment', 'https://example.org/jobs#details', true],
    ['port', 'https://example.org:8443/jobs', true],
    ['tracking', 'https://example.org/jobs?utm_source=x&trk=abc&id=1', true],
    ['international domain', 'https://mañana.example/jobs', true],
    ['exact length', 'https://example.org/' + 'a'.repeat(4076), true],
    ['over length', 'https://example.org/' + 'a'.repeat(4077), false],
    ['incomplete', 'https://', false],
    ['missing hostname', 'https:///', false],
    ['spaces', 'https://example.org/a b', false],
    ['relative', '/jobs/1', false],
    ['empty', '', false],
    ['number', 123, false],
    ['HTTP', 'http://example.org', false],
    ['FTP', 'ftp://example.org', false],
    ['bad port', 'https://example.org:99999', false],
    ['bad hostname', 'https://[::1', false],
    ['credentials', 'https://user:pass@example.org', false],
  ])(
    '%s validates a row without accessing the network',
    (_label, url, valid) => {
      const result = run({
        jobs: [
          { title: 'QA', company: 'Example', eligibility: 'eligible', url },
        ],
      });
      expect(result.invalid.length === 0).toBe(valid);
      if (!valid) expect(result.invalid[0].code).toBe('INVALID_URL');
      expect(
        validateOutput(result),
        JSON.stringify(validateOutput.errors),
      ).toBe(true);
    },
  );
  it('removes tracking parameters and fragments while preserving functional parameters', () => {
    const result = run({
      jobs: [
        {
          title: 'QA',
          company: 'Example',
          eligibility: 'eligible',
          url: 'https://example.org/jobs?utm_source=x&trk=y&id=1#section',
        },
      ],
    });
    expect(result.shortlist[0].url).toBe('https://example.org/jobs?id=1');
  });
});

describe('AC04-D03 filter and profile decision table', () => {
  const fiftyOne = Array(51).fill('remote');
  it.each([
    ['no profile or filters', {}, true, undefined],
    [
      'profile alone',
      { profile: { workModalities: ['remote'] } },
      true,
      undefined,
    ],
    ['filters alone', { modalities: ['remote'] }, true, undefined],
    [
      'same explicit and profile',
      {
        profile: { workModalities: ['remote'] },
        modalities: ['remote'],
        remoteOnly: true,
      },
      true,
      undefined,
    ],
    [
      'explicit overrides different profile',
      {
        profile: { workModalities: ['onsite'] },
        modalities: ['remote'],
        remoteOnly: true,
      },
      true,
      undefined,
    ],
    [
      'conflicting explicit filter',
      {
        profile: { workModalities: ['remote'] },
        modalities: ['onsite'],
        remoteOnly: true,
      },
      false,
      'CONFLICTING_FILTERS',
    ],
    [
      'conflicting inherited filter',
      { profile: { workModalities: ['onsite'] }, remoteOnly: true },
      false,
      'CONFLICTING_FILTERS',
    ],
    [
      'null explicit inherits',
      {
        profile: { workModalities: ['onsite'] },
        modalities: null,
        remoteOnly: true,
      },
      false,
      'CONFLICTING_FILTERS',
    ],
    [
      'empty explicit overrides',
      {
        profile: { workModalities: ['onsite'] },
        modalities: [],
        remoteOnly: true,
      },
      true,
      undefined,
    ],
    [
      'maximum inherited modalities',
      { profile: { workModalities: fiftyOne.slice(0, 50) } },
      true,
      undefined,
    ],
    [
      'excess inherited modalities',
      { profile: { workModalities: fiftyOne } },
      false,
      'INVALID_MODALITY',
    ],
    [
      'explicit overrides excess inherited',
      { profile: { workModalities: fiftyOne }, modalities: [] },
      true,
      undefined,
    ],
    [
      'excess inherited locations',
      { profile: { locationPreferences: fiftyOne } },
      false,
      'INVALID_FILTER',
    ],
    [
      'explicit overrides inherited locations',
      { profile: { locationPreferences: fiftyOne }, locations: [] },
      true,
      undefined,
    ],
    [
      'excess inherited exclusions',
      { profile: { exclusions: fiftyOne } },
      false,
      'INVALID_EXCLUDE',
    ],
    [
      'explicit overrides inherited exclusions',
      { profile: { exclusions: fiftyOne }, exclude: [] },
      true,
      undefined,
    ],
    [
      'compatible combined filters',
      {
        modalities: ['remote', 'hybrid'],
        remoteOnly: true,
        eligibility: ['unknown'],
        locations: ['Madrid'],
      },
      true,
      undefined,
    ],
    ['wrong filter type', { modalities: 3 }, false, 'INVALID_MODALITY'],
    [
      'invalid profile validated even with override',
      { profile: { workModalities: ['invalid'] }, modalities: ['remote'] },
      false,
      'INVALID_PROFILE',
    ],
  ])('%s preserves precedence', (_label, extra, expected, code) => {
    const request = { keywords: ['QA'], jobs: [], ...extra };
    expect(validate(request), JSON.stringify(validate.errors)).toBe(expected);
    const result = adaptShortlist(request);
    expect(result.errors.length === 0).toBe(expected);
    if (code) expect(result.errors.map((x) => x.code)).toContain(code);
    expect(validateOutput(result)).toBe(true);
  });
  it('retains unknown eligibility for review', () => {
    const result = run({
      jobs: [{ ...row, eligibility: 'unknown', mode: 'remote' }],
      eligibility: ['unknown'],
      remoteOnly: true,
    });
    expect(result.pending[0].eligibility).toBe('unknown');
  });
});

describe('AC04-D04 public response variants', () => {
  it('TC-JP-AC04-027 processes 500 individually invalid rows without rejecting the batch', () => {
    const request = { jobs: Array(500).fill(null), keywords: ['QA'] };
    expect(validate(request)).toBe(true);
    const result = adaptShortlist(request);
    expect(result.errors).toEqual([]);
    expect(result.invalid).toHaveLength(500);
    expect(result.invalid[499].index).toBe(499);
    expect(validateOutput(result), JSON.stringify(validateOutput.errors)).toBe(
      true,
    );
  });
  it('TC-JP-AC04-038 validates a real identity conflict pending review', () => {
    const result = run({ jobs: [row, { ...row, company: 'Other' }] });
    expect(result.pending).toHaveLength(2);
    expect(
      result.pending.every((item) =>
        item.warnings.includes('IDENTITY_CONFLICT'),
      ),
    ).toBe(true);
    expect(validateOutput(result), JSON.stringify(validateOutput.errors)).toBe(
      true,
    );
  });
  it.each([
    ['INVALID_INPUT', null],
    ['INVALID_PROFILE', { jobs: [], keywords: ['QA'], profile: [] }],
    ['INVALID_JOBS', { jobs: 1, keywords: ['QA'] }],
    ['INVALID_KEYWORDS', { jobs: [], keywords: [] }],
    ['INVALID_SKILLS', { jobs: [], keywords: ['QA'], skills: [3] }],
    ['INVALID_EXCLUDE', { jobs: [], keywords: ['QA'], exclude: [3] }],
    ['INVALID_FILTER', { jobs: [], keywords: ['QA'], locations: [3] }],
    [
      'INVALID_MODALITY',
      { jobs: [], keywords: ['QA'], modalities: ['invalid'] },
    ],
    [
      'CONFLICTING_FILTERS',
      { jobs: [], keywords: ['QA'], modalities: ['onsite'], remoteOnly: true },
    ],
    ['INVALID_HISTORY', { jobs: [], keywords: ['QA'], applied: [3] }],
    ['INVALID_LIMIT', { jobs: [], keywords: ['QA'], limit: 0 }],
    ['INVALID_REMOTE', { jobs: [], keywords: ['QA'], remoteOnly: 1 }],
  ])('validates actual global error %s', (code, request) => {
    const result = adaptShortlist(request);
    expect(result.errors.map((e) => e.code)).toContain(code);
    expect(validateOutput(result), JSON.stringify(validateOutput.errors)).toBe(
      true,
    );
  });
  it.each([
    ['INVALID_JOB', null],
    ['INVALID_URL', { ...row, url: 'https://' }],
    ['INVALID_SOURCE', { ...row, source: '' }],
    ['INVALID_ID', { ...row, jobId: {} }],
    ['MISSING_IDENTITY', { title: 'QA', company: 'Example' }],
  ])(
    'validates actual row error %s and its original index',
    (code, invalid) => {
      const result = run({ jobs: [row, invalid] });
      expect(result.invalid[0]).toMatchObject({ code, index: 1 });
      expect(
        validateOutput(result),
        JSON.stringify(validateOutput.errors),
      ).toBe(true);
    },
  );
  it('validates trusted configuration, payload and output errors', () => {
    const cases = [
      [adaptShortlist({}, { jobs: 0 }), 'INVALID_CONFIGURATION'],
      [
        adaptShortlist(
          { jobs: [], keywords: ['QA'], extra: 'x'.repeat(100) },
          { payloadBytes: 50 },
        ),
        'PAYLOAD_TOO_LARGE',
      ],
      [
        adaptShortlist({ jobs: [], keywords: ['QA'] }, { outputBytes: 1 }),
        'OUTPUT_TOO_LARGE',
      ],
      [
        adaptShortlist({ jobs: [], keywords: ['QA'], extra: () => {} }),
        'INVALID_JSON',
      ],
    ];
    for (const [result, code] of cases) {
      expect(result.errors[0].code).toBe(code);
      expect(
        validateOutput(result),
        JSON.stringify(validateOutput.errors),
      ).toBe(true);
    }
  });
  it('validates excessive per-row evidence as a real indexed error', () => {
    const result = run({
      jobs: [
        {
          ...row,
          description:
            'Java Python SQL Git Selenium Playwright required '.repeat(400),
        },
      ],
    });
    expect(result.invalid[0]).toMatchObject({
      code: 'EVIDENCE_TOO_LARGE',
      index: 0,
    });
    expect(validateOutput(result), JSON.stringify(validateOutput.errors)).toBe(
      true,
    );
  });
  it('rejects invalid nested shapes and contradictory variants', () => {
    const result = run({ jobs: [row, null] });
    const changes = [
      (x) => {
        x.invalid[0].index = -1;
      },
      (x) => {
        x.invalid[0].code = null;
      },
      (x) => {
        x.shortlist[0].matched = null;
      },
      (x) => {
        x.shortlist[0].score = -1;
      },
      (x) => {
        x.errors = [
          { code: 'INVALID_INPUT', field: 'input', message: 'invalid' },
        ];
      },
      (x) => {
        x.stats.invalid = -1;
      },
    ];
    for (const change of changes) {
      const mutated = structuredClone(result);
      change(mutated);
      expect(validateOutput(mutated)).toBe(false);
    }
    expect(validateOutput(result)).toBe(true);
  });
  it('fails compilation for misspelled schema keywords under strictKeywords', () => {
    expect(() => ajv.compile({ type: 'string', maxLenght: 4 })).toThrow();
  });
});
