import { LIMITS, inspectPayload } from './limits.js';
import { rankJobs } from '../../index.js';
import {
  canonicalUrl,
  identityKeys,
  requirementFingerprint,
} from '../../core/identity.js';
import { matchSkills } from '../../core/matching.js';
import { sortAndLimit } from '../../core/ranking.js';
import { containsTerm, extractSkills, SKILLS } from './skills.js';
const object = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const error = (code, message, field, index) => ({
  code,
  message,
  field,
  ...(index === undefined ? {} : { index }),
});
const boundedStrings = (x, limits) =>
  Array.isArray(x) &&
  x.length <= limits.terms &&
  x.every(
    (v) => typeof v === 'string' && v.trim() && v.length <= limits.termLength,
  );
function boundedUrl(value, limits) {
  if (
    typeof value !== 'string' ||
    value.length > limits.url ||
    /\s/u.test(value)
  )
    throw new Error('invalid URL');
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password)
    throw new Error('invalid URL');
  for (const key of [...u.searchParams.keys()])
    if (/^(trk|trackingid)$/iu.test(key)) u.searchParams.delete(key);
  return canonicalUrl(u.href);
}
const encodeId = (value) =>
  'id:' + Buffer.from(String(value).trim(), 'utf8').toString('hex');
const skillName = (name) => {
  const n = name.normalize('NFKC').trim().toLowerCase();
  return (
    Object.keys(SKILLS).find((key) => SKILLS[key].some((x) => x === n)) ?? n
  );
};
/** Version 1 local adapter. Input is data only. Returns errors instead of stack traces. */
export function adaptShortlist(input, configuration = {}) {
  if (
    !object(configuration) ||
    inspectPayload(configuration) ||
    Object.entries(configuration).some(
      ([key, value]) =>
        !Object.hasOwn(LIMITS, key) ||
        !Number.isSafeInteger(value) ||
        value < 1 ||
        value > LIMITS[key],
    )
  )
    return {
      version: '1',
      errors: [
        error(
          'INVALID_CONFIGURATION',
          'Invalid trusted limits',
          'configuration',
        ),
      ],
    };
  const limits = Object.freeze({ ...LIMITS, ...configuration });
  const strings = (value) => boundedStrings(value, limits);
  const url = (value) => boundedUrl(value, limits);
  if (object(input)) {
    const jobsDescriptor = Object.getOwnPropertyDescriptor(input, 'jobs');
    if (
      jobsDescriptor &&
      'value' in jobsDescriptor &&
      Array.isArray(jobsDescriptor.value) &&
      jobsDescriptor.value.length > limits.jobs
    )
      return {
        version: '1',
        errors: [
          error(
            'INVALID_JOBS',
            `jobs must contain at most ${limits.jobs} records`,
            'jobs',
          ),
        ],
      };
  }
  const payloadIssue = inspectPayload(input, limits);
  if (payloadIssue)
    return {
      version: '1',
      errors: [error(payloadIssue, 'Input must be bounded JSON data', 'input')],
    };
  const errors = [];
  if (!object(input))
    return {
      version: '1',
      errors: [error('INVALID_INPUT', 'Input must be an object', 'input')],
    };
  const profile = input.profile ?? {};
  if (!object(profile))
    errors.push(
      error('INVALID_PROFILE', 'profile must be an object', 'profile'),
    );
  const safeProfile = object(profile) ? profile : {};
  const validHistoryEntry = (entry) => {
    if (typeof entry === 'string') {
      if (!entry.trim()) return false;
      if (!/^https:/iu.test(entry)) return true;
      try {
        url(entry);
        return true;
      } catch {
        return false;
      }
    }
    return (
      object(entry) &&
      typeof entry.source === 'string' &&
      !!entry.source.trim() &&
      (typeof entry.jobId === 'string' || Number.isSafeInteger(entry.jobId)) &&
      !!String(entry.jobId).trim()
    );
  };
  const profileArrays = [
    'confirmedSkills',
    'targetSkills',
    'targetTitles',
    'locationPreferences',
    'workModalities',
    'languages',
    'exclusions',
  ];
  for (const field of profileArrays)
    if (
      safeProfile[field] !== undefined &&
      (!Array.isArray(safeProfile[field]) ||
        safeProfile[field].length > limits.skills ||
        !safeProfile[field].every(
          (v) =>
            typeof v === 'string' && v.trim() && v.length <= limits.termLength,
        ))
    )
      errors.push(
        error('INVALID_PROFILE', 'Invalid profile field', 'profile.' + field),
      );
  for (const field of [
    'countryOfWork',
    'seniority',
    'experience',
    'outputLanguage',
  ])
    if (
      safeProfile[field] !== undefined &&
      (typeof safeProfile[field] !== 'string' ||
        safeProfile[field].length > limits.termLength)
    )
      errors.push(
        error('INVALID_PROFILE', 'Invalid profile field', 'profile.' + field),
      );
  if (
    Array.isArray(safeProfile.workModalities) &&
    !safeProfile.workModalities.every((value) =>
      ['remote', 'hybrid', 'onsite', 'unknown'].includes(value),
    )
  )
    errors.push(
      error(
        'INVALID_PROFILE',
        'Invalid profile field',
        'profile.workModalities',
      ),
    );
  if (
    safeProfile.applicationHistory !== undefined &&
    (!Array.isArray(safeProfile.applicationHistory) ||
      safeProfile.applicationHistory.length > limits.history ||
      !safeProfile.applicationHistory.every(validHistoryEntry))
  )
    errors.push(
      error(
        'INVALID_PROFILE',
        'Invalid profile field',
        'profile.applicationHistory',
      ),
    );
  const keywords = input.keywords ?? safeProfile.targetTitles;
  const titles = input.titles ?? [];
  const modalities = input.modalities ?? safeProfile.workModalities ?? [];
  const locations = input.locations ?? safeProfile.locationPreferences ?? [];
  if (!strings(titles) || !strings(locations))
    errors.push(
      error('INVALID_FILTER', 'titles and locations must be lists', 'filters'),
    );
  if (
    !strings(modalities) ||
    (Array.isArray(modalities) &&
      !modalities.every((v) =>
        ['remote', 'hybrid', 'onsite', 'unknown'].includes(v),
      ))
  )
    errors.push(error('INVALID_MODALITY', 'Invalid modalities', 'modalities'));
  if (
    input.remoteOnly === true &&
    Array.isArray(modalities) &&
    modalities.length &&
    !modalities.includes('remote')
  )
    errors.push(
      error(
        'CONFLICTING_FILTERS',
        'remoteOnly conflicts with modalities',
        'modalities',
      ),
    );
  if (!Array.isArray(input.jobs) || input.jobs.length > limits.jobs)
    errors.push(
      error(
        'INVALID_JOBS',
        `jobs must contain at most ${limits.jobs} records`,
        'jobs',
      ),
    );
  if (!strings(keywords) || !keywords.length)
    errors.push(
      error('INVALID_KEYWORDS', 'keywords must be a nonempty list', 'keywords'),
    );
  const skills = input.skills ?? safeProfile.confirmedSkills ?? [],
    exclude = input.exclude ?? safeProfile.exclusions ?? [],
    applied = input.applied ?? safeProfile.applicationHistory ?? [],
    limit = input.limit ?? Math.min(10, limits.results);
  if (
    !Array.isArray(skills) ||
    skills.length > limits.skills ||
    !skills.every(
      (v) => typeof v === 'string' && v.trim() && v.length <= limits.termLength,
    )
  )
    errors.push(
      error(
        'INVALID_SKILLS',
        `skills must be a list of at most ${limits.skills} labels`,
        'skills',
      ),
    );
  if (!strings(exclude))
    errors.push(
      error(
        'INVALID_EXCLUDE',
        `exclude must be a list of at most ${limits.terms} labels`,
        'exclude',
      ),
    );
  if (!Array.isArray(applied) || applied.length > limits.history)
    errors.push(
      error(
        'INVALID_HISTORY',
        `applied must be an array with at most ${limits.history} entries`,
        'applied',
      ),
    );
  if (!Number.isInteger(limit) || limit < 1 || limit > limits.results)
    errors.push(
      error(
        'INVALID_LIMIT',
        `limit must be between 1 and ${limits.results}`,
        'limit',
      ),
    );
  if (input.remoteOnly !== undefined && typeof input.remoteOnly !== 'boolean')
    errors.push(
      error('INVALID_REMOTE', 'remoteOnly must be boolean', 'remoteOnly'),
    );
  const processedKeys = input.processedKeys ?? [];
  if (
    !Array.isArray(processedKeys) ||
    processedKeys.length > limits.history ||
    !processedKeys.every(
      (x) => typeof x === 'string' && x.length <= limits.url && x.trim(),
    )
  )
    errors.push(
      error(
        'INVALID_HISTORY',
        'processedKeys must be a bounded array',
        'processedKeys',
      ),
    );
  if (
    input.eligibility !== undefined &&
    (!Array.isArray(input.eligibility) ||
      !input.eligibility.every((x) =>
        ['eligible', 'unknown', 'restricted'].includes(x),
      ))
  )
    errors.push(
      error('INVALID_FILTER', 'Invalid eligibility filter', 'eligibility'),
    );
  if (errors.length) return { version: '1', errors };
  const processed = new Set(processedKeys),
    warnings = [];
  for (const entry of applied) {
    try {
      if (typeof entry === 'string' && /^https:/iu.test(entry))
        processed.add('url:' + url(entry));
      else if (
        object(entry) &&
        typeof entry.source === 'string' &&
        (typeof entry.jobId === 'string' || Number.isSafeInteger(entry.jobId))
      ) {
        const providerId = String(entry.jobId).trim();
        if (!entry.source.trim() || !providerId) throw new Error();
        identityKeys({
          provider: entry.source,
          providerId: encodeId(providerId),
        }).forEach((key) => processed.add(key));
      } else if (typeof entry === 'string' && entry.trim())
        warnings.push({
          code: 'AMBIGUOUS_HISTORY',
          field: 'applied',
          message: 'Unscoped historical ID requires review',
        });
      else throw new Error();
    } catch {
      return {
        version: '1',
        errors: [error('INVALID_HISTORY', 'Invalid history entry', 'applied')],
      };
    }
  }
  const candidates = [],
    indexes = [],
    skipped = [],
    invalid = [],
    remoteFiltered = new Set();
  input.jobs.forEach((j, index) => {
    if (!object(j)) {
      invalid.push(
        error('INVALID_JOB', 'Job must be an object', 'jobs', index),
      );
      return;
    }
    const mode = j.mode ?? 'unknown',
      eligibility = j.eligibility ?? 'unknown';
    if (
      !['remote', 'hybrid', 'onsite', 'unknown'].includes(mode) ||
      !['eligible', 'restricted', 'unknown'].includes(eligibility)
    ) {
      invalid.push(
        error('INVALID_JOB', 'Invalid mode or eligibility', 'jobs', index),
      );
      return;
    }
    if (
      typeof j.title !== 'string' ||
      !j.title.trim() ||
      j.title.length > limits.title ||
      typeof j.company !== 'string' ||
      !j.company.trim() ||
      j.company.length > 160 ||
      (j.description !== undefined &&
        (typeof j.description !== 'string' ||
          j.description.length > limits.description)) ||
      (j.requirements !== undefined && !strings(j.requirements)) ||
      (j.location !== undefined &&
        (typeof j.location !== 'string' ||
          !j.location.trim() ||
          j.location.length > 10000))
    ) {
      invalid.push(error('INVALID_JOB', 'Invalid job fields', 'jobs', index));
      return;
    }
    let normalizedUrl;
    try {
      normalizedUrl = j.url === undefined ? undefined : url(j.url);
    } catch {
      invalid.push(
        error('INVALID_URL', 'Job URL must be a valid HTTPS URL', 'url', index),
      );
      return;
    }
    const provider = j.source ?? (j.jobId === undefined ? undefined : 'manual');
    if (
      provider !== undefined &&
      (typeof provider !== 'string' ||
        !provider.trim() ||
        provider.length > 160)
    ) {
      invalid.push(error('INVALID_SOURCE', 'Invalid source', 'source', index));
      return;
    }
    let providerId;
    if (j.jobId !== undefined) {
      if (
        !(typeof j.jobId === 'string' || Number.isSafeInteger(j.jobId)) ||
        !String(j.jobId).trim() ||
        String(j.jobId).length > 160
      ) {
        invalid.push(error('INVALID_ID', 'Invalid job ID', 'jobId', index));
        return;
      }
      providerId = encodeId(j.jobId);
    }
    if (!providerId && !normalizedUrl) {
      invalid.push(
        error(
          'MISSING_IDENTITY',
          'Job needs a URL or provider ID',
          'jobs',
          index,
        ),
      );
      return;
    }
    if (exclude.some((x) => containsTerm(j.title, x))) {
      skipped.push({ index, reasons: ['excluded-title'] });
      return;
    }
    if (titles.length && !titles.some((x) => containsTerm(j.title, x))) {
      skipped.push({ index, reasons: ['no-title-match'] });
      return;
    }
    if (
      locations.length &&
      !locations.some(
        (x) =>
          x.normalize('NFKC').trim().toLowerCase() ===
          (j.location ?? '').normalize('NFKC').trim().toLowerCase(),
      )
    ) {
      skipped.push({ index, reasons: ['location'] });
      return;
    }
    if (modalities.length && !modalities.includes(mode)) {
      skipped.push({ index, reasons: ['modality'] });
      return;
    }
    if (input.remoteOnly && mode !== 'remote') {
      skipped.push({ index, reasons: ['remote-unconfirmed'] });
      if (mode === 'unknown') return;
      remoteFiltered.add(index);
    }
    if (!keywords.some((x) => containsTerm(j.title, x))) {
      if (!remoteFiltered.has(index))
        skipped.push({ index, reasons: ['no-title-match'] });
      return;
    }
    if (
      input.eligibility?.length &&
      eligibility !== 'restricted' &&
      !input.eligibility.includes(eligibility)
    ) {
      if (!remoteFiltered.has(index))
        skipped.push({ index, reasons: ['eligibility'] });
      return;
    }
    const evidence = extractSkills(
      j.title,
      j.description,
      j.requirements ?? [],
    );
    if (Buffer.byteLength(JSON.stringify(evidence), 'utf8') > 100000) {
      invalid.push(
        error(
          'EVIDENCE_TOO_LARGE',
          'Evidence exceeds per-job limit',
          'description',
          index,
        ),
      );
      return;
    }
    const mapped = {
      title: j.title,
      company: j.company,
      skills: [],
      modality: mode,
      eligibility,
      ...(j.location ? { location: j.location } : {}),
      ...(j.description ? { description: j.description } : {}),
      ...(normalizedUrl ? { url: normalizedUrl } : {}),
      ...(providerId ? { provider, providerId } : {}),
    };
    const fingerprint = JSON.stringify(
      [
        ...new Set(
          evidence.filter((x) => x.kind === 'required').map((x) => x.skill),
        ),
      ].sort(),
    );
    candidates.push({
      ...mapped,
      evidence,
      [requirementFingerprint]:
        fingerprint === '[]' && j.requirements === undefined ? '' : fingerprint,
    });
    indexes.push(index);
  });
  const candidate = {
    title: 'QA',
    location: 'unspecified',
    skills: skills.map(skillName),
  };
  const result = rankJobs(candidate, candidates, {
    processedKeys: [...processed],
  });
  const make = (item) => {
    const evidence = item.job.evidence;
    const sourceRow = (
      item.warnings?.includes('IDENTITY_CONFLICT')
        ? [item.index]
        : (item.provenance?.sourceIndexes ?? [item.index])
    )
      .map((index) => input.jobs[indexes[index]])
      .find((row) => row.jobId !== undefined);
    const negatives = new Set(
      evidence.filter((x) => x.kind === 'not required').map((x) => x.skill),
    );
    const contradictory = evidence.some(
      (x) => x.kind === 'required' && negatives.has(x.skill),
    );
    const required = [
      ...new Set(
        evidence
          .filter((x) => x.kind === 'required' && !negatives.has(x.skill))
          .map((x) => x.skill),
      ),
    ];
    const match = matchSkills(required, candidate.skills);
    if (!candidate.skills.length) match.score = null;
    return {
      index: indexes[item.index],
      title: item.job.title,
      company: item.job.company,
      ...(sourceRow
        ? { source: sourceRow.source ?? 'manual', jobId: sourceRow.jobId }
        : {}),
      url: item.job.url ?? null,
      mode: item.job.modality,
      ...(item.job.location ? { location: item.job.location } : {}),
      eligibility: item.job.eligibility,
      score: match.score,
      displayScore: match.score === null ? null : Math.round(match.score),
      matched: match.found,
      missing: match.missing,
      evidence,
      reviewRequired:
        contradictory ||
        evidence.some((x) => x.kind === 'ambiguous') ||
        Boolean(item.warnings),
      warnings: item.warnings ?? [],
      ...(item.provenance
        ? {
            sourceIndexes: item.provenance.sourceIndexes.map(
              (index) => indexes[index],
            ),
            mergedFields: item.provenance.mergedFields,
            fieldOrigins: Object.fromEntries(
              Object.entries(item.provenance.fieldOrigins).map(
                ([field, origins]) => [
                  field,
                  origins.map((index) => indexes[index]),
                ],
              ),
            ),
            conflictingFields: item.provenance.conflictingFields,
          }
        : {}),
    };
  };
  const sorted = (items) =>
    sortAndLimit(
      items
        .filter((x) => !remoteFiltered.has(indexes[x.index]))
        .map((x) => {
          const row = make(x);
          return { match: { score: row.score }, row };
        }),
      limit,
    ).map((x) => x.row);
  const shortlist = sorted(result.ranked),
    pending = sorted(result.pending);
  const eligibleCount = result.ranked.filter(
    (x) => !remoteFiltered.has(indexes[x.index]),
  ).length;
  const pendingCount = result.pending.filter(
    (x) => !remoteFiltered.has(indexes[x.index]),
  ).length;
  for (const row of result.excluded)
    if (!remoteFiltered.has(indexes[row.index]))
      skipped.push({ index: indexes[row.index], reasons: row.reasons });
  skipped.sort((a, b) => a.index - b.index);
  invalid.sort((a, b) => a.index - b.index);
  const response = {
    version: '1',
    shortlist,
    pending,
    skipped,
    invalid,
    stats: {
      received: input.jobs.length,
      eligible: eligibleCount,
      pending: pendingCount,
      duplicates: result.stats.duplicates,
      invalid: invalid.length,
      skipped: skipped.length,
      omitted:
        Math.max(0, eligibleCount - limit) + Math.max(0, pendingCount - limit),
    },
    warnings,
    errors: [],
  };
  if (Buffer.byteLength(JSON.stringify(response), 'utf8') > limits.outputBytes)
    return {
      version: '1',
      errors: [
        error('OUTPUT_TOO_LARGE', 'Result exceeds output limit', 'output'),
      ],
    };
  return response;
}
