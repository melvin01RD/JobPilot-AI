import { performance } from 'node:perf_hooks';
import { rankJobs } from '../src/index.js';
import { adaptShortlist } from '../src/adapters/qa-job-shortlist/index.js';
const sizes = [10, 100, 500, 1000, 5000, 10000];
const candidate = { title: 'QA', location: 'DR', skills: ['Java', 'SQL'] };
const stats = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    median: sorted[Math.floor(sorted.length / 2)],
    p95: sorted[Math.ceil(sorted.length * 0.95) - 1],
    min: sorted[0],
    max: sorted.at(-1),
  };
};
function measure(fn) {
  for (let i = 0; i < 3; i++) fn();
  const times = [],
    heaps = [];
  let signature;
  for (let i = 0; i < 10; i++) {
    const before = process.memoryUsage().heapUsed,
      start = performance.now(),
      out = fn();
    times.push(performance.now() - start);
    heaps.push(process.memoryUsage().heapUsed - before);
    const text = JSON.stringify(out);
    if (signature !== undefined && signature !== text)
      throw new Error('nondeterministic output');
    signature = text;
  }
  return {
    ms: stats(times),
    heapDeltaBytes: stats(heaps),
    iterations: 10,
    consistent: true,
  };
}
for (const size of sizes) {
  const jobs = Array.from({ length: size }, (_, i) => ({
    title: 'QA',
    company: 'Example',
    provider: 'board',
    providerId: String(i),
    skills: ['Java'],
    eligibility: 'eligible',
  }));
  const result = measure(() => rankJobs(candidate, jobs));
  console.log(JSON.stringify({ engine: 'core', size, result }));
}
for (const size of [10, 100, 500, 501]) {
  const jobs = Array.from({ length: size }, (_, i) => ({
    title: 'QA',
    company: 'Example',
    url: `https://example.org/${i}`,
    description: 'Java required',
    eligibility: 'eligible',
  }));
  const input = { keywords: ['QA'], skills: ['Java'], jobs };
  const result = measure(() => adaptShortlist(input));
  const sample = adaptShortlist(input);
  console.log(
    JSON.stringify({
      engine: 'adapter',
      size,
      result,
      returned: sample.shortlist?.length ?? 0,
      error: sample.errors?.[0]?.code ?? null,
    }),
  );
}
