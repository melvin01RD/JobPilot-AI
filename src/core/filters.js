import { normalizeText } from './normalizer.js';
export function filterJob(job, options, keys) {
  const reasons = [];
  const title = normalizeText(job.title);
  const body = normalizeText(
    [job.title, job.company, job.description, ...job.skills].join(' '),
  );
  const any = (list, value) =>
    list.some((x) => value.includes(normalizeText(x)));
  if (options.titles?.length && !any(options.titles, title))
    reasons.push('title');
  if (options.keywords?.length && !any(options.keywords, body))
    reasons.push('keywords');
  if (options.exclude?.length && any(options.exclude, body))
    reasons.push('excluded keyword');
  if (
    options.modalities?.length &&
    !options.modalities.map(normalizeText).includes(normalizeText(job.modality))
  )
    reasons.push('modality');
  if (
    options.locations?.length &&
    !options.locations.map(normalizeText).includes(normalizeText(job.location))
  )
    reasons.push('location');
  if (options.processedKeys?.some((key) => keys.includes(key)))
    reasons.push('previously processed');
  if (job.eligibility === 'restricted') reasons.push('geographic restriction');
  return reasons;
}
