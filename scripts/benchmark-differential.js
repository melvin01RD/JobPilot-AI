import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';
import { rankJobs } from '../src/index.js';
const old = createRequire(import.meta.url)(
  '../QA-Job-Shortlist/scripts/rank.cjs',
);
const candidate = { title: 'QA', location: 'DR', skills: ['Java', 'SQL'] };
const calc = (a) => {
  const v = [...a].sort((x, y) => x - y);
  return {
    min: v[0],
    median: v[2],
    max: v[4],
    mean: a.reduce((s, x) => s + x, 0) / a.length,
  };
};
for (const count of [10, 50, 100, 500, 1000, 5000, 10000]) {
  const t0 = performance.now();
  const jobs = Array.from({ length: count }, (_, i) => ({
    title: 'QA Engineer',
    company: 'Example',
    url: 'https://example.org/' + i,
    description: 'Java SQL',
    eligibility: 'eligible',
    mode: 'remote',
  }));
  const modern = jobs.map((j) => ({ ...j, skills: ['Java', 'SQL'] }));
  const prep = performance.now() - t0;
  const oldInput = {
    keywords: ['QA'],
    skills: ['Java', 'SQL'],
    limit: 50,
    jobs,
  };
  const runOld = () => old(oldInput);
  const runNew = () => rankJobs(candidate, modern, { limit: 50 });
  for (let i = 0; i < 2; i++) {
    if (count <= 500) runOld();
    runNew();
  }
  const out = {
    count,
    adapterMs: prep,
    legacy: count > 500 ? 'blocked: max 500' : {},
    core: {},
  };
  for (const [name, run] of [
    ['legacy', runOld],
    ['core', runNew],
  ]) {
    if (name === 'legacy' && count > 500) {
      try {
        run();
      } catch (e) {
        out.legacy = e.message;
      }
      continue;
    }
    const times = [],
      heaps = [];
    let signature;
    for (let i = 0; i < 5; i++) {
      const heap = process.memoryUsage().heapUsed,
        start = performance.now(),
        result = run();
      times.push(performance.now() - start);
      heaps.push(process.memoryUsage().heapUsed - heap);
      const next = JSON.stringify(result);
      if (signature && next !== signature) throw Error('inconsistent ' + name);
      signature = next;
    }
    out[name] = { ms: calc(times), heapBytes: calc(heaps), consistent: true };
  }
  if (count <= 500)
    out.corePercentVsLegacy =
      (out.core.ms.median / out.legacy.ms.median - 1) * 100;
  console.log(JSON.stringify(out));
}
