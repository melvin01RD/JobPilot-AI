const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const text = (v) => typeof v === 'string' && !!v.trim() && v.length <= 10000;
const skills = (v) => Array.isArray(v) && v.length <= 500 && v.every(text);
/** @typedef {{title:string, location:string, skills:string[]}} Candidate */
/** @typedef {{title:string, company:string, skills:string[], provider?:string, providerId?:string, url?:string, eligibility?:'eligible'|'restricted'|'unknown'}} Job */
/** @param {unknown} value @returns {string[]} */
export function validateCandidate(value) {
  if (!object(value)) return ['candidate must be an object'];
  const errors = [];
  if (!text(value.title)) errors.push('candidate.title required');
  if (!text(value.location)) errors.push('candidate.location required');
  if (!skills(value.skills)) errors.push('candidate.skills invalid');
  return errors;
}
/** @param {unknown} value @returns {string[]} */
export function validateJob(value) {
  if (!object(value)) return ['job must be an object'];
  const errors = [];
  for (const field of ['title', 'company'])
    if (!text(value[field])) errors.push('job.' + field + ' required');
  if (!skills(value.skills)) errors.push('job.skills invalid');
  for (const field of [
    'provider',
    'providerId',
    'url',
    'location',
    'modality',
    'description',
  ])
    if (value[field] !== undefined && !text(value[field]))
      errors.push('job.' + field + ' invalid');
  if (!!value.provider !== !!value.providerId)
    errors.push('provider and providerId required together');
  if (value.url !== undefined) {
    try {
      const u = new URL(value.url);
      if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password)
        throw Error();
    } catch {
      errors.push('job.url invalid');
    }
  }
  if (
    value.eligibility !== undefined &&
    !['eligible', 'restricted', 'unknown'].includes(value.eligibility)
  )
    errors.push('job.eligibility invalid');
  return errors;
}
