import { normalizeSkills } from './normalizer.js';
/** Exact normalized labels; score is textual, not a hiring probability. */
export function matchSkills(candidateSkills, jobSkills) {
  const targets = normalizeSkills(candidateSkills),
    available = new Set(normalizeSkills(jobSkills));
  const found = targets.filter((s) => available.has(s));
  return {
    score: targets.length ? (found.length / targets.length) * 100 : null,
    found,
    missing: targets.filter((s) => !available.has(s)),
  };
}
