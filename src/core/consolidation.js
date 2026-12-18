import { normalizeText } from './normalizer.js';

/** Consolidate already-validated, compatible records without mutating input. */
export function consolidateJobRecords(entries, representative) {
  const job = structuredClone(representative.job);
  const fieldOrigins = {};
  const mergedFields = [];
  for (const field of [
    'location',
    'modality',
    'description',
    'url',
    'provider',
    'providerId',
    'skills',
    'evidence',
  ]) {
    const present = entries.filter(({ job: row }) => {
      const value = row[field];
      return (
        value !== undefined &&
        value !== null &&
        value !== '' &&
        value !== 'unknown' &&
        (!Array.isArray(value) || value.length > 0)
      );
    });
    if (!present.length) continue;
    if (field === 'skills') {
      const values = new Map();
      for (const { job: row } of present)
        for (const skill of row.skills) {
          const key = normalizeText(skill);
          const previous = values.get(key);
          if (previous === undefined || skill < previous)
            values.set(key, skill);
        }
      const combined = [...values.entries()]
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([, value]) => value);
      if (JSON.stringify(combined) !== JSON.stringify(job.skills))
        mergedFields.push(field);
      job.skills = combined;
      fieldOrigins[field] = present
        .map(({ index }) => index)
        .sort((a, b) => a - b);
      continue;
    }
    const current = job[field];
    if (
      current === undefined ||
      current === null ||
      current === '' ||
      current === 'unknown' ||
      (Array.isArray(current) && current.length === 0)
    ) {
      const chosen = [...present].sort((a, b) => {
        const left = JSON.stringify(a.job[field]);
        const right = JSON.stringify(b.job[field]);
        return left < right ? -1 : left > right ? 1 : 0;
      })[0];
      job[field] = structuredClone(chosen.job[field]);
      mergedFields.push(field);
    }
    const chosenValue = job[field];
    fieldOrigins[field] = present
      .filter(({ job: row }) =>
        typeof chosenValue === 'string'
          ? normalizeText(row[field]) === normalizeText(chosenValue)
          : JSON.stringify(row[field]) === JSON.stringify(chosenValue),
      )
      .map(({ index }) => index)
      .sort((a, b) => a - b);
  }
  return {
    job,
    sourceIndexes: entries.map(({ index }) => index).sort((a, b) => a - b),
    mergedFields,
    fieldOrigins,
    conflictingFields: [],
  };
}
