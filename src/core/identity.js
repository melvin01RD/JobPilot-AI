import { normalizeText } from './normalizer.js';
export const requirementFingerprint = Symbol('requirementFingerprint');
export function canonicalUrl(value) {
  const url = new URL(value);
  url.hash = '';
  for (const key of [...url.searchParams.keys()])
    if (/^(utm_.+|fbclid|gclid|msclkid)$/i.test(key))
      url.searchParams.delete(key);
  url.searchParams.sort();
  return url.toString();
}
export function identityKeys(job) {
  const keys = [];
  if (job.provider && job.providerId)
    keys.push(
      'provider:' +
        JSON.stringify([normalizeText(job.provider), job.providerId.trim()]),
    );
  if (job.url) keys.push('url:' + canonicalUrl(job.url));
  return keys;
}
