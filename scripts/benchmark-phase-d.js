import { performance } from 'node:perf_hooks';
import { rankJobs as afterCore } from '../src/index.js';
import { adaptShortlist as afterAdapter } from '../src/adapters/qa-job-shortlist/index.js';
import { rankJobs as beforeCore } from '../.npm/phase-d-baseline/src/index.js';
import { adaptShortlist as beforeAdapter } from '../.npm/phase-d-baseline/src/adapters/qa-job-shortlist/index.js';
const candidate = { title: 'QA', location: 'DR', skills: ['Java'] };
function report(values) {
  const v = [...values].sort((a, b) => a - b);
  return { min: v[0], median: (v[14] + v[15]) / 2, p95: v[28], max: v[29] };
}
function compare(name, size, oldFn, newFn) {
  for (let i = 0; i < 5; i++) {
    oldFn();
    newFn();
  }
  const samples = [[], []],
    memory = [[], []];
  let resultCount;
  for (let i = 0; i < 30; i++) {
    const order = i % 2 ? [1, 0] : [0, 1];
    for (const k of order) {
      const heap = process.memoryUsage().heapUsed,
        t = performance.now(),
        r = (k ? newFn : oldFn)();
      samples[k].push(performance.now() - t);
      memory[k].push(process.memoryUsage().heapUsed - heap);
      if (k) resultCount = r.ranked?.length ?? r.shortlist?.length ?? 0;
    }
  }
  const before = report(samples[0]),
    after = report(samples[1]);
  console.log(
    JSON.stringify({
      name,
      size,
      warmups: 5,
      iterations: 30,
      beforeMs: before,
      afterMs: after,
      deltaPercent: (after.median / before.median - 1) * 100,
      afterMsPerJob: after.median / size,
      beforeHeapBytes: report(memory[0]),
      afterHeapBytes: report(memory[1]),
      resultCount,
    }),
  );
}
for (const n of [10, 100, 500, 1000, 5000, 10000]) {
  const jobs = Array.from({ length: n }, (_, i) => ({
    title: 'QA',
    company: 'Synthetic',
    provider: 'x',
    providerId: String(i),
    skills: ['Java'],
    eligibility: 'eligible',
  }));
  compare(
    'core',
    n,
    () => beforeCore(candidate, jobs),
    () => afterCore(candidate, jobs),
  );
}
for (const n of [10, 100, 500, 501]) {
  const jobs = Array.from({ length: n }, (_, i) => ({
    title: 'QA',
    company: 'Synthetic',
    url: 'https://example.org/' + i,
    description: 'Java required',
    eligibility: 'eligible',
  }));
  const input = { jobs, keywords: ['QA'], skills: ['Java'] };
  compare(
    'adapter',
    n,
    () => beforeAdapter(input),
    () => afterAdapter(input),
  );
}
for (const size of [5242000, 5243000]) {
  const input = { jobs: [], keywords: ['QA'], extra: 'x'.repeat(size) };
  compare(
    'payload-bytes',
    size,
    () => beforeAdapter(input),
    () => afterAdapter(input),
  );
}
