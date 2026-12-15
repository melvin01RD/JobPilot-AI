import { performance } from 'node:perf_hooks';
import { rankJobs } from '../src/index.js';
import { normalizeSkills } from '../src/core/normalizer.js';
import { identityKeys } from '../src/core/identity.js';
import { matchSkills } from '../src/core/matching.js';
import { sortAndLimit } from '../src/core/ranking.js';
const candidate = {
  title: 'QA',
  location: 'DR',
  skills: ['Java', 'SQL', 'API'],
};
const measure = (f) => {
  const start = performance.now();
  const value = f();
  return [performance.now() - start, value];
};
const summary = (values) => {
  const x = [...values].sort((a, b) => a - b);
  return {
    min: x[0],
    median: x[Math.floor(x.length / 2)],
    max: x[x.length - 1],
  };
};
for (const size of [100, 1000, 5000, 10000]) {
  const jobs = Array.from({ length: size }, (_, i) => ({
    title: 'QA',
    company: 'Synthetic',
    provider: 'test',
    providerId: String(i),
    skills: i % 2 ? ['Java', 'SQL'] : ['Java'],
    eligibility: 'eligible',
  }));
  const samples = {
    total: [],
    normalize: [],
    deduplicate: [],
    match: [],
    sort: [],
    heapDelta: [],
  };
  let checksum;
  for (let rep = 0; rep < 5; rep++) {
    const heap = process.memoryUsage().heapUsed;
    let ms, result;
    [ms] = measure(() => jobs.map((j) => normalizeSkills(j.skills)));
    samples.normalize.push(ms);
    [ms] = measure(() => {
      const seen = new Set();
      for (const j of jobs) for (const k of identityKeys(j)) seen.add(k);
      return seen.size;
    });
    samples.deduplicate.push(ms);
    [ms, result] = measure(() =>
      jobs.map((j) => ({ match: matchSkills(candidate.skills, j.skills) })),
    );
    samples.match.push(ms);
    [ms] = measure(() => sortAndLimit(result));
    samples.sort.push(ms);
    [ms, result] = measure(() => rankJobs(candidate, jobs));
    samples.total.push(ms);
    samples.heapDelta.push(process.memoryUsage().heapUsed - heap);
    const signature = JSON.stringify([
      result.stats,
      result.ranked.map((x) => x.index),
    ]);
    if (checksum !== undefined && signature !== checksum)
      throw Error('inconsistent result');
    checksum = signature;
  }
  console.log(
    JSON.stringify({
      size,
      repetitions: 5,
      ms: Object.fromEntries(
        Object.entries(samples)
          .filter(([k]) => k !== 'heapDelta')
          .map(([k, v]) => [k, summary(v)]),
      ),
      heapDeltaBytes: summary(samples.heapDelta),
      consistent: true,
    }),
  );
}
