import { describe, it, expect } from 'vitest';
import { normalizeText, normalizeSkills } from '../../src/core/normalizer.js';
import { canonicalUrl, identityKeys } from '../../src/core/identity.js';
import { validateCandidate, validateJob } from '../../src/core/validators.js';
import { matchSkills } from '../../src/core/matching.js';
import { filterJob } from '../../src/core/filters.js';
const job = {
  title: 'QA',
  company: 'Example',
  skills: ['JavaScript'],
  eligibility: 'eligible',
};
describe('core', () => {
  it('normalizes Unicode, spaces and duplicate skills', () => {
    expect(
      normalizeText(
        String.fromCodePoint(
          32,
          32,
          0xff2a,
          0xff41,
          0xff56,
          0xff41,
          32,
          32,
          32,
        ) + 'Script ',
      ),
    ).toBe('java script');
    expect(normalizeText(null)).toBe('');
    expect(normalizeSkills([' Java ', 'java'])).toEqual(['java']);
  });
  it('validates candidate and jobs', () => {
    expect(
      validateCandidate({ title: 'QA', location: 'DR', skills: [] }),
    ).toEqual([]);
    expect(validateCandidate(null)).not.toEqual([]);
    expect(validateCandidate({})).toHaveLength(3);
    expect(validateJob(job)).toEqual([]);
    expect(validateJob(null)).not.toEqual([]);
    expect(
      validateJob({
        title: 'x',
        company: 'x',
        skills: [],
        url: 'javascript:alert(1)',
        provider: 'x',
      }),
    ).toHaveLength(2);
  });
  it('canonicalizes tracking and scopes provider IDs', () => {
    expect(canonicalUrl('https://example.com/a?utm_source=x&id=2#x')).toBe(
      'https://example.com/a?id=2',
    );
    expect(identityKeys({ provider: 'A', providerId: '1' })).not.toEqual(
      identityKeys({ provider: 'B', providerId: '1' }),
    );
  });
  it('matches exact distinct labels and special characters', () => {
    expect(
      matchSkills(
        ['Java', 'Java', 'C++', 'C#', '.NET', 'Node.js'],
        ['JavaScript', 'C++', 'C#', '.NET', 'node.js'],
      ),
    ).toEqual({
      score: 80,
      found: ['c++', 'c#', '.net', 'node.js'],
      missing: ['java'],
    });
    expect(matchSkills([], []).score).toBeNull();
    expect(matchSkills(['x'], []).score).toBe(0);
    expect(matchSkills(['x'], ['X']).score).toBe(100);
  });
  it('applies configurable filters', () => {
    expect(
      filterJob(
        job,
        {
          titles: ['developer'],
          keywords: ['api'],
          exclude: ['qa'],
          modalities: ['remote'],
          locations: ['DR'],
          processedKeys: ['key'],
        },
        ['key'],
      ),
    ).toHaveLength(6);
    expect(filterJob({ ...job, eligibility: 'restricted' }, {}, [])).toContain(
      'geographic restriction',
    );
  });
});
