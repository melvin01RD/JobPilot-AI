import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { rankJobs } from '../../src/index.js';
const require = createRequire(import.meta.url);
const legacy = require('../../QA-Job-Shortlist/scripts/rank.cjs');
const base = {
  title: 'QA Engineer',
  company: 'Example',
  url: 'https://example.org/a',
  source: 'demo',
  jobId: '1',
  mode: 'remote',
  location: 'LATAM',
  eligibility: 'eligible',
  description: 'Java SQL',
  structuredSkills: ['Java', 'SQL'],
};
const input = {
  keywords: ['QA'],
  skills: ['Java', 'SQL'],
  exclude: [],
  remoteOnly: false,
  applied: [],
  limit: 10,
};
function compare(jobs, overrides = {}) {
  const options = { ...input, ...overrides };
  let old;
  try {
    const r = legacy({ ...options, jobs });
    old = {
      scores: r.shortlist.map((x) => x.score),
      skipped: r.skipped.map((x) => x.reason),
      invalid: r.invalid.length,
    };
  } catch (e) {
    old = { error: e.message };
  }
  let modern;
  try {
    const candidate = { title: 'QA', location: 'DR', skills: options.skills };
    const mapped = jobs.map(
      ({ structuredSkills, source, jobId, mode, ...rest }) => ({
        ...rest,
        skills: structuredSkills,
        provider: source,
        providerId: jobId,
        modality: mode,
      }),
    );
    const r = rankJobs(candidate, mapped, { limit: options.limit });
    modern = {
      scores: r.ranked.map((x) => x.match.score),
      pending: r.pending.map((x) => x.match.score),
      excluded: r.excluded.map((x) => x.reasons),
      invalid: r.stats.invalid,
    };
  } catch (e) {
    modern = { error: e.message };
  }
  return { old, modern };
}
const row = (scores, skipped = [], invalid = 0) => ({
  scores,
  skipped,
  invalid,
});
const core = (scores, pending = [], excluded = [], invalid = 0) => ({
  scores,
  pending,
  excluded,
  invalid,
});
const cases = [
  ['01 complete', [{}], {}, row([100]), core([100])],
  [
    '02 partial',
    [{ description: 'Java', structuredSkills: ['Java'] }],
    {},
    row([50]),
    core([50]),
  ],
  [
    '03 no match',
    [{ description: 'Ruby', structuredSkills: ['Ruby'] }],
    {},
    row([0]),
    core([0]),
  ],
  [
    '04 repeated skills',
    [{}],
    { skills: ['Java', 'java', 'SQL'] },
    row([100]),
    core([100]),
  ],
  ['05 no skills', [{}], { skills: [] }, row([null]), core([null])],
  [
    '06 case folding',
    [{ description: 'JAVA sql', structuredSkills: ['JAVA', 'sql'] }],
    {},
    row([100]),
    core([100]),
  ],
  [
    '07 C++',
    [{ description: 'C++', structuredSkills: ['C++'] }],
    { skills: ['C++'] },
    row([100]),
    core([100]),
  ],
  [
    '08 C#',
    [{ description: 'C#', structuredSkills: ['C#'] }],
    { skills: ['C#'] },
    row([100]),
    core([100]),
  ],
  [
    '09 NET',
    [{ description: '.NET', structuredSkills: ['.NET'] }],
    { skills: ['.NET'] },
    row([100]),
    core([100]),
  ],
  [
    '10 JavaScript',
    [{ description: 'JavaScript', structuredSkills: ['JavaScript'] }],
    { skills: ['JavaScript'] },
    row([100]),
    core([100]),
  ],
  [
    '11 Java boundary',
    [{ description: 'JavaScript', structuredSkills: ['JavaScript'] }],
    { skills: ['Java'] },
    row([0]),
    core([0]),
  ],
  [
    '12 description only',
    [{ description: 'Java SQL', structuredSkills: [] }],
    {},
    row([100]),
    core([0]),
  ],
  [
    '13 negation',
    [{ description: 'No Java required', structuredSkills: [] }],
    { skills: ['Java'] },
    row([100]),
    core([0]),
  ],
  [
    '14 optional',
    [{ description: 'SQL is optional', structuredSkills: [] }],
    { skills: ['SQL'] },
    row([100]),
    core([0]),
  ],
  [
    '15 remote',
    [{ mode: 'remote' }],
    { remoteOnly: true },
    row([100]),
    core([100]),
  ],
  [
    '16 hybrid',
    [{ mode: 'hybrid' }],
    { remoteOnly: true },
    row([], ['remote-unconfirmed']),
    core([100]),
  ],
  [
    '17 onsite',
    [{ mode: 'onsite' }],
    { remoteOnly: true },
    row([], ['remote-unconfirmed']),
    core([100]),
  ],
  [
    '18 worldwide unknown',
    [{ location: 'Worldwide', eligibility: 'unknown' }],
    {},
    row([100]),
    core([], [100]),
  ],
  ['19 LATAM eligible', [{ location: 'LATAM' }], {}, row([100]), core([100])],
  [
    '20 US restriction',
    [{ location: 'US only', eligibility: 'restricted' }],
    {},
    row([], ['location-restricted']),
    core([], [], [['geographic restriction']]),
  ],
  [
    '21 DR unknown',
    [{ location: 'Dominican Republic', eligibility: 'unknown' }],
    {},
    row([100]),
    core([], [100]),
  ],
  [
    '22 unknown location',
    [{ location: undefined, eligibility: 'unknown' }],
    {},
    row([100]),
    core([], [100]),
  ],
  [
    '23 missing eligibility',
    [{ eligibility: undefined }],
    {},
    row([100]),
    core([], [100]),
  ],
  [
    '24 duplicate ID',
    [{}, { url: 'https://example.org/b' }],
    {},
    row([100], ['duplicate']),
    core([100], [], [['duplicate']]),
  ],
  [
    '25 duplicate URL',
    [{}, { jobId: '2' }],
    {},
    row([100], ['duplicate']),
    core([100], [], [['duplicate']]),
  ],
  [
    '26 URL tracking',
    [
      { url: 'https://example.org/a?utm_source=x' },
      { jobId: '2', url: 'https://example.org/a?gclid=y' },
    ],
    {},
    row([100], ['duplicate']),
    core([100], [], [['duplicate']]),
  ],
  [
    '27 different sources',
    [{}, { source: 'other', url: 'https://example.org/b' }],
    {},
    row([100, 100]),
    core([100, 100]),
  ],
  [
    '28 applied ID',
    [{}],
    { applied: ['1'] },
    row([], ['applied']),
    core([100]),
  ],
  [
    '29 no ID',
    [{ jobId: undefined }],
    {},
    row([100]),
    core([], [], [['provider and providerId required together']], 1),
  ],
  [
    '30 missing title',
    [{ title: undefined }],
    {},
    row([], [], 1),
    core([], [], [['job.title required']], 1),
  ],
  [
    '31 null skills',
    [{}],
    { skills: null },
    row([null]),
    { error: 'candidate.skills invalid' },
  ],
  ['32 empty jobs', [], {}, row([]), core([])],
  ['33 wrong mode', [{ mode: 'space' }], {}, row([], [], 1), core([100])],
  [
    '34 invalid URL',
    [{ url: 'not-a-url' }],
    {},
    row([], [], 1),
    core([], [], [['job.url invalid']], 1),
  ],
  [
    '35 partially invalid',
    [{}, { jobId: '2', url: 'bad' }],
    {},
    row([100], [], 1),
    core([100], [], [['job.url invalid']], 1),
  ],
  ['36 zero limit', [{}], { limit: 0 }, { error: 'Invalid limit' }, core([])],
  ['37 limit 51', [{}], { limit: 51 }, { error: 'Invalid limit' }, core([100])],
  [
    '38 tie',
    [{}, { jobId: '2', url: 'https://example.org/b' }],
    {},
    row([100, 100]),
    core([100, 100]),
  ],
  [
    '39 title mismatch',
    [{ title: 'Sales' }],
    {},
    row([], ['no-title-match']),
    core([100]),
  ],
  [
    '40 excluded title',
    [{ title: 'QA Lead' }],
    { exclude: ['Lead'] },
    row([], ['excluded-title']),
    core([100]),
  ],
  [
    '41 score precision',
    [{ description: 'Java', structuredSkills: ['Java'] }],
    { skills: ['Java', 'SQL', 'Ruby'] },
    row([33]),
    core([(1 / 3) * 100]),
  ],
  [
    '42 HTTP URL',
    [{ url: 'http://example.org/a' }],
    {},
    row([], [], 1),
    core([100]),
  ],
  [
    '43 missing structured skills',
    [{ structuredSkills: undefined }],
    {},
    row([100]),
    core([], [], [['job.skills invalid']], 1),
  ],
];
describe('historical differential', () => {
  it.each(cases)(
    'DIFF-%s',
    (name, changes, options, oldExpected, newExpected) => {
      const jobs = changes.map((x) => ({ ...base, ...x }));
      const a = compare(jobs, options);
      expect(a.old, name).toEqual(oldExpected);
      expect(a.modern, name).toEqual(newExpected);
      expect(compare(jobs, options)).toEqual(a);
    },
  );
});
