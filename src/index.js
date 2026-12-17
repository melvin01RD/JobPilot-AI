import { validateCandidate, validateJob } from './core/validators.js';
import { identityKeys, requirementFingerprint } from './core/identity.js';
import { filterJob } from './core/filters.js';
import { matchSkills } from './core/matching.js';
import { sortAndLimit } from './core/ranking.js';
import { normalizeText } from './core/normalizer.js';
import { consolidateJobRecords } from './core/consolidation.js';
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
  const ranked = [],
    pending = [],
    excluded = [],
    groups = [],
    byKey = new Map();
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
    const reasons = filterJob(job, options, keys);
    const processed = reasons.includes('previously processed');
    if (
      reasons.some(
        (reason) =>
          reason !== 'geographic restriction' &&
          reason !== 'previously processed',
      )
    ) {
      excluded.push({ index, reasons });
      return;
    }
    const entry = {
      index,
      job,
      keys,
      restricted: reasons.includes('geographic restriction'),
      processed,
      reasons,
    };
    const linked = [
      ...new Set(keys.map((key) => byKey.get(key)).filter(Boolean)),
    ];
    const group = linked[0] ?? [];
    if (!linked.length) groups.push(group);
    for (const other of linked.slice(1)) {
      group.push(...other);
      groups.splice(groups.indexOf(other), 1);
      for (const existing of other)
        for (const key of existing.keys) byKey.set(key, group);
    }
    group.push(entry);
    for (const key of keys) byKey.set(key, group);
  });
  for (const group of groups) {
    let identityConflict = false;
    const conflictingFields = new Set();
    if (group.length > 1) {
      const byProviderId = new Map(),
        byProviderUrl = new Map();
      if (
        new Set(group.map((entry) => normalizeText(entry.job.company))).size > 1
      ) {
        identityConflict = true;
        conflictingFields.add('company');
      }
      for (const field of ['title', 'location', 'modality']) {
        const values = group
          .map((entry) => normalizeText(entry.job[field]))
          .filter((value) => value && value !== 'unknown');
        if (new Set(values).size > 1) {
          identityConflict = true;
          conflictingFields.add(field);
        }
      }
      const requirements = group
        .map((entry) => entry.job[requirementFingerprint])
        .filter((value) => typeof value === 'string' && value.length > 0);
      if (new Set(requirements).size > 1) {
        identityConflict = true;
        conflictingFields.add('requirements');
      }
      const descriptions = group
        .map((entry) => normalizeText(entry.job.description))
        .filter(Boolean);
      if (new Set(descriptions).size > 1) {
        identityConflict = true;
        conflictingFields.add('description');
      }
      for (const entry of group) {
        const idKey = entry.keys.find((key) => key.startsWith('provider:'));
        const urlKey = entry.keys.find((key) => key.startsWith('url:'));
        if (!idKey || !urlKey) continue;
        const [provider] = JSON.parse(idKey.slice('provider:'.length));
        const providerUrl = JSON.stringify([provider, urlKey]);
        if (
          (byProviderId.has(idKey) && byProviderId.get(idKey) !== urlKey) ||
          (byProviderUrl.has(providerUrl) &&
            byProviderUrl.get(providerUrl) !== idKey)
        ) {
          identityConflict = true;
          conflictingFields.add('identity');
        }
        byProviderId.set(idKey, urlKey);
        byProviderUrl.set(providerUrl, idKey);
      }
    }
    if (identityConflict) {
      for (const entry of group) {
        if (entry.processed || entry.restricted) {
          excluded.push({ index: entry.index, reasons: entry.reasons });
          continue;
        }
        pending.push({
          index: entry.index,
          job: structuredClone(entry.job),
          match: matchSkills(candidate.skills, entry.job.skills),
          warnings: ['IDENTITY_CONFLICT'],
          provenance: {
            sourceIndexes: group
              .map((item) => item.index)
              .sort((a, b) => a - b),
            mergedFields: [],
            fieldOrigins: {},
            conflictingFields: [...conflictingFields].sort(),
          },
        });
      }
      continue;
    }
    if (group.some((entry) => entry.processed)) {
      for (const entry of group)
        excluded.push({
          index: entry.index,
          reasons: entry.processed ? entry.reasons : ['previously processed'],
        });
      continue;
    }
    const accepted = group.filter((entry) => !entry.restricted);
    const restricted = group.filter((entry) => entry.restricted);
    for (const entry of restricted)
      excluded.push({
        index: entry.index,
        reasons: ['geographic restriction'],
      });
    if (!accepted.length) continue;
    const winner =
      accepted.find((entry) => entry.job.eligibility === 'eligible') ??
      accepted[0];
    for (const entry of accepted)
      if (entry !== winner) {
        duplicates++;
        excluded.push({ index: entry.index, reasons: ['duplicate'] });
      }
    const consolidated = consolidateJobRecords(accepted, winner);
    const item = {
      index: winner.index,
      job: consolidated.job,
      match: matchSkills(candidate.skills, consolidated.job.skills),
      ...(accepted.length > 1
        ? {
            provenance: {
              sourceIndexes: consolidated.sourceIndexes,
              mergedFields: consolidated.mergedFields,
              fieldOrigins: consolidated.fieldOrigins,
              conflictingFields: [],
            },
          }
        : {}),
    };
    if (restricted.length)
      item.warnings = ['conflicting geographic eligibility'];
    (winner.job.eligibility === 'eligible' && !restricted.length
      ? ranked
      : pending
    ).push(item);
  }
  ranked.sort((a, b) => a.index - b.index);
  pending.sort((a, b) => a.index - b.index);
  excluded.sort((a, b) => a.index - b.index);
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
