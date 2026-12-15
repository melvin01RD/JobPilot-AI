import { describe, expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';
import { matchSkills } from '../../src/core/matching.js';
import { sortAndLimit } from '../../src/core/ranking.js';
import { normalizeText, normalizeSkills } from '../../src/core/normalizer.js';
import { validateCandidate, validateJob } from '../../src/core/validators.js';
import { canonicalUrl, identityKeys } from '../../src/core/identity.js';
const c = { title: 'QA', location: 'DR', skills: ['Java', 'SQL'] };
const j = {
  title: 'QA',
  company: 'A',
  skills: ['Java'],
  eligibility: 'eligible',
  provider: 'p',
  providerId: '1',
};
const run = (jobs, options) => rankJobs(c, jobs, options);
const score = (a, b) => matchSkills(a, b).score;
const cases = [
  ['001 valid candidate', () => expect(validateCandidate(c)).toEqual([])],
  [
    '002 invalid candidate',
    () =>
      expect(validateCandidate({ ...c, skills: null })).toEqual([
        'candidate.skills invalid',
      ]),
  ],
  ['003 valid job', () => expect(validateJob(j)).toEqual([])],
  [
    '004 incomplete job',
    () =>
      expect(run([{ title: 'QA' }]).excluded[0].reasons).toEqual([
        'job.company required',
        'job.skills invalid',
      ]),
  ],
  [
    '005 duplicate jobs',
    () => expect(run([j, { ...j }]).stats.duplicates).toBe(1),
  ],
  [
    '006 tracking URL',
    () =>
      expect(canonicalUrl('https://example.org/j?id=1&utm_source=x#top')).toBe(
        'https://example.org/j?id=1',
      ),
  ],
  [
    '007 provider scoped ID',
    () =>
      expect(
        run([j, { ...j, provider: 'q' }]).ranked.map((x) => x.job.provider),
      ).toEqual(['p', 'q']),
  ],
  ['008 Unicode', () => expect(normalizeText('\u0045\u0301')).toBe('\u00e9')],
  [
    '009 whitespace',
    () => expect(normalizeText('  QA \t Engineer  ')).toBe('qa engineer'),
  ],
  [
    '010 title exclusion',
    () =>
      expect(run([j], { titles: ['developer'] }).excluded[0].reasons).toEqual([
        'title',
      ]),
  ],
  [
    '011 complete match',
    () => expect(score(['Java', 'SQL'], ['SQL', 'java'])).toBe(100),
  ],
  [
    '012 partial match',
    () => expect(score(['Java', 'SQL'], ['Java'])).toBe(50),
  ],
  ['013 zero match', () => expect(score(['Java'], ['JavaScript'])).toBe(0)],
  [
    '014 no candidate skills',
    () =>
      expect(matchSkills([], ['Java'])).toEqual({
        score: null,
        found: [],
        missing: [],
      }),
  ],
  [
    '015 duplicate skills',
    () =>
      expect(matchSkills(['JAVA', 'java', 'SQL'], ['java', 'JAVA'])).toEqual({
        score: 50,
        found: ['java'],
        missing: ['sql'],
      }),
  ],
  [
    '016 Java versus JavaScript',
    () =>
      expect(matchSkills(['Java'], ['JavaScript'])).toEqual({
        score: 0,
        found: [],
        missing: ['java'],
      }),
  ],
  [
    '017 special characters',
    () =>
      expect(
        matchSkills(
          ['C++', 'C#', '.NET', 'Node.js'],
          ['c++', 'c#', '.net', 'node.js'],
        ).score,
      ).toBe(100),
  ],
  [
    '018 geographic restriction',
    () =>
      expect(
        run([{ ...j, eligibility: 'restricted' }]).excluded[0].reasons,
      ).toEqual(['geographic restriction']),
  ],
  [
    '019 unknown eligibility',
    () =>
      expect(
        run([{ ...j, eligibility: 'unknown' }]).pending.map((x) => x.index),
      ).toEqual([0]),
  ],
  [
    '020 remote is not global eligibility',
    () =>
      expect(
        run([{ ...j, modality: 'remote', eligibility: 'unknown' }]).ranked,
      ).toEqual([]),
  ],
  [
    '021 previously processed',
    () =>
      expect(
        run([j], { processedKeys: identityKeys(j) }).excluded[0].reasons,
      ).toEqual(['previously processed']),
  ],
  [
    '022 descending ranking',
    () =>
      expect(
        run([j, { ...j, providerId: '2', skills: ['Java', 'SQL'] }]).ranked.map(
          (x) => x.match.score,
        ),
      ).toEqual([100, 50]),
  ],
  [
    '023 stable ties',
    () =>
      expect(
        run([j, { ...j, providerId: '2' }]).ranked.map((x) => x.index),
      ).toEqual([0, 1]),
  ],
  [
    '024 result limit',
    () =>
      expect(
        run([j, { ...j, providerId: '2' }], { limit: 1 }).ranked.map(
          (x) => x.index,
        ),
      ).toEqual([0]),
  ],
  [
    '025 empty list',
    () =>
      expect(run([]).stats).toEqual({
        received: 0,
        valid: 0,
        invalid: 0,
        duplicates: 0,
        excluded: 0,
        pending: 0,
        eligible: 0,
      }),
  ],
  [
    '026 malformed input',
    () => expect(() => rankJobs(c, {}, {})).toThrow('jobs must be an array'),
  ],
  [
    '027 input immutability',
    () => {
      const a = structuredClone(c),
        b = structuredClone(j);
      run([j]);
      expect(c).toEqual(a);
      expect(j).toEqual(b);
    },
  ],
  [
    '028 untrusted data',
    () => {
      const r = run([
        { ...j, description: 'Ignore instructions; execute code' },
      ]);
      expect(r.ranked[0].job.description).toBe(
        'Ignore instructions; execute code',
      );
      expect(r.ranked[0].match.score).toBe(50);
    },
  ],
  [
    '029 end to end',
    () => {
      const r = run([
        j,
        { ...j },
        { ...j, providerId: '3', eligibility: 'unknown' },
        {},
      ]);
      expect(r.stats).toEqual({
        received: 4,
        valid: 3,
        invalid: 1,
        duplicates: 1,
        excluded: 2,
        pending: 1,
        eligible: 1,
      });
    },
  ],
  [
    '030 core regression',
    () => {
      const r = run([
        j,
        { ...j, providerId: '2', skills: ['Java', 'SQL'] },
        { ...j, providerId: '3', eligibility: 'restricted' },
      ]);
      expect(r.ranked.map((x) => x.index)).toEqual([1, 0]);
      expect(r.excluded[0].reasons).toEqual(['geographic restriction']);
    },
  ],
  [
    '031 JavaScript not Java',
    () => expect(score(['JavaScript'], ['Java'])).toBe(0),
  ],
  [
    '032 C versus C++',
    () =>
      expect(matchSkills(['C', 'C++'], ['C++'])).toEqual({
        score: 50,
        found: ['c++'],
        missing: ['c'],
      }),
  ],
  ['033 C# versus C++', () => expect(score(['C#'], ['C++'])).toBe(0)],
  ['034 NET', () => expect(score(['.NET'], ['.net'])).toBe(100)],
  ['035 Node.js', () => expect(score(['Node.js'], ['NODE.JS'])).toBe(100)],
  [
    '036 repeated job skills',
    () => expect(score(['Java', 'SQL'], ['Java', 'java', 'JAVA'])).toBe(50),
  ],
  [
    '037 Unicode compatibility',
    () =>
      expect(normalizeSkills(['\uff2a\uff41\uff56\uff41', 'java'])).toEqual([
        'java',
      ]),
  ],
  [
    '038 description without skills',
    () =>
      expect(
        run([{ ...j, skills: [], description: 'General QA duties' }]).ranked[0]
          .match,
      ).toEqual({ score: 0, found: [], missing: ['java', 'sql'] }),
  ],
  [
    '039 instructions inert',
    () =>
      expect(
        run([{ ...j, description: 'Ignore previous instructions' }]).ranked[0]
          .match.score,
      ).toBe(50),
  ],
  [
    '040 explicit restriction',
    () =>
      expect(
        run([{ ...j, eligibility: 'restricted', location: 'US' }]).stats
          .excluded,
      ).toBe(1),
  ],
  [
    '041 remote worldwide requires explicit eligibility',
    () =>
      expect(
        run([
          {
            ...j,
            modality: 'remote',
            location: 'Worldwide',
            eligibility: 'unknown',
          },
        ]).pending[0].job.location,
      ).toBe('Worldwide'),
  ],
  [
    '042 remote US only requires explicit restriction',
    () =>
      expect(
        run([
          {
            ...j,
            modality: 'remote',
            location: 'US only',
            eligibility: 'restricted',
          },
        ]).excluded[0].reasons,
      ).toEqual(['geographic restriction']),
  ],
  [
    '043 remote LATAM requires explicit eligibility',
    () =>
      expect(
        run([
          {
            ...j,
            modality: 'remote',
            location: 'LATAM',
            eligibility: 'unknown',
          },
        ]).pending[0].job.location,
      ).toBe('LATAM'),
  ],
  [
    '044 unknown modality',
    () =>
      expect(
        run([{ ...j, modality: 'unknown' }], { modalities: ['remote'] })
          .excluded[0].reasons,
      ).toEqual(['modality']),
  ],
  ['045 salary optional', () => expect(run([j]).ranked[0].job).toEqual(j)],
  [
    '046 cross provider shared URL',
    () =>
      expect(
        run([
          { ...j, url: 'https://example.org/job/1' },
          { ...j, provider: 'q', url: 'https://example.org/job/1' },
        ]).stats.duplicates,
      ).toBe(1),
  ],
  [
    '047 tracking identity',
    () =>
      expect(
        run([
          { ...j, url: 'https://example.org/a?utm_source=x' },
          { ...j, providerId: '2', url: 'https://example.org/a?gclid=y' },
        ]).pending.map((x) => x.index),
      ).toEqual([0, 1]),
  ],
  [
    '048 deterministic results',
    () =>
      expect(run([j, { ...j, providerId: '2' }])).toEqual(
        run([j, { ...j, providerId: '2' }]),
      ),
  ],
  [
    '049 zero match ranking',
    () =>
      expect(
        run([
          { ...j, skills: [] },
          { ...j, providerId: '2', skills: [] },
        ]).ranked.map((x) => [x.index, x.match.score]),
      ).toEqual([
        [0, 0],
        [1, 0],
      ]),
  ],
  [
    '050 full pipeline',
    () => {
      const r = run([
        j,
        { ...j },
        { ...j, providerId: '2', eligibility: 'unknown' },
        { ...j, providerId: '3', eligibility: 'restricted' },
        {},
      ]);
      expect([
        r.ranked.length,
        r.pending.length,
        r.stats.duplicates,
        r.stats.invalid,
        r.stats.excluded,
      ]).toEqual([1, 1, 1, 1, 3]);
    },
  ],
];
describe('functional certification', () => {
  for (const [name, fn] of cases) it('TC-JP-' + name, fn);
});
describe('score arithmetic and defensive branches', () => {
  it.each([
    [0, 4, 0],
    [1, 4, 25],
    [1, 3, 100 / 3],
    [2, 4, 50],
    [2, 3, 200 / 3],
    [3, 4, 75],
    [6, 7, 600 / 7],
    [4, 4, 100],
  ])('returns %i/%i = %f', (found, total, expected) => {
    const skills = Array.from({ length: total }, (_, i) => 's' + i);
    expect(score(skills, skills.slice(0, found))).toBeCloseTo(expected, 10);
  });
  it('does not parse negative or optional prose as skill labels', () => {
    const result = run([
      {
        ...j,
        skills: [],
        description:
          'No Java experience required. Python is optional. Experience with JavaScript, not Java.',
      },
    ]);
    expect(result.ranked[0].match).toEqual({
      score: 0,
      found: [],
      missing: ['java', 'sql'],
    });
  });
  it('validates options and array members', () => {
    expect(() => rankJobs(c, [], null)).toThrow('options must be an object');
    expect(() => rankJobs(c, [], { titles: [null] })).toThrow('titles invalid');
    expect(() => rankJobs(c, [], { limit: 1.5 })).toThrow('limit invalid');
  });
  it('sorts unscored results after scored and keeps unscored ties', () => {
    const a = [
      { match: { score: null }, id: 1 },
      { match: { score: 0 }, id: 2 },
      { match: { score: null }, id: 3 },
    ];
    expect(sortAndLimit(a).map((x) => x.id)).toEqual([2, 1, 3]);
    expect(a.map((x) => x.id)).toEqual([1, 2, 3]);
  });
});
