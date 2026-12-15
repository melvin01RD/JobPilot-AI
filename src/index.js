import { validateCandidate, validateJob } from './core/validators.js';
import { identityKeys } from './core/identity.js';
import { filterJob } from './core/filters.js';
import { matchSkills } from './core/matching.js';
import { sortAndLimit } from './core/ranking.js';
/** Rank data offline without mutating inputs. Invalid jobs are reported. */
export function rankJobs(candidate, jobs, options = {}) {
  const errors = validateCandidate(candidate);
  if (errors.length) throw new TypeError(errors.join('; '));
  if (!Array.isArray(jobs)) throw new TypeError('jobs must be an array');
  if (!options || typeof options !== 'object' || Array.isArray(options))
    throw new TypeError('options must be an object');
  for (const field of [
    'titles',
    'keywords',
    'exclude',
    'modalities',
    'locations',
    'processedKeys',
  ])
    if (
      options[field] !== undefined &&
      (!Array.isArray(options[field]) ||
        !options[field].every((x) => typeof x === 'string' && x.trim()))
    )
      throw new TypeError(field + ' invalid');
  if (
    options.limit !== undefined &&
    (!Number.isInteger(options.limit) || options.limit < 0)
  )
    throw new TypeError('limit invalid');
  const seen = new Set(),
    ranked = [],
    pending = [],
    excluded = [];
  let valid = 0,
    duplicates = 0;
  jobs.forEach((job, index) => {
    const problems = validateJob(job);
    if (problems.length) {
      excluded.push({ index, reasons: problems });
      return;
    }
    valid++;
    const keys = identityKeys(job);
    if (keys.some((key) => seen.has(key))) {
      duplicates++;
      excluded.push({ index, reasons: ['duplicate'] });
      return;
    }
    keys.forEach((key) => seen.add(key));
    const reasons = filterJob(job, options, keys);
    if (reasons.length) {
      excluded.push({ index, reasons });
      return;
    }
    const item = {
      index,
      job: structuredClone(job),
      match: matchSkills(candidate.skills, job.skills),
    };
    (job.eligibility === 'eligible' ? ranked : pending).push(item);
  });
  return {
    ranked: sortAndLimit(ranked, options.limit),
    pending: sortAndLimit(pending, options.limit),
    excluded,
    stats: {
      received: jobs.length,
      valid,
      invalid: jobs.length - valid,
      duplicates,
      excluded: excluded.length,
      pending: pending.length,
      eligible: ranked.length,
    },
  };
}
