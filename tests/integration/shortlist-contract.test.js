import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv';
import { describe, expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const inputSchema = read('../../src/contracts/shortlist-input-v1.schema.json');
const outputSchema = read(
  '../../src/contracts/shortlist-output-v1.schema.json',
);
const example = read('../../examples/input.json');
const ajv = new Ajv({
  allErrors: true,
  coerceTypes: false,
  useDefaults: false,
  removeAdditional: false,
});
const input = ajv.compile(inputSchema);
const output = ajv.compile(outputSchema);
const job = ajv.compile({
  $ref: 'urn:jobpilot:qa-shortlist:input:1#/definitions/job',
});
const row = {
  title: 'QA',
  company: 'Example',
  jobId: '1',
  eligibility: 'eligible',
  requirements: ['Java'],
};
const request = { jobs: [row], keywords: ['QA'], skills: ['Java'] };
const check = (validate, data) =>
  expect(validate(data), JSON.stringify(validate.errors)).toBe(true);

describe('AC-04 JSON Schema contracts', () => {
  it('TC-JP-AC04-001/002/012/015/020/021/046/050 compiles schemas and accepts representative requests', () => {
    for (const value of [
      { jobs: [], keywords: ['QA'] },
      example,
      request,
      {
        jobs: [],
        profile: {
          targetTitles: ['QA'],
          experience: '初級',
          applicationHistory: [{ source: 'board', jobId: 1 }],
        },
        extra: true,
      },
      {
        jobs: [],
        keywords: null,
        profile: { targetTitles: ['QA'] },
        applied: ['unscoped'],
      },
    ]) {
      check(input, value);
      expect(adaptShortlist(value).errors).toEqual([]);
    }
    check(job, row);
  });

  it.each([
    ['003/004/005', null],
    ['003', {}],
    ['005', []],
    ['006', { keywords: ['QA'] }],
    ['007', { jobs: {}, keywords: ['QA'] }],
    ['008', { jobs: [] }],
    ['009/022', { jobs: [], keywords: [] }],
    ['009', { jobs: [], keywords: [' '] }],
    ['013', { jobs: [], keywords: ['QA'], profile: [] }],
    ['014', { jobs: [], keywords: ['QA'], profile: { experience: 1 } }],
    [
      '016',
      { jobs: [], keywords: ['QA'], profile: { applicationHistory: [false] } },
    ],
    ['017', { jobs: [], keywords: ['QA'], processedKeys: [false] }],
    ['018', { jobs: [], keywords: ['QA'], applied: [false] }],
    ['026', { jobs: [], keywords: ['QA'], limit: 0 }],
    ['025', { jobs: [], keywords: ['QA'], limit: 51 }],
    ['028', { jobs: Array(501).fill({}), keywords: ['QA'] }],
  ])('TC-JP-AC04-%s rejects invalid global input', (_id, value) => {
    expect(input(value)).toBe(false);
    expect(adaptShortlist(value).errors.length).toBeGreaterThan(0);
  });

  it('TC-JP-AC04-010/011/027/029/030/053 isolates invalid rows without rejecting the envelope', () => {
    const value = {
      jobs: [null, row, { title: 'QA' }],
      keywords: ['QA'],
      configuration: { jobs: 1 },
    };
    check(input, value);
    expect(job(null)).toBe(false);
    const result = adaptShortlist(value);
    expect(result.invalid.map((x) => x.index)).toEqual([0, 2]);
    expect(result.shortlist[0].index).toBe(1);
    check(output, result);
    check(input, { jobs: Array(500).fill(null), keywords: ['QA'] });
  });

  it('TC-JP-AC04-019/031/032/033/034/035/036/037/038/047/055 validates real response variants', () => {
    const values = [
      request,
      { jobs: [], keywords: ['QA'] },
      { jobs: [row, null], keywords: ['QA'] },
      {},
      { jobs: [{ ...row, eligibility: 'unknown' }], keywords: ['QA'] },
      { jobs: [row, { ...row, company: 'Other' }], keywords: ['QA'] },
      { jobs: [row, { ...row, location: 'Madrid' }], keywords: ['QA'] },
      { jobs: [], keywords: ['QA'], applied: ['unscoped'] },
    ];
    for (const value of values) check(output, adaptShortlist(value));
    check(output, adaptShortlist(request, { jobs: 0 }));
  });

  it('TC-JP-AC04-039/040/041/042/043/044/045 rejects corrupted real responses', () => {
    const original = adaptShortlist(request);
    const mutations = [
      (x) => {
        x.version = '2';
      },
      (x) => {
        delete x.stats;
      },
      (x) => {
        x.shortlist = {};
      },
      (x) => {
        x.shortlist[0].score = 101;
      },
      (x) => {
        x.shortlist[0].displayScore = -1;
      },
      (x) => {
        x.shortlist[0].eligibility = 'maybe';
      },
      (x) => {
        x.shortlist[0].evidence[0].kind = 'invented';
      },
      (x) => {
        x.extra = true;
      },
      (x) => {
        x.errors = [{ code: 4 }];
      },
    ];
    for (const mutate of mutations) {
      const clone = structuredClone(original);
      mutate(clone);
      expect(output(clone)).toBe(false);
    }
    check(output, original);
  });

  it('TC-JP-AC04-048/049/051/052 validates deterministic adapter and real CLI output without mutation', () => {
    const before = structuredClone(request);
    const result = adaptShortlist(request);
    expect(adaptShortlist(request)).toEqual(result);
    expect(request).toEqual(before);
    const cli = fileURLToPath(
      new URL('../../scripts/shortlist.js', import.meta.url),
    );
    const path = fileURLToPath(
      new URL('../../examples/input.json', import.meta.url),
    );
    const run = spawnSync(process.execPath, [cli, '--input', path], {
      encoding: 'utf8',
    });
    expect(run.status).toBe(0);
    expect(JSON.parse(run.stdout)).toEqual(adaptShortlist(example));
    check(output, JSON.parse(run.stdout));
  });

  it('TC-JP-AC04-023/024/025/026 exercises field boundaries and errors', () => {
    for (const limit of [1, 50]) {
      const value = { jobs: [], keywords: ['x'.repeat(160)], limit };
      check(input, value);
      expect(adaptShortlist(value).errors).toEqual([]);
    }
    for (const value of [
      { jobs: [], keywords: ['x'.repeat(161)] },
      { jobs: [], keywords: ['QA'], skills: Array(201).fill('x') },
      { jobs: [], keywords: ['QA'], remoteOnly: 'true' },
    ]) {
      expect(input(value)).toBe(false);
      expect(adaptShortlist(value).errors.length).toBeGreaterThan(0);
    }
    const result = adaptShortlist({ jobs: [], keywords: [], remoteOnly: 1 });
    expect(result.errors.map((x) => x.code)).toEqual([
      'INVALID_KEYWORDS',
      'INVALID_REMOTE',
    ]);
    check(output, result);
  });

  it('TC-JP-AC04-054 documents semantic checks that remain in the runtime', () => {
    const cases = [
      [{ jobs: [], keywords: ['😀'.repeat(81)] }, 'INVALID_KEYWORDS', true],
      [
        {
          jobs: [],
          keywords: ['QA'],
          remoteOnly: true,
          modalities: ['onsite'],
        },
        'CONFLICTING_FILTERS',
        false,
      ],
      [
        { jobs: [], keywords: ['QA'], applied: ['https://'] },
        'INVALID_HISTORY',
        true,
      ],
      [
        {
          jobs: [],
          keywords: ['QA'],
          profile: { locationPreferences: Array(51).fill('x') },
        },
        'INVALID_FILTER',
        false,
      ],
    ];
    for (const [value, code, structurallyValid] of cases) {
      expect(input(value)).toBe(structurallyValid);
      expect(adaptShortlist(value).errors.map((x) => x.code)).toContain(code);
      check(output, adaptShortlist(value));
    }
    const malformedUrl = { ...row, url: 'https://', jobId: undefined };
    check(job, malformedUrl);
    expect(
      adaptShortlist({ jobs: [malformedUrl], keywords: ['QA'] }).invalid[0]
        .code,
    ).toBe('INVALID_URL');
  });
});
